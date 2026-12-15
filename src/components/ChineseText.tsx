import React, { useState, useMemo } from 'react';
import { pinyin, addDict } from 'pinyin-pro';
import { BilingualText } from '../types/study';
import { useStudy } from '../context/StudyContext';

// Override linguistics terms and sandhi phrases misread by default pinyin-pro dictionary.
addDict({
  上声: 'shǎng shēng',
  上声调值: 'shǎng shēng diào zhí',
  半上: 'bàn shǎng',
  三上声: 'sān shǎng shēng',
  非上声: 'fēi shǎng shēng',
  下形上声: 'xià xíng shàng shēng',
  调值: 'diào zhí',
  切分: 'qiē fēn',
  水浒传: 'shuǐ hǔ zhuàn',
  塞音: 'sè yīn',
  塞擦: 'sè cā',
  塞擦音: 'sè cā yīn',
  塞进: 'sāi jìn',
  去不去: 'qù bu qù',
  看一看: 'kàn yi kàn',
  说一说: 'shuō yi shuō',
  走一走: 'zǒu yi zǒu',
  甜哪: 'tián na',
  看哪: 'kàn na',
  好哇: 'hǎo wa',
  走哇: 'zǒu wa',
  多呀: 'duō ya',
  喝呀: 'hē ya',
  你呀: 'nǐ ya',
  长不了: 'zhǎng bu liǎo',
  露了馅: 'lòu le xiàn',
  还盘: 'huán pán',
  还盘函: 'huán pán hán',
  反还盘: 'fǎn huán pán',
  起订量: 'qǐ dìng liàng',
  最低起订量: 'zuì dī qǐ dìng liàng',
  供参考: 'gōng cān kǎo',
  为荷: 'wéi hè',
  调为: 'tiáo wéi',
});

export interface ChineseColoredSpan {
  text: string;
  className?: string;
  masked?: boolean;
  maskLabel?: string;
}

interface ChineseTextProps {
  text: BilingualText;
  className?: string;
  zhClassName?: string;
  compact?: boolean;
  hideControls?: boolean;
  highlightKeyTerms?: boolean;
  boldTerms?: string[];
  coloredSpans?: ChineseColoredSpan[];
  forceShowVi?: boolean;
}

interface CharPinyin {
  ch: string;
  py: string;
}

interface TextSegment {
  text: string;
  isChinese: boolean;
  isKeyTerm: boolean;
  isBold: boolean;
  chars: CharPinyin[];
}

const PURE_HANZI_RUN_RE = /[\u4e00-\u9fff]+/g;
const SPLIT_HANZI_RE = /([\u4e00-\u9fff]+|[^\u4e00-\u9fff]+)/g;
const WORD_SEGMENTER =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
    : null;

const KEY_TERM_RE =
  /(社会属性|本质属性|普通话|北京语音|北方话|北方方言|南京话|平话|七大方言|主要差别是语音差别|现代白话文著作|缺乏形态变化|没有复辅音|元音占优势|音高|音强|音长|音色|耳朵|浊音声母|唇齿音|齐齿呼|撮口呼|开口呼|合口呼|零声母|声调|韵腹|半上|近似阳平|35|214|55|51|21|22个|21个|39个|3500|3,500|54,678|7,000|2,235|560|隶书|隶变|甲骨文|小篆|大篆|金文|楷书|行书|草书|波磔|宋体|黑体|说文解字|象形|指事|会意|形声|转注|假借|独体字|合体字|笔画|部件|偏旁|部首|先外后内|先横后竖|先中间后两边|先内后外|横折折折钩|相离|相接|相交|全包围|半包围|异体字|异形词|错字|别字|定量|定形|定音|定序|形序法|音序法|简化字总表|汉语简化方案|现代汉语常用字表|现代汉语通用字表|双音节词|不成词语素|成词语素|语素—音节文字|意音文字|表意文字|语素|词根|词缀|前缀|后缀|单纯词|合成词|复合式|联绵词|叠音词|重叠式|联合式|偏正式|补充式|动宾式|主谓式|附加式|离合词|固定短语|缩略语|概括性|模糊性|民族性|义项|词义扩大|词义缩小|词义转移|基本义|本义|引申义|比喻义|基本词汇|一般词汇|全民常用性|稳固性|能产性|古语词|历史词|文言词|方言词|外来词|行业词|隐语|音译词|借形词|类属义场|顺序义场|关系义场|语义场|层次性|等义词|近义词|同义词|理性意义|理性义|意义轻重|范围大小|个体与集体|侧重点|色彩义|感情色彩|语体色彩|形象色彩|褒义|中性|贬义|口语|书面语|语法功能|搭配对象|词性|绝对反义词|相对反义词|反义词|同一意义范畴|词与词|非完全一对一|同音词|多义词|成语|惯用语|歇后语|谚语|必要性|普遍性|明确性|轻声|儿化|变调|4～5句|装船后3天内|110%|法律效力|权利义务对等|一式两份|各执一份|终局裁决|与样品一致|不可撤销即期信用证|不得擅自)/g;

