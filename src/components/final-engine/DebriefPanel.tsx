import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type {
  CaseEngineMode,
  DebriefIssueRecord,
  FinalCaseDefinition,
  FindingRecordInput,
} from '../../data/final/types';
import { FinalScoreReport, getScoreWeights } from './scoring';
import { formatElapsedTime } from './storage';

export interface DebriefPanelProps {
  caseData: FinalCaseDefinition;
  report: FinalScoreReport;
  elapsedSeconds: number;
  flaggedExhibitIds: string[];
  selectedSampleIds?: string[];
  testingFindings?: Record<string, FindingRecordInput>;
  onReplay?: () => void;
  onReturnHome?: () => void;
  returnLabel?: string;
  mode?: CaseEngineMode;
}

function evaluateIssueFound(
  issue: DebriefIssueRecord,
  report: FinalScoreReport,
  flaggedSet: Set<string>,
  selectedSampleSet: Set<string>
): boolean {
  const decisionHit =
    (issue.detectionDecisionIds ?? []).some((id) => {
      const match = report.judgement.items.find((i) => i.question.id === id);
      return Boolean(match && match.optionCorrect);
    });

  const calcHit =
    (issue.detectionCalculationIds ?? []).some((id) => {
      const match = report.calculations.items.find((i) => i.question.id === id);
      return Boolean(match && match.isWithinTolerance);
    });

  const requiredExhibits = issue.detectionRequiredExhibitIds ?? [];
  const exhibitHit =
    requiredExhibits.length > 0 &&
    requiredExhibits.every((exId) => flaggedSet.has(exId));

  const sampleHit =
    (issue.detectionSampleIds ?? []).some((sampleId) =>
      selectedSampleSet.has(sampleId)
    );

  return decisionHit || calcHit || exhibitHit || sampleHit;
}

