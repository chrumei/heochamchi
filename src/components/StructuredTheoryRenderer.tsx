import React from 'react';
import {
  Zap,
  Eye,
  EyeOff,
  Sparkles,
  AlertTriangle,
  CheckSquare,
} from 'lucide-react';
import {
  BilingualText,
  StructuredTheory,
  TheoryBlock,
  TheorySymmetricCard,
} from '../types/study';
import { ChineseText } from './ChineseText';
import { CopyButton } from './CopyButton';
import { formatTheoryBlockCopy } from '../utils/copyFormatters';

export type TheoryLanguageMode = 'hybrid' | 'zh';

interface TheoryTextProps {
  text: BilingualText;
  mode: TheoryLanguageMode;
  zhClassName?: string;
  compact?: boolean;
  highlightKeyTerms?: boolean;
}

export const TheoryText: React.FC<TheoryTextProps> = ({
  text,
  mode,
  zhClassName = 'text-sm text-[#1E293B] leading-relaxed',
  compact = true,
  highlightKeyTerms = true,
}) => {
  if (mode === 'hybrid') {
    const hybridStr = text.hybrid || text.vi || text.zh;
    return (
      <ChineseText
        text={{ zh: hybridStr, pinyin: text.pinyin, vi: text.vi }}
        zhClassName={zhClassName}
        compact={compact}
        hideControls
        highlightKeyTerms={highlightKeyTerms}
      />
    );
  }

  return (
    <ChineseText
      text={text}
      zhClassName={zhClassName}
      compact={compact}
      highlightKeyTerms={highlightKeyTerms}
    />
  );
};

/** Collect every revealable ID inside a StructuredTheory for progress tracking & Reveal All */
export function collectStructuredRecallIds(sectionId: string, structured: StructuredTheory): string[] {
  const ids: string[] = [];
  if (structured.quickAnchor) {
    structured.quickAnchor.lines.forEach((_, idx) => {
      ids.push(`${sectionId}-qa-${idx}`);
    });
  }
  structured.blocks.forEach((block) => {
    if (block.definition) ids.push(`${block.id}-def`);
    block.cards?.forEach((c) => ids.push(c.id));
    block.groups?.forEach((g) => {
      g.items.forEach((it) => ids.push(it.id));
    });
    block.checklist?.items.forEach((it) => ids.push(it.id));
    if (block.effect) ids.push(`${block.id}-eff`);
    if (block.trap) ids.push(`${block.id}-trap`);
  });
  return ids;
}

const TONE_CARD_CLASSES: Record<NonNullable<TheorySymmetricCard['tone']>, string> = {
  neutral: 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]',
  positive: 'bg-[#F0FDF4]/60 border-[#BBF7D0] hover:border-[#86EFAC]',
  negative: 'bg-[#FFF1F2]/60 border-[#FECDD3] hover:border-[#FDA4AF]',
  accent: 'bg-[#FFFBEB]/65 border-[#FDE68A] hover:border-[#FCD34D]',
};

interface RevealMaskProps {
  label?: string;
  onReveal: () => void;
}

const RevealMask: React.FC<RevealMaskProps> = ({
  label = 'Nhấn để kiểm tra · 点击查看',
  onReveal,
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onReveal();
    }}
    className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#93C5FD] text-xs font-semibold text-[#64748B] hover:text-[#2B4C7E] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
  >
    <Eye className="w-3.5 h-3.5 shrink-0" />
    <span>{label}</span>
  </button>
);

interface SymmetricCardViewProps {
  card: TheorySymmetricCard;
  mode: TheoryLanguageMode;
  accentColor: string;
  recallMode: boolean;
  isRevealed: boolean;
  onToggleReveal: (id: string) => void;
}

