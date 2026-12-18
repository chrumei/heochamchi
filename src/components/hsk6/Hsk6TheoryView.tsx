import React, { useMemo, useState } from 'react';
import {
  GitCompareArrows,
  ShieldAlert,
  Radio,
  Map,
  Volume2,
  Search,
  Sparkles,
  Check,
  Repeat,
} from 'lucide-react';
import {
  HSK6_BOOK_OVERVIEW,
  HSK6_BOOK_SIMILARITIES,
  HSK6_BOOK_DIFFERENCES,
  HSK6_OVERLAPPING_TOPICS,
  HSK6_PART1_SUBTYPES,
  HSK6_PART1_TRAPS,
  HSK6_SIGNAL_GROUPS,
} from '../../data/hsk6/strategyData';
import { HSK6_TOPIC_MAP } from '../../data/hsk6/topicMapData';
import { ChineseText } from '../ChineseText';
import { speakChinese } from '../../utils/speech';

type Hsk6TheoryTab = 'compare' | 'part1Rules' | 'signals' | 'topicMap';

export const Hsk6TheoryView: React.FC = () => {
  const [subTab, setSubTab] = useState<Hsk6TheoryTab>('compare');
  const [selectedTheme, setSelectedTheme] = useState<string>('all');
  const [topicSearch, setTopicSearch] = useState<string>('');
  const [bookFilter, setBookFilter] = useState<'all' | 'B1' | 'B2'>('all');

  const themes = useMemo(() => {
    const set = new Set<string>();
    for (const t of HSK6_TOPIC_MAP) {
      if (t.theme) set.add(t.theme);
    }
    return Array.from(set);
  }, []);

  const filteredTopics = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    return HSK6_TOPIC_MAP.filter((item) => {
      if (selectedTheme !== 'all' && item.theme !== selectedTheme) return false;
      if (bookFilter !== 'all') {
        const hasBook = item.sources.some((s) => s.startsWith(`[${bookFilter}-`));
        if (!hasBook) return false;
      }
      if (q) {
        const haystack = `${item.title} ${item.subGroup} ${item.sources.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedTheme, topicSearch, bookFilter]);

  const tabs: { id: Hsk6TheoryTab; zh: string; vi: string; icon: React.ReactNode }[] = [
    { id: 'compare', zh: '两书对比', vi: 'Giống & Khác (2 cuốn)', icon: <GitCompareArrows className="w-4 h-4" /> },
    { id: 'part1Rules', zh: '一题攻略', vi: '5 Dạng & 4 Bẫy Phần 1', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'signals', zh: '信号关键词', vi: '6 Nhóm Tín hiệu', icon: <Radio className="w-4 h-4" /> },
    { id: 'topicMap', zh: '419 话题', vi: 'Bản đồ 7 Chủ đề', icon: <Map className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-5 pb-10">
      {/* Sub-tabs */}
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
                  ? 'bg-[#D97706] text-white border-[#D97706] shadow-xs'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-amber-50'
              }`}
            >
              <span className={active ? 'text-white' : 'text-[#D97706]'}>{t.icon}</span>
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

      {/* TAB 1: COMPARE 2 BOOKS */}
      {subTab === 'compare' && (
        <div className="space-y-6">
          {/* Two Books Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-2">
              <div className="inline-flex px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold">
                Cuốn 1 (B1) · {HSK6_BOOK_OVERVIEW.b1.scope}
              </div>
              <h3 className="font-bold text-base text-[#1E293B]">{HSK6_BOOK_OVERVIEW.b1.titleVi}</h3>
              <div className="text-xs text-[#64748B] font-zh">{HSK6_BOOK_OVERVIEW.b1.titleZh}</div>
              <p className="text-sm text-[#334155] pt-1">{HSK6_BOOK_OVERVIEW.b1.highlight}</p>
            </div>

            <div className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-2">
              <div className="inline-flex px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">
                Cuốn 2 (B2) · {HSK6_BOOK_OVERVIEW.b2.scope}
              </div>
              <h3 className="font-bold text-base text-[#1E293B]">{HSK6_BOOK_OVERVIEW.b2.titleVi}</h3>
              <div className="text-xs text-[#64748B] font-zh">{HSK6_BOOK_OVERVIEW.b2.titleZh}</div>
              <p className="text-sm text-[#334155] pt-1">{HSK6_BOOK_OVERVIEW.b2.highlight}</p>
            </div>
          </div>

          {/* Similarities */}
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#1E293B] flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-600" />
              <span>Tất cả Điểm Giống Nhau giữa 2 cuốn</span>
            </h3>
            <div className="space-y-3">
              {HSK6_BOOK_SIMILARITIES.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 grid grid-cols-1 md:grid-cols-4 gap-2"
                >
                  <div className="font-bold text-xs sm:text-sm text-[#0F766E]">{row.criterion}</div>
                  <div className="md:col-span-3 text-sm text-[#334155] leading-relaxed">
                    <ChineseText
                      text={{ zh: row.similarity || '', pinyin: '', vi: '' }}
                      hideControls
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Differences */}
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#1E293B] flex items-center gap-2">
              <GitCompareArrows className="w-5 h-5 text-[#D97706]" />
              <span>Tất cả Điểm Khác Nhau giữa 2 cuốn</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-xs font-extrabold text-[#64748B]">
                    <th className="py-2.5 pr-3 w-44">Tiêu chí</th>
                    <th className="py-2.5 px-3 text-blue-900 bg-blue-50/50 rounded-tl-xl">Tinh Giảng Tinh Luyện (B1)</th>
                    <th className="py-2.5 pl-3 text-amber-900 bg-amber-50/50 rounded-tr-xl">Tân HSK 6 Công Lược (B2)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {HSK6_BOOK_DIFFERENCES.map((row, idx) => (
                    <tr key={idx} className="align-top">
                      <td className="py-3 pr-3 font-bold text-[#1E293B] text-xs sm:text-sm">{row.criterion}</td>
                      <td className="py-3 px-3 text-[#334155]">
                        <ChineseText text={{ zh: row.book1Text || '', pinyin: '', vi: '' }} hideControls />
                      </td>
                      <td className="py-3 pl-3 text-[#334155]">
                        <ChineseText text={{ zh: row.book2Text || '', pinyin: '', vi: '' }} hideControls />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 16 Overlapping Topics */}
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-[#1E293B] flex items-center gap-2">
                <Repeat className="w-5 h-5 text-[#7C3AED]" />
                <span>16 Chủ đề Trùng lặp / Song hành Trực tiếp (Học 1 biết 2)</span>
              </h3>
              <span className="text-xs text-[#64748B]">Bấm trực tiếp vào chữ Hán để xem Pinyin</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {HSK6_OVERLAPPING_TOPICS.map((pair) => (
                <div
                  key={pair.id}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#FAF8F5]/70 p-4 space-y-2"
                >
                  <div className="font-bold text-sm text-[#1E293B]">
                    {pair.id}. {pair.topic}
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                    <span className="px-2 py-0.5 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                      {pair.b1Refs}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                      {pair.b2Refs}
                    </span>
                  </div>
                  <div className="text-sm bg-white rounded-xl border border-[#EAE6DF] px-3 py-2 flex items-center justify-between gap-2">
                    <ChineseText text={{ zh: pair.sharedCoreZh, pinyin: '', vi: '' }} hideControls />
                    <button
                      type="button"
                      onClick={() => speakChinese(pair.sharedCoreZh.replace(/·/g, '，'))}
                      className="p-1.5 rounded-lg text-[#D97706] hover:bg-amber-50 shrink-0 cursor-pointer"
                      title="Nghe đọc từ khóa chung"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#475569]">{pair.noteVi}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: PART 1 5 SUBTYPES & 4 TRAPS */}
      {subTab === 'part1Rules' && (
        <div className="space-y-6">
          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-[#1E293B] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D97706]" />
                <span>Chiến thuật 3 Giây: Nhìn 4 đáp án đoán ngay 5 dạng Phần 1</span>
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Trong 3–5 giây nghỉ giữa các câu, liếc 4 lựa chọn A/B/C/D để định vị đúng câu chứa đáp án trong băng.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {HSK6_PART1_SUBTYPES.map((sub) => (
                <div key={sub.id} className={`rounded-2xl border p-4 space-y-2 ${sub.colorClass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-extrabold text-sm sm:text-base">
                      <span className="font-zh mr-2">{sub.zhTitle}</span>
                      <span>· {sub.viTitle}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-[11px] font-bold">
                      {sub.countHint}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm space-y-1">
                    <div>
                      <strong>Dấu hiệu nhìn nhanh A/B/C/D:</strong> {sub.clueInOptions}
                    </div>
                    <div>
                      <strong>Vị trí đáp án:</strong> {sub.answerSpot}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/90 border border-white p-3 text-sm text-[#1E293B] flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <ChineseText
                        text={{ zh: sub.exampleZh, pinyin: '', vi: sub.exampleVi }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(sub.exampleZh)}
                      className="p-2 rounded-xl bg-amber-50 text-[#D97706] hover:bg-amber-100 shrink-0 cursor-pointer"
                      title="Nghe câu mẫu"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#BE123C] flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" />
              <span>4 Cái Bẫy Khiến Bạn Mất Điểm Nhiều Nhất Ở Phần 1</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {HSK6_PART1_TRAPS.map((trap) => (
                <div
                  key={trap.id}
                  className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 space-y-2"
                >
                  <div className="font-extrabold text-sm text-rose-900">
                    <span className="font-zh mr-1.5">{trap.zhTitle}</span> · {trap.viTitle}
                  </div>
                  <p className="text-xs text-[#334155] leading-relaxed">{trap.howItTraps}</p>
                  <div className="rounded-xl bg-white border border-rose-100 p-2.5 text-sm">
                    <ChineseText text={{ zh: trap.exampleZh, pinyin: '', vi: trap.exampleVi }} />
                  </div>
                  <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                    <strong>Cách né:</strong> {trap.counterMeasure}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: 6 SIGNAL GROUPS */}
      {subTab === 'signals' && (
        <div className="space-y-4">
          {HSK6_SIGNAL_GROUPS.map((sig) => (
            <div
              key={sig.id}
              className="rounded-3xl bg-white border border-[#EAE6DF] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-zh font-extrabold text-base text-[#D97706]">{sig.zhTitle}</div>
                  <div className="text-sm font-bold text-[#1E293B]">{sig.viTitle}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {sig.keywordsZh.map((kw, i) => (
                  <div
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-[#FEF3C7]/60 border border-[#FDE68A] text-sm font-medium text-[#1E293B]"
                  >
                    <ChineseText text={{ zh: kw, pinyin: '', vi: '' }} hideControls />
                  </div>
                ))}
              </div>

              <div className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3 py-2">
                <strong>Mẹo Phần 1:</strong> {sig.part1Tip}
              </div>

              <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF] p-3 flex items-start justify-between gap-2">
                <div className="flex-1 text-sm">
                  <ChineseText
                    text={{ zh: sig.sampleSentenceZh, pinyin: '', vi: sig.sampleSentenceVi }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(sig.sampleSentenceZh)}
                  className="p-2 rounded-xl bg-white border border-[#E2E8F0] text-[#D97706] hover:bg-amber-50 shrink-0 cursor-pointer"
                  title="Nghe câu mẫu"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: 419 TOPIC MAP */}
      {subTab === 'topicMap' && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={topicSearch}
                  onChange={(e) => setTopicSearch(e.target.value)}
                  placeholder="Tìm nhanh chủ đề (vd: 豆浆, cá mập, Đề 5, thành ngữ...)"
                  className="w-full min-h-[42px] pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#FAF8F5] text-sm focus:outline-none focus:border-[#D97706]"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {(['all', 'B1', 'B2'] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBookFilter(b)}
                    className={`min-h-[42px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                      bookFilter === b
                        ? 'bg-[#D97706] text-white border-[#D97706]'
                        : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                    }`}
                  >
                    {b === 'all' ? 'Cả 2 cuốn' : b === 'B1' ? 'Cuốn 1 (B1)' : 'Cuốn 2 (B2)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTheme('all')}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                  selectedTheme === 'all'
                    ? 'bg-[#1E293B] text-white border-[#1E293B]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                }`}
              >
                Tất cả 7 chủ đề ({HSK6_TOPIC_MAP.length})
              </button>
              {themes.map((th) => (
                <button
                  key={th}
                  type="button"
                  onClick={() => setSelectedTheme(th)}
                  className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                    selectedTheme === th
                      ? 'bg-[#1E293B] text-white border-[#1E293B]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                  }`}
                >
                  {th.replace(/^3\.\d+\.\s+Đại chủ đề \d+:\s*/, '')}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-[#EAE6DF] p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-bold text-[#64748B]">
              Đang hiển thị {filteredTopics.length} / {HSK6_TOPIC_MAP.length} đơn vị bài nghe
            </div>
            <div className="divide-y divide-[#F1F5F9]">
              {filteredTopics.map((item) => (
                <div key={item.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    {item.subGroup && (
                      <div className="text-[11px] font-bold text-[#D97706]">{item.subGroup}</div>
                    )}
                    <div className="text-sm text-[#1E293B]">
                      <ChineseText text={{ zh: item.title, pinyin: '', vi: '' }} hideControls />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 shrink-0">
                    {item.sources.map((src, i) => (
                      <span
                        key={i}
                        className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border ${
                          src.startsWith('[B1-')
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
