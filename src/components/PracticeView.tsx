import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  AlertCircle,
  PenTool,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questionBank';
import { AnyQuestion, ChapterId, QuestionType, EssayQuestion } from '../types/study';
import { ChineseText } from './ChineseText';
import { StrokeAnimation } from './StrokeAnimation';
import { useStudy } from '../context/StudyContext';
import { CopyButton } from './CopyButton';
import { formatQuestionCopy } from '../utils/copyFormatters';

interface PracticeViewProps {
  initialMistakesOnly?: boolean;
}

const CHAPTER_FILTERS: { id: 'all' | ChapterId; label: string }[] = [
  { id: 'all', label: '全部章节' },
  { id: 1, label: '第一章' },
  { id: 2, label: '第二章 · 重点' },
  { id: 3, label: '第三章' },
  { id: 4, label: '第四章 · 重点' },
];

const SKILL_TABS: { id: QuestionType; zh: string; vi: string }[] = [
  { id: 'tf', zh: '判断题', vi: 'Đúng / Sai' },
  { id: 'abcd', zh: '选择题', vi: 'A-B-C-D' },
  { id: 'fill', zh: '填空题', vi: 'Điền trống' },
  { id: 'stroke', zh: '笔顺选择', vi: 'Bút thuận' },
  { id: 'essay', zh: '简答题', vi: 'Tự luận ngắn' },
];

