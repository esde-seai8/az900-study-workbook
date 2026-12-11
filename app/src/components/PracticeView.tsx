import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Play,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { DOMAINS, questionBank } from '../data/bank';
import type {
  PersistedProgress,
  Question,
  QuestionSource,
  QuestionType,
  ThemeMode,
  UserAnswer,
} from '../types/quiz';
import { evaluateSession, hasAnySelection, scoreQuestion, shuffleArray } from '../utils/scoring';
import { QuestionCard } from './QuestionCard';

interface PracticeViewProps {
  themeMode: ThemeMode;
  progress: PersistedProgress;
  preselectedChapter: number | null;
  onClearPreselectedChapter: () => void;
  onRecordQuestionAnswer: (question: Question, answer: UserAnswer) => void;
  onToggleFlag: (questionId: string) => void;
}

export function PracticeView({
  themeMode,
  progress,
  preselectedChapter,
  onClearPreselectedChapter,
  onRecordQuestionAnswer,
  onToggleFlag,
}: PracticeViewProps) {
  const [selectedDomains, setSelectedDomains] = useState<number[]>([]);
  const [selectedChapters, setSelectedChapters] = useState<number[]>(
    preselectedChapter ? [preselectedChapter] : []
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | QuestionSource>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | QuestionType>('all');
  const [shuffleOrder, setShuffleOrder] = useState(true);
  const [sessionLimit, setSessionLimit] = useState<number | 'all'>(15);

  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (preselectedChapter !== null) {
      setSelectedDomains([]);
      setSelectedChapters([preselectedChapter]);
      setSelectedTopicId('all');
      setSessionQuestions(null);
      setFinished(false);
      onClearPreselectedChapter();
    }
  }, [preselectedChapter, onClearPreselectedChapter]);

  const availableChapters = useMemo(() => {
    if (selectedDomains.length === 0) return questionBank.chapters;
    return questionBank.chapters.filter((ch) => selectedDomains.includes(ch.domain));
  }, [selectedDomains]);

  const availableTopics = useMemo(() => {
    const chNums =
      selectedChapters.length > 0
        ? selectedChapters
        : availableChapters.map((c) => c.number);
    return questionBank.chapters
      .filter((c) => chNums.includes(c.number))
      .flatMap((c) => c.topics);
  }, [selectedChapters, availableChapters]);

  const matchingQuestions = useMemo(() => {
    return questionBank.questions.filter((q) => {
      if (selectedDomains.length > 0 && !selectedDomains.includes(q.domain)) return false;
      if (selectedChapters.length > 0 && !selectedChapters.includes(q.chapterNumber)) return false;
      if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) return false;
      if (sourceFilter !== 'all' && q.source !== sourceFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [selectedDomains, selectedChapters, selectedTopicId, sourceFilter, typeFilter]);

  const toggleDomain = (d: number) => {
    setSelectedTopicId('all');
    setSelectedDomains((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  };

  const toggleChapter = (ch: number) => {
    setSelectedTopicId('all');
    setSelectedChapters((prev) =>
      prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]
    );
  };

  const startSession = () => {
    if (matchingQuestions.length === 0) return;
    const ordered = shuffleOrder ? shuffleArray(matchingQuestions) : matchingQuestions;
    const sliced = sessionLimit === 'all' ? ordered : ordered.slice(0, sessionLimit);
    setSessionQuestions(sliced);
    setAnswers({});
    setRevealed({});
    setCurrentIdx(0);
    setFinished(false);
  };

  if (sessionQuestions === null) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="mb-5 flex items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Chapter &amp; Domain Practice
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Target specific domains, chapters, or topics with immediate partial-credit grading
                and explanations.
              </p>
            </div>
            <div className="rounded-xl bg-indigo-50 px-3.5 py-2 text-center">
              <div className="text-lg font-extrabold text-indigo-700">
                {matchingQuestions.length}
              </div>
              <div className="text-[11px] font-semibold text-indigo-600">Matching Qs</div>
            </div>
          </div>

          <div className="space-y-5">
            {/* Domain Filters */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                <Filter className="h-3.5 w-3.5" /> Domains (Leave empty for all)
              </label>
              <div className="flex flex-wrap gap-2">
                {DOMAINS.map((d) => {
                  const active = selectedDomains.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => toggleDomain(d.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Domain {d.id}: {d.name} ({d.weight})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chapter Filters */}
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">
                Chapters
              </label>
              <div className="grid gap-2 sm:grid-cols-3">
                {availableChapters.map((ch) => {
                  const active = selectedChapters.includes(ch.number);
                  return (
                    <button
                      key={ch.number}
                      type="button"
                      onClick={() => toggleChapter(ch.number)}
                      className={`rounded-xl border p-2.5 text-left text-xs transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold">Chapter {ch.number}</div>
                      <div className="mt-0.5 line-clamp-1 text-slate-500">{ch.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic, Source, Type & Limit */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">Topic</label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="all">All Topics (incl. Final Ref)</option>
                  {availableTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.id}: {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">Source Pool</label>
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value as 'all' | QuestionSource)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="all">All Sources (185)</option>
                  <option value="chapter">Chapter Tests Only (135)</option>
                  <option value="final">Final Practice Test Only (50)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">Question Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'all' | QuestionType)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="all">All Types</option>
                  <option value="single">Single Choice</option>
                  <option value="multi">Multi-Select</option>
                  <option value="yesno">Yes / No Scenario</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-600">Session Size</label>
                <select
                  value={String(sessionLimit)}
                  onChange={(e) =>
                    setSessionLimit(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="10">10 Questions</option>
                  <option value="15">15 Questions</option>
                  <option value="25">25 Questions</option>
                  <option value="all">All Matching ({matchingQuestions.length})</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShuffleOrder((s) => !s)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  shuffleOrder
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                    : 'border-slate-300 bg-white text-slate-600'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                Shuffle Questions: {shuffleOrder ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                disabled={matchingQuestions.length === 0}
                onClick={startSession}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:opacity-40"
              >
                <Play className="h-4 w-4" />
                Start Practice Session
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const summary = evaluateSession(sessionQuestions, answers);
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-500" />
          <h2 className="text-2xl font-extrabold text-slate-900">Practice Session Complete!</h2>
          <p className="mt-1 text-sm text-slate-600">
            Score: <strong>{summary.earnedPoints} / {summary.maxPoints} pts</strong> (Scaled:{' '}
            <strong>{summary.scaledScore} / 1000</strong>)
          </p>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <span className="text-emerald-700">
              Full Credit: <strong>{summary.fullyCorrectCount}</strong>
            </span>
            <span className="text-amber-700">
              Partial: <strong>{summary.partialCount}</strong>
            </span>
            <span className="text-rose-700">
              Missed: <strong>{summary.incorrectCount + summary.unansweredCount}</strong>
            </span>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
            >
              <RotateCcw className="h-4 w-4" />
              Practice Again
            </button>
            <button
              type="button"
              onClick={() => setSessionQuestions(null)}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Change Filters
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeQ = sessionQuestions[currentIdx];
  const isRevealed = Boolean(revealed[activeQ.id]);
  const activeAnswer = answers[activeQ.id];
  const hasChoice = hasAnySelection(activeQ, activeAnswer);

  const checkAnswer = () => {
    if (!hasChoice || isRevealed) return;
    setRevealed((prev) => ({ ...prev, [activeQ.id]: true }));
    onRecordQuestionAnswer(activeQ, activeAnswer!);
  };

  const checkedCount = Object.keys(revealed).length;
  const liveScore = scoreQuestion(activeQ, activeAnswer);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <BookOpen className="h-4 w-4 text-indigo-600" />
          <span>
            Question {currentIdx + 1} of {sessionQuestions.length}
          </span>
          <span className="text-xs font-medium text-slate-500">
            ({checkedCount} checked)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSessionQuestions(null)}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          Change Filters
        </button>
      </div>

      <QuestionCard
        question={activeQ}
        answer={activeAnswer}
        onChange={(ans) => setAnswers((prev) => ({ ...prev, [activeQ.id]: ans }))}
        showResult={isRevealed}
        flagged={Boolean(progress.questionStats[activeQ.id]?.flagged)}
        onToggleFlag={() => onToggleFlag(activeQ.id)}
        themeMode={themeMode}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <div className="flex items-center gap-2.5">
          {!isRevealed ? (
            <button
              type="button"
              disabled={!hasChoice}
              onClick={checkAnswer}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-40"
            >
              Check Answer
            </button>
          ) : (
            <span className="text-xs font-bold text-slate-600">
              Earned {liveScore.earnedPoints} / {liveScore.maxPoints} pts
            </span>
          )}

          {currentIdx < sessionQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Finish Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
