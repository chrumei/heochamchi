import React, { useEffect, useRef } from 'react';
import HanziWriter from 'hanzi-writer';
import { Play } from 'lucide-react';

interface StrokeAnimationProps {
  character: string;
  size?: number;
}

export const StrokeAnimation: React.FC<StrokeAnimationProps> = ({ character, size = 128 }) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  useEffect(() => {
    if (!targetRef.current || !character) return;
    targetRef.current.innerHTML = '';

    const writer = HanziWriter.create(targetRef.current, character, {
      width: size,
      height: size,
      padding: 8,
      showOutline: true,
      strokeAnimationSpeed: 1.4,
      delayBetweenStrokes: 220,
      strokeColor: '#E11D48',
      outlineColor: '#CBD5E1',
      radicalColor: '#4F46E5',
    });
    writerRef.current = writer;
    writer.animateCharacter();

    return () => {
      if (targetRef.current) targetRef.current.innerHTML = '';
    };
  }, [character, size]);

  return (
    <div className="inline-flex flex-col items-center gap-2 p-3 rounded-2xl bg-[#FAF8F5] border border-[#EAE6DF]">
      <div
        ref={targetRef}
        className="bg-white rounded-xl border border-[#EAE6DF] shadow-2xs"
        style={{ width: size, height: size }}
      />
      <button
        type="button"
        onClick={() => writerRef.current?.animateCharacter()}
        className="min-h-[36px] px-3 py-1 rounded-lg bg-[#FFE4E6] text-[#E11D48] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#FECDD3] cursor-pointer"
      >
        <Play className="w-3.5 h-3.5" />
        <span className="font-zh">重播笔顺</span>
      </button>
    </div>
  );
};
