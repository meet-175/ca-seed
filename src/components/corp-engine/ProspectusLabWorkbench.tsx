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
  CorpRole,
  DocumentSubmission,
  ExecuteSubmission,
  LedgerMutation,
  ObjectionResponseId,
  OfferRecord,
} from '../../types/corp/companyLedger';
import { PA2_SCENARIOS, type PA2Scenario } from '../../data/corp/chapter3';
import { getLawReferenceCh3ById } from '../../data/corp/lawReferences.ch3';
import { DocumentWorkspace } from './DocumentWorkspace';
import { FilingSimulator } from './FilingSimulator';
import { ShadowAttendee } from './ShadowAttendee';
import { addDaysIso, diffDaysIso, formatDisplayDate } from './DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
import { recomputePaidUpCapital } from '../../utils/corp/ledgerHelpers';

interface ProspectusLabWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const PA2_STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Investor List' },
  { num: 3, label: 'SR & Law Check' },
  { num: 4, label: 'Draft PAS-4 / SR' },
  { num: 5, label: 'PAS-5 Record' },
  { num: 6, label: 'Bank & 60d Gate' },
  { num: 7, label: 'PAS-3 Filing' },
] as const;

interface PA2ScoreBreakdown {
  routeLegality: number;
  documentAccuracy: number;
  filingDeadlineAccuracy: number;
  allotmentCompliance: number;
  boardJudgment: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const ProspectusLabWorkbench: React.FC<ProspectusLabWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);

  // Stage 2: Investor list acknowledgment
  const [verifiedInvestors, setVerifiedInvestors] = useState<string[]>([]);
  // Stage 3: SR choice & law selection
  const [srChoiceId, setSrChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  // Stage 4: Typed DocumentWorkspace drafting
  const [doc, setDoc] = useState<DocumentSubmission>({ draftText: '' });
  // Stage 5: PAS-5 check
  const [pas5Checked, setPas5Checked] = useState<string[]>([]);
  // Stage 6: Bank/60d gate + shadow objection
  const [gateChoiceId, setGateChoiceId] = useState<string | null>(null);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  // Stage 7: FilingSimulator (PAS-3 / MGT-14 / deadline)
  const [exec, setExec] = useState<ExecuteSubmission>({
    selectedForms: [],
    calculatedDueDate: '',
    justificationText: '',
  });

  const [score, setScore] = useState<PA2ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: PA2Scenario | null = useMemo(
    () => PA2_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setVerifiedInvestors([]);
    setSrChoiceId(null);
    setSelectedLawIds([]);
    setDoc({ draftText: '' });
    setPas5Checked([]);
    setGateChoiceId(null);
    setObjectionChoice(null);
    setConsultedCs(false);
    setExec({ selectedForms: [], calculatedDueDate: '', justificationText: '' });
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-xl font-semibold text-white">PA2 — Private Placement Execution</h3>
          <p className="mt-1 text-sm text-slate-300">
            Execute Sec. 42 &amp; Rule 14 end-to-end: SR + MGT-14 (30 days), typed PAS-4 / explanatory statement drafting (blind evaluation), PAS-5 record, separate bank account lock, 60-day allotment / 15-day refund (12% p.a. interest), and 15-day PAS-3 filing. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PA2_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#7DD3FC]">{sc.code}</span>
                    <span className="font-mono text-slate-400">
                      ₹{(sc.targetAmount / 10_000_000).toFixed(1)} Cr · {sc.investorCount} investors
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded in ledger · Status: {priorOffer.status}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#38BDF8] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
                >
                  <span>Launch {sc.code}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Exact DeadlineEngine calculations for display
  const mgt14DueDate = addDaysIso(scenario.srDate, 30);
  const allotment60DueDate = addDaysIso(scenario.applicationReceivedDate, 60);
  const refund15DueDate = addDaysIso(allotment60DueDate, 15);
  const pas3DueDate = scenario.allotmentDate
    ? addDaysIso(scenario.allotmentDate, 15)
    : addDaysIso(scenario.filingSpec.eventDate, scenario.filingSpec.expectedDaysFromEvent ?? 15);

  const effectiveCapCount =
    scenario.investorCount -
    (scenario.qibExcludedCount ?? 0) -
    (scenario.esopExcludedCount ?? 0);

  const objectingShadow = scenario.shadows.find((s) => s.stance === 'object' && s.objection);

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Route legality (20): SR check + law citations
    const srOk = scenario.srCheck.options.find((o) => o.id === srChoiceId)?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const wrongLaw = selectedLawIds.filter((id) => !scenario.requiredLawIds.includes(id)).length;
    const lawPts = Math.max(
      0,
      Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 10) - wrongLaw * 2
    );
    const routeLegality = Math.min(20, (srOk ? 10 : 0) + lawPts);

    // 2. Document accuracy (20): keyword rubric against typed draft
    const lowerDraft = (doc.draftText ?? '').toLowerCase();
    const documentAccuracy = scenario.documentSpec.criteria.reduce((sum, crit) => {
      const hit = crit.keywords.some((kw) => lowerDraft.includes(kw.toLowerCase()));
      return sum + (hit ? crit.weight : 0);
    }, 0);

    // 3. Filing & deadline accuracy (20)
    const spec = scenario.filingSpec;
    let filingPts = 0;
    let dueDateOk = false;
    const expectedDue = addDaysIso(spec.eventDate, spec.expectedDaysFromEvent ?? 0);
    if (exec.calculatedDueDate) {
      const delta = diffDaysIso(exec.calculatedDueDate, expectedDue);
      dueDateOk = delta === 0;
    }

    if (spec.mode === 'filing') {
      const expected = spec.expectedForms ?? [];
      const forbidden = spec.forbiddenForms ?? [];
      const matched = expected.filter((f) => exec.selectedForms.includes(f)).length;
      const trapHit = forbidden.filter((f) => exec.selectedForms.includes(f)).length;
      filingPts = Math.max(
        0,
        Math.round((matched / Math.max(1, expected.length)) * 12) - trapHit * 5
      );
      if (dueDateOk) filingPts += 8;
    } else {
      const decOpt = spec.decisionOptions?.find((o) => o.id === exec.boardDecisionId);
      filingPts = decOpt?.isCompliant ? 12 : 0;
      if (dueDateOk) filingPts += 8;
    }
    const filingDeadlineAccuracy = Math.min(20, filingPts);

    // 4. Allotment compliance (20): gate check + investor/PAS-5 checks
    const gateOk = scenario.gateCheck.options.find((o) => o.id === gateChoiceId)?.isCorrect;
    const invRatio = verifiedInvestors.length / Math.max(1, scenario.investorList.length);
    const pas5Ratio = pas5Checked.length / Math.max(1, scenario.pas5Checklist.length);
    const allotmentCompliance = Math.min(
      20,
      (gateOk ? 12 : 0) + Math.round(invRatio * 4) + Math.round(pas5Ratio * 4)
    );

    // 5. Board judgment (20): shadow objection (if present) + decision justification
    let boardJudgment = 20;
    if (objectingShadow?.objection) {
      boardJudgment =
        objectionChoice === objectingShadow.objection.correctResponseId
          ? 20
          : objectionChoice === 'ask_cs'
            ? 12
            : 5;
    } else {
      const words = (doc.draftText ?? '').trim().split(/\s+/).filter(Boolean).length;
      boardJudgment = words >= 45 ? 20 : words >= 25 ? 14 : 8;
    }

    const total =
      routeLegality +
      documentAccuracy +
      filingDeadlineAccuracy +
      allotmentCompliance +
      boardJudgment;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      routeLegality >= PASS_RUBRIC_MIN &&
      documentAccuracy >= PASS_RUBRIC_MIN &&
      filingDeadlineAccuracy >= PASS_RUBRIC_MIN &&
      allotmentCompliance >= PASS_RUBRIC_MIN &&
      boardJudgment >= PASS_RUBRIC_MIN;

    const breakdown: PA2ScoreBreakdown = {
      routeLegality,
      documentAccuracy,
      filingDeadlineAccuracy,
      allotmentCompliance,
      boardJudgment,
      total,
      passed,
      notes: {
        routeLegality: `${srOk ? 'SR sequence accurate' : 'SR sequence missed'} · ${reqHit}/${scenario.requiredLawIds.length} core laws.`,
        documentAccuracy: `${documentAccuracy}/20 from typed PAS-4 / SR clause coverage.`,
        filingDeadlineAccuracy: dueDateOk
          ? `Exact due date matched (${formatDisplayDate(expectedDue)}).`
          : `Expected due date: ${formatDisplayDate(expectedDue)}.`,
        allotmentCompliance: gateOk
          ? 'Separate bank account & allotment gate verified.'
          : 'Allotment/bank gate defect.',
        boardJudgment: objectingShadow
          ? objectionChoice === objectingShadow.objection?.correctResponseId
            ? 'Objection ruled correctly.'
            : 'Shadow objection mishandled.'
          : 'Board drafting completeness assessed.',
      },
    };
    setScore(breakdown);

    if (!committed) {
      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'private_placement',
        securityKind: 'equity',
        entityType: scenario.entityType,
        targetAmount: scenario.targetAmount,
        investorCount: scenario.investorCount,
        qibExcludedCount: scenario.qibExcludedCount ?? 0,
        esopExcludedCount: scenario.esopExcludedCount ?? 0,
        effectiveCapCount,
        srPassed: Boolean(srOk),
        srDate: scenario.srDate,
        mgt14DueDate,
        mgt14Filed: passed,
        pas4Issued: true,
        pas4SerialNumber: `ATPL/PP/2027-28/${scenario.code}`,
        pas5Maintained: pas5Checked.length === scenario.pas5Checklist.length,
        separateAccount: !scenario.hasSeparateAccountMisuse || passed,
        separateAccountMisused: Boolean(scenario.hasSeparateAccountMisuse && !passed),
        applicationMoneyReceivedDate: scenario.applicationReceivedDate,
        allotmentDueDate: allotment60DueDate,
        allotmentDate: scenario.hasLateAllotment60d ? undefined : scenario.allotmentDate,
        refundDueDate: scenario.hasLateAllotment60d ? refund15DueDate : undefined,
        refundInterestRatePct: scenario.hasLateAllotment60d ? 12 : undefined,
        refundAmount: scenario.hasLateAllotment60d ? scenario.targetAmount : undefined,
        pas3DueDate,
        pas3FiledDate: passed && !scenario.hasLateAllotment60d ? pas3DueDate : undefined,
        freshOfferAllowed: passed && !scenario.hasLateAllotment60d,
        status: scenario.hasLateAllotment60d
          ? 'refund_required'
          : passed
            ? 'allotted'
            : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `PA2 Private Placement: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'did not pass'} (${total}/100). Offer status: ${offerRecord.status}.`,
          patch: (curr) => {
            const nextOffers = [
              ...(curr.capital.offers ?? []).filter((o) => o.scenarioId !== scenario.id),
              offerRecord,
            ];
            const nextShares = [...curr.capital.shares];
            if (passed && scenario.sharesAddedOnS1) {
              const idx = nextShares.findIndex(
                (sh) => sh.className === scenario.sharesAddedOnS1!.className
              );
              const entry = {
                className: scenario.sharesAddedOnS1.className,
                faceValue: scenario.sharesAddedOnS1.faceValue,
                authorizedShares: scenario.sharesAddedOnS1.addedShares,
                issuedShares: scenario.sharesAddedOnS1.addedShares,
              };
              if (idx >= 0) nextShares[idx] = entry;
              else nextShares.push(entry);
            }
            const nextFlags = [...curr.complianceFlags];
            if (!passed && scenario.defectFlagOnMiss) {
              nextFlags.push({
                id: `flag-${scenario.id}-${Date.now()}`,
                type: scenario.defectFlagOnMiss,
                severity: 'high',
                source: role,
                title: scenario.defectFlagTitle ?? 'PA2 private placement defect',
                detail: scenario.defectFlagDetail ?? scenario.rationale,
                overdueDays: scenario.hasLateAllotment60d ? 15 : 0,
                linkedAssignment: scenario.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              });
            }
            return {
              capital: {
                ...curr.capital,
                offers: nextOffers,
                shares: nextShares,
              },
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
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All PA2 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} ({scenario.entityType}
            {scenario.listed ? ', Listed' : ', Unlisted'}) · ₹{(scenario.targetAmount / 10_000_000).toFixed(1)} Cr · 7-Stage Execution
          </p>
        </div>
      </div>

      {/* 7-Stage Stepper */}
      <nav aria-label="PA2 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {PA2_STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.num}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
                active
                  ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]'
                  : 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="font-mono tabular-nums">{st.num}.</span>
              <span>{st.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Stage Surface */}
      <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-5">
        {stageIdx === 0 && (
          <div className="space-y-4">
            <div className="border-b border-[#22314B] pb-3">
              <p className="text-xs text-slate-400">
                From {scenario.briefing.fromName} ({scenario.briefing.fromTitle}) ·{' '}
                <span className="font-mono tabular-nums">{formatDisplayDate(scenario.eventDate)}</span>
              </p>
              <h4 className="mt-1 text-lg font-semibold text-white">{scenario.briefing.subject}</h4>
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-slate-200 max-w-3xl">
              {scenario.briefing.summary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="rounded-lg border border-[#38BDF8]/30 bg-[#090F1D] p-4 text-xs text-[#7DD3FC]">
              {scenario.briefing.ledgerContext}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="text-lg font-semibold text-white">Verify Identified Investor List</h4>
                <p className="mt-1 text-sm text-slate-300">
                  Check each proposed investor group for Board identification, non-cash banking channel, and Rule 14(2) cap status.
                </p>
              </div>
              <span className="font-mono text-xs text-emerald-300 tabular-nums">
                Effective count: {effectiveCapCount} / 200
              </span>
            </div>

            <div className="space-y-2.5">
              {scenario.investorList.map((inv) => {
                const checked = verifiedInvestors.includes(inv.id);
                return (
                  <button
                    key={inv.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() =>
                      setVerifiedInvestors((prev) =>
                        prev.includes(inv.id) ? prev.filter((x) => x !== inv.id) : [...prev, inv.id]
                      )
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3.5 text-left ${
                      checked
                        ? 'border-emerald-500/60 bg-emerald-950/20'
                        : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs space-y-0.5">
                      <p className="text-sm font-semibold text-white">{inv.name}</p>
                      <p className="text-slate-400">
                        Category: <span className="font-mono text-slate-200">{inv.category}</span> · Amount:{' '}
                        <span className="font-mono text-slate-200">₹{(inv.amountInr / 100_000).toFixed(1)}L</span> · Mode:{' '}
                        <span className="font-mono text-slate-200">{inv.paymentMode}</span>
                      </p>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        checked ? 'border-emerald-400 bg-emerald-500 text-[#090F1D]' : 'border-slate-600'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-5">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white">Special Resolution &amp; MGT-14 Check</h4>
              <p className="text-sm text-slate-300">{scenario.srCheck.prompt}</p>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] px-4 py-2.5 text-xs text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
                <span>SR Date: <strong className="font-mono text-white">{formatDisplayDate(scenario.srDate)}</strong></span>
                <span>MGT-14 Due (30 days): <strong className="font-mono text-[#E7C878]">{formatDisplayDate(mgt14DueDate)}</strong></span>
              </div>
              <div className="space-y-2">
                {scenario.srCheck.options.map((opt) => {
                  const picked = srChoiceId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(score)}
                      onClick={() => setSrChoiceId(opt.id)}
                      className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                        picked
                          ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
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
                          ? 'border-[#D4A448] bg-[#D4A448]/10'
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
                          active ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]' : 'border-slate-600'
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

        {stageIdx === 3 && (
          <DocumentWorkspace
            spec={scenario.documentSpec}
            value={doc}
            onChange={setDoc}
            readOnly={Boolean(score)}
          />
        )}

        {stageIdx === 4 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white">PAS-5 Private Placement Record Check</h4>
              <p className="mt-1 text-sm text-slate-300">
                Verify every required entry in the company’s Form PAS-5 master register before opening/reconciling the bank account.
              </p>
            </div>
            <div className="space-y-2.5">
              {scenario.pas5Checklist.map((item) => {
                const checked = pas5Checked.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() =>
                      setPas5Checked((prev) =>
                        prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                      )
                    }
                    className={`flex w-full items-start justify-between gap-3 rounded-lg border p-4 text-left ${
                      checked
                        ? 'border-emerald-500/60 bg-emerald-950/20'
                        : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="mt-0.5 text-xs text-slate-400">{item.issueNote}</p>
                    </div>
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        checked ? 'border-emerald-400 bg-emerald-500 text-[#090F1D]' : 'border-slate-600'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {stageIdx === 5 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#22314B] bg-[#090F1D] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E7C878]">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>DeadlineEngine Timeline — Exact Statutory Dates</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div className="rounded border border-[#22314B] bg-[#0F1829] p-3">
                  <p className="text-slate-400">SR → MGT-14 (30d)</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white">{formatDisplayDate(mgt14DueDate)}</p>
                </div>
                <div className="rounded border border-[#22314B] bg-[#0F1829] p-3">
                  <p className="text-slate-400">Receipt → 60d Allotment</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white">{formatDisplayDate(allotment60DueDate)}</p>
                </div>
                <div className="rounded border border-[#22314B] bg-[#0F1829] p-3">
                  <p className="text-slate-400">60d → 15d Refund (12% p.a.)</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-amber-300">{formatDisplayDate(refund15DueDate)}</p>
                </div>
                <div className="rounded border border-[#22314B] bg-[#0F1829] p-3">
                  <p className="text-slate-400">Allotment → 15d PAS-3</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-emerald-300">{formatDisplayDate(pas3DueDate)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.gateCheck.prompt}</h4>
              {scenario.gateCheck.options.map((opt) => {
                const picked = gateChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setGateChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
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

            {/* Shadow attendees + objection */}
            <div className="flex flex-wrap items-end justify-center gap-6 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-5">
              {scenario.shadows.map((sh) => (
                <ShadowAttendee
                  key={sh.id}
                  attendee={sh}
                  isTabled
                  isResolved={Boolean(score)}
                  size={sh.stance === 'object' ? 'head' : 'side'}
                />
              ))}
            </div>

            {objectingShadow?.objection && (
              <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-4 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-red-300">
                  Intervention by {objectingShadow.name} ({objectingShadow.role})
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
                          ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]'
                          : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {consultedCs && (
                  <p className="rounded border border-[#38BDF8]/40 bg-[#090F1D] p-3 text-xs text-[#BAE6FD]">
                    <strong>CS Advice ({objectingShadow.objection.citation}): </strong>
                    {objectingShadow.objection.csAdvice}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {stageIdx === 6 && (
          <div className="space-y-6">
            <FilingSimulator
              spec={scenario.filingSpec}
              value={exec}
              onChange={setExec}
              readOnly={Boolean(score)}
            />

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
                        {score.passed ? 'PA2 Passed — Ledger Updated' : 'PA2 Did Not Pass — Defect Logged'}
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
                      ['Route Legality', score.routeLegality, score.notes.routeLegality],
                      ['Document Accuracy', score.documentAccuracy, score.notes.documentAccuracy],
                      ['Filing & Deadline', score.filingDeadlineAccuracy, score.notes.filingDeadlineAccuracy],
                      ['Allotment Compliance', score.allotmentCompliance, score.notes.allotmentCompliance],
                      ['Board Judgment', score.boardJudgment, score.notes.boardJudgment],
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

                <div className="space-y-2 border-t border-[#1A263D] pt-3 text-xs text-slate-300">
                  <p><strong>Statutory Rationale: </strong>{scenario.rationale}</p>
                  <p className="text-slate-400">{scenario.filingSpec.deadlineExplanation}</p>
                  <p className="text-[#7DD3FC]"><strong>Model Clause Reference: </strong>{scenario.documentSpec.modelAnswer}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (stageIdx > 0 ? setStageIdx(stageIdx - 1) : resetAttempt(null))}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-xs font-medium text-slate-200 hover:border-slate-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All PA2 Scenarios'}</span>
        </button>

        {stageIdx < 6 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
          >
            <span>Next: {PA2_STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#7DD3FC]"
          >
            <span>Submit PA2 Execution</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
          >
            <span>Choose Another Scenario</span>
          </button>
        )}
      </div>
    </div>
  );
};
