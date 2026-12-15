import React, { useState, useEffect } from 'react';
import {
  FileCheck2,
  Clock,
  Pause,
  Play,
  CheckCircle2,
  XCircle,
  BookMarked,
  ArrowLeft,
  Keyboard,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  WRITING2_MOCK_EXAMS,
  WRITING2_MC_MAP,
  WRITING2_ESSAY_MAP,
  WRITING2_ESSAYS,
} from '../../data/writing2/questionBank';
import { Writing2MockExam } from '../../types/writing2';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { useStudy } from '../../context/StudyContext';
import { countHanzi } from '../TypingPad';
import { Writing2EssaySampleBox } from './Writing2EssaySampleBox';
import { formatQuestionCopy } from '../../utils/copyFormatters';

export const Writing2MockExamView: React.FC = () => {
  const { w2Progress, saveW2ExamAttempt, setWhiteboardOpen } = useStudy();

  const [tab, setTab] = useState<'exams' | 'essays_ref'>('exams');
  const [activeExam, setActiveExam] = useState<Writing2MockExam | null>(null);

  // Verbatim 14-essay reference state
  const [refLesson, setRefLesson] = useState<number>(2);
  const [refQuestion, setRefQuestion] = useState<'paragraph' | 'letter'>('paragraph');
  const [hideRefAnswer, setHideRefAnswer] = useState<boolean>(false);
  const [showRefPromptVi, setShowRefPromptVi] = useState<boolean>(false);

  // Exam session state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [paragraphDraft, setParagraphDraft] = useState('');
  const [letterDraft, setLetterDraft] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Real-time timestamp timer (60 min)
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [paused, setPaused] = useState(false);
  const [endTimestamp, setEndTimestamp] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(60 * 60);

  useEffect(() => {
    if (!activeExam || submitted || !timerEnabled || paused || !endTimestamp) return;
    const tick = () => {
      const rem = Math.max(0, Math.floor((endTimestamp - Date.now()) / 1000));
      setSecondsLeft(rem);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [activeExam, submitted, timerEnabled, paused, endTimestamp]);

  const startExam = (exam: Writing2MockExam) => {
    setActiveExam(exam);
    setAnswers({});
    setParagraphDraft('');
    setLetterDraft('');
    setSubmitted(false);
    setPaused(false);
    setSecondsLeft(60 * 60);
    setEndTimestamp(Date.now() + 60 * 60 * 1000);
  };

  const togglePause = () => {
    if (!paused) {
      setPaused(true);
    } else {
      setEndTimestamp(Date.now() + secondsLeft * 1000);
      setPaused(false);
    }
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    const wrongIds: string[] = [];
    let correctCount = 0;
    for (const qId of activeExam.mcQuestionIds) {
      const q = WRITING2_MC_MAP[qId];
      if (!q) continue;
      if (answers[qId] === q.answer) correctCount++;
      else wrongIds.push(qId);
    }
    saveW2ExamAttempt({
      examId: activeExam.id,
      score: correctCount,
      totalMc: activeExam.mcQuestionIds.length,
      essaySelfScore: 0,
      completedAt: new Date().toISOString(),
      durationUsedSeconds: 60 * 60 - secondsLeft,
      wrongIds,
    });
    setSubmitted(true);
  };

  const formatTime = (s: number) => {
    const mm = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${mm}:${ss}`;
  };

  // ==================== ACTIVE EXAM SCREEN ====================
  if (activeExam) {
    const pEssay = WRITING2_ESSAY_MAP[activeExam.paragraphEssayId];
    const lEssay = WRITING2_ESSAY_MAP[activeExam.letterEssayId];

    let correctCount = 0;
    for (const qId of activeExam.mcQuestionIds) {
      if (answers[qId] === WRITING2_MC_MAP[qId]?.answer) correctCount++;
    }
    const mcPoints = (correctCount * 0.2).toFixed(1);

    return (
      <div className="space-y-5 pb-12">
        {/* Sticky Exam Header */}
        <div className="sticky top-16 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#EAE6DF] p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveExam(null)}
              className="min-h-[36px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Danh sách đề</span>
            </button>
            <div className="font-zh font-extrabold text-sm sm:text-base text-[#1E293B]">
              {activeExam.title.zh}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!submitted && (
              <>
                <button
                  type="button"
                  onClick={() => setTimerEnabled((v) => !v)}
                  className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-bold text-[#475569] cursor-pointer"
                >
                  {timerEnabled ? 'Tắt đồng hồ' : 'Bật đồng hồ'}
                </button>
                {timerEnabled && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] font-mono text-sm font-extrabold">
                    <Clock className="w-4 h-4" />
                    <span>{formatTime(secondsLeft)}</span>
                    <button type="button" onClick={togglePause} className="ml-1 cursor-pointer">
                      {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </>
            )}

            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmitExam}
                className="min-h-[38px] px-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
              >
                Nộp bài ({Object.keys(answers).length}/20 TN)
              </button>
            ) : (
              <div className="px-3 py-1.5 rounded-xl bg-[#DCFCE7] text-[#15803D] text-xs font-extrabold">
                Phần I: {correctCount}/20 câu ({mcPoints}/4.0đ)
              </div>
            )}
          </div>
        </div>

        {/* Part I: 20 MCQs */}
        <section className="space-y-3">
          <h3 className="text-base font-extrabold text-[#0F766E] font-zh">
            一、选择正确答案（20题 × 0.2分 = 4分）
          </h3>
          {activeExam.mcQuestionIds.map((qId, idx) => {
            const q = WRITING2_MC_MAP[qId];
            if (!q) return null;
            const userAns = answers[qId];
            return (
              <div key={qId} className="rounded-2xl bg-white border border-[#EAE6DF] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-[#0284C7]">第 {idx + 1} 题</span>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#F8FAFC] text-[#64748B] font-semibold">
                      {q.sourceRef}
                    </span>
                    <CopyButton
                      compact
                      getText={() =>
                        formatQuestionCopy({
                          prompt: q.prompt,
                          options: q.options,
                          answerLabel: submitted ? q.answer : undefined,
                          explanation: submitted ? q.explanation : undefined,
                        })
                      }
                      title="Copy câu hỏi này"
                    />
                  </div>
                </div>
                <div className="whitespace-pre-line">
                  <ChineseText text={q.prompt} zhClassName="text-sm sm:text-base font-bold text-[#1E293B]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const picked = userAns === opt.key;
                    const isRight = opt.key === q.answer;
                    let cls = 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#0D9488]';
                    if (!submitted && picked) cls = 'bg-[#F0FDFA] border-[#0D9488] text-[#0F766E]';
                    if (submitted) {
                      if (isRight) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                      else if (picked) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                    }
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qId]: opt.key }))}
                        className={`p-2.5 rounded-xl border-2 text-left text-xs sm:text-sm flex items-start gap-2 cursor-pointer ${cls}`}
                      >
                        <span className="font-extrabold shrink-0">{opt.key}.</span>
                        <div className="flex-1 min-w-0">
                          <ChineseText text={opt.text} compact zhClassName="text-xs sm:text-sm font-medium" />
                        </div>
                        {submitted && isRight && <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />}
                        {submitted && picked && !isRight && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs">
                    <ChineseText text={q.explanation} zhClassName="text-xs text-[#78350F]" />
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Part II: 成段表达 */}
        {pEssay && (
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#0284C7] font-zh">
                二、成段表达（01题 = 2分 · 80–100字）
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#64748B]">{pEssay.sourceRef}</span>
                <CopyButton
                  compact
                  getText={() => `${pEssay.prompt}\n(${pEssay.promptVi})`}
                  title="Copy đề bài"
                />
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] font-zh text-sm sm:text-base font-semibold text-[#1E293B]">
              {pEssay.prompt}
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
              <span>Bài làm của bạn:</span>
              <span className="text-[#0D9488]">Số chữ Hán: {countHanzi(paragraphDraft)} / 80–100字</span>
            </div>
            <textarea
              value={paragraphDraft}
              onChange={(e) => setParagraphDraft(e.target.value)}
              rows={5}
              placeholder="Gõ đoạn văn 80–100 chữ tại đây..."
              className="w-full p-3 rounded-2xl border border-[#CBD5E1] focus:border-[#0D9488] focus:outline-none font-zh text-sm sm:text-base"
            />
            {submitted && (
              <Writing2EssaySampleBox essay={pEssay} titleLabel="范文原文（Đối chiếu bài mẫu）" />
            )}
          </section>
        )}

        {/* Part III: 书信写作 */}
        {lEssay && (
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#0F766E] font-zh">
                三、书信写作（01题 = 4分 · 200字以上）
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#64748B]">{lEssay.sourceRef}</span>
                <CopyButton
                  compact
                  getText={() => `${lEssay.prompt}\n(${lEssay.promptVi})`}
                  title="Copy đề bài"
                />
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] font-zh text-sm sm:text-base font-semibold text-[#1E293B]">
              {lEssay.prompt}
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
              <span>Bài làm của bạn:</span>
              <span className="text-[#0D9488]">Số chữ Hán: {countHanzi(letterDraft)} / ≥200字</span>
            </div>
            <textarea
              value={letterDraft}
              onChange={(e) => setLetterDraft(e.target.value)}
              rows={10}
              placeholder="Gõ bức thư hoàn chỉnh ≥200 chữ tại đây..."
              className="w-full p-3 rounded-2xl border border-[#CBD5E1] focus:border-[#0D9488] focus:outline-none font-zh text-sm sm:text-base"
            />
            {submitted && (
              <Writing2EssaySampleBox essay={lEssay} titleLabel="范文原文（Đối chiếu bài mẫu）" />
            )}
          </section>
        )}
      </div>
    );
  }

  // ==================== MAIN LIST + 14 VERBATIM ESSAYS TAB ====================
  const activeRefEssay = WRITING2_ESSAYS.find(
    (e) => e.lesson === refLesson && e.type === refQuestion
  );

  return (
    <div className="space-y-5 pb-10">
      {/* Top Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#EAE6DF]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('exams')}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              tab === 'exams' ? 'bg-[#0D9488] text-white' : 'bg-[#F8FAFC] text-[#475569]'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>6 Bộ Đề Thi Thử (60 phút)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('essays_ref')}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              tab === 'essays_ref' ? 'bg-[#0284C7] text-white' : 'bg-[#F8FAFC] text-[#475569]'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>14 Bài Tự Luận Mẫu (Học thuộc)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setWhiteboardOpen(true)}
          className="min-h-[38px] px-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Keyboard className="w-4 h-4" />
          <span>Mở Bảng gõ</span>
        </button>
      </div>

      {tab === 'exams' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WRITING2_MOCK_EXAMS.map((exam) => {
            const record = w2Progress.examHistory[exam.id];
            return (
              <div
                key={exam.id}
                className="rounded-3xl bg-white border border-[#EAE6DF] p-5 flex flex-col justify-between gap-4 shadow-2xs hover:shadow-md transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F0FDFA] text-[#0F766E]">
                      60 phút · Chuẩn đề cương
                    </span>
                    {record && (
                      <span className="text-xs font-extrabold text-[#15803D]">
                        {(record.score * 0.2).toFixed(1)}/4.0đ TN
                      </span>
                    )}
                  </div>
                  <div className="font-zh text-lg font-extrabold text-[#1E293B]">{exam.title.zh}</div>
                  <div className="text-xs text-[#64748B]">
                    20 câu trắc nghiệm (Bài 1–10) + 1 câu viết đoạn (80–100字) + 1 bức thư (≥200字)
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => startExam(exam)}
                  className="min-h-[42px] w-full rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm cursor-pointer transition-colors"
                >
                  {record ? 'Làm lại đề này' : 'Bắt đầu thi thử'}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* 14 Verbatim Essays Reference with quick switcher */
        <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[2, 3, 4, 5, 6, 7, 8].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setRefLesson(l)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold font-zh cursor-pointer border ${
                    refLesson === l
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  第{l}课
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRefQuestion('paragraph')}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                  refQuestion === 'paragraph'
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
                }`}
              >
                Câu 1: 成段表达 (80–100字)
              </button>
              <button
                type="button"
                onClick={() => setRefQuestion('letter')}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                  refQuestion === 'letter'
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]'
                }`}
              >
                Câu 2: 书信写作 (≥200字)
              </button>
            </div>
          </div>

          {activeRefEssay && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-extrabold text-[#0284C7]">
                  {activeRefEssay.lessonTitle} · {activeRefEssay.sourceRef}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRefPromptVi((v) => !v)}
                    className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] text-[#0284C7] text-xs font-bold cursor-pointer"
                  >
                    {showRefPromptVi ? 'Ẩn dịch đề' : '译 Dịch đề'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHideRefAnswer((v) => !v)}
                    className="px-3 py-1.5 rounded-xl bg-[#FEF3C7] text-[#B45309] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    {hideRefAnswer ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{hideRefAnswer ? 'Hiện bài làm thuộc lòng' : 'Ẩn bài làm để tự nhẩm'}</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <div className="text-[11px] font-bold text-[#64748B]">Đề bài (nguyên văn):</div>
                <div className="font-zh text-base font-semibold text-[#1E293B] leading-relaxed">
                  {activeRefEssay.prompt}
                </div>
                {showRefPromptVi && (
                  <div className="text-xs text-[#1E293B] bg-[#EFF6FF] border border-[#BFDBFE] p-2.5 rounded-xl mt-2">
                    <strong className="text-[#0284C7]">Dịch đề:</strong> {activeRefEssay.promptVi}
                  </div>
                )}
              </div>

              {!hideRefAnswer && <Writing2EssaySampleBox essay={activeRefEssay} />}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
