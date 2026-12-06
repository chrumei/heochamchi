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
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ALL_QUESTIONS, MOCK_EXAMS } from '../data/questionBank';
import { CHAPTER_THEORIES } from '../data/theoryData';
import { AppView } from './HeaderBar';

interface DashboardViewProps {
  onNavigate: (view: AppView) => void;
  onOpenMistakes: () => void;
}

function daysUntil(targetDateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(targetDateStr);
  const diff = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  onOpenMistakes,
}) => {
  const { progress } = useStudy();

  const totalSections = CHAPTER_THEORIES.reduce((sum, ch) => sum + ch.sections.length, 0);
  const doneSections = progress.completedTheorySections.length;
  const theoryPct = totalSections > 0 ? Math.round((doneSections / totalSections) * 100) : 0;

  const totalMc = ALL_QUESTIONS.filter((q) => q.type !== 'essay').length;
  const correctMc = progress.answeredCorrectIds.length;
  const examsDone = Object.keys(progress.examHistory).length;

  const daysToReviewDeadline = daysUntil('2026-12-15');
  const daysToPhoneticsExam = daysUntil('2026-12-28');

  return (
    <div className="space-y-6 pb-8">
      {/* Top Hero Countdown Banner - Academic Book Navy */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E3A5F] via-[#2B4C7E] to-[#3B5B8C] text-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>冲刺阶段 · Mốc xong ôn tập: 15/12/2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-zh tracking-tight">
              个人学习中心 · 期末复习冲刺
            </h1>
            <p className="text-sm text-white/90 max-w-2xl">
              Mặc định 100% tiếng Trung — bấm <strong>拼</strong> để xem Pinyin hoặc <strong>译</strong> để xem Nghĩa tiếng Việt độc lập. Bật <strong>白板</strong> bất cứ lúc nào để chia đôi màn hình luyện viết iPad.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 border border-white/25 text-center min-w-[120px]">
              <div className="text-2xl sm:text-3xl font-black">{daysToReviewDeadline}</div>
              <div className="text-xs font-medium text-white/90">Ngày tới 15/12</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3.5 border border-white/25 text-center min-w-[120px]">
              <div className="text-2xl sm:text-3xl font-black">{daysToPhoneticsExam}</div>
              <div className="text-xs font-medium text-white/90">Ngày tới thi Ngữ âm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Active Subject + Upcoming 2 Subjects */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Subject 1: Active */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-[#CBD5E1] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EFF6FF] text-[#2B4C7E] border border-[#BFDBFE]">
                正在复习 · Đang tập trung
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                <Calendar className="w-3.5 h-3.5 text-[#2B4C7E]" />
                Thi: 28/12/2026 · 07h00 · A.414
              </span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E293B] font-zh">
                现代汉语：语音、文字、词汇
              </h2>
              <p className="text-sm text-[#64748B] mt-0.5">
                Ngữ âm - Văn tự - Từ vựng tiếng Trung Quốc (Trọng tâm: Chương 2 & Chương 4 + Bút thuận)
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EAE6DF]">
                <div className="text-xs text-[#64748B]">Lý thuyết</div>
                <div className="text-lg font-extrabold text-[#1E293B]">{theoryPct}%</div>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EAE6DF]">
                <div className="text-xs text-[#64748B]">Câu đã đúng</div>
                <div className="text-lg font-extrabold text-[#15803D]">
                  {correctMc}/{totalMc}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] p-3 border border-[#EAE6DF]">
                <div className="text-xs text-[#64748B]">Đề thi thử</div>
                <div className="text-lg font-extrabold text-[#4F46E5]">
                  {examsDone}/{MOCK_EXAMS.length}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="min-h-[60px] px-4 py-3 rounded-2xl bg-[#F0FDFA] border-2 border-[#0D9488]/40 text-[#0F766E] hover:bg-[#CCFBF1] hover:border-[#0D9488] transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <div className="font-zh font-extrabold text-sm">理论与导图</div>
                <div className="text-[11px] opacity-80">4章笔记 · 思维导图</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="min-h-[60px] px-4 py-3 rounded-2xl bg-[#EEF2FF] border-2 border-[#4F46E5]/40 text-[#3730A3] hover:bg-[#E0E7FF] hover:border-[#4F46E5] transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
                <Dumbbell className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <div className="font-zh font-extrabold text-sm">分章分项练</div>
                <div className="text-[11px] opacity-80">280题 · 教材/期中/补充</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="min-h-[60px] px-4 py-3 rounded-2xl bg-gradient-to-r from-[#1E3A5F] to-[#2B4C7E] text-white hover:from-[#162C49] hover:to-[#223E68] transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div className="text-left leading-tight">
                <div className="font-zh font-extrabold text-sm flex items-center gap-1">
                  <span>10套模拟考</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-white/80">30题+3简答 · 60分钟</div>
              </div>
            </button>
          </div>
        </div>

        {/* Right Column: Mistake Vault + Other 2 Subjects */}
        <div className="space-y-4">
          {/* Mistake Vault */}
          <div className="rounded-3xl bg-white border border-[#FECDD3] p-5 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-[#E11D48] font-bold text-sm">
                <AlertCircle className="w-4 h-4" />
                <span className="font-zh">错题本 · Sổ tay lỗi sai</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FFE4E6] text-[#E11D48]">
                {progress.mistakeIds.length} câu
              </span>
            </div>
            <p className="text-xs text-[#64748B] mb-3">
              Tự động lưu các câu bạn làm sai trong phần Luyện tập và 10 Đề thi thử.
            </p>
            <button
              type="button"
              onClick={onOpenMistakes}
              className="w-full min-h-[44px] rounded-2xl bg-[#FFE4E6] text-[#BE123C] font-bold text-sm hover:bg-[#FECDD3] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              {progress.mistakeIds.length > 0 ? (
                <>
                  <span>Ôn lại {progress.mistakeIds.length} câu sai ngay</span>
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
        </div>
      </section>
    </div>
  );
};
