import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Scale,
  Briefcase,
  Hash,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Sparkles,
  Languages,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import {
  COMMERCE_CHAPTERS,
  COMMERCE_CASE_STUDIES,
  COMMERCE_COMPARISONS,
  COMMERCE_NUMBER_FACTS,
} from '../../data/commerce/theoryData';
import { CommerceChapterId } from '../../types/commerce';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import {
  StructuredTheoryRenderer,
  TheoryLanguageMode,
  collectStructuredRecallIds,
} from '../StructuredTheoryRenderer';
import { pickBilingualCopy } from '../../utils/copyFormatters';

type TheorySubTab = 'outline' | 'compare' | 'cases' | 'numbers';

export const CommerceTheoryView: React.FC = () => {
  const { c3Progress, toggleC3TheorySection, whiteboardOpen } = useStudy();

  const [subTab, setSubTab] = useState<TheorySubTab>('outline');
  const [activeCh, setActiveCh] = useState<CommerceChapterId>(3);
  const [langMode, setLangMode] = useState<TheoryLanguageMode>('hybrid');
  const [recallMode, setRecallMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const [caseFilterCh, setCaseFilterCh] = useState<'all' | CommerceChapterId>('all');
  const [cmpFilterCh, setCmpFilterCh] = useState<'all' | CommerceChapterId>('all');
  const [cmpRecall, setCmpRecall] = useState<boolean>(false);
  const [cmpRevealed, setCmpRevealed] = useState<string[]>([]);

  const chapterMeta = useMemo(
    () => COMMERCE_CHAPTERS.find((c) => c.id === activeCh) || COMMERCE_CHAPTERS[0],
    [activeCh]
  );

  const sectionDone = c3Progress.completedTheorySections.includes(`c3-ch-${activeCh}`);

  const allRecallIds = useMemo(
    () => collectStructuredRecallIds(`c3-ch-${activeCh}`, chapterMeta.structured),
    [activeCh, chapterMeta]
  );

  const revealedMap = useMemo(
    () => Object.fromEntries(revealedIds.map((id) => [id, true])),
    [revealedIds]
  );

  const handleToggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredCases = useMemo(
    () =>
      caseFilterCh === 'all'
        ? COMMERCE_CASE_STUDIES
        : COMMERCE_CASE_STUDIES.filter((c) => c.chapter === caseFilterCh),
    [caseFilterCh]
  );

  const filteredCmps = useMemo(
    () =>
      cmpFilterCh === 'all'
        ? COMMERCE_COMPARISONS
        : COMMERCE_COMPARISONS.filter((c) => c.chapter === cmpFilterCh),
    [cmpFilterCh]
  );

  const tabs: { id: TheorySubTab; zh: string; vi: string; icon: React.ReactNode }[] = [
    { id: 'outline', zh: '教材纲要', vi: 'Mục lục 3 Chương', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'compare', zh: '易混对比', vi: 'Bẫy hay nhầm', icon: <Scale className="w-4 h-4" /> },
    { id: 'cases', zh: '案例精讲', vi: 'Tóm tắt 案例', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'numbers', zh: '高频数字', vi: 'Con số vàng', icon: <Hash className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-5 pb-10">
      {/* Sub-navigation tabs */}
      <div className="bg-white rounded-3xl border border-[#EAE6DF] p-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
        {tabs.map((t) => {
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`min-h-[48px] px-3 py-2 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                active
                  ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#FAF5FF]'
              }`}
            >
              <span className={active ? 'text-white' : 'text-[#7C3AED]'}>{t.icon}</span>
              <div>
                <div className="font-zh font-bold text-xs sm:text-sm">{t.zh}</div>
                <div className={`text-[11px] ${active ? 'text-white/85' : 'text-[#64748B]'}`}>
                  {t.vi}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: STRUCTURED OUTLINE ==================== */}
      {subTab === 'outline' && (
        <div className="space-y-4">
          {/* Chapter Selector + Mode Controls */}
          <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {COMMERCE_CHAPTERS.map((ch) => {
                const active = activeCh === ch.id;
                const done = c3Progress.completedTheorySections.includes(`c3-ch-${ch.id}`);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveCh(ch.id);
                      setRevealedIds([]);
                    }}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FAF5FF] border-[#7C3AED] shadow-2xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#7C3AED] text-white">
                        {ch.pageRange}
                      </span>
                      <div className="flex items-center gap-1">
                        {ch.id === 3 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF3C7] text-[#B45309]">
                            Chưa thi GK
                          </span>
                        )}
                        {done && <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />}
                      </div>
                    </div>
                    <div className="font-zh font-extrabold text-sm text-[#1E293B] mt-1.5">
                      {ch.title.zh}
                    </div>
                    <div className="text-xs text-[#64748B]">{ch.title.vi}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F1F5F9]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLangMode((m) => (m === 'hybrid' ? 'zh' : 'hybrid'))}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                    langMode === 'hybrid'
                      ? 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]'
                      : 'bg-white text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>{langMode === 'hybrid' ? 'Đọc hiểu: Việt + Từ khóa Hán' : 'Đọc hiểu: Thuần Hán 100%'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRecallMode((v) => !v);
                    setRevealedIds([]);
                  }}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                    recallMode
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-[#FAF5FF] text-[#6D28D9] border-[#DDD6FE]'
                  }`}
                >
                  {recallMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{recallMode ? 'Đang bật Tự nhẩm (自测)' : 'Bật chế độ Tự nhẩm'}</span>
                </button>

                {recallMode && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds((prev) =>
                        prev.length === allRecallIds.length ? [] : allRecallIds
                      )
                    }
                    className="min-h-[38px] px-3 rounded-xl text-xs font-semibold bg-white border border-[#E2E8F0] text-[#475569] hover:bg-slate-50 cursor-pointer"
                  >
                    {revealedIds.length === allRecallIds.length ? 'Ẩn tất cả' : 'Mở tất cả'}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleC3TheorySection(`c3-ch-${activeCh}`)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                  sectionDone
                    ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-50'
                }`}
              >
                {sectionDone ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
                <span>{sectionDone ? 'Đã thuộc chương này' : 'Đánh dấu đã thuộc'}</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 sm:p-6 space-y-4">
            <div className="text-xs font-semibold px-3 py-2 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] text-[#5B21B6]">
              {chapterMeta.examWeightNote}
            </div>
            <StructuredTheoryRenderer
              sectionId={`c3-ch-${activeCh}`}
              structured={chapterMeta.structured}
              mode={langMode}
              accentColor="#7C3AED"
              badgeBg="#FAF5FF"
              badgeText="#6D28D9"
              whiteboardOpen={whiteboardOpen}
              recallMode={recallMode}
              revealedIds={revealedMap}
              onToggleReveal={handleToggleReveal}
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 2: CONFUSION COMPARISONS ==================== */}
      {subTab === 'compare' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 1, 2, 3] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setCmpFilterCh(f)}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                    cmpFilterCh === f
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {f === 'all' ? 'Tất cả (9 bảng)' : `Chương ${f}`}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setCmpRecall((v) => !v);
                setCmpRevealed([]);
              }}
              className={`min-h-[36px] px-3 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                cmpRecall
                  ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                  : 'bg-[#FAF5FF] text-[#6D28D9] border-[#DDD6FE]'
              }`}
            >
              {cmpRecall ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{cmpRecall ? 'Đang che đáp án phân biệt' : 'Tự nhẩm Bẫy hay nhầm'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredCmps.map((item) => {
              const revealed = !cmpRecall || cmpRevealed.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF5FF] text-[#7C3AED] border border-[#E9D5FF]">
                      Chương {item.chapter} · {item.pageTag}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#64748B]">
                        {item.topicType === 'number'
                          ? 'Bẫy con số'
                          : item.topicType === 'culture'
                            ? 'Đa văn hóa'
                            : 'Phân biệt khái niệm'}
                      </span>
                      <CopyButton
                        compact
                        getText={() =>
                          [
                            `[Chương ${item.chapter} · ${item.pageTag}] ${pickBilingualCopy(item.pairTitle)}`,
                            `• Vì sao dễ nhầm: ${pickBilingualCopy(item.whyConfused)}`,
                            `• Điểm chốt phân biệt: ${pickBilingualCopy(item.keyDistinction)}`,
                            `• Bẫy thi: ${pickBilingualCopy(item.examTrap)}`,
                          ].join('\n')
                        }
                        title="Copy thẻ phân biệt này"
                      />
                    </div>
                  </div>

                  <ChineseText
                    text={item.pairTitle}
                    zhClassName="font-zh font-extrabold text-base text-[#1E293B]"
                  />

                  <div className="text-xs text-[#64748B] bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E2E8F0]">
                    <strong>Vì sao dễ nhầm: </strong>
                    <ChineseText text={item.whyConfused} compact hideControls />
                  </div>

                  {revealed ? (
                    <>
                      <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-xs space-y-1">
                        <div className="font-bold text-[#15803D]">Điểm chốt phân biệt:</div>
                        <ChineseText
                          text={item.keyDistinction}
                          zhClassName="text-xs sm:text-sm font-semibold text-[#1E293B]"
                          compact
                        />
                      </div>
                      <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                        <ChineseText
                          text={item.examTrap}
                          zhClassName="text-xs font-semibold text-[#92400E]"
                          compact
                        />
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCmpRevealed((p) => [...p, item.id])}
                      className="w-full min-h-[44px] rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#FAF5FF] text-xs font-bold text-[#6D28D9] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Nhấn để tự kiểm tra điểm phân biệt</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: CASE STUDIES ==================== */}
      {subTab === 'cases' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-[#EAE6DF] p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[#64748B]">
              Đề thi phần II & III thường hỏi trực tiếp các tình huống (案例) trong sách giáo trình:
            </div>
            <div className="flex gap-1.5">
              {(['all', 1, 2] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setCaseFilterCh(f)}
                  className={`min-h-[34px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                    caseFilterCh === f
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {f === 'all' ? 'Tất cả' : `Chương ${f}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCases.map((cs) => (
              <div
                key={cs.id}
                className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EEF2FF] text-[#4F46E5]">
                    Chương {cs.chapter} · {cs.pageTag}
                  </span>
                  <CopyButton
                    compact
                    getText={() =>
                      [
                        `[Chương ${cs.chapter} · ${cs.pageTag}] ${pickBilingualCopy(cs.title)}`,
                        `Tình huống: ${pickBilingualCopy(cs.scenario)}`,
                        `Nguyên tắc: ${pickBilingualCopy(cs.principle)}`,
                      ].join('\n')
                    }
                    title="Copy tình huống 案例 này"
                  />
                </div>
                <ChineseText
                  text={cs.title}
                  zhClassName="font-zh font-extrabold text-base text-[#1E293B]"
                />
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <ChineseText
                    text={cs.scenario}
                    zhClassName="text-xs sm:text-sm text-[#334155]"
                    compact
                  />
                </div>
                <div className="p-3 rounded-xl bg-[#FAF5FF] border border-[#E9D5FF] flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <ChineseText
                    text={cs.principle}
                    zhClassName="text-xs sm:text-sm font-bold text-[#5B21B6]"
                    compact
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: GOLDEN NUMBERS ==================== */}
      {subTab === 'numbers' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMMERCE_NUMBER_FACTS.map((nf) => (
            <div
              key={nf.id}
              className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[#FAF5FF] text-[#7C3AED] border border-[#E9D5FF]">
                    Ch.{nf.chapter} · {nf.pageTag}
                  </span>
                  <CopyButton
                    compact
                    getText={() =>
                      `${nf.metric} — ${pickBilingualCopy(nf.label)}\n${pickBilingualCopy(nf.detail)}`
                    }
                    title="Copy mốc số này"
                  />
                </div>
                <div className="text-2xl font-black text-[#6D28D9] font-zh tracking-tight">
                  {nf.metric}
                </div>
                <ChineseText
                  text={nf.label}
                  zhClassName="font-zh font-bold text-sm text-[#1E293B]"
                  compact
                  hideControls
                />
              </div>
              <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <ChineseText
                  text={nf.detail}
                  zhClassName="text-xs text-[#334155]"
                  compact
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
