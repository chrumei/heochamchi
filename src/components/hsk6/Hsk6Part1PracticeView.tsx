import React, { useMemo, useState, useEffect } from 'react';
import {
  Volume2,
  Square,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Radio,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { HSK6_PART1_QUESTIONS, Hsk6Part1Question, Hsk6Part1SubType } from '../../data/hsk6/part1Questions';
import { useStudy } from '../../context/StudyContext';
import { ChineseText } from '../ChineseText';
import { speakChinese, stopSpeaking, isSpeechSupported } from '../../utils/speech';

interface Hsk6Part1PracticeViewProps {
  initialMistakesOnly?: boolean;
}

type SourceFilter = 'all' | 'vd' | 'ex' | 'mock1';
type TypeFilter = 'all' | Hsk6Part1SubType;

const SUBTYPE_META: Record<Hsk6Part1SubType, { zh: string; vi: string; badge: string }> = {
  joke: { zh: '笑话', vi: 'Truyện cười', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
  argument: { zh: '议论', vi: 'Nghị luận', badge: 'bg-indigo-100 text-indigo-900 border-indigo-300' },
  exposition: { zh: '说明', vi: 'Thuyết minh', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  newWord: { zh: '新词', vi: 'Từ mới / Điển cố', badge: 'bg-purple-100 text-purple-900 border-purple-300' },
  news: { zh: '新闻', vi: 'Tin tức / Số liệu', badge: 'bg-sky-100 text-sky-900 border-sky-300' },
};

export const Hsk6Part1PracticeView: React.FC<Hsk6Part1PracticeViewProps> = ({
  initialMistakesOnly = false,
}) => {
  const { hsk6Progress, recordHsk6Correct, recordHsk6Mistake, removeHsk6Mistake, showAllVi } =
    useStudy();

  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [mistakesOnly, setMistakesOnly] = useState<boolean>(initialMistakesOnly);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const [guessedType, setGuessedType] = useState<Hsk6Part1SubType | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [revealTranscriptEarly, setRevealTranscriptEarly] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const filteredQuestions = useMemo(() => {
    return HSK6_PART1_QUESTIONS.filter((q) => {
      if (mistakesOnly && !hsk6Progress.mistakeIds.includes(q.id)) return false;
      if (sourceFilter === 'vd' && !q.id.startsWith('hsk6-p1-vd-')) return false;
      if (sourceFilter === 'ex' && !q.id.startsWith('hsk6-p1-ex')) return false;
      if (sourceFilter === 'mock1' && !q.id.startsWith('hsk6-p1-m1-')) return false;
      if (typeFilter !== 'all' && q.subType !== typeFilter) return false;
      return true;
    });
  }, [sourceFilter, typeFilter, mistakesOnly, hsk6Progress.mistakeIds]);

  useEffect(() => {
    setCurrentIndex(0);
    setGuessedType(null);
    setSelectedOption(null);
    setRevealTranscriptEarly(false);
    stopSpeaking();
    setIsSpeaking(false);
  }, [sourceFilter, typeFilter, mistakesOnly]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const currentQ: Hsk6Part1Question | undefined = filteredQuestions[currentIndex];

  const handleGoQuestion = (nextIdx: number) => {
    stopSpeaking();
    setIsSpeaking(false);
    setCurrentIndex(nextIdx);
    setGuessedType(null);
    setSelectedOption(null);
    setRevealTranscriptEarly(false);
  };

  const handlePlayAudio = () => {
    if (!currentQ) return;
    speakChinese(currentQ.transcriptZh, {
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleStopAudio = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQ || selectedOption) return;
    setSelectedOption(key);
    if (key === currentQ.answer) {
      recordHsk6Correct(currentQ.id);
    } else {
      recordHsk6Mistake(currentQ.id);
    }
  };

  const speechReady = isSpeechSupported();

  return (
    <div className="space-y-4 pb-10">
      {/* Filter Controls */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tất cả (${HSK6_PART1_QUESTIONS.length})` },
                { id: 'vd', label: '5 Ví dụ mẫu' },
                { id: 'ex', label: '21 Bài tập 5 dạng' },
                { id: 'mock1', label: '15 Câu Đề 1' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSourceFilter(s.id)}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                  sourceFilter === s.id
                    ? 'bg-[#E11D48] text-white border-[#E11D48]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMistakesOnly((m) => !m)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              mistakesOnly
                ? 'bg-[#BE123C] text-white border-[#BE123C]'
                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Câu sai ({hsk6Progress.mistakeIds.length})</span>
          </button>
        </div>

        {/* Subtype Filter */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTypeFilter('all')}
            className={`min-h-[32px] px-2.5 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
              typeFilter === 'all'
                ? 'bg-[#1E293B] text-white border-[#1E293B]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
            }`}
          >
            Tất cả 5 dạng
          </button>
          {(Object.keys(SUBTYPE_META) as Hsk6Part1SubType[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setTypeFilter(st)}
              className={`min-h-[32px] px-2.5 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                typeFilter === st
                  ? 'bg-[#D97706] text-white border-[#D97706]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
              }`}
            >
              {SUBTYPE_META[st].zh} · {SUBTYPE_META[st].vi}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {filteredQuestions.length === 0 && (
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-8 text-center space-y-3">
          <div className="text-base font-bold text-[#1E293B]">
            {mistakesOnly
              ? 'Tuyệt vời! Sổ tay câu sai Phần 1 đang trống.'
              : 'Không có câu hỏi nào khớp bộ lọc hiện tại.'}
          </div>
          <button
            type="button"
            onClick={() => {
              setMistakesOnly(false);
              setSourceFilter('all');
              setTypeFilter('all');
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#E11D48] text-white text-xs font-bold cursor-pointer"
          >
            Xem toàn bộ {HSK6_PART1_QUESTIONS.length} câu
          </button>
        </div>
      )}

      {/* Question Card */}
      {currentQ && (
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 sm:p-6 space-y-5">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-[#1E293B] text-white text-xs font-extrabold">
                Câu {currentIndex + 1}/{filteredQuestions.length}
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569]">
                {currentQ.sourceTag}
              </span>
              {selectedOption && (
                <span className={`px-2.5 py-1 rounded-xl border text-xs font-bold ${SUBTYPE_META[currentQ.subType].badge}`}>
                  {SUBTYPE_META[currentQ.subType].zh} · {SUBTYPE_META[currentQ.subType].vi}
                </span>
              )}
            </div>

            {hsk6Progress.answeredCorrectIds.includes(currentQ.id) && (
              <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Đã từng làm đúng
              </span>
            )}
          </div>

          {/* Audio Player Bar */}
          <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {!isSpeaking ? (
                <button
                  type="button"
                  disabled={!speechReady}
                  onClick={handlePlayAudio}
                  className="min-h-[44px] px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Nghe đoạn văn ({speechRate}x)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="min-h-[44px] px-4 rounded-xl bg-[#BE123C] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>Dừng đọc</span>
                </button>
              )}

              <div className="flex items-center gap-1 bg-white rounded-xl p-1 border border-[#FDE68A]">
                {[0.85, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSpeechRate(r)}
                    className={`min-h-[32px] px-2 rounded-lg text-[11px] font-bold cursor-pointer ${
                      speechRate === r
                        ? 'bg-[#D97706] text-white'
                        : 'text-[#64748B] hover:bg-amber-50'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </div>

            {!selectedOption && (
              <button
                type="button"
                onClick={() => setRevealTranscriptEarly((v) => !v)}
                className="min-h-[38px] px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#475569] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {revealTranscriptEarly ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{revealTranscriptEarly ? 'Ẩn transcript' : 'Xem transcript'}</span>
              </button>
            )}
          </div>

          {/* 3-Second Subtype Guess Drill */}
          {!selectedOption && (
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 space-y-2">
              <div className="text-xs font-bold text-[#475569] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Bước 1 (3 giây): Nhìn 4 đáp án dưới đây, đoán nhanh câu này thuộc dạng nào?</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(SUBTYPE_META) as Hsk6Part1SubType[]).map((st) => {
                  const isPicked = guessedType === st;
                  const isRight = st === currentQ.subType;
                  let cls = 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#D97706]';
                  if (guessedType) {
                    if (isRight) cls = 'bg-emerald-50 text-emerald-800 border-emerald-400';
                    else if (isPicked) cls = 'bg-rose-50 text-rose-800 border-rose-400';
                  }
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setGuessedType(st)}
                      className={`min-h-[34px] px-2.5 rounded-xl border text-xs font-bold cursor-pointer ${cls}`}
                    >
                      {SUBTYPE_META[st].zh} · {SUBTYPE_META[st].vi}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Early Transcript Preview if toggled */}
          {!selectedOption && revealTranscriptEarly && (
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] p-3.5 text-sm leading-relaxed">
              <ChineseText
                text={{ zh: currentQ.transcriptZh, pinyin: '', vi: currentQ.transcriptVi }}
              />
            </div>
          )}

          {/* 4 Options A B C D */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOption === opt.key;
              const isCorrect = opt.key === currentQ.answer;
              let cardCls = 'bg-[#FAF8F5] border-[#E2E8F0] hover:border-[#D97706]';
              if (selectedOption) {
                if (isCorrect) cardCls = 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-400';
                else if (isSelected) cardCls = 'bg-rose-50 border-rose-500';
                else cardCls = 'bg-slate-50/70 border-slate-200 opacity-75';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={Boolean(selectedOption)}
                  onClick={() => handleSelectOption(opt.key)}
                  className={`min-h-[54px] p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-2.5 ${cardCls}`}
                >
                  <span
                    className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${
                      selectedOption && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : selectedOption && isSelected
                          ? 'bg-rose-600 text-white'
                          : 'bg-white border border-[#CBD5E1] text-[#1E293B]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <div className="flex-1 text-base leading-snug">
                    <ChineseText
                      text={{ zh: opt.zh, pinyin: '', vi: opt.vi }}
                      forceShowVi={Boolean(selectedOption) || showAllVi}
                      hideControls={!selectedOption}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result & Trap Explanation + Full Transcript */}
          {selectedOption && (
            <div className="space-y-3 pt-2 border-t border-[#F1F5F9]">
              <div
                className={`rounded-2xl p-4 border flex items-start justify-between gap-3 ${
                  selectedOption === currentQ.answer
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {selectedOption === currentQ.answer ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-sm">
                    <div className="font-extrabold">
                      {selectedOption === currentQ.answer
                        ? `Chính xác! Đáp án ${currentQ.answer} · ${currentQ.topic}`
                        : `Chưa đúng (Bạn chọn ${selectedOption}, đáp án là ${currentQ.answer}) · ${currentQ.topic}`}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{currentQ.trapAnalysisVi}</p>
                  </div>
                </div>

                {mistakesOnly && selectedOption === currentQ.answer && (
                  <button
                    type="button"
                    onClick={() => removeHsk6Mistake(currentQ.id)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Xóa khỏi câu sai
                  </button>
                )}
              </div>

              {/* Signal Keywords */}
              {currentQ.signalKeywords.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-[#D97706] inline-flex items-center gap-1 mr-1">
                    <Radio className="w-3.5 h-3.5" />
                    Từ khóa tín hiệu:
                  </span>
                  {currentQ.signalKeywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] text-[#92400E] font-bold border border-[#FDE68A]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {/* Transcript */}
              <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#475569]">
                    Transcript gốc (bấm trực tiếp từng chữ Hán để xem Pinyin):
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOption(null);
                      setGuessedType(null);
                    }}
                    className="text-xs font-bold text-[#64748B] hover:text-[#1E293B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Làm lại câu này</span>
                  </button>
                </div>
                <div className="text-base leading-relaxed text-[#1E293B]">
                  <ChineseText
                    text={{ zh: currentQ.transcriptZh, pinyin: '', vi: currentQ.transcriptVi }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Bottom Prev/Next Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => handleGoQuestion(currentIndex - 1)}
              className="min-h-[44px] px-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#334155] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>

            <button
              type="button"
              disabled={currentIndex >= filteredQuestions.length - 1}
              onClick={() => handleGoQuestion(currentIndex + 1)}
              className="min-h-[44px] px-4 rounded-2xl bg-[#E11D48] text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <span>Câu tiếp theo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
