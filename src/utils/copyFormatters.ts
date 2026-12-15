import {
  BilingualText,
  ConfusionComparisonItem,
  TheoryBlock,
} from '../types/study';
import { Writing2LessonTheory } from '../types/writing2';

type LangMode = 'hybrid' | 'zh';

/** Pick the active string representation of a BilingualText for copying. */
export function pickBilingualCopy(text: BilingualText, mode: LangMode = 'hybrid'): string {
  if (mode === 'zh') {
    return text.vi && text.vi !== text.zh ? `${text.zh}\n(${text.vi})` : text.zh;
  }
  const primary = text.hybrid || text.zh;
  if (text.vi && !primary.includes(text.vi) && text.vi !== primary) {
    return `${primary} (${text.vi})`;
  }
  return primary;
}

/** Format a whole TheoryBlock (cards, groups, checklist, table, effect, trap) into clean plain text. */
export function formatTheoryBlockCopy(block: TheoryBlock, mode: LangMode): string {
  const lines: string[] = [];
  const header = block.code
    ? `${block.code} ${pickBilingualCopy(block.title, mode)}`
    : pickBilingualCopy(block.title, mode);
  lines.push(header);

  if (block.definition) {
    lines.push(`- Định nghĩa: ${pickBilingualCopy(block.definition, mode)}`);
  }

  block.cards?.forEach((c) => {
    const tagPrefix = c.tag ? `[${c.tag}] ` : '';
    lines.push(`• ${tagPrefix}${pickBilingualCopy(c.title, mode)}: ${pickBilingualCopy(c.core, mode)}`);
    if (c.example) {
      lines.push(`  ${pickBilingualCopy(c.example, mode)}`);
    }
  });

  block.groups?.forEach((g) => {
    lines.push(`▸ ${g.code ? `${g.code} ` : ''}${pickBilingualCopy(g.title, mode)}`);
    g.items.forEach((it) => {
      lines.push(`  • ${it.tag ? `[${it.tag}] ` : ''}${pickBilingualCopy(it.title, mode)}: ${pickBilingualCopy(it.core, mode)}`);
      if (it.example) lines.push(`    ${pickBilingualCopy(it.example, mode)}`);
    });
  });

  if (block.checklist) {
    lines.push(`▸ ${pickBilingualCopy(block.checklist.title, mode)}`);
    block.checklist.items.forEach((it) => {
      lines.push(`  - ${pickBilingualCopy(it.label, mode)}: ${pickBilingualCopy(it.detail, mode)}`);
      if (it.example) lines.push(`    ${pickBilingualCopy(it.example, mode)}`);
    });
  }

  if (block.effect) {
    lines.push(`★ Tác dụng: ${pickBilingualCopy(block.effect, mode)}`);
  }
  if (block.trap) {
    lines.push(`⚠ Bẫy thi: ${pickBilingualCopy(block.trap, mode)}`);
  }

  return lines.join('\n');
}

/** Format a Subject 1 ConfusionComparisonItem into clean plain text. */
export function formatConfusionComparisonCopy(
  item: ConfusionComparisonItem,
  mode: LangMode
): string {
  return [
    `[${item.sectionCode} · ${item.pageTag}] ${pickBilingualCopy(item.pairTitle, mode)}`,
    `• Vì sao dễ nhầm: ${pickBilingualCopy(item.whyConfused, mode)}`,
    `• Chốt phân biệt: ${pickBilingualCopy(item.keyDistinction, mode)}`,
    `• Ví dụ bẫy: ${pickBilingualCopy(item.examTrapExample, mode)}`,
  ].join('\n');
}

/** Format an MCQ prompt + options (+ optional answer/explanation) into clean plain text. */
export function formatQuestionCopy(opts: {
  prompt: BilingualText;
  options?: { key: string; text: BilingualText }[];
  answerLabel?: string;
  explanation?: BilingualText;
  includeVi?: boolean;
}): string {
  const { prompt, options, answerLabel, explanation, includeVi = true } = opts;
  const lines: string[] = [prompt.zh];
  if (includeVi && prompt.vi) lines.push(`(${prompt.vi})`);

  options?.forEach((o) => {
    const line = `${o.key}. ${o.text.zh}${includeVi && o.text.vi && o.text.vi !== o.text.zh ? ` (${o.text.vi})` : ''}`;
    lines.push(line);
  });

  if (answerLabel) {
    lines.push(`→ Đáp án: ${answerLabel}`);
  }
  if (explanation) {
    lines.push(`Giải thích: ${explanation.zh}${includeVi && explanation.vi ? ` (${explanation.vi})` : ''}`);
  }
  return lines.join('\n');
}

/** Format the currently active Writing 2 MC lesson tab content cleanly. */
export function formatWriting2LessonTabCopy(
  lesson: Writing2LessonTheory,
  skill: 'theory' | 'vocab' | 'patterns' | 'rewrite' | 'order',
  orderQuestions: { sourceRef: string; orderDetails?: { sentences: { text: string; vi: string }[]; keywordChain: string; storyTip: string } }[]
): string {
  const lines: string[] = [`${lesson.title.zh} (${lesson.title.vi})`];

  if (skill === 'theory') {
    lines.push(lesson.summary.zh);
    if (lesson.summary.vi) lines.push(lesson.summary.vi);
    lesson.structureSteps.forEach((s) => {
      lines.push(`- ${s.zh}${s.vi ? ` (${s.vi})` : ''}`);
    });
    if (lesson.commonPitfalls.length > 0) {
      lines.push('Lưu ý:');
      lesson.commonPitfalls.forEach((p) => lines.push(`! ${p.zh}${p.vi ? ` (${p.vi})` : ''}`));
    }
  } else if (skill === 'vocab') {
    lines.push('【重点生词 · Từ vựng & Ví dụ】');
    lesson.vocab.forEach((v, idx) => {
      lines.push(`${idx + 1}. ${v.word} [${v.pinyin}] (${v.pos}) — ${v.vi}`);
      lines.push(`   VD: ${v.example.zh} (${v.example.vi})`);
    });
    if (lesson.collocations.length > 0) {
      lines.push('');
      lines.push('【词语搭配 · Kết hợp từ】');
      lesson.collocations.forEach((c, idx) => {
        lines.push(`${idx + 1}. ${c.left} + ${c.right} → ${c.phrase} (${c.vi})`);
      });
    }
  } else if (skill === 'patterns') {
    lesson.keyPatterns.forEach((kp) => {
      lines.push(`• ${kp.pattern.zh} — ${kp.pattern.vi}`);
      kp.examples.forEach((ex) => lines.push(`  ${ex.zh} (${ex.vi})`));
    });
  } else if (skill === 'rewrite') {
    lesson.formalVsCasual.forEach((pair, idx) => {
      lines.push(`${idx + 1}. ${pair.casual.zh} → ${pair.formal.zh}`);
    });
  } else if (skill === 'order') {
    orderQuestions.forEach((oq, idx) => {
      lines.push(`Đoạn ${idx + 1} (${oq.sourceRef}):`);
      oq.orderDetails?.sentences.forEach((s, sIdx) => {
        lines.push(`${sIdx + 1}. ${s.text}`);
      });
      if (oq.orderDetails?.keywordChain) {
        lines.push(`Từ khóa: ${oq.orderDetails.keywordChain}`);
      }
    });
  }

  return lines.join('\n');
}
