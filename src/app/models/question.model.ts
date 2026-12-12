export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';
export type Lang = 'en' | 'pt';
/** study = feedback imediato; exam = gabarito só no fim */
export type QuizMode = 'study' | 'exam';

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface QuestionOption {
  key: OptionKey;
  text: LocalizedText;
  /** Why this option is correct or incorrect in this stem. */
  why: LocalizedText;
  /** For distractors: what would need to change for this option to become correct. */
  howToMakeCorrect?: LocalizedText;
}

export interface Question {
  id: number;
  scenario: LocalizedText;
  stem: LocalizedText;
  options: QuestionOption[];
  /** Chaves corretas. Com mais de uma, a questão pede "selecione N": N = tamanho da lista. */
  correct: OptionKey[];
  /** Official-style summary rationale. */
  explanation: LocalizedText;
  /** Longer before/after narrative for study. */
  workedExample: LocalizedText;
  /** Exam pattern to memorize. */
  keyTakeaway: LocalizedText;
  domainHint: LocalizedText;
}

export interface AnswerRecord {
  questionId: number;
  selected: OptionKey[];
  correct: boolean;
}

export interface QuizStartOptions {
  mode: QuizMode;
  scenarioEn?: string | null;
  domainEn?: string | null;
  shuffle?: boolean;
  /** null/undefined = todas do pool filtrado */
  questionCount?: number | null;
  /** IDs fixos (ex.: só erros da última tentativa) */
  questionIds?: number[] | null;
}

export interface QuizSession {
  mode: QuizMode;
  scenarioFilter: string | null;
  domainFilter: string | null;
  questionIds: number[];
  currentIndex: number;
  answers: Record<number, OptionKey[]>;
  revealed: Record<number, boolean>;
  finished: boolean;
  startedAt: string;
  finishedAt: string | null;
  /** Ajuda em PT visível na sessão (enunciado/opções) */
  helpPt: boolean;
  /** Já gravado no histórico local nesta sessão */
  historySaved: boolean;
}

export interface AttemptItem {
  questionId: number;
  selected: OptionKey[];
  correctKeys: OptionKey[];
  isCorrect: boolean;
  scenarioEn: string;
  domainEn: string;
}

export interface SavedAttempt {
  id: string;
  version: 1;
  startedAt: string;
  finishedAt: string;
  mode: QuizMode;
  scenarioFilter: string | null;
  domainFilter: string | null;
  correct: number;
  total: number;
  percent: number;
  items: AttemptItem[];
}
