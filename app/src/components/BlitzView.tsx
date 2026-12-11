import { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronRight, Flame, Heart, Play, RotateCcw, Trophy, Zap } from 'lucide-react';
import { DOMAINS, questionBank } from '../data/bank';
import type { PersistedProgress, Question, ThemeMode, UserAnswer } from '../types/quiz';
import { hasAnySelection, scoreQuestion, shuffleArray } from '../utils/scoring';
import { QuestionCard } from './QuestionCard';

interface BlitzViewProps {
  progress: PersistedProgress;
  themeMode: ThemeMode;
  onRecordQuestionAnswer: (question: Question, answer: UserAnswer) => void;
  onRecordBlitzBest: (mode: BlitzMode, scoreValue: number) => void;
}

export type BlitzMode = 'sprint5' | 'sprint10' | 'endless';

export function BlitzView({
  progress,
  themeMode,
  onRecordQuestionAnswer,
  onRecordBlitzBest,
}: BlitzViewProps) {
  const isArcade = themeMode === 'arcade';
  const [mode, setMode] = useState<BlitzMode>('sprint5');
  const [domainFilter, setDomainFilter] = useState<number | 'all'>('all');
  const [deck, setDeck] = useState<Question[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [runStreak, setRunStreak] = useState(0);
  const [earnedPts, setEarnedPts] = useState(0);
  const [maxPts, setMaxPts] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState<UserAnswer | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => {
    return questionBank.questions.filter(
      (q) => domainFilter === 'all' || q.domain === domainFilter
    );
  }, [domainFilter]);

  const startBlitz = (chosenMode: BlitzMode) => {
    const shuffled = shuffleArray(pool);
    const sliced =
      chosenMode === 'sprint5'
        ? shuffled.slice(0, 5)
        : chosenMode === 'sprint10'
          ? shuffled.slice(0, 10)
          : shuffled;
    setMode(chosenMode);
    setDeck(sliced);
    setIdx(0);
    setLives(3);
    setRunStreak(0);
    setEarnedPts(0);
    setMaxPts(0);
    setAnsweredCount(0);
    setCurrentAnswer(undefined);
    setChecked(false);
    setFinished(false);
  };

  if (deck === null) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Quick Blitz &amp; Endless Streak
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                High-tempo sprints for fast daily practice or a 3-lives survival challenge.
              </p>
            </div>
            <select
              value={String(domainFilter)}
              onChange={(e) =>
                setDomainFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <option value="all">All Domains ({questionBank.stats.totalQuestions} Qs)</option>
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  Domain {d.id}: {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div>
                <div className="mb-2 inline-flex rounded-xl bg-emerald-100 p-2 text-emerald-700">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">5-Question Sprint</h3>
                <p className="mt-1 text-xs text-slate-600">
                  2-minute warm-up sprint. Aim for 100% accuracy!
                </p>
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-xs font-semibold text-slate-500">
                  Personal Best: {progress.bestBlitzSprint5}%
                </div>
                <button
                  type="button"
                  onClick={() => startBlitz('sprint5')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  <Play className="h-4 w-4" /> Start 5Q Sprint
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div>
                <div className="mb-2 inline-flex rounded-xl bg-blue-100 p-2 text-blue-700">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">10-Question Sprint</h3>
                <p className="mt-1 text-xs text-slate-600">
                  Balanced quick test across random AZ-900 scenarios.
                </p>
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-xs font-semibold text-slate-500">
                  Personal Best: {progress.bestBlitzSprint10}%
                </div>
                <button
                  type="button"
                  onClick={() => startBlitz('sprint10')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                >
                  <Play className="h-4 w-4" /> Start 10Q Sprint
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
              <div>
                <div className="mb-2 inline-flex rounded-xl bg-amber-100 p-2 text-amber-700">
                  <Flame className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Endless Survival</h3>
                <p className="mt-1 text-xs text-slate-600">
                  You start with 3 lives. Any question below full credit costs 1 life!
                </p>
              </div>
              <div className="mt-4 space-y-2">
                <div className="text-xs font-semibold text-amber-800">
                  Best Run: {progress.bestBlitzEndless} Qs cleared
                </div>
                <button
                  type="button"
                  onClick={() => startBlitz('endless')}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-600 py-2.5 text-sm font-bold text-white hover:bg-amber-700"
                >
                  <Play className="h-4 w-4" /> Start Survival
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = maxPts > 0 ? Math.round((earnedPts / maxPts) * 100) : 0;
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <Trophy className="mx-auto mb-3 h-12 w-12 text-amber-500" />
        <h2 className="text-2xl font-extrabold text-slate-900">
          {mode === 'endless' ? 'Survival Run Complete!' : 'Sprint Complete!'}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {mode === 'endless' ? (
            <>
              You cleared <strong>{runStreak}</strong> question{runStreak === 1 ? '' : 's'} with
              full credit ({answeredCount} attempted).
            </>
          ) : (
            <>
              Score: <strong>{earnedPts} / {maxPts} pts</strong> ({pct}%)
            </>
          )}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => startBlitz(mode)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
          <button
            type="button"
            onClick={() => setDeck(null)}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Change Mode
          </button>
        </div>
      </div>
    );
  }

  const activeQ = deck[idx];
  const canSubmit = hasAnySelection(activeQ, currentAnswer);

  const handleCheck = () => {
    if (!canSubmit || checked) return;
    const res = scoreQuestion(activeQ, currentAnswer);
    onRecordQuestionAnswer(activeQ, currentAnswer!);

    const nextEarned = earnedPts + res.earnedPoints;
    const nextMax = maxPts + res.maxPoints;
    const nextAnswered = answeredCount + 1;
    const nextStreak = res.isFullyCorrect ? runStreak + 1 : runStreak;
    const nextLives = mode === 'endless' && !res.isFullyCorrect ? lives - 1 : lives;

    setEarnedPts(nextEarned);
    setMaxPts(nextMax);
    setAnsweredCount(nextAnswered);
    setRunStreak(nextStreak);
    setLives(nextLives);
    setChecked(true);

    if (mode === 'endless' && nextLives <= 0) {
      onRecordBlitzBest('endless', nextStreak);
    } else if (mode !== 'endless' && idx === deck.length - 1) {
      const finalPct = nextMax > 0 ? Math.round((nextEarned / nextMax) * 100) : 0;
      onRecordBlitzBest(mode, finalPct);
      if (isArcade && finalPct >= 70) {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      }
    }
  };

  const handleNext = () => {
    if ((mode === 'endless' && lives <= 0) || idx >= deck.length - 1) {
      if (mode === 'endless') {
        onRecordBlitzBest('endless', runStreak);
      }
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setCurrentAnswer(undefined);
    setChecked(false);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3 text-sm font-bold text-slate-900">
          <span>
            {mode === 'endless'
              ? `Survival Question #${idx + 1}`
              : `Question ${idx + 1} of ${deck.length}`}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">
            {earnedPts}/{maxPts} pts
          </span>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'endless' && (
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((heartIdx) => (
                <Heart
                  key={heartIdx}
                  className={`h-4 w-4 ${
                    heartIdx < lives
                      ? 'fill-rose-500 text-rose-500'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => setDeck(null)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            Quit Run
          </button>
        </div>
      </div>

      <QuestionCard
        question={activeQ}
        answer={currentAnswer}
        onChange={setCurrentAnswer}
        showResult={checked}
        themeMode={themeMode}
      />

      <div className="flex justify-end">
        {!checked ? (
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleCheck}
            className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
          >
            Lock In Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
          >
            {(mode === 'endless' && lives <= 0) || idx >= deck.length - 1
              ? 'View Final Result'
              : 'Next Question'}
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
