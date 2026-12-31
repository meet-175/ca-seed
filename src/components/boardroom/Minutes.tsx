import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  FileCheck2,
  Square,
} from 'lucide-react';
import type { AgendaItem } from '../../data/boardroom/types';
import type { ComputedMeetingVoteResult } from './legalChecks';
import {
  type FilingDeskHandoffPayload,
  type FilingRuleSpec,
  type GeneratedFilingItem,
  generateFilingsFromOutcome,
  saveFilingDeskHandoff,
} from './handoff';

export interface MinutesRubricPoint {
  id: string;
  criterion: string;
  detail: string;
  maxPoints: number;
}

export interface MinutesProps {
  scenarioId: string;
  companyName: string;
  cinOrRegNo: string;
  meetingType: string;
  /** ISO date string YYYY-MM-DD used to compute filing due dates. */
  meetingDate: string;
  agendaItem: AgendaItem;
  voteResult: ComputedMeetingVoteResult;
  rubric: MinutesRubricPoint[];
  modelResolution: string;
  modelMinute: string;
  filingRules: FilingRuleSpec[];
  onOpenFilingDesk?: (payload: FilingDeskHandoffPayload) => void;
  onCompleteMinutes?: (summary: {
    resolutionText: string;
    minuteText: string;
    rubricScore: number;
    rubricMax: number;
    filings: GeneratedFilingItem[];
  }) => void;
  className?: string;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export const Minutes: React.FC<MinutesProps> = ({
  scenarioId,
  companyName,
  cinOrRegNo,
  meetingType,
  meetingDate,
  agendaItem,
  voteResult,
  rubric,
  modelResolution,
  modelMinute,
  filingRules,
  onOpenFilingDesk,
  onCompleteMinutes,
  className = '',
}) => {
  const [resolutionText, setResolutionText] = useState('');
  const [minuteText, setMinuteText] = useState('');
  const [draftSubmitted, setDraftSubmitted] = useState(false);
  const [checkedRubricIds, setCheckedRubricIds] = useState<string[]>([]);
  const [rubricConfirmed, setRubricConfirmed] = useState(false);
  const [expandedPrefillId, setExpandedPrefillId] = useState<string | null>(null);
  const [lastDispatchedFilingId, setLastDispatchedFilingId] = useState<
    string | null
  >(null);

  const maxPoints = useMemo(
    () => rubric.reduce((sum, r) => sum + r.maxPoints, 0),
    [rubric]
  );

  const earnedPoints = useMemo(
    () =>
      rubric
        .filter((r) => checkedRubricIds.includes(r.id))
        .reduce((sum, r) => sum + r.maxPoints, 0),
    [rubric, checkedRubricIds]
  );

  const generatedFilings = useMemo(
    () =>
      rubricConfirmed
        ? generateFilingsFromOutcome({
            scenarioId,
            companyName,
            cinOrRegNo,
            meetingType,
            meetingDate,
            agendaItem,
            voteResult,
            draftedResolution: resolutionText.trim(),
            draftedMinute: minuteText.trim(),
            filingRules,
          })
        : [],
    [
      rubricConfirmed,
      scenarioId,
      companyName,
      cinOrRegNo,
      meetingType,
      meetingDate,
      agendaItem,
      voteResult,
      resolutionText,
      minuteText,
      filingRules,
    ]
  );

  const canSubmitDraft =
    resolutionText.trim().length >= 15 && minuteText.trim().length >= 15;

  const handleToggleRubric = (id: string) => {
    if (rubricConfirmed) return;
    setCheckedRubricIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmitDraft = () => {
    if (!canSubmitDraft) return;
    setDraftSubmitted(true);
  };

  const handleConfirmRubric = () => {
    setRubricConfirmed(true);
    const computed = generateFilingsFromOutcome({
      scenarioId,
      companyName,
      cinOrRegNo,
      meetingType,
      meetingDate,
      agendaItem,
      voteResult,
      draftedResolution: resolutionText.trim(),
      draftedMinute: minuteText.trim(),
      filingRules,
    });
    onCompleteMinutes?.({
      resolutionText: resolutionText.trim(),
      minuteText: minuteText.trim(),
      rubricScore: earnedPoints,
      rubricMax: maxPoints,
      filings: computed,
    });
  };

  const handleLaunchFilingDesk = (filing: GeneratedFilingItem) => {
    saveFilingDeskHandoff(filing.prefillPayload);
    setLastDispatchedFilingId(filing.id);
    onOpenFilingDesk?.(filing.prefillPayload);
  };

  return (
    <section
      aria-label={`Minutes & Statutory Filings: ${agendaItem.title}`}
      className={`space-y-6 ${className}`}
    >
      {/* Header Context */}
      <header className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
          <span className="font-semibold text-[#0F766E]">
            MINUTES &amp; POST-MEETING FILINGS
          </span>
          <span className="tabular-nums">
            {meetingType} · Date {meetingDate}
          </span>
        </div>
        <h3 className="font-editorial text-xl font-semibold text-[#0F2942]">
          {companyName} — {agendaItem.title}
        </h3>
        <p className="text-xs font-mono text-slate-600 tabular-nums">
          CIN {cinOrRegNo} · Vote Outcome:{' '}
          {voteResult.passed ? 'PASSED' : 'FAILED'} · Legal Verdict:{' '}
          {voteResult.legalValidity.verdict.toUpperCase()}
        </p>
      </header>

      {/* STAGE 1: DRAFT RESOLUTION WORDING & SHORT MINUTE */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5">
        <div className="space-y-1 border-b border-slate-200 pb-3">
          <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942]">
            1. Draft Formal Resolution Wording &amp; Short Meeting Minute
          </h4>
          <p className="text-xs text-slate-600">
            Record exact operative resolution text matching the vote outcome, plus a brief chronological minute capturing quorum, any procedural motions, and the Chair’s declaration.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`res-wording-${agendaItem.id}`}
                className="text-xs sm:text-sm font-semibold text-[#0F2942]"
              >
                Resolution Wording
              </label>
              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                {countWords(resolutionText)} words
              </span>
            </div>
            <textarea
              id={`res-wording-${agendaItem.id}`}
              rows={4}
              value={resolutionText}
              disabled={draftSubmitted}
              onChange={(e) => setResolutionText(e.target.value)}
              placeholder='Example: "RESOLVED THAT pursuant to Section ... of the Companies Act, 2013..." (or record that the resolution was NOT passed / adjourned).'
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/20 disabled:bg-slate-50 disabled:text-slate-700"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`short-minute-${agendaItem.id}`}
                className="text-xs sm:text-sm font-semibold text-[#0F2942]"
              >
                Short Minute Entry
              </label>
              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                {countWords(minuteText)} words
              </span>
            </div>
            <textarea
              id={`short-minute-${agendaItem.id}`}
              rows={3}
              value={minuteText}
              disabled={draftSubmitted}
              onChange={(e) => setMinuteText(e.target.value)}
              placeholder="Summarize quorum confirmation, key points raised, any poll demand / point of order / dissent, and final Chair declaration."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/20 disabled:bg-slate-50 disabled:text-slate-700"
            />
          </div>
        </div>

        {!draftSubmitted && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500">
              Complete both fields to unlock the model wording and rubric self-check.
            </span>
            <button
              type="button"
              onClick={handleSubmitDraft}
              disabled={!canSubmitDraft}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#173a5c] disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <span>Submit Draft &amp; Self-Mark</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* STAGE 2: MODEL ANSWER & SELF-MARKING RUBRIC */}
      {draftSubmitted && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942]">
                2. Compare Model Wording &amp; Self-Mark Against Rubric
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Tick each statutory drafting element you included accurately before generating filing obligations.
              </p>
            </div>
            <div className="font-mono tabular-nums text-sm font-bold text-[#0F2942]">
              {earnedPoints} / {maxPoints} Marks
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
              <p className="text-xs font-mono font-semibold text-[#0F766E]">
                MODEL RESOLUTION WORDING
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                {modelResolution}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1.5">
              <p className="text-xs font-mono font-semibold text-[#0F766E]">
                MODEL SHORT MINUTE
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                {modelMinute}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {rubric.map((pt) => {
              const checked = checkedRubricIds.includes(pt.id);
              return (
                <button
                  key={pt.id}
                  type="button"
                  disabled={rubricConfirmed}
                  onClick={() => handleToggleRubric(pt.id)}
                  aria-pressed={checked}
                  className={`w-full text-left rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {checked ? (
                      <CheckSquare
                        className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-0.5">
                      <p className="text-xs sm:text-sm font-semibold text-[#0F2942]">
                        {pt.criterion}
                      </p>
                      <p className="text-xs text-slate-600 leading-snug">
                        {pt.detail}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0F2942] tabular-nums shrink-0">
                    +{pt.maxPoints}
                  </span>
                </button>
              );
            })}
          </div>

          {!rubricConfirmed ? (
            <div className="flex flex-wrap items-center justify-end pt-2">
              <button
                type="button"
                onClick={handleConfirmRubric}
                className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#0d625b] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>Confirm Self-Mark &amp; Generate Filing Schedule</span>
              </button>
            </div>
          ) : (
            <div
              role="status"
              className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-medium text-[#065F46] flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Self-assessment recorded ({earnedPoints}/{maxPoints} marks). Post-meeting filing schedule generated below.
              </span>
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: FILINGS WITH DUE DATES & FILING DESK HANDOFF */}
      {rubricConfirmed && (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942]">
                3. Post-Meeting Statutory Filings &amp; Due Dates
              </h4>
              <p className="text-xs text-slate-600">
                Due dates calculated from meeting date {meetingDate}. Statutory day windows marked VERIFY.
              </p>
            </div>
            <span className="text-xs font-mono font-semibold text-[#0F2942] tabular-nums">
              {generatedFilings.length}{' '}
              {generatedFilings.length === 1 ? 'Action Item' : 'Action Items'}
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {generatedFilings.map((filing) => {
              const showPrefill = expandedPrefillId === filing.id;
              const dispatched = lastDispatchedFilingId === filing.id;

              return (
                <article key={filing.id} className="p-4 sm:p-5 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="font-bold text-[#0F2942]">
                          {filing.formCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{filing.authority}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#0F766E] tabular-nums">
                          <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Due {filing.dueDate}</span>
                        </span>
                      </div>

                      <h5 className="text-sm sm:text-base font-semibold text-[#0F2942]">
                        {filing.title}
                      </h5>

                      <p className="text-xs text-slate-600">
                        Window: {filing.dueWindowLabel} · Basis: {filing.statutoryBasis}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPrefillId(showPrefill ? null : filing.id)
                        }
                        className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F2942] cursor-pointer"
                      >
                        {showPrefill ? 'Hide Prefill Data' : 'Preview Prefill'}
                      </button>

                      <button
                        type="button"
                        disabled={filing.blockedByVoidVerdict}
                        onClick={() => handleLaunchFilingDesk(filing)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#173a5c] disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold text-white cursor-pointer"
                      >
                        <span>Open Filing Desk ({filing.formCode})</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {filing.cautionMessage && (
                    <div
                      role="alert"
                      className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2 ${
                        filing.blockedByVoidVerdict
                          ? 'bg-red-50 border-red-300 text-[#991B1B]'
                          : 'bg-amber-50 border-amber-300 text-[#92400E]'
                      }`}
                    >
                      <AlertTriangle
                        className="w-4 h-4 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{filing.cautionMessage}</span>
                    </div>
                  )}

                  {dispatched && (
                    <div
                      role="status"
                      className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-medium text-[#065F46] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Prefilled Filing Desk payload prepared for {filing.formCode} (Entry: {filing.filingDeskEntryId}).
                      </span>
                    </div>
                  )}

                  {showPrefill && (
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-2">
                      <p className="text-[11px] font-mono font-semibold text-slate-600">
                        PREFILLED FICTIONAL PAYLOAD · ENTRY ID: {filing.filingDeskEntryId}
                      </p>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                        {Object.entries(filing.prefillPayload.fields).map(
                          ([key, val]) => (
                            <div key={key} className="min-w-0">
                              <dt className="font-mono text-[11px] text-slate-500">
                                {key}
                              </dt>
                              <dd className="text-slate-800 break-words">
                                {val}
                              </dd>
                            </div>
                          )
                        )}
                      </dl>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default Minutes;
