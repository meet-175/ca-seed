import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Landmark,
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
  CH3_11_LISTING_SCENARIOS,
  type ListingBankScenario,
} from '../../../data/corp/ch3/ch3_11_listing';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface ListingAndBankAccountWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Listing Permission' },
  { num: 3, label: 'Refusal Rules' },
  { num: 4, label: 'Separate Bank A/c' },
  { num: 5, label: 'Utilisation & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH311ScoreBreakdown {
  listingPermission: number;
  refusalConsequences: number;
  separateBankAccount: number;
  nonUtilisation: number;
  objectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

const formatInrCr = (val: number) => `₹${(val / 10_000_000).toFixed(2)} Cr`;

export const ListingAndBankAccountWorkbench: React.FC<ListingAndBankAccountWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [listingChoiceId, setListingChoiceId] = useState<string | null>(null);
  const [refusalChoiceId, setRefusalChoiceId] = useState<string | null>(null);
  const [bankChoiceId, setBankChoiceId] = useState<string | null>(null);
  const [utilisationChoiceId, setUtilisationChoiceId] = useState<string | null>(null);
  const [flaggedMisuseOrNoListing, setFlaggedMisuseOrNoListing] = useState(false);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH311ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: ListingBankScenario | null = useMemo(
    () => CH3_11_LISTING_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setListingChoiceId(null);
    setRefusalChoiceId(null);
    setBankChoiceId(null);
    setUtilisationChoiceId(null);
    setFlaggedMisuseOrNoListing(false);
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
          <p className="font-mono text-xs uppercase tracking-wider text-sky-300">
            Mode: Public Company Only · Section 40, Companies Act, 2013
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.11 — Section 40: Listing Permission &amp; Separate Bank Account
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Verify prior stock exchange listing permission and prospectus disclosure (Sec. 40(1) — VERIFIED), refusal consequences &amp; refund rules (Sec. 40(2) — VERIFY bare text), and separate scheduled bank account non-utilisation until allotment + PAS-3 (Sec. 40(3) — VERIFY). Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_11_LISTING_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-sky-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">Public Only</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · {priorOffer.status} · Listing:{' '}
                      {priorOffer.listingPermission ? 'Yes' : 'No'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-sky-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-sky-300"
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
  const needsSpecialFlag = scenario.isListingRefusedScenario || scenario.isBankMisuseScenario;

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Listing permission application (20)
    const lpOk = scenario.listingPermissionCheck.options.find(
      (o) => o.id === listingChoiceId
    )?.isCorrect;
    const listingPermission = lpOk ? 20 : listingChoiceId ? 5 : 0;

    // 2. Refusal consequences (20)
    const refOk = scenario.refusalConsequencesCheck.options.find(
      (o) => o.id === refusalChoiceId
    )?.isCorrect;
    const refusalConsequences = refOk ? 20 : refusalChoiceId ? 5 : 0;

    // 3. Separate bank account maintenance (20)
    const bankOk = scenario.separateAccountCheck.options.find(
      (o) => o.id === bankChoiceId
    )?.isCorrect;
    const separateBankAccount = bankOk ? 20 : bankChoiceId ? 5 : 0;

    // 4. Non-utilisation before allotment + required provisions + flag check (20)
    const utilOk = scenario.nonUtilisationCheck.options.find(
      (o) => o.id === utilisationChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 6);
    const flagPts = !needsSpecialFlag || flaggedMisuseOrNoListing ? 4 : 0;
    const nonUtilisation = (utilOk ? 10 : 0) + lawPts + flagPts;

    // 5. Objection handling (20)
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const objectionHandling = objOk
      ? consultedCs
        ? 20
        : 18
      : objectionChoice === 'ask_cs'
        ? 8
        : objectionChoice
          ? 5
          : 0;

    const total =
      listingPermission +
      refusalConsequences +
      separateBankAccount +
      nonUtilisation +
      objectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      listingPermission >= PASS_RUBRIC_MIN &&
      refusalConsequences >= PASS_RUBRIC_MIN &&
      separateBankAccount >= PASS_RUBRIC_MIN &&
      nonUtilisation >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH311ScoreBreakdown = {
      listingPermission,
      refusalConsequences,
      separateBankAccount,
      nonUtilisation,
      objectionHandling,
      total,
      passed,
      notes: {
        listingPermission: lpOk ? 'Sec. 40(1) listing gate verified.' : 'Listing gate missed.',
        refusalConsequences: refOk ? 'Sec. 40(2) refusal consequences applied.' : 'Refusal rule missed.',
        separateBankAccount: bankOk ? 'Separate scheduled bank account enforced.' : 'Account rule missed.',
        nonUtilisation: `${utilOk ? 'Fund lock held' : 'Utilisation rule missed'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
        objectionHandling: objOk
          ? consultedCs
            ? 'Overruled with CS advice cited.'
            : 'Objection ruled correctly.'
          : 'Objection mishandled.',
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
        separateAccountMisused: scenario.isBankMisuseScenario,
        freshOfferAllowed: scenario.listingPermissionGranted && !scenario.isBankMisuseScenario && passed,
        subscriptionReceived: scenario.subscriptionReceived,
        refundRequired: scenario.isListingRefusedScenario,
        listingPermission: scenario.listingPermissionGranted,
        listingPermissionDate: scenario.listingPermissionDate,
        applicationMoneyUtilised: scenario.applicationMoneyUtilisedBeforeAllotment,
        status: scenario.isListingRefusedScenario
          ? 'refund_required'
          : scenario.isBankMisuseScenario
            ? 'flagged'
            : passed
              ? 'approved'
              : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (scenario.isListingRefusedScenario || !lpOk) {
        flagsToAdd.push('public_offer_without_listing_permission');
      }
      if (scenario.isBankMisuseScenario || (!bankOk && !utilOk)) {
        flagsToAdd.push('application_money_misused');
      }

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.11 Listing & Bank Account: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). ListingPermission: ${scenario.listingPermissionGranted ? 'Yes' : 'Refused'}, AppMoneyUtilised: ${scenario.applicationMoneyUtilisedBeforeAllotment ? 'Yes (breach)' : 'No'}.`,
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
                  ft === 'public_offer_without_listing_permission'
                    ? 'Public offer without stock exchange listing permission (Sec. 40(1)–(2))'
                    : 'Application money misused prior to allotment + PAS-3 (Sec. 40(3))',
                detail: scenario.rationale,
                overdueDays: 0,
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
            <span>All CH3.11 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Offer date{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.offerDate)}</span>
            {' · '}Target {formatInrCr(scenario.targetAmount)} · Received{' '}
            {formatInrCr(scenario.subscriptionReceived)}
          </p>
        </div>
      </div>

      <nav aria-label="CH3.11 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-sky-400 bg-sky-400/15 text-sky-200'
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
                <p className="text-slate-400">Exchanges Applied</p>
                <p className="mt-1 font-mono text-xs font-semibold text-white">
                  {scenario.exchangesApplied.length} (MSE / LSE)
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Listing Permission</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.listingPermissionGranted ? 'text-emerald-300' : 'text-red-300'
                  }`}
                >
                  {scenario.listingPermissionGranted
                    ? `Granted (${scenario.listingPermissionDate ? formatDisplayDate(scenario.listingPermissionDate) : 'Yes'})`
                    : 'Refused'}
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Separate Bank A/c</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.separateAccountMaintained ? 'text-emerald-300' : 'text-red-300'
                  }`}
                >
                  {scenario.separateAccountMaintained ? 'Ring-Fenced' : 'Breached'}
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Pre-Allotment Use</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.applicationMoneyUtilisedBeforeAllotment ? 'text-red-300' : 'text-emerald-300'
                  }`}
                >
                  {scenario.applicationMoneyUtilisedBeforeAllotment
                    ? `${formatInrCr(scenario.workingCapitalDivertedAmount)} Diverted`
                    : '₹0.00 Cr'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-sky-500/40 bg-sky-950/20 p-4 text-xs text-sky-100">
              <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
              <span>{scenario.briefing.statutoryNote}</span>
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              {scenario.listingPermissionCheck.prompt}
            </h4>
            {scenario.listingPermissionCheck.options.map((opt) => {
              const picked = listingChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setListingChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-sky-400 bg-sky-400/10 text-white'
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

        {stageIdx === 2 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              {scenario.refusalConsequencesCheck.prompt}
            </h4>
            {scenario.refusalConsequencesCheck.options.map((opt) => {
              const picked = refusalChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setRefusalChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-sky-400 bg-sky-400/10 text-white'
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

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              {scenario.separateAccountCheck.prompt}
            </h4>
            {scenario.separateAccountCheck.options.map((opt) => {
              const picked = bankChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setBankChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-sky-400 bg-sky-400/10 text-white'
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
            {needsSpecialFlag && (
              <button
                type="button"
                disabled={Boolean(score)}
                onClick={() => setFlaggedMisuseOrNoListing((v) => !v)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-left text-sm ${
                  flaggedMisuseOrNoListing
                    ? 'border-emerald-500 bg-emerald-950/25 text-emerald-100'
                    : 'border-red-500/60 bg-red-950/20 text-red-100'
                }`}
              >
                <span>
                  {scenario.isListingRefusedScenario
                    ? 'Flag public_offer_without_listing_permission — halt allotment & trigger refund'
                    : 'Flag application_money_misused — block working-capital draw & restore ₹6.50 Cr'}
                </span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    flaggedMisuseOrNoListing
                      ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]'
                      : 'border-red-400'
                  }`}
                >
                  {flaggedMisuseOrNoListing && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            )}

            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">
                {scenario.nonUtilisationCheck.prompt}
              </h4>
              {scenario.nonUtilisationCheck.options.map((opt) => {
                const picked = utilisationChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setUtilisationChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-sky-400 bg-sky-400/10 text-white'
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
                          ? 'border-sky-400 bg-sky-400/10'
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
                          active ? 'border-sky-400 bg-sky-400 text-[#090F1D]' : 'border-slate-600'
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
                          ? 'border-sky-400 bg-sky-400 text-[#090F1D]'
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
                          ? 'CH3.11 Passed — Listing & Escrow Controls Logged'
                          : 'CH3.11 Did Not Pass — Compliance Flags Logged'}
                      </h5>
                      <p className="text-xs text-slate-400">
                        Pass threshold: ≥ {PASS_TOTAL_THRESHOLD}/100 total &amp; ≥ {PASS_RUBRIC_MIN}/20 per rubric
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-mono text-3xl font-semibold tabular-nums ${
                      score.passed ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {score.total}/100
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {(
                    [
                      ['Listing Permission', score.listingPermission, score.notes.listingPermission],
                      ['Refusal Rules', score.refusalConsequences, score.notes.refusalConsequences],
                      ['Separate Bank A/c', score.separateBankAccount, score.notes.separateBankAccount],
                      ['Non-Utilisation', score.nonUtilisation, score.notes.nonUtilisation],
                      ['Objection Handling', score.objectionHandling, score.notes.objectionHandling],
                    ] as const
                  ).map(([label, val, note]) => (
                    <div
                      key={label}
                      className={`rounded-lg border p-3 ${
                        val >= PASS_RUBRIC_MIN
                          ? 'border-[#22314B] bg-[#0F1829]'
                          : 'border-red-500/60 bg-red-950/20'
                      }`}
                    >
                      <p className="text-[11px] text-slate-400">{label}</p>
                      <p
                        className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                          val >= PASS_RUBRIC_MIN ? 'text-emerald-400' : 'text-red-400'
                        }`}
                      >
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.11 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-sky-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-sky-300"
          >
            <span>Submit CH3.11 Assessment</span>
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
