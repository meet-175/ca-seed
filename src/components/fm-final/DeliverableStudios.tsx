/**
 * Multi-Step Deliverable Builders for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Exports 4 P1-gated wizard studios plus a router & pure scoring/state helpers:
 *   1. `PitchbookStudio`        — M_A_STRUCTURE, INTERNATIONAL_PROJECT, STARTUP_FINANCE
 *   2. `ValuationReportStudio`  — VALUATION_MANDATE, M_A_STRUCTURE (fairness opinion)
 *   3. `HedgingMemoStudio`      — HEDGE_FOREX, HEDGE_INTEREST_RATE, DERIVATIVES_STRATEGY
 *   4. `RiskReportStudio`       — RISK_REPORT, PORTFOLIO_STRATEGY, SECURITIZATION_DEAL, MUTUAL_FUND_EVAL
 *
 * Every builder:
 *   - Enforces mandatory `calculationChainFiled === true` before submission
 *   - Enforces `MandateType` gating
 *   - Scores automatically on the 25 / 20 / 20 / 20 / 15 rubric
 *   - Attaches a client-facing cover letter (partner signature unlocked at L5+)
 *   - Produces a typed `MandateMemo` and updates `state.bookOfMandates` + scores
 *
 * Decoupling Note: Zero imports from or edits to CA Inter FM files.
 */

import { type ReactNode, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Lock,
  PenTool,
  ShieldAlert,
} from 'lucide-react';
import {
  type AdvisoryCareerLevel,
  type AdvisoryDeskState,
  type Mandate,
  type MandateMemo,
  type MandateMemoRubricBreakdown,
  type MandateType,
} from '../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// 1. Type Gates & Rubric Weights (25 / 20 / 20 / 20 / 15)
// ---------------------------------------------------------------------------

export const PITCHBOOK_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'M_A_STRUCTURE',
  'INTERNATIONAL_PROJECT',
  'STARTUP_FINANCE',
]);

export const VALUATION_REPORT_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'VALUATION_MANDATE',
  'M_A_STRUCTURE',
]);

export const HEDGING_MEMO_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'HEDGE_FOREX',
  'HEDGE_INTEREST_RATE',
  'DERIVATIVES_STRATEGY',
]);

export const RISK_REPORT_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'RISK_REPORT',
  'PORTFOLIO_STRATEGY',
  'SECURITIZATION_DEAL',
  'MUTUAL_FUND_EVAL',
]);

export const DELIVERABLE_RUBRIC_MAX = {
  calculationAccuracy: 25,
  methodAppropriateness: 20,
  clientFit: 20,
  recommendation: 20,
  documentation: 15,
} as const;

export interface ClientCoverLetter {
  clientName: string;
  mandateId: string;
  cycle: number;
  dateLabel: string;
  deliverableType: Mandate['requiredDeliverable'];
  signedByPartner: boolean;
  signatureLine: string;
  signerTitle: string;
}

export interface DeliverableBuildResult {
  memo: MandateMemo;
  coverLetter: ClientCoverLetter;
  processQualityScore: number;
  recommendationQualityScore: number;
  updatedState?: AdvisoryDeskState;
}

export interface DeliverableStudioCommonProps {
  mandate: Mandate;
  /** Mandatory gate: calculation chain must be filed before deliverable submission. */
  calculationChainFiled: boolean;
  /** Player career level (L5+ enables partner signature on cover letter). */
  playerLevel: AdvisoryCareerLevel;
  /** Current simulation cycle (quarterly). */
  currentCycle?: number;
  /** Optional signer display name (defaults to 'Advisory Lead'). */
  signerName?: string;
  /** Optional current desk state; if provided, updatedState is returned in callback. */
  deskState?: AdvisoryDeskState;
  /** Callback fired when the deliverable MandateMemo is successfully built & signed. */
  onDeliverableFiled?: (result: DeliverableBuildResult) => void;
}

// ---------------------------------------------------------------------------
// 2. Pure Helpers: Cover Letter, Rubric Scoring & State Writer
// ---------------------------------------------------------------------------

