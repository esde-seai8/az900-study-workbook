import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Flame,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Upload,
  Zap,
} from 'lucide-react';
import { DOMAINS, questionBank } from '../data/bank';
import type { AppView, PersistedProgress, ThemeMode } from '../types/quiz';
import {
  exportProgressJson,
  getArcadeRank,
  getChapterMastery,
  getEstimatedReadinessScore,
  getFlashcardCounts,
  getWeakSpotQuestions,
  importProgressJson,
} from '../utils/storage';

interface DashboardProps {
  progress: PersistedProgress;
  themeMode: ThemeMode;
  onNavigate: (view: AppView) => void;
  onStartChapterPractice: (chapterNumber: number) => void;
  onImportProgress: (next: PersistedProgress) => void;
  onResetProgress: () => void;
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

const BADGE_STYLES = {
  unstarted: 'border-slate-200 bg-slate-50 text-slate-500',
  bronze: 'border-amber-300 bg-amber-50 text-amber-800',
  silver: 'border-slate-300 bg-slate-100 text-slate-800',
  gold: 'border-yellow-400 bg-yellow-50 text-yellow-800',
  mastered: 'border-emerald-400 bg-emerald-50 text-emerald-800',
} as const;

export function Dashboard({
  progress,
  themeMode,
  onNavigate,
  onStartChapterPractice,
  onImportProgress,
  onResetProgress,
  onNotify,
}: DashboardProps) {
  const isArcade = themeMode === 'arcade';
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const readiness = getEstimatedReadinessScore(questionBank.questions, progress);
  const weakSpots = getWeakSpotQuestions(questionBank.questions, progress);
  const flashcardCounts = getFlashcardCounts(questionBank.flashcards, progress);
  const masteredQuestions = questionBank.questions.filter((q) => {
    const st = progress.questionStats[q.id];
    return st && st.attempts > 0 && st.bestEarned === q.maxPoints;
  }).length;

  const rank = getArcadeRank(progress.xp);
  const rankProgressPct = rank.nextXp
    ? Math.min(
        100,
        Math.round(((progress.xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100)
      )
    : 100;

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `az900-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Progress backup exported as JSON.', 'success');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = importProgressJson(text);
      onImportProgress(imported);
      onNotify('Progress backup imported successfully!', 'success');
    } catch {
      onNotify('Could not import file — invalid AZ-900 JSON backup.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section
        className={`rounded-2xl p-6 shadow-xs ${
          isArcade
            ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white'
            : 'border border-slate-300 bg-white text-slate-900'
        }`}
      >
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/10 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              {isArcade ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Fun Arcade Mode • Level {rank.level}: {rank.title}</span>
                </>
              ) : (
                <>
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#0078D4]" />
                  <span className="text-[#0078D4]">Serious Exam Simulator Mode</span>
                </>
              )}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Microsoft Azure Fundamentals (AZ-900)
            </h1>
            <p className={`max-w-2xl text-sm ${isArcade ? 'text-blue-100' : 'text-slate-600'}`}>
              {questionBank.stats.totalQuestions} exam-style practice questions (partial credit enabled)
              and {questionBank.stats.flashcards} active-recall flashcards parsed directly from your
              9-chapter workbook.
            </p>
          </div>

          {isArcade && (
            <div className="min-w-[260px] rounded-xl bg-white/15 p-4 backdrop-blur-xs">
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                <span>{progress.xp} XP</span>
                <span>{rank.nextXp ? `Next rank: ${rank.nextXp} XP` : 'Max Rank Reached!'}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-amber-300 transition-all"
                  style={{ width: `${rankProgressPct}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-blue-100">
                <span className="flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-amber-300" />
                  Current Streak: <strong className="text-white">{progress.currentStreak}</strong>
                </span>
                <span>Best: <strong className="text-white">{progress.bestStreak}</strong></span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Key Metrics */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Est. Exam Score</span>
            <Target className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">
            {readiness !== null ? `${readiness} / 1000` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {readiness === null
              ? 'Answer questions to estimate'
              : readiness >= 700
                ? 'Above 700 pass target'
                : 'Target: 700 / 1000'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Questions Mastered</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">
            {masteredQuestions} / {questionBank.stats.totalQuestions}
          </div>
          <div className="mt-1 text-xs text-slate-500">Full credit earned at least once</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Flashcards Mastered</span>
            <Layers className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">
            {flashcardCounts.mastered} / {flashcardCounts.total}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {flashcardCounts.learning} reviewing • {flashcardCounts.unseen} unseen
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Weak Spots Queue</span>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900">
            {weakSpots.combined.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {weakSpots.missed.length} missed • {weakSpots.flagged.length} flagged
          </div>
        </div>
      </section>

      {/* 5 Study Mode Launchers */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-slate-900">Study &amp; Exam Modes</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-blue-100 p-2.5 text-blue-700">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                Full 50-Question Mock Exam
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Take the Official 50-Question Final Test or generate a randomized weighted mock
                with timer, scratchpad, and 700/1000 scoring.
              </p>
            </div>
            <div className="mt-4 text-xs font-bold text-blue-700">Launch Mock Simulator →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-indigo-100 p-2.5 text-indigo-700">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-700">
                Chapter &amp; Domain Practice
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Filter across 3 Domains, 9 Chapters, and 27 Topics with instant partial-credit
                feedback and detailed explanations.
              </p>
            </div>
            <div className="mt-4 text-xs font-bold text-indigo-700">Choose Topics →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('flashcards')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-violet-100 p-2.5 text-violet-700">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-violet-700">
                Active-Recall Flashcards
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Flip through all 108 conceptual Q&amp;A prompts from your study guide and track
                &ldquo;Got It&rdquo; vs. &ldquo;Review Again&rdquo;.
              </p>
            </div>
            <div className="mt-4 text-xs font-bold text-violet-700">Study Flashcards →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('weakspots')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-amber-100 p-2.5 text-amber-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-700">
                Weak-Spot &amp; Mistakes Drill
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Automatically queues missed, partial-credit, and flagged questions until you earn
                full credit on every one.
              </p>
            </div>
            <div className="mt-4 text-xs font-bold text-amber-700">
              {weakSpots.combined.length > 0
                ? `Drill ${weakSpots.combined.length} Weak Spots →`
                : 'View Weak Spots →'}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('blitz')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md"
          >
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                Quick Blitz &amp; Endless Streak
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Fast 5-question sprint, 10-question sprint, or Endless 3-Lives survival run for
                high-energy daily drills.
              </p>
            </div>
            <div className="mt-4 text-xs font-bold text-emerald-700">Start Blitz Run →</div>
          </button>

          {/* Recent Mock Summary Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Recent Mock Exams</span>
                <Trophy className="h-4 w-4 text-amber-500" />
              </div>
              {progress.mockHistory.length === 0 ? (
                <p className="text-xs leading-relaxed text-slate-500">
                  No full mock exams completed yet. Take a 50-question mock to log your score
                  history and domain readiness!
                </p>
              ) : (
                <div className="space-y-2">
                  {progress.mockHistory.slice(0, 3).map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-slate-800">
                          {m.poolType === 'official' ? 'Official Final' : 'Weighted Mock'}
                        </div>
                        <div className="text-slate-400">
                          {new Date(m.date).toLocaleDateString()}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 font-bold ${
                          m.passed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {m.scaledScore} / 1000
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Best Survival Streak: <strong>{progress.bestBlitzEndless}</strong> Qs
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Mastery Grid */}
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900">
            Chapter Mastery Badges (Click any chapter to practice)
          </h2>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            {DOMAINS.map((d) => (
              <span key={d.id} className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
                D{d.id}: {d.weight}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {questionBank.chapters.map((ch) => {
            const mastery = getChapterMastery(ch, questionBank.questions, progress);
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => onStartChapterPractice(ch.number)}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left shadow-xs transition-all hover:border-blue-400 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-blue-600">
                      Domain {ch.domain} • Chapter {ch.number}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-slate-900">{ch.title}</div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold capitalize ${
                      BADGE_STYLES[mastery.tier]
                    }`}
                  >
                    <Award className="h-3 w-3" />
                    {mastery.tier}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>
                      Attempted: {mastery.attemptedCount}/{mastery.totalQuestions} Qs
                    </span>
                    <span className="font-semibold">{mastery.accuracyPercent}% pts</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${
                        mastery.tier === 'mastered'
                          ? 'bg-emerald-500'
                          : mastery.tier === 'gold'
                            ? 'bg-amber-400'
                            : 'bg-blue-500'
                      }`}
                      style={{ width: `${mastery.accuracyPercent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress Backup & Reset */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
        <div>
          <div className="text-sm font-bold text-slate-900">Local Progress &amp; Backup</div>
          <div className="text-xs text-slate-500">
            Saved automatically in your browser. Export JSON anytime to transfer between devices.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Upload className="h-3.5 w-3.5" />
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