function splitByRegex(
  input: string,
  regex: RegExp | null,
  markKey: boolean,
  markBold: boolean
): { str: string; start: number; isKey: boolean; isBold: boolean }[] {
  if (!regex) {
    return [{ str: input, start: 0, isKey: false, isBold: false }];
  }
  const chunks: { str: string; start: number; isKey: boolean; isBold: boolean }[] = [];
  let lastIndex = 0;
  for (const match of input.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      chunks.push({ str: input.slice(lastIndex, idx), start: lastIndex, isKey: false, isBold: false });
    }
    chunks.push({ str: match[0], start: idx, isKey: markKey, isBold: markBold });
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < input.length) {
    chunks.push({ str: input.slice(lastIndex), start: lastIndex, isKey: false, isBold: false });
  }
  return chunks;
}

const SINGLE_HANZI_PINYIN_OVERRIDES: Record<string, string> = {
  // pinyin-pro addDict ignores 1-char entries; standalone 塞 in phonetic charts is always sè.
  塞: 'sè',
};

function buildCharPinyinMap(input: string): string[] {
  const pyMap = new Array<string>(input.length).fill('');
  // Annotate contiguous Hanzi runs whole so dictionary/sandhi context stays intact across word boundaries.
  for (const match of input.matchAll(PURE_HANZI_RUN_RE)) {
    const runStart = match.index ?? 0;
    const singleOverride = match[0].length === 1 ? SINGLE_HANZI_PINYIN_OVERRIDES[match[0]] : undefined;
    if (singleOverride) {
      pyMap[runStart] = singleOverride;
      continue;
    }
    const syllables = pinyin(match[0], { toneType: 'symbol', type: 'array' });
    for (let i = 0; i < match[0].length; i++) {
      pyMap[runStart + i] = syllables[i] ?? '';
    }
  }
  return pyMap;
}

function toCharPinyins(str: string, startIndex: number, pyMap: string[]): CharPinyin[] {
  const chars: CharPinyin[] = [];
  for (let i = 0; i < str.length; i++) {
    chars.push({ ch: str[i], py: pyMap[startIndex + i] ?? '' });
  }
  return chars;
}

