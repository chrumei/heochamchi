import React, { useMemo, useState } from 'react';
import {
  GitCompare,
  Search,
  Eye,
  EyeOff,
  BookOpen,
  AlertTriangle,
  Sparkles,
  X,
} from 'lucide-react';
import { ChapterId, ConfusionComparisonItem } from '../types/study';
import { TheoryLanguageMode, TheoryText } from './StructuredTheoryRenderer';
import { CopyButton } from './CopyButton';
import { formatConfusionComparisonCopy } from '../utils/copyFormatters';

export function collectConfusionRecallIds(items: ConfusionComparisonItem[]): string[] {
  const ids: string[] = [];
  items.forEach((item) => {
    ids.push(`${item.id}-dist`);
    ids.push(`${item.id}-trap`);
  });
  return ids;
}

interface ConfusionComparisonViewProps {
  chapter: ChapterId;
  items: ConfusionComparisonItem[];
  mode: TheoryLanguageMode;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  recallMode: boolean;
  revealedIds: Record<string, boolean>;
  onToggleReveal: (id: string) => void;
  onJumpToCh4?: () => void;
}

const CHAPTER_SECTION_FILTERS: Partial<Record<ChapterId, { id: string; label: string }[]>> = {
  1: [
    { id: 'all', label: 'Tất cả 1.1–1.2' },
    { id: '1.1.1', label: '1.1.1 Phổ thông thoại' },
    { id: '1.1.2', label: '1.1.2 7 Phương ngôn' },
    { id: '1.1.3', label: '1.1.3 Đặc điểm 3 mặt' },
    { id: '1.2', label: '1.2 Môn học & Văn hóa' },
  ],
  2: [
    { id: 'all', label: 'Tất cả 2.1–2.4' },
    { id: '2.1', label: '2.1 Khái quát & IPA' },
    { id: '2.2', label: '2.2 Thanh·Vận·Điệu·Pinyin' },
    { id: '2.3', label: '2.3 Biến âm' },
    { id: '2.4', label: '2.4 Ngữ điệu' },
  ],
  3: [
    { id: 'all', label: 'Tất cả 3.1–3.6' },
    { id: '3.1', label: '3.1 Khái quát' },
    { id: '3.2', label: '3.2 Thể chữ' },
    { id: '3.3', label: '3.3 Lục thư' },
    { id: '3.4', label: '3.4 Cấu trúc & Bút thuận' },
    { id: '3.5', label: '3.5 Chỉnh lý' },
    { id: '3.6', label: '3.6 Chuẩn hóa' },
  ],
  4: [
    { id: 'all', label: 'Tất cả 4.1–4.6' },
    { id: '4.1', label: '4.1 Khái quát' },
    { id: '4.2', label: '4.2 Cấu tạo' },
    { id: '4.3', label: '4.3 Nghĩa từ' },
    { id: '4.4', label: '4.4 Thành phần' },
    { id: '4.5', label: '4.5 Thục ngữ' },
    { id: '4.6', label: '4.6 Biến đổi' },
  ],
};

