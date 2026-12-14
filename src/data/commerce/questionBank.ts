import {
  CommerceCategory,
  CommerceMockExam,
  CommerceQuestion,
} from '../../types/commerce';
import { COMMERCE_MIDTERM_QUESTIONS } from './midtermQuestions';
import { COMMERCE_CH1_CH2_EXTRA } from './ch1Ch2Bank';
import { COMMERCE_CH3_QUESTIONS } from './ch3Bank';

export const COMMERCE_QUESTIONS: CommerceQuestion[] = [
  ...COMMERCE_MIDTERM_QUESTIONS,
  ...COMMERCE_CH1_CH2_EXTRA,
  ...COMMERCE_CH3_QUESTIONS,
];

export const COMMERCE_QUESTION_MAP: Record<string, CommerceQuestion> = Object.fromEntries(
  COMMERCE_QUESTIONS.map((q) => [q.id, q])
);

function pickFromRotatedPool(
  pool: CommerceQuestion[],
  count: number,
  offset: number,
  alreadyUsed: Set<string>
): string[] {
  const picked: string[] = [];
  if (pool.length === 0) return picked;
  for (let step = 0; step < pool.length * 2 && picked.length < count; step++) {
    const q = pool[(offset + step) % pool.length];
    if (!alreadyUsed.has(q.id)) {
      alreadyUsed.add(q.id);
      picked.push(q.id);
    }
  }
  return picked;
}

/**
 * Xây dựng 6 đề chuẩn cấu trúc 50 câu / 70 phút (0.2đ/câu = 10đ):
 * - Đề 0: Đề Giữa Kỳ Chính Thức (试卷代码 102) nguyên bản 50 câu.
 * - Đề 1–5: 5 Đề Cuối Kỳ Mô Phỏng (20 Cơ sở + 20 Phân tích + 10 Tình huống),
 *   ưu tiên 50% (25 câu/đề) thuộc Chương 3 (商务基本礼仪 — phần chưa thi giữa kỳ) + 50% Chương 1 & 2.
 */
function buildCommerceMockExams(): CommerceMockExam[] {
  const exams: CommerceMockExam[] = [
    {
      id: 'midterm-102',
      title: {
        zh: '期中真题卷（试卷代码 102）',
        pinyin: '',
        vi: 'Đề Thi Giữa Kỳ Chính Thức · Mã 102 (Nguyên bản 50 câu)',
      },
      subtitle: 'Dựng lại chính xác 50 câu từ 5 ảnh đề giữa kỳ (Chương 1 & Chương 2 · 70 phút · 10đ)',
      durationMinutes: 70,
      isOriginalMidterm: true,
      questionIds: COMMERCE_MIDTERM_QUESTIONS.map((q) => q.id),
    },
  ];

  const byCatAndScope = (cat: CommerceCategory, isCh3: boolean) =>
    COMMERCE_QUESTIONS.filter((q) => q.category === cat && (isCh3 ? q.chapter === 3 : q.chapter !== 3));

  const ch3Basics = byCatAndScope('basics', true);
  const ch12Basics = byCatAndScope('basics', false);
  const ch3Analysis = byCatAndScope('analysis', true);
  const ch12Analysis = byCatAndScope('analysis', false);
  const ch3App = byCatAndScope('application', true);
  const ch12App = byCatAndScope('application', false);

  for (let i = 0; i < 5; i++) {
    const used = new Set<string>();
    // Part I: 20 basics (10 Ch3 + 10 Ch1/Ch2)
    const part1 = [
      ...pickFromRotatedPool(ch3Basics, 10, i * 6, used),
      ...pickFromRotatedPool(ch12Basics, 10, i * 7 + 18, used),
    ];
    // Part II: 20 analysis (9 Ch3 + 11 Ch1/Ch2)
    const part2 = [
      ...pickFromRotatedPool(ch3Analysis, 9, i * 5, used),
      ...pickFromRotatedPool(ch12Analysis, 11, i * 6 + 12, used),
    ];
    // Part III: 10 application (6 Ch3 + 4 Ch1/Ch2)
    const part3 = [
      ...pickFromRotatedPool(ch3App, 6, i * 4, used),
      ...pickFromRotatedPool(ch12App, 4, i * 4 + 8, used),
    ];

    const questionIds = [...part1, ...part2, ...part3];

    exams.push({
      id: `final-${i + 1}`,
      title: {
        zh: `期末模拟卷（第 ${i + 1} 套）`,
        pinyin: '',
        vi: `Đề Cuối Kỳ Mô Phỏng số ${i + 1} (50 câu · 70 phút)`,
      },
      subtitle: '20 Cơ sở + 20 Phân tích + 10 Tình huống · 50% Chương 3 (trọng tâm mới) + 50% Chương 1–2',
      durationMinutes: 70,
      questionIds,
    });
  }

  return exams;
}

export const COMMERCE_MOCK_EXAMS: CommerceMockExam[] = buildCommerceMockExams();
