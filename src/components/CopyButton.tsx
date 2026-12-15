import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  getText: () => string;
  label?: string;
  copiedLabel?: string;
  title?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Copy arbitrary text to the clipboard with an iOS/Safari fallback and brief confirmation badge.
 */
export const CopyButton: React.FC<CopyButtonProps> = ({
  getText,
  label = 'Copy',
  copiedLabel = 'Đã copy',
  title = 'Sao chép nội dung',
  className = '',
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const content = getText().trim();
    if (!content) return;

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(content);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = content;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, content.length);
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={title}
      aria-label={title}
      className={`inline-flex items-center gap-1 rounded-lg border font-bold transition-colors cursor-pointer shrink-0 select-none ${
        compact ? 'min-h-[28px] px-2 py-0.5 text-[11px]' : 'min-h-[32px] px-2.5 py-1 text-xs'
      } ${
        copied
          ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
          : 'bg-white border-[#E2E8F0] text-[#475569] hover:text-[#1E293B] hover:bg-slate-50'
      } ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
      {label && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
};
