import React, { useState } from 'react';
import {
  Calendar,
  X,
  CheckCircle2,
  Circle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { HSK6_SPRINT_SCHEDULE } from '../../data/hsk6/strategyData';
import { AppView } from '../HeaderBar';

interface Hsk6ScheduleDrawerProps {
  onNavigate: (v: AppView) => void;
}

const DAY_META: Record<1 | 2 | 3, { label: string; badgeClass: string }> = {
  1: {
    label: 'T7 (19/12) · Tín hiệu & 120 từ lõi',
    badgeClass: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
  },
  2: {
    label: 'CN (20/12) · Thực chiến & Radio từ ★',
    badgeClass: 'bg-[#F0FDFA] text-[#0F766E] border-[#CCFBF1]',
  },
  3: {
    label: 'Sáng T2 (21/12) · Tổng duyệt trước 13h00',
    badgeClass: 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]',
  },
};

export const Hsk6ScheduleDrawer: React.FC<Hsk6ScheduleDrawerProps> = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const { hsk6Progress, toggleHsk6Section } = useStudy();

  const totalCount = HSK6_SPRINT_SCHEDULE.length;
  const doneCount = HSK6_SPRINT_SCHEDULE.filter((t) =>
    hsk6Progress.completedTheorySections.includes(`hsk6-plan-${t.id}`)
  ).length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <>
      {/* Compact floating pill button (above mobile bottom nav) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 md:bottom-5 right-4 z-40 min-h-[44px] px-3.5 py-2 rounded-full bg-[#1E293B] hover:bg-[#0F172A] text-white shadow-lg border border-white/15 flex items-center gap-2 text-xs font-bold cursor-pointer transition-all"
        title="Mở lịch ôn thi Nghe HSK 6"
      >
        <Calendar className="w-4 h-4 text-[#FCD34D] shrink-0" />
        <span>
          Lịch ôn · {doneCount}/{totalCount}
        </span>
        <span className="w-8 h-1.5 rounded-full bg-white/20 overflow-hidden hidden sm:inline-flex">
          <span
            className="h-full bg-[#FCD34D] rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </span>
      </button>

      {/* Slide-over drawer modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Lịch ôn thi Nghe HSK 6"
            className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#EAE6DF] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#EAE6DF] flex items-start justify-between gap-3 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#D97706]" />
                  <h2 className="text-base font-extrabold text-[#1E293B]">
                    Lịch ôn Nghe HSK 6
                  </h2>
                </div>
                <p className="text-xs text-[#64748B] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Thi: Chiều Thứ 2, 21/12 · 13h00</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Đóng lịch ôn"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="px-5 py-3 bg-white border-b border-[#EAE6DF] flex items-center gap-3 shrink-0">
              <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D97706] to-[#0D9488] rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#1E293B] whitespace-nowrap">
                {doneCount}/{totalCount} mục ({pct}%)
              </span>
            </div>

            {/* Checklist content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {([1, 2, 3] as const).map((dayNum) => {
                const tasks = HSK6_SPRINT_SCHEDULE.filter((t) => t.day === dayNum);
                const meta = DAY_META[dayNum];

                return (
                  <div key={dayNum} className="space-y-2">
                    <div
                      className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </div>

                    <div className="space-y-2">
                      {tasks.map((task) => {
                        const checked = hsk6Progress.completedTheorySections.includes(
                          `hsk6-plan-${task.id}`
                        );
                        return (
                          <div
                            key={task.id}
                            className={`rounded-2xl border p-3 transition-all ${
                              checked
                                ? 'bg-emerald-50/70 border-emerald-200'
                                : 'bg-white border-[#E2E8F0]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <button
                                type="button"
                                onClick={() => toggleHsk6Section(`hsk6-plan-${task.id}`)}
                                className="mt-0.5 text-[#D97706] shrink-0 cursor-pointer"
                                aria-label={`Đánh dấu hoàn thành ${task.title}`}
                              >
                                {checked ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-300 hover:text-[#D97706]" />
                                )}
                              </button>

                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                  <span className="text-[#D97706]">{task.session}</span>
                                  <span className="text-[#64748B]">{task.duration}</span>
                                </div>
                                <div
                                  className={`text-xs font-bold leading-snug ${
                                    checked ? 'line-through text-slate-500' : 'text-[#1E293B]'
                                  }`}
                                >
                                  {task.title}
                                </div>
                                <p className="text-[11px] text-[#64748B] leading-relaxed">
                                  {task.detail}
                                </p>
                                {task.actionTab && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onNavigate(task.actionTab!);
                                      setOpen(false);
                                    }}
                                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#2B4C7E] hover:underline cursor-pointer"
                                  >
                                    <span>Đi tới mục này</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