export const DebriefPanel: React.FC<DebriefPanelProps> = ({
  caseData,
  report,
  elapsedSeconds,
  flaggedExhibitIds,
  selectedSampleIds = [],
  testingFindings = {},
  onReplay,
  onReturnHome,
  returnLabel = 'Back',
  mode: modeProp,
}) => {
  const mode = modeProp ?? report.mode ?? caseData.mode ?? 'final';
  const isInter = mode === 'inter';
  const weights = getScoreWeights(mode);
  const [openFollowUps, setOpenFollowUps] = useState<Record<string, boolean>>({});
  const flaggedSet = new Set(flaggedExhibitIds);
  const selectedSampleSet = new Set(selectedSampleIds);
  const exhibitById = new Map(caseData.exhibits.map((e) => [e.id, e]));

  const toggleFollowUp = (id: string) => {
    setOpenFollowUps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Executive Outcome Header */}
      <section
        className={`rounded-xl border overflow-hidden ${
          report.passed
            ? 'border-emerald-500/45 bg-emerald-950/20'
            : 'border-rose-500/45 bg-rose-950/20'
        }`}
      >
        <div className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-start gap-4">
            {report.passed ? (
              <ShieldCheck
                className="w-8 h-8 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <AlertTriangle
                className="w-8 h-8 text-rose-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums">
                <span
                  className={
                    report.passed
                      ? 'text-emerald-300 font-semibold'
                      : 'text-rose-300 font-semibold'
                  }
                >
                  {report.passed
                    ? `PASS · Threshold ≥ ${weights.passMark}/100`
                    : !report.calcGatePassed
                      ? `CALC GATE NOT MET · Score ${report.totalScore}/${report.maxScore}`
                      : `BELOW PASS MARK · Required ≥ ${weights.passMark}/100`}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Elapsed {formatElapsedTime(elapsedSeconds)}</span>
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-white">
                {report.passed
                  ? isInter
                    ? 'Case Review — Passed'
                    : 'Engagement Audit Debrief — Standard Met'
                  : isInter
                    ? 'Case Review — Needs Another Look'
                    : 'Engagement Audit Debrief — Review Required'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {report.passed
                  ? isInter
                    ? 'Your evidence flags, calculations, decisions, and written self-assessment passed the 50-mark requirement.'
                    : 'Your combined evidence selection, quantitative working schedules, professional judgements, and self-assessed audit report cleared the 50-mark CA Final threshold.'
                  : isInter
                    ? 'Your total score was below 50 marks. Check every section below to see what you caught and what you missed before trying again.'
                    : 'Your total score fell below the 50-mark pass threshold. Review each audit category below before attempting a fresh shuffled run.'}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-left md:text-right font-mono tabular-nums">
            <div className="text-xs text-slate-400">
              {report.deductions.totalDeduction > 0
                ? `Computed Score (Raw ${report.rawScore} − ${report.deductions.totalDeduction} help)`
                : 'Final Computed Score'}
            </div>
            <div
              className={`text-4xl font-bold ${
                report.passed ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {report.totalScore}
              <span className="text-lg text-slate-400 font-normal">
                /{report.maxScore}
              </span>
            </div>
          </div>
        </div>

        {report.deductions.totalDeduction > 0 && (
          <div className="px-6 py-2.5 border-t border-slate-800/80 bg-slate-950/80 text-xs font-mono text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              Study Help Deductions Recorded:
              {report.deductions.refresherOpened
                ? ` Concept Refresher (−${report.deductions.refresherPoints})`
                : ''}
              {report.deductions.refresherOpened && report.deductions.hintsPoints > 0
                ? ' ·'
                : ''}
              {report.deductions.hintsPoints > 0
                ? ` ${report.deductions.hintsUnlockedCount} Hint Level${report.deductions.hintsUnlockedCount === 1 ? '' : 's'} (−${report.deductions.hintsPoints})`
                : ''}
            </span>
            <span className="tabular-nums">−{report.deductions.totalDeduction} pts total</span>
          </div>
        )}

        {/* 4-Category Breakdown Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-slate-800/80 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80 bg-slate-950/60">
          <div className="p-4 space-y-1 font-mono tabular-nums">
            <div className="text-xs text-slate-400">Evidence Flagging</div>
            <div className="text-xl font-semibold text-white">
              {report.evidence.score}
              <span className="text-xs text-slate-500">
                /{report.evidence.maxScore}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {report.evidence.truePositives.length}/{report.evidence.totalKeyExhibits} key ·{' '}
              {report.evidence.falsePositives.length} distractor
              {report.evidence.falsePositives.length === 1 ? '' : 's'}
            </div>
          </div>

          <div className="p-4 space-y-1 font-mono tabular-nums">
            <div className="text-xs text-slate-400">Calculations</div>
            <div className="text-xl font-semibold text-white">
              {report.calculations.score}
              <span className="text-xs text-slate-500">
                /{report.calculations.maxScore}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {report.calculations.correctCount}/{report.calculations.totalCount} within tolerance
            </div>
          </div>

          <div className="p-4 space-y-1 font-mono tabular-nums">
            <div className="text-xs text-slate-400">Judgement Decisions</div>
            <div className="text-xl font-semibold text-white">
              {report.judgement.score}
              <span className="text-xs text-slate-500">
                /{report.judgement.maxScore}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {report.judgement.fullyCorrectCount}/{report.judgement.totalCount} full credit
            </div>
          </div>

          <div className="p-4 space-y-1 font-mono tabular-nums">
            <div className="text-xs text-slate-400">Written (Self-Assessment)</div>
            <div className="text-xl font-semibold text-white">
              {report.written.score}
              <span className="text-xs text-slate-500">
                /{report.written.maxScore}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Rubric self-assessed score
            </div>
          </div>
        </div>
      </section>

      {/* Master Audit Issues Found / Missed Ledger */}
      {caseData.debriefIssues && caseData.debriefIssues.length > 0 && (
        <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-white">
              Master Issue Audit Trail — Found vs. Missed
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {
                caseData.debriefIssues.filter((issue) =>
                  evaluateIssueFound(issue, report, flaggedSet, selectedSampleSet)
                ).length
              }{' '}
              / {caseData.debriefIssues.length} issues identified
            </span>
          </div>
          <div className="divide-y divide-slate-800">
            {caseData.debriefIssues.map((issue) => {
              const found = evaluateIssueFound(
                issue,
                report,
                flaggedSet,
                selectedSampleSet
              );
              const provingLabels = issue.provingExhibitIds
                .map((id) => {
                  const ex = exhibitById.get(id);
                  return ex ? `${ex.code} (${ex.title})` : id;
                })
                .join(' · ');

              return (
                <div key={issue.id} className="p-4 sm:p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white">
                      {issue.title}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                        found ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {found ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Issue Identified</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Issue Missed</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {issue.summary}
                  </p>
                  <div className="pt-1 flex flex-col gap-1 text-xs font-mono">
                    <div className="text-sky-300">
                      Proving Exhibit(s):{' '}
                      <span className="text-slate-200">{provingLabels}</span>
                    </div>
                    <div className="text-amber-300">
                      SA / Legal Reference:{' '}
                      <span className="text-slate-200">
                        {issue.standardReference}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 1. Evidence Flagging Audit Trail */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white">
            1. Evidence Room Evaluation
          </h3>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {report.evidence.score} / {report.evidence.maxScore} pts
          </span>
        </div>
        <div className="divide-y divide-slate-800">
          {caseData.exhibits.map((ex) => {
            const wasFlagged = flaggedSet.has(ex.id);
            const status =
              ex.isKeyEvidence && wasFlagged
                ? 'correct-key'
                : ex.isKeyEvidence && !wasFlagged
                  ? 'missed-key'
                  : !ex.isKeyEvidence && wasFlagged
                    ? 'false-positive'
                    : 'ignored-distractor';

            return (
              <div key={ex.id} className="p-4 sm:p-5 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-mono text-slate-200 font-semibold">
                    {ex.code} · {ex.title}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono font-semibold ${
                      status === 'correct-key' || status === 'ignored-distractor'
                        ? 'text-emerald-400'
                        : status === 'missed-key'
                          ? 'text-amber-300'
                          : 'text-rose-400'
                    }`}
                  >
                    {status === 'correct-key' && (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Key Evidence Flagged</span>
                      </>
                    )}
                    {status === 'missed-key' && (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Missed Key Evidence</span>
                      </>
                    )}
                    {status === 'false-positive' && (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Distractor Flagged (Penalty)</span>
                      </>
                    )}
                    {status === 'ignored-distractor' && (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Distractor Correctly Excluded</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ex.evidenceRationale}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Calculations Audit Trail */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white">
            2. Quantitative Calculations Review
          </h3>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {report.calculations.score} / {report.calculations.maxScore} pts
          </span>
        </div>
        <div className="divide-y divide-slate-800">
          {report.calculations.items.map((item) => (
            <div key={item.question.id} className="p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-slate-100">
                  {item.question.title}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                    item.isWithinTolerance ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {item.isWithinTolerance ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Within Tolerance</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Outside Tolerance</span>
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono tabular-nums p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div>
                  <span className="text-slate-400">Your Answer: </span>
                  <span className="text-white font-semibold">
                    {item.parsedValue !== null
                      ? `${item.question.prefix ?? ''}${item.parsedValue}${item.question.suffix ? ` ${item.question.suffix}` : ''}`
                      : 'Blank / Invalid'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Expected: </span>
                  <span className="text-sky-300 font-semibold">
                    {item.question.prefix ?? ''}
                    {item.question.expectedValue}
                    {item.question.suffix ? ` ${item.question.suffix}` : ''}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Tolerance: </span>
                  <span className="text-slate-200">
                    ±{item.effectiveTolerance.toFixed(2)} {item.question.unitLabel}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Working:</strong> {item.question.solutionSteps}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Judgement Decisions Audit Trail */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white">
            3. Professional Judgement Decisions Review
          </h3>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {report.judgement.score} / {report.judgement.maxScore} pts
          </span>
        </div>
        <div className="divide-y divide-slate-800">
          {report.judgement.items.map((item) => {
            const chosenOpt = item.question.options.find(
              (o) => o.id === item.selectedOptionId
            );
            const correctOpt = item.question.options.find(
              (o) => o.id === item.question.correctOptionId
            );
            const citedLabels = item.citedExhibitIds
              .map((id) => exhibitById.get(id)?.code ?? id)
              .join(', ');
            const relevantLabels = item.question.relevantExhibitIds
              .map((id) => exhibitById.get(id)?.code ?? id)
              .join(', ');

            return (
              <div key={item.question.id} className="p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-slate-400">
                      {item.question.standardReference}
                    </div>
                    <h4 className="text-sm font-semibold text-white">
                      {item.question.title}
                    </h4>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                      item.optionCorrect && item.supportingExhibitValid
                        ? 'text-emerald-400'
                        : item.optionCorrect
                          ? 'text-amber-300'
                          : 'text-rose-400'
                    }`}
                  >
                    {item.optionCorrect && item.supportingExhibitValid ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Correct Judgement & Supporting Evidence</span>
                      </>
                    ) : item.optionCorrect ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Correct Judgement · Weak Exhibit Citation (75%)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Incorrect Judgement</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                    <div className="font-mono text-slate-400">Your Selection</div>
                    <p className="text-slate-200 leading-relaxed">
                      {chosenOpt ? chosenOpt.text : 'No option selected'}
                    </p>
                    <div className="pt-1 font-mono text-slate-400">
                      Cited Exhibits:{' '}
                      <span className="text-slate-200">
                        {citedLabels || 'None'}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                    <div className="font-mono text-emerald-300">
                      Recommended Audit Conclusion
                    </div>
                    <p className="text-emerald-50 leading-relaxed">
                      {correctOpt?.text}
                    </p>
                    <div className="pt-1 font-mono text-emerald-300/80">
                      Valid Supporting Exhibits: {relevantLabels}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Examiner Rationale:</strong> {item.question.debriefExplanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testing Findings Comparison (Condition / Criteria / Effect) */}
      {caseData.testingWorkbook &&
        caseData.testingWorkbook.findingSlots.length > 0 && (
          <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-white">
                Testing Working Papers — Recorded vs. Examiner Findings
              </h3>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {selectedSampleIds.length}/{caseData.testingWorkbook.sampleItems.length} samples tested
              </span>
            </div>
            <div className="divide-y divide-slate-800">
              {caseData.testingWorkbook.findingSlots.map((slot) => {
                const userFinding = testingFindings[slot.id] ?? {
                  condition: '',
                  criteria: '',
                  effect: '',
                };
                return (
                  <div key={slot.id} className="p-4 sm:p-5 space-y-3 text-xs">
                    <h4 className="text-sm font-semibold text-white">
                      {slot.title}
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                        <div className="font-mono text-slate-400">
                          Your Recorded Finding
                        </div>
                        <p className="text-slate-200 leading-relaxed">
                          <strong>Condition:</strong>{' '}
                          {userFinding.condition.trim() || 'Not recorded'}
                        </p>
                        <p className="text-slate-200 leading-relaxed">
                          <strong>Criteria:</strong>{' '}
                          {userFinding.criteria.trim() || 'Not recorded'}
                        </p>
                        <p className="text-slate-200 leading-relaxed">
                          <strong>Effect:</strong>{' '}
                          {userFinding.effect.trim() || 'Not recorded'}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-sky-950/15 border border-sky-500/30 space-y-2">
                        <div className="font-mono text-sky-300">
                          Examiner Working Paper Reference
                        </div>
                        <p className="text-slate-100 leading-relaxed">
                          <strong>Condition:</strong> {slot.modelCondition}
                        </p>
                        <p className="text-slate-100 leading-relaxed">
                          <strong>Criteria:</strong> {slot.modelCriteria}
                        </p>
                        <p className="text-slate-100 leading-relaxed">
                          <strong>Effect:</strong> {slot.modelEffect}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      {/* 4. Written Report Self-Assessment Recap */}
      <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-white">
            4. Written Report (Self-Assessment)
          </h3>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {report.written.score} / {report.written.maxScore} pts
          </span>
        </div>
        <div className="divide-y divide-slate-800">
          {report.written.items.map((item) => (
            <div key={item.question.id} className="p-4 sm:p-5 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  {item.question.title}
                </span>
                <span className="font-mono text-sky-300 tabular-nums">
                  Self-Assessed: {item.earnedRubricPoints} / {item.maxRubricPoints} rubric pts
                </span>
              </div>

              {item.missingKeyTerms.length > 0 ? (
                <p className="text-rose-300 font-mono">
                  Missing Key Terms Flagged: {item.missingKeyTerms.join(' · ')}
                </p>
              ) : (
                <p className="text-emerald-300 font-mono">
                  All key terms detected in submitted response.
                </p>
              )}

              <p className="text-slate-400">
                Ticked Rubric Criteria: {item.checkedRubricIds.length} of{' '}
                {item.question.rubric.length} (Self-Assessment).
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Exam-Style Follow-Up Questions */}
      {caseData.followUpQuestions && caseData.followUpQuestions.length > 0 && (
        <section className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>
                {isInter
                  ? 'Exam-Style Practice Questions'
                  : 'CA Final Exam-Style Follow-Up Questions'}
              </span>
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {caseData.followUpQuestions.length} questions
            </span>
          </div>
          <div className="divide-y divide-slate-800">
            {caseData.followUpQuestions.map((fq, idx) => {
              const isOpen = Boolean(openFollowUps[fq.id]);
              return (
                <div key={fq.id} className="p-4 sm:p-5 space-y-3">
                  <button
                    type="button"
                    onClick={() => toggleFollowUp(fq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-mono text-amber-300">
                        Follow-Up {idx + 1} · {fq.standardReference}
                      </div>
                      <div className="text-sm font-medium text-white leading-snug">
                        {fq.question}
                      </div>
                    </div>
                    <span className="mt-1 text-slate-400 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="p-4 rounded-lg border border-slate-800 bg-slate-950 text-xs text-slate-200 leading-relaxed space-y-1.5">
                      <div className="font-mono text-sky-300 font-semibold">
                        Suggested CA Final Answer
                      </div>
                      <p>{fq.suggestedAnswer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Footer Actions */}
      {(onReplay || onReturnHome) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
          {onReplay ? (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-semibold text-slate-100 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Start Fresh Shuffled Attempt</span>
            </button>
          ) : (
            <div />
          )}

          {onReturnHome && (
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{returnLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
