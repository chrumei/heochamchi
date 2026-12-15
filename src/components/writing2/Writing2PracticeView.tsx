import React, { useState, useMemo } from 'react';
import {
  Dumbbell,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Eye,
  EyeOff,
  Keyboard,
} from 'lucide-react';
import { WRITING2_MC_QUESTIONS, WRITING2_ESSAYS } from '../../data/writing2/questionBank';
import { Writing2MCCategory, Writing2MCQuestion, Writing2EssayPrompt } from '../../types/writing2';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { useStudy } from '../../context/StudyContext';
import { countHanzi } from '../TypingPad';
import { Writing2EssaySampleBox } from './Writing2EssaySampleBox';
import { formatQuestionCopy } from '../../utils/copyFormatters';

interface Writing2PracticeViewProps {
  initialMistakesOnly?: boolean;
}

type PracticeMode = 'mc_all' | Writing2MCCategory | 'essay_paragraph' | 'essay_letter';

const CATEGORY_TABS: { id: PracticeMode; zh: string; vi: string }[] = [
  { id: 'mc_all', zh: '全部选择题', vi: 'Tất cả TN' },
  { id: 'theory', zh: '理论与结构', vi: 'Lý thuyết' },
  { id: 'vocab_fill', zh: '选词填空', vi: 'Điền từ' },
  { id: 'collocation', zh: '词语搭配', vi: 'Kết hợp từ' },
  { id: 'formal_rewrite', zh: '正式表达改写', vi: 'Viết trang trọng' },
  { id: 'sentence_order', zh: '连句成段', vi: 'Sắp xếp đoạn' },
  { id: 'essay_paragraph', zh: '成段表达 (80–100字)', vi: 'Viết đoạn (Bài 2–8)' },
  { id: 'essay_letter', zh: '书信写作 (≥200字)', vi: 'Viết thư (Bài 2–8)' },
];

