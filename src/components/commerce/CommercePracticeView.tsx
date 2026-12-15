import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Languages,
  AlertCircle,
  RotateCcw,
  BookMarked,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { COMMERCE_QUESTIONS } from '../../data/commerce/questionBank';
import { CommerceCategory, CommerceChapterId } from '../../types/commerce';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { formatQuestionCopy } from '../../utils/copyFormatters';

interface CommercePracticeViewProps {
  initialMistakesOnly?: boolean;
}

const CATEGORY_LABELS: Record<'all' | CommerceCategory | 'midterm', { zh: string; vi: string }> = {
  all: { zh: '全部题型', vi: 'Tất cả dạng' },
  basics: { zh: '一、基础知识', vi: 'I. Kiến thức cơ sở' },
  analysis: { zh: '二、理解与分析', vi: 'II. Hiểu & Phân tích' },
  application: { zh: '三、情境应用', vi: 'III. Tình huống' },
  midterm: { zh: '期中102真题', vi: 'Chỉ Đề giữa kỳ 102' },
};

export const CommercePracticeView: React.FC<CommercePracticeViewProps> = ({
  initialMistakesOnly = false,
}) => {
  const { c3Progress, recordC3Correct, recordC3Mistake, showAllVi } = useStudy();

  const [filterCh, setFilterCh] = useState<'all' | CommerceChapterId>('all');
  const [filterCat, setFilterCat] = useState<'all' | CommerceCategory | 'midterm'>('all');
  const [mistakesOnly, setMistakesOnly] = useState<boolean>(initialMistakesOnly);
  const [qIdx, setQIdx] = useState<number>(0);

  // Selected answer & per-question Vietnamese translation toggle
  const [picked, setPicked] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [showQVi, setShowQVi] = useState<boolean>(false);

  const filteredQuestions = useMemo(() => {
    return COMMERCE_QUESTIONS.filter((q) => {
      if (mistakesOnly && !c3Progress.mistakeIds.includes(q.id)) return false;
      if (filterCh !== 'all' && q.chapter !== filterCh) return false;
      if (filterCat === 'midterm' && !q.isMidtermOriginal) return false;
      if (filterCat !== 'all' && filterCat !== 'midterm' && q.category !== filterCat) return false;
      return true;
    });
  }, [mistakesOnly, c3Progress.mistakeIds, filterCh, filterCat]);

  const safeIdx = Math.min(qIdx, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIdx];

  const handleFilterChange = (fn: () => void) => {
    fn();
    setQIdx(0);
    setPicked(null);
    setShowQVi(false);
  };

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQ || picked !== null) return;
    setPicked(key);
    if (key === currentQ.answer) {
      recordC3Correct(currentQ.id);
    } else {
      recordC3Mistake(currentQ.id);
    }
  };

  const handlePrev = () => {
    if (safeIdx > 0) {
      setQIdx(safeIdx - 1);
      setPicked(null);
      setShowQVi(false);
    }
  };

  const handleNext = () => {
    if (safeIdx < filteredQuestions.length - 1) {
      setQIdx(safeIdx + 1);
      setPicked(null);
      setShowQVi(false);
    }
  };

  const revealVi = showAllVi || showQVi;

  return (
    <div className="space-y-5 pb-10">
      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 1, 2, 3] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => handleFilterChange(() => setFilterCh(ch))}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                  filterCh === ch
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-[#FAF5FF]'
                }`}
              >
                {ch === 'all' ? 'Tất cả 3 Chương' : `Chương ${ch}${ch === 3 ? ' (Mới)' : ''}`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleFilterChange(() => setMistakesOnly((v) => !v))}
            className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              mistakesOnly
                ? 'bg-[#E11D48] text-white border-[#E11D48]'
                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Chỉ câu sai ({c3Progress.mistakeIds.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F1F5F9]">
          {(['all', 'basics', 'analysis', 'application', 'midterm'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilterChange(() => setFilterCat(cat))}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                filterCat === cat
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-50'
              }`}
            >
              {CATEGORY_LABELS[cat].vi}
            </button>
          ))}
          <span className="ml-auto text-xs font-bold text-[#6D28D9]">
            {filteredQuestions.length} câu phù hợp
          </span>
        </div>
      </div>

      {/* Empty State */}
      {!currentQ ? (
        <div className="bg-white rounded-3xl border border-[#EAE6DF] p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
          <div className="font-bold text-base text-[#1E293B]">
            Không có câu nào trong bộ lọc này!
          </div>
          <p className="text-xs text-[#64748B]">
            Bạn đã xử lý xong các câu sai hoặc bộ lọc hiện tại trống.
          </p>
          <button
            type="button"
            onClick={() =>
              handleFilterChange(() => {
                setMistakesOnly(false);
                setFilterCh('all');
                setFilterCat('all');
              })
            }
            className="min-h-[40px] px-4 rounded-xl bg-[#7C3AED] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Hiển thị tất cả câu hỏi</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#EAE6DF] p-5 sm:p-7 space-y-5 shadow-2xs">
          {/* Question Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl text-xs font-extrabold bg-[#7C3AED] text-white">
                Câu {safeIdx + 1} / {filteredQuestions.length}
              </span>
              <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-[#FAF5FF] text-[#6D28D9] border border-[#E9D5FF]">
                Chương {currentQ.chapter}
              </span>
              <span className="px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#EEF2FF] text-[#4338CA]">
                {CATEGORY_LABELS[currentQ.category].vi}
              </span>
              {currentQ.isMidtermOriginal && (
                <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-[#FEF3C7] text-[#B45309]">
                  Đề GK 102 · Câu {currentQ.midtermNumber}
                </span>
              )}
              {c3Progress.answeredCorrectIds.includes(currentQ.id) && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#DCFCE7] text-[#15803D]">
                  Đã đúng
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <CopyButton
                compact
                getText={() =>
                  formatQuestionCopy({
                    prompt: currentQ.prompt,
                    options: currentQ.options,
                    answerLabel: picked !== null ? currentQ.answer : undefined,
                    explanation: picked !== null ? currentQ.explanation : undefined,
                  })
                }
                title="Copy câu hỏi này"
              />
              <button
                type="button"
                onClick={() => setShowQVi((v) => !v)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                  revealVi
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] hover:bg-[#FEF3C7]'
                }`}
                title="Bật/tắt dịch tiếng Việt cho câu hỏi đang làm"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{revealVi ? 'Ẩn dịch đề' : 'Dịch đề Việt'}</span>
              </button>
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-2">
            <ChineseText
              text={currentQ.prompt}
              zhClassName="font-zh text-lg sm:text-xl font-bold text-[#1E293B] leading-relaxed"
              hideControls
            />
            {revealVi && (
              <div className="p-3 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] text-xs sm:text-sm text-[#92400E] font-medium">
                {currentQ.prompt.vi}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-2.5">
            {currentQ.options.map((opt) => {
              const isPicked = picked === opt.key;
              const isAnswer = opt.key === currentQ.answer;
              let cardClass =
                'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-[#FAF5FF] hover:border-[#C4B5FD] text-[#1E293B]';
              if (picked !== null) {
                if (isAnswer) {
                  cardClass = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]';
                } else if (isPicked && !isAnswer) {
                  cardClass = 'bg-[#FFE4E6] border-[#E11D48] text-[#881337]';
                } else {
                  cardClass = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                }
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                    picked === null ? 'cursor-pointer' : 'cursor-default'
                  } ${cardClass}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                      picked !== null && isAnswer
                        ? 'bg-[#16A34A] text-white'
                        : picked !== null && isPicked && !isAnswer
                          ? 'bg-[#E11D48] text-white'
                          : 'bg-white border border-[#CBD5E1] text-[#334155]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="font-zh text-sm sm:text-base font-semibold leading-snug">
                      {opt.text.zh}
                    </div>
                    {(revealVi || picked !== null) && (
                      <div className="text-xs opacity-90">{opt.text.vi}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation & Citation (revealed after picking) */}
          {picked !== null && (
            <div
              className={`p-4 rounded-2xl border-2 space-y-2 ${
                picked === currentQ.answer
                  ? 'bg-[#F0FDF4] border-[#86EFAC]'
                  : 'bg-[#FFF1F2] border-[#FDA4AF]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-extrabold text-sm">
                  {picked === currentQ.answer ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                      <span className="text-[#15803D]">Chính xác! Đáp án {currentQ.answer}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-[#E11D48]" />
                      <span className="text-[#BE123C]">
                        Chưa đúng · Đáp án chuẩn là {currentQ.answer} (đã lưu vào Sổ tay lỗi sai)
                      </span>
                    </>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white border border-[#E2E8F0] text-[11px] font-bold text-[#6D28D9]">
                  <BookMarked className="w-3.5 h-3.5" />
                  {currentQ.pageRef} · {currentQ.sourceRef}
                </span>
              </div>

              <ChineseText
                text={currentQ.explanation}
                zhClassName="font-zh text-xs sm:text-sm font-semibold text-[#1E293B]"
                compact
              />
            </div>
          )}

          {/* Bottom Nav */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F1F5F9]">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={handlePrev}
              className="min-h-[42px] px-4 rounded-xl border border-[#E2E8F0] bg-white text-xs font-bold text-[#334155] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>

            <div className="text-xs text-[#64748B] font-medium">
              {picked === null ? 'Chọn A/B/C/D để xem giải thích & số trang sách' : 'Nhấn Câu tiếp để tiếp tục'}
            </div>

            <button
              type="button"
              disabled={safeIdx >= filteredQuestions.length - 1}
              onClick={handleNext}
              className="min-h-[42px] px-4 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <span>Câu tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
