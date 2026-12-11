import { CheckCircle2, Flag, HelpCircle, MinusCircle, XCircle } from 'lucide-react';
import type { Question, ThemeMode, UserAnswer, YesNoValue } from '../types/quiz';
import { FormattedMarkdown } from '../utils/formatText';
import { scoreQuestion } from '../utils/scoring';

interface QuestionCardProps {
  question: Question;
  answer?: UserAnswer;
  onChange: (answer: UserAnswer) => void;
  showResult: boolean;
  disabled?: boolean;
  flagged?: boolean;
  onToggleFlag?: () => void;
  themeMode: ThemeMode;
  questionLabel?: string;
  hideMetaTags?: boolean;
}

export function QuestionCard({
  question,
  answer,
  onChange,
  showResult,
  disabled = false,
  flagged = false,
  onToggleFlag,
  themeMode,
  questionLabel,
  hideMetaTags = false,
}: QuestionCardProps) {
  const isArcade = themeMode === 'arcade';
  const score = showResult ? scoreQuestion(question, answer) : null;
  const maxSelect = question.selectCount ?? 2;
  const selectedOptions = answer?.selectedOptions ?? [];
  const selectedStatements = answer?.selectedStatements ?? [null, null, null];

  const handleSingleSelect = (key: string) => {
    if (disabled || showResult) return;
    onChange({ selectedOptions: [key] });
  };

  const handleMultiToggle = (key: string) => {
    if (disabled || showResult) return;
    const exists = selectedOptions.includes(key);
    if (exists) {
      onChange({ selectedOptions: selectedOptions.filter((k) => k !== key) });
    } else if (selectedOptions.length < maxSelect) {
      onChange({ selectedOptions: [...selectedOptions, key] });
    }
  };

  const handleStatementSelect = (rowIndex: number, value: YesNoValue) => {
    if (disabled || showResult) return;
    const next = [...selectedStatements];
    while (next.length < 3) next.push(null);
    next[rowIndex] = value;
    onChange({ selectedStatements: next });
  };

  const typeBadgeLabel =
    question.type === 'single'
      ? 'Single Choice (1 pt)'
      : question.type === 'multi'
        ? `Multi-Select — Choose ${maxSelect} (${maxSelect} pts)`
        : 'Yes / No Scenario (3 pts)';

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-xs sm:p-6 ${
        isArcade ? 'border-slate-200' : 'border-slate-300'
      }`}
    >
      {/* Top Meta Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2.5 py-1 text-xs font-bold ${
              isArcade ? 'bg-indigo-100 text-indigo-800' : 'bg-blue-50 text-[#0078D4]'
            }`}
          >
            {questionLabel ?? question.displayNumber}
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {typeBadgeLabel}
          </span>
          {!hideMetaTags && (
            <>
              <span className="rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-800">
                Domain {question.domain}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                Chapter {question.chapterNumber}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {showResult && score && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                score.isFullyCorrect
                  ? 'bg-emerald-100 text-emerald-800'
                  : score.isPartial
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
              }`}
            >
              {score.isFullyCorrect ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : score.isPartial ? (
                <MinusCircle className="h-3.5 w-3.5" />
              ) : (
                <XCircle className="h-3.5 w-3.5" />
              )}
              {score.earnedPoints} / {score.maxPoints} pts
            </span>
          )}

          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                flagged
                  ? 'border-amber-300 bg-amber-50 text-amber-700'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Flag className={`h-3.5 w-3.5 ${flagged ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{flagged ? 'Flagged' : 'Flag'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Stem */}
      <div className="mb-5 text-[15px] font-medium text-slate-900 sm:text-base">
        <FormattedMarkdown text={question.stem} />
      </div>

      {/* Multi-select helper counter */}
      {question.type === 'multi' && !showResult && (
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500">
          <span>Select exactly {maxSelect} options (partial credit awarded per correct choice)</span>
          <span
            className={
              selectedOptions.length === maxSelect
                ? 'font-bold text-indigo-700'
                : 'text-slate-600'
            }
          >
            Selected {selectedOptions.length} / {maxSelect}
          </span>
        </div>
      )}

      {/* Single Choice & Multi-Select Options */}
      {(question.type === 'single' || question.type === 'multi') && question.options && (
        <div className="space-y-2.5">
          {question.options.map((opt) => {
            const isSelected = selectedOptions.includes(opt.key);
            const isCorrectOpt = question.correctOptionKeys?.includes(opt.key) ?? false;
            const atLimit =
              question.type === 'multi' && !isSelected && selectedOptions.length >= maxSelect;

            let cardStyle = 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30';
            let keyBadgeStyle = 'border-slate-300 bg-slate-50 text-slate-700';

            if (!showResult && isSelected) {
              cardStyle = isArcade
                ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500'
                : 'border-[#0078D4] bg-blue-50/70 ring-1 ring-[#0078D4]';
              keyBadgeStyle = isArcade
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-[#0078D4] bg-[#0078D4] text-white';
            } else if (showResult) {
              if (isSelected && isCorrectOpt) {
                cardStyle = 'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500';
                keyBadgeStyle = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOpt) {
                cardStyle = 'border-rose-400 bg-rose-50/80 ring-1 ring-rose-400';
                keyBadgeStyle = 'border-rose-600 bg-rose-600 text-white';
              } else if (!isSelected && isCorrectOpt) {
                cardStyle = 'border-emerald-400 border-dashed bg-emerald-50/40';
                keyBadgeStyle = 'border-emerald-600 bg-white text-emerald-700';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50/50 opacity-75';
              }
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={disabled || showResult || atLimit}
                onClick={() =>
                  question.type === 'single'
                    ? handleSingleSelect(opt.key)
                    : handleMultiToggle(opt.key)
                }
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all disabled:cursor-default ${
                  atLimit ? 'opacity-55' : ''
                } ${cardStyle}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${keyBadgeStyle}`}
                >
                  {opt.key}
                </span>
                <div className="flex-1 text-sm text-slate-800 sm:text-[15px]">
                  <FormattedMarkdown text={opt.text} />
                </div>
                {showResult && isCorrectOpt && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {showResult && isSelected && !isCorrectOpt && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Yes/No Scenario Table */}
      {question.type === 'yesno' && question.statements && (
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-4 py-3">Statement</th>
                <th className="w-24 px-3 py-3 text-center">Yes</th>
                <th className="w-24 px-3 py-3 text-center">No</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {question.statements.map((stmt, idx) => {
                const chosen = selectedStatements[idx] ?? null;
                const expected = question.correctStatements?.[idx];
                const rowCorrect = showResult && chosen === expected;

                return (
                  <tr
                    key={idx}
                    className={
                      showResult
                        ? rowCorrect
                          ? 'bg-emerald-50/45'
                          : 'bg-rose-50/45'
                        : 'hover:bg-slate-50/60'
                    }
                  >
                    <td className="px-4 py-3.5 text-slate-800">
                      <div className="flex items-start gap-2">
                        <span className="font-semibold text-slate-500">{idx + 1}.</span>
                        <div className="flex-1">
                          <FormattedMarkdown text={stmt} />
                          {showResult && expected && (
                            <div className="mt-1 text-xs font-semibold">
                              {rowCorrect ? (
                                <span className="text-emerald-700">Correct ({expected}) • +1 pt</span>
                              ) : (
                                <span className="text-rose-700">
                                  Expected: {expected} {chosen ? `(You selected ${chosen})` : '(Unanswered)'}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    {(['Yes', 'No'] as const).map((val) => {
                      const active = chosen === val;
                      const isExpected = expected === val;
                      let btnClass =
                        'border-slate-300 bg-white text-slate-700 hover:border-blue-400';

                      if (!showResult && active) {
                        btnClass = isArcade
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-[#0078D4] bg-[#0078D4] text-white';
                      } else if (showResult) {
                        if (active && isExpected) {
                          btnClass = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (active && !isExpected) {
                          btnClass = 'border-rose-600 bg-rose-600 text-white';
                        } else if (!active && isExpected) {
                          btnClass = 'border-emerald-500 border-dashed bg-emerald-50 text-emerald-800';
                        } else {
                          btnClass = 'border-slate-200 bg-slate-50 text-slate-400';
                        }
                      }

                      return (
                        <td key={val} className="px-2 py-3 text-center">
                          <button
                            type="button"
                            disabled={disabled || showResult}
                            onClick={() => handleStatementSelect(idx, val)}
                            className={`w-16 rounded-lg border px-2 py-1.5 text-xs font-bold transition-all disabled:cursor-default ${btnClass}`}
                          >
                            {val}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Detailed Explanation */}
      {showResult && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <HelpCircle className="h-4 w-4 text-blue-600" />
              <span>Detailed Explanation</span>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Domain {question.domain}: {question.domainName} • Ch. {question.chapterNumber}
            </span>
          </div>
          <FormattedMarkdown text={question.explanation} />
        </div>
      )}
    </div>
  );
}
