import React from 'react';
import {
  BookOpen,
  Dumbbell,
  FileCheck2,
  AlertCircle,
  ArrowRight,
  Calendar,
  Sparkles,
  CheckCircle2,
  Target,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { COMMERCE_QUESTIONS, COMMERCE_MOCK_EXAMS } from '../../data/commerce/questionBank';
import { COMMERCE_CHAPTERS } from '../../data/commerce/theoryData';
import { AppView } from '../HeaderBar';

interface CommerceDashboardViewProps {
  onNavigate: (view: AppView) => void;
  onOpenMistakes: () => void;
}

export const CommerceDashboardView: React.FC<CommerceDashboardViewProps> = ({
  onNavigate,
  onOpenMistakes,
}) => {
  const { c3Progress } = useStudy();

  const totalMc = COMMERCE_QUESTIONS.length;
  const correctMc = c3Progress.answeredCorrectIds.length;
  const pct = totalMc > 0 ? Math.round((correctMc / totalMc) * 100) : 0;

  const examsDone = Object.keys(c3Progress.examHistory).length;
  const latestExams = Object.values(c3Progress.examHistory);
  const bestScore =
    latestExams.length > 0 ? Math.max(...latestExams.map((r) => r.score * 0.2)) : null;

  const chStats = COMMERCE_CHAPTERS.map((ch) => {
    const qs = COMMERCE_QUESTIONS.filter((q) => q.chapter === ch.id);
    const done = qs.filter((q) => c3Progress.answeredCorrectIds.includes(q.id)).length;
    return {
      id: ch.id,
      title: ch.title.zh,
      vi: ch.title.vi,
      pageRange: ch.pageRange,
      total: qs.length,
      done,
    };
  });

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const examDate = new Date('2026-12-25');
  const daysLeft = Math.max(
    0,
    Math.ceil((examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#4F46E5] text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
              <span>商务交际 · Văn hóa Thương mại · 100% Trắc nghiệm (50 câu / 70 phút)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-zh tracking-tight">
              商务交际 · 期末50题冲刺复习
            </h1>
            <p className="text-sm text-white/85 leading-relaxed">
              Bao phủ trọn bộ giáo trình <strong>商务交际.pdf (34 trang · Chương 1–3)</strong> + dựng lại nguyên bản <strong>50 câu Đề thi Giữa kỳ (Mã 102)</strong> và <strong>5 đề Cuối kỳ mô phỏng</strong> tập trung mạnh vào Chương 3 (phần chưa thi giữa kỳ).
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/12 border border-white/20 px-4 py-3 text-center">
              <div className="text-2xl font-black text-[#FDE047]">{daysLeft}</div>
              <div className="text-[11px] text-white/85">Ngày tới 25/12</div>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/20 px-4 py-3 text-center">
              <div className="text-2xl font-black">{pct}%</div>
              <div className="text-[11px] text-white/85">
                {correctMc}/{totalMc} câu
              </div>
            </div>
            <div className="rounded-2xl bg-white/12 border border-white/20 px-4 py-3 text-center">
              <div className="text-2xl font-black text-[#A7F3D0]">
                {bestScore !== null ? bestScore.toFixed(1) : '--'}
              </div>
              <div className="text-[11px] text-white/85">
                {examsDone}/{COMMERCE_MOCK_EXAMS.length} đề (Max 10)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 cols: Chapter Mastery + Quick Actions */}
        <div className="lg:col-span-2 rounded-3xl bg-white border border-[#EAE6DF] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-[#1E293B]">
                Phạm vi 3 Chương (商务交际.pdf · 34 trang)
              </h2>
              <p className="text-xs text-[#64748B]">
                Lưu ý: Đề giữa kỳ mới chỉ kiểm tra Ch1 & Ch2 — Chương 3 là trọng tâm mới cực kỳ quan trọng của Cuối kỳ
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FAF5FF] text-[#7C3AED] border border-[#E9D5FF]">
              25/12 · 13h00 · C.203
            </span>
          </div>

          <div className="space-y-3">
            {chStats.map((ch) => {
              const cpct = ch.total > 0 ? Math.round((ch.done / ch.total) * 100) : 0;
              return (
                <div
                  key={ch.id}
                  className={`p-3.5 rounded-2xl border ${
                    ch.id === 3
                      ? 'bg-[#FAF5FF]/70 border-[#DDD6FE]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-[#7C3AED] text-white">
                        {ch.pageRange}
                      </span>
                      <span className="font-zh font-bold text-sm text-[#1E293B]">{ch.title}</span>
                      <span className="text-xs text-[#64748B]">· {ch.vi}</span>
                      {ch.id === 3 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FEF3C7] text-[#B45309]">
                          Mới · Trọng tâm Cuối kỳ
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-[#6D28D9]">
                      {ch.done}/{ch.total} câu ({cpct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white border border-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] transition-all duration-300"
                      style={{ width: `${cpct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('theory')}
              className="group min-h-[68px] p-4 rounded-2xl bg-[#FAF5FF] hover:bg-[#F3E8FF] border-2 border-[#DDD6FE] text-left cursor-pointer transition-all shadow-2xs hover:shadow-sm flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-zh font-extrabold text-base text-[#6D28D9]">纲要与陷阱</div>
                <div className="text-[11px] font-semibold text-[#5B21B6] truncate">
                  3 chương · Bẫy · 案例 · Con số
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="group min-h-[68px] p-4 rounded-2xl bg-[#EEF2FF] hover:bg-[#E0E7FF] border-2 border-[#C7D2FE] text-left cursor-pointer transition-all shadow-2xs hover:shadow-sm flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-zh font-extrabold text-base text-[#4338CA]">专项刷题</div>
                <div className="text-[11px] font-semibold text-[#3730A3] truncate">
                  {totalMc} câu ABCD · 3 dạng đề
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="group min-h-[68px] p-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:from-[#6D28D9] hover:to-[#4338CA] text-white text-left cursor-pointer transition-all shadow-sm hover:shadow-md flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-zh font-extrabold text-base">真题 + 5模拟</div>
                  <div className="text-[11px] text-white/85 truncate">50 câu · 70 phút · 10đ</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Col: Mistake Notebook & Exam Blueprint */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#E11D48] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                Sổ tay lỗi sai
              </div>
              <div className="text-2xl font-black text-[#1E293B] mt-1">
                {c3Progress.mistakeIds.length}{' '}
                <span className="text-sm font-medium text-[#64748B]">câu cần xem lại</span>
              </div>
            </div>

            <button
              type="button"
              disabled={c3Progress.mistakeIds.length === 0}
              onClick={onOpenMistakes}
              className={`min-h-[44px] w-full rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                c3Progress.mistakeIds.length > 0
                  ? 'bg-[#FFE4E6] text-[#BE123C] hover:bg-[#FECDD3] cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {c3Progress.mistakeIds.length > 0 ? (
                <>
                  <span>Ôn lại {c3Progress.mistakeIds.length} câu sai ngay</span>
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
              <Calendar className="w-3.5 h-3.5 text-[#7C3AED]" />
              Cấu trúc chuẩn Đề 50 câu (70 phút · 10đ)
            </div>
            <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <div className="font-bold text-[#1E293B]">I. 基础知识 (Câu 1–20 · 4.0đ)</div>
              <div className="text-[#64748B]">Khái niệm, nguyên tắc, con số, khoảng cách, thứ tự lễ nghi.</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] space-y-1">
              <div className="font-bold text-[#6D28D9]">II. 理解与分析 (Câu 21–40 · 4.0đ)</div>
              <div className="text-[#475569]">Phân tích nguyên nhân, phân biệt phong cách & tình huống (案例) trong sách.</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] space-y-1">
              <div className="font-bold text-[#4338CA] flex items-center gap-1">
                <Target className="w-3.5 h-3.5" />
                III. 情境应用 (Câu 41–50 · 2.0đ)
              </div>
              <div className="text-[#475569]">Xử lý tình huống thực tế doanh nghiệp, tiếp khách đa văn hóa, trang phục & bắt tay/danh thiếp.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
