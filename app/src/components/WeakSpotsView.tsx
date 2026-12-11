import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronRight, Play, Sparkles } from 'lucide-react';
import { questionBank } from '../data/bank';
import type { PersistedProgress, Question, ThemeMode, UserAnswer } from '../types/quiz';
import { hasAnySelection, scoreQuestion } from '../utils/scoring';
import { getWeakSpotQuestions } from '../utils/storage';
import { QuestionCard } from './QuestionCard';

interface WeakSpotsViewProps {
  progress: PersistedProgress;
  themeMode: ThemeMode;
  onRecordQuestionAnswer: (question: Question, answer: UserAnswer) => void;
  onToggleFlag: (questionId: string) => void;
  onGoPractice: () => void;
}

type WeakTab = 'all' | 'missed' | 'flagged';

export function WeakSpotsView({
  progress,
  themeMode,
  onRecordQuestionAnswer,
  onToggleFlag,
  onGoPractice,
}: WeakSpotsViewProps) {
  const [tab, setTab] = useState<WeakTab>('all');
  const [drillQueue, setDrillQueue] = useState<Question[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const weakData = useMemo(
    () => getWeakSpotQuestions(questionBank.questions, progress),
    [progress]
  );

  const activePool =
    tab === 'missed'
      ? weakData.missed
      : tab === 'flagged'
        ? weakData.flagged
        : weakData.combined;

  const startDrill = () => {
    if (activePool.length === 0) return;
    setDrillQueue([...activePool]);
    setIdx(0);
    setAnswers({});
    setRevealed({});
  };

  if (drillQueue !== null) {
    const q = drillQueue[idx];
    if (!q) {
      return (
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <Sparkles className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
          <h2 className="text-xl font-extrabold text-slate-900">Weak-Spot Drill Complete!</h2>
          <p className="mt-1 text-sm text-slate-600">
            Any question you answered with full credit has been cleared from your missed queue.
          </p>
          <button
            type="button"
            onClick={() => setDrillQueue(null)}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Back to Weak Spots Overview
          </button>
        </div>
      );
    }

    const ans = answers[q.id];
    const isRevealed = Boolean(revealed[q.id]);
    const canCheck = hasAnySelection(q, ans);
    const res = scoreQuestion(q, ans);

    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="text-sm font-bold text-slate-900">
            Weak-Spot Drill • Question {idx + 1} of {drillQueue.length}
          </div>
          <button
            type="button"
            onClick={() => setDrillQueue(null)}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            Exit Drill
          </button>
        </div>

        <QuestionCard
          question={q}
          answer={ans}
          onChange={(a) => setAnswers((prev) => ({ ...prev, [q.id]: a }))}
          showResult={isRevealed}
          flagged={Boolean(progress.questionStats[q.id]?.flagged)}
          onToggleFlag={() => onToggleFlag(q.id)}
          themeMode={themeMode}
        />

        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-slate-500">
            {isRevealed && res.isFullyCorrect && (
              <span className="text-emerald-700">
                Full credit earned! Cleared from missed queue.
              </span>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            {!isRevealed ? (
              <button
                type="button"
                disabled={!canCheck}
                onClick={() => {
                  if (!canCheck) return;
                  setRevealed((prev) => ({ ...prev, [q.id]: true }));
                  onRecordQuestionAnswer(q, ans!);
                }}
                className="rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-40"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIdx((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
              >
                {idx < drillQueue.length - 1 ? 'Next Weak Spot' : 'Finish Drill'}
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Weak-Spot &amp; Mistakes Queue</h1>
            <p className="mt-1 text-sm text-slate-600">
              Questions stay here whenever you earn less than full credit or flag them for review.
            </p>
          </div>
          <button
            type="button"
            disabled={activePool.length === 0}
            onClick={startDrill}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-40"
          >
            <Play className="h-4 w-4" />
            Drill {activePool.length} Question{activePool.length === 1 ? '' : 's'}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All Weak Spots (${weakData.combined.length})` },
              { id: 'missed', label: `Missed / Partial (${weakData.missed.length})` },
              { id: 'flagged', label: `Flagged (${weakData.flagged.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                tab === item.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {activePool.length === 0 ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-10 text-center">
          <CheckCircle2 className="mx-auto mb-3 h-11 w-11 text-emerald-600" />
          <h2 className="text-lg font-extrabold text-slate-900">Clean Slate — Zero Weak Spots!</h2>
          <p className="mt-1 text-sm text-slate-600">
            You have no pending missed or flagged questions in this view. Try a Mock Exam or Chapter
            Practice to test more topics.
          </p>
          <button
            type="button"
            onClick={onGoPractice}
            className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            Go to Practice Mode
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {activePool.map((q) => {
            const st = progress.questionStats[q.id];
            return (
              <div
                key={q.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-slate-900">{q.displayNumber}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                      Domain {q.domain} • Ch. {q.chapterNumber}
                    </span>
                    {st && st.attempts > 0 && st.lastEarned < st.lastMax && (
                      <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 font-bold text-rose-700">
                        <AlertTriangle className="h-3 w-3" />
                        Last: {st.lastEarned}/{st.lastMax} pts
                      </span>
                    )}
                    {st?.flagged && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-800">
                        Flagged
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-700">{q.stem}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
