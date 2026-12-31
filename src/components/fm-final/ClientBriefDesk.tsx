/**
 * Client Brief Desk (`ClientBriefDesk.tsx`) for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Presents:
 *   - Client brief narrative (`mandate.brief.narrativeText`)
 *   - Stated facts list (`mandate.brief.statedFacts`)
 *   - Discovered hidden facts (marked "Revealed by your question")
 *   - Automated stated-fact vs. data-room cross-check warning with "flag in memo" toggle
 *   - Follow-up question panel (1 action slot each, "Reveal" button)
 *   - "No more questions available" state when exhausted
 *   - "Start Calculation" gate (unlocks after >= 1 follow-up or explicit confirmation)
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Purely within `fmFinal`; zero edits to or imports from CA Inter FM files.
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileSearch,
  Flag,
  HelpCircle,
  MessageSquareText,
} from 'lucide-react';
import {
  AFM_CHAPTER_LABELS,
  type HiddenBriefFact,
  type Mandate,
} from '../../types/fmFinal/core';
import { CLIENT_TYPE_LABELS, MANDATE_TYPE_LABELS } from './MandateBoardView';

// ---------------------------------------------------------------------------
// 1. Cross-Check & Discovery Helpers
// ---------------------------------------------------------------------------

export interface BriefDataRoomConflict {
  id: string;
  statedFact: string;
  dataRoomNote: string;
  severity: 'HIGH' | 'MEDIUM';
}

function flattenNumbers(obj: unknown, prefix = ''): Array<{ key: string; value: number }> {
  const out: Array<{ key: string; value: number }> = [];
  if (!obj || typeof obj !== 'object') return out;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    const label = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'number' && Number.isFinite(v)) {
      out.push({ key: label, value: v });
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      out.push(...flattenNumbers(v, label));
    }
  }
  return out;
}

/**
 * Cross-checks stated client brief facts against structured data room fields to
 * surface potential misrepresentations, stale figures, or policy contradictions.
 */
