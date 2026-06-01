export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export type Difficulty = '하' | '중' | '상';

export interface Problem {
  id: string;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: Difficulty;
  isStarred: boolean;
  type: 'multiple' | 'short' | 'fillblank';
}

export interface FillBlankProblem {
  id: string;
  sentence: string;
  blank: string;
  answer: string;
  hint?: string;
}

export interface ConceptSummary {
  chapter: string;
  keyPoints: string[];
  summary: string;
}

export interface AnalysisResult {
  subject: Subject;
  topic: string;
  conceptSummary: ConceptSummary;
  generatedProblems: Problem[];
  fillBlankProblems: FillBlankProblem[];
}