export const Writing2PracticeView: React.FC<Writing2PracticeViewProps> = ({
  initialMistakesOnly = false,
}) => {
  const { w2Progress, recordW2Correct, recordW2Mistake, removeW2Mistake, setWhiteboardOpen } = useStudy();
  const [selectedLesson, setSelectedLesson] = useState<number | 'all'>('all');
  const [selectedMode, setSelectedMode] = useState<PracticeMode>('mc_all');
  const [mistakesOnly, setMistakesOnly] = useState<boolean>(initialMistakesOnly);
  const [started, setStarted] = useState<boolean>(initialMistakesOnly);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Essay practice state: show sample immediately, toggle typing panel on the right
  const [essayDraft, setEssayDraft] = useState('');
  const [showSample, setShowSample] = useState(true);
  const [showTyping, setShowTyping] = useState(false);
  const [showViHint, setShowViHint] = useState(false);

  const isEssayMode = selectedMode === 'essay_paragraph' || selectedMode === 'essay_letter';

  const filteredMc: Writing2MCQuestion[] = useMemo(() => {
    if (isEssayMode && !mistakesOnly) return [];
    let list = WRITING2_MC_QUESTIONS;
    if (mistakesOnly) {
      list = list.filter((q) => w2Progress.mistakeIds.includes(q.id));
    } else {
      if (selectedLesson !== 'all') {
        list = list.filter((q) => q.lesson === selectedLesson);
      }
      if (selectedMode !== 'mc_all') {
        list = list.filter((q) => q.category === selectedMode);
      }
    }
    return list;
  }, [selectedLesson, selectedMode, mistakesOnly, w2Progress.mistakeIds, isEssayMode]);

  const filteredEssays: Writing2EssayPrompt[] = useMemo(() => {
    if (!isEssayMode || mistakesOnly) return [];
    const targetType = selectedMode === 'essay_paragraph' ? 'paragraph' : 'letter';
    let list = WRITING2_ESSAYS.filter((e) => e.type === targetType);
    if (selectedLesson !== 'all') {
      list = list.filter((e) => e.lesson === selectedLesson);
    }
    return list;
  }, [selectedLesson, selectedMode, isEssayMode, mistakesOnly]);

  const activeListLength = isEssayMode && !mistakesOnly ? filteredEssays.length : filteredMc.length;
  const currentMc = !isEssayMode || mistakesOnly ? filteredMc[currentIdx] : undefined;
  const currentEssay = isEssayMode && !mistakesOnly ? filteredEssays[currentIdx] : undefined;

  const handleStart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setEssayDraft('');
    setShowSample(true);
    setShowTyping(false);
    setShowViHint(false);
    setStarted(true);
  };

  const handleSelectOption = (key: string) => {
    if (submitted || !currentMc) return;
    setSelectedOpt(key);
    setSubmitted(true);
    if (key === currentMc.answer) {
      recordW2Correct(currentMc.id);
    } else {
      recordW2Mistake(currentMc.id);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeListLength) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
      setSubmitted(false);
      setEssayDraft('');
      setShowSample(true);
      setShowViHint(false);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
      setSelectedOpt(null);
      setSubmitted(false);
      setEssayDraft('');
      setShowSample(true);
      setShowViHint(false);
    }
  };

  // ==================== FILTER PICKER SCREEN ====================
  if (!started) {
    return (
      <div className="space-y-5 pb-10">
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#1E293B] font-zh flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-[#0D9488]" />
                <span>分课专项练习 · Chọn bài & dạng ôn tập</span>
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Chọn bài (Bài 1–10) và kỹ năng muốn luyện; câu sắp xếp & tự luận giữ nguyên văn file ôn thi.
              </p>
            </div>
            {w2Progress.mistakeIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMistakesOnly(true);
                  setCurrentIdx(0);
                  setStarted(true);
                }}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#FFE4E6] text-[#BE123C] text-xs font-bold hover:bg-[#FECDD3] cursor-pointer"
              >
                Ôn {w2Progress.mistakeIds.length} câu sai
              </button>
            )}
          </div>

          {/* Lesson Filter */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider">1. Chọn Bài (第1–10课)</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLesson('all')}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                  selectedLesson === 'all'
                    ? 'bg-[#0D9488] text-white border-[#0D9488]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                }`}
              >
                全部 (1–10课)
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setSelectedLesson(l)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border cursor-pointer font-zh ${
                    selectedLesson === l
                      ? 'bg-[#0D9488] text-white border-[#0D9488]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  第{l}课
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider">2. Chọn Dạng bài</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORY_TABS.map((t) => {
                const active = selectedMode === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedMode(t.id)}
                    className={`min-h-[52px] p-2.5 rounded-2xl text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F0FDFA] border-[#0D9488] text-[#0F766E] shadow-2xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:bg-white'
                    }`}
                  >
                    <div className="font-zh font-bold text-xs sm:text-sm">{t.zh}</div>
                    <div className="text-[11px] opacity-80">{t.vi}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start Button */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9]">
            <div className="text-sm font-bold text-[#1E293B]">
              Số câu phù hợp:{' '}
              <span className="text-[#0D9488] text-base">{activeListLength}</span>
              {isEssayMode && selectedLesson !== 'all' && (selectedLesson < 2 || selectedLesson > 8) && (
                <span className="ml-2 text-xs font-normal text-[#D97706]">
                  (Lưu ý: Phần tự luận chỉ thi từ Bài 2 đến Bài 8)
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={activeListLength === 0}
              onClick={handleStart}
              className={`min-h-[46px] px-6 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all ${
                activeListLength > 0
                  ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer shadow-sm'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Bắt đầu luyện ({activeListLength} bài)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== EMPTY STATE ====================
  if (activeListLength === 0) {
    return (
      <div className="rounded-3xl bg-white border border-[#EAE6DF] p-8 text-center space-y-4">
        <div className="text-lg font-bold text-[#1E293B]">Không có câu hỏi nào trong mục này</div>
        <button
          type="button"
          onClick={() => {
            setMistakesOnly(false);
            setStarted(false);
          }}
          className="min-h-[42px] px-5 rounded-xl bg-[#0D9488] text-white text-sm font-bold cursor-pointer"
        >
          Quay lại chọn bộ lọc
        </button>
      </div>
    );
  }

  // ==================== ESSAY PRACTICE SCREEN ====================
  if (currentEssay) {
    const hanziCount = countHanzi(essayDraft);
    const meetsRange = currentEssay.maxChars
      ? hanziCount >= currentEssay.minChars && hanziCount <= currentEssay.maxChars + 15
      : hanziCount >= currentEssay.minChars;

    return (
      <div className="space-y-4 pb-10">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-[#EAE6DF]">
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="min-h-[36px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Đổi bộ lọc</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E]">{currentEssay.sourceRef}</span>
            <span className="text-[#475569]">
              Bài {currentIdx + 1} / {activeListLength}
            </span>
          </div>
        </div>

        {/* Main Essay Area: Left = Prompt & Sample, Right = Typing Practice (when toggled) */}
        <div className={showTyping ? 'grid grid-cols-1 lg:grid-cols-2 gap-4 items-start' : 'space-y-4'}>
          {/* Left Column: Prompt + Sample Answer */}
          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#0284C7]">{currentEssay.lessonTitle}</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowViHint((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#FEF3C7] text-[#B45309] text-xs font-bold cursor-pointer"
                >
                  {showViHint ? 'Ẩn dịch & gợi ý' : '译 Dịch & Gợi ý đề'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSample((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F1F5F9] text-[#475569] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  {showSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showSample ? 'Ẩn bài mẫu' : 'Hiện bài mẫu'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTyping((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    showTyping
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-xs'
                  }`}
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>{showTyping ? 'Đóng tập gõ' : 'Mở tập gõ bên phải'}</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[#64748B]">Đề bài:</span>
                <CopyButton
                  compact
                  getText={() => `${currentEssay.prompt}\n(${currentEssay.promptVi})`}
                  title="Copy đề bài"
                />
              </div>
              <div className="font-zh text-base sm:text-lg font-semibold text-[#1E293B] leading-relaxed">
                {currentEssay.prompt}
              </div>
            </div>

            {showViHint && (
              <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#78350F] space-y-1">
                <div>
                  <strong className="text-[#92400E]">Dịch đề:</strong> {currentEssay.promptVi}
                </div>
                <div className="text-[#92400E]/90">
                  <strong>Gợi ý viết:</strong> {currentEssay.viHint}
                </div>
              </div>
            )}

            {/* Sample Answer shown immediately by default */}
            {showSample && <Writing2EssaySampleBox essay={currentEssay} />}

            {/* Checklist */}
            <div className="flex flex-wrap gap-1.5">
              {currentEssay.checklist.map((item, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-zh text-[#475569]"
                >
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Typing Practice Panel */}
          {showTyping && (
            <div className="rounded-3xl bg-white border-2 border-[#0D9488]/30 p-5 space-y-3 lg:sticky lg:top-20">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-extrabold text-[#0F766E] flex items-center gap-1.5">
                  <Keyboard className="w-4 h-4" />
                  <span>Tập gõ tiếng Trung</span>
                </div>
                <span className={`text-xs font-extrabold ${meetsRange ? 'text-[#15803D]' : 'text-[#0284C7]'}`}>
                  Số chữ Hán: {hanziCount} /{' '}
                  {currentEssay.maxChars
                    ? `${currentEssay.minChars}–${currentEssay.maxChars}字`
                    : `≥${currentEssay.minChars}字`}
                </span>
              </div>

              <textarea
                value={essayDraft}
                onChange={(e) => setEssayDraft(e.target.value)}
                rows={currentEssay.type === 'letter' ? 14 : 7}
                placeholder="Nhìn đề/bài mẫu bên trái và gõ lại hoặc tự viết tại đây..."
                className="w-full p-3.5 rounded-2xl border border-[#CBD5E1] focus:border-[#0D9488] focus:outline-none font-zh text-base leading-relaxed"
              />

              <div className="flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setEssayDraft('')}
                  className="px-3 py-1.5 rounded-xl bg-[#FEF2F2] text-[#DC2626] font-bold cursor-pointer"
                >
                  Xóa nháp
                </button>
                <button
                  type="button"
                  onClick={() => setWhiteboardOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] font-bold cursor-pointer"
                >
                  Mở Bảng gõ toàn màn hình
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={handlePrev}
            className="min-h-[42px] px-4 rounded-xl bg-white border border-[#EAE6DF] text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bài trước</span>
          </button>
          <button
            type="button"
            disabled={currentIdx + 1 >= activeListLength}
            onClick={handleNext}
            className="min-h-[42px] px-4 rounded-xl bg-[#0D9488] text-white text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
          >
            <span>Bài tiếp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ==================== MC PRACTICE SCREEN ====================
  if (!currentMc) return null;

  return (
    <div className="space-y-4 pb-10">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 rounded-2xl border border-[#EAE6DF]">
        <button
          type="button"
          onClick={() => {
            setMistakesOnly(false);
            setStarted(false);
          }}
          className="min-h-[36px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{mistakesOnly ? 'Thoát ôn lỗi sai' : 'Đổi bộ lọc'}</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E]">{currentMc.sourceRef}</span>
          <span className="text-[#475569]">
            Câu {currentIdx + 1} / {activeListLength}
          </span>
          <CopyButton
            compact
            getText={() =>
              formatQuestionCopy({
                prompt: currentMc.prompt,
                options: currentMc.options,
                answerLabel: submitted ? currentMc.answer : undefined,
                explanation: submitted ? currentMc.explanation : undefined,
              })
            }
            title="Copy câu hỏi này"
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
        <div className="whitespace-pre-line">
          <ChineseText
            text={currentMc.prompt}
            zhClassName="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed"
          />
        </div>

        <div className="space-y-2.5">
          {currentMc.options.map((opt) => {
            const isSelected = selectedOpt === opt.key;
            const isCorrect = opt.key === currentMc.answer;
            let cls = 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#0D9488]';
            if (submitted) {
              if (isCorrect) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
              else if (isSelected) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
              else cls = 'bg-slate-50 border-slate-200 opacity-70';
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={submitted}
                onClick={() => handleSelectOption(opt.key)}
                className={`w-full min-h-[48px] p-3.5 rounded-2xl border-2 text-left transition-all flex items-start gap-3 cursor-pointer ${cls}`}
              >
                <span className="w-7 h-7 rounded-lg bg-white border border-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {opt.key}
                </span>
                <div className="flex-1 min-w-0">
                  <ChineseText text={opt.text} compact zhClassName="text-sm sm:text-base font-semibold" />
                </div>
                {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />}
                {submitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {submitted && (
          <div className="space-y-3 pt-2">
            <div
              className={`p-4 rounded-2xl border ${
                selectedOpt === currentMc.answer
                  ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                  : 'bg-[#FFFBEB] border-[#FDE68A]'
              }`}
            >
              <div className="text-xs font-extrabold text-[#1E293B] mb-1">
                {selectedOpt === currentMc.answer ? '✓ Chính xác!' : `✗ Đáp án đúng là ${currentMc.answer}`}
              </div>
              <ChineseText text={currentMc.explanation} zhClassName="text-sm text-[#334155]" />
            </div>

            {/* Extra rich details for 连句成段 from user's doc */}
            {currentMc.orderDetails && (
              <div className="p-4 rounded-2xl bg-[#F0FDFA] border border-[#99F6E4] space-y-3">
                <div className="text-xs font-extrabold text-[#0F766E] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Thứ tự chuẩn, Dịch nghĩa & Mẹo nhớ (từ file ôn cuối)</span>
                </div>
                <div className="space-y-1.5">
                  {currentMc.orderDetails.sentences.map((s, sIdx) => (
                    <div key={sIdx} className="p-2.5 rounded-xl bg-white border border-[#CCFBF1] text-xs space-y-0.5">
                      <div className="font-zh font-bold text-[#1E293B]">
                        {sIdx + 1}. {s.text}
                      </div>
                      <div className="text-[#475569]">{s.vi}</div>
                    </div>
                  ))}
                </div>
                <div className="text-xs space-y-1 text-[#0F766E]">
                  <div>
                    <strong>Mẹo nhớ chuỗi từ khóa:</strong>{' '}
                    <span className="font-zh font-bold">{currentMc.orderDetails.keywordChain}</span>
                  </div>
                  <div className="text-[#334155]">
                    <strong>Câu chuyện liên kết:</strong> {currentMc.orderDetails.storyTip}
                  </div>
                </div>
              </div>
            )}

            {mistakesOnly && selectedOpt === currentMc.answer && (
              <button
                type="button"
                onClick={() => removeW2Mistake(currentMc.id)}
                className="text-xs font-bold text-[#15803D] underline cursor-pointer"
              >
                Đã thuộc câu này — Xóa khỏi Sổ tay lỗi sai
              </button>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={handlePrev}
          className="min-h-[42px] px-4 rounded-xl bg-white border border-[#EAE6DF] text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Câu trước</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedOpt(null);
              setSubmitted(false);
            }}
            className="min-h-[42px] px-3.5 rounded-xl bg-white border border-[#EAE6DF] text-xs font-bold text-[#475569] cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Làm lại</span>
          </button>

          <button
            type="button"
            disabled={currentIdx + 1 >= activeListLength}
            onClick={handleNext}
            className="min-h-[42px] px-4 rounded-xl bg-[#0D9488] text-white text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
          >
            <span>Câu tiếp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