function segmentChineseText(
  input: string,
  highlightKeyTerms = false,
  boldTerms?: string[]
): TextSegment[] {
  if (!input) return [];

  const pyMap = buildCharPinyinMap(input);
  const escapedBold = (boldTerms || [])
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const boldRe = escapedBold.length > 0 ? new RegExp(`(${escapedBold.join('|')})`, 'g') : null;

  const chunks = boldRe
    ? splitByRegex(input, boldRe, false, true)
    : highlightKeyTerms
    ? splitByRegex(input, KEY_TERM_RE, true, false)
    : splitByRegex(input, null, false, false);

  const result: TextSegment[] = [];

  for (const chunk of chunks) {
    // Separate pure Hanzi runs from digits/Latin/punctuation so digits never enter <ruby>.
    for (const subMatch of chunk.str.matchAll(SPLIT_HANZI_RE)) {
      const subStr = subMatch[0];
      const subStart = chunk.start + (subMatch.index ?? 0);
      const isHanzi = subStr.charCodeAt(0) >= 0x4e00 && subStr.charCodeAt(0) <= 0x9fff;

      if (!isHanzi) {
        result.push({
          text: subStr,
          isChinese: false,
          isKeyTerm: chunk.isKey,
          isBold: chunk.isBold,
          chars: [],
        });
        continue;
      }

      if (chunk.isKey || chunk.isBold) {
        result.push({
          text: subStr,
          isChinese: true,
          isKeyTerm: chunk.isKey,
          isBold: chunk.isBold,
          chars: toCharPinyins(subStr, subStart, pyMap),
        });
        continue;
      }

      const rawTokens = WORD_SEGMENTER
        ? Array.from(WORD_SEGMENTER.segment(subStr), (s) => s.segment)
        : Array.from(subStr);
      let offset = 0;
      for (const tok of rawTokens) {
        result.push({
          text: tok,
          isChinese: true,
          isKeyTerm: false,
          isBold: false,
          chars: toCharPinyins(tok, subStart + offset, pyMap),
        });
        offset += tok.length;
      }
    }
  }

  return result;
}

function getSegmentHighlightClass(seg: TextSegment, showPy = false): string {
  if (seg.isBold) {
    return `font-extrabold underline decoration-[#0D9488]/45 underline-offset-4 ${
      showPy ? 'text-[#1E3A5F]' : 'text-[#0F766E]'
    }`;
  }
  if (seg.isKeyTerm) {
    return `font-bold px-1 rounded ${
      showPy ? 'text-[#1E3A5F]' : 'text-[#DC2626] bg-[#FEF2F2]'
    }`;
  }
  return '';
}