const SymmetricCardView: React.FC<SymmetricCardViewProps> = ({
  card,
  mode,
  accentColor,
  recallMode,
  isRevealed,
  onToggleReveal,
}) => {
  const showBody = !recallMode || isRevealed;
  const toneCls = TONE_CARD_CLASSES[card.tone || 'neutral'];

  return (
    <div
      onClick={recallMode ? () => onToggleReveal(card.id) : undefined}
      className={`rounded-2xl border p-3.5 transition-all flex flex-col justify-between gap-2 ${toneCls} ${
        recallMode ? 'cursor-pointer select-none' : ''
      }`}
    >
      {/* Card Cue Header (Always visible) */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0 flex-1">
          {card.tag && (
            <span
              className="px-2 py-0.5 rounded-lg text-[11px] font-extrabold text-white shrink-0 mt-0.5"
              style={{ backgroundColor: accentColor }}
            >
              {card.tag}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <TheoryText
              text={card.title}
              mode={mode}
              zhClassName="text-sm font-extrabold text-[#1E293B] leading-snug"
              highlightKeyTerms={false}
            />
          </div>
        </div>
        {recallMode && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleReveal(card.id);
            }}
            aria-label={isRevealed ? 'Ẩn lại' : 'Hiện đáp án'}
            className="p-1 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-slate-100 shrink-0 cursor-pointer"
          >
            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Card Body (Masked in recallMode until tapped) */}
      {showBody ? (
        <div className="space-y-1.5 pt-1 border-t border-[#F1F5F9]">
          <TheoryText
            text={card.core}
            mode={mode}
            zhClassName="text-xs sm:text-[13px] text-[#334155] leading-relaxed"
          />
          {card.example && (
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]/80 px-2.5 py-1.5">
              <TheoryText
                text={card.example}
                mode={mode}
                zhClassName="text-xs sm:text-[13px] font-medium text-[#1E293B] leading-relaxed"
                highlightKeyTerms={false}
              />
            </div>
          )}
        </div>
      ) : (
        <RevealMask onReveal={() => onToggleReveal(card.id)} />
      )}
    </div>
  );
};

interface StructuredTheoryRendererProps {
  sectionId: string;
  structured: StructuredTheory;
  mode: TheoryLanguageMode;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  whiteboardOpen: boolean;
  recallMode: boolean;
  revealedIds: Record<string, boolean>;
  onToggleReveal: (id: string) => void;
}

