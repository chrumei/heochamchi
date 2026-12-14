import { BilingualText, StructuredTheory } from './study';

export type CommerceChapterId = 1 | 2 | 3;

export type CommerceCategory = 'basics' | 'analysis' | 'application';

export interface CommerceOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: BilingualText;
}

export interface CommerceQuestion {
  id: string;
  chapter: CommerceChapterId;
  category: CommerceCategory;
  pageRef: string;
  sourceRef: string;
  isMidtermOriginal?: boolean;
  midtermNumber?: number;
  prompt: BilingualText;
  options: CommerceOption[];
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: BilingualText;
}

export interface CommerceCaseItem {
  id: string;
  chapter: CommerceChapterId;
  pageTag: string;
  title: BilingualText;
  scenario: BilingualText;
  principle: BilingualText;
}

export interface CommerceConfusionItem {
  id: string;
  chapter: CommerceChapterId;
  pageTag: string;
  topicType: 'concept' | 'number' | 'culture';
  pairTitle: BilingualText;
  whyConfused: BilingualText;
  keyDistinction: BilingualText;
  examTrap: BilingualText;
}

export interface CommerceNumberFact {
  id: string;
  chapter: CommerceChapterId;
  pageTag: string;
  metric: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface CommerceChapterMeta {
  id: CommerceChapterId;
  title: BilingualText;
  pageRange: string;
  examWeightNote: string;
  structured: StructuredTheory;
}

export interface CommerceMockExam {
  id: string;
  title: BilingualText;
  subtitle: string;
  durationMinutes: number;
  isOriginalMidterm?: boolean;
  questionIds: string[];
}