export const ConfusionComparisonView: React.FC<ConfusionComparisonViewProps> = ({
  chapter,
  items,
  mode,
  accentColor,
  badgeBg,
  badgeText,
  recallMode,
  revealedIds,
  onToggleReveal,
  onJumpToCh4,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'theory' | 'exercise'>('all');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const sectionFilters = CHAPTER_SECTION_FILTERS[chapter] || [];
  const activeSectionFilter = sectionFilters.some((sf) => sf.id === sectionFilter)
    ? sectionFilter
    : 'all';

  const chapterItems = useMemo(
    () => items.filter((it) => it.chapter === chapter),
    [items, chapter]
  );

  const theoryCount = useMemo(
    () => chapterItems.filter((it) => it.category === 'theory').length,
    [chapterItems]
  );
  const exerciseCount = useMemo(
    () => chapterItems.filter((it) => it.category === 'exercise').length,
    [chapterItems]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapterItems.filter((it) => {
      if (categoryFilter !== 'all' && it.category !== categoryFilter) return false;
      if (activeSectionFilter !== 'all' && !it.sectionCode.includes(activeSectionFilter)) return false;
      if (!q) return true;
      const haystack = [
        it.sectionCode,
        it.pageTag,
        it.pairTitle.zh,
        it.pairTitle.vi,
        it.pairTitle.hybrid || '',
        it.whyConfused.zh,
        it.whyConfused.vi,
        it.keyDistinction.zh,
        it.keyDistinction.vi,
        it.examTrapExample.zh,
        it.examTrapExample.vi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [chapterItems, categoryFilter, activeSectionFilter, query]);

  if (chapterItems.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 text-center space-y-3 shadow-2xs">
        <div className="w-12 h-12 rounded-2xl bg-[#F0FDF4] text-[#15803D] flex items-center justify-center mx-auto">
          <GitCompare className="w-6 h-6" />
        </div>
        <h3 className="text-base sm:text-lg font-extrabold text-[#1E293B]">
          Bảng so sánh nhanh hay nhầm lẫn — Chương {chapter} đang chờ triển khai
        </h3>
        <p className="text-xs sm:text-sm text-[#64748B] max-w-lg mx-auto">
          Hiện đã hoàn thiện Mục lục chuẩn sách & Bảng so sánh nhanh cho{' '}
          <strong>Chương 2 (Ngữ âm)</strong> và <strong>Chương 4 (Từ vựng)</strong>. Chương 1 & 3 sẽ được đồng bộ ở đợt tiếp theo.
        </p>
        {onJumpToCh4 && (
          <button
            type="button"
            onClick={onJumpToCh4}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            Xem ngay Bảng so sánh Chương 4 (hoặc chọn 第2章 ở trên)
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header & Filter Panel */}
      <div className="bg-white rounded-3xl border border-[#E2E8F0] p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              <GitCompare className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E293B]">
                易混对比 · Bảng so sánh nhanh hay nhầm lẫn (Chương {chapter})
              </h3>
              <p className="text-xs text-[#64748B]">
                Tổng hợp {chapterItems.length} cặp dễ mất điểm gồm Lý thuyết định nghĩa & Bẫy bài tập/đáp án sách
              </p>
            </div>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm từ khóa: 离合词, 叠音, 好..."
              className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#15803D]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa tìm kiếm"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
              categoryFilter === 'all'
                ? 'bg-[#1E293B] text-white border-[#1E293B]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            Tất cả ({chapterItems.length})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('theory')}
            className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-colors flex items-center gap-1.5 ${
              categoryFilter === 'theory'
                ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#60A5FA]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Nhầm Lý thuyết ({theoryCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('exercise')}
            className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer transition-colors flex items-center gap-1.5 ${
              categoryFilter === 'exercise'
                ? 'bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Bẫy Bài tập & Đề thi ({exerciseCount})</span>
          </button>
        </div>

        {/* Section Filter Pills */}
        {sectionFilters.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#F1F5F9]">
            {sectionFilters.map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => setSectionFilter(sf.id)}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-colors ${
                  activeSectionFilter === sf.id
                    ? 'shadow-2xs'
                    : 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#F8FAFC]'
                }`}
                style={
                  activeSectionFilter === sf.id
                    ? { backgroundColor: badgeBg, color: badgeText, borderColor: accentColor }
                    : undefined
                }
              >
                {sf.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty Search Result */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 text-center text-sm text-[#64748B]">
          Không tìm thấy cặp so sánh nào khớp với bộ lọc hiện tại.
        </div>
      ) : (
        <>
          {/* Desktop & Tablet Table View (md and up) */}
          <div className="hidden md:block bg-white rounded-3xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="grid grid-cols-12 bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-extrabold text-[#334155]">
              <div className="col-span-3 p-3.5 border-r border-[#E2E8F0]">Cặp hay nhầm · Mục sách</div>
              <div className="col-span-2 p-3.5 border-r border-[#E2E8F0]">Lý do dễ nhầm</div>
              <div className="col-span-4 p-3.5 border-r border-[#E2E8F0]">Chốt phân biệt nhanh</div>
              <div className="col-span-3 p-3.5">Ví dụ bẫy bài tập / đề thi</div>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {filteredItems.map((item) => {
                const distId = `${item.id}-dist`;
                const trapId = `${item.id}-trap`;
                const showDist = !recallMode || Boolean(revealedIds[distId]);
                const showTrap = !recallMode || Boolean(revealedIds[trapId]);
                const isExercise = item.category === 'exercise';

                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 hover:bg-[#FAFBF9] transition-colors"
                  >
                    {/* Col 1: Pair & Tags */}
                    <div className="col-span-3 p-3.5 border-r border-[#E2E8F0] space-y-2">
                      <div className="flex flex-wrap items-center gap-1">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            isExercise
                              ? 'bg-[#FEF3C7] text-[#B45309]'
                              : 'bg-[#DBEAFE] text-[#1D4ED8]'
                          }`}
                        >
                          {isExercise ? 'Bẫy Bài tập' : 'Lý thuyết'}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                          style={{ backgroundColor: badgeBg, color: badgeText }}
                        >
                          {item.sectionCode}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#F1F5F9] text-[#475569]">
                          {item.pageTag}
                        </span>
                      </div>
                      <TheoryText
                        text={item.pairTitle}
                        mode={mode}
                        zhClassName="text-sm font-extrabold text-[#1E293B] leading-snug"
                        highlightKeyTerms={false}
                      />
                      <div className="pt-1">
                        <CopyButton
                          compact
                          getText={() => formatConfusionComparisonCopy(item, mode)}
                          title="Copy cặp so sánh này"
                        />
                      </div>
                    </div>

                    {/* Col 2: Why confused */}
                    <div className="col-span-2 p-3.5 border-r border-[#E2E8F0] bg-[#FCFCFD]">
                      <TheoryText
                        text={item.whyConfused}
                        mode={mode}
                        zhClassName="text-xs text-[#475569] leading-relaxed"
                        highlightKeyTerms={false}
                      />
                    </div>

                    {/* Col 3: Key distinction (maskable in Recall mode) */}
                    <div
                      onClick={recallMode ? () => onToggleReveal(distId) : undefined}
                      className={`col-span-4 p-3.5 border-r border-[#E2E8F0] ${
                        recallMode ? 'cursor-pointer' : ''
                      }`}
                    >
                      {showDist ? (
                        <div className="space-y-1">
                          <TheoryText
                            text={item.keyDistinction}
                            mode={mode}
                            zhClassName="text-xs sm:text-[13px] font-medium text-[#1E293B] leading-relaxed"
                          />
                          {recallMode && (
                            <div className="flex justify-end">
                              <EyeOff className="w-3.5 h-3.5 text-[#94A3B8]" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleReveal(distId);
                          }}
                          className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] text-xs font-semibold text-[#64748B] hover:text-[#2B4C7E] flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Nhẩm tiêu chí phân biệt</span>
                        </button>
                      )}
                    </div>

                    {/* Col 4: Exam trap example (maskable in Recall mode) */}
                    <div
                      onClick={recallMode ? () => onToggleReveal(trapId) : undefined}
                      className={`col-span-3 p-3.5 bg-[#FFFDF7] ${
                        recallMode ? 'cursor-pointer' : ''
                      }`}
                    >
                      {showTrap ? (
                        <div className="space-y-1">
                          <TheoryText
                            text={item.examTrapExample}
                            mode={mode}
                            zhClassName="text-xs sm:text-[13px] text-[#78350F] leading-relaxed"
                            highlightKeyTerms={false}
                          />
                          {recallMode && (
                            <div className="flex justify-end">
                              <EyeOff className="w-3.5 h-3.5 text-[#D97706]" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleReveal(trapId);
                          }}
                          className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-dashed border-[#FCD34D] bg-white hover:bg-[#FFFBEB] text-xs font-semibold text-[#B45309] flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Xem ví dụ bẫy</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Stacked Cards View (< md, zero horizontal scroll) */}
          <div className="md:hidden space-y-3">
            {filteredItems.map((item) => {
              const distId = `${item.id}-dist`;
              const trapId = `${item.id}-trap`;
              const showDist = !recallMode || Boolean(revealedIds[distId]);
              const showTrap = !recallMode || Boolean(revealedIds[trapId]);
              const isExercise = item.category === 'exercise';

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-3.5 shadow-2xs space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                          isExercise
                            ? 'bg-[#FEF3C7] text-[#B45309]'
                            : 'bg-[#DBEAFE] text-[#1D4ED8]'
                        }`}
                      >
                        {isExercise ? 'Bẫy Bài tập' : 'Lý thuyết'}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-md text-[10px] font-bold"
                        style={{ backgroundColor: badgeBg, color: badgeText }}
                      >
                        {item.sectionCode}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#F1F5F9] text-[#475569]">
                        {item.pageTag}
                      </span>
                    </div>
                    <CopyButton
                      compact
                      getText={() => formatConfusionComparisonCopy(item, mode)}
                      title="Copy cặp so sánh này"
                    />
                  </div>

                  <TheoryText
                    text={item.pairTitle}
                    mode={mode}
                    zhClassName="text-sm font-extrabold text-[#1E293B]"
                    highlightKeyTerms={false}
                  />

                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2">
                    <div className="text-[10px] font-bold uppercase tracking-wide text-[#64748B] mb-0.5">
                      Vì sao hay nhầm
                    </div>
                    <TheoryText
                      text={item.whyConfused}
                      mode={mode}
                      zhClassName="text-xs text-[#475569]"
                      highlightKeyTerms={false}
                    />
                  </div>

                  {/* Distinction */}
                  <div
                    onClick={recallMode ? () => onToggleReveal(distId) : undefined}
                    className={`rounded-xl bg-[#F0FDF4]/60 border border-[#BBF7D0] px-3 py-2 ${
                      recallMode ? 'cursor-pointer' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-[#15803D] mb-0.5">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Chốt phân biệt
                      </span>
                      {recallMode &&
                        (showDist ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />)}
                    </div>
                    {showDist ? (
                      <TheoryText
                        text={item.keyDistinction}
                        mode={mode}
                        zhClassName="text-xs font-medium text-[#1E293B]"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleReveal(distId);
                        }}
                        className="w-full min-h-[38px] mt-1 rounded-lg border border-dashed border-[#86EFAC] bg-white text-xs font-semibold text-[#15803D] flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Nhấn để kiểm tra</span>
                      </button>
                    )}
                  </div>

                  {/* Exam Trap */}
                  <div
                    onClick={recallMode ? () => onToggleReveal(trapId) : undefined}
                    className={`rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3 py-2 ${
                      recallMode ? 'cursor-pointer' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-[#B45309] mb-0.5">
                      <span className="flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Ví dụ bẫy đề thi
                      </span>
                      {recallMode &&
                        (showTrap ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />)}
                    </div>
                    {showTrap ? (
                      <TheoryText
                        text={item.examTrapExample}
                        mode={mode}
                        zhClassName="text-xs text-[#78350F]"
                        highlightKeyTerms={false}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleReveal(trapId);
                        }}
                        className="w-full min-h-[38px] mt-1 rounded-lg border border-dashed border-[#FCD34D] bg-white text-xs font-semibold text-[#B45309] flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Nhấn xem ví dụ bẫy</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
