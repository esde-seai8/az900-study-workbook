import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { questionBank } from '../data/bank';
import type { Flashcard, PersistedProgress, ThemeMode } from '../types/quiz';
import { FormattedMarkdown } from '../utils/formatText';
import { shuffleArray } from '../utils/scoring';

interface FlashcardsViewProps {
  progress: PersistedProgress;
  themeMode: ThemeMode;
  onRateFlashcard: (cardId: string, status: 'learning' | 'mastered') => void;
}

type CardFilter = 'all' | 'review' | 'unseen' | 'mastered';

export function FlashcardsView({
  progress,
  themeMode,
  onRateFlashcard,
}: FlashcardsViewProps) {
  const isArcade = themeMode === 'arcade';
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<CardFilter>('all');
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const deck: Flashcard[] = useMemo(() => {
    const filtered = questionBank.flashcards.filter((card) => {
      if (chapterFilter !== 'all' && card.chapterNumber !== chapterFilter) return false;
      const st = progress.flashcardStats[card.id]?.status ?? 'new';
      if (statusFilter === 'mastered') return st === 'mastered';
      if (statusFilter === 'unseen') return st === 'new';
      if (statusFilter === 'review') return st === 'learning' || st === 'new';
      return true;
    });
    return shuffled ? shuffleArray(filtered) : filtered;
  }, [chapterFilter, statusFilter, shuffled, shuffleSeed, progress.flashcardStats]);

  const safeIdx = deck.length > 0 ? Math.min(currentIdx, deck.length - 1) : 0;
  const activeCard = deck[safeIdx];

  const handleRate = (status: 'learning' | 'mastered') => {
    if (!activeCard) return;
    onRateFlashcard(activeCard.id, status);
    setIsFlipped(false);
    if (safeIdx < deck.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setCurrentIdx(0);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {/* Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Active-Recall Flashcards</h1>
            <p className="text-sm text-slate-600">
              All {questionBank.stats.flashcards} conceptual Q&amp;A prompts across 27 topics.
            </p>
          </div>
          <span className="rounded-xl bg-violet-50 px-3.5 py-2 text-xs font-bold text-violet-700">
            Deck Size: {deck.length} cards
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={String(chapterFilter)}
            onChange={(e) => {
              setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
              setCurrentIdx(0);
              setIsFlipped(false);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
          >
            <option value="all">All 9 Chapters (108 cards)</option>
            {questionBank.chapters.map((ch) => (
              <option key={ch.number} value={ch.number}>
                Ch. {ch.number}: {ch.title}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'review', label: 'Needs Review' },
                { id: 'unseen', label: 'Unseen' },
                { id: 'mastered', label: 'Mastered' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.id);
                  setCurrentIdx(0);
                  setIsFlipped(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  statusFilter === tab.id
                    ? 'bg-violet-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShuffled((s) => !s);
              setShuffleSeed((n) => n + 1);
              setCurrentIdx(0);
              setIsFlipped(false);
            }}
            className={`ml-auto inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              shuffled
                ? 'border-violet-300 bg-violet-50 text-violet-700'
                : 'border-slate-300 bg-white text-slate-600'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle {shuffled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Card Stage */}
      {!activeCard ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
          <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
          <h2 className="text-lg font-bold text-slate-900">No flashcards match this filter!</h2>
          <p className="mt-1 text-sm text-slate-500">
            Switch to &ldquo;All&rdquo; or pick another chapter to keep reviewing.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Card {safeIdx + 1} of {deck.length} • {activeCard.displayNumber}
            </span>
            <span>
              Chapter {activeCard.chapterNumber} • Topic {activeCard.topicId}
            </span>
          </div>

          {/* Flip Card */}
          <div
            onClick={() => setIsFlipped((f) => !f)}
            className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-violet-300 sm:p-8"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  isFlipped
                    ? 'bg-emerald-100 text-emerald-800'
                    : isArcade
                      ? 'bg-violet-100 text-violet-800'
                      : 'bg-blue-50 text-[#0078D4]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                {isFlipped ? 'Model Answer' : 'Question Prompt'}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                <RotateCw className="h-3.5 w-3.5" /> Click card to flip
              </span>
            </div>

            {!isFlipped ? (
              <div className="flex min-h-[200px] flex-col justify-center">
                <div className="mb-2 text-xs font-semibold text-slate-400">
                  {activeCard.topicTitle}
                </div>
                <div className="text-lg font-bold leading-relaxed text-slate-900 sm:text-xl">
                  <FormattedMarkdown text={activeCard.question} />
                </div>
              </div>
            ) : (
              <div className="min-h-[200px] space-y-4">
                <div className="rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-500">
                  <FormattedMarkdown text={activeCard.question} />
                </div>
                <div className="text-[15px] text-slate-800">
                  <FormattedMarkdown text={activeCard.answer} />
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <button
                type="button"
                disabled={safeIdx >= deck.length - 1}
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIdx((i) => Math.min(deck.length - 1, i + 1));
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleRate('learning')}
                className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-800 hover:bg-amber-100"
              >
                Review Again
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                Got It! {isArcade ? '(+10 XP)' : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
