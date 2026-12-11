import { DOMAINS } from '../data/bank';
import type {
  ChapterBreakdownItem,
  DomainBreakdownItem,
  ExamSessionResult,
  Question,
  QuestionScoreResult,
  UserAnswer,
} from '../types/quiz';

export function isAnswerComplete(question: Question, answer?: UserAnswer): boolean {
  if (!answer) return false;
  if (question.type === 'single') {
    return (answer.selectedOptions?.length ?? 0) === 1;
  }
  if (question.type === 'multi') {
    const needed = question.selectCount ?? 2;
    return (answer.selectedOptions?.length ?? 0) === needed;
  }
  if (question.type === 'yesno') {
    const total = question.statements?.length ?? 3;
    if (!answer.selectedStatements || answer.selectedStatements.length < total) return false;
    return answer.selectedStatements.slice(0, total).every((v) => v === 'Yes' || v === 'No');
  }
  return false;
}

export function hasAnySelection(question: Question, answer?: UserAnswer): boolean {
  if (!answer) return false;
  if (question.type === 'single' || question.type === 'multi') {
    return (answer.selectedOptions?.length ?? 0) > 0;
  }
  return (answer.selectedStatements ?? []).some((v) => v === 'Yes' || v === 'No');
}

/**
 * Partial-credit scoring engine:
 * - Single Choice: 1 pt max (1 if correct, 0 otherwise)
 * - Multi-Select (Choose 2): 2 pts max (+1 per correctly chosen option, capped at selectCount)
 * - Yes/No Scenario (3 statements): 3 pts max (+1 per correct statement row)
 */
export function scoreQuestion(question: Question, answer?: UserAnswer): QuestionScoreResult {
  const maxPoints = question.maxPoints;
  const answered = hasAnySelection(question, answer);

  if (!answered || !answer) {
    return {
      earnedPoints: 0,
      maxPoints,
      isFullyCorrect: false,
      isPartial: false,
      isAnswered: false,
      statementResults: question.type === 'yesno' ? [false, false, false] : undefined,
    };
  }

  if (question.type === 'single') {
    const selected = answer.selectedOptions?.[0];
    const correct = question.correctOptionKeys?.[0];
    const earned = selected && correct && selected === correct ? 1 : 0;
    return {
      earnedPoints: earned,
      maxPoints,
      isFullyCorrect: earned === maxPoints,
      isPartial: false,
      isAnswered: true,
    };
  }

  if (question.type === 'multi') {
    const cap = question.selectCount ?? 2;
    const uniqueSelected = Array.from(new Set(answer.selectedOptions ?? [])).slice(0, cap);
    const correctSet = new Set(question.correctOptionKeys ?? []);
    let earned = 0;
    for (const key of uniqueSelected) {
      if (correctSet.has(key)) earned += 1;
    }
    return {
      earnedPoints: earned,
      maxPoints,
      isFullyCorrect: earned === maxPoints,
      isPartial: earned > 0 && earned < maxPoints,
      isAnswered: true,
    };
  }

  // Yes/No Scenario
  const expected = question.correctStatements ?? [];
  const chosen = answer.selectedStatements ?? [];
  const statementResults: boolean[] = [];
  let earned = 0;

  for (let i = 0; i < expected.length; i++) {
    const ok = chosen[i] === expected[i];
    statementResults.push(ok);
    if (ok) earned += 1;
  }

  return {
    earnedPoints: earned,
    maxPoints,
    isFullyCorrect: earned === maxPoints,
    isPartial: earned > 0 && earned < maxPoints,
    isAnswered: true,
    statementResults,
  };
}