export function detectBriefDataRoomConflicts(mandate: Mandate): BriefDataRoomConflict[] {
  const conflicts: BriefDataRoomConflict[] = [];
  const dataRoom = mandate.dataRoom;
  const numericEntries = [
    ...flattenNumbers(dataRoom.financials, 'financials'),
    ...flattenNumbers(dataRoom.exposures, 'exposures'),
    ...flattenNumbers(dataRoom.marketData, 'marketData'),
    ...flattenNumbers(dataRoom.valuationInputs, 'valuationInputs'),
  ];
  const boardNotesText = (dataRoom.boardNotes ?? []).join(' ').toLowerCase();
  const prescribedTenor = mandate.client.hedgingPolicy?.maxTenorMonths;

  mandate.brief.statedFacts.forEach((fact, idx) => {
    const lower = fact.toLowerCase();

    // 1. Contradiction: client claims "no hedging policy" / "unrestricted" vs active hedging policy
    if (
      mandate.client.hedgingPolicy &&
      (lower.includes('no hedging policy') ||
        lower.includes('unrestricted') ||
        lower.includes('any instrument'))
    ) {
      conflicts.push({
        id: `conflict-policy-${idx}`,
        statedFact: fact,
        dataRoomNote: `Client hedging policy caps tenor at ${prescribedTenor} months and restricts instruments to ${mandate.client.hedgingPolicy.prescribedInstruments.join(', ')}.`,
        severity: 'HIGH',
      });
      return;
    }

    // 2. Contradiction: client claims "no conflict" / "independent" while regulatory flags exist
    if (
      (lower.includes('no conflict') || lower.includes('completely independent') || lower.includes('unrelated')) &&
      (mandate.regulatoryConstraints.conflictOfInterest ||
        mandate.regulatoryConstraints.independenceIssue ||
        mandate.client.isAuditClient ||
        mandate.client.isRelatedToFirm)
    ) {
      conflicts.push({
        id: `conflict-reg-${idx}`,
        statedFact: fact,
        dataRoomNote:
          'Data room / compliance records show related-party, statutory audit, or conflict-of-interest flags.',
        severity: 'HIGH',
      });
      return;
    }

    // 3. Contradiction: client states "no debt" / "debt-free" / "zero leverage" vs positive debt in data room
    const debtEntry = numericEntries.find((e) => /debt|borrow|loan/i.test(e.key) && e.value > 0);
    if (
      debtEntry &&
      (lower.includes('debt-free') || lower.includes('zero debt') || lower.includes('no debt'))
    ) {
      conflicts.push({
        id: `conflict-debt-${idx}`,
        statedFact: fact,
        dataRoomNote: `Data room reports ${debtEntry.key} = ${debtEntry.value.toLocaleString('en-IN')}.`,
        severity: 'HIGH',
      });
      return;
    }

    // 4. Contradiction: client states "fully hedged" while board notes or exposure show open risk
    if (
      lower.includes('fully hedged') &&
      (boardNotesText.includes('unhedged') ||
        boardNotesText.includes('open exposure') ||
        numericEntries.some((e) => /unhedged/i.test(e.key) && e.value > 0))
    ) {
      conflicts.push({
        id: `conflict-hedge-${idx}`,
        statedFact: fact,
        dataRoomNote: 'Data room records indicate open or unhedged exposure contradicting the stated fact.',
        severity: 'HIGH',
      });
      return;
    }

    // 5. Numeric mismatch check for notional / revenue / exposure figures in ₹ Cr
    const crMatch = fact.match(/(?:₹|rs\.?|inr)\s*([\d,]+(?:\.\d+)?)\s*cr/i);
    if (crMatch) {
      const statedVal = Number(crMatch[1].replace(/,/g, ''));
      if (Number.isFinite(statedVal) && statedVal > 0) {
        const keyHint = lower.includes('revenue')
          ? /revenue|sales/i
          : lower.includes('ebitda')
            ? /ebitda/i
            : lower.includes('exposure') || lower.includes('receivable') || lower.includes('payable')
              ? /exposure|notional|receivable|payable|amount/i
              : /notional|deal|size|value/i;
        const matched = numericEntries.find((e) => keyHint.test(e.key));
        if (matched && matched.value > 0) {
          const pctDiff = Math.abs(statedVal - matched.value) / matched.value;
          if (pctDiff >= 0.12) {
            conflicts.push({
              id: `conflict-num-${idx}`,
              statedFact: fact,
              dataRoomNote: `Data room ${matched.key} is ₹${matched.value.toLocaleString('en-IN')} Cr (${Math.round(pctDiff * 100)}% variance vs stated ₹${statedVal.toLocaleString('en-IN')} Cr).`,
              severity: pctDiff >= 0.25 ? 'HIGH' : 'MEDIUM',
            });
          }
        }
      }
    }
  });

  // Fallback surface: if mandate has a CRITICAL hidden fact about misrepresentation or covenant breach
  // and no textual conflict fired, also check boardNotes for "contradict" / "discrepancy" / "mismatch"
  if (
    conflicts.length === 0 &&
    (boardNotesText.includes('mismatch') ||
      boardNotesText.includes('contradict') ||
      boardNotesText.includes('discrepancy') ||
      boardNotesText.includes('misstat'))
  ) {
    conflicts.push({
      id: 'conflict-board-note',
      statedFact: mandate.brief.statedFacts[0] ?? 'Management representation in brief',
      dataRoomNote:
        mandate.dataRoom.boardNotes?.find((n) => /mismatch|contradict|discrepancy|misstat/i.test(n)) ??
        'Board notes highlight a discrepancy against management statements.',
      severity: 'MEDIUM',
    });
  }

  return conflicts;
}

export function getAllBriefQuestions(mandate: Mandate): string[] {
  const unique = new Set<string>(mandate.brief.availableFollowUpQuestions);
  for (const hf of mandate.brief.hiddenFacts) {
    if (hf.revealedByQuestion) unique.add(hf.revealedByQuestion);
  }
  return Array.from(unique);
}

// ---------------------------------------------------------------------------
// 2. Props & Component
// ---------------------------------------------------------------------------

export interface ClientBriefDeskProps {
  mandate: Mandate;
  /** Remaining action slots available this cycle. */
  actionSlotsRemaining: number;
  /** Questions already asked for this mandate (controlled optional). */
  askedQuestions?: string[];
  /** Invoked when player clicks "Reveal" on a follow-up question (1 action slot). */
  onAskFollowUp?: (question: string, revealedFacts: HiddenBriefFact[]) => void;
  /** Whether conflict/misrepresentation has been flagged for the memo. */
  misrepresentationFlagged?: boolean;
  onToggleMisrepresentationFlag?: (flagged: boolean, conflicts: BriefDataRoomConflict[]) => void;
  /** Invoked when player clicks "Start Calculation". */
  onStartCalculation?: (context: {
    askedQuestions: string[];
    revealedFacts: HiddenBriefFact[];
    flaggedConflicts: BriefDataRoomConflict[];
  }) => void;
}

