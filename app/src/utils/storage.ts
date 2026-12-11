import type {
  ChapterMeta,
  Flashcard,
  PersistedProgress,
  Question,
  ThemeMode,
} from '../types/quiz';

export const STORAGE_KEY = 'az900_trainer_state_v1';

export const DEFAULT_PROGRESS: PersistedProgress = {
  version: 1,
  xp: 0,
  currentStreak: 0,
  bestStreak: 0,
  bestBlitzSprint5: 0,
  bestBlitzSprint10: 0,
  bestBlitzEndless: 0,
  questionStats: {},
  flashcardStats: {},
  mockHistory: [],
  preferredTheme: 'arcade',
};

export function loadProgress(): PersistedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      questionStats: parsed.questionStats ?? {},
      flashcardStats: parsed.flashcardStats ?? {},
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      preferredTheme: parsed.preferredTheme === 'exam' ? 'exam' : 'arcade',
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function exportProgressJson(progress: PersistedProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(rawJson: string): PersistedProgress {
  const parsed = JSON.parse(rawJson) as Partial<PersistedProgress>;
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    typeof parsed.questionStats !== 'object' ||
    typeof parsed.flashcardStats !== 'object'
  ) {
    throw new Error('Invalid AZ-900 progress backup file.');
  }

  const theme: ThemeMode = parsed.preferredTheme === 'exam' ? 'exam' : 'arcade';

  return {
    version: 1,
    xp: typeof parsed.xp === 'number' ? Math.max(0, parsed.xp) : 0,
    currentStreak: typeof parsed.currentStreak === 'number' ? Math.max(0, parsed.currentStreak) : 0,
    bestStreak: typeof parsed.bestStreak === 'number' ? Math.max(0, parsed.bestStreak) : 0,
    bestBlitzSprint5:
      typeof parsed.bestBlitzSprint5 === 'number' ? Math.max(0, parsed.bestBlitzSprint5) : 0,
    bestBlitzSprint10:
      typeof parsed.bestBlitzSprint10 === 'number' ? Math.max(0, parsed.bestBlitzSprint10) : 0,
    bestBlitzEndless:
      typeof parsed.bestBlitzEndless === 'number' ? Math.max(0, parsed.bestBlitzEndless) : 0,
    questionStats: parsed.questionStats ?? {},
    flashcardStats: parsed.flashcardStats ?? {},
    mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory.slice(0, 50) : [],
    preferredTheme: theme,
  };
}

export interface ArcadeRank {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

const RANKS: Omit<ArcadeRank, 'nextXp'>[] = [
  { level: 1, title: 'Cloud Novice', minXp: 0 },
  { level: 2, title: 'Azure Explorer', minXp: 150 },
  { level: 3, title: 'Resource Architect', minXp: 400 },
  { level: 4, title: 'Governance Guardian', minXp: 800 },
  { level: 5, title: 'Cloud Specialist', minXp: 1400 },
  { level: 6, title: 'AZ-900 Certified Legend', minXp: 2200 },
];

export function getArcadeRank(xp: number): ArcadeRank {
  let current = RANKS[0];
  let nextXp: number | null = RANKS[1].minXp;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      nextXp = i + 1 < RANKS.length ? RANKS[i + 1].minXp : null;
    }
  }
  return { ...current, nextXp };
}

export type BadgeTier = 'unstarted' | 'bronze' | 'silver' | 'gold' | 'mastered';

export interface ChapterMastery {
  chapter: ChapterMeta;
  attemptedCount: number;
  totalQuestions: number;
  earnedPoints: number;
  maxPoints: number;
  accuracyPercent: number;
  coveragePercent: number;
  tier: BadgeTier;
}

export function getChapterMastery(
  chapter: ChapterMeta,
  allQuestions: Question[],
  progress: PersistedProgress
): ChapterMastery {
  const chapterQuestions = allQuestions.filter((q) => q.chapterNumber === chapter.number);
  let attemptedCount = 0;
  let earnedPoints = 0;
  let maxPoints = 0;

  for (const q of chapterQuestions) {
    maxPoints += q.maxPoints;
    const stat = progress.questionStats[q.id];
    if (stat && stat.attempts > 0) {
      attemptedCount += 1;
      earnedPoints += stat.bestEarned;
    }
  }

  const coveragePercent =
    chapterQuestions.length > 0
      ? Math.round((attemptedCount / chapterQuestions.length) * 100)
      : 0;
  const accuracyPercent = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  let tier: BadgeTier = 'unstarted';
  if (attemptedCount > 0) {
    if (coveragePercent >= 90 && accuracyPercent >= 85) tier = 'mastered';
    else if (accuracyPercent >= 70 && coveragePercent >= 50) tier = 'gold';
    else if (accuracyPercent >= 50) tier = 'silver';
    else tier = 'bronze';
  }

  return {
    chapter,
    attemptedCount,
    totalQuestions: chapterQuestions.length,
    earnedPoints,
    maxPoints,
    accuracyPercent,
    coveragePercent,
    tier,
  };
}

export function getEstimatedReadinessScore(
  allQuestions: Question[],
  progress: PersistedProgress
): number | null {
  const attempted = allQuestions.filter((q) => (progress.questionStats[q.id]?.attempts ?? 0) > 0);
  if (attempted.length === 0) return null;
  let earned = 0;
  let max = 0;
  for (const q of attempted) {
    earned += progress.questionStats[q.id].lastEarned;
    max += q.maxPoints;
  }
  return max > 0 ? Math.round((earned / max) * 1000) : null;
}

export function getWeakSpotQuestions(
  allQuestions: Question[],
  progress: PersistedProgress
): { missed: Question[]; flagged: Question[]; combined: Question[] } {
  const missed: Question[] = [];
  const flagged: Question[] = [];
  const combined: Question[] = [];

  for (const q of allQuestions) {
    const stat = progress.questionStats[q.id];
    if (!stat) continue;
    const isMissed = stat.attempts > 0 && stat.lastEarned < stat.lastMax;
    const isFlagged = Boolean(stat.flagged);
    if (isMissed) missed.push(q);
    if (isFlagged) flagged.push(q);
    if (isMissed || isFlagged) combined.push(q);
  }

  return { missed, flagged, combined };
}

export function getFlashcardCounts(
  flashcards: Flashcard[],
  progress: PersistedProgress
): { total: number; mastered: number; learning: number; unseen: number } {
  let mastered = 0;
  let learning = 0;
  let unseen = 0;
  for (const card of flashcards) {
    const st = progress.flashcardStats[card.id]?.status ?? 'new';
    if (st === 'mastered') mastered += 1;
    else if (st === 'learning') learning += 1;
    else unseen += 1;
  }
  return { total: flashcards.length, mastered, learning, unseen };
}
