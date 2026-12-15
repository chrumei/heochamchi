import React, { useState, useEffect } from 'react';
import { Languages, Eye, EyeOff, RotateCcw, Layers, Sparkles } from 'lucide-react';
import { Writing2LessonTheory } from '../../types/writing2';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { useStudy } from '../../context/StudyContext';

interface Writing2VocabPanelProps {
  lessonTheory: Writing2LessonTheory;
}

type VocabSubFilter = 'all' | 'vocab' | 'collocations';

export const Writing2VocabPanel: React.FC<Writing2VocabPanelProps> = ({ lessonTheory }) => {
  const { showAllVi } = useStudy();

  const [subFilter, setSubFilter] = useState<VocabSubFilter>('all');
  const [showAllExampleVi, setShowAllExampleVi] = useState<boolean>(false);
  const [revealedEx, setRevealedEx] = useState<Record<number, boolean>>({});
  const [hideVocabMeaning, setHideVocabMeaning] = useState<boolean>(false);
  const [peekVocabMeaning, setPeekVocabMeaning] = useState<Record<number, boolean>>({});
  const [maskCollocRight, setMaskCollocRight] = useState<boolean>(false);
  const [revealedColloc, setRevealedColloc] = useState<Record<number, boolean>>({});

  // Reset per-item study masks when switching lesson
  useEffect(() => {
    setRevealedEx({});
    setPeekVocabMeaning({});
    setRevealedColloc({});
  }, [lessonTheory.lesson]);

  const coreCount = lessonTheory.vocab.filter((v) => !v.isExtra).length;
  const extraCount = lessonTheory.vocab.filter((v) => v.isExtra).length;
  const collocCount = lessonTheory.collocations.length;

  const handleToggleAllExampleVi = () => {
    setShowAllExampleVi((prev) => !prev);
    setRevealedEx({});
  };

  const handleToggleMaskColloc = () => {
    setMaskCollocRight((prev) => !prev);
    setRevealedColloc({});
  };

  return (
    <div className="space-y-4">
      {/* Top Filter & Study Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5">
        {/* Filter Pills (3 compact choices: All / Vocab / Collocations) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubFilter('all')}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              subFilter === 'all'
                ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-xs'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            Tất cả ({lessonTheory.vocab.length} từ · {collocCount} cặp)
          </button>
          <button
            type="button"
            onClick={() => setSubFilter('vocab')}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              subFilter === 'vocab'
                ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            Từ vựng & Ví dụ ({lessonTheory.vocab.length})
          </button>
          <button
            type="button"
            onClick={() => setSubFilter('collocations')}
            className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1 ${
              subFilter === 'collocations'
                ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Kết hợp từ ({collocCount})</span>
          </button>
        </div>

        {/* Study Toggles */}
        <div className="flex flex-wrap items-center gap-1.5">
          {subFilter !== 'collocations' && (
            <>
              <button
                type="button"
                onClick={handleToggleAllExampleVi}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                  showAllVi || showAllExampleVi
                    ? 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-amber-50'
                }`}
                title="Bật/tắt dịch tiếng Việt cho tất cả câu ví dụ"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{showAllVi || showAllExampleVi ? 'Ẩn dịch VD' : '译 Dịch ví dụ'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setHideVocabMeaning((prev) => !prev);
                  setPeekVocabMeaning({});
                }}
                className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                  hideVocabMeaning
                    ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
                }`}
                title="Che nghĩa tiếng Việt của từ để tự nhẩm"
              >
                {hideVocabMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{hideVocabMeaning ? 'Đang che nghĩa' : 'Che nghĩa từ'}</span>
              </button>
            </>
          )}

          {subFilter !== 'vocab' && (
            <button
              type="button"
              onClick={handleToggleMaskColloc}
              className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                maskCollocRight
                  ? 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-violet-50'
              }`}
              title="Che vế thứ 2 để tự nhẩm ghép cụm từ"
            >
              {maskCollocRight ? <RotateCcw className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{maskCollocRight ? 'Đang che vế ghép' : 'Tự nhẩm ghép từ'}</span>
            </button>
          )}
        </div>
      </div>

      {/* SECTION 1: VOCABULARY + EXAMPLES */}
      {subFilter !== 'collocations' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold text-[#0F766E] flex flex-wrap items-center gap-1.5">
              <span>★ 生词表 · Bảng từ vựng đầy đủ & Câu ví dụ</span>
              <span className="px-2 py-0.5 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
                {coreCount} từ trong sách
              </span>
              {extraCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309]">
                  +{extraCount} từ bài tập
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#64748B]">
              Bấm chữ Hán trong ví dụ để xem Pinyin · Bấm 译 để dịch từng câu
            </span>
          </div>

          <div className="rounded-2xl border border-[#EAE6DF] bg-white divide-y divide-[#F1F5F9] overflow-hidden">
            {lessonTheory.vocab.map((v, idx) => {
              const isExViOpen = showAllVi || (revealedEx[idx] ?? showAllExampleVi);
              const isMeaningVisible = !hideVocabMeaning || Boolean(peekVocabMeaning[idx]);

              return (
                <div key={`${lessonTheory.lesson}-v-${idx}`} className="p-3 sm:p-3.5 space-y-2">
                  {/* Top Row: # + Word + Pinyin + POS + Meaning */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-lg bg-[#F1F5F9] text-[11px] font-bold text-[#64748B]">
                        {idx + 1}
                      </span>
                      <span className="font-zh text-base sm:text-lg font-extrabold text-[#0F766E] select-text">
                        {v.word}
                      </span>
                      <span className="font-pinyin text-xs sm:text-sm font-semibold text-[#4F46E5]">
                        {v.pinyin}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-zh font-semibold text-[#64748B]">
                        {v.pos}
                      </span>
                      {v.isExtra && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] text-[10px] font-bold">
                          Bài tập
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {isMeaningVisible ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (hideVocabMeaning) {
                              setPeekVocabMeaning((prev) => ({ ...prev, [idx]: false }));
                            }
                          }}
                          className={`text-left text-xs sm:text-sm font-semibold text-[#1E293B] ${
                            hideVocabMeaning
                              ? 'px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] cursor-pointer'
                              : 'cursor-default'
                          }`}
                        >
                          {v.vi}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setPeekVocabMeaning((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="min-h-[28px] px-2.5 py-0.5 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-xs font-bold text-[#64748B] hover:border-[#0D9488] hover:text-[#0F766E] cursor-pointer"
                        >
                          Bấm xem nghĩa
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Example Sentence Box */}
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]/80 px-3 py-2 flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-1.5">
                        <span className="shrink-0 px-1.5 py-0.2 rounded bg-[#CCFBF1] text-[#0F766E] text-[10px] font-extrabold">
                          例句
                        </span>
                        <div className="flex-1 min-w-0">
                          <ChineseText
                            text={{ zh: v.example.zh, pinyin: '', vi: v.example.vi }}
                            boldTerms={[v.word]}
                            hideControls
                            forceShowVi={isExViOpen}
                            compact
                            zhClassName="text-xs sm:text-sm text-[#334155] leading-relaxed"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedEx((prev) => ({
                            ...prev,
                            [idx]: !isExViOpen,
                          }))
                        }
                        title={isExViOpen ? 'Ẩn bản dịch câu ví dụ' : 'Dịch câu ví dụ này'}
                        className={`min-h-[26px] px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer select-none border ${
                          isExViOpen
                            ? 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]'
                            : 'bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#B45309] hover:bg-amber-50'
                        }`}
                      >
                        {isExViOpen ? 'Ẩn dịch' : '译 Dịch'}
                      </button>
                      <CopyButton
                        compact
                        getText={() =>
                          isExViOpen
                            ? `${v.word} (${v.pinyin}) — ${v.vi}\n${v.example.zh}\n(${v.example.vi})`
                            : `${v.word}: ${v.example.zh}`
                        }
                        title="Copy từ và câu ví dụ"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: COLLOCATIONS (词语搭配 · 五、(二)) */}
      {subFilter !== 'vocab' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold text-[#6D28D9] flex items-center gap-1.5">
              <span>五、（二）词语搭配 · Kết hợp từ trọng tâm ({collocCount} cặp trong sách)</span>
            </div>
            {maskCollocRight && (
              <span className="text-[11px] font-semibold text-[#6D28D9]">
                Bấm từng thẻ để kiểm tra đáp án vế 2
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {lessonTheory.collocations.map((col, idx) => {
              const isRevealed = !maskCollocRight || Boolean(revealedColloc[idx]);

              return (
                <div
                  key={`${lessonTheory.lesson}-col-${idx}`}
                  onClick={() => {
                    if (maskCollocRight) {
                      setRevealedColloc((prev) => ({ ...prev, [idx]: !prev[idx] }));
                    }
                  }}
                  className={`rounded-2xl border p-3 transition-all space-y-1.5 ${
                    maskCollocRight ? 'cursor-pointer' : ''
                  } ${
                    isRevealed
                      ? 'bg-[#F5F3FF]/50 border-[#DDD6FE]'
                      : 'bg-white border-dashed border-[#C4B5FD] hover:bg-[#FAF5FF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-zh">
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded bg-[#EDE9FE] text-[10px] font-sans font-bold text-[#6D28D9]">
                        {idx + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-white border border-[#E2E8F0] font-bold text-[#1E293B]">
                        {col.left}
                      </span>
                      <span className="text-[#94A3B8] font-sans font-bold">+</span>
                      {isRevealed ? (
                        <span className="px-2 py-0.5 rounded-lg bg-[#EDE9FE] border border-[#C4B5FD] font-bold text-[#5B21B6]">
                          {col.right}
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#FAF5FF] border border-dashed border-[#A78BFA] font-sans text-[11px] font-bold text-[#7C3AED]">
                          ??? (Bấm xem)
                        </span>
                      )}
                    </div>

                    {isRevealed && (
                      <CopyButton
                        compact
                        getText={() => `${col.phrase} — ${col.vi}`}
                        title="Copy cụm kết hợp từ"
                      />
                    )}
                  </div>

                  {isRevealed ? (
                    <div className="pl-1 space-y-0.5">
                      <ChineseText
                        text={{ zh: col.phrase, pinyin: '', vi: col.vi }}
                        boldTerms={[col.left, col.right]}
                        hideControls
                        forceShowVi
                        compact
                        zhClassName="text-sm sm:text-base font-extrabold text-[#5B21B6]"
                      />
                      {col.note && (
                        <div className="text-[11px] text-[#64748B] italic pl-2.5">
                          * {col.note}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-[11px] text-[#64748B] pl-1">
                      Hãy nhẩm từ đi cùng với <span className="font-zh font-bold text-[#1E293B]">{col.left}</span> rồi bấm xem kết quả
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
