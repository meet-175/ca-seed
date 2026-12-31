import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CalendarClock,
  Check,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceFlagType,
  CorpRole,
  LedgerMutation,
  ObjectionResponseId,
  OfferRecord,
} from '../../../types/corp/companyLedger';
import {
  CH3_10_ALLOTMENT_SCENARIOS,
  type AllotmentGateScenario,
} from '../../../data/corp/ch3/ch3_10_allotment';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface AllotmentGateWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Min Sub & 5%' },
  { num: 3, label: 'Refund & Interest' },
  { num: 4, label: 'PAS-3 (30d)' },
  { num: 5, label: 'Irregular & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH310ScoreBreakdown {
  minSubGate: number;
  applicationMoney: number;
  refundInterest: number;
  pas3Filing: number;
  irregularConsequences: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

const formatInrCr = (val: number) => `₹${(val / 10_000_000).toFixed(2)} Cr`;

export const AllotmentGateWorkbench: React.FC<AllotmentGateWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [minSubChoiceId, setMinSubChoiceId] = useState<string | null>(null);
  const [appMoneyChoiceId, setAppMoneyChoiceId] = useState<string | null>(null);
  const [refundChoiceId, setRefundChoiceId] = useState<string | null>(null);
  const [refundInterestInput, setRefundInterestInput] = useState('');
  const [pas3ChoiceId, setPas3ChoiceId] = useState<string | null>(null);
  const [irregularChoiceId, setIrregularChoiceId] = useState<string | null>(null);
  const [flaggedIrregular, setFlaggedIrregular] = useState(false);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH310ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: AllotmentGateScenario | null = useMemo(
    () => CH3_10_ALLOTMENT_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setMinSubChoiceId(null);
    setAppMoneyChoiceId(null);
    setRefundChoiceId(null);
    setRefundInterestInput('');
    setPas3ChoiceId(null);
    setIrregularChoiceId(null);
    setFlaggedIrregular(false);
    setSelectedLawIds([]);
    setObjectionChoice(null);
    setConsultedCs(false);
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    return (
      <div className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal-300">
            Mode: Public Company Only · Sec. 39 &amp; Rules 11–12 (PAS Rules)
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.10 — Section 39: Allotment Gate
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Verify minimum subscription (Sec. 39(1) — VERIFIED), ≥ 5% application money (Sec. 39(2) — VERIFIED), 15-day refund + interest (Sec. 39(3) &amp; Rule 11 — VERIFY exact wording), 30-day PAS-3 filing (Sec. 39(4) — VERIFIED), and irregular allotment consequences. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {CH3_10_ALLOTMENT_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-teal-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">Public Only</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · {priorOffer.status} · App money {priorOffer.applicationMoneyPct ?? '—'}%
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-teal-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-teal-300"
                >
                  <span>Start {sc.code}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const objectingShadow = scenario.shadows.find((s) => s.stance === 'object' && s.objection);

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Minimum subscription gate (20)
    const minSubOk = scenario.minSubCheck.options.find(
      (o) => o.id === minSubChoiceId
    )?.isCorrect;
    const minSubGate = minSubOk ? 20 : minSubChoiceId ? 5 : 0;

    // 2. 5% application money (20)
    const appOk = scenario.appMoneyCheck.options.find(
      (o) => o.id === appMoneyChoiceId
    )?.isCorrect;
    const applicationMoney = appOk ? 20 : appMoneyChoiceId ? 5 : 0;

    // 3. Refund + interest computation (20)
    const refOk = scenario.refundCheck.options.find(
      (o) => o.id === refundChoiceId
    )?.isCorrect;
    let interestPts = 6;
    const expectedInterest = scenario.refundCheck.expectedInterestAmount ?? 0;
    if (scenario.isRefundScenario) {
      const entered = Number(refundInterestInput.replace(/,/g, '').trim());
      interestPts =
        Number.isFinite(entered) && Math.abs(entered - expectedInterest) <= 5000
          ? 6
          : refundInterestInput.trim()
            ? 2
            : 0;
    }
    const refundInterest = (refOk ? 14 : 0) + interestPts;

    // 4. PAS-3 filing (20)
    const pas3Ok = scenario.pas3Check.options.find(
      (o) => o.id === pas3ChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8);
    const pas3Filing = (pas3Ok ? 12 : 0) + lawPts;

    // 5. Irregular allotment consequences + objection bonus balance (20)
    const irrOk = scenario.irregularCheck.options.find(
      (o) => o.id === irregularChoiceId
    )?.isCorrect;
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const flagOk = !scenario.isIrregularAllotment || flaggedIrregular;
    const irregularConsequences =
      (irrOk ? 10 : 0) +
      (flagOk ? 4 : 0) +
      (objOk ? 6 : objectionChoice === 'ask_cs' ? 3 : 0);

    const total =
      minSubGate +
      applicationMoney +
      refundInterest +
      pas3Filing +
      irregularConsequences;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      minSubGate >= PASS_RUBRIC_MIN &&
      applicationMoney >= PASS_RUBRIC_MIN &&
      refundInterest >= PASS_RUBRIC_MIN &&
      pas3Filing >= PASS_RUBRIC_MIN &&
      irregularConsequences >= PASS_RUBRIC_MIN;

    const breakdown: CH310ScoreBreakdown = {
      minSubGate,
      applicationMoney,
      refundInterest,
      pas3Filing,
      irregularConsequences,
      total,
      passed,
      notes: {
        minSubGate: minSubOk ? 'Min sub gate applied.' : 'Min sub gate missed.',
        applicationMoney: appOk ? '5% nominal floor enforced.' : '5% rule missed.',
        refundInterest: scenario.isRefundScenario
          ? `${refOk ? 'Refund rule met' : 'Refund missed'} · Interest ${interestPts}/6 (expected ₹${expectedInterest.toLocaleString('en-IN')}).`
          : refOk
            ? 'Refund trigger correctly evaluated.'
            : 'Refund rule missed.',
        pas3Filing: `${pas3Ok ? '30-day PAS-3 rule met' : 'PAS-3 rule missed'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
        irregularConsequences: `${irrOk ? 'Consequences mapped' : 'Missed'} · Objection ${objOk ? 'correct' : 'missed'}.`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'public_offer',
        securityKind: 'equity',
        entityType: 'Public',
        targetAmount: scenario.targetAmount,
        investorCount: 0,
        srPassed: passed,
        separateAccount: true,
        freshOfferAllowed: !scenario.isRefundScenario && !scenario.isIrregularAllotment && passed,
        minimumSubscription: scenario.minimumSubscription,
        subscriptionReceived: scenario.subscriptionReceived,
        applicationMoneyPct: scenario.applicationMoneyPct,
        refundRequired: scenario.isRefundScenario,
        refundDate: scenario.expectedRefundDueDate,
        refundInterestPaid: scenario.isRefundScenario ? expectedInterest : 0,
        allotmentDate: scenario.allotmentDate,
        pas3FiledDate:
          !scenario.isRefundScenario && !scenario.isIrregularAllotment && passed
            ? scenario.pas3DueDate
            : undefined,
        irregularAllotment: scenario.isIrregularAllotment,
        status: scenario.isIrregularAllotment
          ? 'flagged'
          : scenario.isRefundScenario
            ? 'refund_required'
            : passed
              ? 'allotted'
              : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (scenario.isRefundScenario && !refOk) {
        flagsToAdd.push('minimum_subscription_not_met_no_refund');
      }
      if (scenario.isBelow5PctTrap && !appOk) {
        flagsToAdd.push('application_money_below_5pct');
      }
      if (scenario.isIrregularAllotment) {
        flagsToAdd.push('irregular_allotment');
      }

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.10 Allotment Gate: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). MinSub: ${formatInrCr(scenario.minimumSubscription)}, Recd: ${formatInrCr(scenario.subscriptionReceived)}, AppMoney: ${scenario.applicationMoneyPct}%.`,
          patch: (curr) => {
            const nextOffers = [
              ...(curr.capital.offers ?? []).filter((o) => o.scenarioId !== scenario.id),
              offerRecord,
            ];
            const nextFlags = [...curr.complianceFlags];
            flagsToAdd.forEach((ft) => {
              nextFlags.push({
                id: `flag-${scenario.id}-${ft}-${Date.now()}`,
                type: ft,
                severity: 'high',
                source: role,
                title:
                  ft === 'minimum_subscription_not_met_no_refund'
                    ? 'Minimum subscription not met — refund overdue'
                    : ft === 'application_money_below_5pct'
                      ? 'Application money collected below 5% nominal floor (Sec. 39(2))'
                      : 'Irregular allotment executed without minimum subscription (Sec. 39(1))',
                detail: scenario.rationale,
                overdueDays: scenario.refundDelayDays,
                linkedAssignment: scenario.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              });
            });
            return {
              capital: { ...curr.capital, offers: nextOffers },
              complianceFlags: nextFlags,
            };
          },
        },
      ];
      onCommitMutations(mutations);
      setCommitted(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All CH3.10 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Close date{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.issueCloseDate)}</span>
            {' · '}Min Sub {formatInrCr(scenario.minimumSubscription)} · Received {formatInrCr(scenario.subscriptionReceived)}
          </p>
        </div>
      </div>

      <nav aria-label="CH3.10 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-teal-400 bg-teal-400/15 text-teal-200'
                : 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
            }`}
          >
            <span className="font-mono tabular-nums">{st.num}.</span>
            <span>{st.label}</span>
          </button>
        ))}
      </nav>

      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-5">
        {stageIdx === 0 && (
          <div className="space-y-4">
            <div className="border-b border-[#22314B] pb-3">
              <p className="text-xs text-slate-400">
                From {scenario.briefing.fromName} ({scenario.briefing.fromTitle})
              </p>
              <h4 className="mt-1 text-lg font-semibold text-white">{scenario.briefing.subject}</h4>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-slate-200 max-w-3xl">
              {scenario.briefing.summary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Target Offer</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">{formatInrCr(scenario.targetAmount)}</p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Min Subscription</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">{formatInrCr(scenario.minimumSubscription)}</p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Received</p>
                <p className={`mt-1 font-mono text-sm font-semibold ${scenario.subscriptionReceived >= scenario.minimumSubscription ? 'text-emerald-300' : 'text-red-300'}`}>
                  {formatInrCr(scenario.subscriptionReceived)}
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Application Money</p>
                <p className={`mt-1 font-mono text-sm font-semibold ${scenario.applicationMoneyPct >= 5 ? 'text-emerald-300' : 'text-red-300'}`}>
                  {scenario.applicationMoneyPct}% (₹{scenario.applicationMoneyReceivedPerShare}/₹{scenario.nominalFaceValue})
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-teal-500/40 bg-teal-950/20 p-4 text-xs text-teal-100">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.minSubCheck.prompt}</h4>
              {scenario.minSubCheck.options.map((opt) => {
                const picked = minSubChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setMinSubChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-teal-400 bg-teal-400/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <p>{opt.label}</p>
                    {score && picked && (
                      <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {opt.feedback}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 border-t border-[#22314B] pt-4">
              <h4 className="text-base font-semibold text-white">{scenario.appMoneyCheck.prompt}</h4>
              {scenario.appMoneyCheck.options.map((opt) => {
                const picked = appMoneyChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setAppMoneyChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-teal-400 bg-teal-400/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <p>{opt.label}</p>
                    {score && picked && (
                      <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {opt.feedback}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-5">
            <h4 className="text-lg font-semibold text-white">{scenario.refundCheck.prompt}</h4>
            {scenario.refundCheck.options.map((opt) => {
              const picked = refundChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setRefundChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                    picked
                      ? 'border-teal-400 bg-teal-400/10 text-white'
                      : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <p>{opt.label}</p>
                  {score && picked && (
                    <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                      {opt.feedback}
                    </p>
                  )}
                </button>
              );
            })}

            {scenario.isRefundScenario && (
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <CalendarClock className="h-4 w-4 text-teal-300" aria-hidden="true" />
                  <span>Compute 30-day delay interest at 12% p.a. on ₹10 Cr (in ₹, integer):</span>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={Boolean(score)}
                  value={refundInterestInput}
                  onChange={(e) => setRefundInterestInput(e.target.value)}
                  placeholder="e.g., 986301"
                  className="w-56 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 py-2 font-mono text-sm text-white focus:border-teal-400 focus:outline-none"
                />
                {score && scenario.refundCheck.hint && (
                  <p className="text-xs text-slate-300">{scenario.refundCheck.hint}</p>
                )}
              </div>
            )}
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{scenario.pas3Check.prompt}</h4>
            {scenario.pas3Check.options.map((opt) => {
              const picked = pas3ChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setPas3ChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-teal-400 bg-teal-400/10 text-white'
                      : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                  }`}
                >
                  <p>{opt.label}</p>
                  {score && picked && (
                    <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                      {opt.feedback}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {stageIdx === 4 && (
          <div className="space-y-5">
            {scenario.isIrregularAllotment && (
              <button
                type="button"
                disabled={Boolean(score)}
                onClick={() => setFlaggedIrregular((v) => !v)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-left text-sm ${
                  flaggedIrregular
                    ? 'border-emerald-500 bg-emerald-950/25 text-emerald-100'
                    : 'border-red-500/60 bg-red-950/20 text-red-100'
                }`}
              >
                <span>Flag irregular_allotment — allotment executed without minimum subscription</span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    flaggedIrregular ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-red-400'
                  }`}
                >
                  {flaggedIrregular && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            )}

            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.irregularCheck.prompt}</h4>
              {scenario.irregularCheck.options.map((opt) => {
                const picked = irregularChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setIrregularChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-teal-400 bg-teal-400/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <p>{opt.label}</p>
                    {score && picked && (
                      <p className={`mt-1 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                        {opt.feedback}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 border-t border-[#22314B] pt-4">
              <p className="text-sm font-semibold text-white">Select Applicable Provisions</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {scenario.selectableLawIds.map((id) => {
                  const ref = getLawReferenceCh3ById(id);
                  if (!ref) return null;
                  const active = selectedLawIds.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={Boolean(score)}
                      onClick={() => toggleLaw(id)}
                      className={`flex items-start justify-between gap-2 rounded-lg border p-3 text-left ${
                        active
                          ? 'border-teal-400 bg-teal-400/10'
                          : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-white">{ref.citation}</span>
                          <span
                            className={`font-mono text-[10px] font-semibold ${
                              ref.status === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-300'
                            }`}
                          >
                            {ref.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400">{ref.title}</p>
                      </div>
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          active ? 'border-teal-400 bg-teal-400 text-[#090F1D]' : 'border-slate-600'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {stageIdx === 5 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-center gap-6 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-6">
              {scenario.shadows.map((sh) => (
                <ShadowAttendee
                  key={sh.id}
                  attendee={sh}
                  isTabled
                  isResolved={Boolean(objectionChoice)}
                  size={sh.stance === 'object' ? 'head' : 'side'}
                />
              ))}
            </div>

            {objectingShadow?.objection && (
              <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-4 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-red-300">
                  {objectingShadow.name} ({objectingShadow.role})
                </p>
                <p className="text-sm text-white">“{objectingShadow.objection.text}”</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['sustain', 'Sustain Objection'],
                      ['overrule', 'Overrule Objection'],
                      ['adjourn', 'Adjourn for Review'],
                      ['ask_cs', 'Ask Company Secretary'],
                    ] as [ObjectionResponseId, string][]
                  ).map(([respId, label]) => (
                    <button
                      key={respId}
                      type="button"
                      disabled={Boolean(score) && respId !== 'ask_cs'}
                      onClick={() => {
                        if (respId === 'ask_cs') setConsultedCs(true);
                        else setObjectionChoice(respId);
                      }}
                      className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold ${
                        objectionChoice === respId
                          ? 'border-teal-400 bg-teal-400 text-[#090F1D]'
                          : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {consultedCs && (
                  <p className="rounded border border-[#38BDF8]/40 bg-[#0B1220] p-3 text-xs text-[#BAE6FD]">
                    <strong>CS Advice ({objectingShadow.objection.citation}): </strong>
                    {objectingShadow.objection.csAdvice}
                  </p>
                )}
              </div>
            )}

            {score && (
              <div className="rounded-xl border border-[#22314B] bg-[#090F1D] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {score.passed ? (
                      <ShieldCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-red-400" aria-hidden="true" />
                    )}
                    <div>
                      <h5 className="text-lg font-semibold text-white">
                        {score.passed
                          ? 'CH3.10 Passed — Allotment Gate Logged'
                          : 'CH3.10 Did Not Pass — Defect Flags Logged'}
                      </h5>
                      <p className="text-xs text-slate-400">
                        Pass threshold: ≥ {PASS_TOTAL_THRESHOLD}/100 total &amp; ≥ {PASS_RUBRIC_MIN}/20 per rubric
                      </p>
                    </div>
                  </div>
                  <p className={`font-mono text-3xl font-semibold tabular-nums ${score.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                    {score.total}/100
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {(
                    [
                      ['Min Sub Gate', score.minSubGate, score.notes.minSubGate],
                      ['5% App Money', score.applicationMoney, score.notes.applicationMoney],
                      ['Refund & Interest', score.refundInterest, score.notes.refundInterest],
                      ['PAS-3 (30d)', score.pas3Filing, score.notes.pas3Filing],
                      ['Irregular & Obj.', score.irregularConsequences, score.notes.irregularConsequences],
                    ] as const
                  ).map(([label, val, note]) => (
                    <div
                      key={label}
                      className={`rounded-lg border p-3 ${
                        val >= PASS_RUBRIC_MIN ? 'border-[#22314B] bg-[#0F1829]' : 'border-red-500/60 bg-red-950/20'
                      }`}
                    >
                      <p className="text-[11px] text-slate-400">{label}</p>
                      <p className={`mt-1 font-mono text-xl font-semibold tabular-nums ${val >= PASS_RUBRIC_MIN ? 'text-emerald-400' : 'text-red-400'}`}>
                        {val}/20
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">{note}</p>
                    </div>
                  ))}
                </div>

                <p className="border-t border-[#1A263D] pt-3 text-xs leading-relaxed text-slate-300">
                  <strong>Statutory Rationale: </strong>
                  {scenario.rationale}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (stageIdx > 0 ? setStageIdx(stageIdx - 1) : resetAttempt(null))}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-xs font-medium text-slate-200 hover:border-slate-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.10 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-teal-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-teal-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-teal-300"
          >
            <span>Submit CH3.10 Assessment</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
          >
            <span>Choose Another Scenario</span>
          </button>
        )}
      </div>
    </div>
  );
};
