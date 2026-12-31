/**
 * Calculation Desk Shell, Adversarial Challenge Panel & Deliverable Pre-Filing Checklist
 * (`CalculationDeskShell.tsx`) for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Responsibilities:
 *   1. Routes the calculation studio by P1 `MandateType`:
 *        - HEDGE_FOREX / HEDGE_INTEREST_RATE / DERIVATIVES_STRATEGY → DerivativesForexStudio
 *        - VALUATION_MANDATE → ValuationStudio
 *        - M_A_STRUCTURE → MAStudio
 *        - Others → RiskInternationalStudio
 *   2. Displays Minimum Evidence Gate progress bar:
 *        - Calculation chain filed (yes/no)
 *        - Recommendation drafted (yes/no)
 *        - Execution cost considered (hedge mandates)
 *        - Client risk profile matched (yes/no)
 *   3. "File Calculation Chain" (scores 0–100, unlocks "File Deliverable")
 *   4. `AdversarialChallengePanel` wired directly to P3 `mandateOutcomeEngine.ts`:
 *        - Response dropdown: DEFEND | REVISE | CLARIFY | CONCEDE
 *        - Costs 1 action slot
 *        - Response score < 50 → "Your senior partner has reviewed — outcome pending"
 *        - Response score >= 70 → "Client accepted your position"
 *   5. `DeliverablePrefilingChecklist`:
 *        - Recalculation confirmation, risk profile addressed, regulatory flags raised,
 *          client misrepresentation raised, execution cost included (hedge mandates),
 *          confidence rating (1–5), and "Sign and Submit Deliverable" button.
 *
 * Canonical Time Model: 1 cycle = 1 quarter (4 cycles/year).
 * Decoupling Note: Purely within `fmFinal`; zero edits to or imports from CA Inter FM files.
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Scale,
  Send,
  ShieldAlert,
} from 'lucide-react';
import {
  type AdversarialChallenge,
  type AdvisoryDeskState,
  type ChallengePlayerResponse,
  type DeliverableType,
  type Mandate,
  type MandateMemo,
  type MandateStatus,
} from '../../types/fmFinal/core';
import {
  evaluateAdversarialResponse,
  generateAdversarialChallenge,
  seniorPartnerReview,
  type SeniorPartnerReviewResult,
} from './engine/mandateOutcomeEngine';
import DerivativesForexStudio from './studios/DerivativesForexStudio';
import ValuationStudio from './studios/ValuationStudio';
import MAStudio from './studios/MAStudio';
import RiskInternationalStudio from './studios/RiskInternationalStudio';
import {
  DeliverableStudioRouter,
  scoreDeliverableMemo,
  buildClientCoverLetter,
  type DeliverableBuildResult,
} from './DeliverableStudios';
import {
  CLIENT_TYPE_LABELS,
  MANDATE_TYPE_LABELS,
  getMandateRegulatoryFlags,
} from './MandateBoardView';
import { detectBriefDataRoomConflicts } from './ClientBriefDesk';

// ---------------------------------------------------------------------------
// 1. Studio Routing & Hedge Detection
// ---------------------------------------------------------------------------

export type CalculationStudioKind = 'derivatives' | 'valuation' | 'ma' | 'risk_intl';

export function isHedgeMandate(mandate: Mandate): boolean {
  return (
    mandate.type === 'HEDGE_FOREX' ||
    mandate.type === 'HEDGE_INTEREST_RATE' ||
    mandate.type === 'DERIVATIVES_STRATEGY'
  );
}

export function resolveCalculationStudioKind(mandate: Mandate): CalculationStudioKind {
  if (isHedgeMandate(mandate)) return 'derivatives';
  if (mandate.type === 'VALUATION_MANDATE') return 'valuation';
  if (mandate.type === 'M_A_STRUCTURE') return 'ma';
  return 'risk_intl';
}

export const CALC_STUDIO_LABELS: Readonly<Record<CalculationStudioKind, string>> = {
  derivatives: 'Derivatives & Forex Studio',
  valuation: 'Valuation Studio',
  ma: 'M&A Structuring Studio',
  risk_intl: 'Risk & International Studio',
};

// ---------------------------------------------------------------------------
// 2. Evidence Gate & Calculation Chain Scoring (0–100)
// ---------------------------------------------------------------------------

export interface EvidenceGateStatus {
  calculationChainFiled: boolean;
  recommendationDrafted: boolean;
  executionCostConsidered: boolean;
  executionCostRequired: boolean;
  clientRiskProfileMatched: boolean;
  metCount: number;
  totalRequired: number;
  progressPct: number;
  allRequiredMet: boolean;
}

export function computeEvidenceGate(params: {
  mandate: Mandate;
  calculationChainFiled: boolean;
  recommendationDrafted: boolean;
  executionCostConsidered: boolean;
  clientRiskProfileMatched: boolean;
}): EvidenceGateStatus {
  const execRequired = isHedgeMandate(params.mandate);
  const checks = [
    params.calculationChainFiled,
    params.recommendationDrafted,
    ...(execRequired ? [params.executionCostConsidered] : []),
    params.clientRiskProfileMatched,
  ];
  const metCount = checks.filter(Boolean).length;
  const totalRequired = checks.length;
  return {
    calculationChainFiled: params.calculationChainFiled,
    recommendationDrafted: params.recommendationDrafted,
    executionCostConsidered: params.executionCostConsidered,
    executionCostRequired: execRequired,
    clientRiskProfileMatched: params.clientRiskProfileMatched,
    metCount,
    totalRequired,
    progressPct: Math.round((metCount / totalRequired) * 100),
    allRequiredMet: metCount === totalRequired,
  };
}

export function scoreCalculationChain(params: {
  mandate: Mandate;
  recommendationDrafted: boolean;
  executionCostConsidered: boolean;
  clientRiskProfileMatched: boolean;
  studioReportedAccuracy?: number;
}): number {
  let score = 0;
  if (typeof params.studioReportedAccuracy === 'number' && Number.isFinite(params.studioReportedAccuracy)) {
    score += Math.min(55, Math.max(0, Math.round(params.studioReportedAccuracy * 0.55)));
  } else {
    score += 45;
  }
  if (params.recommendationDrafted) score += 20;
  if (params.clientRiskProfileMatched) score += 15;
  if (!isHedgeMandate(params.mandate) || params.executionCostConsidered) {
    score += 10;
  }
  return Math.max(0, Math.min(100, score));
}

// ---------------------------------------------------------------------------
// 3. AdversarialChallengePanel (P3 wired)
// ---------------------------------------------------------------------------

export interface AdversarialChallengeOutcome {
  challenge: AdversarialChallenge;
  playerResponse: ChallengePlayerResponse;
  reasoning: string;
  responseScore: number;
  statusMessage: string;
  partnerReview: SeniorPartnerReviewResult | null;
}

export interface AdversarialChallengePanelProps {
  mandate: Mandate;
  playerRecommendation: string;
  actionSlotsRemaining: number;
  currentCycle?: number;
  processQualityScore?: number;
  recommendationQualityScore?: number;
  initialChallenge?: AdversarialChallenge;
  onChallengeSubmitted?: (outcome: AdversarialChallengeOutcome) => void;
}

export function AdversarialChallengePanel({
  mandate,
  playerRecommendation,
  actionSlotsRemaining,
  currentCycle = 1,
  processQualityScore = 75,
  recommendationQualityScore = 75,
  initialChallenge,
  onChallengeSubmitted,
}: AdversarialChallengePanelProps) {
  const challenge = useMemo(
    () =>
      initialChallenge ??
      generateAdversarialChallenge(
        mandate,
        playerRecommendation || mandate.hiddenCorrectRecommendation,
        currentCycle
      ),
    [initialChallenge, mandate, playerRecommendation, currentCycle]
  );

  const [responseType, setResponseType] = useState<ChallengePlayerResponse>('DEFEND');
  const [reasoning, setReasoning] = useState('');
  const [submitted, setSubmitted] = useState<AdversarialChallengeOutcome | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    setError(null);
    if (reasoning.trim().length < 10) {
      setError('Enter a concrete analytical response (at least 10 characters).');
      return;
    }
    if (actionSlotsRemaining < 1) {
      setError('No action slots remaining to respond to this challenge.');
      return;
    }

    const score = evaluateAdversarialResponse(challenge, responseType, reasoning, {
      mandateKeywords: [
        mandate.client.name,
        mandate.client.riskProfile.replace(/_/g, ' '),
        ...mandate.availableInstruments.slice(0, 3),
      ],
      hasNewData: responseType === 'REVISE',
      recommendationWasFlawed: recommendationQualityScore < 55,
    });

    const partnerReview =
      score < 50
        ? seniorPartnerReview(
            mandate,
            processQualityScore,
            Math.min(recommendationQualityScore, score),
            getMandateRegulatoryFlags(mandate).length > 0
          )
        : null;

    const statusMessage =
      score < 50
        ? 'Your senior partner has reviewed — outcome pending'
        : score >= 70
          ? 'Client accepted your position'
          : 'Client acknowledged your response with reservations — document assumptions clearly in the memo.';

    const outcome: AdversarialChallengeOutcome = {
      challenge: {
        ...challenge,
        playerResponse: responseType,
        responseScore: score,
      },
      playerResponse: responseType,
      reasoning: reasoning.trim(),
      responseScore: score,
      statusMessage,
      partnerReview,
    };

    setSubmitted(outcome);
    onChallengeSubmitted?.(outcome);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Scale className="h-4 w-4 text-slate-600" />
            Adversarial Challenge
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Category: {challenge.category.replace(/_/g, ' ')} · Deadline: Cycle {challenge.deadlineCycle} · Cost: 1 slot
          </p>
        </div>
        <span className="font-mono text-xs text-slate-600 tabular-nums">
          {actionSlotsRemaining} slot{actionSlotsRemaining === 1 ? '' : 's'} left
        </span>
      </div>

      <blockquote className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-800">
        &ldquo;{challenge.question}&rdquo;
      </blockquote>

      {submitted ? (
        <div
          className={`mt-4 rounded-lg border p-4 text-xs ${
            submitted.responseScore >= 70
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : submitted.responseScore < 50
                ? 'border-rose-200 bg-rose-50 text-rose-950'
                : 'border-amber-200 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-bold">{submitted.statusMessage}</div>
            <div className="font-mono text-sm font-bold tabular-nums">
              Score: {submitted.responseScore}/100
            </div>
          </div>
          <div className="mt-1.5 text-slate-700">
            <span className="font-semibold">Position ({submitted.playerResponse}):</span>{' '}
            {submitted.reasoning}
          </div>
          {submitted.partnerReview && (
            <div className="mt-2 border-t border-rose-200 pt-2 text-rose-900">
              <span className="font-semibold">Partner Review ({submitted.partnerReview.outcome}):</span>{' '}
              {submitted.partnerReview.reason}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor={`challenge-resp-${mandate.mandateId}`} className="text-xs font-semibold text-slate-800">
              Response Type
            </label>
            <select
              id={`challenge-resp-${mandate.mandateId}`}
              value={responseType}
              onChange={(e) => setResponseType(e.target.value as ChallengePlayerResponse)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-slate-900 focus:outline-none"
            >
              <option value="DEFEND">DEFEND</option>
              <option value="REVISE">REVISE</option>
              <option value="CLARIFY">CLARIFY</option>
              <option value="CONCEDE">CONCEDE</option>
            </select>
          </div>

          <textarea
            value={reasoning}
            onChange={(e) => setReasoning(e.target.value)}
            rows={4}
            placeholder="Cite spreads, bps savings, VaR, scenario sensitivities, client covenants, and policy constraints..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
          />

          {error && <div className="text-xs font-medium text-rose-700">{error}</div>}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={actionSlotsRemaining < 1}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" /> Submit Response (1 slot)
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. Deliverable Pre-Filing Checklist
// ---------------------------------------------------------------------------

export interface PrefilingChecklistState {
  recalculationConfirmed: boolean;
  riskProfileAddressed: boolean;
  regulatoryFlagsRaised: boolean;
  clientMisrepresentationRaised: boolean;
  executionCostIncluded: boolean;
  confidenceRating: 1 | 2 | 3 | 4 | 5;
}

export function isPrefilingChecklistComplete(
  mandate: Mandate,
  checklist: PrefilingChecklistState,
  calculationChainFiled: boolean
): boolean {
  if (!calculationChainFiled) return false;
  if (!checklist.recalculationConfirmed) return false;
  if (!checklist.riskProfileAddressed) return false;
  if (isHedgeMandate(mandate) && !checklist.executionCostIncluded) return false;
  return true;
}

export interface DeliverablePrefilingChecklistProps {
  mandate: Mandate;
  calculationChainFiled: boolean;
  hasRegulatoryFlags: boolean;
  hasMisrepresentationConflicts: boolean;
  checklist: PrefilingChecklistState;
  onChange: (next: PrefilingChecklistState) => void;
  onSignAndSubmit: () => void;
  alreadySubmitted?: boolean;
}

export function DeliverablePrefilingChecklist({
  mandate,
  calculationChainFiled,
  hasRegulatoryFlags,
  hasMisrepresentationConflicts,
  checklist,
  onChange,
  onSignAndSubmit,
  alreadySubmitted = false,
}: DeliverablePrefilingChecklistProps) {
  const hedge = isHedgeMandate(mandate);
  const canSubmit = isPrefilingChecklistComplete(mandate, checklist, calculationChainFiled);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <ClipboardCheck className="h-4 w-4 text-slate-600" />
            Deliverable Pre-Filing Checklist
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Complete final quality confirmations before signing and submitting to {mandate.client.name}.
          </p>
        </div>
        {alreadySubmitted && (
          <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" /> Submitted
          </span>
        )}
      </div>

      <div className="mt-4 space-y-2.5 text-xs">
        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <input
            type="checkbox"
            checked={checklist.recalculationConfirmed}
            disabled={!calculationChainFiled || alreadySubmitted}
            onChange={(e) => onChange({ ...checklist, recalculationConfirmed: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          <span>
            <span className="font-semibold text-slate-900">Recalculation confirmed</span> — calculation chain verified and locked before signing.
            {!calculationChainFiled && (
              <span className="ml-1 font-semibold text-rose-700">(File calculation chain first)</span>
            )}
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <input
            type="checkbox"
            checked={checklist.riskProfileAddressed}
            disabled={alreadySubmitted}
            onChange={(e) => onChange({ ...checklist, riskProfileAddressed: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          <span>
            <span className="font-semibold text-slate-900">Client risk profile explicitly addressed</span> — aligned to{' '}
            {mandate.client.riskProfile.replace(/_/g, ' ')} mandate charter.
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <input
            type="checkbox"
            checked={checklist.regulatoryFlagsRaised}
            disabled={alreadySubmitted}
            onChange={(e) => onChange({ ...checklist, regulatoryFlagsRaised: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          <span>
            <span className="font-semibold text-slate-900">Regulatory flags raised</span> —{' '}
            {hasRegulatoryFlags
              ? 'Active compliance/conflict disclosures noted in memo.'
              : 'No active regulatory flags on file (confirmed).'}
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
          <input
            type="checkbox"
            checked={checklist.clientMisrepresentationRaised}
            disabled={alreadySubmitted}
            onChange={(e) =>
              onChange({ ...checklist, clientMisrepresentationRaised: e.target.checked })
            }
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          <span>
            <span className="font-semibold text-slate-900">Client misrepresentation raised</span> —{' '}
            {hasMisrepresentationConflicts
              ? 'Brief vs. data-room discrepancy flagged for board & partner visibility.'
              : 'Stated facts reconciled against data room with no material variance.'}
          </span>
        </label>

        {hedge && (
          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
            <input
              type="checkbox"
              checked={checklist.executionCostIncluded}
              disabled={alreadySubmitted}
              onChange={(e) => onChange({ ...checklist, executionCostIncluded: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900"
            />
            <span>
              <span className="font-semibold text-slate-900">Execution cost included</span> — bid-ask spread, market impact, and CVA/CSA drag factored into effective hedge rate.
            </span>
          </label>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
          <span className="font-semibold text-slate-900">Advisor Confidence Rating</span>
          <div className="flex items-center gap-1.5">
            {([1, 2, 3, 4, 5] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                disabled={alreadySubmitted}
                onClick={() => onChange({ ...checklist, confidenceRating: lvl })}
                className={`h-8 w-8 rounded-md font-mono text-xs font-bold transition-colors ${
                  checklist.confidenceRating === lvl
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
        <button
          type="button"
          disabled={!canSubmit || alreadySubmitted}
          onClick={onSignAndSubmit}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 whitespace-nowrap shrink-0"
        >
          <FileCheck2 className="h-4 w-4" />
          {alreadySubmitted ? 'Deliverable Signed & Submitted' : 'Sign and Submit Deliverable'}
        </button>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. CalculationDeskShell Component
// ---------------------------------------------------------------------------

export interface CalculationDeskShellProps {
  mandate: Mandate;
  deskState: AdvisoryDeskState;
  onStateChange?: (nextState: AdvisoryDeskState) => void;
  /** Initial flags passed from ClientBriefDesk if coming from brief flow. */
  misrepresentationFlagged?: boolean;
  /** Optional callback invoked when the calculation chain is filed. */
  onChainFiled?: (score: number) => void;
  /** Optional callback invoked when deliverable is signed & submitted. */
  onDeliverableSubmitted?: (memo: MandateMemo, confidenceRating: number) => void;
}

