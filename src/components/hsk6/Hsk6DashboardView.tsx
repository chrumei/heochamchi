import React from 'react';
import {
  Headphones,
  BookOpen,
  Layers,
  Target,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { HSK6_BOOK_OVERVIEW, HSK6_SPRINT_SCHEDULE } from '../../data/hsk6/strategyData';
import { HSK6_VOCAB_LIST } from '../../data/hsk6/vocabData';
import { AppView } from '../HeaderBar';

interface Hsk6DashboardViewProps {
  onNavigate: (v: AppView) => void;
  onOpenMistakes: () => void;
  totalPart1Questions: number;
}

export const Hsk6DashboardView: React.FC<Hsk6DashboardViewProps> = ({
  onNavigate,
  onOpenMistakes,
  totalPart1Questions,
}) => {
  const { hsk6Progress, hsk6Vocab } = useStudy();

  const masteredCount = hsk6Vocab.masteredIds.length;
  const flaggedCount = hsk6Vocab.flaggedIds.length;
  const quizCorrectCount = hsk6Progress.answeredCorrectIds.length;
  const quizMistakeCount = hsk6Progress.mistakeIds.length;
  const doneScheduleCount = HSK6_SPRINT_SCHEDULE.filter((t) =>
    hsk6Progress.completedTheorySections.includes(`hsk6-plan-${t.id}`)
  ).length;

  return (
    <div className="space-y-6 pb-10">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#B45309] via-[#D97706] to-[#EA580C] text-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#FEF08A]" />
                <span className="font-zh">HSK 六级听力 · 3天冲刺专项</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold text-[#FEF08A]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Thi: Chiều Thứ 2, 21/12 · 13h00</span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Headphones className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <span>HSK 6 Nghe · Cấp tốc 3 Ngày</span>
            </h1>
            <p className="text-sm text-white/90 max-w-2xl">
              Tổng hợp toàn bộ <strong>2 cuốn sách</strong> (<em>Tinh Giảng Tinh Luyện</em> 8 đề + <em>Tân HSK 6 Công Lược</em> 5 đề &amp; luyện tăng cường), ưu tiên tối đa <strong>Phần 1 (đoạn ngắn)</strong> để học nhanh không cần nghe lại từ đầu.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-[#FEF08A]">
                {masteredCount}/{HSK6_VOCAB_LIST.length}
              </div>
              <div className="text-[11px] text-white/90">Từ đã thuộc</div>
            </div>
            <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-white">
                {quizCorrectCount}/{totalPart1Questions}
              </div>
              <div className="text-[11px] text-white/90">Câu P1 đã đúng</div>
            </div>
            <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-[#FED7AA]">
                {flaggedCount}
              </div>
              <div className="text-[11px] text-white/90">Từ cần ôn lại</div>
            </div>
            <div className="rounded-2xl bg-white/15 border border-white/20 px-3.5 py-2.5 text-center">
              <div className="text-xl sm:text-2xl font-black text-[#FEF08A]">
                {doneScheduleCount}/{HSK6_SPRINT_SCHEDULE.length}
              </div>
              <div className="text-[11px] text-white/90">Chặng 3 ngày</div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Action Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('theory')}
          className="text-left group rounded-3xl bg-white border-2 border-[#D97706]/30 hover:border-[#D97706] p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-base font-extrabold text-[#1E293B]">
              1. So sánh 2 sách &amp; Tín hiệu
            </h2>
            <p className="text-xs text-[#64748B]">
              Điểm giống/khác, 16 chủ đề trùng lặp giữa 2 cuốn, 6 nhóm từ khóa bắt đáp án &amp; bản đồ {HSK6_BOOK_OVERVIEW.totalTopicUnits} chủ đề nghe.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] group-hover:translate-x-0.5 transition-transform">
            <span>Mở chiến thuật &amp; đối chiếu</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('practice')}
          className="text-left group rounded-3xl bg-white border-2 border-[#0D9488]/30 hover:border-[#0D9488] p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-base font-extrabold text-[#1E293B]">
              2. {HSK6_VOCAB_LIST.length} Từ vựng &amp; Flashcard
            </h2>
            <p className="text-xs text-[#64748B]">
              120 từ Giao thoa 2 cuốn, 260 từ Phần 1 theo 7 chủ đề, 45 từ mới Dạng 4 &amp; 75 thành ngữ. Có lật thẻ, nghe phát âm &amp; dò nghĩa nhanh.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] group-hover:translate-x-0.5 transition-transform">
            <span>Học từ vựng ngay</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exam')}
          className="text-left group rounded-3xl bg-white border-2 border-[#E11D48]/30 hover:border-[#E11D48] p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              {quizMistakeCount > 0 && (
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenMistakes();
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#FFE4E6] text-[#BE123C] text-[11px] font-bold inline-flex items-center gap-1 hover:bg-[#FECDD3]"
                >
                  <AlertTriangle className="w-3 h-3" />
                  {quizMistakeCount} câu sai
                </span>
              )}
            </div>
            <h2 className="text-base font-extrabold text-[#1E293B]">
              3. Thực chiến Phần 1 ({totalPart1Questions} câu)
            </h2>
            <p className="text-xs text-[#64748B]">
              Luyện đoán dạng bài trong 3 giây qua 4 đáp án A/B/C/D, bấm nghe giọng đọc chuẩn Trung Quốc &amp; mở transcript bắt từ khóa bẫy.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E11D48] group-hover:translate-x-0.5 transition-transform">
            <span>Luyện ngay Phần 1</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </button>
      </section>
    </div>
  );
};