export const ChineseText: React.FC<ChineseTextProps> = ({
  text,
  className = '',
  zhClassName = 'text-base sm:text-lg font-medium text-[#1E293B] leading-relaxed',
  compact = false,
  hideControls = false,
  highlightKeyTerms = false,
  boldTerms,
  coloredSpans,
  forceShowVi = false,
}) => {
  const { showAllPinyin, showAllVi } = useStudy();
  const [revealedWordIndices, setRevealedWordIndices] = useState<Record<number, boolean>>({});
  const [localVi, setLocalVi] = useState(false);

  const segments = useMemo(
    () => (coloredSpans ? [] : segmentChineseText(text.zh, highlightKeyTerms, boldTerms)),
    [coloredSpans, text.zh, highlightKeyTerms, boldTerms]
  );

  // Build context-accurate Pinyin across the full line before slicing by coloredSpan
  const coloredTokenGroups = useMemo(() => {
    if (!coloredSpans || coloredSpans.length === 0) return null;
    const fullStr = coloredSpans.map((s) => s.text).join('');
    const pyMap = buildCharPinyinMap(fullStr);
    let cursor = 0;
    let wordKey = 0;
    return coloredSpans.map((span) => {
      const spanStart = cursor;
      cursor += span.text.length;
      if (span.masked) {
        return { span, tokens: [] as { key: number; seg: TextSegment }[] };
      }
      const tokens: { key: number; seg: TextSegment }[] = [];
      let localOffset = 0;
      for (const subMatch of span.text.matchAll(SPLIT_HANZI_RE)) {
        const subStr = subMatch[0];
        const subStart = spanStart + (subMatch.index ?? localOffset);
        localOffset = (subMatch.index ?? localOffset) + subStr.length;
        const isHanzi = subStr.charCodeAt(0) >= 0x4e00 && subStr.charCodeAt(0) <= 0x9fff;
        if (!isHanzi) {
          tokens.push({
            key: wordKey++,
            seg: { text: subStr, isChinese: false, isKeyTerm: false, isBold: false, chars: [] },
          });
          continue;
        }
        const rawTokens = WORD_SEGMENTER
          ? Array.from(WORD_SEGMENTER.segment(subStr), (s) => s.segment)
          : Array.from(subStr);
        let tokOff = 0;
        for (const tok of rawTokens) {
          tokens.push({
            key: wordKey++,
            seg: {
              text: tok,
              isChinese: true,
              isKeyTerm: false,
              isBold: false,
              chars: toCharPinyins(tok, subStart + tokOff, pyMap),
            },
          });
          tokOff += tok.length;
        }
      }
      return { span, tokens };
    });
  }, [coloredSpans]);

  const isViVisible = showAllVi || forceShowVi || localVi;

  const toggleWord = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const sel = window.getSelection();
    if (sel && sel.toString().trim().length > 0) return;
    setRevealedWordIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={`group ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <div className={`font-zh flex-1 break-words ${zhClassName}`}>
          {coloredTokenGroups
            ? coloredTokenGroups.map(({ span, tokens }, sIdx) => {
                if (span.masked) {
                  return (
                    <span
                      key={`m-${sIdx}`}
                      className="inline-block mx-0.5 px-1.5 py-0.2 rounded bg-slate-200 text-slate-600 text-xs font-sans font-bold align-baseline select-none"
                    >
                      [{span.maskLabel || '...'}]
                    </span>
                  );
                }
                return (
                  <span key={`s-${sIdx}`} className={span.className || ''}>
                    {tokens.map(({ key, seg }) => {
                      if (!seg.isChinese) {
                        return (
                          <span key={key} className="font-pinyin">
                            {seg.text}
                          </span>
                        );
                      }
                      const showPy = showAllPinyin || Boolean(revealedWordIndices[key]);
                      return (
                        <span
                          key={key}
                          onClick={(e) => toggleWord(key, e)}
                          title="Bấm vào chữ Hán để xem/ẩn Pinyin"
                          className={`cursor-pointer rounded px-[1px] transition-colors select-text ${
                            seg.chars.length <= 4 ? 'inline-block whitespace-nowrap' : 'inline'
                          } ${showPy ? 'ring-1 ring-[#2B4C7E]/35 bg-white/80' : 'hover:bg-white/60'}`}
                        >
                          {seg.chars.map((c, cIdx) => (
                            <ruby
                              key={cIdx}
                              style={{ rubyAlign: 'center' }}
                              className={showPy ? 'mx-[1.5px]' : ''}
                            >
                              {c.ch}
                              {showPy && (
                                <rt className="font-pinyin text-[10px] sm:text-[11px] leading-tight font-semibold text-[#2B4C7E] text-center tracking-normal pb-0.5 select-none">
                                  {c.py}
                                </rt>
                              )}
                            </ruby>
                          ))}
                        </span>
                      );
                    })}
                  </span>
                );
              })
            : segments.map((seg, idx) => {
                if (!seg.isChinese) {
                  return (
                    <span key={idx} className={`font-pinyin ${getSegmentHighlightClass(seg)}`}>
                      {seg.text}
                    </span>
                  );
                }
                const showPy = showAllPinyin || Boolean(revealedWordIndices[idx]);
                return (
                  <span
                    key={idx}
                    onClick={(e) => toggleWord(idx, e)}
                    title="Bấm vào chữ Hán để xem/ẩn Pinyin"
                    className={`cursor-pointer rounded px-[1px] transition-colors select-text ${
                      seg.chars.length <= 4 ? 'inline-block whitespace-nowrap' : 'inline'
                    } ${getSegmentHighlightClass(seg, showPy)} ${
                      showPy ? 'bg-[#EFF6FF]' : 'hover:bg-[#EFF6FF]/70'
                    }`}
                  >
                    {seg.chars.map((c, cIdx) => (
                      <ruby
                        key={cIdx}
                        style={{ rubyAlign: 'center' }}
                        className={showPy ? 'mx-[1.5px]' : ''}
                      >
                        {c.ch}
                        {showPy && (
                          <rt className="font-pinyin text-[10px] sm:text-[11px] leading-tight font-semibold text-[#2B4C7E] text-center tracking-normal pb-0.5 select-none">
                            {c.py}
                          </rt>
                        )}
                      </ruby>
                    ))}
                  </span>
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
