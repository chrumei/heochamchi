import React from 'react';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  ArrowRight,
  BookOpen,
  Plus,
  Layers,
  Clock,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ALL_QUESTIONS, MOCK_EXAMS } from '../data/questionBank';
import { WRITING2_MC_QUESTIONS, WRITING2_MOCK_EXAMS } from '../data/writing2/questionBank';
import { COMMERCE_QUESTIONS, COMMERCE_MOCK_EXAMS } from '../data/commerce/questionBank';
import { HSK6_VOCAB_LIST } from '../data/hsk6/vocabData';
import { HSK6_PART1_QUESTIONS } from '../data/hsk6/part1Questions';
import { HeoLogo } from './HeoLogo';

interface HubHomeViewProps {
  onEnterPhonetics: () => void;
  onEnterWriting2: () => void;
  onEnterCommerce: () => void;
  onEnterHsk6: () => void;
}

function daysUntil(targetDateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(`${targetDateStr}T00:00:00`);
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

export const HubHomeView: React.FC<HubHomeViewProps> = ({
  onEnterPhonetics,
  onEnterWriting2,
  onEnterCommerce,
  onEnterHsk6,
}) => {
  const { progress, w2Progress, c3Progress, hsk6Vocab, hsk6Progress } = useStudy();

  const totalMc = ALL_QUESTIONS.filter((q) => q.type !== 'essay').length;
  const correctMc = progress.answeredCorrectIds.length;
  const examsDone = Object.keys(progress.examHistory).length;

  const w2TotalMc = WRITING2_MC_QUESTIONS.length;
  const w2CorrectMc = w2Progress.answeredCorrectIds.length;
  const w2ExamsDone = Object.keys(w2Progress.examHistory).length;

  const c3TotalMc = COMMERCE_QUESTIONS.length;
  const c3CorrectMc = c3Progress.answeredCorrectIds.length;
  const c3ExamsDone = Object.keys(c3Progress.examHistory).length;

  const daysToReviewDeadline = daysUntil('2026-12-15');
  const daysToHsk6Exam = daysUntil('2026-12-21');
  const daysToPhoneticsExam = daysUntil('2026-12-28');

  return (
    <div className="space-y-7 pb-10">
      {/* Personal Hub Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#1E293B] via-[#334155] to-[#475569] text-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB830]" />
              <span className="font-zh">勤劳小猪自习室 · Góc tự học của Bé Mỹ</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
              <HeoLogo size={42} className="shrink-0 shadow-sm rounded-xl" />
              <span>Chào mừng đến với Heo Chăm Chỉ</span>
            </h1>
            <p className="text-sm text-white/80 max-w-2xl">
              Nơi lưu trữ và ôn luyện mọi kiến thức bạn muốn học — từ các học phần Đại học (Năm 4 · Học kỳ I) đến các kỹ năng tự do mở rộng sau này.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-center min-w-[115px]">
              <div className="text-2xl font-black text-[#FFB830]">{daysToReviewDeadline}</div>
              <div className="text-[11px] text-white/85">Ngày tới 15/12</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-center min-w-[115px]">
              <div className="text-2xl font-black text-[#38BDF8]">{daysToHsk6Exam}</div>
              <div className="text-[11px] text-white/85">Ngày tới thi (21/12)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Year 4 · Semester I */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFF1EE] text-[#FF6B4A] flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#1E293B]">
                Đại học Năm 4 · Học kỳ I (2026–2027)
              </h2>
              <p className="text-xs text-[#64748B]">
                Kế hoạch ôn thi cuối kỳ — Mục tiêu xong ôn tập trước 15/12
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold">
            <Clock className="w-3.5 h-3.5" />
            Còn {daysToReviewDeadline} ngày đến mốc 15/12
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Card 1: Nghe HSK 6 (Active - Amber, Earliest exam: Mon 21/12 13:00) */}
          <div
            onClick={onEnterHsk6}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterHsk6();
              }
            }}
            className="group rounded-3xl bg-white border-2 border-[#D97706]/35 p-5 shadow-xs hover:shadow-md hover:border-[#D97706] transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FEF3C7] text-[#B45309]">
                  Đã sẵn sàng · Đang ôn
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5 text-[#D97706]" />
                  T2, 21/12 · 13h00
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1E293B] font-zh">
                  HSK 六级听力 · Nghe HSK 6
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Thi chiều Thứ Hai (21/12 · 13h00) · 2 cuốn sách · 500 từ · Thực chiến P1
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F766E]">
                  {hsk6Vocab.masteredIds.length}/{HSK6_VOCAB_LIST.length} từ thuộc
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#D97706]">
                  {hsk6Progress.answeredCorrectIds.length}/{HSK6_PART1_QUESTIONS.length} câu P1
                </span>
              </div>
            </div>

            <div className="min-h-[42px] px-4 rounded-2xl bg-[#D97706] text-white font-bold text-sm flex items-center justify-between group-hover:bg-[#B45309] transition-colors">
              <span>Vào ôn môn này</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Card 2: Văn hóa thương mại (Active - Violet) */}
          <div
            onClick={onEnterCommerce}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterCommerce();
              }
            }}
            className="group rounded-3xl bg-white border-2 border-[#7C3AED]/30 p-5 shadow-xs hover:shadow-md hover:border-[#7C3AED] transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF5FF] text-[#7C3AED]">
                  Đã sẵn sàng · Đang ôn
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5 text-[#7C3AED]" />
                  25/12 · 13h00
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1E293B] font-zh">
                  商务交际 · Văn hóa thương mại
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  3 Chương (34 tr.) · Phòng C.203 (50 câu TN · 70p)
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#6D28D9]">
                  {c3CorrectMc}/{c3TotalMc} câu đúng
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#4F46E5]">
                  {c3ExamsDone}/{COMMERCE_MOCK_EXAMS.length} đề thi
                </span>
              </div>
            </div>

            <div className="min-h-[42px] px-4 rounded-2xl bg-[#7C3AED] text-white font-bold text-sm flex items-center justify-between group-hover:bg-[#6D28D9] transition-colors">
              <span>Vào ôn môn này</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Card 3: Viết thư tín thương mại 2 (Active - Teal & Ocean) */}
          <div
            onClick={onEnterWriting2}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterWriting2();
              }
            }}
            className="group rounded-3xl bg-white border-2 border-[#0D9488]/30 p-5 shadow-xs hover:shadow-md hover:border-[#0D9488] transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F0FDFA] text-[#0D9488]">
                  Đã sẵn sàng · Đang ôn
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                  25/12 · 15h30
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1E293B] font-zh">
                  商务汉语写作 2
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Viết thư tín thương mại 2 · Phòng C.203 (Thi máy 60p)
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F766E]">
                  {w2CorrectMc}/{w2TotalMc} câu đúng
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0284C7]">
                  {w2ExamsDone}/{WRITING2_MOCK_EXAMS.length} đề thi
                </span>
              </div>
            </div>

            <div className="min-h-[42px] px-4 rounded-2xl bg-[#0D9488] text-white font-bold text-sm flex items-center justify-between group-hover:bg-[#0F766E] transition-colors">
              <span>Vào ôn môn này</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* Card 4: Ngữ âm - Văn tự - Từ vựng (Active - Deep Book Navy) */}
          <div
            onClick={onEnterPhonetics}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onEnterPhonetics();
              }
            }}
            className="group rounded-3xl bg-white border-2 border-[#2B4C7E]/30 p-5 shadow-xs hover:shadow-md hover:border-[#2B4C7E] transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#2B4C7E]">
                  Đã sẵn sàng · Đang ôn
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <Calendar className="w-3.5 h-3.5 text-[#2B4C7E]" />
                  28/12 (Còn {daysToPhoneticsExam}d)
                </span>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#1E293B] font-zh">
                  现代汉语：语音、文字、词汇
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Ngữ âm - Văn tự - Từ vựng tiếng Trung Quốc · 07h00 · A.414
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#15803D]">
                  {correctMc}/{totalMc} câu đúng
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#2B4C7E]">
                  {examsDone}/{MOCK_EXAMS.length} đề thi
                </span>
              </div>
            </div>

            <div className="min-h-[42px] px-4 rounded-2xl bg-[#2B4C7E] text-white font-bold text-sm flex items-center justify-between group-hover:bg-[#1E3A63] transition-colors">
              <span>Vào ôn môn này</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Open Self-Study Spaces */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1E293B]">
              Các chủ đề Tự học & Mở rộng
            </h2>
            <p className="text-xs text-[#64748B]">
              Không gian linh hoạt để bạn thêm bất kỳ nội dung nào muốn học sau kỳ thi
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#1E293B]">Tiếng Trung nâng cao &amp; Đọc hiểu</h3>
              <p className="text-xs text-[#64748B] mt-1">
                Không gian mở rộng thêm đọc hiểu, viết tóm tắt HSK 6 và ghi chú ngữ pháp tự do.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/70 border-2 border-dashed border-[#CBD5E1] p-5 flex items-center justify-center gap-2 text-[#64748B]">
            <Plus className="w-5 h-5" />
            <span className="text-sm font-semibold">
              Thêm không gian học mới (Mở rộng sau)
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