const EssayFlashcard: React.FC<{ q: EssayQuestion }> = ({ q }) => {
  const [flipped, setFlipped] = useState(false);
  const [draft, setDraft] = useState('');
  const [showSample, setShowSample] = useState(false);
  const { setWhiteboardOpen } = useStudy();

  return (
    <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F3E8FF] text-[#7E22CE] font-zh">
          第{q.chapter}章 · 简答题{q.pageTag ? ` · ${q.pageTag}` : ''}
        </span>
        <div className="flex items-center gap-1.5">
          <CopyButton
            compact
            getText={() =>
              `${q.prompt.zh}\n(${q.prompt.vi})\n\nĐáp án gợi ý:\n${q.sampleAnswer.zh}\n(${q.sampleAnswer.vi})`
            }
            title="Copy câu hỏi và đáp án"
          />
          <button
            type="button"
            onClick={() => setWhiteboardOpen(true)}
            className="min-h-[36px] px-2.5 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] text-xs font-bold flex items-center gap-1 hover:bg-[#FFE4E6] cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5" />
            <span className="font-zh">用白板写</span>
          </button>
          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            className="min-h-[36px] px-3 rounded-xl bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold flex items-center gap-1 hover:bg-[#E0E7FF] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="font-zh">{flipped ? '看题目' : '翻转闪卡'}</span>
          </button>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <div
          className={`relative transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className={`${flipped ? 'hidden' : 'block'} p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF]`}>
            <ChineseText text={q.prompt} zhClassName="text-base sm:text-lg font-bold text-[#1E293B]" />
          </div>

          {/* Back */}
          <div
            className={`${
              flipped ? 'block rotate-y-180' : 'hidden'
            } p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-3`}
          >
            <div className="text-xs font-bold text-[#15803D] font-zh">得分关键词 (Từ khóa ăn điểm):</div>
            <div className="flex flex-wrap gap-2">
              {q.keywords.map((kw, i) => (
                <div key={i} className="bg-white px-3 py-1.5 rounded-xl border border-[#86EFAC]">
                  <ChineseText text={kw} zhClassName="text-sm font-semibold text-[#166534]" compact />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Draft & Compare */}
      <div className="space-y-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="在此输入答题提纲（或打开右侧白板在iPad上手写）..."
          rows={3}
          className="w-full rounded-2xl border border-[#CBD5E1] p-3 text-sm font-zh focus:outline-none focus:border-[#FF6B4A] bg-[#FAF8F5]/50"
        />
        <button
          type="button"
          onClick={() => setShowSample((v) => !v)}
          className="min-h-[42px] px-4 rounded-xl bg-[#1E293B] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span className="font-zh">{showSample ? '隐藏参考答案' : '查看参考答案与关键词'}</span>
        </button>

        {showSample && (
          <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2.5">
            <div className="text-xs font-bold text-[#15803D] font-zh">参考答案：</div>
            <ChineseText text={q.sampleAnswer} zhClassName="text-sm sm:text-base text-[#1E293B]" />
          </div>
        )}
      </div>
    </div>
  );
};

export const PracticeView: React.FC<PracticeViewProps> = ({ initialMistakesOnly = false }) => {
  const { progress, recordCorrect, recordMistake } = useStudy();

  const [sourceFilter, setSourceFilter] = useState<'textbook' | 'midterm' | 'supplement'>('textbook');
  const [chapter, setChapter] = useState<'all' | ChapterId>('all');
  const [skill, setSkill] = useState<QuestionType | null>(initialMistakesOnly ? 'abcd' : null);
  const [mistakesOnly, setMistakesOnly] = useState(initialMistakesOnly);

  // Per-question user state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});
  const [checkedFill, setCheckedFill] = useState<Record<string, boolean>>({});
  const [shakeId, setShakeId] = useState<string | null>(null);

  const hasChosenMode = mistakesOnly || skill !== null;

  const filteredQuestions = useMemo(() => {
    if (!hasChosenMode) return [];
    return ALL_QUESTIONS.filter((q) => {
      if (mistakesOnly && !progress.mistakeIds.includes(q.id)) return false;
      if (!mistakesOnly && q.source !== sourceFilter) return false;
      if (!mistakesOnly && q.type !== skill) return false;
      if (chapter !== 'all' && q.chapter !== chapter) return false;
      return true;
    });
  }, [chapter, skill, sourceFilter, mistakesOnly, hasChosenMode, progress.mistakeIds]);

  const countForSkill = (stId: QuestionType) =>
    ALL_QUESTIONS.filter(
      (q) =>
        q.source === sourceFilter &&
        q.type === stId &&
        (chapter === 'all' || q.chapter === chapter)
    ).length;

  const textbookTotal = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.source === 'textbook').length,
    []
  );
  const midtermTotal = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.source === 'midterm').length,
    []
  );
  const supplementTotal = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.source === 'supplement').length,
    []
  );

  const handleSelectOption = (q: AnyQuestion, chosen: string, isCorrect: boolean) => {
    setSelectedAnswers((prev) => ({ ...prev, [q.id]: chosen }));
    if (isCorrect) {
      recordCorrect(q.id);
    } else {
      recordMistake(q.id);
      setShakeId(q.id);
      setTimeout(() => setShakeId(null), 350);
    }
  };

  const handleCheckFill = (qId: string, accepted: string[]) => {
    const raw = (fillInputs[qId] || '').trim().toLowerCase();
    const ok = accepted.some((a) => a.toLowerCase() === raw);
    setCheckedFill((prev) => ({ ...prev, [qId]: true }));
    if (ok) {
      recordCorrect(qId);
    } else {
      recordMistake(qId);
      setShakeId(qId);
      setTimeout(() => setShakeId(null), 350);
    }
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 space-y-3 shadow-2xs">
        {/* Source Separation Tabs: Textbook vs Midterm vs Supplement */}
        {!mistakesOnly && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-2 border-b border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => {
                setSourceFilter('textbook');
                setSkill(null);
              }}
              className={`min-h-[46px] px-3.5 py-2 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                sourceFilter === 'textbook'
                  ? 'bg-[#EFF6FF] border-[#2B4C7E] text-[#1E3A5F]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:bg-white'
              }`}
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold font-zh">教材原题 · Trong sách</div>
                <div className="text-[11px] opacity-80">100% câu cuối 4 chương</div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white border border-[#CBD5E1] shrink-0">
                {textbookTotal}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSourceFilter('midterm');
                setSkill(null);
              }}
              className={`min-h-[46px] px-3.5 py-2 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                sourceFilter === 'midterm'
                  ? 'bg-[#F0FDFA] border-[#0D9488] text-[#0F766E]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:bg-white'
              }`}
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold font-zh">期中真题 · Đề giữa kỳ</div>
                <div className="text-[11px] opacity-80">Đã lọc theo cấu trúc cuối kỳ</div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white border border-[#99F6E4] shrink-0">
                {midtermTotal}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSourceFilter('supplement');
                setSkill(null);
              }}
              className={`min-h-[46px] px-3.5 py-2 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                sourceFilter === 'supplement'
                  ? 'bg-[#FFFBEB] border-[#D97706] text-[#92400E]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] hover:bg-white'
              }`}
            >
              <div>
                <div className="text-xs sm:text-sm font-extrabold font-zh">补充重点 · Tự soạn</div>
                <div className="text-[11px] opacity-80">Bù các mảng bẫy còn thiếu</div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white border border-[#FDE68A] shrink-0">
                {supplementTotal}
              </span>
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Chapter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {CHAPTER_FILTERS.map((cf) => {
              const active = chapter === cf.id;
              return (
                <button
                  key={String(cf.id)}
                  type="button"
                  onClick={() => setChapter(cf.id)}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border cursor-pointer transition-colors font-zh ${
                    active
                      ? 'bg-[#1E293B] text-white border-[#1E293B]'
                      : 'bg-[#FAF8F5] text-[#475569] border-[#EAE6DF] hover:bg-slate-100'
                  }`}
                >
                  {cf.label}
                </button>
              );
            })}
          </div>

          {/* Mistake Vault Toggle */}
          <button
            type="button"
            onClick={() => setMistakesOnly((v) => !v)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-colors ${
              mistakesOnly
                ? 'bg-[#E11D48] text-white border-[#E11D48]'
                : 'bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span className="font-zh">错题本 ({progress.mistakeIds.length})</span>
          </button>
        </div>

        {/* Skill Tabs (hidden if viewing Mistake Vault across all types) */}
        {!mistakesOnly && (
          <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
            <div className="text-xs font-semibold text-[#64748B]">
              {hasChosenMode
                ? 'Đang luyện kỹ năng (bấm để đổi):'
                : 'Bước 2: Chọn kỹ năng muốn luyện tập để mở bài tập:'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {SKILL_TABS.map((st) => {
                const active = skill === st.id;
                const count = countForSkill(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSkill(st.id)}
                    className={`min-h-[54px] px-3 py-2 rounded-2xl text-left border cursor-pointer transition-all flex flex-col justify-between ${
                      active
                        ? 'bg-[#2B4C7E] text-white border-[#2B4C7E] shadow-xs'
                        : 'bg-[#F8FAFC] text-[#1E293B] border-[#E2E8F0] hover:border-[#2B4C7E]/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 w-full">
                      <span className="font-zh text-sm font-bold">{st.zh}</span>
                      <span
                        className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                          active ? 'bg-white/20 text-white' : 'bg-white text-[#64748B] border border-[#E2E8F0]'
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    <span className={`text-[11px] ${active ? 'text-white/85' : 'text-[#64748B]'}`}>
                      {st.vi}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Question List (only shown after user chooses a skill or Mistake Vault) */}
      {!hasChosenMode ? (
        <div className="bg-white rounded-3xl border border-dashed border-[#CBD5E1] p-8 text-center space-y-2">
          <div className="text-base font-bold text-[#1E293B]">
            Chọn Chương và bấm vào 1 Kỹ năng ở trên để bắt đầu làm bài
          </div>
          <p className="text-xs text-[#64748B]">
            Bạn có thể chọn ôn toàn bộ hoặc lọc riêng từng chương (Chương 2 & Chương 4 là 2 phần trọng tâm nặng).
          </p>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#EAE6DF] p-8 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-[#15803D] mx-auto" />
          <div className="font-bold text-[#1E293B] font-zh">
            {mistakesOnly ? '错题本空空如也！' : '该筛选条件下暂无题目'}
          </div>
          <p className="text-xs text-[#64748B]">
            {mistakesOnly
              ? 'Bạn chưa có câu sai nào (hoặc đã ôn đúng hết rồi)!'
              : 'Thử chọn "全部章节" (Tất cả chương) hoặc kỹ năng khác.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            if (q.type === 'essay') {
              return <EssayFlashcard key={q.id} q={q} />;
            }

            const chosen = selectedAnswers[q.id];
            const isShaking = shakeId === q.id;

            return (
              <div
                key={q.id}
                className={`bg-white rounded-3xl border border-[#EAE6DF] p-4 sm:p-6 shadow-2xs space-y-4 ${
                  isShaking ? 'animate-soft-shake border-[#E11D48]' : ''
                }`}
              >
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-[#94A3B8]">#{idx + 1}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF8F5] text-[#475569] border border-[#EAE6DF] font-zh">
                      第{q.chapter}章
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold font-zh ${
                        q.source === 'textbook'
                          ? 'bg-[#EFF6FF] text-[#2B4C7E]'
                          : q.source === 'midterm'
                          ? 'bg-[#F0FDFA] text-[#0F766E]'
                          : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      {q.source === 'textbook'
                        ? q.pageTag
                          ? `教材 ${q.pageTag}`
                          : '教材原题'
                        : q.source === 'midterm'
                        ? q.pageTag || '期中真题'
                        : '补充重点'}
                    </span>
                  </div>
                  <CopyButton
                    compact
                    getText={() => {
                      const answered = chosen !== undefined || Boolean(checkedFill[q.id]);
                      const ansLabel =
                        q.type === 'tf'
                          ? q.answer
                            ? '✓ 正确 (Đúng)'
                            : '✗ 错误 (Sai)'
                          : q.type === 'fill'
                          ? q.displayAnswer.zh
                          : q.answer;
                      return formatQuestionCopy({
                        prompt: q.prompt,
                        options: q.type === 'abcd' || q.type === 'stroke' ? q.options : undefined,
                        answerLabel: answered ? ansLabel : undefined,
                        explanation: answered ? q.explanation : undefined,
                      });
                    }}
                    title="Copy câu hỏi này"
                  />
                </div>

                {/* Prompt */}
                <ChineseText text={q.prompt} zhClassName="text-base sm:text-lg font-bold text-[#1E293B]" />

                {/* Type-specific Answer UI */}
                {q.type === 'tf' && (
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { val: 'true', label: '✓ 正确 (Đúng)', bool: true },
                      { val: 'false', label: '✗ 错误 (Sai)', bool: false },
                    ].map((opt) => {
                      const isSelected = chosen === opt.val;
                      const isRightOption = q.answer === opt.bool;
                      let btnStyle = 'bg-[#FAF8F5] border-[#EAE6DF] text-[#1E293B] hover:bg-slate-100';
                      if (chosen !== undefined) {
                        if (isRightOption) btnStyle = 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]';
                        else if (isSelected) btnStyle = 'bg-[#FFE4E6] border-[#E11D48] text-[#BE123C]';
                      }
                      return (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => handleSelectOption(q, opt.val, opt.bool === q.answer)}
                          className={`min-h-[48px] px-4 rounded-2xl border-2 font-bold text-sm cursor-pointer transition-colors ${btnStyle}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {(q.type === 'abcd' || q.type === 'stroke') && (
                  <div className="space-y-2.5">
                    {q.options.map((opt) => {
                      const isSelected = chosen === opt.key;
                      const isRightOption = q.answer === opt.key;
                      let cardStyle = 'bg-[#FAF8F5] border-[#EAE6DF] hover:bg-slate-100';
                      if (chosen !== undefined) {
                        if (isRightOption) cardStyle = 'bg-[#DCFCE7] border-[#22C55E]';
                        else if (isSelected) cardStyle = 'bg-[#FFE4E6] border-[#E11D48]';
                      }
                      return (
                        <div
                          key={opt.key}
                          onClick={() => handleSelectOption(q, opt.key, opt.key === q.answer)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectOption(q, opt.key, opt.key === q.answer);
                            }
                          }}
                          className={`min-h-[48px] p-3 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-colors ${cardStyle}`}
                        >
                          <span className="w-7 h-7 rounded-lg bg-white border border-[#EAE6DF] font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 text-[#1E293B]">
                            {opt.key}
                          </span>
                          <div className="flex-1 min-w-0">
                            <ChineseText text={opt.text} zhClassName="text-sm sm:text-base font-medium text-[#1E293B]" compact />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {q.type === 'fill' && (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={fillInputs[q.id] || ''}
                      onChange={(e) => setFillInputs((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="输入答案..."
                      className="flex-1 min-h-[46px] rounded-2xl border border-[#CBD5E1] px-4 text-base font-zh focus:outline-none focus:border-[#FF6B4A]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCheckFill(q.id, q.acceptedAnswers)}
                      className="min-h-[46px] px-5 rounded-2xl bg-[#FF6B4A] text-white font-bold text-sm hover:bg-[#F25A38] cursor-pointer"
                    >
                      检查 · Kiểm tra
                    </button>
                  </div>
                )}

                {/* Feedback + Explanation + Stroke Animation */}
                {(chosen !== undefined || checkedFill[q.id]) && (
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] space-y-3">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      {q.type === 'fill' ? (
                        q.acceptedAnswers.some(
                          (a) => a.toLowerCase() === (fillInputs[q.id] || '').trim().toLowerCase()
                        ) ? (
                          <span className="text-[#15803D] flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" /> 回答正确！
                          </span>
                        ) : (
                          <span className="text-[#E11D48] flex items-center gap-1.5">
                            <XCircle className="w-4 h-4" /> 参考答案：{q.displayAnswer.zh}
                          </span>
                        )
                      ) : (q.type === 'tf' && chosen === String(q.answer)) ||
                        (q.type !== 'tf' && chosen === q.answer) ? (
                        <span className="text-[#15803D] flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> 回答正确！
                        </span>
                      ) : (
                        <span className="text-[#E11D48] flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" /> 回答有误（已加入错题本）
                        </span>
                      )}
                    </div>

                    {q.type === 'stroke' && (
                      <div className="pt-1">
                        <StrokeAnimation character={q.targetChar} size={120} />
                      </div>
                    )}

                    {q.explanation && (
                      <ChineseText text={q.explanation} zhClassName="text-sm text-[#475569]" compact />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
