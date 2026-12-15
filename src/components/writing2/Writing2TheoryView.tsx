import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Dumbbell,
  CheckCircle2,
  XCircle,
  ArrowRightLeft,
  Keyboard,
  Eye,
  EyeOff,
  FileText,
  Sparkles,
  Network,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Table2,
  Layers,
  Puzzle,
} from 'lucide-react';
import { WRITING2_THEORIES } from '../../data/writing2/theoryData';
import { WRITING2_MC_QUESTIONS, WRITING2_ESSAYS } from '../../data/writing2/questionBank';
import { Writing2MCQuestion } from '../../types/writing2';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { MindmapView } from '../MindmapView';
import { useStudy } from '../../context/StudyContext';
import { formatQuestionCopy, formatWriting2LessonTabCopy } from '../../utils/copyFormatters';
import { Writing2TheoryOverview } from './Writing2TheoryOverview';
import { Writing2EssaySampleBox } from './Writing2EssaySampleBox';
import { Writing2SharedBlocksPanel, toColoredSpans } from './Writing2FrameworkSheet';
import {
  ESSAY_FOUR_FRAMEWORKS,
  ESSAY_TEMPLATE_VARIANTS,
} from '../../data/writing2/essayTemplateData';

type BigSection = 'mc' | 'essay';
type MCSkillTab = 'theory' | 'overview' | 'vocab' | 'patterns' | 'rewrite' | 'order' | 'mindmap';

const MC_SKILLS: { id: MCSkillTab; title: string; sub: string }[] = [
  { id: 'theory', title: '1. 理论与结构', sub: 'Lý thuyết & Bố cục' },
  { id: 'overview', title: '总复习对比表', sub: 'Tổng ôn 10 bài' },
  { id: 'vocab', title: '2. 词汇与搭配', sub: 'Từ vựng & Kết hợp' },
  { id: 'patterns', title: '3. 常用表达', sub: 'Mẫu câu trọng tâm' },
  { id: 'rewrite', title: '4. 书面语改写', sub: 'Sửa câu (50 câu)' },
  { id: 'order', title: '5. 连句成段', sub: 'Sắp xếp (30 đoạn · Bài 1–10)' },
  { id: 'mindmap', title: '思维导图', sub: 'Sơ đồ tư duy' },
];

