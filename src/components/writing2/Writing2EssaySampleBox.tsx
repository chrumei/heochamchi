import React, { useState } from 'react';
import { FileText, Languages, ArrowLeftRight, BookOpen } from 'lucide-react';
import { Writing2EssayPrompt } from '../../types/writing2';
import { ChineseText } from '../ChineseText';
import { countHanzi } from '../TypingPad';

export type EssaySampleDisplayMode = 'original' | 'bilingual' | 'vi_only';

interface Writing2EssaySampleBoxProps {
  essay: Writing2EssayPrompt;
  titleLabel?: string;
}

export const Writing2EssaySampleBox: React.FC<Writing2EssaySampleBoxProps> = ({
  essay,
  titleLabel,
}) => {
  const [displayMode, setDisplayMode] = useState<EssaySampleDisplayMode>('original');
  const hanziCount = countHanzi(essay.sampleAnswer);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#F0FDFA] border-2 border-[#5EEAD4] space-y-3">
      {/* Header + 3-mode translation switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#99F6E4]/70">
        <div className="text-xs font-extrabold text-[#0F766E] flex items-center gap-1.5">
          <FileText className="w-4 h-4 shrink-0" />
          <span>
            {titleLabel ||
              `范文原文 · Bài làm mẫu nguyên văn (${hanziCount} chữ Hán)`}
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
            <span>译文 Tự dịch Việt → Trung</span>
          </button>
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
            Mẹo: Bấm vào từng chữ Hán để xem Pinyin, hoặc chuyển sang <strong className="font-bold">对照 Dịch từng đoạn</strong> để học từng câu cố định.
          </div>
        </div>
      )}

      {/* Mode 2: Sentence / Paragraph bilingual alignment */}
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

      {/* Mode 3: Vietnamese only for reverse translation recall */}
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