export function buildClientCoverLetter(params: {
  mandate: Mandate;
  cycle: number;
  playerLevel: AdvisoryCareerLevel;
  signerName?: string;
}): ClientCoverLetter {
  const { mandate, cycle, playerLevel, signerName = 'Advisory Lead' } = params;
  const signedByPartner = playerLevel >= 5;
  const year = 2026 + Math.floor((cycle - 1) / 4);
  const qtr = ((cycle - 1) % 4) + 1;

  return {
    clientName: mandate.client.name,
    mandateId: mandate.mandateId,
    cycle,
    dateLabel: `FY${year} Q${qtr} (Cycle ${cycle})`,
    deliverableType: mandate.requiredDeliverable,
    signedByPartner,
    signatureLine: signedByPartner
      ? `/s/ ${signerName} (Partner Sign-Off Authorized)`
      : 'PENDING SENIOR PARTNER SIGNATURE (Requires L5+ authority)',
    signerTitle: signedByPartner
      ? `L${playerLevel} Authorized Signatory`
      : `L${playerLevel} Preparer — Counter-Signature Required`,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function scoreDeliverableMemo(params: {
  mandate: Mandate;
  calculationChainFiled: boolean;
  fieldsFilledRatio: number; // 0..1
  methodKeywordsMatched: boolean;
  clientFitAddressed: boolean;
  recommendationSubstantive: boolean;
  documentationChars: number;
}): {
  qualityScore: number;
  rubricBreakdown: MandateMemoRubricBreakdown;
  clientSatisfactionImpact: number;
  processQualityScore: number;
  recommendationQualityScore: number;
} {
  const {
    calculationChainFiled,
    fieldsFilledRatio,
    methodKeywordsMatched,
    clientFitAddressed,
    recommendationSubstantive,
    documentationChars,
  } = params;

  const filled = clamp(fieldsFilledRatio, 0, 1);
  const calculationAccuracy = Math.round(
    (calculationChainFiled ? 15 : 0) + filled * 10
  );
  const methodAppropriateness = methodKeywordsMatched
    ? 20
    : Math.round(10 + filled * 6);
  const clientFit = clientFitAddressed
    ? 20
    : Math.round(9 + filled * 7);
  const recommendation = recommendationSubstantive
    ? 20
    : Math.round(8 + filled * 7);
  const documentation = clamp(
    Math.round(
      (documentationChars >= 120 ? 10 : documentationChars >= 50 ? 7 : 3) +
        (calculationChainFiled ? 5 : 0)
    ),
    0,
    15
  );

  const rubricBreakdown: MandateMemoRubricBreakdown = {
    calculationAccuracy: clamp(calculationAccuracy, 0, 25),
    methodAppropriateness: clamp(methodAppropriateness, 0, 20),
    clientFit: clamp(clientFit, 0, 20),
    recommendation: clamp(recommendation, 0, 20),
    documentation: clamp(documentation, 0, 15),
  };

  const qualityScore =
    rubricBreakdown.calculationAccuracy +
    rubricBreakdown.methodAppropriateness +
    rubricBreakdown.clientFit +
    rubricBreakdown.recommendation +
    rubricBreakdown.documentation;

  const processQualityScore = clamp(
    Math.round(
      ((rubricBreakdown.calculationAccuracy + rubricBreakdown.methodAppropriateness) /
        45) *
        100
    ),
    0,
    100
  );
  const recommendationQualityScore = clamp(
    Math.round(
      ((rubricBreakdown.clientFit +
        rubricBreakdown.recommendation +
        rubricBreakdown.documentation) /
        55) *
        100
    ),
    0,
    100
  );

  const clientSatisfactionImpact =
    qualityScore >= 85 ? 12 : qualityScore >= 70 ? 6 : qualityScore >= 55 ? 0 : -5;

  return {
    qualityScore,
    rubricBreakdown,
    clientSatisfactionImpact,
    processQualityScore,
    recommendationQualityScore,
  };
}

export function appendMemoToState(
  state: AdvisoryDeskState,
  memo: MandateMemo,
  processQualityScore: number,
  recommendationQualityScore: number
): AdvisoryDeskState {
  const nextBook = [...state.bookOfMandates, memo];
  const updatePortfolio = (list: AdvisoryDeskState['activeMandates']) =>
    list.map((m) =>
      m.mandateId === memo.mandateId
        ? {
            ...m,
            processQualityScore,
            recommendationQualityScore,
            clientSatisfactionDelta: m.clientSatisfactionDelta + memo.clientSatisfactionImpact,
          }
        : m
    );

  return {
    ...state,
    bookOfMandates: nextBook,
    activeMandates: updatePortfolio(state.activeMandates),
    completedMandates: updatePortfolio(state.completedMandates),
  };
}

// ---------------------------------------------------------------------------
// 3. Shared Wizard Shell UI
// ---------------------------------------------------------------------------

function TypeGateBlocked({
  studioName,
  mandateType,
  allowedTypes,
}: {
  studioName: string;
  mandateType: MandateType;
  allowedTypes: ReadonlySet<MandateType>;
}) {
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-xs text-rose-900">
      <div className="flex items-center gap-2 text-sm font-bold">
        <ShieldAlert className="h-5 w-5 text-rose-600" />
        <span>{studioName} — Mandate Type Mismatch</span>
      </div>
      <p className="mt-2">
        Current mandate type <span className="font-mono font-bold">{mandateType}</span> is not
        supported by {studioName}. Allowed types:{' '}
        <span className="font-mono">{Array.from(allowedTypes).join(', ')}</span>.
      </p>
    </div>
  );
}

function CoverLetterCard({ letter }: { letter: ClientCoverLetter }) {
  return (
    <div className="rounded-lg border border-slate-300 bg-white p-4 text-xs shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="font-bold uppercase tracking-wider text-slate-700">
          Client-Facing Cover Letter
        </span>
        <span className="font-mono text-[11px] text-slate-500">{letter.dateLabel}</span>
      </div>
      <div className="mt-3 space-y-1 text-slate-700">
        <div>
          <strong>To:</strong> {letter.clientName}
        </div>
        <div>
          <strong>Mandate Ref:</strong> <span className="font-mono">{letter.mandateId}</span>
        </div>
        <div>
          <strong>Deliverable:</strong> {letter.deliverableType.replace(/_/g, ' ')}
        </div>
      </div>
      <div
        className={`mt-4 flex items-center gap-2 rounded-md border p-2.5 ${
          letter.signedByPartner
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
            : 'border-amber-200 bg-amber-50 text-amber-900'
        }`}
      >
        <PenTool className="h-4 w-4 shrink-0" />
        <div>
          <div className="font-mono font-semibold">{letter.signatureLine}</div>
          <div className="text-[11px] opacity-80">{letter.signerTitle}</div>
        </div>
      </div>
    </div>
  );
}

function RubricResultPanel({ result }: { result: DeliverableBuildResult }) {
  const rb = result.memo.rubricBreakdown;
  return (
    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
      <div className="flex items-center justify-between border-b border-emerald-200 pb-2.5">
        <div>
          <div className="font-bold uppercase tracking-wider text-emerald-800">
            Deliverable Filed — {result.memo.memoId}
          </div>
          <div className="text-[11px] text-emerald-700">
            Process Quality: {result.processQualityScore}/100 · Recommendation Quality:{' '}
            {result.recommendationQualityScore}/100
          </div>
        </div>
        <div className="font-mono text-2xl font-bold text-slate-900">
          {result.memo.qualityScore}/100
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {[
          ['Calc Acc', rb.calculationAccuracy, 25],
          ['Method', rb.methodAppropriateness, 20],
          ['Client Fit', rb.clientFit, 20],
          ['Recomm.', rb.recommendation, 20],
          ['Docs', rb.documentation, 15],
        ].map(([label, score, max]) => (
          <div key={String(label)} className="rounded border border-emerald-200 bg-white p-2 text-center">
            <div className="text-[10px] uppercase text-slate-500">{label}</div>
            <div className="font-mono text-sm font-bold text-slate-900">
              {score}/{max}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WizardFrame({
  title,
  subtitle,
  steps,
  stepIdx,
  setStepIdx,
  calculationChainFiled,
  filedResult,
  onSubmit,
  coverLetter,
  children,
}: {
  title: string;
  subtitle: string;
  steps: string[];
  stepIdx: number;
  setStepIdx: (n: number) => void;
  calculationChainFiled: boolean;
  filedResult: DeliverableBuildResult | null;
  onSubmit: () => void;
  coverLetter: ClientCoverLetter;
  children: ReactNode;
}) {
  const isLast = stepIdx === steps.length - 1;
  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm">
      <div className="rounded-t-xl border-b border-slate-800 bg-slate-900 px-5 py-4 text-slate-100">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-white">{title}</h2>
            <p className="text-xs text-slate-300">{subtitle}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-semibold ${
              calculationChainFiled
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
                : 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/30'
            }`}
          >
            {calculationChainFiled ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> Calc Chain Verified
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" /> Calc Chain Required
              </>
            )}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {steps.map((s, idx) => (
            <button
              key={s}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition ${
                idx === stepIdx
                  ? 'bg-white text-slate-900'
                  : idx < stepIdx
                    ? 'bg-emerald-700/60 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {idx + 1}. {s}
            </button>
          ))}
        </div>
      </div>

      {!calculationChainFiled && (
        <div className="flex items-center gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            Calculation chain must be filed first before this deliverable can be signed and written
            to <span className="font-mono">bookOfMandates</span>.
          </span>
        </div>
      )}

      <div className="space-y-4 p-5">
        {filedResult ? (
          <>
            <RubricResultPanel result={filedResult} />
            <CoverLetterCard letter={filedResult.coverLetter} />
          </>
        ) : (
          <>
            {children}
            {isLast && <CoverLetterCard letter={coverLetter} />}
            <div className="flex items-center justify-between border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </button>

              {!isLast ? (
                <button
                  type="button"
                  onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!calculationChainFiled}
                  onClick={onSubmit}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <FileCheck2 className="h-4 w-4" />
                  File MandateMemo to Book
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Studio 1: PitchbookStudio
// ---------------------------------------------------------------------------

export function PitchbookStudio(props: DeliverableStudioCommonProps) {
  const { mandate, calculationChainFiled, playerLevel, currentCycle = 1, signerName, deskState, onDeliverableFiled } = props;
  const [stepIdx, setStepIdx] = useState(0);
  const [filed, setFiled] = useState<DeliverableBuildResult | null>(null);

  const [altChoice, setAltChoice] = useState<'BUILD' | 'BUY' | 'PARTNER' | 'DO_NOTHING'>('BUY');
  const [altNotes, setAltNotes] = useState('');
  const [targetProfile, setTargetProfile] = useState('');
  const [costSynCr, setCostSynCr] = useState(120);
  const [revSynCr, setRevSynCr] = useState(65);
  const [finSynCr, setFinSynCr] = useState(30);
  const [integrationCostCr, setIntegrationCostCr] = useState(55);
  const [swapRatio, setSwapRatio] = useState('0.72:1');
  const [financingPlan, setFinancingPlan] = useState('60% Equity / 40% Term Debt');
  const [timelineFriction, setTimelineFriction] = useState('');
  const [recommendationText, setRecommendationText] = useState('');

  const coverLetter = useMemo(
    () => buildClientCoverLetter({ mandate, cycle: currentCycle, playerLevel, signerName }),
    [mandate, currentCycle, playerLevel, signerName]
  );

  if (!PITCHBOOK_MANDATE_TYPES.has(mandate.type)) {
    return (
      <TypeGateBlocked
        studioName="PitchbookStudio"
        mandateType={mandate.type}
        allowedTypes={PITCHBOOK_MANDATE_TYPES}
      />
    );
  }

  const netSynergyCr = costSynCr + revSynCr + finSynCr - integrationCostCr;
  const steps = ['Alternatives & Target', 'Synergies & Swap', 'Financing & Friction', 'Recommendation & Sign'];

  const handleSubmit = () => {
    if (!calculationChainFiled || filed) return;
    const filledCount = [altNotes, targetProfile, financingPlan, timelineFriction, recommendationText].filter(
      (s) => s.trim().length >= 8
    ).length;
    const combinedDocs = `${altNotes} ${targetProfile} ${timelineFriction} ${recommendationText}`;
    const scoring = scoreDeliverableMemo({
      mandate,
      calculationChainFiled,
      fieldsFilledRatio: filledCount / 5,
      methodKeywordsMatched:
        combinedDocs.toLowerCase().includes('synerg') ||
        mandate.hiddenCorrectMethod.toUpperCase().includes(altChoice),
      clientFitAddressed: combinedDocs.toLowerCase().includes('risk') || combinedDocs.length > 60,
      recommendationSubstantive: recommendationText.trim().length >= 25,
      documentationChars: combinedDocs.trim().length,
    });

    const memo: MandateMemo = {
      memoId: `PB-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        builder: 'PitchbookStudio',
        strategicAlternative: altChoice,
        altNotes,
        targetProfile,
        synergy: { costSynCr, revSynCr, finSynCr, integrationCostCr, netSynergyCr },
        swapRatio,
        financingPlan,
        timelineFriction,
        recommendation: recommendationText,
        coverLetter,
      },
      qualityScore: scoring.qualityScore,
      rubricBreakdown: scoring.rubricBreakdown,
      clientSatisfactionImpact: scoring.clientSatisfactionImpact,
    };

    const result: DeliverableBuildResult = {
      memo,
      coverLetter,
      processQualityScore: scoring.processQualityScore,
      recommendationQualityScore: scoring.recommendationQualityScore,
      updatedState: deskState
        ? appendMemoToState(deskState, memo, scoring.processQualityScore, scoring.recommendationQualityScore)
        : undefined,
    };
    setFiled(result);
    onDeliverableFiled?.(result);
  };

  return (
    <WizardFrame
      title={`Pitchbook Studio — ${mandate.client.name}`}
      subtitle={`${mandate.mandateId} · ${mandate.type} · Strategic M&A / Cross-Border / Startup Pitchbook`}
      steps={steps}
      stepIdx={stepIdx}
      setStepIdx={setStepIdx}
      calculationChainFiled={calculationChainFiled}
      filedResult={filed}
      onSubmit={handleSubmit}
      coverLetter={coverLetter}
    >
      {stepIdx === 0 && (
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold text-slate-700">Strategic Alternative Selected</span>
            <select value={altChoice} onChange={(e) => setAltChoice(e.target.value as typeof altChoice)} className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2">
              <option value="BUILD">Build (Organic Expansion)</option>
              <option value="BUY">Buy (Acquisition / Merger)</option>
              <option value="PARTNER">Partner (JV / Strategic Alliance)</option>
              <option value="DO_NOTHING">Do Nothing (Status Quo)</option>
            </select>
          </label>
          <textarea rows={3} value={altNotes} onChange={(e) => setAltNotes(e.target.value)} placeholder="Compare build vs buy vs partner vs do nothing..." className="w-full rounded border border-slate-300 p-2.5" />
          <textarea rows={3} value={targetProfile} onChange={(e) => setTargetProfile(e.target.value)} placeholder="Target profile: financial summary, market share, strategic rationale..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 1 && (
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
          <label className="block"><span className="text-slate-500">Cost Synergy PV (Cr)</span><input type="number" value={costSynCr} onChange={(e) => setCostSynCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
          <label className="block"><span className="text-slate-500">Revenue Synergy PV (Cr)</span><input type="number" value={revSynCr} onChange={(e) => setRevSynCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
          <label className="block"><span className="text-slate-500">Financial Synergy PV (Cr)</span><input type="number" value={finSynCr} onChange={(e) => setFinSynCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
          <label className="block"><span className="text-slate-500">Integration Cost (Cr)</span><input type="number" value={integrationCostCr} onChange={(e) => setIntegrationCostCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
          <label className="block"><span className="text-slate-500">Swap Ratio (if stock)</span><input type="text" value={swapRatio} onChange={(e) => setSwapRatio(e.target.value)} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
          <div className="flex flex-col justify-end rounded border border-emerald-200 bg-emerald-50 p-2 font-mono font-bold text-emerald-900">Net Synergy: ₹{netSynergyCr} Cr</div>
        </div>
      )}
      {stepIdx === 2 && (
        <div className="space-y-3 text-xs">
          <label className="block"><span className="font-semibold text-slate-700">Financing Structure</span><input type="text" value={financingPlan} onChange={(e) => setFinancingPlan(e.target.value)} className="mt-1 w-full rounded border border-slate-300 px-3 py-2" /></label>
          <textarea rows={4} value={timelineFriction} onChange={(e) => setTimelineFriction(e.target.value)} placeholder="Deal timeline with key friction points (DD, CCI/SEBI/RBI approvals, financing, shareholder vote, integration)..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 3 && (
        <textarea rows={4} value={recommendationText} onChange={(e) => setRecommendationText(e.target.value)} placeholder="Final pitchbook recommendation with key downside risk factors and mitigations..." className="w-full rounded border border-slate-300 p-2.5 text-xs" />
      )}
    </WizardFrame>
  );
}

// ---------------------------------------------------------------------------
// 5. Studio 2: ValuationReportStudio
// ---------------------------------------------------------------------------

export function ValuationReportStudio(props: DeliverableStudioCommonProps) {
  const { mandate, calculationChainFiled, playerLevel, currentCycle = 1, signerName, deskState, onDeliverableFiled } = props;
  const [stepIdx, setStepIdx] = useState(0);
  const [filed, setFiled] = useState<DeliverableBuildResult | null>(null);

  const [companyOverview, setCompanyOverview] = useState('');
  const [historicalSummary, setHistoricalSummary] = useState('');
  const [forecastAssumptions, setForecastAssumptions] = useState('');
  const [chosenMethod, setChosenMethod] = useState<'DCF' | 'APV' | 'MULTIPLES' | 'EVA_MVA' | 'VC_METHOD'>('DCF');
  const [sensitivityNotes, setSensitivityNotes] = useState('');
  const [rangeLowCr, setRangeLowCr] = useState(800);
  const [rangeHighCr, setRangeHighCr] = useState(960);
  const [verdict, setVerdict] = useState<'BUY' | 'SELL' | 'HOLD'>('BUY');
  const [defensibility, setDefensibility] = useState('');

  const coverLetter = useMemo(
    () => buildClientCoverLetter({ mandate, cycle: currentCycle, playerLevel, signerName }),
    [mandate, currentCycle, playerLevel, signerName]
  );

  if (!VALUATION_REPORT_MANDATE_TYPES.has(mandate.type)) {
    return (
      <TypeGateBlocked
        studioName="ValuationReportStudio"
        mandateType={mandate.type}
        allowedTypes={VALUATION_REPORT_MANDATE_TYPES}
      />
    );
  }

  const steps = ['Overview & History', 'Forecast & Method', 'Sensitivity & Range', 'Defensibility & Sign'];

  const handleSubmit = () => {
    if (!calculationChainFiled || filed) return;
    const docs = `${companyOverview} ${historicalSummary} ${forecastAssumptions} ${sensitivityNotes} ${defensibility}`;
    const filledCount = [companyOverview, historicalSummary, forecastAssumptions, sensitivityNotes, defensibility].filter(
      (s) => s.trim().length >= 8
    ).length;
    const scoring = scoreDeliverableMemo({
      mandate,
      calculationChainFiled,
      fieldsFilledRatio: filledCount / 5,
      methodKeywordsMatched: mandate.hiddenCorrectMethod.toUpperCase().includes(chosenMethod),
      clientFitAddressed: rangeLowCr > 0 && rangeHighCr >= rangeLowCr,
      recommendationSubstantive: defensibility.trim().length >= 30,
      documentationChars: docs.trim().length,
    });

    const memo: MandateMemo = {
      memoId: `VAL-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        builder: 'ValuationReportStudio',
        companyOverview,
        historicalSummary,
        forecastAssumptions,
        chosenMethod,
        sensitivityNotes,
        valuationRangeCr: { low: rangeLowCr, high: rangeHighCr },
        verdict,
        defensibility,
        coverLetter,
      },
      qualityScore: scoring.qualityScore,
      rubricBreakdown: scoring.rubricBreakdown,
      clientSatisfactionImpact: scoring.clientSatisfactionImpact,
    };

    const result: DeliverableBuildResult = {
      memo,
      coverLetter,
      processQualityScore: scoring.processQualityScore,
      recommendationQualityScore: scoring.recommendationQualityScore,
      updatedState: deskState
        ? appendMemoToState(deskState, memo, scoring.processQualityScore, scoring.recommendationQualityScore)
        : undefined,
    };
    setFiled(result);
    onDeliverableFiled?.(result);
  };

  return (
    <WizardFrame
      title={`Valuation Report Studio — ${mandate.client.name}`}
      subtitle={`${mandate.mandateId} · ${mandate.type} · Fairness Opinion & Independent Valuation`}
      steps={steps}
      stepIdx={stepIdx}
      setStepIdx={setStepIdx}
      calculationChainFiled={calculationChainFiled}
      filedResult={filed}
      onSubmit={handleSubmit}
      coverLetter={coverLetter}
    >
      {stepIdx === 0 && (
        <div className="space-y-3 text-xs">
          <textarea rows={3} value={companyOverview} onChange={(e) => setCompanyOverview(e.target.value)} placeholder="Company overview, moat, and industry dynamics..." className="w-full rounded border border-slate-300 p-2.5" />
          <textarea rows={3} value={historicalSummary} onChange={(e) => setHistoricalSummary(e.target.value)} placeholder="Historical financials (revenue, EBITDA margin, ROIC, net debt)..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 1 && (
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold text-slate-700">Chosen Valuation Method</span>
            <select value={chosenMethod} onChange={(e) => setChosenMethod(e.target.value as typeof chosenMethod)} className="mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2">
              <option value="DCF">DCF (FCFF)</option>
              <option value="APV">APV (Adjusted Present Value)</option>
              <option value="MULTIPLES">Peer Multiples</option>
              <option value="EVA_MVA">EVA / MVA</option>
              <option value="VC_METHOD">VC Method / Scorecard / Berkus</option>
            </select>
          </label>
          <textarea rows={4} value={forecastAssumptions} onChange={(e) => setForecastAssumptions(e.target.value)} placeholder="5-year forecast assumptions (growth, margins, CapEx, WACC, terminal g) & sources..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 2 && (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-3 gap-3">
            <label className="block"><span className="text-slate-500">Range Low (Cr)</span><input type="number" value={rangeLowCr} onChange={(e) => setRangeLowCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
            <label className="block"><span className="text-slate-500">Range High (Cr)</span><input type="number" value={rangeHighCr} onChange={(e) => setRangeHighCr(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1.5 font-mono" /></label>
            <label className="block">
              <span className="text-slate-500">Client Verdict</span>
              <select value={verdict} onChange={(e) => setVerdict(e.target.value as typeof verdict)} className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5">
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
                <option value="HOLD">HOLD</option>
              </select>
            </label>
          </div>
          <textarea rows={3} value={sensitivityNotes} onChange={(e) => setSensitivityNotes(e.target.value)} placeholder="Sensitivity analysis across WACC × terminal growth / exit multiples..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 3 && (
        <textarea rows={4} value={defensibility} onChange={(e) => setDefensibility(e.target.value)} placeholder="Defensibility statement: verified sources, assumptions, scope limits & shareholder fairness rationale..." className="w-full rounded border border-slate-300 p-2.5 text-xs" />
      )}
    </WizardFrame>
  );
}

// ---------------------------------------------------------------------------
// 6. Studio 3: HedgingMemoStudio
// ---------------------------------------------------------------------------

export function HedgingMemoStudio(props: DeliverableStudioCommonProps) {
  const { mandate, calculationChainFiled, playerLevel, currentCycle = 1, signerName, deskState, onDeliverableFiled } = props;
  const [stepIdx, setStepIdx] = useState(0);
  const [filed, setFiled] = useState<DeliverableBuildResult | null>(null);

  const [exposureAnalysis, setExposureAnalysis] = useState('');
  const [selectedInstrument, setSelectedInstrument] = useState(mandate.availableInstruments[0] ?? 'FORWARD');
  const [effectiveRatesNote, setEffectiveRatesNote] = useState('');
  const [executionCostNote, setExecutionCostNote] = useState('');
  const [prosConsNote, setProsConsNote] = useState('');
  const [familyAltNote, setFamilyAltNote] = useState('');
  const [rationale, setRationale] = useState('');

  const coverLetter = useMemo(
    () => buildClientCoverLetter({ mandate, cycle: currentCycle, playerLevel, signerName }),
    [mandate, currentCycle, playerLevel, signerName]
  );

  if (!HEDGING_MEMO_MANDATE_TYPES.has(mandate.type)) {
    return (
      <TypeGateBlocked
        studioName="HedgingMemoStudio"
        mandateType={mandate.type}
        allowedTypes={HEDGING_MEMO_MANDATE_TYPES}
      />
    );
  }

  const steps = ['Exposure', 'Rates & Execution Cost', 'Fit & Pros/Cons', 'Recommendation & Sign'];

  const handleSubmit = () => {
    if (!calculationChainFiled || filed) return;
    const docs = `${exposureAnalysis} ${effectiveRatesNote} ${executionCostNote} ${prosConsNote} ${familyAltNote} ${rationale}`;
    const filledCount = [exposureAnalysis, effectiveRatesNote, executionCostNote, prosConsNote, rationale].filter(
      (s) => s.trim().length >= 8
    ).length;
    const scoring = scoreDeliverableMemo({
      mandate,
      calculationChainFiled,
      fieldsFilledRatio: filledCount / 5,
      methodKeywordsMatched: mandate.availableInstruments.includes(selectedInstrument),
      clientFitAddressed:
        docs.toLowerCase().includes(mandate.client.riskProfile.toLowerCase().replace(/_/g, ' ')) ||
        docs.toLowerCase().includes('risk'),
      recommendationSubstantive:
        rationale.trim().length >= 25 && executionCostNote.trim().length >= 8,
      documentationChars: docs.trim().length,
    });

    const memo: MandateMemo = {
      memoId: `HDG-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        builder: 'HedgingMemoStudio',
        exposureAnalysis,
        selectedInstrument,
        effectiveRatesNote,
        executionCostNote,
        prosConsNote,
        familyAltNote,
        rationale,
        coverLetter,
      },
      qualityScore: scoring.qualityScore,
      rubricBreakdown: scoring.rubricBreakdown,
      clientSatisfactionImpact: scoring.clientSatisfactionImpact,
    };

    const result: DeliverableBuildResult = {
      memo,
      coverLetter,
      processQualityScore: scoring.processQualityScore,
      recommendationQualityScore: scoring.recommendationQualityScore,
      updatedState: deskState
        ? appendMemoToState(deskState, memo, scoring.processQualityScore, scoring.recommendationQualityScore)
        : undefined,
    };
    setFiled(result);
    onDeliverableFiled?.(result);
  };

  return (
    <WizardFrame
      title={`Hedging Memo Studio — ${mandate.client.name}`}
      subtitle={`${mandate.mandateId} · ${mandate.type} · Profile: ${mandate.client.riskProfile}`}
      steps={steps}
      stepIdx={stepIdx}
      setStepIdx={setStepIdx}
      calculationChainFiled={calculationChainFiled}
      filedResult={filed}
      onSubmit={handleSubmit}
      coverLetter={coverLetter}
    >
      {stepIdx === 0 && (
        <div className="space-y-3 text-xs">
          <div className="rounded border border-slate-200 bg-white p-3">
            <strong>Available Instruments:</strong>{' '}
            <span className="font-mono">{mandate.availableInstruments.join(', ')}</span>
          </div>
          <textarea rows={4} value={exposureAnalysis} onChange={(e) => setExposureAnalysis(e.target.value)} placeholder="Exposure analysis: currency/rate, notional, direction, tenor, and policy limits..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 1 && (
        <div className="space-y-3 text-xs">
          <textarea rows={3} value={effectiveRatesNote} onChange={(e) => setEffectiveRatesNote(e.target.value)} placeholder="Effective rate calculation for each hedge alternative..." className="w-full rounded border border-slate-300 p-2.5" />
          <textarea rows={3} value={executionCostNote} onChange={(e) => setExecutionCostNote(e.target.value)} placeholder="Execution costs (bid-ask spread, market impact, CVA/CSA, event-window timing bps)..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 2 && (
        <div className="space-y-3 text-xs">
          <textarea rows={3} value={prosConsNote} onChange={(e) => setProsConsNote(e.target.value)} placeholder="Comparative pros/cons table summary & risk-profile fit assessment..." className="w-full rounded border border-slate-300 p-2.5" />
          <textarea rows={2} value={familyAltNote} onChange={(e) => setFamilyAltNote(e.target.value)} placeholder="Optional: alternative recommendation if other entities in same client family have different risk profiles..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 3 && (
        <div className="space-y-3 text-xs">
          <select value={selectedInstrument} onChange={(e) => setSelectedInstrument(e.target.value)} className="w-full rounded border border-slate-300 bg-white px-3 py-2 font-medium">
            {mandate.availableInstruments.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          <textarea rows={4} value={rationale} onChange={(e) => setRationale(e.target.value)} placeholder="Final hedging recommendation rationale referencing client risk profile and all-in execution cost..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
    </WizardFrame>
  );
}

// ---------------------------------------------------------------------------
// 7. Studio 4: RiskReportStudio
// ---------------------------------------------------------------------------

export function RiskReportStudio(props: DeliverableStudioCommonProps) {
  const { mandate, calculationChainFiled, playerLevel, currentCycle = 1, signerName, deskState, onDeliverableFiled } = props;
  const [stepIdx, setStepIdx] = useState(0);
  const [filed, setFiled] = useState<DeliverableBuildResult | null>(null);

  const [riskQuant, setRiskQuant] = useState('');
  const [bookAnalysis, setBookAnalysis] = useState('');
  const [mitigation, setMitigation] = useState('');
  const [regCompliance, setRegCompliance] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const coverLetter = useMemo(
    () => buildClientCoverLetter({ mandate, cycle: currentCycle, playerLevel, signerName }),
    [mandate, currentCycle, playerLevel, signerName]
  );

  if (!RISK_REPORT_MANDATE_TYPES.has(mandate.type)) {
    return (
      <TypeGateBlocked
        studioName="RiskReportStudio"
        mandateType={mandate.type}
        allowedTypes={RISK_REPORT_MANDATE_TYPES}
      />
    );
  }

  const steps = ['VaR & Stress', 'Book & Mitigation', 'SEBI / RBI Compliance', 'Recommendation & Sign'];

  const handleSubmit = () => {
    if (!calculationChainFiled || filed) return;
    const docs = `${riskQuant} ${bookAnalysis} ${mitigation} ${regCompliance} ${recommendation}`;
    const filledCount = [riskQuant, bookAnalysis, mitigation, regCompliance, recommendation].filter(
      (s) => s.trim().length >= 8
    ).length;
    const scoring = scoreDeliverableMemo({
      mandate,
      calculationChainFiled,
      fieldsFilledRatio: filledCount / 5,
      methodKeywordsMatched: docs.toLowerCase().includes('var') || docs.toLowerCase().includes('stress') || docs.toLowerCase().includes('sharpe') || docs.toLowerCase().includes('tranche'),
      clientFitAddressed: regCompliance.trim().length >= 10,
      recommendationSubstantive: recommendation.trim().length >= 25,
      documentationChars: docs.trim().length,
    });

    const memo: MandateMemo = {
      memoId: `RSK-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        builder: 'RiskReportStudio',
        riskQuant,
        bookAnalysis,
        mitigation,
        regCompliance,
        recommendation,
        coverLetter,
      },
      qualityScore: scoring.qualityScore,
      rubricBreakdown: scoring.rubricBreakdown,
      clientSatisfactionImpact: scoring.clientSatisfactionImpact,
    };

    const result: DeliverableBuildResult = {
      memo,
      coverLetter,
      processQualityScore: scoring.processQualityScore,
      recommendationQualityScore: scoring.recommendationQualityScore,
      updatedState: deskState
        ? appendMemoToState(deskState, memo, scoring.processQualityScore, scoring.recommendationQualityScore)
        : undefined,
    };
    setFiled(result);
    onDeliverableFiled?.(result);
  };

  return (
    <WizardFrame
      title={`Risk & Portfolio Report Studio — ${mandate.client.name}`}
      subtitle={`${mandate.mandateId} · ${mandate.type}`}
      steps={steps}
      stepIdx={stepIdx}
      setStepIdx={setStepIdx}
      calculationChainFiled={calculationChainFiled}
      filedResult={filed}
      onSubmit={handleSubmit}
      coverLetter={coverLetter}
    >
      {stepIdx === 0 && (
        <textarea rows={4} value={riskQuant} onChange={(e) => setRiskQuant(e.target.value)} placeholder="Risk identification & quantification (95%/99% VaR, Expected Shortfall, stress-test windows)..." className="w-full rounded border border-slate-300 p-2.5 text-xs" />
      )}
      {stepIdx === 1 && (
        <div className="space-y-3 text-xs">
          <textarea rows={3} value={bookAnalysis} onChange={(e) => setBookAnalysis(e.target.value)} placeholder="Portfolio / book analysis (allocation, Sharpe/Treynor/Jensen, pool/tranche structure)..." className="w-full rounded border border-slate-300 p-2.5" />
          <textarea rows={3} value={mitigation} onChange={(e) => setMitigation(e.target.value)} placeholder="Mitigation strategy, stop-loss limits, hedges, or credit enhancement..." className="w-full rounded border border-slate-300 p-2.5" />
        </div>
      )}
      {stepIdx === 2 && (
        <textarea rows={4} value={regCompliance} onChange={(e) => setRegCompliance(e.target.value)} placeholder="SEBI / RBI regulatory compliance checks, true-sale Ind AS 109 notes, capital adequacy..." className="w-full rounded border border-slate-300 p-2.5 text-xs" />
      )}
      {stepIdx === 3 && (
        <textarea rows={4} value={recommendation} onChange={(e) => setRecommendation(e.target.value)} placeholder="Final risk/portfolio recommendation and board action plan..." className="w-full rounded border border-slate-300 p-2.5 text-xs" />
      )}
    </WizardFrame>
  );
}

// ---------------------------------------------------------------------------
// 8. Automatic Studio Router
// ---------------------------------------------------------------------------

export function DeliverableStudioRouter(props: DeliverableStudioCommonProps) {
  const { mandate } = props;
  if (HEDGING_MEMO_MANDATE_TYPES.has(mandate.type)) {
    return <HedgingMemoStudio {...props} />;
  }
  if (VALUATION_REPORT_MANDATE_TYPES.has(mandate.type) && mandate.type === 'VALUATION_MANDATE') {
    return <ValuationReportStudio {...props} />;
  }
  if (PITCHBOOK_MANDATE_TYPES.has(mandate.type)) {
    return <PitchbookStudio {...props} />;
  }
  if (RISK_REPORT_MANDATE_TYPES.has(mandate.type)) {
    return <RiskReportStudio {...props} />;
  }
  return <ValuationReportStudio {...props} />;
}

// ---------------------------------------------------------------------------
// 9. Smoke Verification Helper (Book-of-Mandates MandateMemo Write)
// ---------------------------------------------------------------------------

export function selfTestDeliverableStudios(
  sampleMandate: Mandate,
  initialState: AdvisoryDeskState
): { passed: boolean; memoId: string; rubric: MandateMemoRubricBreakdown; bookLength: number } {
  const cover = buildClientCoverLetter({
    mandate: sampleMandate,
    cycle: initialState.currentCycle,
    playerLevel: 5,
    signerName: 'Test Partner',
  });
  const scoring = scoreDeliverableMemo({
    mandate: sampleMandate,
    calculationChainFiled: true,
    fieldsFilledRatio: 1,
    methodKeywordsMatched: true,
    clientFitAddressed: true,
    recommendationSubstantive: true,
    documentationChars: 240,
  });

  const memo: MandateMemo = {
    memoId: `TEST-${sampleMandate.mandateId}-C${initialState.currentCycle}`,
    mandateId: sampleMandate.mandateId,
    cycle: initialState.currentCycle,
    type: sampleMandate.requiredDeliverable,
    content: { coverLetter: cover },
    qualityScore: scoring.qualityScore,
    rubricBreakdown: scoring.rubricBreakdown,
    clientSatisfactionImpact: scoring.clientSatisfactionImpact,
  };

  const nextState = appendMemoToState(
    initialState,
    memo,
    scoring.processQualityScore,
    scoring.recommendationQualityScore
  );

  const hasAllFields =
    typeof memo.rubricBreakdown.calculationAccuracy === 'number' &&
    typeof memo.rubricBreakdown.methodAppropriateness === 'number' &&
    typeof memo.rubricBreakdown.clientFit === 'number' &&
    typeof memo.rubricBreakdown.recommendation === 'number' &&
    typeof memo.rubricBreakdown.documentation === 'number';

  return {
    passed: hasAllFields && nextState.bookOfMandates.length === initialState.bookOfMandates.length + 1 && cover.signedByPartner,
    memoId: memo.memoId,
    rubric: memo.rubricBreakdown,
    bookLength: nextState.bookOfMandates.length,
  };
}