export const Writing2TheoryView: React.FC = () => {
  const {
    recordW2Correct,
    recordW2Mistake,
    whiteboardOpen,
    setWhiteboardOpen,
  } = useStudy();

  const [bigSection, setBigSection] = useState<BigSection>('mc');
  const [mcSkill, setMcSkill] = useState<MCSkillTab>('theory');
  const [showPracticeAtBottom, setShowPracticeAtBottom] = useState<boolean>(false);
  const [selectedLesson, setSelectedLesson] = useState<number>(1);

  // Inline MC practice state
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Essay section state (Lessons 2-8)
  const [essayLesson, setEssayLesson] = useState<number>(2);
  const [essayGroupMode, setEssayGroupMode] = useState<'by_lesson' | 'by_framework'>('by_lesson');
  const [selectedFramework, setSelectedFramework] = useState<1 | 2 | 3 | 4>(1);
  const [showSharedBlocks, setShowSharedBlocks] = useState<boolean>(false);
  const [hideParagraph, setHideParagraph] = useState(false);
  const [hideLetter, setHideLetter] = useState(false);
  const [showViHint, setShowViHint] = useState(false);

  const lessonTheory =
    WRITING2_THEORIES.find((t) => t.lesson === selectedLesson) || WRITING2_THEORIES[0];

  // Order lessons present in Word file: 1,2,3,4,5,7,8
  const orderQuestionsForLesson = useMemo(
    () =>
      WRITING2_MC_QUESTIONS.filter(
        (q) => q.category === 'sentence_order' && q.lesson === selectedLesson
      ),
    [selectedLesson]
  );

  // Practice questions for current skill + lesson
  const practiceQuestions: Writing2MCQuestion[] = useMemo(() => {
    const lessonPool = WRITING2_MC_QUESTIONS.filter((q) => q.lesson === selectedLesson);
    switch (mcSkill) {
      case 'theory':
        return lessonPool.filter((q) => q.category === 'theory');
      case 'vocab':
        return lessonPool.filter((q) => q.category === 'vocab_fill' || q.category === 'collocation');
      case 'patterns':
        return lessonPool.filter((q) => q.category === 'vocab_fill' || q.category === 'theory');
      case 'rewrite':
        return lessonPool.filter((q) => q.category === 'formal_rewrite');
      case 'order':
        return lessonPool.filter((q) => q.category === 'sentence_order');
      default:
        return lessonPool;
    }
  }, [mcSkill, selectedLesson]);

  const currentPracticeQ = practiceQuestions[qIdx];

  const handleChangeSkill = (skill: MCSkillTab) => {
    setMcSkill(skill);
    setShowPracticeAtBottom(false);
    setQIdx(0);
    setPickedOpt(null);
    setSubmitted(false);
  };

  const handleChangeLesson = (lesson: number) => {
    setSelectedLesson(lesson);
    setShowPracticeAtBottom(false);
    setQIdx(0);
    setPickedOpt(null);
    setSubmitted(false);
  };

  const handlePickOption = (key: string) => {
    if (submitted || !currentPracticeQ) return;
    setPickedOpt(key);
    setSubmitted(true);
    if (key === currentPracticeQ.answer) recordW2Correct(currentPracticeQ.id);
    else recordW2Mistake(currentPracticeQ.id);
  };

  const essayParagraph = WRITING2_ESSAYS.find(
    (e) => e.lesson === essayLesson && e.type === 'paragraph'
  );
  const essayLetter = WRITING2_ESSAYS.find(
    (e) => e.lesson === essayLesson && e.type === 'letter'
  );

  return (
    <div className="space-y-4 pb-10">
      {/* TOP: 2 BIG EXAM SECTIONS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setBigSection('mc')}
          className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            bigSection === 'mc'
              ? 'bg-[#F0FDFA] border-[#0D9488] shadow-xs'
              : 'bg-white border-[#EAE6DF] hover:border-[#0D9488]/40'
          }`}
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
              Phần I đề thi · 20 câu × 0.2đ = 4 điểm
            </div>
            <div className="font-zh text-lg font-extrabold text-[#1E293B] mt-0.5">
              一、选择正确答案（第1–10课）
            </div>
            <div className="text-xs text-[#64748B]">
              Ôn & luyện từng kỹ năng: Lý thuyết, Từ vựng, Mẫu câu, Sửa câu, Liên câu thành đoạn
            </div>
          </div>
          <BookOpen className={`w-6 h-6 shrink-0 ${bigSection === 'mc' ? 'text-[#0D9488]' : 'text-[#94A3B8]'}`} />
        </button>

        <button
          type="button"
          onClick={() => setBigSection('essay')}
          className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
            bigSection === 'essay'
              ? 'bg-[#EFF6FF] border-[#0284C7] shadow-xs'
              : 'bg-white border-[#EAE6DF] hover:border-[#0284C7]/40'
          }`}
        >
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
              Phần II & III đề thi · 2đ + 4đ = 6 điểm
            </div>
            <div className="font-zh text-lg font-extrabold text-[#1E293B] mt-0.5">
              二/三、成段表达 & 书信写作（第2–8课）
            </div>
            <div className="text-xs text-[#64748B]">
              Học thuộc 14 bài mẫu nguyên văn (80–100字 & ≥200字) + Bảng gõ kế bên
            </div>
          </div>
          <FileText className={`w-6 h-6 shrink-0 ${bigSection === 'essay' ? 'text-[#0284C7]' : 'text-[#94A3B8]'}`} />
        </button>
      </div>

      {/* ==================== SECTION 1: TRẮC NGHIỆM (CHIA TỪNG KỸ NĂNG) ==================== */}
      {bigSection === 'mc' && (
        <div className="space-y-4">
          {/* Skill Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {MC_SKILLS.map((sk) => {
              const active = mcSkill === sk.id;
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => handleChangeSkill(sk.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-xs'
                      : 'bg-white text-[#334155] border-[#EAE6DF] hover:bg-[#F0FDFA]'
                  }`}
                >
                  <div className="font-zh font-bold text-xs sm:text-sm flex items-center gap-1">
                    {sk.id === 'mindmap' && <Network className="w-3.5 h-3.5 shrink-0" />}
                    {sk.id === 'overview' && <Table2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>{sk.title}</span>
                  </div>
                  <div className={`text-[10px] mt-0.5 ${active ? 'text-[#CCFBF1]' : 'text-[#64748B]'}`}>
                    {sk.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Lesson Pills (hidden on 10-lesson overview) */}
          {mcSkill !== 'overview' && (
            <div className="bg-white rounded-2xl border border-[#EAE6DF] p-3 flex items-center gap-1.5 overflow-x-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                (l) => {
                  const active = selectedLesson === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => handleChangeLesson(l)}
                      className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer border font-zh ${
                        active
                          ? 'bg-[#0284C7] text-white border-[#0284C7]'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
                      }`}
                    >
                      第{l}课
                    </button>
                  );
                }
              )}
            </div>
          )}

          {/* CONTENT AREA FOR MC SECTION */}
          {mcSkill === 'overview' ? (
            <Writing2TheoryOverview />
          ) : mcSkill === 'mindmap' ? (
            <MindmapView root={lessonTheory.mindmap} accentColor="#0D9488" badgeBg="#F0FDFA" />
          ) : (
            <div className="space-y-4">
            <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F1F5F9] pb-2">
                <div className="flex-1 min-w-0">
                  <ChineseText
                    text={lessonTheory.title}
                    zhClassName="text-lg font-extrabold text-[#1E293B]"
                  />
                </div>
                <CopyButton
                  compact
                  getText={() =>
                    formatWriting2LessonTabCopy(
                      lessonTheory,
                      mcSkill as 'theory' | 'vocab' | 'patterns' | 'rewrite' | 'order',
                      orderQuestionsForLesson
                    )
                  }
                  title="Copy toàn bộ nội dung mục đang xem"
                />
              </div>

              {mcSkill === 'theory' && (
                <div className="space-y-4">
                  <ChineseText
                    text={lessonTheory.summary}
                    highlightKeyTerms
                    zhClassName="text-sm sm:text-base text-[#334155]"
                  />
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-[#0F766E]">基本格式与写作要点：</div>
                    {lessonTheory.structureSteps.map((step, i) => (
                      <div key={i} className="pl-3 border-l-2 border-[#0D9488]/40">
                        <ChineseText text={step} highlightKeyTerms zhClassName="text-sm sm:text-base text-[#1E293B]" />
                      </div>
                    ))}
                  </div>
                  {lessonTheory.commonPitfalls.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-1">
                      <div className="text-xs font-extrabold text-[#B45309]">常见扣分点（避坑）：</div>
                      {lessonTheory.commonPitfalls.map((p, i) => (
                        <ChineseText key={i} text={p} highlightKeyTerms zhClassName="text-sm text-[#78350F]" />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {mcSkill === 'vocab' && (
                <div className="overflow-x-auto rounded-2xl border border-[#EAE6DF]">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#EAE6DF] text-xs text-[#64748B] bg-[#F8FAFC]">
                        <th className="py-2 px-3">词语</th>
                        <th className="py-2 px-3">Pinyin</th>
                        <th className="py-2 px-3">词性</th>
                        <th className="py-2 px-3">Nghĩa tiếng Việt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      {lessonTheory.vocab.map((v, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 font-zh font-bold text-[#0F766E]">{v.word}</td>
                          <td className="py-2 px-3 text-[#4F46E5] font-medium">{v.pinyin}</td>
                          <td className="py-2 px-3 text-xs text-[#64748B] font-zh">{v.pos}</td>
                          <td className="py-2 px-3 text-[#334155]">{v.vi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {mcSkill === 'patterns' && (
                <div className="divide-y divide-[#F1F5F9]">
                  {lessonTheory.keyPatterns.map((kp, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <ChineseText
                        text={kp.pattern}
                        zhClassName="text-sm sm:text-base font-extrabold text-[#0F766E]"
                      />
                      {kp.examples.map((ex, eIdx) => (
                        <div key={eIdx} className="pl-3">
                          <ChineseText
                            text={ex}
                            boldTerms={kp.boldTerms}
                            zhClassName="text-sm sm:text-base text-[#334155]"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {mcSkill === 'rewrite' && (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold text-[#64748B] flex items-center gap-1.5">
                    <ArrowRightLeft className="w-4 h-4 text-[#0D9488]" />
                    <span>教材《用正式的表达方式改写句子》全 {lessonTheory.formalVsCasual.length} 句：</span>
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-[#EAE6DF]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F8FAFC] border-b border-[#EAE6DF] text-xs font-bold text-[#64748B]">
                          <th className="py-2 px-3 w-10">#</th>
                          <th className="py-2 px-3 w-[46%]">口语原句</th>
                          <th className="py-2 px-3">正式书面语</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1F5F9]">
                        {lessonTheory.formalVsCasual.map((pair, idx) => (
                          <tr key={idx} className="align-top hover:bg-[#FAF8F5]">
                            <td className="py-2.5 px-3 text-xs font-bold text-[#64748B]">{idx + 1}</td>
                            <td className="py-2.5 px-3">
                              <ChineseText text={pair.casual} zhClassName="text-sm text-[#64748B]" />
                            </td>
                            <td className="py-2.5 px-3 bg-[#F0FDFA]/40">
                              <ChineseText
                                text={pair.formal}
                                zhClassName="text-sm font-semibold text-[#1E293B]"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {mcSkill === 'order' && (
                <div className="space-y-4">
                  <div className="text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Đáp án chuẩn + Mẹo nhớ chuỗi từ khóa (Nguyên văn file Word của bạn):</span>
                  </div>
                  {orderQuestionsForLesson.map((oq, idx) => (
                    <div key={oq.id} className="p-4 rounded-2xl bg-[#F0FDFA]/60 border border-[#CCFBF1] space-y-2.5">
                      <div className="text-xs font-extrabold text-[#0284C7]">
                        Đoạn {idx + 1} · {oq.sourceRef}
                      </div>
                      {oq.orderDetails && (
                        <>
                          <div className="space-y-1.5">
                            {oq.orderDetails.sentences.map((s, sIdx) => (
                              <div key={sIdx} className="p-2.5 rounded-xl bg-white border border-[#E2E8F0]">
                                <ChineseText
                                  text={{ zh: `${sIdx + 1}. ${s.text}`, pinyin: '', vi: s.vi }}
                                  zhClassName="text-sm sm:text-base font-bold text-[#1E293B]"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="text-xs space-y-1 pt-1">
                            <div className="text-[#0F766E]">
                              <strong>Mẹo nhớ chuỗi từ khóa:</strong>{' '}
                              <span className="font-zh font-bold">{oq.orderDetails.keywordChain}</span>
                            </div>
                            <div className="text-[#334155]">
                              <strong>Câu chuyện liên kết:</strong> {oq.orderDetails.storyTip}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Button to Expand Practice for This Section */}
              <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-[#64748B]">
                  Đã ôn xong lý thuyết phần này? Bấm nút bên cạnh để luyện ngay {practiceQuestions.length} câu hỏi.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowPracticeAtBottom((v) => !v);
                    setQIdx(0);
                    setPickedOpt(null);
                    setSubmitted(false);
                  }}
                  className={`min-h-[42px] px-5 rounded-2xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
                    showPracticeAtBottom
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-xs'
                  }`}
                >
                  <Dumbbell className="w-4 h-4" />
                  <span>
                    {showPracticeAtBottom
                      ? 'Thu gọn phần luyện tập'
                      : `Luyện tập phần này (${practiceQuestions.length} câu)`}
                  </span>
                </button>
              </div>
            </div>

            {/* EXPANDABLE PRACTICE SECTION AT THE BOTTOM */}
            {showPracticeAtBottom && currentPracticeQ && (
              <div className="rounded-3xl bg-white border-2 border-[#0284C7]/30 p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#0284C7]">
                    Luyện tập · {currentPracticeQ.sourceRef}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#475569]">
                      Câu {qIdx + 1} / {practiceQuestions.length}
                    </span>
                    <CopyButton
                      compact
                      getText={() =>
                        formatQuestionCopy({
                          prompt: currentPracticeQ.prompt,
                          options: currentPracticeQ.options,
                          answerLabel: submitted ? currentPracticeQ.answer : undefined,
                          explanation: submitted ? currentPracticeQ.explanation : undefined,
                        })
                      }
                      title="Copy câu hỏi này"
                    />
                  </div>
                </div>

                <div className="whitespace-pre-line">
                  <ChineseText
                    text={currentPracticeQ.prompt}
                    zhClassName="text-base sm:text-lg font-bold text-[#1E293B]"
                  />
                </div>

                <div className="space-y-2">
                  {currentPracticeQ.options.map((opt) => {
                    const isPicked = pickedOpt === opt.key;
                    const isRight = opt.key === currentPracticeQ.answer;
                    let cls = 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#0284C7]';
                    if (submitted) {
                      if (isRight) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                      else if (isPicked) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                      else cls = 'bg-slate-50 border-slate-200 opacity-70';
                    }
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={submitted}
                        onClick={() => handlePickOption(opt.key)}
                        className={`w-full min-h-[46px] p-3 rounded-2xl border-2 text-left flex items-start gap-3 cursor-pointer ${cls}`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-white border border-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {opt.key}
                        </span>
                        <div className="flex-1 min-w-0">
                          <ChineseText text={opt.text} compact zhClassName="text-sm sm:text-base font-medium" />
                        </div>
                        {submitted && isRight && <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />}
                        {submitted && isPicked && !isRight && <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="space-y-3">
                    <div
                      className={`p-3.5 rounded-2xl border ${
                        pickedOpt === currentPracticeQ.answer
                          ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                          : 'bg-[#FFFBEB] border-[#FDE68A]'
                      }`}
                    >
                      <div className="text-xs font-extrabold mb-1">
                        {pickedOpt === currentPracticeQ.answer
                          ? '✓ Chính xác!'
                          : `✗ Đáp án đúng là ${currentPracticeQ.answer}`}
                      </div>
                      <ChineseText text={currentPracticeQ.explanation} zhClassName="text-sm text-[#334155]" />
                    </div>

                    {currentPracticeQ.orderDetails && (
                      <div className="p-4 rounded-2xl bg-[#F0FDFA] border border-[#99F6E4] space-y-2 text-xs">
                        <div className="font-extrabold text-[#0F766E]">
                          Mẹo nhớ: {currentPracticeQ.orderDetails.keywordChain}
                        </div>
                        <div className="text-[#334155]">{currentPracticeQ.orderDetails.storyTip}</div>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={qIdx === 0}
                    onClick={() => {
                      setQIdx((i) => i - 1);
                      setPickedOpt(null);
                      setSubmitted(false);
                    }}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Câu trước</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPickedOpt(null);
                      setSubmitted(false);
                    }}
                    className="min-h-[38px] px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#475569] cursor-pointer flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Làm lại</span>
                  </button>

                  <button
                    type="button"
                    disabled={qIdx + 1 >= practiceQuestions.length}
                    onClick={() => {
                      setQIdx((i) => i + 1);
                      setPickedOpt(null);
                      setSubmitted(false);
                    }}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[#0284C7] text-white text-xs font-bold disabled:opacity-40 cursor-pointer flex items-center gap-1"
                  >
                    <span>Câu tiếp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
          )}
        </div>
      )}

      {/* ==================== SECTION 2: TỰ LUẬN (2 LỚP GỌN GÀNG: THEO BÀI ⇄ THEO 4 KHUNG) ==================== */}
      {bigSection === 'essay' && (
        <div className="space-y-4">
          {/* Single Unified Navigation Card */}
          <div className="bg-white rounded-2xl border border-[#EAE6DF] p-3.5 space-y-3">
            {/* Row 1: View Mode Switch + Utility Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F1F5F9] border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setEssayGroupMode('by_lesson')}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                    essayGroupMode === 'by_lesson'
                      ? 'bg-[#0284C7] text-white shadow-2xs'
                      : 'text-[#475569] hover:text-[#1E293B]'
                  }`}
                >
                  Theo Bài (第2–8课)
                </button>
                <button
                  type="button"
                  onClick={() => setEssayGroupMode('by_framework')}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all ${
                    essayGroupMode === 'by_framework'
                      ? 'bg-[#7C3AED] text-white shadow-2xs'
                      : 'text-[#6D28D9] hover:text-[#5B21B6]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Theo 4 Khung (Gom bài chung)</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSharedBlocks((v) => !v)}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                    showSharedBlocks
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]'
                  }`}
                >
                  <Puzzle className="w-3.5 h-3.5" />
                  <span>7 Mảnh ghép</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowViHint((v) => !v)}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                    showViHint
                      ? 'bg-[#D97706] text-white'
                      : 'bg-[#FEF3C7] text-[#B45309]'
                  }`}
                >
                  {showViHint ? 'Ẩn dịch đề' : '译 Dịch đề'}
                </button>
                <button
                  type="button"
                  onClick={() => setWhiteboardOpen((v) => !v)}
                  className={`min-h-[36px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                    whiteboardOpen
                      ? 'bg-[#1E293B] text-white'
                      : 'bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-xs'
                  }`}
                >
                  <Keyboard className="w-4 h-4" />
                  <span>{whiteboardOpen ? 'Đóng Bảng gõ' : 'Mở Bảng gõ kế bên'}</span>
                </button>
              </div>
            </div>

            {/* Row 2: Selector Pills (Lesson 2..8 with K-tags OR Framework 1..4) */}
            {essayGroupMode === 'by_lesson' ? (
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#F1F5F9]">
                {[2, 3, 4, 5, 6, 7, 8].map((l) => {
                  const active = essayLesson === l;
                  const pK = ESSAY_TEMPLATE_VARIANTS[`w2-essay-l${l}-p`]?.frameworkId;
                  const lK = ESSAY_TEMPLATE_VARIANTS[`w2-essay-l${l}-l`]?.frameworkId;
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => {
                        setEssayLesson(l);
                        setHideParagraph(false);
                        setHideLetter(false);
                      }}
                      className={`min-h-[40px] px-3 py-1 rounded-xl text-xs font-bold cursor-pointer border transition-all flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-xs'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      <span className="font-zh">第{l}课</span>
                      {pK && lK && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                            active ? 'bg-white/20 text-white' : 'bg-[#EDE9FE] text-[#6D28D9]'
                          }`}
                        >
                          {pK === lK ? `K${pK}` : `Đ:K${pK}·T:K${lK}`}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-[#F1F5F9]">
                {ESSAY_FOUR_FRAMEWORKS.map((fw) => {
                  const active = selectedFramework === fw.id;
                  return (
                    <button
                      key={fw.id}
                      type="button"
                      onClick={() => setSelectedFramework(fw.id)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                        active
                          ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs'
                          : 'bg-[#FAF5FF]/70 text-[#475569] border-[#E9D5FF] hover:bg-[#F3E8FF]'
                      }`}
                    >
                      <div className="font-bold text-xs">{fw.titleVi}</div>
                      <div className={`text-[10px] mt-0.5 truncate ${active ? 'text-white/85' : 'text-[#6D28D9]'}`}>
                        {fw.covers}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {showSharedBlocks && <Writing2SharedBlocksPanel />}

          {/* VIEW A: BY LESSON (Original default + Khung ghép tab) */}
          {essayGroupMode === 'by_lesson' && (
            <>
              {/* Part II: 成段表达 (80-100字) */}
              {essayParagraph && (
                <article className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#0284C7]">
                        二、成段表达 · 80–100字（2 điểm）
                      </span>
                      <h3 className="text-base font-extrabold text-[#1E293B] mt-1">
                        {essayParagraph.lessonTitle} · {essayParagraph.sourceRef}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHideParagraph((v) => !v)}
                      className="min-h-[36px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] flex items-center gap-1.5 cursor-pointer"
                    >
                      {hideParagraph ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{hideParagraph ? 'Hiện bài mẫu' : 'Ẩn để tự nhẩm'}</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] font-bold text-[#64748B]">Đề bài:</div>
                      <CopyButton
                        compact
                        getText={() => `${essayParagraph.prompt}\n(${essayParagraph.promptVi})`}
                        title="Copy đề bài"
                      />
                    </div>
                    <ChineseText
                      text={{ zh: essayParagraph.prompt, pinyin: '', vi: essayParagraph.viHint }}
                      hideControls={!showViHint}
                      zhClassName="text-base font-bold text-[#1E293B]"
                    />
                    {showViHint && (
                      <div className="text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A] p-3 rounded-xl mt-2 space-y-1">
                        <div>
                          <strong className="text-[#92400E]">Dịch đề:</strong> {essayParagraph.promptVi}
                        </div>
                        <div className="text-[#92400E]/90">
                          <strong>Gợi ý viết:</strong> {essayParagraph.viHint}
                        </div>
                      </div>
                    )}
                  </div>

                  {!hideParagraph && (
                    <Writing2EssaySampleBox
                      essay={essayParagraph}
                      onOpenFrameworkGroup={(fwId) => {
                        setSelectedFramework(fwId);
                        setEssayGroupMode('by_framework');
                      }}
                    />
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {essayParagraph.checklist.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-zh text-[#475569]">
                        ✓ {c}
                      </span>
                    ))}
                  </div>
                </article>
              )}

              {/* Part III: 书信写作 (200字以上) */}
              {essayLetter && (
                <article className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F0FDFA] text-[#0F766E]">
                        三、书信写作 · 200字以上（4 điểm）
                      </span>
                      <h3 className="text-base font-extrabold text-[#1E293B] mt-1">
                        {essayLetter.lessonTitle} · {essayLetter.sourceRef}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHideLetter((v) => !v)}
                      className="min-h-[36px] px-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-[#475569] flex items-center gap-1.5 cursor-pointer"
                    >
                      {hideLetter ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{hideLetter ? 'Hiện bài mẫu' : 'Ẩn để tự nhẩm'}</span>
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[11px] font-bold text-[#64748B]">Đề bài:</div>
                      <CopyButton
                        compact
                        getText={() => `${essayLetter.prompt}\n(${essayLetter.promptVi})`}
                        title="Copy đề bài"
                      />
                    </div>
                    <ChineseText
                      text={{ zh: essayLetter.prompt, pinyin: '', vi: essayLetter.viHint }}
                      hideControls={!showViHint}
                      zhClassName="text-base font-bold text-[#1E293B]"
                    />
                    {showViHint && (
                      <div className="text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A] p-3 rounded-xl mt-2 space-y-1">
                        <div>
                          <strong className="text-[#92400E]">Dịch đề:</strong> {essayLetter.promptVi}
                        </div>
                        <div className="text-[#92400E]/90">
                          <strong>Gợi ý viết:</strong> {essayLetter.viHint}
                        </div>
                      </div>
                    )}
                  </div>

                  {!hideLetter && (
                    <Writing2EssaySampleBox
                      essay={essayLetter}
                      onOpenFrameworkGroup={(fwId) => {
                        setSelectedFramework(fwId);
                        setEssayGroupMode('by_framework');
                      }}
                    />
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {essayLetter.checklist.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-zh text-[#475569]">
                        ✓ {c}
                      </span>
                    ))}
                  </div>
                </article>
              )}
            </>
          )}

          {/* VIEW B: BY 4 FRAMEWORKS (All essays sharing a framework grouped cleanly on 1 screen) */}
          {essayGroupMode === 'by_framework' && (() => {
            const activeFw =
              ESSAY_FOUR_FRAMEWORKS.find((f) => f.id === selectedFramework) ||
              ESSAY_FOUR_FRAMEWORKS[0];
            const fwFormulaText = activeFw.formulaParts.map((s) => s.text).join('');
            const groupedEssays = activeFw.essayIds
              .map((id) => WRITING2_ESSAYS.find((e) => e.id === id))
              .filter((e): e is NonNullable<typeof e> => Boolean(e));

            return (
              <div className="space-y-4">
                <div className="rounded-3xl bg-[#FAF5FF] border-2 border-[#C4B5FD] p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-zh font-extrabold text-base text-[#6D28D9]">
                      {activeFw.titleZh} · {activeFw.titleVi}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white border border-[#DDD6FE] text-[#5B21B6]">
                        Gồm {groupedEssays.length} bài dùng chung khung
                      </span>
                      <CopyButton
                        compact
                        getText={() => `${fwFormulaText}\n(${activeFw.tipVi})`}
                        title="Copy công thức khung này"
                      />
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white border border-[#DDD6FE]">
                    <ChineseText
                      text={{ zh: fwFormulaText, pinyin: '', vi: activeFw.tipVi }}
                      coloredSpans={toColoredSpans(activeFw.formulaParts)}
                      hideControls
                      zhClassName="text-base sm:text-lg leading-loose"
                    />
                  </div>
                  <div className="text-xs font-semibold text-[#0F766E]">{activeFw.tipVi}</div>
                </div>

                {groupedEssays.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            item.type === 'paragraph'
                              ? 'bg-[#EFF6FF] text-[#0284C7]'
                              : 'bg-[#F0FDFA] text-[#0F766E]'
                          }`}
                        >
                          {item.type === 'paragraph' ? 'Đoạn 80–100字 (2đ)' : 'Thư ≥200字 (4đ)'}
                        </span>
                        <h3 className="text-base font-extrabold text-[#1E293B]">
                          {item.lessonTitle} · {item.sourceRef}
                        </h3>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#64748B]">Đề bài:</span>
                        <CopyButton
                          compact
                          getText={() => `${item.prompt}\n(${item.promptVi})`}
                          title="Copy đề bài"
                        />
                      </div>
                      <ChineseText
                        text={{ zh: item.prompt, pinyin: '', vi: item.viHint }}
                        hideControls={!showViHint}
                        zhClassName="text-sm sm:text-base font-bold text-[#1E293B]"
                      />
                      {showViHint && (
                        <div className="text-xs text-[#92400E] bg-[#FFFBEB] p-2.5 rounded-xl border border-[#FDE68A] mt-1">
                          <strong>Dịch đề:</strong> {item.promptVi}
                        </div>
                      )}
                    </div>

                    <Writing2EssaySampleBox essay={item} defaultMode="template" />

                    <div className="flex flex-wrap gap-1.5">
                      {item.checklist.map((c, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-zh text-[#475569]">
                          ✓ {c}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
