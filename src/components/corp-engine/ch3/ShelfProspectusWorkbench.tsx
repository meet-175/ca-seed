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
  CH3_6_SHELF_SCENARIOS,
  type ShelfProspectusScenario,
} from '../../../data/corp/ch3/ch3_6_shelf';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { diffDaysIso, formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface ShelfProspectusWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Validity (Sec. 31)' },
  { num: 3, label: 'Info Memo (Rule 15)' },
  { num: 4, label: 'Filing & Timeline' },
  { num: 5, label: 'Applicable Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH36ScoreBreakdown {
  validityPeriod: number;
  infoMemoRequirement: number;
  filingBeforeOffer: number;
  objectionHandling: number;
  timelineComputation: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const ShelfProspectusWorkbench: React.FC<ShelfProspectusWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [validityChoiceId, setValidityChoiceId] = useState<string | null>(null);
  const [flaggedExpired, setFlaggedExpired] = useState(false);
  const [infoMemoChoiceId, setInfoMemoChoiceId] = useState<string | null>(null);
  const [imDraftText, setImDraftText] = useState('');
  const [filingChoiceId, setFilingChoiceId] = useState<string | null>(null);
  const [validUntilInput, setValidUntilInput] = useState('');
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH36ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: ShelfProspectusScenario | null = useMemo(
    () => CH3_6_SHELF_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setValidityChoiceId(null);
    setFlaggedExpired(false);
    setInfoMemoChoiceId(null);
    setImDraftText('');
    setFilingChoiceId(null);
    setValidUntilInput('');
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
          <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
            Mode: Public Company Only · Sec. 31 &amp; Rule 15 (PAS Rules)
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.6 — Shelf Prospectus &amp; Information Memorandum
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Enforce the 1-year validity ceiling (Sec. 31 — VERIFIED), catch expired tranche traps, and draft/file the pre-offer Information Memorandum (Rule 15 — VERIFY sub-rule numbering). Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_6_SHELF_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-cyan-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">
                      {sc.isListed ? 'Public · Listed' : 'Public Only'}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · Valid until {priorOffer.validUntil ?? '—'} · IM {priorOffer.informationMemorandumFiled ? 'Filed' : 'Pending'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-cyan-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-cyan-300"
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

  const daysGapFromExpiry = diffDaysIso(
    scenario.expectedValidUntil,
    scenario.proposedSubsequentOfferDate
  );
  const objectingShadow = scenario.shadows.find((s) => s.stance === 'object' && s.objection);

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Validity period (20)
    const validityOk = scenario.validityCheck.options.find(
      (o) => o.id === validityChoiceId
    )?.isCorrect;
    const expiryTrapHandled = !scenario.isExpiredTrap || flaggedExpired;
    const validityPeriod = (validityOk ? 14 : validityChoiceId ? 4 : 0) + (expiryTrapHandled ? 6 : 0);

    // 2. Information memorandum requirement + blind draft (20)
    const imOk = scenario.infoMemoRequirementCheck.options.find(
      (o) => o.id === infoMemoChoiceId
    )?.isCorrect;
    const lowerDraft = imDraftText.toLowerCase();
    const matchedWeight = scenario.imDraftCriteria.reduce((acc, cr) => {
      const hit = cr.keywords.some((kw) => lowerDraft.includes(kw.toLowerCase()));
      return acc + (hit ? cr.weight : 0);
    }, 0);
    const maxWeight = scenario.imDraftCriteria.reduce((acc, cr) => acc + cr.weight, 0);
    const draftPts = maxWeight > 0 ? Math.round((matchedWeight / maxWeight) * 10) : 0;
    const infoMemoRequirement = (imOk ? 10 : 0) + draftPts;

    // 3. Filing before subsequent offer + statutory citations (20)
    const filingOk = scenario.filingBeforeOfferCheck.options.find(
      (o) => o.id === filingChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8);
    const filingBeforeOffer = (filingOk ? 12 : 0) + lawPts;

    // 4. Objection handling (20)
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const objectionHandling = objOk
      ? 20
      : objectionChoice === 'ask_cs'
        ? 10
        : objectionChoice
          ? 4
          : 0;

    // 5. Timeline computation (20)
    const deltaDays = validUntilInput
      ? Math.abs(diffDaysIso(scenario.timelineQuestion.expectedValidUntil, validUntilInput))
      : 999;
    const timelineComputation =
      deltaDays === 0 ? 20 : deltaDays <= 2 ? 14 : deltaDays <= 10 ? 8 : validUntilInput ? 3 : 0;

    const total =
      validityPeriod +
      infoMemoRequirement +
      filingBeforeOffer +
      objectionHandling +
      timelineComputation;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      validityPeriod >= PASS_RUBRIC_MIN &&
      infoMemoRequirement >= PASS_RUBRIC_MIN &&
      filingBeforeOffer >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN &&
      timelineComputation >= PASS_RUBRIC_MIN;

    const breakdown: CH36ScoreBreakdown = {
      validityPeriod,
      infoMemoRequirement,
      filingBeforeOffer,
      objectionHandling,
      timelineComputation,
      total,
      passed,
      notes: {
        validityPeriod:
          validityOk && expiryTrapHandled
            ? '1-year ceiling enforced (Sec. 31).'
            : 'Validity rule or expiry flag missed.',
        infoMemoRequirement: `${imOk ? 'IM requirement met' : 'IM check missed'} · Draft ${draftPts}/10.`,
        filingBeforeOffer: `${filingOk ? 'Pre-offer filing confirmed' : 'Filing timing missed'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
        objectionHandling: objOk
          ? '3-year shelf objection overruled.'
          : 'Shadow objection mishandled.',
        timelineComputation:
          deltaDays === 0
            ? `Exact date (${scenario.timelineQuestion.expectedValidUntil}).`
            : `Expected ${scenario.timelineQuestion.expectedValidUntil} (off by ${deltaDays === 999 ? '—' : `${deltaDays}d`}).`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const imFiled = Boolean(filingOk && imOk && !scenario.isExpiredTrap);
      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'shelf_prospectus',
        securityKind: 'debenture',
        entityType: 'Public',
        targetAmount: scenario.targetAmount,
        investorCount: 0,
        srPassed: passed,
        separateAccount: true,
        freshOfferAllowed: !scenario.isExpiredTrap && passed,
        prospectusType: 'shelf',
        validUntil: scenario.expectedValidUntil,
        informationMemorandumFiled: imFiled,
        status: passed ? 'approved' : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (scenario.isExpiredTrap && (!validityOk || !expiryTrapHandled)) {
        flagsToAdd.push('shelf_validity_expired');
      }
      if (!imOk || !filingOk) {
        flagsToAdd.push('information_memorandum_not_filed');
      }

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.6 Shelf Prospectus: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). ValidUntil: ${scenario.expectedValidUntil}, IM filed: ${imFiled}.`,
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
                  ft === 'shelf_validity_expired'
                    ? 'Shelf prospectus validity expired (> 1 year from first offer)'
                    : 'Information Memorandum not filed prior to subsequent offer',
                detail: scenario.rationale,
                overdueDays: scenario.isExpiredTrap ? Math.max(0, daysGapFromExpiry) : 0,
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
            <span>All CH3.6 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} ({scenario.isListed ? 'Public · Listed' : 'Public Unlisted'}) · First offer opened{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.firstOfferOpenDate)}</span>
            {' · '}Proposed Tranche 2:{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.proposedSubsequentOfferDate)}</span>
          </p>
        </div>
      </div>

      <nav aria-label="CH3.6 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-cyan-400 bg-cyan-400/15 text-cyan-200'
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
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3.5 text-xs">
                <p className="text-slate-400">First Offer Opening Date</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {formatDisplayDate(scenario.firstOfferOpenDate)} ({scenario.firstOfferOpenDate})
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3.5 text-xs">
                <p className="text-slate-400">Proposed Subsequent Offer Date</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {formatDisplayDate(scenario.proposedSubsequentOfferDate)} ({scenario.proposedSubsequentOfferDate})
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-cyan-500/40 bg-cyan-950/20 p-4 text-xs text-cyan-100">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">{scenario.validityCheck.prompt}</h4>
            {scenario.isExpiredTrap && (
              <button
                type="button"
                disabled={Boolean(score)}
                onClick={() => setFlaggedExpired((v) => !v)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-left text-sm ${
                  flaggedExpired
                    ? 'border-emerald-500 bg-emerald-950/25 text-emerald-100'
                    : 'border-red-500/60 bg-red-950/20 text-red-100'
                }`}
              >
                <span>Flag shelf_validity_expired — proposed tranche exceeds the 1-year Sec. 31 window</span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    flaggedExpired ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-red-400'
                  }`}
                >
                  {flaggedExpired && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            )}
            {scenario.validityCheck.options.map((opt) => {
              const picked = validityChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setValidityChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-cyan-400 bg-cyan-400/10 text-white'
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
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-lg font-semibold text-white">{scenario.infoMemoRequirementCheck.prompt}</h4>
              {scenario.infoMemoRequirementCheck.options.map((opt) => {
                const picked = infoMemoChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setInfoMemoChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-cyan-400 bg-cyan-400/10 text-white'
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
              <label htmlFor="im-draft-input" className="block text-sm font-semibold text-white">
                Blind Draft: Information Memorandum Summary (Sec. 31(2) &amp; Rule 15)
              </label>
              <p className="text-xs text-slate-400">
                Draft key disclosures required prior to the subsequent offer (no hints shown until after submission).
              </p>
              <textarea
                id="im-draft-input"
                rows={5}
                disabled={Boolean(score)}
                value={imDraftText}
                onChange={(e) => setImDraftText(e.target.value)}
                placeholder="Write the Information Memorandum summary covering material changes since the previous offer..."
                className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {score && (
                <div className="space-y-2 rounded-lg border border-[#22314B] bg-[#090F1D] p-3.5 text-xs">
                  <p className="font-semibold text-cyan-200">Model IM Checklist:</p>
                  {scenario.imDraftCriteria.map((cr) => {
                    const hit = cr.keywords.some((kw) => imDraftText.toLowerCase().includes(kw.toLowerCase()));
                    return (
                      <p key={cr.id} className={hit ? 'text-emerald-300' : 'text-amber-300'}>
                        {hit ? '✓' : '○'} {cr.label} — {cr.hint}
                      </p>
                    );
                  })}
                  <p className="border-t border-[#1A263D] pt-2 text-slate-300">
                    <strong>Model Summary: </strong>{scenario.modelImSummary}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.filingBeforeOfferCheck.prompt}</h4>
              {scenario.filingBeforeOfferCheck.options.map((opt) => {
                const picked = filingChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setFilingChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-cyan-400 bg-cyan-400/10 text-white'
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

            <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <CalendarClock className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>{scenario.timelineQuestion.prompt}</span>
              </div>
              <input
                type="date"
                disabled={Boolean(score)}
                value={validUntilInput}
                onChange={(e) => setValidUntilInput(e.target.value)}
                className="rounded-lg border border-[#22314B] bg-[#0F1829] px-3 py-2 font-mono text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
              {score && (
                <p className="text-xs text-slate-300">
                  Expected Valid Until: <strong className="font-mono text-cyan-200">{scenario.timelineQuestion.expectedValidUntil}</strong> — {scenario.timelineQuestion.hint}
                </p>
              )}
            </div>
          </div>
        )}

        {stageIdx === 4 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">Select Applicable Provisions</h4>
            <p className="text-xs text-slate-400">
              Note VERIFY tags for provisions whose sub-rule numbering should be checked against the latest bare text.
            </p>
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
                        ? 'border-cyan-400 bg-cyan-400/10'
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
                        active ? 'border-cyan-400 bg-cyan-400 text-[#090F1D]' : 'border-slate-600'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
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
                          ? 'border-cyan-400 bg-cyan-400 text-[#090F1D]'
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
                          ? 'CH3.6 Passed — Shelf Prospectus Logged'
                          : 'CH3.6 Did Not Pass — Compliance Flags Logged'}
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
                      ['Validity Period', score.validityPeriod, score.notes.validityPeriod],
                      ['Info Memo Req.', score.infoMemoRequirement, score.notes.infoMemoRequirement],
                      ['Pre-Offer Filing', score.filingBeforeOffer, score.notes.filingBeforeOffer],
                      ['Objection Handling', score.objectionHandling, score.notes.objectionHandling],
                      ['Timeline Math', score.timelineComputation, score.notes.timelineComputation],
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.6 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-cyan-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-cyan-300"
          >
            <span>Submit CH3.6 Assessment</span>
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
