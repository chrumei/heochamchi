import React, { useState } from 'react';
import { FileText, Languages, ArrowLeftRight, BookOpen, Layers, EyeOff, ArrowRight } from 'lucide-react';
import { Writing2EssayPrompt } from '../../types/writing2';
import {
  ESSAY_FOUR_FRAMEWORKS,
  ESSAY_TEMPLATE_VARIANTS,
  TemplateSegmentKind,
} from '../../data/writing2/essayTemplateData';
import { ChineseText } from '../ChineseText';
import { CopyButton } from '../CopyButton';
import { countHanzi } from '../TypingPad';
import { TemplateColorLegend, toColoredSpans } from './Writing2FrameworkSheet';

export type EssaySampleDisplayMode = 'original' | 'template' | 'bilingual' | 'vi_only';

interface Writing2EssaySampleBoxProps {
  essay: Writing2EssayPrompt;
  titleLabel?: string;
  defaultMode?: EssaySampleDisplayMode;
  onOpenFrameworkGroup?: (frameworkId: 1 | 2 | 3 | 4) => void;
}

export const Writing2EssaySampleBox: React.FC<Writing2EssaySampleBoxProps> = ({
  essay,
  titleLabel,
  defaultMode = 'original',
  onOpenFrameworkGroup,
}) => {
  const [displayMode, setDisplayMode] = useState<EssaySampleDisplayMode>(defaultMode);
  const [showTemplateVi, setShowTemplateVi] = useState<boolean>(false);
  const [maskKind, setMaskKind] = useState<TemplateSegmentKind | null>(null);

  const hanziCount = countHanzi(essay.sampleAnswer);
  const templateVariant = ESSAY_TEMPLATE_VARIANTS[essay.id];
  const templatePlainText = templateVariant
    ? templateVariant.lines.map((l) => l.segments.map((s) => s.text).join('')).join('\n')
    : '';
  const templateHanziCount = templatePlainText ? countHanzi(templatePlainText) : 0;

  const parentFramework = templateVariant
    ? ESSAY_FOUR_FRAMEWORKS.find((f) => f.id === templateVariant.frameworkId)
    : undefined;

  const siblingLabels = templateVariant
    ? (parentFramework?.essayIds || [])
        .filter((id) => id !== essay.id)
        .map((id) => ESSAY_TEMPLATE_VARIANTS[id]?.shortLabel)
        .filter(Boolean)
    : [];

  const cycleMaskMode = () => {
    setMaskKind((prev) => {
      if (prev === null) return 'shared';
      if (prev === 'shared') return 'prompt';
      return null;
    });
  };

  const getSampleCopyText = () => {
    if (displayMode === 'vi_only') {
      return essay.sampleLines.map((l) => l.vi).filter(Boolean).join('\n');
    }
    if (displayMode === 'bilingual') {
      return essay.sampleLines
        .map((l) => (l.vi ? `${l.zh}\n(${l.vi})` : l.zh))
        .join('\n\n');
    }
    if (displayMode === 'template' && templateVariant) {
      if (showTemplateVi) {
        return templateVariant.lines
          .map((l) => `${l.segments.map((s) => s.text).join('')}\n(${l.vi})`)
          .join('\n\n');
      }
      return templatePlainText;
    }
    return essay.sampleAnswer;
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#F0FDFA] border-2 border-[#5EEAD4] space-y-3">
      {/* Header + 4-mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#99F6E4]/70">
        <div className="text-xs font-extrabold text-[#0F766E] flex items-center gap-1.5">
          <FileText className="w-4 h-4 shrink-0" />
          <span>
            {titleLabel ||
              (displayMode === 'template' && templateVariant
                ? `Khung ghép (${templateHanziCount} chữ Hán)`
                : `范文原文 · Bài làm mẫu nguyên văn (${hanziCount} chữ Hán)`)}
          </span>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 bg-white/90 p-1 rounded-xl border border-[#99F6E4]">
          <button
            type="button"
            onClick={() => setDisplayMode('original')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              displayMode === 'original'
                ? 'bg-[#0F766E] text-white shadow-2xs'
                : 'text-[#475569] hover:text-[#0F766E]'
            }`}
          >
            <BookOpen className="w-3 h-3" />
            <span>原文 Nguyên văn</span>
          </button>
          {templateVariant && (
            <button
              type="button"
              onClick={() => setDisplayMode('template')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                displayMode === 'template'
                  ? 'bg-[#7C3AED] text-white shadow-2xs'
                  : 'text-[#6D28D9] hover:bg-[#FAF5FF]'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>🧩 Khung ghép</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setDisplayMode('bilingual')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              displayMode === 'bilingual'
                ? 'bg-[#0284C7] text-white shadow-2xs'
                : 'text-[#475569] hover:text-[#0284C7]'
            }`}
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span>对照 Dịch từng đoạn</span>
          </button>
          <button
            type="button"
            onClick={() => setDisplayMode('vi_only')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              displayMode === 'vi_only'
                ? 'bg-[#D97706] text-white shadow-2xs'
                : 'text-[#475569] hover:text-[#B45309]'
            }`}
          >
            <Languages className="w-3 h-3" />
            <span>译文 Tự dịch V→T</span>
          </button>
          <CopyButton
            compact
            getText={getSampleCopyText}
            title="Copy bài mẫu theo chế độ đang xem"
          />
        </div>
      </div>

      {/* Mode 1: Original verbatim Chinese preserving .docx letter format */}
      {displayMode === 'original' && (
        <div className="space-y-1">
          {essay.type === 'paragraph' ? (
            <ChineseText
              text={{ zh: essay.sampleAnswer, pinyin: '', vi: '' }}
              hideControls
              zhClassName="text-base sm:text-lg leading-loose text-[#1E293B] whitespace-pre-wrap"
            />
          ) : (
            essay.sampleLines.map((line, idx) => (
              <ChineseText
                key={idx}
                text={{ zh: line.zh, pinyin: '', vi: '' }}
                hideControls
                zhClassName={`text-base sm:text-lg leading-relaxed text-[#1E293B] whitespace-pre-wrap ${
                  line.align === 'right' ? 'text-right font-semibold' : ''
                }`}
              />
            ))
          )}
          <div className="text-[11px] text-[#0F766E]/80 pt-1">
            Mẹo: Bấm vào từng chữ Hán để xem Pinyin, hoặc bấm <strong className="font-bold">🧩 Khung ghép</strong> để học theo khung dùng chung.
          </div>
        </div>
      )}

      {/* Mode 2: Parallel 4-Framework Template (clickable Pinyin + Vi toggle + 1-button recall) */}
      {displayMode === 'template' && templateVariant && (
        <div className="space-y-2.5">
          {/* Compact bar: Framework + Sibling info + 2 controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white/95 px-3 py-2 rounded-xl border border-[#DDD6FE]">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#7C3AED] text-white">
                {templateVariant.frameworkBadge}
              </span>
              {siblingLabels.length > 0 && (
                <span className="text-[11px] text-[#475569]">
                  Chung khung với: <strong className="text-[#5B21B6]">{siblingLabels.join(' · ')}</strong>
                </span>
              )}
              {onOpenFrameworkGroup && (
                <button
                  type="button"
                  onClick={() => onOpenFrameworkGroup(templateVariant.frameworkId)}
                  className="text-[11px] font-bold text-[#6D28D9] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <span>Xem cả cụm Khung {templateVariant.frameworkId}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowTemplateVi((v) => !v)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex items-center gap-1 cursor-pointer ${
                  showTemplateVi
                    ? 'bg-[#D97706] text-white border-[#D97706]'
                    : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                }`}
              >
                <Languages className="w-3 h-3" />
                <span>{showTemplateVi ? 'Ẩn dịch Việt' : '译 Dịch Việt'}</span>
              </button>

              <button
                type="button"
                onClick={cycleMaskMode}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex items-center gap-1 cursor-pointer ${
                  maskKind
                    ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                    : 'bg-white text-[#475569] border-[#CBD5E1] hover:bg-slate-50'
                }`}
                title="Bấm xoay vòng: Che khung chung → Che dữ kiện đề → Hiện hết"
              >
                <EyeOff className="w-3 h-3" />
                <span>
                  {maskKind === 'shared'
                    ? 'Đang che khung chung'
                    : maskKind === 'prompt'
                      ? 'Đang che dữ kiện đề'
                      : 'Che tự nhẩm'}
                </span>
              </button>
            </div>
          </div>

          <TemplateColorLegend />

          <div className="p-3.5 rounded-xl bg-white border-2 border-[#DDD6FE] space-y-2">
            {templateVariant.lines.map((line, idx) => {
              const lineZh = line.segments.map((s) => s.text).join('');
              return (
                <div
                  key={idx}
                  className={
                    showTemplateVi
                      ? 'pb-2 border-b border-[#F1F5F9] last:border-b-0 last:pb-0'
                      : ''
                  }
                >
                  <ChineseText
                    text={{ zh: lineZh, pinyin: '', vi: line.vi }}
                    coloredSpans={toColoredSpans(line.segments, maskKind)}
                    forceShowVi={showTemplateVi}
                    hideControls
                    compact
                    zhClassName={`text-base sm:text-lg leading-loose text-[#1E293B] whitespace-pre-wrap ${
                      line.align === 'right' ? 'text-right font-semibold' : ''
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 3: Sentence / Paragraph bilingual alignment */}
      {displayMode === 'bilingual' && (
        <div className="space-y-2.5">
          {essay.sampleLines.map((line, idx) => (
            <div
              key={idx}
              className={`rounded-xl bg-white/85 border border-[#CCFBF1] px-3.5 py-2.5 space-y-1 ${
                line.align === 'right' ? 'text-right bg-[#F8FAFC]/90' : ''
              }`}
            >
              <ChineseText
                text={{ zh: line.zh, pinyin: '', vi: '' }}
                hideControls
                compact
                zhClassName={`text-base leading-relaxed text-[#1E293B] whitespace-pre-wrap ${
                  line.align === 'right' ? 'text-right font-semibold' : ''
                }`}
              />
              <div
                className={`text-xs sm:text-sm text-[#0F766E] font-medium leading-relaxed ${
                  line.align === 'right' ? 'text-right' : ''
                }`}
              >
                {line.vi}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mode 4: Vietnamese only for reverse translation recall */}
      {displayMode === 'vi_only' && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold text-[#B45309] bg-[#FEF3C7]/80 border border-[#FDE68A] px-3 py-1.5 rounded-xl">
            Chế độ tự dịch ngược (Việt → Trung): Đọc bản dịch tiếng Việt bên dưới và gõ lại bài tiếng Trung vào Bảng gõ kế bên để kiểm tra mức độ thuộc lòng!
          </div>
          <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2">
            {essay.type === 'paragraph' ? (
              <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed indent-6">
                {essay.sampleLines.map((l) => l.vi).join(' ')}
              </p>
            ) : (
              essay.sampleLines.map((line, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-base text-[#1E293B] leading-relaxed ${
                    line.align === 'right' ? 'text-right font-semibold text-[#0F766E]' : ''
                  }`}
                >
                  {line.vi}
                </p>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
