import React from 'react';
import {
  Calendar,
  BookOpen,
  Dumbbell,
  FileCheck2,
  AlertCircle,
  ArrowRight,
  Clock,
  CheckCircle2,
  Keyboard,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { WRITING2_MC_QUESTIONS, WRITING2_MOCK_EXAMS, WRITING2_ESSAYS } from '../../data/writing2/questionBank';
import { WRITING2_THEORIES } from '../../data/writing2/theoryData';
import { AppView } from '../HeaderBar';

interface Writing2DashboardViewProps {
  onNavigate: (view: AppView) => void;
  onOpenMistakes: () => void;
}

function daysUntil(targetDateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(targetDateStr);
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

export const Writing2DashboardView: React.FC<Writing2DashboardViewProps> = ({
  onNavigate,
  onOpenMistakes,
}) => {
  const { w2Progress, setWhiteboardOpen } = useStudy();

  const totalLessons = WRITING2_THEORIES.length;
  const doneLessons = w2Progress.completedTheorySections.length;
  const theoryPct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

  const totalMc = WRITING2_MC_QUESTIONS.length;
  const correctMc = w2Progress.answeredCorrectIds.length;
  const examsDone = Object.keys(w2Progress.examHistory).length;

  const daysToReviewDeadline = daysUntil('2026-12-15');
  const daysToExam = daysUntil('2026-12-25');

  return (
    <div className="space-y-6 pb-8">
      {/* Top Hero Countdown Banner - Teal & Ocean Blue */}
      <section className="rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#0284C7] text-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>机考冲刺 · Mốc xong ôn tập: 15/12/2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-zh tracking-tight">
              商务汉语写作 2 · 期末复习
            </h1>
            <p className="text-sm sm:text-base text-white/90">
              Viết thư tín thương mại 2 — Bám sát đề cương Bài 1–10 & 14 bài tự luận mẫu (Thi máy 60 phút)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs p-3.5 text-center border border-white/20 min-w-[125px]">
              <div className="text-2xl sm:text-3xl font-black">{daysToReviewDeadline}</div>
              <div className="text-xs font-semibold text-white/90">Ngày tới 15/12</div>
              <div className="text-[10px] text-white/75 mt-0.5">Hoàn tất ôn tập</div>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs p-3.5 text-center border border-white/20 min-w-[125px]">
              <div className="text-2xl sm:text-3xl font-black">{daysToExam}</div>
              <div className="text-xs font-semibold text-white/90">Ngày tới 25/12</div>
              <div className="text-[10px] text-white/75 mt-0.5">15h30 · C.203</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Subject Progress + Prominent Action Cards */}
        <div className="lg:col-span-2 rounded-3xl bg-white border-2 border-[#0D9488]/20 p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#F0FDFA] text-[#0F766E]">
                Đang ôn tập · Phạm vi Bài 1–10 (Bỏ Bài 11–12)
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B] mt-2 font-zh">
                结构 · 改写 · 连句成段 · 范文背诵
              </h2>
              <p className="text-sm text-[#64748B]">
                I. 20 câu trắc nghiệm (4đ) · II. Viết đoạn 80–100 chữ (2đ) · III. Viết thư ≥200 chữ (4đ)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWhiteboardOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Keyboard className="w-4 h-4" />
              Mở Bảng gõ tập đánh máy
            </button>
          </div>

          {/* Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
                <span>Bài học (1–10)</span>
                <span className="text-[#0D9488]">{doneLessons}/{totalLessons}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 mt-2 overflow-hidden">
                <div className="h-full bg-[#0D9488] rounded-full transition-all" style={{ width: `${theoryPct}%` }} />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
                <span>Trắc nghiệm đúng</span>
                <span className="text-[#0284C7]">{correctMc}/{totalMc}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#0284C7] rounded-full transition-all"
                  style={{ width: `${totalMc > 0 ? Math.round((correctMc / totalMc) * 100) : 0}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
                <span>Đề thi thử</span>
                <span className="text-[#6366F1]">{examsDone}/{WRITING2_MOCK_EXAMS.length}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#6366F1] rounded-full transition-all"
                  style={{ width: `${Math.round((examsDone / WRITING2_MOCK_EXAMS.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* 3 Prominent Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="group min-h-[68px] p-4 rounded-2xl bg-[#F0FDFA] hover:bg-[#CCFBF1]/80 border-2 border-[#5EEAD4] text-left cursor-pointer transition-all shadow-2xs hover:shadow-sm flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-zh font-extrabold text-base text-[#0F766E]">理论·句型与导图</div>
                <div className="text-[11px] font-semibold text-[#115E59] truncate">10课框架 · 口语改书面</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="group min-h-[68px] p-4 rounded-2xl bg-[#EFF6FF] hover:bg-[#DBEAFE]/80 border-2 border-[#93C5FD] text-left cursor-pointer transition-all shadow-2xs hover:shadow-sm flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-zh font-extrabold text-base text-[#0369A1]">分课专项练</div>
                <div className="text-[11px] font-semibold text-[#075985] truncate">{totalMc}题 · 连句成段 · 14范文</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="group min-h-[68px] p-4 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#0284C7] hover:from-[#115E59] hover:to-[#0369A1] text-white text-left cursor-pointer transition-all shadow-sm hover:shadow-md flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-zh font-extrabold text-base">6套模拟考</div>
                  <div className="text-[11px] text-white/85 truncate">20选择 + 2写作 · 60分</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right: Mistake Notebook & Exam Structure Quick Guide */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#E11D48] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  Sổ tay lỗi sai
                </div>
                <div className="text-2xl font-black text-[#1E293B] mt-1">
                  {w2Progress.mistakeIds.length}{' '}
                  <span className="text-sm font-medium text-[#64748B]">câu cần xem lại</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={w2Progress.mistakeIds.length === 0}
              onClick={onOpenMistakes}
              className={`min-h-[44px] w-full rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                w2Progress.mistakeIds.length > 0
                  ? 'bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3] cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {w2Progress.mistakeIds.length > 0 ? (
                <>
                  <span>Ôn lại {w2Progress.mistakeIds.length} câu sai ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Chưa có câu sai nào</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 space-y-2.5 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
              Cấu trúc đề thi cuối kỳ (60 phút)
            </div>
            <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div className="font-bold text-[#1E293B]">I. 选择正确答案 (4đ)</div>
              <div className="text-[#64748B]">20 câu × 0.2đ · Bài 1–10 (Lý thuyết, từ vựng, mẫu câu, sửa câu, liên câu thành đoạn).</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1">
              <div className="font-bold text-[#0F766E]">II. 成段表达 (2đ) & III. 书信写作 (4đ)</div>
              <div className="text-[#475569]">
                Phạm vi Bài 2–8 ({WRITING2_ESSAYS.length} bài mẫu học thuộc nguyên văn): 1 đoạn 80–100 chữ & 1 thư ≥200 chữ.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
