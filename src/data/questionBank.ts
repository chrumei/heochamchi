import { AnyQuestion, MockExam, ChapterId } from '../types/study';
import { CH1_QUESTIONS } from './questionsCh1';
import { CH2_QUESTIONS } from './questionsCh2';
import { CH3_QUESTIONS } from './questionsCh3';
import { CH4_QUESTIONS } from './questionsCh4';
import { SUPPLEMENT_QUESTIONS } from './questionsSupplement';
import { MIDTERM_QUESTIONS } from './questionsMidterm';

export const ALL_QUESTIONS: AnyQuestion[] = [
  ...CH1_QUESTIONS,
  ...CH2_QUESTIONS,
  ...CH3_QUESTIONS,
  ...CH4_QUESTIONS,
  ...SUPPLEMENT_QUESTIONS,
  ...MIDTERM_QUESTIONS,
];

export const QUESTION_MAP: Record<string, AnyQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

// Deterministic interleaved picker so exams spread across textbook, midterm & supplement pools
function pickDistributed<T>(pool: T[], count: number, examIndex: number, step = 5): T[] {
  if (pool.length === 0) return [];
  const res: T[] = [];
  const used = new Set<number>();
  let idx = ((examIndex - 1) * step) % pool.length;
  let guard = 0;
  while (res.length < count && guard < pool.length * 2) {
    if (!used.has(idx)) {
      used.add(idx);
      res.push(pool[idx]);
    }
    idx = (idx + 3) % pool.length;
    if (used.has(idx)) idx = (idx + 1) % pool.length;
    guard++;
  }
  return res;
}

function buildMockExams(): MockExam[] {
  const mcByChapter = (ch: ChapterId) =>
    ALL_QUESTIONS.filter((q) => q.chapter === ch && q.type !== 'essay');
  const essaysByChapter = (ch: ChapterId) =>
    ALL_QUESTIONS.filter((q) => q.chapter === ch && q.type === 'essay');

  const ch1Mc = mcByChapter(1);
  const ch2Mc = mcByChapter(2);
  const ch3Mc = mcByChapter(3);
  const ch4Mc = mcByChapter(4);
  const strokePool = ALL_QUESTIONS.filter((q) => q.type === 'stroke');
  const midtermMc = ALL_QUESTIONS.filter((q) => q.source === 'midterm' && q.type !== 'essay');
  const supMc = ALL_QUESTIONS.filter((q) => q.source === 'supplement' && q.type !== 'essay');

  const ch1Ess = essaysByChapter(1);
  const ch2Ess = essaysByChapter(2);
  const ch3Ess = essaysByChapter(3);
  const ch4Ess = essaysByChapter(4);

  const exams: MockExam[] = [];

  for (let i = 1; i <= 10; i++) {
    // Target: 30 MC questions per exam:
    // - Heavy Ch 2 (10) + Ch 4 (9) = 19 (~63.3%)
    // - Ch 1 (3) + Ch 3 non-stroke (3) + Stroke ABCD (3) + Midterm/Supplement mix (2) = 11 (~36.7%)
    const ch3NonStroke = ch3Mc.filter((q) => q.type !== 'stroke');

    const pickedMc = [
      ...pickDistributed(ch1Mc, 3, i, 3),
      ...pickDistributed(ch2Mc, 9, i, 5),
      ...pickDistributed(ch3NonStroke, 3, i, 4),
      ...pickDistributed(strokePool, 3, i, 2),
      ...pickDistributed(ch4Mc, 9, i, 5),
      ...pickDistributed(midtermMc, 2, i, 3),
      ...pickDistributed(supMc, 1, i, 2),
    ];

    // Deduplicate just in case pools overlap
    const seen = new Set<string>();
    const uniqueMcIds: string[] = [];
    for (const q of pickedMc) {
      if (!seen.has(q.id)) {
        seen.add(q.id);
        uniqueMcIds.push(q.id);
      }
    }
    // Top up to 30 if needed from Ch2/Ch4
    const fallbackPool = [...ch2Mc, ...ch4Mc, ...ch3Mc, ...ch1Mc];
    for (const q of fallbackPool) {
      if (uniqueMcIds.length >= 30) break;
      if (!seen.has(q.id)) {
        seen.add(q.id);
        uniqueMcIds.push(q.id);
      }
    }

    // 3 short essays distributed across chapters (covering textbook + midterm + supplement)
    const essayChoices = [
      pickDistributed(ch2Ess, 1, i, 2)[0],
      pickDistributed(i % 2 === 1 ? ch3Ess : ch1Ess, 1, i, 2)[0],
      pickDistributed(ch4Ess, 1, i, 2)[0],
    ].filter(Boolean);

    exams.push({
      id: i,
      title: {
        zh: `模拟试卷（${i}）`,
        pinyin: `Mónǐ shìjuàn (${i})`,
        vi: `Đề thi thử số ${i} (30 Trắc nghiệm + 3 Tự luận)`,
      },
      description: {
        zh: '融合教材原题、期中真题与补充重点，重点覆盖第二章（语音）与第四章（词汇），含笔顺选择题与3道简答题。',
        pinyin: 'Rónghé jiàocái, qīzhōng yǔ bǔchōng zhòngdiǎn.',
        vi: 'Tổng hợp đề sách + đề giữa kỳ + câu bổ sung (63% Chương 2 & 4, có Bút thuận & 3 Tự luận ngắn).',
      },
      mcQuestionIds: uniqueMcIds.slice(0, 30),
      essayQuestionIds: essayChoices.map((e) => e.id),
    });
  }

  return exams;
}

export const MOCK_EXAMS: MockExam[] = buildMockExams();
