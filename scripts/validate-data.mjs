import fs from 'fs';

// Simple static + runtime check by importing compiled or ts files via tsx/vite?
// We can parse/verify using regex or run a quick check with vite/esbuild.
// Even simpler: use esbuild (already installed by vite!) to bundle questionBank.ts into CJS/ESM in memory and validate!
import { build } from 'esbuild';
import path from 'path';

const res = await build({
  entryPoints: [path.resolve('src/data/questionBank.ts')],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
});

const code = res.outputFiles[0].text;
const mod = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

const { ALL_QUESTIONS, QUESTION_MAP, MOCK_EXAMS } = mod;

let errors = 0;
const seenIds = new Set();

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

if (errors > 0) {
  console.error(`Validation FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('ALL DATA VALIDATION CHECKS PASSED!');
}
