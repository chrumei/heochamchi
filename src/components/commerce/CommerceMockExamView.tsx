import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Send,
  Languages,
  BookMarked,
  Award,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { COMMERCE_MOCK_EXAMS, COMMERCE_QUESTION_MAP } from '../../data/commerce/questionBank';
import { CommerceQuestion } from '../../types/commerce';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { formatQuestionCopy } from '../../utils/copyFormatters';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const CommerceMockExamView: React.FC = () => {
  const { c3Progress, saveC3ExamAttempt, recordC3Correct, showAllVi } = useStudy();

  const [selectedIdx, setSelectedIdx] = useState<number>(0); // 0 = Midterm 102, 1..5 = Final 1..5
  const [phase, setPhase] = useState<'lobby' | 'running' | 'review'>('lobby');
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(70 * 60);
  const [showExamVi, setShowExamVi] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const activeExam = COMMERCE_MOCK_EXAMS[selectedIdx] || COMMERCE_MOCK_EXAMS[0];

  const examQuestions: CommerceQuestion[] = useMemo(
    () =>
      activeExam.questionIds
        .map((id) => COMMERCE_QUESTION_MAP[id])
        .filter((q): q is CommerceQuestion => Boolean(q)),
    [activeExam]
  );

  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startExam = (idx: number) => {
    setSelectedIdx(idx);
    setAnswers({});
    setSecondsLeft(COMMERCE_MOCK_EXAMS[idx].durationMinutes * 60);
    setShowExamVi(false);
    setReviewFilter('all');
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    let correctCount = 0;
    const wrongIds: string[] = [];

    examQuestions.forEach((q) => {
      const userAns = answers[q.id];
      if (userAns === q.answer) {
        correctCount++;
        recordC3Correct(q.id);
      } else {
        wrongIds.push(q.id);
      }
    });

    const usedSeconds = activeExam.durationMinutes * 60 - secondsLeft;
    saveC3ExamAttempt({
      examId: selectedIdx,
      score: correctCount,
      totalMc: examQuestions.length,
      essaySelfScore: 0,
      completedAt: new Date().toISOString(),
      durationUsedSeconds: usedSeconds,
      wrongIds,
    });

    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const revealVi = showAllVi || showExamVi;
  const answeredCount = examQuestions.filter((q) => Boolean(answers[q.id])).length;

  // ==================== LOBBY VIEW ====================
  if (phase === 'lobby') {
    return (
      <div className="space-y-5 pb-10">
        <div className="bg-white rounded-3xl border border-[#EAE6DF] p-5 sm:p-6 space-y-2">
          <h2 className="text-xl font-extrabold text-[#1E293B]">
            Phòng Thi Thử · 50 Câu Trắc Nghiệm / 70 Phút (10 điểm)
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Bao gồm <strong>Đề Thi Giữa Kỳ Chính Thức (Mã 102)</strong> dựng lại nguyên bản từ 5 ảnh chụp đề thi + <strong>5 Đề Cuối Kỳ Mô Phỏng</strong> phân bổ 50% câu hỏi mới ở Chương 3 (商务基本礼仪).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMMERCE_MOCK_EXAMS.map((exam, idx) => {
            const record = c3Progress.examHistory[idx];
            const score10 = record ? (record.score * 0.2).toFixed(1) : null;
            return (
              <div
                key={exam.id}
                className={`rounded-3xl bg-white border-2 p-5 flex flex-col justify-between gap-4 transition-all ${
                  exam.isOriginalMidterm
                    ? 'border-[#F59E0B] bg-[#FFFBEB]/35'
                    : 'border-[#EAE6DF] hover:border-[#C4B5FD]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                        exam.isOriginalMidterm
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-[#FAF5FF] text-[#7C3AED]'
                      }`}
                    >
                      {exam.isOriginalMidterm ? 'ĐỀ GỐC GIỮA KỲ · MÃ 102' : `ĐỀ CUỐI KỲ MÔ PHỎNG #${idx}`}
                    </span>
                    {score10 !== null && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#DCFCE7] text-[#15803D]">
                        {score10}/10đ ({record.score}/50)
                      </span>
                    )}
                  </div>

                  <div className="font-zh font-extrabold text-base text-[#1E293B]">
                    {exam.title.zh}
                  </div>
                  <div className="text-sm font-bold text-[#475569]">{exam.title.vi}</div>
                  <p className="text-xs text-[#64748B]">{exam.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => startExam(idx)}
                  className={`min-h-[44px] w-full rounded-2xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    exam.isOriginalMidterm
                      ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                      : 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white'
                  }`}
                >
                  <Play className="w-4 h-4" />
                  <span>{record ? 'Làm lại đề này (70 phút)' : 'Bắt đầu làm bài (50 câu)'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== REVIEW / RESULTS SUMMARY ====================
  const correctTotal = examQuestions.filter((q) => answers[q.id] === q.answer).length;
  const finalScore10 = (correctTotal * 0.2).toFixed(1);

  const sectionGroups = [
    { label: '第一部分 · 基础知识 (1–20 题)', start: 0, end: 20 },
    { label: '第二部分 · 理解与分析 (21–40 题)', start: 20, end: 40 },
    { label: '第三部分 · 情境应用 (41–50 题)', start: 40, end: 50 },
  ];

  const jumpToQ = (idx: number) => {
    const el = document.getElementById(`c3-exam-q-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Sticky Top Exam Bar */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-[#EAE6DF] p-3 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-zh font-extrabold text-sm sm:text-base text-[#1E293B]">
            {activeExam.title.zh} · {activeExam.title.vi}
          </div>
          <div className="text-xs text-[#64748B]">
            {phase === 'running'
              ? `Đã chọn ${answeredCount}/${examQuestions.length} câu · Mỗi câu 0.2đ`
              : `Kết quả: ${correctTotal}/${examQuestions.length} câu đúng · ${finalScore10}/10 điểm`}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {phase === 'running' && (
            <div
              className={`px-3 py-1.5 rounded-xl font-mono font-extrabold text-sm flex items-center gap-1.5 ${
                secondsLeft < 300
                  ? 'bg-[#FFE4E6] text-[#BE123C]'
                  : 'bg-[#FAF5FF] text-[#6D28D9]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowExamVi((v) => !v)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              revealVi
                ? 'bg-[#B45309] text-white border-[#B45309]'
                : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{revealVi ? 'Ẩn dịch đề' : 'Hiện dịch đề'}</span>
          </button>

          {phase === 'running' ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="min-h-[38px] px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nộp bài ({answeredCount}/50)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="min-h-[38px] px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Chọn đề khác</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Banner when finished */}
      {phase === 'review' && (
        <div className="rounded-3xl bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                <Award className="w-7 h-7 text-[#FDE047]" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/80 font-bold">
                  Điểm số bài thi (0.2đ/câu)
                </div>
                <div className="text-3xl font-black">
                  {finalScore10} / 10.0{' '}
                  <span className="text-base font-semibold text-white/85">
                    ({correctTotal}/50 câu đúng)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                  reviewFilter === 'all' ? 'bg-white text-[#5B21B6]' : 'bg-white/15 text-white'
                }`}
              >
                Xem cả 50 câu
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                  reviewFilter === 'wrong' ? 'bg-[#FFE4E6] text-[#BE123C]' : 'bg-white/15 text-white'
                }`}
              >
                Chỉ xem câu sai/bỏ trống ({50 - correctTotal})
              </button>
            </div>
          </div>

          {/* Part & Chapter Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            {sectionGroups.map((sg) => {
              const sub = examQuestions.slice(sg.start, sg.end);
              const subOk = sub.filter((q) => answers[q.id] === q.answer).length;
              return (
                <div key={sg.label} className="rounded-2xl bg-white/12 px-3.5 py-2.5">
                  <div className="font-bold text-white/90">{sg.label}</div>
                  <div className="text-sm font-black mt-0.5">
                    {subOk}/{sub.length} câu ({(subOk * 0.2).toFixed(1)}đ)
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Question Navigator Grid */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 space-y-2">
        <div className="text-xs font-bold text-[#64748B]">Bảng điều hướng nhanh 50 câu:</div>
        <div className="grid grid-cols-10 gap-1.5">
          {examQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isOk = ans === q.answer;
            let cls = 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]';
            if (phase === 'running' && ans) {
              cls = 'bg-[#7C3AED] text-white border-[#7C3AED]';
            } else if (phase === 'review') {
              cls = isOk
                ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                : 'bg-[#FFE4E6] text-[#BE123C] border-[#FDA4AF]';
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToQ(idx)}
                className={`h-8 rounded-lg border text-[11px] font-bold cursor-pointer ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam Sections & Questions */}
      {sectionGroups.map((sg) => {
        const subQs = examQuestions.slice(sg.start, sg.end);
        const visibleSub = subQs
          .map((q, offset) => ({ q, num: sg.start + offset + 1, idx: sg.start + offset }))
          .filter(({ q }) => phase === 'running' || reviewFilter === 'all' || answers[q.id] !== q.answer);

        if (visibleSub.length === 0) return null;

        return (
          <div key={sg.label} className="space-y-3">
            <div className="px-4 py-2.5 rounded-2xl bg-[#FAF5FF] border border-[#DDD6FE] font-zh font-extrabold text-sm sm:text-base text-[#5B21B6]">
              {sg.label}
            </div>

            {visibleSub.map(({ q, num, idx }) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.answer;

              return (
                <div
                  key={q.id}
                  id={`c3-exam-q-${idx}`}
                  className="bg-white rounded-3xl border border-[#EAE6DF] p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-[#1E293B] text-white">
                        {String(num).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-bold text-[#7C3AED]">
                        Chương {q.chapter}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {phase === 'review' && (
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                            isCorrect ? 'text-[#15803D]' : 'text-[#BE123C]'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Đúng (+0.2đ)</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>
                                {userAns ? `Bạn chọn ${userAns}` : 'Chưa chọn'} · Đáp án {q.answer}
                              </span>
                            </>
                          )}
                        </span>
                      )}
                      <CopyButton
                        compact
                        getText={() =>
                          formatQuestionCopy({
                            prompt: q.prompt,
                            options: q.options,
                            answerLabel: phase === 'review' ? q.answer : undefined,
                            explanation: phase === 'review' ? q.explanation : undefined,
                          })
                        }
                        title="Copy câu hỏi này"
                      />
                    </div>
                  </div>

                  <div className="font-zh font-bold text-base text-[#1E293B] leading-relaxed">
                    {q.prompt.zh}
                  </div>
                  {revealVi && (
                    <div className="text-xs text-[#92400E] bg-[#FFFBEB] p-2.5 rounded-xl border border-[#FDE68A]">
                      {q.prompt.vi}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const chosen = userAns === opt.key;
                      const isKey = opt.key === q.answer;

                      let cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B] hover:bg-[#FAF5FF]';
                      if (phase === 'running' && chosen) {
                        cls = 'bg-[#FAF5FF] border-[#7C3AED] text-[#5B21B6]';
                      } else if (phase === 'review') {
                        if (isKey) {
                          cls = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]';
                        } else if (chosen && !isKey) {
                          cls = 'bg-[#FFE4E6] border-[#E11D48] text-[#881337]';
                        }
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={phase !== 'running'}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`p-3 rounded-2xl border-2 text-left flex items-start gap-2.5 transition-all ${
                            phase === 'running' ? 'cursor-pointer' : 'cursor-default'
                          } ${cls}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                              phase === 'running' && chosen
                                ? 'bg-[#7C3AED] text-white'
                                : phase === 'review' && isKey
                                  ? 'bg-[#16A34A] text-white'
                                  : phase === 'review' && chosen && !isKey
                                    ? 'bg-[#E11D48] text-white'
                                    : 'bg-white border border-[#CBD5E1] text-[#334155]'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <div className="flex-1 space-y-0.5">
                            <div className="font-zh text-sm font-semibold">{opt.text.zh}</div>
                            {(revealVi || phase === 'review') && (
                              <div className="text-[11px] opacity-85">{opt.text.vi}</div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {phase === 'review' && (
                    <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5 text-xs">
                      <div className="font-bold text-[#6D28D9] flex items-center gap-1.5">
                        <BookMarked className="w-3.5 h-3.5" />
                        <span>
                          {q.pageRef} · {q.sourceRef}
                        </span>
                      </div>
                      <ChineseText
                        text={q.explanation}
                        zhClassName="font-zh text-xs text-[#1E293B] font-semibold"
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
