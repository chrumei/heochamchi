import React from 'react';
import {
  ESSAY_SHARED_BLOCKS,
  EssayTemplateSegment,
  TemplateSegmentKind,
} from '../../data/writing2/essayTemplateData';
import { ChineseColoredSpan, ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';

export const SEGMENT_BADGE_CLASSES: Record<TemplateSegmentKind, string> = {
  shared: 'bg-[#CCFBF1]/85 text-[#0F766E] rounded px-0.5 font-semibold',
  phrase: 'bg-[#FEF3C7] text-[#B45309] rounded px-0.5 font-bold',
  prompt: 'bg-[#F3E8FF] text-[#6D28D9] rounded px-0.5 font-semibold underline decoration-[#C4B5FD]',
};

export function toColoredSpans(
  segments: EssayTemplateSegment[],
  maskKind?: TemplateSegmentKind | null
): ChineseColoredSpan[] {
  return segments.map((seg) => {
    const trimmed = seg.text.replace(/　/g, '');
    const isPunctOnly = /^[，。！？：；、\s\d.]+$/.test(trimmed);
    const shouldMask = Boolean(maskKind && seg.kind === maskKind && trimmed.length > 0 && !isPunctOnly);
    return {
      text: seg.text,
      className: SEGMENT_BADGE_CLASSES[seg.kind],
      masked: shouldMask,
      maskLabel: seg.kind === 'prompt' ? 'Dữ kiện đề' : 'Khung chung',
    };
  });
}

export const TemplateColorLegend: React.FC = () => (
  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
    <span className="px-2 py-0.5 rounded-md bg-[#CCFBF1] text-[#0F766E] font-bold">
      Xanh = Khung chung
    </span>
    <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] font-bold">
      Vàng = Cụm lặp
    </span>
    <span className="px-2 py-0.5 rounded-md bg-[#F3E8FF] text-[#6D28D9] font-bold">
      Tím = Dữ kiện đề
    </span>
    <span className="text-[#64748B] ml-1">(Bấm vào chữ Hán để xem Pinyin)</span>
  </div>
);

export const Writing2SharedBlocksPanel: React.FC = () => (
  <div className="rounded-2xl bg-[#F0FDFA]/70 border border-[#99F6E4] p-4 space-y-2.5">
    <div className="text-xs font-extrabold text-[#0F766E]">
      Kho 7 Mảnh Ghép Cố Định (chỉ học 1 lần, dùng xuyên suốt Bài 2–8 · bấm chữ Hán để xem Pinyin):
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {ESSAY_SHARED_BLOCKS.map((blk) => (
        <div
          key={blk.id}
          className="p-3 rounded-xl bg-white border border-[#CCFBF1] space-y-1 text-xs"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-[#0F766E]">{blk.role}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-[#64748B]">{blk.usedIn}</span>
              <CopyButton
                compact
                getText={() => `${blk.zh}\n(${blk.vi})`}
                title="Copy mảnh ghép này"
              />
            </div>
          </div>
          <ChineseText
            text={{ zh: blk.zh, pinyin: '', vi: blk.vi }}
            zhClassName="font-zh font-bold text-sm text-[#1E293B]"
            compact
            hideControls
          />
          <div className="text-[#475569]">{blk.vi}</div>
        </div>
      ))}
    </div>
  </div>
);