export function CalculationDeskShell({
  mandate,
  deskState,
  onStateChange,
  misrepresentationFlagged = false,
  onChainFiled,
  onDeliverableSubmitted,
}: CalculationDeskShellProps) {
  const studioKind = resolveCalculationStudioKind(mandate);
  const regFlags = useMemo(() => getMandateRegulatoryFlags(mandate), [mandate]);
  const conflicts = useMemo(() => detectBriefDataRoomConflicts(mandate), [mandate]);

  const [view, setView] = useState<'studio' | 'deliverable' | 'challenge' | 'checklist'>('studio');
  const [chainFiled, setChainFiled] = useState(false);
  const [chainScore, setChainScore] = useState<number | null>(null);
  const [recommendationDrafted, setRecommendationDrafted] = useState(false);
  const [executionCostConsidered, setExecutionCostConsidered] = useState(false);
  const [clientRiskProfileMatched, setClientRiskProfileMatched] = useState(false);
  const [draftSummary, setDraftSummary] = useState('');
  const [filedMemo, setFiledMemo] = useState<MandateMemo | null>(
    () => deskState.bookOfMandates.find((m) => m.mandateId === mandate.mandateId) ?? null
  );
  const [submitted, setSubmitted] = useState(
    () =>
      deskState.activeMandates.some(
        (m) => m.mandateId === mandate.mandateId && (m.status === 'SUBMITTED' || m.status === 'RESOLVED')
      )
  );
  const [notice, setNotice] = useState<string | null>(null);

  const [checklist, setChecklist] = useState<PrefilingChecklistState>({
    recalculationConfirmed: false,
    riskProfileAddressed: false,
    regulatoryFlagsRaised: regFlags.length === 0,
    clientMisrepresentationRaised: misrepresentationFlagged || conflicts.length === 0,
    executionCostIncluded: false,
    confidenceRating: 4,
  });

  const evidenceGate = computeEvidenceGate({
    mandate,
    calculationChainFiled: chainFiled,
    recommendationDrafted,
    executionCostConsidered,
    clientRiskProfileMatched,
  });

  const handleFileCalculationChain = (accuracyHint?: number) => {
    const score = scoreCalculationChain({
      mandate,
      recommendationDrafted,
      executionCostConsidered,
      clientRiskProfileMatched,
      studioReportedAccuracy: accuracyHint,
    });
    setChainFiled(true);
    setChainScore(score);
    setChecklist((prev) => ({
      ...prev,
      recalculationConfirmed: true,
      riskProfileAddressed: clientRiskProfileMatched || prev.riskProfileAddressed,
      executionCostIncluded: executionCostConsidered || prev.executionCostIncluded,
    }));
    setNotice(`Calculation chain filed and locked (score ${score}/100). File Deliverable is now enabled.`);

    if (onStateChange) {
      const prevIds = Array.isArray(deskState.caInterExtensionHooks.calculationChainFiledIds)
        ? (deskState.caInterExtensionHooks.calculationChainFiledIds as string[])
        : [];
      const nextActive = deskState.activeMandates.map((m) =>
        m.mandateId === mandate.mandateId
          ? { ...m, status: 'CALCULATED' as MandateStatus, processQualityScore: score }
          : m
      );
      onStateChange({
        ...deskState,
        activeMandates: nextActive,
        caInterExtensionHooks: {
          ...deskState.caInterExtensionHooks,
          calculationChainFiledIds: Array.from(new Set([...prevIds, mandate.mandateId])),
        },
      });
    }
    onChainFiled?.(score);
  };

  const handleDeliverableBuilt = (result: DeliverableBuildResult) => {
    setFiledMemo(result.memo);
    setNotice(`Draft deliverable ${result.memo.memoId} scored ${result.memo.qualityScore}/100.`);
    if (result.updatedState && onStateChange) {
      onStateChange(result.updatedState);
    } else if (onStateChange) {
      onStateChange({
        ...deskState,
        bookOfMandates: [...deskState.bookOfMandates.filter((m) => m.memoId !== result.memo.memoId), result.memo],
      });
    }
  };

  const handleChallengeOutcome = (outcome: AdversarialChallengeOutcome) => {
    setNotice(`${outcome.statusMessage} (Score ${outcome.responseScore}/100, −1 action slot).`);
    if (onStateChange) {
      const nextActive = deskState.activeMandates.map((m) =>
        m.mandateId === mandate.mandateId
          ? {
              ...m,
              status: outcome.responseScore < 50 ? ('CHALLENGED' as MandateStatus) : ('REVIEWED' as MandateStatus),
              seniorReviewOutcome: outcome.partnerReview ? outcome.partnerReview.outcome : m.seniorReviewOutcome,
            }
          : m
      );
      onStateChange({
        ...deskState,
        actionSlotsRemaining: Math.max(0, deskState.actionSlotsRemaining - 1),
        activeMandates: nextActive,
      });
    }
  };

  const handleSignAndSubmit = () => {
    let finalMemo = filedMemo;
    if (!finalMemo) {
      const cover = buildClientCoverLetter({
        mandate,
        cycle: deskState.currentCycle,
        playerLevel: deskState.career.level,
      });
      const docs = `${draftSummary} ${mandate.client.riskProfile} execution cost spread`;
      const scoring = scoreDeliverableMemo({
        mandate,
        calculationChainFiled: chainFiled,
        fieldsFilledRatio: Math.min(1, Math.max(0.2, (chainScore ?? 75) / 100)),
        methodKeywordsMatched: true,
        clientFitAddressed: checklist.riskProfileAddressed,
        recommendationSubstantive: draftSummary.trim().length >= 25 || recommendationDrafted,
        documentationChars: docs.trim().length,
      });
      finalMemo = {
        memoId: `MEMO-${mandate.mandateId}-C${deskState.currentCycle}`,
        mandateId: mandate.mandateId,
        cycle: deskState.currentCycle,
        type: mandate.requiredDeliverable as DeliverableType,
        content: {
          coverLetter: cover,
          checklist,
          draftSummary,
        },
        qualityScore: scoring.qualityScore,
        rubricBreakdown: scoring.rubricBreakdown,
        clientSatisfactionImpact: scoring.clientSatisfactionImpact,
      };
      setFiledMemo(finalMemo);
    }

    setSubmitted(true);
    setNotice(`Signed & submitted ${finalMemo.memoId} (${finalMemo.qualityScore}/100) to ${mandate.client.name}.`);

    if (onStateChange) {
      const nextBook = [
        ...deskState.bookOfMandates.filter((m) => m.memoId !== finalMemo!.memoId),
        finalMemo,
      ];
      const nextActive = deskState.activeMandates.map((m) =>
        m.mandateId === mandate.mandateId
          ? {
              ...m,
              status: 'SUBMITTED' as MandateStatus,
              submittedCycle: deskState.currentCycle,
              processQualityScore: chainScore ?? m.processQualityScore,
              recommendationQualityScore: finalMemo!.qualityScore,
              clientSatisfactionDelta: finalMemo!.clientSatisfactionImpact,
            }
          : m
      );
      onStateChange({
        ...deskState,
        bookOfMandates: nextBook,
        activeMandates: nextActive,
      });
    }

    onDeliverableSubmitted?.(finalMemo, checklist.confidenceRating);
  };

  return (
    <div className="space-y-5 text-slate-900">
      {/* Header + Evidence Gate Progress Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-mono font-semibold text-slate-900">{mandate.mandateId}</span>
              <span aria-hidden="true">·</span>
              <span>{MANDATE_TYPE_LABELS[mandate.type]}</span>
              <span aria-hidden="true">·</span>
              <span>{CLIENT_TYPE_LABELS[mandate.client.clientType]}</span>
              <span aria-hidden="true">·</span>
              <span>{CALC_STUDIO_LABELS[studioKind]}</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">{mandate.client.name}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleFileCalculationChain()}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                chainFiled
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              {chainFiled
                ? `Calculation Chain Filed (${chainScore ?? 0}/100)`
                : 'File Calculation Chain'}
            </button>

            <button
              type="button"
              disabled={!chainFiled}
              onClick={() => setView('deliverable')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap shrink-0"
            >
              {chainFiled ? <FileCheck2 className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              File Deliverable
            </button>
          </div>
        </div>

        {/* Minimum Evidence Gate Progress Bar */}
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-900">Minimum Evidence Gate</span>
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              {evidenceGate.metCount} / {evidenceGate.totalRequired} criteria ({evidenceGate.progressPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all ${
                evidenceGate.allRequiredMet ? 'bg-emerald-600' : 'bg-slate-900'
              } ${
                evidenceGate.progressPct >= 100
                  ? 'w-full'
                  : evidenceGate.progressPct >= 75
                    ? 'w-3/4'
                    : evidenceGate.progressPct >= 66
                      ? 'w-2/3'
                      : evidenceGate.progressPct >= 50
                        ? 'w-1/2'
                        : evidenceGate.progressPct >= 33
                          ? 'w-1/3'
                          : evidenceGate.progressPct >= 25
                            ? 'w-1/4'
                            : 'w-0'
              }`}
            />
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center justify-between gap-2 rounded bg-white px-3 py-2 border border-slate-200">
              <span className="text-slate-700">Calculation chain filed</span>
              <span className={`font-semibold ${evidenceGate.calculationChainFiled ? 'text-emerald-700' : 'text-slate-500'}`}>
                {evidenceGate.calculationChainFiled ? 'Yes' : 'No'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setRecommendationDrafted((v) => !v)}
              className="flex items-center justify-between gap-2 rounded bg-white px-3 py-2 border border-slate-200 hover:bg-slate-50 text-left"
            >
              <span className="text-slate-700">Recommendation drafted</span>
              <span className={`font-semibold ${evidenceGate.recommendationDrafted ? 'text-emerald-700' : 'text-slate-500'}`}>
                {evidenceGate.recommendationDrafted ? 'Yes' : 'No'}
              </span>
            </button>

            {evidenceGate.executionCostRequired && (
              <button
                type="button"
                onClick={() => setExecutionCostConsidered((v) => !v)}
                className="flex items-center justify-between gap-2 rounded bg-white px-3 py-2 border border-slate-200 hover:bg-slate-50 text-left"
              >
                <span className="text-slate-700">Execution cost considered</span>
                <span className={`font-semibold ${evidenceGate.executionCostConsidered ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {evidenceGate.executionCostConsidered ? 'Yes' : 'No'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setClientRiskProfileMatched((v) => !v)}
              className="flex items-center justify-between gap-2 rounded bg-white px-3 py-2 border border-slate-200 hover:bg-slate-50 text-left"
            >
              <span className="text-slate-700">Client risk profile matched</span>
              <span className={`font-semibold ${evidenceGate.clientRiskProfileMatched ? 'text-emerald-700' : 'text-slate-500'}`}>
                {evidenceGate.clientRiskProfileMatched ? 'Yes' : 'No'}
              </span>
            </button>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-slate-100 pt-2">
          {[
            { id: 'studio' as const, label: 'Calculation Studio' },
            { id: 'challenge' as const, label: 'Adversarial Challenge' },
            { id: 'deliverable' as const, label: 'Deliverable Wizard', disabled: !chainFiled },
            { id: 'checklist' as const, label: 'Pre-Filing Checklist & Sign' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              onClick={() => setView(tab.id)}
              className={`border-b-2 px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                view === tab.id
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-900 disabled:opacity-40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
          {chainFiled ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" /> : <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />}
          <span>{notice}</span>
        </div>
      )}

      {regFlags.length > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700" />
          <span>
            <span className="font-semibold">Compliance flags active:</span> {regFlags.join(' · ')}
          </span>
        </div>
      )}

      {/* Active Workspace View */}
      {view === 'studio' && (
        <>
          {studioKind === 'derivatives' && (
            <DerivativesForexStudio
              mandate={mandate}
              actionSlotsRemaining={deskState.actionSlotsRemaining}
              onLockCalculationChain={() => {
                setExecutionCostConsidered(true);
                handleFileCalculationChain(86);
              }}
              onSubmitRecommendation={(payload) => {
                setRecommendationDrafted(true);
                setExecutionCostConsidered(payload.scoreBreakdown.executionCostCited);
                setClientRiskProfileMatched(payload.scoreBreakdown.riskProfileCited);
                setDraftSummary(payload.justification);
                handleFileCalculationChain(payload.scoreBreakdown.totalScore);
              }}
            />
          )}
          {studioKind === 'valuation' && (
            <ValuationStudio
              mandate={mandate}
              currentCycle={deskState.currentCycle}
              onFileDeliverable={(memo) => {
                setRecommendationDrafted(true);
                setClientRiskProfileMatched(true);
                setFiledMemo(memo);
                handleFileCalculationChain(memo.qualityScore);
              }}
            />
          )}
          {studioKind === 'ma' && (
            <MAStudio
              mandate={mandate}
              currentCycle={deskState.currentCycle}
              onFileDeliverable={(memo) => {
                setRecommendationDrafted(true);
                setClientRiskProfileMatched(true);
                setFiledMemo(memo);
                handleFileCalculationChain(memo.qualityScore);
              }}
            />
          )}
          {studioKind === 'risk_intl' && (
            <RiskInternationalStudio
              mandate={mandate}
              currentCycle={deskState.currentCycle}
              onFileDeliverable={(memo) => {
                setRecommendationDrafted(true);
                setClientRiskProfileMatched(true);
                setFiledMemo(memo);
                handleFileCalculationChain(memo.qualityScore);
              }}
            />
          )}
        </>
      )}

      {view === 'challenge' && (
        <AdversarialChallengePanel
          mandate={mandate}
          playerRecommendation={draftSummary || mandate.hiddenCorrectRecommendation}
          actionSlotsRemaining={deskState.actionSlotsRemaining}
          currentCycle={deskState.currentCycle}
          processQualityScore={chainScore ?? 75}
          recommendationQualityScore={filedMemo?.qualityScore ?? 75}
          onChallengeSubmitted={handleChallengeOutcome}
        />
      )}

      {view === 'deliverable' && (
        <DeliverableStudioRouter
          mandate={mandate}
          calculationChainFiled={chainFiled}
          playerLevel={deskState.career.level}
          currentCycle={deskState.currentCycle}
          deskState={deskState}
          onDeliverableFiled={handleDeliverableBuilt}
        />
      )}

      {view === 'checklist' && (
        <DeliverablePrefilingChecklist
          mandate={mandate}
          calculationChainFiled={chainFiled}
          hasRegulatoryFlags={regFlags.length > 0}
          hasMisrepresentationConflicts={misrepresentationFlagged || conflicts.length > 0}
          checklist={checklist}
          onChange={setChecklist}
          onSignAndSubmit={handleSignAndSubmit}
          alreadySubmitted={submitted}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. End-to-End HEDGE_FOREX Verification Helper
// ---------------------------------------------------------------------------

export function selfTestHedgeForexEndToEnd(
  mandate: Mandate,
  initialState: AdvisoryDeskState
): {
  passed: boolean;
  studioRouted: CalculationStudioKind;
  chainScore: number;
  challengeHighScore: number;
  challengeLowScore: number;
  challengeLowPartnerOutcome: string | null;
  checklistComplete: boolean;
  memoId: string;
  memoQualityScore: number;
  finalMandateStatus: MandateStatus;
} {
  const studioRouted = resolveCalculationStudioKind(mandate);
  const chainScore = scoreCalculationChain({
    mandate,
    recommendationDrafted: true,
    executionCostConsidered: true,
    clientRiskProfileMatched: true,
    studioReportedAccuracy: 90,
  });

  const challenge = generateAdversarialChallenge(
    mandate,
    mandate.hiddenCorrectRecommendation,
    initialState.currentCycle
  );

  const highScore = evaluateAdversarialResponse(
    challenge,
    'DEFEND',
    'Our hedge saves 45 bps net after spread and CVA, caps downside VaR at 1.2% (₹18 Cr), protects EBITDA covenants, and aligns with board policy.',
    { hasNewData: false, recommendationWasFlawed: false, mandateKeywords: [mandate.client.name] }
  );

  const lowScore = evaluateAdversarialResponse(challenge, 'CONCEDE', 'Okay fine.', {
    hasNewData: false,
    recommendationWasFlawed: false,
  });

  const partnerOutcome =
    lowScore < 50 ? seniorPartnerReview(mandate, chainScore, lowScore, false).outcome : null;

  const checklist: PrefilingChecklistState = {
    recalculationConfirmed: true,
    riskProfileAddressed: true,
    regulatoryFlagsRaised: true,
    clientMisrepresentationRaised: true,
    executionCostIncluded: true,
    confidenceRating: 4,
  };
  const checklistComplete = isPrefilingChecklistComplete(mandate, checklist, true);

  const docText =
    'Execution cost spread, CVA/CSA drag, forward vs option vs money market working notes reconciled to client risk profile.';
  const scoring = scoreDeliverableMemo({
    mandate,
    calculationChainFiled: true,
    fieldsFilledRatio: 1,
    methodKeywordsMatched: true,
    clientFitAddressed: true,
    recommendationSubstantive: true,
    documentationChars: docText.length,
  });

  const memoId = `MEMO-${mandate.mandateId}-C${initialState.currentCycle}`;
  const finalMandateStatus: MandateStatus = checklistComplete ? 'SUBMITTED' : 'CALCULATED';

  return {
    passed:
      studioRouted === 'derivatives' &&
      chainScore >= 80 &&
      highScore >= 70 &&
      lowScore < 50 &&
      Boolean(partnerOutcome) &&
      checklistComplete &&
      finalMandateStatus === 'SUBMITTED',
    studioRouted,
    chainScore,
    challengeHighScore: highScore,
    challengeLowScore: lowScore,
    challengeLowPartnerOutcome: partnerOutcome,
    checklistComplete,
    memoId,
    memoQualityScore: scoring.qualityScore,
    finalMandateStatus,
  };
}
