import React, { useState, useMemo } from 'react';
import { pinyin } from 'pinyin-pro';
import { BilingualText } from '../types/study';
import { useStudy } from '../context/StudyContext';

interface ChineseTextProps {
  text: BilingualText;
  className?: string;
  zhClassName?: string;
  compact?: boolean;
  hideControls?: boolean;
  highlightKeyTerms?: boolean;
  boldTerms?: string[];
}

interface TextSegment {
  text: string;
  isChinese: boolean;
  isKeyTerm: boolean;
  isBold: boolean;
  py: string;
}

const HAS_HANZI_RE = /[\u4e00-\u9fff]/;

const KEY_TERM_RE =
  /(社会属性|本质属性|北京语音|北方话|现代白话文著作|缺乏形态变化|没有复辅音|元音占优势|音高|音强|音长|音色|耳朵|浊音声母|唇齿音|齐齿呼|撮口呼|开口呼|合口呼|零声母|声调|韵腹|半上|近似阳平|35|214|55|51|21|22个|21个|39个|3500|隶书|甲骨文|小篆|楷书|说文解字|象形|指事|会意|形声|转注|假借|笔画|部件|先外后内|先中间后两边|先内后外|横折折折钩|双音节词|单纯词|合成词|联绵词|叠音词|偏正式|补充式|动宾式|主谓式|附加式|离合词|基本义|本义|引申义|基本词汇|一般词汇|绝对反义词|感情色彩|语体色彩|成语|惯用语|歇后语|谚语|必要性|普遍性|明确性|轻声|儿化|变调|4～5句|装船后3天内|110%|法律效力|权利义务对等|一式两份|各执一份|终局裁决|与样品一致|不可撤销即期信用证|不得擅自)/g;

function segmentChineseText(
  input: string,
  highlightKeyTerms = false,
  boldTerms?: string[]
): TextSegment[] {
  if (!input) return [];

  const escapedBold = (boldTerms || [])
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const boldRe = escapedBold.length > 0 ? new RegExp(`(${escapedBold.join('|')})`, 'g') : null;

  // First split by boldTerms or key terms
  const chunks: { str: string; isKey: boolean; isBold: boolean }[] = [];
  if (boldRe) {
    let lastIndex = 0;
    for (const match of input.matchAll(boldRe)) {
      const idx = match.index ?? 0;
      if (idx > lastIndex) {
        chunks.push({ str: input.slice(lastIndex, idx), isKey: false, isBold: false });
      }
      chunks.push({ str: match[0], isKey: false, isBold: true });
      lastIndex = idx + match[0].length;
    }
    if (lastIndex < input.length) {
      chunks.push({ str: input.slice(lastIndex), isKey: false, isBold: false });
    }
  } else if (highlightKeyTerms) {
    let lastIndex = 0;
    for (const match of input.matchAll(KEY_TERM_RE)) {
      const idx = match.index ?? 0;
      if (idx > lastIndex) {
        chunks.push({ str: input.slice(lastIndex, idx), isKey: false, isBold: false });
      }
      chunks.push({ str: match[0], isKey: true, isBold: false });
      lastIndex = idx + match[0].length;
    }
    if (lastIndex < input.length) {
      chunks.push({ str: input.slice(lastIndex), isKey: false, isBold: false });
    }
  } else {
    chunks.push({ str: input, isKey: false, isBold: false });
  }

  const result: TextSegment[] = [];
  const segmenter =
    typeof Intl !== 'undefined' && 'Segmenter' in Intl
      ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
      : null;

  for (const chunk of chunks) {
    if (chunk.isKey || chunk.isBold) {
      const hasHz = HAS_HANZI_RE.test(chunk.str);
      result.push({
        text: chunk.str,
        isChinese: hasHz,
        isKeyTerm: chunk.isKey,
        isBold: chunk.isBold,
        py: hasHz ? pinyin(chunk.str, { toneType: 'symbol', type: 'string' }) : '',
      });
      continue;
    }

    const rawTokens = segmenter
      ? Array.from(segmenter.segment(chunk.str), (s) => s.segment)
      : Array.from(chunk.str);

    for (const tok of rawTokens) {
      const isChinese = HAS_HANZI_RE.test(tok);
      result.push({
        text: tok,
        isChinese,
        isKeyTerm: false,
        isBold: false,
        py: isChinese ? pinyin(tok, { toneType: 'symbol', type: 'string' }) : '',
      });
    }
  }

  return result;
}

export const ChineseText: React.FC<ChineseTextProps> = ({
  text,
  className = '',
  zhClassName = 'text-base sm:text-lg font-medium text-[#1E293B] leading-relaxed',
  compact = false,
  hideControls = false,
  highlightKeyTerms = false,
  boldTerms,
}) => {
  const { showAllPinyin, showAllVi } = useStudy();
  const [revealedWordIndices, setRevealedWordIndices] = useState<Record<number, boolean>>({});
  const [localVi, setLocalVi] = useState(false);

  const segments = useMemo(
    () => segmentChineseText(text.zh, highlightKeyTerms, boldTerms),
    [text.zh, highlightKeyTerms, boldTerms]
  );
  const isViVisible = showAllVi || localVi;

  const toggleWord = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setRevealedWordIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={`group ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <div className={`font-zh flex-1 break-words ${zhClassName}`}>
          {segments.map((seg, idx) => {
            const keyCls = seg.isBold
              ? 'font-extrabold text-[#0F766E] underline decoration-[#0D9488]/45 underline-offset-4'
              : seg.isKeyTerm
              ? 'text-[#DC2626] font-bold bg-[#FEF2F2] px-1 rounded'
              : '';
            if (!seg.isChinese) {
              return (
                <span key={idx} className={keyCls}>
                  {seg.text}
                </span>
              );
            }
            const showPy = showAllPinyin || Boolean(revealedWordIndices[idx]);
            return (
              <ruby
                key={idx}
                onClick={(e) => toggleWord(idx, e)}
                title="Bấm vào chữ Hán để xem/ẩn Pinyin"
                className={`cursor-pointer rounded px-[1px] transition-colors select-none ${keyCls} ${
                  showPy
                    ? 'bg-[#EFF6FF] text-[#1E3A5F]'
                    : 'hover:bg-[#EFF6FF]/70'
                }`}
              >
                {seg.text}
                {showPy && (
                  <rt className="font-pinyin text-[11px] sm:text-xs font-semibold text-[#2B4C7E] tracking-normal pb-0.5 select-text">
                    {seg.py}
                  </rt>
                )}
              </ruby>
            );
          })}
        </div>

        {!hideControls && (
          <div className="flex items-center shrink-0 pt-0.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLocalVi((v) => !v);
              }}
              aria-label="Hiện hoặc ẩn Nghĩa tiếng Việt"
              title="Nghĩa tiếng Việt (译)"
              className={`min-h-[28px] min-w-[28px] px-1.5 py-0.5 rounded-md text-[11px] font-semibold transition-all cursor-pointer select-none ${
                isViVisible
                  ? 'bg-[#D97706]/12 text-[#B45309]'
                  : 'text-[#94A3B8] hover:text-[#B45309] hover:bg-amber-50'
              }`}
            >
              译
            </button>
          </div>
        )}
      </div>

      {isViVisible && (
        <div className={`${compact ? 'mt-1' : 'mt-1.5'}`}>
          <div className="text-xs sm:text-[13px] text-[#475569] leading-relaxed pl-2.5 border-l-2 border-[#CBD5E1]">
            {text.vi}
          </div>
        </div>
      )}
    </div>
  );
};
