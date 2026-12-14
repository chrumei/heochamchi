import React from 'react';
import { ArrowLeftRight, ArrowUpDown, Columns2, Rows2 } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

interface SplitPaneControlsProps {
  accentBgClass?: string;
  borderClass?: string;
}

const PANEL_WIDTH_PRESETS = [35, 50, 65] as const;

/**
 * Shared quick controls for resizing, swapping, and rotating the split-screen study panel.
 */
export const SplitPaneControls: React.FC<SplitPaneControlsProps> = ({
  accentBgClass = 'bg-[#0D9488]',
  borderClass = 'border-[#E2E8F0]',
}) => {
  const {
    splitMode,
    setSplitMode,
    splitRatio,
    setSplitRatio,
    splitSwapped,
    setSplitSwapped,
  } = useStudy();

  const panelPercent = 100 - splitRatio;
  const isCustomRatio = !PANEL_WIDTH_PRESETS.includes(
    panelPercent as (typeof PANEL_WIDTH_PRESETS)[number]
  );

  return (
    <div className="flex items-center gap-1">
      {/* Quick width presets for the active side panel (drag divider for custom %) */}
      <div
        className={`flex items-center bg-white rounded-lg border ${borderClass} p-0.5 text-[11px] font-bold`}
        title="Độ rộng Bảng (hoặc kéo thanh giữa để chỉnh tự do)"
      >
        {PANEL_WIDTH_PRESETS.map((pct) => {
          const active = panelPercent === pct;
          return (
            <button
              key={pct}
              type="button"
              onClick={() => setSplitRatio(100 - pct)}
              className={`min-h-[26px] px-1.5 rounded cursor-pointer transition-colors ${
                active ? `${accentBgClass} text-white` : 'text-[#475569] hover:bg-slate-50'
              }`}
            >
              {pct}%
            </button>
          );
        })}
        {isCustomRatio && (
          <span className="px-1.5 text-[10px] font-bold text-[#0F766E]">
            {panelPercent}%
          </span>
        )}
      </div>

      {/* Swap sides: Left <-> Right (or Top <-> Bottom) */}
      <button
        type="button"
        onClick={() => setSplitSwapped((v) => !v)}
        className={`min-h-[32px] px-2 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
          splitSwapped
            ? `${accentBgClass} text-white border-transparent`
            : `bg-white ${borderClass} text-[#475569] hover:bg-slate-50`
        }`}
        title={
          splitMode === 'horizontal'
            ? 'Đảo bên Trái ⇄ Phải'
            : 'Đảo vị trí Trên ⇄ Dưới'
        }
      >
        {splitMode === 'horizontal' ? (
          <ArrowLeftRight className="w-3.5 h-3.5" />
        ) : (
          <ArrowUpDown className="w-3.5 h-3.5" />
        )}
        <span className="hidden sm:inline">Đảo bên</span>
      </button>

      {/* Split orientation toggle */}
      <button
        type="button"
        onClick={() => setSplitMode((m) => (m === 'horizontal' ? 'vertical' : 'horizontal'))}
        className={`min-h-[32px] px-2 rounded-lg bg-white border ${borderClass} text-[#475569] hover:bg-slate-50 text-xs font-bold flex items-center gap-1 cursor-pointer`}
        title="Đổi kiểu chia đôi màn hình (Trái-Phải / Trên-Dưới)"
      >
        {splitMode === 'horizontal' ? (
          <Rows2 className="w-3.5 h-3.5" />
        ) : (
          <Columns2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
};
