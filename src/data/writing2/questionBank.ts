import { Writing2MCQuestion, Writing2EssayPrompt, Writing2MockExam } from '../../types/writing2';
import { MC_QUESTIONS_1_TO_5 } from './mcQuestions1To5';
import { MC_QUESTIONS_6_TO_10 } from './mcQuestions6To10';
import { MC_THEORY_EXTRA } from './mcTheoryAll50';
import { MC_REWRITE_EXTRA } from './mcRewriteAll50';
import { MC_VOCAB_EXTRA } from './mcVocabExtra';
import { SENTENCE_ORDER_QUESTIONS } from './sentenceOrderQuestions';
import { WRITING2_ESSAYS } from './essayPrompts';

export const WRITING2_MC_QUESTIONS: Writing2MCQuestion[] = [
  ...MC_QUESTIONS_1_TO_5,
  ...MC_QUESTIONS_6_TO_10,
  ...MC_THEORY_EXTRA,
  ...MC_REWRITE_EXTRA,
  ...MC_VOCAB_EXTRA,
  ...SENTENCE_ORDER_QUESTIONS,
];

export const WRITING2_MC_MAP: Record<string, Writing2MCQuestion> = Object.fromEntries(
  WRITING2_MC_QUESTIONS.map((q) => [q.id, q])
);

export const WRITING2_ESSAY_MAP: Record<string, Writing2EssayPrompt> = Object.fromEntries(
  WRITING2_ESSAYS.map((e) => [e.id, e])
);

export { WRITING2_ESSAYS };

/**
 * 6 Bộ đề thi thử chuẩn cấu trúc Cuối kỳ (60 phút · 10 điểm):
 * - Phần I: 20 câu 选择正确答案 (0.2đ x 20 = 4đ) phủ đều Bài 1–10 (Lý thuyết, Điền từ, Kết hợp từ, Sửa câu trang trọng, Liên câu thành đoạn)
 * - Phần II: 01 câu 成段表达 (80–100 chữ, 2đ) từ Bài 2–8
 * - Phần III: 01 câu 书信写作 (200+ chữ, 4đ) từ Bài 2–8
 */
function buildWriting2MockExams(): Writing2MockExam[] {
  const byLesson: Record<number, Writing2MCQuestion[]> = {};
  for (let l = 1; l <= 10; l++) {
    byLesson[l] = WRITING2_MC_QUESTIONS.filter((q) => q.lesson === l);
  }

  const paragraphEssays = WRITING2_ESSAYS.filter((e) => e.type === 'paragraph');
  const letterEssays = WRITING2_ESSAYS.filter((e) => e.type === 'letter');

  const exams: Writing2MockExam[] = [];
  for (let i = 0; i < 6; i++) {
    const pickedIds: string[] = [];
    // Pick 2 questions per lesson (Lessons 1..10 = 20 MCQs)
    for (let l = 1; l <= 10; l++) {
      const pool = byLesson[l];
      const q1 = pool[(i * 2) % pool.length];
      let q2 = pool[(i * 2 + 1) % pool.length];
      // Prefer including at least some sentence_order across exams
      if (q2.id === q1.id && pool.length > 1) {
        q2 = pool[(i * 2 + 2) % pool.length];
      }
      pickedIds.push(q1.id);
      if (!pickedIds.includes(q2.id)) pickedIds.push(q2.id);
    }

    // Ensure exact 20 unique MCQs
    if (pickedIds.length < 20) {
      for (const q of WRITING2_MC_QUESTIONS) {
        if (!pickedIds.includes(q.id)) {
          pickedIds.push(q.id);
          if (pickedIds.length === 20) break;
        }
      }
    }

    const pEssay = paragraphEssays[i % paragraphEssays.length];
    const lEssay = letterEssays[(i + 2) % letterEssays.length]; // mix different lesson for Part II vs Part III

    exams.push({
      id: i + 1,
      title: {
        zh: `模拟试卷（第 ${i + 1} 套）`,
        pinyin: `Mónǐ shìjuàn (Dì ${i + 1} tào)`,
        vi: `Đề thi thử số ${i + 1} (60 phút · 20 TN + 2 Tự luận)`,
      },
      mcQuestionIds: pickedIds.slice(0, 20),
      paragraphEssayId: pEssay.id,
      letterEssayId: lEssay.id,
    });
  }

  return exams;
}

export const WRITING2_MOCK_EXAMS: Writing2MockExam[] = buildWriting2MockExams();
