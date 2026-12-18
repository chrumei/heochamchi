import { build } from 'esbuild';
import path from 'path';

async function loadTsModule(relPath) {
  const res = await build({
    entryPoints: [path.resolve(relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
  });
  const code = res.outputFiles[0].text;
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const [qMod, tMod, cMod, w2Mod, w2TheoryMod, w2TplMod, c3Mod, c3TMod, hsk6VocabMod, hsk6TopicMod, hsk6QuizMod] = await Promise.all([
  loadTsModule('src/data/questionBank.ts'),
  loadTsModule('src/data/theoryData.ts'),
  loadTsModule('src/data/confusionComparisons.ts'),
  loadTsModule('src/data/writing2/questionBank.ts'),
  loadTsModule('src/data/writing2/theoryData.ts'),
  loadTsModule('src/data/writing2/essayTemplateData.ts'),
  loadTsModule('src/data/commerce/questionBank.ts'),
  loadTsModule('src/data/commerce/theoryData.ts'),
  loadTsModule('src/data/hsk6/vocabData.ts'),
  loadTsModule('src/data/hsk6/topicMapData.ts'),
  loadTsModule('src/data/hsk6/part1Questions.ts'),
]);

const { ALL_QUESTIONS, QUESTION_MAP, MOCK_EXAMS } = qMod;
const { CHAPTER_THEORIES } = tMod;
const { CONFUSION_COMPARISONS } = cMod;
const { WRITING2_MC_QUESTIONS, WRITING2_MOCK_EXAMS, WRITING2_ESSAYS } = w2Mod;
const { WRITING2_THEORIES } = w2TheoryMod;
const { ESSAY_TEMPLATE_VARIANTS, ESSAY_FOUR_FRAMEWORKS, ESSAY_SHARED_BLOCKS } = w2TplMod;
const { COMMERCE_QUESTIONS, COMMERCE_QUESTION_MAP, COMMERCE_MOCK_EXAMS } = c3Mod;
const { COMMERCE_CHAPTERS, COMMERCE_CASE_STUDIES, COMMERCE_COMPARISONS, COMMERCE_NUMBER_FACTS } = c3TMod;
const { HSK6_VOCAB_LIST } = hsk6VocabMod;
const { HSK6_TOPIC_MAP } = hsk6TopicMod;
const { HSK6_PART1_QUESTIONS } = hsk6QuizMod;

let errors = 0;
const seenIds = new Set();

// 1. Validate Question Bank & Mock Exams
for (const q of ALL_QUESTIONS) {
  if (seenIds.has(q.id)) {
    console.error('Duplicate question ID:', q.id);
    errors++;
  }
  seenIds.add(q.id);

  if (!q.prompt?.zh || !q.prompt?.pinyin || !q.prompt?.vi) {
    console.error('Missing bilingual prompt fields:', q.id);
    errors++;
  }
  if (q.type === 'abcd' || q.type === 'stroke') {
    if (!q.options || q.options.length === 0) {
      console.error('Missing options:', q.id);
      errors++;
    }
    const keys = q.options.map((o) => o.key);
    if (!keys.includes(q.answer)) {
      console.error('Answer not in options:', q.id, q.answer);
      errors++;
    }
  }
  if (q.type === 'fill' && (!q.acceptedAnswers || q.acceptedAnswers.length === 0)) {
    console.error('Missing acceptedAnswers:', q.id);
    errors++;
  }
  if (q.type === 'essay' && (!q.keywords || q.keywords.length === 0 || !q.sampleAnswer?.zh)) {
    console.error('Missing essay keywords/sampleAnswer:', q.id);
    errors++;
  }
}

console.log(`Total questions validated: ${ALL_QUESTIONS.length}`);

if (MOCK_EXAMS.length !== 10) {
  console.error('Expected 10 mock exams, got:', MOCK_EXAMS.length);
  errors++;
}

for (const exam of MOCK_EXAMS) {
  if (exam.mcQuestionIds.length !== 30) {
    console.error(`Exam ${exam.id} MC count is ${exam.mcQuestionIds.length}, expected 30`);
    errors++;
  }
  if (exam.essayQuestionIds.length !== 3) {
    console.error(`Exam ${exam.id} essay count is ${exam.essayQuestionIds.length}, expected 3`);
    errors++;
  }
  const uniqueMc = new Set(exam.mcQuestionIds);
  if (uniqueMc.size !== exam.mcQuestionIds.length) {
    console.error(`Exam ${exam.id} has duplicate MC questions!`);
    errors++;
  }
  let ch2And4 = 0;
  for (const id of exam.mcQuestionIds) {
    const q = QUESTION_MAP[id];
    if (!q) {
      console.error(`Exam ${exam.id} references missing question ${id}`);
      errors++;
    } else if (q.chapter === 2 || q.chapter === 4) {
      ch2And4++;
    }
  }
  const pct = Math.round((ch2And4 / exam.mcQuestionIds.length) * 100);
  console.log(`Exam ${exam.id}: 30 MC (Ch2+Ch4 = ${ch2And4}/30 = ${pct}%), 3 Essays`);
}

// 2. Validate Structured Theory (Chapters with `structured`)
const theoryIds = new Set();
const checkUniqueTheoryId = (id, ctx) => {
  if (!id) {
    console.error(`Missing theory ID at ${ctx}`);
    errors++;
    return;
  }
  if (theoryIds.has(id)) {
    console.error(`Duplicate theory ID "${id}" at ${ctx}`);
    errors++;
  }
  theoryIds.add(id);
};

const checkBilingual = (obj, ctx, requireHybrid = false) => {
  if (!obj || !obj.zh || !obj.vi) {
    console.error(`Missing zh/vi in BilingualText at ${ctx}`);
    errors++;
  }
  if (requireHybrid && !obj?.hybrid) {
    console.error(`Missing hybrid text at ${ctx}`);
    errors++;
  }
};

const UNSEPARATED_LIST_REGEX = /(火人山水|习语民丽|民丽言|丽言民伟|锅碗瓢盆|春夏秋冬(?!季)|小中大学)/;
const checkSeparatorHygiene = (str, ctx) => {
  if (str && UNSEPARATED_LIST_REGEX.test(str)) {
    console.error(`Potentially unseparated single-Hanzi list in "${str}" at ${ctx}`);
    errors++;
  }
};

for (const ch of CHAPTER_THEORIES) {
  let structuredBlocksCount = 0;
  for (const sec of ch.sections) {
    checkUniqueTheoryId(sec.id, `Ch${ch.chapter} section`);
    checkBilingual(sec.title, `${sec.id}.title`, false);
    checkBilingual(sec.summary, `${sec.id}.summary`, Boolean(sec.structured));
    if (sec.examTrap) {
      checkBilingual(sec.examTrap, `${sec.id}.examTrap`, Boolean(sec.structured));
    }

    if (sec.structured) {
      if (sec.structured.quickAnchor) {
        checkBilingual(sec.structured.quickAnchor.title, `${sec.id}.quickAnchor.title`, true);
        sec.structured.quickAnchor.lines.forEach((ln, idx) => {
          checkBilingual(ln.label, `${sec.id}.qa[${idx}].label`, true);
          checkBilingual(ln.formula, `${sec.id}.qa[${idx}].formula`, true);
        });
      }

      for (const blk of sec.structured.blocks) {
        structuredBlocksCount++;
        checkUniqueTheoryId(blk.id, `${sec.id} block`);
        checkBilingual(blk.title, `${blk.id}.title`, true);
        if (blk.definition) checkBilingual(blk.definition, `${blk.id}.definition`, true);
        if (blk.effect) checkBilingual(blk.effect, `${blk.id}.effect`, true);
        if (blk.trap) checkBilingual(blk.trap, `${blk.id}.trap`, true);

        const checkCard = (c, ctx) => {
          checkUniqueTheoryId(c.id, ctx);
          checkBilingual(c.title, `${c.id}.title`, true);
          checkBilingual(c.core, `${c.id}.core`, true);
          if (c.example) {
            checkBilingual(c.example, `${c.id}.example`, true);
            checkSeparatorHygiene(c.example.zh, `${c.id}.example.zh`);
            checkSeparatorHygiene(c.example.hybrid, `${c.id}.example.hybrid`);
          }
        };

        blk.cards?.forEach((c) => checkCard(c, `${blk.id}.cards`));
        blk.groups?.forEach((g) => {
          checkUniqueTheoryId(g.id, `${blk.id}.groups`);
          checkBilingual(g.title, `${g.id}.title`, true);
          g.items.forEach((it) => checkCard(it, `${g.id}.items`));
        });
        blk.checklist?.items.forEach((k) => {
          checkUniqueTheoryId(k.id, `${blk.id}.checklist`);
          checkBilingual(k.label, `${k.id}.label`, true);
          checkBilingual(k.detail, `${k.id}.detail`, true);
          if (k.example) {
            checkBilingual(k.example, `${k.id}.example`, true);
            checkSeparatorHygiene(k.example.zh, `${k.id}.example.zh`);
            checkSeparatorHygiene(k.example.hybrid, `${k.id}.example.hybrid`);
          }
        });
      }
    }
  }
  console.log(
    `Theory Ch${ch.chapter}: ${ch.sections.length} sections (${structuredBlocksCount} structured blocks)`
  );
}

// 3. Validate Confusion Comparisons
const cmpIds = new Set();
const cmpCountsByCh = {};
for (const item of CONFUSION_COMPARISONS) {
  if (cmpIds.has(item.id)) {
    console.error('Duplicate comparison ID:', item.id);
    errors++;
  }
  cmpIds.add(item.id);
  cmpCountsByCh[item.chapter] = (cmpCountsByCh[item.chapter] || 0) + 1;

  checkBilingual(item.pairTitle, `${item.id}.pairTitle`, true);
  checkBilingual(item.whyConfused, `${item.id}.whyConfused`, true);
  checkBilingual(item.keyDistinction, `${item.id}.keyDistinction`, true);
  checkBilingual(item.examTrapExample, `${item.id}.examTrapExample`, true);
  checkSeparatorHygiene(item.examTrapExample.zh, `${item.id}.examTrapExample.zh`);
  checkSeparatorHygiene(item.examTrapExample.hybrid, `${item.id}.examTrapExample.hybrid`);
}
console.log('Confusion comparisons by chapter:', JSON.stringify(cmpCountsByCh));

// 4. Validate Writing 2 (Môn 2: Sentence Order 1-10 + MCQs + Mock Exams)
const w2Seen = new Set();
const w2OrdByLesson = {};
for (const q of WRITING2_MC_QUESTIONS) {
  if (w2Seen.has(q.id)) {
    console.error('Duplicate W2 question ID:', q.id);
    errors++;
  }
  w2Seen.add(q.id);
  if (q.category === 'sentence_order') {
    w2OrdByLesson[q.lesson] = (w2OrdByLesson[q.lesson] || 0) + 1;
    if (!q.orderDetails || q.orderDetails.sentences.length < 4) {
      console.error('Incomplete W2 orderDetails:', q.id);
      errors++;
    }
  }
}
for (let l = 1; l <= 10; l++) {
  if ((w2OrdByLesson[l] || 0) < 3) {
    console.error(`Expected >=3 sentence_order questions for W2 Lesson ${l}, got ${w2OrdByLesson[l] || 0}`);
    errors++;
  }
}
console.log(
  `Writing 2 validated: ${WRITING2_MC_QUESTIONS.length} MCQs (${Object.values(w2OrdByLesson).reduce((a, b) => a + b, 0)} sentence_order across L1-10), ${WRITING2_MOCK_EXAMS.length} mock exams`
);

// 4b. Validate Parallel 4-Framework Essay Templates
const fwCoveredIds = new Set();
for (const fw of ESSAY_FOUR_FRAMEWORKS) {
  fw.essayIds.forEach((id) => fwCoveredIds.add(id));
}
if (fwCoveredIds.size !== WRITING2_ESSAYS.length) {
  console.error(`4 Frameworks cover ${fwCoveredIds.size}/${WRITING2_ESSAYS.length} essays`);
  errors++;
}
for (const e of WRITING2_ESSAYS) {
  const tpl = ESSAY_TEMPLATE_VARIANTS[e.id];
  if (!tpl) {
    console.error('Missing parallel template variant for essay:', e.id);
    errors++;
    continue;
  }
  for (let i = 0; i < tpl.lines.length; i++) {
    if (!tpl.lines[i].vi || !tpl.lines[i].vi.trim()) {
      console.error(`Missing vi translation at ${e.id} line ${i}`);
      errors++;
    }
  }
  const plain = tpl.lines.map((l) => l.segments.map((s) => s.text).join('')).join('').replace(/[\s\u3000]/g, '');
  const hanziCount = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
  if (e.type === 'paragraph' && (hanziCount < 80 || plain.length < 80 || plain.length > 105)) {
    console.error(`Template ${e.id} paragraph length out of target range (hanzi=${hanziCount}, total=${plain.length})`);
    errors++;
  }
  if (e.type === 'letter' && hanziCount < 200) {
    console.error(`Template ${e.id} letter hanzi length < 200 (got ${hanziCount})`);
    errors++;
  }
}
console.log(
  `Writing 2 parallel templates validated: ${Object.keys(ESSAY_TEMPLATE_VARIANTS).length}/${WRITING2_ESSAYS.length} essays, ${ESSAY_FOUR_FRAMEWORKS.length} frameworks, ${ESSAY_SHARED_BLOCKS.length} shared blocks`
);

// 4c. Validate Writing 2 Vocab Examples & Collocations across L1-10
let w2CoreVocabCount = 0;
let w2TotalVocabCount = 0;
let w2CollocCount = 0;
for (const lt of WRITING2_THEORIES) {
  if (!lt.vocab || lt.vocab.length < 10) {
    console.error(`W2 Lesson ${lt.lesson} vocab count < 10 (got ${lt.vocab?.length || 0})`);
    errors++;
  }
  for (const v of lt.vocab) {
    w2TotalVocabCount++;
    if (!v.isExtra) w2CoreVocabCount++;
    if (!v.word || !v.pinyin || !v.pos || !v.vi || !v.example?.zh || !v.example?.vi) {
      console.error(`Incomplete W2 vocab item in Lesson ${lt.lesson}:`, v.word);
      errors++;
    } else if (!v.example.zh.includes(v.word)) {
      console.error(`W2 Lesson ${lt.lesson} vocab "${v.word}" not found inside example "${v.example.zh}"`);
      errors++;
    }
  }
  if (!lt.collocations || lt.collocations.length < 8) {
    console.error(`W2 Lesson ${lt.lesson} collocations count < 8 (got ${lt.collocations?.length || 0})`);
    errors++;
  }
  for (const col of lt.collocations || []) {
    w2CollocCount++;
    if (!col.left || !col.right || !col.phrase || !col.vi) {
      console.error(`Incomplete W2 collocation in Lesson ${lt.lesson}:`, col);
      errors++;
    }
  }
}
console.log(
  `Writing 2 vocab & collocations validated: ${w2CoreVocabCount} core textbook words (+${w2TotalVocabCount - w2CoreVocabCount} extra = ${w2TotalVocabCount} total), ${w2CollocCount} collocations across ${WRITING2_THEORIES.length} lessons`
);

// 5. Validate Subject 3 (Môn 3: 商务交际)
const c3Seen = new Set();
const c3ByCh = {};
const c3ByCat = {};
for (const q of COMMERCE_QUESTIONS) {
  if (c3Seen.has(q.id)) {
    console.error('Duplicate Commerce question ID:', q.id);
    errors++;
  }
  c3Seen.add(q.id);
  c3ByCh[q.chapter] = (c3ByCh[q.chapter] || 0) + 1;
  c3ByCat[q.category] = (c3ByCat[q.category] || 0) + 1;

  if (!q.prompt?.zh || !q.prompt?.vi || !q.explanation?.zh || !q.explanation?.vi) {
    console.error('Missing bilingual prompt/explanation in Commerce Q:', q.id);
    errors++;
  }
  if (!q.options || q.options.length !== 4 || !q.options.some((o) => o.key === q.answer)) {
    console.error('Invalid options/answer in Commerce Q:', q.id);
    errors++;
  }
}
if (COMMERCE_MOCK_EXAMS.length !== 6) {
  console.error('Expected 6 Commerce mock exams, got:', COMMERCE_MOCK_EXAMS.length);
  errors++;
}
for (const ex of COMMERCE_MOCK_EXAMS) {
  if (ex.questionIds.length !== 50) {
    console.error(`Commerce Exam ${ex.id} expected 50 Qs, got ${ex.questionIds.length}`);
    errors++;
  }
  const uniq = new Set(ex.questionIds);
  if (uniq.size !== ex.questionIds.length) {
    console.error(`Commerce Exam ${ex.id} has duplicate Qs`);
    errors++;
  }
  let ch3Cnt = 0;
  for (const id of ex.questionIds) {
    const q = COMMERCE_QUESTION_MAP[id];
    if (!q) {
      console.error(`Commerce Exam ${ex.id} missing question ${id}`);
      errors++;
    } else if (q.chapter === 3) {
      ch3Cnt++;
    }
  }
  console.log(`Commerce Exam ${ex.id}: ${ex.questionIds.length} Qs (Ch3 = ${ch3Cnt}/50)`);
}
console.log(
  `Commerce validated: ${COMMERCE_QUESTIONS.length} MCQs (Ch: ${JSON.stringify(c3ByCh)}, Cat: ${JSON.stringify(c3ByCat)}), ${COMMERCE_CHAPTERS.length} structured chapters, ${COMMERCE_CASE_STUDIES.length} cases, ${COMMERCE_COMPARISONS.length} comparisons, ${COMMERCE_NUMBER_FACTS.length} number facts`
);

// 6. Validate HSK 6 Listening Module
const hsk6VocabIds = new Set();
for (const v of HSK6_VOCAB_LIST) {
  if (hsk6VocabIds.has(v.id) || !v.zh || !v.pinyin || !v.vi) {
    console.error('Invalid/duplicate HSK6 vocab:', v.id);
    errors++;
  }
  hsk6VocabIds.add(v.id);
}
const hsk6QIds = new Set();
for (const q of HSK6_PART1_QUESTIONS) {
  if (hsk6QIds.has(q.id) || !q.transcriptZh || !q.transcriptVi || !q.options || q.options.length !== 4 || !q.options.some((o) => o.key === q.answer)) {
    console.error('Invalid/duplicate HSK6 Part 1 question:', q.id);
    errors++;
  }
  hsk6QIds.add(q.id);
}
console.log(
  `HSK 6 Listening validated: ${HSK6_VOCAB_LIST.length} vocab items, ${HSK6_TOPIC_MAP.length} topic entries, ${HSK6_PART1_QUESTIONS.length} Part 1 practice questions`
);

if (errors > 0) {
  console.error(`Validation FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('ALL DATA VALIDATION CHECKS PASSED!');
}
