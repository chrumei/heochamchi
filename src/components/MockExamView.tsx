import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  TimerOff,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Send,
  PenTool,
  Award,
} from 'lucide-react';
import { MOCK_EXAMS, QUESTION_MAP } from '../data/questionBank';
import { MIDTERM_PAPERS } from '../data/questionsMidterm';
import { AnyQuestion, EssayQuestion } from '../types/study';
import { ChineseText } from './ChineseText';
import { StrokeAnimation } from './StrokeAnimation';
import { useStudy } from '../context/StudyContext';
import { CopyButton } from './CopyButton';
import { formatQuestionCopy } from '../utils/copyFormatters';

const EXAM_DURATION_SEC = 60 * 60; // 60 minutes

export const MockExamView: React.FC = () => {
  const { progress, saveExamAttempt, setWhiteboardOpen } = useStudy();

  const [activeExamId, setActiveExamId] = useState<number | null>(null);
  const [showMidtermRef, setShowMidtermRef] = useState<boolean>(false);
  const [activeMidtermIdx, setActiveMidtermIdx] = useState<number>(0);
  const [showMidtermAnswers, setShowMidtermAnswers] = useState<boolean>(false);
  const [timerEnabled, setTimerEnabled] = useState<boolean>(true);
  const [remainingSec, setRemainingSec] = useState<number>(EXAM_DURATION_SEC);
  const [targetTimestamp, setTargetTimestamp] = useState<number | null>(null);

  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>({});
  const [essayDrafts, setEssayDrafts] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [essaySelfScore, setEssaySelfScore] = useState<number>(8);

  const activeExam = useMemo(
    () => MOCK_EXAMS.find((e) => e.id === activeExamId) || null,
    [activeExamId]
  );

  const startExam = (examId: number) => {
    setActiveExamId(examId);
    setMcAnswers({});
    setEssayDrafts({});
    setSubmitted(false);
    setEssaySelfScore(8);
    setRemainingSec(EXAM_DURATION_SEC);
    setTargetTimestamp(timerEnabled ? Date.now() + EXAM_DURATION_SEC * 1000 : null);
  };

  // Real-time timestamp-based countdown (immune to iPad/mobile tab sleep)
  useEffect(() => {
    if (!activeExam || submitted || !timerEnabled || !targetTimestamp) return;

    const tick = () => {
      const diff = Math.max(0, Math.ceil((targetTimestamp - Date.now()) / 1000));
      setRemainingSec(diff);
      if (diff === 0) {
        setSubmitted(true);
      }
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [activeExam, submitted, timerEnabled, targetTimestamp]);

  const toggleTimer = () => {
    if (timerEnabled) {
      setTimerEnabled(false);
      setTargetTimestamp(null);
    } else {
      setTimerEnabled(true);
      setTargetTimestamp(Date.now() + remainingSec * 1000);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const evaluateMc = (q: AnyQuestion, userAns: string | undefined): boolean => {
    if (!userAns) return false;
    if (q.type === 'tf') return userAns === String(q.answer);
    if (q.type === 'abcd' || q.type === 'stroke') return userAns === q.answer;
    if (q.type === 'fill') {
      const norm = userAns.trim().toLowerCase();
      return q.acceptedAnswers.some((a) => a.toLowerCase() === norm);
    }
    return false;
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    setSubmitted(true);
    let correctCount = 0;
    const wrongIds: string[] = [];

    activeExam.mcQuestionIds.forEach((qid) => {
      const q = QUESTION_MAP[qid];
      if (!q) return;
      if (evaluateMc(q, mcAnswers[qid])) {
        correctCount++;
      } else {
        wrongIds.push(qid);
      }
    });

    saveExamAttempt({
      examId: activeExam.id,
      score: correctCount,
      totalMc: activeExam.mcQuestionIds.length,
      essaySelfScore,
      completedAt: new Date().toISOString(),
      durationUsedSeconds: EXAM_DURATION_SEC - remainingSec,
      wrongIds,
    });
  };

  // === Exam List Screen ===
  if (!activeExam) {
    return (
      <div className="space-y-5 pb-10">
        <div className="bg-white rounded-3xl border border-[#EAE6DF] p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-[#1E293B] font-zh">
              十套全真模拟试卷 · 10 Đề Thi Thử Hoàn Chỉnh
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Mỗi đề gồm <strong>30 câu Trắc nghiệm</strong> (ưu tiên ~63% Chương 2 & Chương 4, có trắc nghiệm Bút thuận) + <strong>3 câu Tự luận ngắn</strong>. Mặc định 60 phút, có nút tắt đồng hồ bất cứ lúc nào.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowMidtermRef((v) => !v)}
            className={`min-h-[42px] px-4 rounded-2xl text-xs font-bold border shrink-0 cursor-pointer transition-colors ${
              showMidtermRef
                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                : 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] hover:bg-[#CCFBF1]'
            }`}
          >
            {showMidtermRef ? '收起期中参考 · Ẩn đề giữa kỳ' : '参考：期中真题 · Xem đề giữa kỳ (Đề 1 & 2)'}
          </button>
        </div>

        {/* Midterm Reference Papers (Đề 1 & Đề 2 - Full Verbatim + Quick Switcher) */}
        {showMidtermRef && (
          <div className="bg-white rounded-3xl border-2 border-[#99F6E4] p-4 sm:p-6 space-y-4 shadow-2xs">
            {/* Quick Switcher between Đề 1 & Đề 2 + Answer Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0]">
                {MIDTERM_PAPERS.map((paper, idx) => (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => setActiveMidtermIdx(idx)}
                    className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      activeMidtermIdx === idx
                        ? 'bg-[#0D9488] text-white shadow-2xs'
                        : 'text-[#475569] hover:text-[#1E293B]'
                    }`}
                  >
                    {paper.shortLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowMidtermAnswers((v) => !v)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  showMidtermAnswers
                    ? 'bg-[#2B4C7E] text-white border-[#2B4C7E]'
                    : 'bg-[#EFF6FF] text-[#2B4C7E] border-[#BFDBFE]'
                }`}
              >
                {showMidtermAnswers ? '隐藏参考答案 · Ẩn đáp án' : '显示参考答案 · Hiện đáp án'}
              </button>
            </div>

            {(() => {
              const paper = MIDTERM_PAPERS[activeMidtermIdx] || MIDTERM_PAPERS[0];
              return (
                <div className="space-y-4">
                  <div>
                    <div className="text-[11px] font-bold text-[#0D9488] uppercase tracking-wider">
                      {paper.subtitle}
                    </div>
                    <ChineseText text={paper.title} zhClassName="text-lg font-extrabold text-[#1E293B]" />
                  </div>

                  <div className="space-y-3.5">
                    {paper.sections.map((sec, sIdx) => (
                      <div key={sIdx} className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
                        <ChineseText text={sec.title} zhClassName="text-sm sm:text-base font-bold text-[#1E293B]" compact />
                        {sec.finalExamNote && (
                          <div className="text-xs font-semibold text-[#B45309] bg-[#FFFBEB] px-3 py-1.5 rounded-lg border border-[#FDE68A]">
                            {sec.finalExamNote}
                          </div>
                        )}
                        <div className="space-y-2 pt-1">
                          {sec.items.map((it, iIdx) => (
                            <div key={iIdx} className="bg-white rounded-xl p-2.5 border border-[#E2E8F0] space-y-1">
                              <ChineseText text={it.text} zhClassName="text-xs sm:text-sm text-[#1E293B]" compact />
                              {showMidtermAnswers && it.answerHint && (
                                <div className="text-xs font-bold text-[#0F766E] bg-[#F0FDFA] px-2.5 py-1 rounded-lg inline-block font-zh">
                                  答案：{it.answerHint}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_EXAMS.map((exam) => {
            const record = progress.examHistory[exam.id];
            return (
              <div
                key={exam.id}
                className="bg-white rounded-3xl border border-[#EAE6DF] p-5 shadow-2xs flex flex-col justify-between gap-4 hover:border-[#FF6B4A]/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EFF6FF] text-[#2B4C7E] font-zh">
                      第 {exam.id} 套
                    </span>
                    {record ? (
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#DCFCE7] text-[#15803D]">
                        {record.score}/{record.totalMc} 客观题
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[#94A3B8]">未作答</span>
                    )}
                  </div>
                  <ChineseText text={exam.title} zhClassName="text-base font-bold text-[#1E293B]" compact />
                  <ChineseText text={exam.description} zhClassName="text-xs text-[#64748B]" compact />
                </div>

                <button
                  type="button"
                  onClick={() => startExam(exam.id)}
                  className="w-full min-h-[44px] rounded-2xl bg-[#1E293B] text-white text-sm font-bold hover:bg-[#2B4C7E] transition-colors cursor-pointer"
                >
                  {record ? '重新测试 · Làm lại' : '开始考试 · Bắt đầu thi'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // === Active Exam Screen ===
  const mcQuestions = activeExam.mcQuestionIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  const essayQuestions = activeExam.essayQuestionIds
    .map((id) => QUESTION_MAP[id] as EssayQuestion)
    .filter(Boolean);

  const answeredCount = mcQuestions.filter((q) => Boolean(mcAnswers[q.id])).length;
  const mcScore = submitted
    ? mcQuestions.filter((q) => evaluateMc(q, mcAnswers[q.id])).length
    : 0;

  return (
    <div className="space-y-5 pb-12">
      {/* Sticky Exam Status Bar */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-[#EAE6DF] p-3 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveExamId(null)}
            className="min-h-[38px] px-3 rounded-xl bg-[#FAF8F5] text-[#475569] text-xs font-bold flex items-center gap-1 hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-zh">返回列表</span>
          </button>
          <span className="font-bold text-sm text-[#1E293B] font-zh">{activeExam.title.zh}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#64748B]">
            已答 {answeredCount}/{mcQuestions.length}
          </span>

          {/* Timer Toggle */}
          <button
            type="button"
            onClick={toggleTimer}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
              timerEnabled
                ? 'bg-[#FFF1EE] text-[#E11D48] border-[#FECDD3]'
                : 'bg-[#FAF8F5] text-[#64748B] border-[#EAE6DF]'
            }`}
            title="Bật/Tắt đồng hồ 60 phút"
          >
            {timerEnabled ? (
              <>
                <Clock className="w-4 h-4" />
                <span>{formatTime(remainingSec)}</span>
              </>
            ) : (
              <>
                <TimerOff className="w-4 h-4" />
                <span className="font-zh">无压力模式</span>
              </>
            )}
          </button>

          {!submitted && (
            <button
              type="button"
              onClick={handleSubmitExam}
              className="min-h-[38px] px-4 rounded-xl bg-[#2B4C7E] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-[#1E3A63] cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="font-zh">交卷</span>
            </button>
          )}
        </div>
      </div>

      {/* Result Banner */}
      {submitted && (
        <div className="rounded-3xl bg-gradient-to-r from-[#15803D] to-[#0D9488] text-white p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-lg font-extrabold font-zh">
              <Award className="w-6 h-6" />
              <span>客观题得分：{mcScore} / {mcQuestions.length} 题正确</span>
            </div>
            <p className="text-xs text-white/90">
              Các câu làm sai đã được tự động thêm vào Sổ tay lỗi sai. Hãy đối chiếu phần Tự luận ngắn bên dưới!
            </p>
          </div>
          <button
            type="button"
            onClick={() => startExam(activeExam.id)}
            className="min-h-[42px] px-4 rounded-2xl bg-white text-[#15803D] font-bold text-xs cursor-pointer shrink-0"
          >
            重做本卷 · Làm lại đề này
          </button>
        </div>
      )}

      {/* Part 1: 30 MCQs */}
      <div className="space-y-4">
        <div className="px-2 text-base font-extrabold text-[#1E293B] font-zh">
          第一部分：客观题（共 {mcQuestions.length} 题）
        </div>

        {mcQuestions.map((q, idx) => {
          const chosen = mcAnswers[q.id];
          const isCorrect = submitted ? evaluateMc(q, chosen) : false;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-3xl border p-4 sm:p-5 space-y-3 ${
                submitted
                  ? isCorrect
                    ? 'border-[#86EFAC]'
                    : 'border-[#FECDD3]'
                  : 'border-[#EAE6DF]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                  第 {idx + 1} 题 · 第{q.chapter}章{q.pageTag ? ` · ${q.pageTag}` : ''}
                </span>
                <div className="flex items-center gap-2">
                  {submitted && (
                    <span
                      className={`text-xs font-bold flex items-center gap-1 ${
                        isCorrect ? 'text-[#15803D]' : 'text-[#E11D48]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> 正确
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> 错误
                        </>
                      )}
                    </span>
                  )}
                  <CopyButton
                    compact
                    getText={() => {
                      const ansLabel =
                        q.type === 'tf'
                          ? q.answer
                            ? '✓ 正确 (Đúng)'
                            : '✗ 错误 (Sai)'
                          : q.type === 'fill'
                          ? q.displayAnswer.zh
                          : q.type === 'abcd' || q.type === 'stroke'
                          ? q.answer
                          : '';
                      return formatQuestionCopy({
                        prompt: q.prompt,
                        options: q.type === 'abcd' || q.type === 'stroke' ? q.options : undefined,
                        answerLabel: submitted ? ansLabel : undefined,
                        explanation: submitted ? q.explanation : undefined,
                      });
                    }}
                    title="Copy câu hỏi này"
                  />
                </div>
              </div>

              <ChineseText text={q.prompt} zhClassName="text-base font-bold text-[#1E293B]" />

              {q.type === 'tf' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { val: 'true', label: '✓ 正确 (Đúng)', bool: true },
                    { val: 'false', label: '✗ 错误 (Sai)', bool: false },
                  ].map((opt) => {
                    const selected = chosen === opt.val;
                    let cls = 'bg-[#FAF8F5] border-[#EAE6DF]';
                    if (submitted) {
                      if (q.answer === opt.bool) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#15803D]';
                      else if (selected) cls = 'bg-[#FFE4E6] border-[#E11D48] text-[#BE123C]';
                    } else if (selected) {
                      cls = 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]';
                    }
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        disabled={submitted}
                        onClick={() => setMcAnswers((p) => ({ ...p, [q.id]: opt.val }))}
                        className={`min-h-[44px] rounded-xl border-2 font-bold text-sm cursor-pointer ${cls}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {(q.type === 'abcd' || q.type === 'stroke') && (
                <div className="space-y-2">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.key;
                    let cls = 'bg-[#FAF8F5] border-[#EAE6DF]';
                    if (submitted) {
                      if (q.answer === opt.key) cls = 'bg-[#DCFCE7] border-[#22C55E]';
                      else if (selected) cls = 'bg-[#FFE4E6] border-[#E11D48]';
                    } else if (selected) {
                      cls = 'bg-[#EEF2FF] border-[#4F46E5]';
                    }
                    return (
                      <div
                        key={opt.key}
                        onClick={() => {
                          if (!submitted) setMcAnswers((p) => ({ ...p, [q.id]: opt.key }));
                        }}
                        className={`min-h-[44px] p-2.5 rounded-xl border-2 flex items-start gap-2.5 cursor-pointer ${cls}`}
                      >
                        <span className="w-6 h-6 rounded-md bg-white border border-[#EAE6DF] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {opt.key}
                        </span>
                        <div className="flex-1 min-w-0">
                          <ChineseText text={opt.text} zhClassName="text-sm font-medium text-[#1E293B]" compact />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {q.type === 'fill' && (
                <input
                  type="text"
                  disabled={submitted}
                  value={mcAnswers[q.id] || ''}
                  onChange={(e) => setMcAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder="输入填空答案..."
                  className="w-full min-h-[44px] rounded-xl border border-[#CBD5E1] px-3.5 text-sm font-zh focus:outline-none focus:border-[#FF6B4A]"
                />
              )}

              {submitted && (
                <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EAE6DF] space-y-2">
                  {q.type === 'fill' && (
                    <div className="text-xs font-bold text-[#15803D] font-zh">
                      参考答案：{q.displayAnswer.zh}
                    </div>
                  )}
                  {q.type === 'stroke' && <StrokeAnimation character={q.targetChar} size={108} />}
                  {q.explanation && (
                    <ChineseText text={q.explanation} zhClassName="text-xs sm:text-sm text-[#475569]" compact />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Part 2: 3 Short Essays */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between px-2">
          <div className="text-base font-extrabold text-[#1E293B] font-zh">
            第二部分：简答题（共 {essayQuestions.length} 题）
          </div>
          <button
            type="button"
            onClick={() => setWhiteboardOpen(true)}
            className="min-h-[36px] px-3 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5" />
            <span className="font-zh">打开白板手写</span>
          </button>
        </div>

        {essayQuestions.map((eq, idx) => (
          <div key={eq.id} className="bg-white rounded-3xl border border-[#EAE6DF] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F3E8FF] text-[#7E22CE] font-zh">
                简答 {idx + 1} · 第{eq.chapter}章{eq.pageTag ? ` · ${eq.pageTag}` : ''}
              </span>
              <CopyButton
                compact
                getText={() =>
                  submitted
                    ? `${eq.prompt.zh}\n(${eq.prompt.vi})\n\nĐáp án gợi ý:\n${eq.sampleAnswer.zh}\n(${eq.sampleAnswer.vi})`
                    : `${eq.prompt.zh}\n(${eq.prompt.vi})`
                }
                title="Copy câu tự luận"
              />
            </div>
            <ChineseText text={eq.prompt} zhClassName="text-base font-bold text-[#1E293B]" />
            <textarea
              disabled={submitted}
              value={essayDrafts[eq.id] || ''}
              onChange={(e) => setEssayDrafts((p) => ({ ...p, [eq.id]: e.target.value }))}
              placeholder="在此输入简答要点（或使用右侧白板在iPad上手写练习）..."
              rows={3}
              className="w-full rounded-2xl border border-[#CBD5E1] p-3 text-sm font-zh focus:outline-none focus:border-[#FF6B4A]"
            />

            {submitted && (
              <div className="p-3.5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
                <div className="text-xs font-bold text-[#15803D] font-zh">得分关键词：</div>
                <div className="flex flex-wrap gap-1.5">
                  {eq.keywords.map((kw, kIdx) => (
                    <span
                      key={kIdx}
                      className="px-2.5 py-1 rounded-lg bg-white border border-[#86EFAC] text-xs font-semibold text-[#166534] font-zh"
                    >
                      {kw.zh}
                    </span>
                  ))}
                </div>
                <ChineseText text={eq.sampleAnswer} zhClassName="text-sm text-[#1E293B]" compact />
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleSubmitExam}
            className="min-h-[50px] px-8 rounded-2xl bg-[#2B4C7E] text-white font-extrabold text-base shadow-sm hover:bg-[#1E3A63] cursor-pointer flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span className="font-zh">提交试卷并查看成绩</span>
          </button>
        </div>
      )}
    </div>
  );
};