export function evaluateSession(
  questions: Question[],
  answers: Record<string, UserAnswer>
): ExamSessionResult {
  let earnedPoints = 0;
  let maxPoints = 0;
  let fullyCorrectCount = 0;
  let partialCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const domainMap = new Map<number, { earned: number; max: number; count: number }>();
  for (const d of DOMAINS) {
    domainMap.set(d.id, { earned: 0, max: 0, count: 0 });
  }

  const chapterMap = new Map<number, { title: string; earned: number; max: number; count: number }>();

  for (const q of questions) {
    const res = scoreQuestion(q, answers[q.id]);
    earnedPoints += res.earnedPoints;
    maxPoints += res.maxPoints;

    if (!res.isAnswered) {
      unansweredCount += 1;
    } else if (res.isFullyCorrect) {
      fullyCorrectCount += 1;
    } else if (res.isPartial) {
      partialCount += 1;
    } else {
      incorrectCount += 1;
    }

    const dEntry = domainMap.get(q.domain) ?? { earned: 0, max: 0, count: 0 };
    dEntry.earned += res.earnedPoints;
    dEntry.max += res.maxPoints;
    dEntry.count += 1;
    domainMap.set(q.domain, dEntry);

    const cEntry = chapterMap.get(q.chapterNumber) ?? {
      title: q.chapterTitle,
      earned: 0,
      max: 0,
      count: 0,
    };
    cEntry.earned += res.earnedPoints;
    cEntry.max += res.maxPoints;
    cEntry.count += 1;
    chapterMap.set(q.chapterNumber, cEntry);
  }

  const scaledScore = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 1000) : 0;

  const domainBreakdown: DomainBreakdownItem[] = DOMAINS.map((d) => {
    const item = domainMap.get(d.id)!;
    return {
      domain: d.id,
      domainName: d.name,
      earnedPoints: item.earned,
      maxPoints: item.max,
      percentage: item.max > 0 ? Math.round((item.earned / item.max) * 100) : 0,
      questionCount: item.count,
    };
  }).filter((d) => d.questionCount > 0);

  const chapterBreakdown: ChapterBreakdownItem[] = Array.from(chapterMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([chapterNumber, item]) => ({
      chapterNumber,
      chapterTitle: item.title,
      earnedPoints: item.earned,
      maxPoints: item.max,
      percentage: item.max > 0 ? Math.round((item.earned / item.max) * 100) : 0,
      questionCount: item.count,
    }));

  return {
    earnedPoints,
    maxPoints,
    scaledScore,
    passed: scaledScore >= 700,
    fullyCorrectCount,
    partialCount,
    incorrectCount,
    unansweredCount,
    totalQuestions: questions.length,
    domainBreakdown,
    chapterBreakdown,
  };
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getOfficialFinalExam(allQuestions: Question[]): Question[] {
  return allQuestions
    .filter((q) => q.source === 'final')
    .sort((a, b) => (a.finalOrder ?? 0) - (b.finalOrder ?? 0));
}

/**
 * Generates a randomized 50-question exam-weighted mock from all 185 questions:
 * Domain 1 = 14 (28%), Domain 2 = 19 (38%), Domain 3 = 17 (34%).
 */
export function generateWeightedMockExam(allQuestions: Question[]): Question[] {
  const picked: Question[] = [];

  for (const domainInfo of DOMAINS) {
    const pool = allQuestions.filter((q) => q.domain === domainInfo.id);
    const byChapter = new Map<number, Question[]>();
    for (const q of shuffleArray(pool)) {
      const list = byChapter.get(q.chapterNumber) ?? [];
      list.push(q);
      byChapter.set(q.chapterNumber, list);
    }

    // Round-robin pick across chapters in this domain for balanced representation
    const domainSelected: Question[] = [];
    const chapterQueues = shuffleArray(Array.from(byChapter.values()));
    while (domainSelected.length < domainInfo.examTargetCount) {
      let addedInRound = false;
      for (const queue of chapterQueues) {
        if (domainSelected.length >= domainInfo.examTargetCount) break;
        const next = queue.pop();
        if (next) {
          domainSelected.push(next);
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
    }

    picked.push(...domainSelected);
  }

  return shuffleArray(picked);
}
