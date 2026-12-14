export type ChapterId = 1 | 2 | 3 | 4;

export interface BilingualText {
  zh: string;
  pinyin: string;
  vi: string;
  hybrid?: string;
}

export interface TheoryQuickAnchorLine {
  label: BilingualText;
  formula: BilingualText;
}

export interface TheorySymmetricCard {
  id: string;
  tag?: string;
  title: BilingualText;
  core: BilingualText;
  example?: BilingualText;
  tone?: 'neutral' | 'positive' | 'negative' | 'accent';
}

export interface TheoryGroup {
  id: string;
  code?: string;
  title: BilingualText;
  countTag?: { zh: string; vi: string };
  items: TheorySymmetricCard[];
}

export interface TheoryChecklistItem {
  id: string;
  label: BilingualText;
  detail: BilingualText;
  example?: BilingualText;
}

export interface TheoryBlock {
  id: string;
  code?: string;
  pageTag?: string;
  title: BilingualText;
  badge?: { zh: string; vi: string };
  definition?: BilingualText;
  cards?: TheorySymmetricCard[];
  columns?: 2 | 3;
  groups?: TheoryGroup[];
  checklist?: {
    title: BilingualText;
    items: TheoryChecklistItem[];
  };
  effect?: BilingualText;
  trap?: BilingualText;
}

export interface StructuredTheory {
  quickAnchor?: {
    title: BilingualText;
    lines: TheoryQuickAnchorLine[];
  };
  blocks: TheoryBlock[];
}

export interface ConfusionComparisonItem {
  id: string;
  chapter: ChapterId;
  sectionCode: string;
  pageTag: string;
  category: 'theory' | 'exercise';
  pairTitle: BilingualText;
  whyConfused: BilingualText;
  keyDistinction: BilingualText;
  examTrapExample: BilingualText;
}

export interface TableData {
  headers: BilingualText[];
  rows: BilingualText[][];
}

export interface ComparisonData {
  leftTitle: BilingualText;
  rightTitle: BilingualText;
  rows: [BilingualText, BilingualText][];
}

export type TheoryVisualType = 'tones' | 'syllable' | 'strokes';

export interface TheorySection {
  id: string;
  pageTag?: string;
  title: BilingualText;
  summary: BilingualText;
  points: BilingualText[];
  examples?: BilingualText[];
  table?: TableData;
  comparison?: ComparisonData;
  visualType?: TheoryVisualType;
  examTrap?: BilingualText; // "Bẫy đề thi" highlight box
  structured?: StructuredTheory;
}

export interface MindmapNode {
  id: string;
  label: BilingualText;
  detail?: BilingualText;
  examples?: BilingualText[];
  children?: MindmapNode[];
}

export interface ChapterTheory {
  chapter: ChapterId;
  title: BilingualText;
  subtitle: BilingualText;
  weightTag: string; // e.g., "重点章节" for Ch 2 & Ch 4
  colorScheme: {
    bg: string;
    border: string;
    accent: string;
    badgeBg: string;
    badgeText: string;
  };
  sections: TheorySection[];
  mindmap: MindmapNode;
}

export type QuestionType = 'tf' | 'abcd' | 'fill' | 'stroke' | 'essay';

export interface BaseQuestion {
  id: string;
  chapter: ChapterId;
  type: QuestionType;
  source: 'textbook' | 'supplement' | 'midterm';
  pageTag?: string; // e.g., "P.65" or "期中 Đề 1"
  prompt: BilingualText;
  explanation?: BilingualText;
}

export interface TFQuestion extends BaseQuestion {
  type: 'tf';
  answer: boolean;
}

export interface ABCDQuestion extends BaseQuestion {
  type: 'abcd';
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: BilingualText;
  }[];
  answer: 'A' | 'B' | 'C' | 'D';
}

export interface FillQuestion extends BaseQuestion {
  type: 'fill';
  acceptedAnswers: string[]; // supports multiple valid phrasings/semicolon-separated blanks
  displayAnswer: BilingualText;
}

export interface StrokeQuestion extends BaseQuestion {
  type: 'stroke';
  targetChar: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: BilingualText;
  }[];
  answer: 'A' | 'B' | 'C' | 'D';
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  keywords: BilingualText[];
  sampleAnswer: BilingualText;
}

export type AnyQuestion =
  | TFQuestion
  | ABCDQuestion
  | FillQuestion
  | StrokeQuestion
  | EssayQuestion;

export interface MockExam {
  id: number; // 1..10
  title: BilingualText;
  description: BilingualText;
  mcQuestionIds: string[]; // exactly 30 questions (heavy on Ch 2 & Ch 4)
  essayQuestionIds: string[]; // 3 short essay questions
}

export interface ExamAttemptRecord {
  examId: number;
  score: number; // out of 30 for MC
  totalMc: number;
  essaySelfScore: number; // self-evaluated 0..10
  completedAt: string;
  durationUsedSeconds: number;
  wrongIds: string[];
}

export interface StudyProgress {
  completedTheorySections: string[];
  answeredCorrectIds: string[];
  mistakeIds: string[];
  examHistory: Record<number, ExamAttemptRecord>;
}