export const StructuredTheoryRenderer: React.FC<StructuredTheoryRendererProps> = ({
  sectionId,
  structured,
  mode,
  accentColor,
  badgeBg,
  badgeText,
  whiteboardOpen,
  recallMode,
  revealedIds,
  onToggleReveal,
}) => {
  const renderBlock = (block: TheoryBlock) => {
    const defId = `${block.id}-def`;
    const effId = `${block.id}-eff`;
    const trapId = `${block.id}-trap`;

    const gridColsClass =
      block.columns === 3 && !whiteboardOpen
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2';

    return (
      <div
        id={block.id}
        key={block.id}
        className="rounded-2xl border border-[#E2E8F0] bg-[#FCFDFD] p-3.5 sm:p-4 space-y-3 scroll-mt-20"
      >
        {/* Block Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]/80">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {block.code && (
              <span
                className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold shrink-0"
                style={{ backgroundColor: badgeBg, color: badgeText }}
              >
                {block.code}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <TheoryText
                text={block.title}
                mode={mode}
                zhClassName="text-base sm:text-lg font-extrabold text-[#1E293B]"
                highlightKeyTerms={false}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {block.pageTag && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                {block.pageTag}
              </span>
            )}
            {block.badge && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0]">
                {mode === 'hybrid' ? block.badge.vi : block.badge.zh}
              </span>
            )}
            <CopyButton
              compact
              getText={() => formatTheoryBlockCopy(block, mode)}
              title="Copy toàn bộ mục này"
            />
          </div>
        </div>

        {/* One-line Definition */}
        {block.definition && (
          <div
            onClick={recallMode ? () => onToggleReveal(defId) : undefined}
            className={`pl-3 border-l-3 py-0.5 ${recallMode ? 'cursor-pointer' : ''}`}
            style={{ borderColor: accentColor }}
          >
            {!recallMode || revealedIds[defId] ? (
              <TheoryText
                text={block.definition}
                mode={mode}
                zhClassName="text-xs sm:text-sm font-medium text-[#334155] leading-relaxed"
              />
            ) : (
              <RevealMask
                label={mode === 'hybrid' ? 'Nhấn để kiểm tra định nghĩa' : '点击查看定义'}
                onReveal={() => onToggleReveal(defId)}
              />
            )}
          </div>
        )}

        {/* Symmetric Cards Grid */}
        {block.cards && block.cards.length > 0 && (
          <div className={`grid gap-2.5 ${gridColsClass}`}>
            {block.cards.map((card) => (
              <SymmetricCardView
                key={card.id}
                card={card}
                mode={mode}
                accentColor={accentColor}
                recallMode={recallMode}
                isRevealed={Boolean(revealedIds[card.id])}
                onToggleReveal={onToggleReveal}
              />
            ))}
          </div>
        )}

        {/* Nested Symmetric Groups (e.g. a/b/c for 同义词辨析) */}
        {block.groups && block.groups.length > 0 && (
          <div className="space-y-3">
            {block.groups.map((grp) => (
              <div
                key={grp.id}
                className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    {grp.code && (
                      <span className="px-2 py-0.5 rounded-md text-xs font-extrabold bg-[#1E293B] text-white shrink-0">
                        {grp.code}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <TheoryText
                        text={grp.title}
                        mode={mode}
                        zhClassName="text-sm font-extrabold text-[#1E293B]"
                        highlightKeyTerms={false}
                      />
                    </div>
                  </div>
                  {grp.countTag && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white border border-[#E2E8F0] text-[#475569] shrink-0">
                      {mode === 'hybrid' ? grp.countTag.vi : grp.countTag.zh}
                    </span>
                  )}
                </div>

                <div
                  className={`grid gap-2.5 ${
                    grp.items.length === 3 && !whiteboardOpen
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {grp.items.map((item) => (
                    <SymmetricCardView
                      key={item.id}
                      card={item}
                      mode={mode}
                      accentColor={accentColor}
                      recallMode={recallMode}
                      isRevealed={Boolean(revealedIds[item.id])}
                      onToggleReveal={onToggleReveal}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Condition Checklist (e.g. 3 điều kiện cấu thành 反义词) */}
        {block.checklist && (
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#2B4C7E]">
              <CheckSquare className="w-4 h-4 shrink-0" />
              <div className="flex-1 min-w-0">
                <TheoryText
                  text={block.checklist.title}
                  mode={mode}
                  zhClassName="text-xs sm:text-sm font-extrabold text-[#2B4C7E]"
                  highlightKeyTerms={false}
                />
              </div>
            </div>

            <div className="space-y-2">
              {block.checklist.items.map((item) => {
                const showDetail = !recallMode || Boolean(revealedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    onClick={recallMode ? () => onToggleReveal(item.id) : undefined}
                    className={`rounded-xl bg-white border border-[#E2E8F0] p-2.5 sm:p-3 space-y-1.5 ${
                      recallMode ? 'cursor-pointer hover:border-[#CBD5E1]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <TheoryText
                          text={item.label}
                          mode={mode}
                          zhClassName="text-xs sm:text-sm font-bold text-[#1E293B]"
                        />
                      </div>
                      {recallMode && (
                        <span className="text-[#64748B] shrink-0">
                          {showDetail ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </span>
                      )}
                    </div>

                    {showDetail ? (
                      <div className="space-y-1 pt-1 border-t border-[#F1F5F9]">
                        <TheoryText
                          text={item.detail}
                          mode={mode}
                          zhClassName="text-xs sm:text-[13px] text-[#475569]"
                        />
                        {item.example && (
                          <div className="rounded-lg bg-[#F8FAFC] px-2.5 py-1 border border-[#E2E8F0]/70">
                            <TheoryText
                              text={item.example}
                              mode={mode}
                              zhClassName="text-xs sm:text-[13px] font-medium text-[#1E293B]"
                              highlightKeyTerms={false}
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <RevealMask onReveal={() => onToggleReveal(item.id)} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Effect / Usage Callout (作用) */}
        {block.effect && (
          <div
            onClick={recallMode ? () => onToggleReveal(effId) : undefined}
            className={`rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-2.5 sm:p-3 flex items-start gap-2 ${
              recallMode ? 'cursor-pointer' : ''
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              {!recallMode || revealedIds[effId] ? (
                <TheoryText
                  text={block.effect}
                  mode={mode}
                  zhClassName="text-xs sm:text-[13px] font-medium text-[#0F766E]"
                />
              ) : (
                <RevealMask
                  label={mode === 'hybrid' ? 'Nhấn để kiểm tra Tác dụng (作用)' : '点击查看作用'}
                  onReveal={() => onToggleReveal(effId)}
                />
              )}
            </div>
          </div>
        )}

        {/* Block-level Trap */}
        {block.trap && (
          <div
            onClick={recallMode ? () => onToggleReveal(trapId) : undefined}
            className={`rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-2.5 sm:p-3 flex items-start gap-2 ${
              recallMode ? 'cursor-pointer' : ''
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              {!recallMode || revealedIds[trapId] ? (
                <TheoryText
                  text={block.trap}
                  mode={mode}
                  zhClassName="text-xs sm:text-[13px] font-medium text-[#78350F]"
                />
              ) : (
                <RevealMask
                  label={mode === 'hybrid' ? 'Nhấn để kiểm tra Bẫy đề thi' : '点击查看易错提醒'}
                  onReveal={() => onToggleReveal(trapId)}
                />
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* 10-Second Quick Memory Frame */}
      {structured.quickAnchor && (
        <div
          className="rounded-2xl border-2 p-3.5 sm:p-4 space-y-2.5"
          style={{
            backgroundColor: badgeBg + '45',
            borderColor: accentColor + '55',
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              <Zap className="w-3.5 h-3.5" />
            </span>
            <div className="flex-1 min-w-0">
              <TheoryText
                text={structured.quickAnchor.title}
                mode={mode}
                zhClassName="text-xs sm:text-sm font-extrabold text-[#1E293B]"
                highlightKeyTerms={false}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            {structured.quickAnchor.lines.map((line, idx) => {
              const qaId = `${sectionId}-qa-${idx}`;
              const showFormula = !recallMode || Boolean(revealedIds[qaId]);
              return (
                <div
                  key={qaId}
                  onClick={recallMode ? () => onToggleReveal(qaId) : undefined}
                  className={`rounded-xl bg-white/90 border border-[#E2E8F0] px-3 py-2 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 ${
                    recallMode ? 'cursor-pointer hover:border-[#CBD5E1]' : ''
                  }`}
                >
                  <div className="sm:w-36 shrink-0">
                    <TheoryText
                      text={line.label}
                      mode={mode}
                      zhClassName="text-xs font-extrabold text-[#2B4C7E]"
                      highlightKeyTerms={false}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    {showFormula ? (
                      <TheoryText
                        text={line.formula}
                        mode={mode}
                        zhClassName="text-xs sm:text-[13px] font-semibold text-[#1E293B]"
                      />
                    ) : (
                      <RevealMask
                        label={mode === 'hybrid' ? 'Tự nhẩm khung rồi bấm kiểm tra' : '自测公式 · 点击核对'}
                        onReveal={() => onToggleReveal(qaId)}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Symmetric Sub-blocks */}
      <div className="space-y-3.5">{structured.blocks.map(renderBlock)}</div>
    </div>
  );
};
