export type QuestionType = 'single' | 'multi' | 'yesno';
export type QuestionSource = 'chapter' | 'final';
export type ThemeMode = 'arcade' | 'exam';
export type YesNoValue = 'Yes' | 'No';
export type AppView = 'dashboard' | 'mock' | 'practice' | 'flashcards' | 'weakspots' | 'blitz';

export interface TopicMeta {
  id: string;
  chapterNumber: number;
  title: string;
}

export interface ChapterMeta {
  number: number;
  title: string;
  domain: number;
  domainName: string;
  domainWeight: string;
  topics: TopicMeta[];
}

export interface QuestionOption {
  key: string;
  text: string;
}

export interface Question {
  id: string;
  displayNumber: string;
  source: QuestionSource;
  finalOrder?: number;
  domain: number;
  domainName: string;
  chapterNumber: number;
  chapterTitle: string;
  topicId?: string;
  topicTitle?: string;
  type: QuestionType;
  selectCount?: number;
  maxPoints: number;
  stem: string;
  options?: QuestionOption[];
  statements?: string[];
  correctOptionKeys?: string[];
  correctStatements?: YesNoValue[];
  explanation: string;
}

export interface Flashcard {
  id: string;
  displayNumber: string;
  domain: number;
  domainName: string;
  chapterNumber: number;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  question: string;
  answer: string;
}

export interface QuestionBank {
  generatedAt: string;
  stats: {
    chapters: number;
    topics: number;
    flashcards: number;
    chapterQuestions: number;
    finalQuestions: number;
    totalQuestions: number;
  };
  chapters: ChapterMeta[];
  flashcards: Flashcard[];
  questions: Question[];
}

export interface UserAnswer {
  selectedOptions?: string[];
  selectedStatements?: (YesNoValue | null)[];
}

export interface QuestionScoreResult {
  earnedPoints: number;
  maxPoints: number;
  isFullyCorrect: boolean;
  isPartial: boolean;
  isAnswered: boolean;
  statementResults?: boolean[];
}

export interface DomainBreakdownItem {
  domain: number;
  domainName: string;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  questionCount: number;
}

export interface ChapterBreakdownItem {
  chapterNumber: number;
  chapterTitle: string;
  earnedPoints: number;
  maxPoints: number;
  percentage: number;
  questionCount: number;
}

export interface ExamSessionResult {
  earnedPoints: number;
  maxPoints: number;
  scaledScore: number;
  passed: boolean;
  fullyCorrectCount: number;
  partialCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalQuestions: number;
  domainBreakdown: DomainBreakdownItem[];
  chapterBreakdown: ChapterBreakdownItem[];
}

export interface QuestionStat {
  attempts: number;
  lastEarned: number;
  lastMax: number;
  bestEarned: number;
  flagged: boolean;
  lastUpdated: string;
}

export interface FlashcardStat {
  status: 'new' | 'learning' | 'mastered';
  reviews: number;
  lastReviewed: string;
}

export interface MockAttemptRecord {
  id: string;
  date: string;
  poolType: 'official' | 'weighted';
  timerMinutes: number | null;
  durationSeconds: number;
  earnedPoints: number;
  maxPoints: number;
  scaledScore: number;
  passed: boolean;
}

export interface PersistedProgress {
  version: number;
  xp: number;
  currentStreak: number;
  bestStreak: number;
  bestBlitzSprint5: number;
  bestBlitzSprint10: number;
  bestBlitzEndless: number;
  questionStats: Record<string, QuestionStat>;
  flashcardStats: Record<string, FlashcardStat>;
  mockHistory: MockAttemptRecord[];
  preferredTheme: ThemeMode;
}
