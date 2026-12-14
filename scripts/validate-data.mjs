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

const [qMod, tMod, cMod] = await Promise.all([
  loadTsModule('src/data/questionBank.ts'),
  loadTsModule('src/data/theoryData.ts'),
  loadTsModule('src/data/confusionComparisons.ts'),
]);

const { ALL_QUESTIONS, QUESTION_MAP, MOCK_EXAMS } = qMod;
const { CHAPTER_THEORIES } = tMod;
const { CONFUSION_COMPARISONS } = cMod;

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

if (errors > 0) {
  console.error(`Validation FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('ALL DATA VALIDATION CHECKS PASSED!');
}
