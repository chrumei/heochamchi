import { BilingualText, MindmapNode } from './study';

export interface Writing2VocabExample {
  zh: string;
  vi: string;
}

export interface Writing2VocabItem {
  word: string;
  pinyin: string;
  pos: string;
  vi: string;
  example: Writing2VocabExample;
  /** True when the word is an extra high-frequency exercise/collocation item outside ★ 生词表 */
  isExtra?: boolean;
}

export interface Writing2CollocationItem {
  left: string;
  right: string;
  phrase: string;
  vi: string;
  note?: string;
}

export interface Writing2LessonTheory {
  lesson: number;
  title: BilingualText;
  subtitle: BilingualText;
  examScope: 'mc_only' | 'mc_and_essay';
  summary: BilingualText;
  structureSteps: BilingualText[];
  keyPatterns: {
    pattern: BilingualText;
    boldTerms?: string[];
    examples: BilingualText[];
  }[];
  formalVsCasual: {
    casual: BilingualText;
    formal: BilingualText;
  }[];
  commonPitfalls: BilingualText[];
  vocab: Writing2VocabItem[];
  collocations: Writing2CollocationItem[];
  mindmap: MindmapNode;
}

export type Writing2MCCategory =
  | 'theory'
  | 'vocab_fill'
  | 'collocation'
  | 'formal_rewrite'
  | 'sentence_order';

export interface Writing2OrderDetails {
  sentences: { text: string; vi: string }[];
  keywordChain: string;
  storyTip: string;
}

export interface Writing2MCQuestion {
  id: string;
  lesson: number;
  category: Writing2MCCategory;
  sourceRef: string;
  prompt: BilingualText;
  options: { key: string; text: BilingualText }[];
  answer: string;
  explanation: BilingualText;
  orderDetails?: Writing2OrderDetails;
}

export interface Writing2EssayLine {
  zh: string;
  vi: string;
  align?: 'left' | 'right';
}

export interface Writing2EssayPrompt {
  id: string;
  lesson: number;
  lessonTitle: string;
  type: 'paragraph' | 'letter';
  sourceRef: string;
  prompt: string;
  promptVi: string;
  sampleAnswer: string;
  sampleLines: Writing2EssayLine[];
  viHint: string;
  minChars: number;
  maxChars?: number;
  checklist: string[];
}

export interface Writing2MockExam {
  id: number;
  title: BilingualText;
  mcQuestionIds: string[];
  paragraphEssayId: string;
  letterEssayId: string;
}
