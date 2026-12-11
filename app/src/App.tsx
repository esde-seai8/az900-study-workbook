import { useCallback, useEffect, useMemo, useState } from 'react';
import { BlitzView, type BlitzMode } from './components/BlitzView';
import { Dashboard } from './components/Dashboard';
import { FlashcardsView } from './components/FlashcardsView';
import { Header } from './components/Header';
import { MockExamView } from './components/MockExamView';
import { PracticeView } from './components/PracticeView';
import { WeakSpotsView } from './components/WeakSpotsView';
import { questionBank } from './data/bank';
import type {
  AppView,
  ExamSessionResult,
  PersistedProgress,
  Question,
  ThemeMode,
  UserAnswer,
} from './types/quiz';
import { hasAnySelection, scoreQuestion } from './utils/scoring';
import {
  DEFAULT_PROGRESS,
  getWeakSpotQuestions,
  loadProgress,
  saveProgress,
} from './utils/storage';

export function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [preselectedChapter, setPreselectedChapter] = useState<number | null>(null);
  const [examInProgress, setExamInProgress] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' } | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const notify = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  }, []);

  const weakSpotCount = useMemo(
    () => getWeakSpotQuestions(questionBank.questions, progress).combined.length,
    [progress]
  );

  const handleToggleTheme = (mode: ThemeMode) => {
    setProgress((prev) => ({ ...prev, preferredTheme: mode }));
  };

  const handleRecordQuestionAnswer = useCallback((question: Question, answer: UserAnswer) => {
    const res = scoreQuestion(question, answer);
    const now = new Date().toISOString();

    setProgress((prev) => {
      const existing = prev.questionStats[question.id];
      const nextStreak = res.isFullyCorrect ? prev.currentStreak + 1 : 0;
      const earnedXp = res.earnedPoints * 10 + (res.isFullyCorrect ? 5 : 0);

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        questionStats: {
          ...prev.questionStats,
          [question.id]: {
            attempts: (existing?.attempts ?? 0) + 1,
            lastEarned: res.earnedPoints,
            lastMax: res.maxPoints,
            bestEarned: Math.max(existing?.bestEarned ?? 0, res.earnedPoints),
            flagged: existing?.flagged ?? false,
            lastUpdated: now,
          },
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: string) => {
    const now = new Date().toISOString();
    setProgress((prev) => {
      const existing = prev.questionStats[questionId];
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            attempts: existing?.attempts ?? 0,
            lastEarned: existing?.lastEarned ?? 0,
            lastMax: existing?.lastMax ?? 1,
            bestEarned: existing?.bestEarned ?? 0,
            flagged: !existing?.flagged,
            lastUpdated: now,
          },
        },
      };
    });
  }, []);

  const handleRecordMockCompletion = useCallback(
    (
      questions: Question[],
      answers: Record<string, UserAnswer>,
      flags: Record<string, boolean>,
      poolType: 'official' | 'weighted',
      timerMinutes: number | null,
      durationSeconds: number,
      result: ExamSessionResult
    ) => {
      const now = new Date().toISOString();
      setProgress((prev) => {
        const nextStats = { ...prev.questionStats };
        for (const q of questions) {
          const ans = answers[q.id];
          const wasAnswered = hasAnySelection(q, ans);
          const existing = nextStats[q.id];
          const res = scoreQuestion(q, ans);
          nextStats[q.id] = {
            attempts: (existing?.attempts ?? 0) + (wasAnswered ? 1 : 0),
            lastEarned: wasAnswered ? res.earnedPoints : (existing?.lastEarned ?? 0),
            lastMax: q.maxPoints,
            bestEarned: Math.max(existing?.bestEarned ?? 0, res.earnedPoints),
            flagged: Boolean(flags[q.id] ?? existing?.flagged),
            lastUpdated: now,
          };
        }

        const mockBonusXp = result.earnedPoints * 8 + (result.passed ? 100 : 25);
        const record = {
          id: `mock-${Date.now()}`,
          date: now,
          poolType,
          timerMinutes,
          durationSeconds,
          earnedPoints: result.earnedPoints,
          maxPoints: result.maxPoints,
          scaledScore: result.scaledScore,
          passed: result.passed,
        };

        return {
          ...prev,
          xp: prev.xp + mockBonusXp,
          questionStats: nextStats,
          mockHistory: [record, ...prev.mockHistory].slice(0, 25),
        };
      });
    },
    []
  );

  const handleRateFlashcard = useCallback(
    (cardId: string, status: 'learning' | 'mastered') => {
      const now = new Date().toISOString();
      setProgress((prev) => {
        const existing = prev.flashcardStats[cardId];
        return {
          ...prev,
          xp: prev.xp + (status === 'mastered' ? 10 : 3),
          flashcardStats: {
            ...prev.flashcardStats,
            [cardId]: {
              status,
              reviews: (existing?.reviews ?? 0) + 1,
              lastReviewed: now,
            },
          },
        };
      });
    },
    []
  );

  const handleRecordBlitzBest = useCallback((mode: BlitzMode, scoreValue: number) => {
    setProgress((prev) => ({
      ...prev,
      bestBlitzSprint5:
        mode === 'sprint5' ? Math.max(prev.bestBlitzSprint5, scoreValue) : prev.bestBlitzSprint5,
      bestBlitzSprint10:
        mode === 'sprint10' ? Math.max(prev.bestBlitzSprint10, scoreValue) : prev.bestBlitzSprint10,
      bestBlitzEndless:
        mode === 'endless' ? Math.max(prev.bestBlitzEndless, scoreValue) : prev.bestBlitzEndless,
    }));
  }, []);

  const themeMode = progress.preferredTheme;

  return (
    <div
      className={`min-h-screen transition-colors ${
        themeMode === 'arcade'
          ? 'bg-gradient-to-b from-slate-50 via-indigo-50/30 to-slate-100 text-slate-900'
          : 'bg-[#F3F4F6] text-slate-900'
      }`}
    >
      <Header
        activeView={activeView}
        onNavigate={(view) => {
          if (!examInProgress) setActiveView(view);
        }}
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        xp={progress.xp}
        currentStreak={progress.currentStreak}
        weakSpotCount={weakSpotCount}
        disabledNav={examInProgress}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeView === 'dashboard' && (
          <Dashboard
            progress={progress}
            themeMode={themeMode}
            onNavigate={setActiveView}
            onStartChapterPractice={(chapterNum) => {
              setPreselectedChapter(chapterNum);
              setActiveView('practice');
            }}
            onImportProgress={(imported) => setProgress(imported)}
            onResetProgress={() => {
              setProgress({ ...DEFAULT_PROGRESS });
              notify('All local progress reset.', 'success');
            }}
            onNotify={notify}
          />
        )}

        {activeView === 'mock' && (
          <MockExamView
            themeMode={themeMode}
            onSetTheme={handleToggleTheme}
            onRecordMockCompletion={handleRecordMockCompletion}
            onActiveStateChange={setExamInProgress}
            onDrillMissed={() => setActiveView('weakspots')}
          />
        )}

        {activeView === 'practice' && (
          <PracticeView
            themeMode={themeMode}
            progress={progress}
            preselectedChapter={preselectedChapter}
            onClearPreselectedChapter={() => setPreselectedChapter(null)}
            onRecordQuestionAnswer={handleRecordQuestionAnswer}
            onToggleFlag={handleToggleFlag}
          />
        )}

        {activeView === 'flashcards' && (
          <FlashcardsView
            progress={progress}
            themeMode={themeMode}
            onRateFlashcard={handleRateFlashcard}
          />
        )}

        {activeView === 'weakspots' && (
          <WeakSpotsView
            progress={progress}
            themeMode={themeMode}
            onRecordQuestionAnswer={handleRecordQuestionAnswer}
            onToggleFlag={handleToggleFlag}
            onGoPractice={() => setActiveView('practice')}
          />
        )}

        {activeView === 'blitz' && (
          <BlitzView
            progress={progress}
            themeMode={themeMode}
            onRecordQuestionAnswer={handleRecordQuestionAnswer}
            onRecordBlitzBest={handleRecordBlitzBest}
          />
        )}
      </main>

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-lg ${
            toast.tone === 'error' ? 'bg-rose-600' : 'bg-slate-900'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