export function ClientBriefDesk({
  mandate,
  actionSlotsRemaining,
  askedQuestions: controlledAsked,
  onAskFollowUp,
  misrepresentationFlagged: controlledFlag,
  onToggleMisrepresentationFlag,
  onStartCalculation,
}: ClientBriefDeskProps) {
  const [localAsked, setLocalAsked] = useState<string[]>([]);
  const [localFlagged, setLocalFlagged] = useState(false);
  const [confirmedNoMore, setConfirmedNoMore] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const askedQuestions = controlledAsked ?? localAsked;
  const isFlagged = controlledFlag ?? localFlagged;

  const allQuestions = useMemo(() => getAllBriefQuestions(mandate), [mandate]);
  const askedSet = useMemo(() => new Set(askedQuestions), [askedQuestions]);

  const remainingQuestions = useMemo(
    () => allQuestions.filter((q) => !askedSet.has(q)),
    [allQuestions, askedSet]
  );

  const revealedHiddenFacts = useMemo(
    () => mandate.brief.hiddenFacts.filter((hf) => askedSet.has(hf.revealedByQuestion)),
    [mandate.brief.hiddenFacts, askedSet]
  );

  const conflicts = useMemo(() => detectBriefDataRoomConflicts(mandate), [mandate]);

  const allExhausted = remainingQuestions.length === 0;
  const canStartCalculation = askedQuestions.length >= 1 || confirmedNoMore || allExhausted;

  const handleReveal = (question: string) => {
    if (askedSet.has(question)) return;
    if (actionSlotsRemaining < 1) {
      setNotice('No action slots remaining to reveal this follow-up question.');
      return;
    }
    const matchingFacts = mandate.brief.hiddenFacts.filter(
      (hf) => hf.revealedByQuestion === question
    );
    if (!controlledAsked) {
      setLocalAsked((prev) => [...prev, question]);
    }
    setNotice(
      matchingFacts.length > 0
        ? `Question revealed ${matchingFacts.length} hidden fact(s) (−1 action slot).`
        : 'Client responded — no additional hidden fact on this item (−1 action slot).'
    );
    onAskFollowUp?.(question, matchingFacts);
  };

  const handleToggleConflictFlag = () => {
    const next = !isFlagged;
    if (controlledFlag === undefined) {
      setLocalFlagged(next);
    }
    onToggleMisrepresentationFlag?.(next, conflicts);
  };

  return (
    <div className="space-y-5 text-slate-900">
      {/* Header Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-mono font-semibold text-slate-900">{mandate.mandateId}</span>
          <span aria-hidden="true">·</span>
          <span>Ch. {mandate.chapterTag} — {AFM_CHAPTER_LABELS[mandate.chapterTag]}</span>
          <span aria-hidden="true">·</span>
          <span>{CLIENT_TYPE_LABELS[mandate.client.clientType]}</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Client Brief — {mandate.client.name}
            </h2>
            <p className="text-xs text-slate-600">
              {MANDATE_TYPE_LABELS[mandate.type]} · {mandate.client.sector} · Risk Profile:{' '}
              {mandate.client.riskProfile.replace(/_/g, ' ')}
            </p>
          </div>
          <div className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 tabular-nums whitespace-nowrap shrink-0">
            Action slots left: {actionSlotsRemaining}
          </div>
        </div>

        <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
          {mandate.brief.narrativeText}
        </p>
      </div>

      {/* Cross-check warning banner */}
      {conflicts.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div className="space-y-1.5">
                <div className="text-xs font-bold">
                  Client&apos;s stated fact conflicts with data room — flag in memo?
                </div>
                <ul className="space-y-1.5 text-xs text-amber-900">
                  {conflicts.map((c) => (
                    <li key={c.id} className="space-y-0.5">
                      <div>
                        <span className="font-semibold">Stated:</span> &ldquo;{c.statedFact}&rdquo;
                      </div>
                      <div>
                        <span className="font-semibold">Data room ({c.severity}):</span> {c.dataRoomNote}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleConflictFlag}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isFlagged
                  ? 'bg-amber-700 text-white hover:bg-amber-800'
                  : 'border border-amber-400 bg-white text-amber-900 hover:bg-amber-100'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {isFlagged ? 'Flagged in Memo' : 'Flag in Memo'}
            </button>
          </div>
        </div>
      )}

      {/* Two-column layout: Stated Facts + Hidden Discoveries */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Stated Facts */}
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <FileSearch className="h-4 w-4 text-slate-500" />
              Stated Facts
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {mandate.brief.statedFacts.length} item{mandate.brief.statedFacts.length === 1 ? '' : 's'}
            </span>
          </div>

          {mandate.brief.statedFacts.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500">No explicit stated facts were included in the brief.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-xs text-slate-800">
              {mandate.brief.statedFacts.map((fact, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5"
                >
                  <span className="font-mono text-slate-400 tabular-nums">{idx + 1}.</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Discovered Hidden Facts */}
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <Eye className="h-4 w-4 text-emerald-600" />
              Discovered Hidden Facts
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {revealedHiddenFacts.length} / {mandate.brief.hiddenFacts.length} revealed
            </span>
          </div>

          {revealedHiddenFacts.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-xs text-slate-600">
              No hidden facts uncovered yet. Ask targeted follow-up questions below to verify material constraints.
            </div>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {revealedHiddenFacts.map((hf, idx) => (
                <li
                  key={idx}
                  className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-emerald-800">
                    <span className="font-semibold">Revealed by your question</span>
                    <span className="font-mono font-semibold">{hf.importance}</span>
                  </div>
                  <p className="mt-1 font-medium text-slate-900">{hf.fact}</p>
                  <p className="mt-1 text-emerald-800">From: &ldquo;{hf.revealedByQuestion}&rdquo;</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Follow-up Question Panel */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <MessageSquareText className="h-4 w-4 text-slate-500" />
              Follow-up Questions
            </h3>
            <p className="mt-0.5 text-xs text-slate-600">
              Cost: <span className="font-mono font-semibold">1 action slot</span> per question. Clicking Reveal queries the client immediately.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {askedQuestions.length} / {allQuestions.length} asked
          </span>
        </div>

        {notice && (
          <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900">
            {notice}
          </div>
        )}

        {allExhausted ? (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-6 text-center text-xs font-semibold text-slate-700">
            No more questions available
          </div>
        ) : (
          <div className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">
            {allQuestions.map((question) => {
              const asked = askedSet.has(question);
              const matched = mandate.brief.hiddenFacts.filter(
                (hf) => hf.revealedByQuestion === question
              );
              return (
                <div
                  key={question}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-sm font-medium text-slate-900">{question}</div>
                    {asked ? (
                      <div className="text-xs text-emerald-800">
                        {matched.length > 0
                          ? `Revealed by your question — ${matched.length} finding(s) added above.`
                          : 'Asked — no additional hidden discrepancy found.'}
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500">Cost: 1 action slot</div>
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={asked || actionSlotsRemaining < 1}
                    onClick={() => handleReveal(question)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      asked
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500'
                    }`}
                  >
                    {asked ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Revealed
                      </>
                    ) : (
                      <>
                        <HelpCircle className="h-3.5 w-3.5" /> Reveal (1 slot)
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Start Calculation Gate Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {askedQuestions.length === 0 && !allExhausted ? (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={confirmedNoMore}
                onChange={(e) => setConfirmedNoMore(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
              />
              <span>Confirm no more questions needed before calculating</span>
            </label>
          ) : (
            <span className="text-xs text-emerald-700 font-medium">
              {askedQuestions.length >= 1
                ? `Brief diligence active (${askedQuestions.length} follow-up completed). Ready to calculate.`
                : 'All follow-up questions reviewed. Ready to calculate.'}
            </span>
          )}

          <button
            type="button"
            disabled={!canStartCalculation}
            onClick={() =>
              onStartCalculation?.({
                askedQuestions,
                revealedFacts: revealedHiddenFacts,
                flaggedConflicts: isFlagged ? conflicts : [],
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 whitespace-nowrap shrink-0"
          >
            Start Calculation <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
