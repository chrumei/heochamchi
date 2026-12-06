import React, { useState, useEffect } from 'react';
import { Keyboard, Columns, Rows, Copy, Check, Trash2, X } from 'lucide-react';
import { useStudy } from '../context/StudyContext';

const STORAGE_KEY = 'bemy_writing2_typing_pad_v1';

const QUICK_PHRASES = [
  '尊敬的……：',
  '您好！',
  '贵司来函收悉，',
  '特此致函，',
  '兹报实盘如下：',
  '鉴于以上原因，',
  '如蒙俯允，不胜感激。',
  '烦请速复！',
  '顺颂商祺！',
  '此致\n敬礼！',
];

export function countHanzi(text: string): number {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export const TypingPad: React.FC = () => {
  const { setWhiteboardOpen, splitMode, setSplitMode } = useStudy();
  const [text, setText] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [fontSize, setFontSize] = useState<number>(17);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, text);
    } catch {
      // ignore storage error
    }
  }, [text]);

  const hanziCount = countHanzi(text);
  const nonSpaceCount = text.replace(/\s+/g, '').length;

  const insertPhrase = (phrase: string) => {
    setText((prev) => (prev ? `${prev}${prev.endsWith('\n') ? '' : ' '}${phrase}` : phrase));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl border border-[#EAE6DF] shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#F0FDFA] border-b border-[#CCFBF1]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0D9488] text-white flex items-center justify-center">
            <Keyboard className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <div className="text-xs font-extrabold text-[#1E293B]">Bảng gõ luyện thi máy</div>
            <div className="text-[10px] text-[#0F766E] font-medium">Tự động lưu · Đếm chữ Hán</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Font size */}
          <div className="flex items-center bg-white rounded-lg border border-[#CCFBF1] p-0.5 text-[11px] font-bold">
            {[15, 17, 20].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`px-1.5 py-0.5 rounded cursor-pointer ${
                  fontSize === sz ? 'bg-[#0D9488] text-white' : 'text-[#475569] hover:bg-slate-50'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSplitMode(splitMode === 'horizontal' ? 'vertical' : 'horizontal')}
            className="min-h-[32px] px-2 rounded-lg bg-white border border-[#CCFBF1] text-[#475569] hover:bg-slate-50 text-xs font-bold flex items-center gap-1 cursor-pointer"
            title="Đổi kiểu chia đôi màn hình"
          >
            {splitMode === 'horizontal' ? <Rows className="w-3.5 h-3.5" /> : <Columns className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[32px] px-2 rounded-lg bg-white border border-[#CCFBF1] text-[#0F766E] hover:bg-[#CCFBF1]/40 text-xs font-bold flex items-center gap-1 cursor-pointer"
            title="Sao chép nội dung"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setText('')}
            className="min-h-[32px] px-2 rounded-lg bg-white border border-[#FECACA] text-[#DC2626] hover:bg-[#FEF2F2] text-xs font-bold flex items-center gap-1 cursor-pointer"
            title="Xóa hết"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setWhiteboardOpen(false)}
            className="min-h-[32px] px-2 rounded-lg bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 cursor-pointer"
            title="Đóng bảng gõ"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick phrase bar */}
      <div className="px-3 py-2 bg-[#FAF8F5] border-b border-[#EAE6DF] flex items-center gap-1.5 overflow-x-auto">
        <span className="text-[10px] font-bold text-[#64748B] shrink-0">Chèn nhanh:</span>
        {QUICK_PHRASES.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => insertPhrase(p)}
            className="px-2 py-1 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#0D9488] text-[11px] font-zh text-[#1E293B] whitespace-nowrap cursor-pointer shrink-0"
          >
            {p.replace('\n', ' ')}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Gõ đoạn văn (80–100 chữ) hoặc bức thư (≥200 chữ) bằng tiếng Trung tại đây để luyện thi máy..."
        style={{ fontSize: `${fontSize}px` }}
        className="flex-1 w-full p-4 font-zh leading-relaxed text-[#1E293B] bg-white resize-none focus:outline-none"
      />

      {/* Footer stats */}
      <div className="px-3 py-2 bg-[#F8FAFC] border-t border-[#EAE6DF] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-[#1E293B]">
            Số chữ Hán: <span className="text-[#0D9488] text-sm">{hanziCount}</span>
          </span>
          <span className="text-[#64748B]">Tổng ký tự: {nonSpaceCount}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold">
          <span
            className={`px-2 py-0.5 rounded-full ${
              hanziCount >= 80 && hanziCount <= 115
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-slate-100 text-[#64748B]'
            }`}
          >
            成段: 80–100字
          </span>
          <span
            className={`px-2 py-0.5 rounded-full ${
              hanziCount >= 200 ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-slate-100 text-[#64748B]'
            }`}
          >
            书信: ≥200字
          </span>
        </div>
      </div>
    </div>
  );
};
