import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Target,
} from 'lucide-react';
import { questionBank } from '../data/bank';
import type { ExamSessionResult, Question, ThemeMode, UserAnswer } from '../types/quiz';
import {
  evaluateSession,
  generateWeightedMockExam,
  getOfficialFinalExam,
  hasAnySelection,
} from '../utils/scoring';
import { QuestionCard } from './QuestionCard';

interface MockExamViewProps {
  themeMode: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  onRecordMockCompletion: (
    questions: Question[],
    answers: Record<string, UserAnswer>,
    flags: Record<string, boolean>,
    poolType: 'official' | 'weighted',
    timerMinutes: number | null,
    durationSeconds: number,
    result: ExamSessionResult
  ) => void;
  onActiveStateChange: (active: boolean) => void;
  onDrillMissed: () => void;
}

type Stage = 'setup' | 'active' | 'results';
type ReviewFilter = 'all' | 'missed' | 'flagged' | 'correct';

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MockExamView({
  themeMode,
  onSetTheme,
  onRecordMockCompletion,
  onActiveStateChange,
  onDrillMissed,
}: MockExamViewProps) {
  const isArcade = themeMode === 'arcade';

  const [stage, setStage] = useState<Stage>('setup');
  const [poolType, setPoolType] = useState<'official' | 'weighted'>('official');
  const [timerMinutes, setTimerMinutes] = useState<number | null>(45);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchpadText, setScratchpadText] = useState('');
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [result, setResult] = useState<ExamSessionResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  useEffect(() => {
    onActiveStateChange(stage === 'active');
    return () => onActiveStateChange(false);
  }, [stage, onActiveStateChange]);

  const finishExam = (
    qs: Question[],
    ans: Record<string, UserAnswer>,
    flgs: Record<string, boolean>,
    elapsed: number
  ) => {
    const evalRes = evaluateSession(qs, ans);
    setResult(evalRes);
    setStage('results');
    setShowConfirmSubmit(false);
    onRecordMockCompletion(qs, ans, flgs, poolType, timerMinutes, elapsed, evalRes);

    if (isArcade && evalRes.passed) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    }
  };

  useEffect(() => {
    if (stage !== 'active' || paused) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timerMinutes !== null) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(id);
            finishExam(examQuestions, answers, flags, elapsedSeconds + 1);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, paused, timerMinutes, examQuestions, answers, flags, elapsedSeconds]);

  const startExam = (chosenPool: 'official' | 'weighted', chosenTimer: number | null) => {
    const qs =
      chosenPool === 'official'
        ? getOfficialFinalExam(questionBank.questions)
        : generateWeightedMockExam(questionBank.questions);

    setPoolType(chosenPool);
    setTimerMinutes(chosenTimer);
    setExamQuestions(qs);
    setAnswers({});
    setFlags({});
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setSecondsLeft(chosenTimer ? chosenTimer * 60 : 0);
    setPaused(false);
    setScratchpadText('');
    setResult(null);
    setReviewFilter('all');
    setStage('active');
  };

  const answeredCount = useMemo(
    () => examQuestions.filter((q) => hasAnySelection(q, answers[q.id])).length,
    [examQuestions, answers]
  );

  const flaggedCount = useMemo(
    () => examQuestions.filter((q) => flags[q.id]).length,
    [examQuestions, flags]
  );

  const filteredReviewQuestions = useMemo(() => {
    if (!result) return [];
    return examQuestions.filter((q) => {
      const evalSingle = evaluateSession([q], { [q.id]: answers[q.id] ?? {} });
      const isFull = evalSingle.fullyCorrectCount === 1;
      const isFlagged = Boolean(flags[q.id]);
      if (reviewFilter === 'missed') return !isFull;
      if (reviewFilter === 'flagged') return isFlagged;
      if (reviewFilter === 'correct') return isFull;
      return true;
    });
  }, [examQuestions, answers, flags, result, reviewFilter]);

  if (stage === 'setup') {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                50-Question AZ-900 Mock Exam Simulator
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Scored on Microsoft&rsquo;s 1000-point scale (700 passing threshold) with partial
                credit on Multi-Select and Yes/No Scenario items.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSetTheme(isArcade ? 'exam' : 'arcade')}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Switch to {isArcade ? 'Serious Exam' : 'Fun Arcade'} Look
            </button>
          </div>

          {/* Pool Selector */}
          <div className="mb-6 space-y-2.5">
            <label className="text-sm font-bold text-slate-800">1. Choose Question Pool</label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPoolType('official')}
                className={`rounded-xl border p-4 text-left transition-all ${
                  poolType === 'official'
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Target className="h-4 w-4 text-blue-600" />
                  <span>Official 50-Question Final Test</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  The exact 50 fresh scenario questions from <code>AZ-900-Final-Practice-Test.md</code>
                  (14 D1 / 19 D2 / 17 D3).
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPoolType('weighted')}
                className={`rounded-xl border p-4 text-left transition-all ${
                  poolType === 'weighted'
                    ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Shuffle className="h-4 w-4 text-indigo-600" />
                  <span>Randomized Weighted Mock</span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Draws 50 random questions across all 185 items matching real AZ-900 domain
                  weights (28% / 38% / 34%).
                </p>
              </button>
            </div>
          </div>

          {/* Timer Selector */}
          <div className="mb-6 space-y-2.5">
            <label className="text-sm font-bold text-slate-800">2. Time Limit</label>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: '45 Minutes (Official Exam Pace)', val: 45 },
                { label: '60 Minutes (Relaxed Pace)', val: 60 },
                { label: 'Untimed', val: null },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setTimerMinutes(opt.val)}
                  className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-all ${
                    timerMinutes === opt.val
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => startExam(poolType, timerMinutes)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0078D4] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            <Play className="h-5 w-5" />
            <span>Start 50-Question Mock Exam</span>
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'active' && examQuestions.length > 0) {
    const activeQ = examQuestions[currentIndex];
    const isFlagged = Boolean(flags[activeQ.id]);

    return (
      <div className="space-y-4">
        {/* Exam Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold text-slate-900">
              Question {currentIndex + 1} of {examQuestions.length}
            </span>
            <span className="text-xs font-medium text-slate-500">
              Answered: {answeredCount}/{examQuestions.length} • Flagged: {flaggedCount}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {timerMinutes !== null ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ${
                  secondsLeft < 300
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                <Clock className="h-4 w-4" />
                {formatTimer(secondsLeft)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-600">
                <Clock className="h-3.5 w-3.5" />
                Elapsed {formatTimer(elapsedSeconds)}
              </span>
            )}

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? 'Resume' : 'Pause'}
            </button>

            <button
              type="button"
              onClick={() => setShowScratchpad((s) => !s)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                showScratchpad
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              Scratchpad
            </button>

            <button
              type="button"
              onClick={() => setShowConfirmSubmit(true)}
              className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              Finish &amp; Score
            </button>
          </div>
        </div>

        {/* Main Exam Grid */}
        <div className="grid gap-4 lg:grid-cols-[1fr_290px]">
          <div className="space-y-4">
            {paused ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <Pause className="mb-3 h-10 w-10 text-slate-400" />
                <h2 className="text-lg font-bold text-slate-900">Exam Paused</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Questions are hidden while paused. Click Resume to continue.
                </p>
                <button
                  type="button"
                  onClick={() => setPaused(false)}
                  className="mt-4 rounded-xl bg-[#0078D4] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Resume Exam
                </button>
              </div>
            ) : (
              <QuestionCard
                question={activeQ}
                questionLabel={`Exam Question ${currentIndex + 1} / ${examQuestions.length}`}
                answer={answers[activeQ.id]}
                onChange={(ans) => setAnswers((prev) => ({ ...prev, [activeQ.id]: ans }))}
                showResult={false}
                flagged={isFlagged}
                onToggleFlag={() =>
                  setFlags((prev) => ({ ...prev, [activeQ.id]: !prev[activeQ.id] }))
                }
                themeMode={themeMode}
                hideMetaTags={themeMode === 'exam'}
              />
            )}

            {/* Prev / Next */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0078D4] px-5 py-2 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Next Question
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  Review &amp; Submit
                </button>
              )}
            </div>
          </div>

          {/* Right Sidebar: Question Navigator + Scratchpad */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Question Navigator</span>
                <span className="text-slate-400">1–50</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {examQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAns = hasAnySelection(q, answers[q.id]);
                  const flg = Boolean(flags[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition-all ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-600 text-white ring-2 ring-blue-200'
                          : isAns
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {idx + 1}
                      {flg && (
                        <Flag className="absolute -right-1 -top-1 h-3 w-3 fill-amber-500 text-amber-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-200" /> Answered
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-200" /> Unanswered
                </span>
                <span className="flex items-center gap-1">
                  <Flag className="h-2.5 w-2.5 fill-amber-500 text-amber-500" /> Flagged
                </span>
              </div>
            </div>

            {showScratchpad && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <div className="mb-2 text-xs font-bold text-slate-700">Exam Scratchpad Notes</div>
                <textarea
                  rows={6}
                  value={scratchpadText}
                  onChange={(e) => setScratchpadText(e.target.value)}
                  placeholder="Jot down quick notes, eliminations, or items to double-check..."
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Submit Confirmation Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900">Submit Mock Exam?</h3>
              <p className="mt-2 text-sm text-slate-600">
                You have answered <strong>{answeredCount}</strong> of{' '}
                <strong>{examQuestions.length}</strong> questions
                {flaggedCount > 0 ? ` (${flaggedCount} flagged for review)` : ''}.
              </p>
              {answeredCount < examQuestions.length && (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    {examQuestions.length - answeredCount} question(s) are currently unanswered.
                  </span>
                </div>
              )}
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Keep Reviewing
                </button>
                <button
                  type="button"
                  onClick={() => finishExam(examQuestions, answers, flags, elapsedSeconds)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  Submit &amp; View Score
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Results & Detailed Review Stage
  if (stage === 'results' && result) {
    return (
      <div className="space-y-6">
        {/* Score Summary Banner */}
        <section
          className={`rounded-2xl border p-6 shadow-xs ${
            result.passed
              ? 'border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50'
              : 'border-rose-300 bg-gradient-to-r from-rose-50 to-amber-50'
          }`}
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                {result.passed ? (
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <Award className="h-4 w-4" /> PASS — Exam Ready
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-rose-700">
                    <AlertTriangle className="h-4 w-4" /> Below 700 Passing Threshold
                  </span>
                )}
              </div>
              <div className="text-4xl font-black text-slate-900">
                {result.scaledScore} <span className="text-xl font-bold text-slate-500">/ 1000</span>
              </div>
              <p className="text-sm text-slate-700">
                Raw Points: <strong>{result.earnedPoints} / {result.maxPoints}</strong> • Full
                Credit: <strong>{result.fullyCorrectCount}</strong> • Partial Credit:{' '}
                <strong>{result.partialCount}</strong> • Missed:{' '}
                <strong>{result.incorrectCount + result.unansweredCount}</strong> • Time:{' '}
                <strong>{formatTimer(elapsedSeconds)}</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onDrillMissed}
                className="rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700"
              >
                Drill Missed Questions
              </button>
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                New Mock Exam
              </button>
            </div>
          </div>
        </section>

        {/* Domain & Chapter Breakdown */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="mb-4 text-base font-bold text-slate-900">Domain Score Breakdown</h3>
            <div className="space-y-4">
              {result.domainBreakdown.map((d) => (
                <div key={d.domain} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>
                      Domain {d.domain}: {d.domainName}
                    </span>
                    <span>
                      {d.percentage}% ({d.earnedPoints}/{d.maxPoints} pts)
                    </span>
                  </div>
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        d.percentage >= 70 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${d.percentage}%` }}
                    />
                    <div
                      className="absolute inset-y-0 w-0.5 bg-slate-700/60"
                      style={{ left: '70%' }}
                      title="70% Pass Benchmark"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="mb-4 text-base font-bold text-slate-900">Chapter Performance</h3>
            <div className="grid gap-2 sm:grid-cols-3">
              {result.chapterBreakdown.map((ch) => (
                <div
                  key={ch.chapterNumber}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div className="font-bold text-slate-800">Chapter {ch.chapterNumber}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-slate-500">{ch.questionCount} Qs</span>
                    <span
                      className={`font-extrabold ${
                        ch.percentage >= 70 ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {ch.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filterable Question-by-Question Review */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">
              Detailed Question Review ({filteredReviewQuestions.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All (50)' },
                  { id: 'missed', label: 'Missed & Partial' },
                  { id: 'flagged', label: 'Flagged' },
                  { id: 'correct', label: 'Full Credit' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    reviewFilter === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredReviewQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-emerald-500" />
              No questions match this filter!
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReviewQuestions.map((q) => {
                const origIdx = examQuestions.findIndex((item) => item.id === q.id);
                return (
                  <QuestionCard
                    key={q.id}
                    question={q}
                    questionLabel={`Exam Question ${origIdx + 1}`}
                    answer={answers[q.id]}
                    onChange={() => {}}
                    showResult={true}
                    disabled={true}
                    flagged={Boolean(flags[q.id])}
                    themeMode={themeMode}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  return null;
}
