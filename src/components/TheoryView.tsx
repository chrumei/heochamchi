import React, { useState } from 'react';
import { BookText, Network, AlertTriangle, CheckCircle2, Circle, Columns2 } from 'lucide-react';
import { CHAPTER_THEORIES } from '../data/theoryData';
import { ChapterId, TheoryVisualType } from '../types/study';
import { ChineseText } from './ChineseText';
import { MindmapView } from './MindmapView';
import { useStudy } from '../context/StudyContext';

const VisualDiagram: React.FC<{ type: TheoryVisualType }> = ({ type }) => {
  if (type === 'tones') {
    return (
      <div className="space-y-4">
        {/* 5-level Tone Pitch Chart + Syllable Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Tone Contour SVG */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2">
            <div className="text-xs font-bold text-[#2B4C7E] font-zh">
              普通话四声调值示意图（五度标记法）
            </div>
            <svg viewBox="0 0 340 130" className="w-full max-w-[360px] h-auto mx-auto">
              {/* 5 horizontal pitch lines */}
              {[1, 2, 3, 4, 5].map((lvl) => {
                const y = 115 - (lvl - 1) * 23;
                return (
                  <g key={lvl}>
                    <line x1="28" y1={y} x2="325" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                    <text x="10" y={y + 4} fontSize="10" fill="#64748B" fontWeight="600">
                      {lvl}
                    </text>
                  </g>
                );
              })}
              {/* 阴平 55 */}
              <path d="M 45 23 L 95 23" stroke="#2B4C7E" strokeWidth="3.5" strokeLinecap="round" />
              <text x="53" y="14" fontSize="10" fill="#2B4C7E" fontWeight="700">阴平 55</text>
              {/* 阳平 35 */}
              <path d="M 118 69 L 168 23" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" />
              <text x="125" y="14" fontSize="10" fill="#0D9488" fontWeight="700">阳平 35</text>
              {/* 上声 214 */}
              <path d="M 192 92 L 218 115 L 245 46" fill="none" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="195" y="14" fontSize="10" fill="#B45309" fontWeight="700">上声 214</text>
              {/* 去声 51 */}
              <path d="M 268 23 L 315 115" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
              <text x="272" y="14" fontSize="10" fill="#E11D48" fontWeight="700">去声 51</text>
            </svg>
          </div>

          {/* 5-part Syllable Structure */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-col justify-between gap-3">
            <div className="text-xs font-bold text-[#2B4C7E] font-zh">
              汉语音节结构（最多5成分 · 必备：声调 + 韵腹）
            </div>
            <div className="grid grid-cols-5 gap-1.5 text-center">
              {[
                { label: '声调', sub: '必备 ★', bg: '#EFF6FF', border: '#2B4C7E', text: '#1E3A5F' },
                { label: '声母', sub: '21辅音', bg: '#FFFFFF', border: '#CBD5E1', text: '#475569' },
                { label: '韵头', sub: 'i / u / ü', bg: '#FFFFFF', border: '#CBD5E1', text: '#475569' },
                { label: '韵腹', sub: '必备 ★', bg: '#FEF3C7', border: '#D97706', text: '#92400E' },
                { label: '韵尾', sub: 'i/u/n/ng', bg: '#FFFFFF', border: '#CBD5E1', text: '#475569' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="rounded-xl p-2 border-2 flex flex-col items-center justify-center"
                  style={{ backgroundColor: b.bg, borderColor: b.border, color: b.text }}
                >
                  <div className="font-zh font-extrabold text-sm">{b.label}</div>
                  <div className="text-[10px] font-semibold mt-0.5">{b.sub}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#475569] bg-white px-3 py-2 rounded-xl border border-[#E2E8F0] font-zh">
              例：<strong className="text-[#2B4C7E]">“庄” zhuāng</strong> → 声调(55) + 声母(zh) + 韵头(u) + 韵腹(a) + 韵尾(ng)
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'strokes') {
    const rules = [
      { rule: '先横后竖', ex: '十', py: 'xiān héng hòu shù' },
      { rule: '先撇后捺', ex: '人', py: 'xiān piě hòu nà' },
      { rule: '从上到下', ex: '三', py: 'cóng shàng dào xià' },
      { rule: '从左到右', ex: '林', py: 'cóng zuǒ dào yòu' },
      { rule: '先外后内', ex: '问', py: 'xiān wài hòu nèi' },
      { rule: '先里后封口', ex: '国', py: 'xiān lǐ hòu fēngkǒu' },
      { rule: '先中后两边', ex: '水', py: 'xiān zhōng hòu liǎngbiān' },
    ];
    return (
      <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
        <div className="text-xs font-bold text-[#2B4C7E] font-zh">
          七大基本笔顺规则图卡
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {rules.map((r) => (
            <div
              key={r.rule}
              className="bg-white rounded-xl border border-[#E2E8F0] p-2.5 text-center flex flex-col items-center gap-1"
            >
              <div className="text-2xl font-extrabold font-zh text-[#2B4C7E] leading-none py-1">
                {r.ex}
              </div>
              <div className="text-xs font-bold text-[#1E293B] font-zh">{r.rule}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export const TheoryView: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>(1);
  const [viewMode, setViewMode] = useState<'detail' | 'mindmap'>('detail');
  const { progress, toggleTheorySection } = useStudy();

  const current = CHAPTER_THEORIES.find((c) => c.chapter === selectedChapter) || CHAPTER_THEORIES[0];

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Top Controls: Chapter Selector + Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#E2E8F0] shadow-2xs">
        {/* Chapter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {CHAPTER_THEORIES.map((ch) => {
            const active = ch.chapter === selectedChapter;
            return (
              <button
                key={ch.chapter}
                type="button"
                onClick={() => setSelectedChapter(ch.chapter)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  active ? 'shadow-xs' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:bg-slate-100'
                }`}
                style={
                  active
                    ? {
                        backgroundColor: ch.colorScheme.badgeBg,
                        borderColor: ch.colorScheme.accent,
                        color: ch.colorScheme.badgeText,
                      }
                    : undefined
                }
              >
                <span className="font-zh">第{ch.chapter}章</span>
                {(ch.chapter === 2 || ch.chapter === 4) && (
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-white/80 font-zh">
                    重点
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Detail vs Mindmap Switcher */}
        <div className="flex items-center bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0] shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('detail')}
            className={`min-h-[38px] flex-1 sm:flex-initial px-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'detail'
                ? 'bg-white text-[#1E293B] shadow-2xs'
                : 'text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            <BookText className="w-4 h-4 text-[#2B4C7E]" />
            <span className="font-zh">详细笔记</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mindmap')}
            className={`min-h-[38px] flex-1 sm:flex-initial px-3.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'mindmap'
                ? 'bg-white text-[#1E293B] shadow-2xs'
                : 'text-[#64748B] hover:text-[#1E293B]'
            }`}
          >
            <Network className="w-4 h-4 text-[#2B4C7E]" />
            <span className="font-zh">思维导图</span>
          </button>
        </div>
      </div>

      {/* Chapter Banner + Quick-Jump Outline */}
      <div
        className="rounded-3xl p-5 border space-y-3"
        style={{
          backgroundColor: current.colorScheme.bg,
          borderColor: current.colorScheme.border,
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-bold font-zh"
            style={{
              backgroundColor: current.colorScheme.badgeBg,
              color: current.colorScheme.badgeText,
            }}
          >
            {current.weightTag}
          </span>
        </div>
        <ChineseText
          text={current.title}
          zhClassName="text-xl sm:text-2xl font-extrabold text-[#1E293B]"
        />
        <ChineseText
          text={current.subtitle}
          zhClassName="text-sm text-[#475569]"
          compact
        />

        {viewMode === 'detail' && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="px-3 py-1.5 rounded-xl bg-white/85 hover:bg-white border border-[#E2E8F0] text-xs font-bold text-[#1E293B] font-zh cursor-pointer transition-colors"
              >
                {sec.title.zh}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Area */}
      {viewMode === 'mindmap' ? (
        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-3 sm:p-5 shadow-2xs">
          <MindmapView
            root={current.mindmap}
            accentColor={current.colorScheme.accent}
            badgeBg={current.colorScheme.badgeBg}
          />
        </div>
      ) : (
        <div className="space-y-5">
          {current.sections.map((sec) => {
            const isDone = progress.completedTheorySections.includes(sec.id);
            return (
              <article
                id={sec.id}
                key={sec.id}
                className="bg-white rounded-3xl border border-[#E2E8F0] p-4 sm:p-6 shadow-2xs space-y-4 scroll-mt-20"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-[#F1F5F9]">
                  <div className="flex-1">
                    <ChineseText
                      text={sec.title}
                      zhClassName="text-lg sm:text-xl font-bold text-[#1E293B]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTheorySection(sec.id)}
                    className={`min-h-[38px] px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 border cursor-pointer transition-colors ${
                      isDone
                        ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                        : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:bg-slate-100'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                    <span className="font-zh">{isDone ? '已掌握' : '标记已学'}</span>
                  </button>
                </div>

                {/* Summary */}
                <div
                  className="pl-4 py-1.5 border-l-4"
                  style={{ borderColor: current.colorScheme.accent }}
                >
                  <ChineseText
                    text={sec.summary}
                    zhClassName="text-sm sm:text-base font-medium text-[#334155]"
                    highlightKeyTerms
                  />
                </div>

                {/* Built-in Visual Diagram (if present) */}
                {sec.visualType && <VisualDiagram type={sec.visualType} />}

                {/* Side-by-Side Comparison Card (if present) */}
                {sec.comparison && (
                  <div className="rounded-2xl border border-[#CBD5E1] overflow-hidden">
                    <div className="bg-[#F1F5F9] px-4 py-2 border-b border-[#CBD5E1] flex items-center gap-1.5 text-xs font-bold text-[#2B4C7E]">
                      <Columns2 className="w-3.5 h-3.5" />
                      <span className="font-zh">核心对比 · So sánh trực quan</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
                      <div className="p-3 bg-[#EFF6FF]/40 font-bold">
                        <ChineseText text={sec.comparison.leftTitle} zhClassName="text-sm font-extrabold text-[#2B4C7E]" compact />
                      </div>
                      <div className="p-3 bg-[#F8FAFC] font-bold">
                        <ChineseText text={sec.comparison.rightTitle} zhClassName="text-sm font-extrabold text-[#475569]" compact />
                      </div>
                    </div>
                    <div className="divide-y divide-[#E2E8F0]">
                      {sec.comparison.rows.map((pair, rIdx) => (
                        <div
                          key={rIdx}
                          className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]"
                        >
                          <div className="p-3 bg-white">
                            <ChineseText text={pair[0]} zhClassName="text-sm text-[#1E293B]" compact />
                          </div>
                          <div className="p-3 bg-white">
                            <ChineseText text={pair[1]} zhClassName="text-sm text-[#1E293B]" compact />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Points */}
                <ul className="divide-y divide-[#F1F5F9]">
                  {sec.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 py-3 first:pt-1 last:pb-1">
                      <span
                        className="w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 text-white"
                        style={{ backgroundColor: current.colorScheme.accent }}
                      >
                        {idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <ChineseText
                          text={pt}
                          zhClassName="text-sm sm:text-base text-[#1E293B]"
                          compact
                          highlightKeyTerms
                        />
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Responsive Scrollable Table */}
                {sec.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0]">
                    <table className="w-full text-left border-collapse min-w-[480px]">
                      <thead>
                        <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                          {sec.table.headers.map((h, i) => (
                            <th key={i} className="p-3 text-xs font-bold text-[#475569]">
                              <ChineseText text={h} zhClassName="text-xs sm:text-sm font-bold text-[#1E293B]" compact />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#F8FAFC]/60">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="p-3 align-top">
                                <ChineseText text={cell} zhClassName="text-sm text-[#1E293B]" compact />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Exam Trap Callout */}
                {sec.examTrap && (
                  <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-[#B45309] mb-1 font-zh">
                        易错提醒 · Bẫy đề thi
                      </div>
                      <ChineseText
                        text={sec.examTrap}
                        zhClassName="text-sm text-[#78350F]"
                        compact
                        highlightKeyTerms
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
