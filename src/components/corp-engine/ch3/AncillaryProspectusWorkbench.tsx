import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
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
  CH3_5_ANCILLARY_SCENARIOS,
  type AncillaryProspectusScenario,
} from '../../../data/corp/ch3/ch3_5_ancillary';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface AncillaryProspectusWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Demat (Sec. 29)' },
  { num: 3, label: 'Ad Trap (Sec. 30)' },
  { num: 4, label: 'Abridged (Sec. 33)' },
  { num: 5, label: 'Sequence & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH35ScoreBreakdown {
  dematCompliance: number;
  advertisementCompliance: number;
  abridgedProspectus: number;
  objectionHandling: number;
  filingSequence: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const AncillaryProspectusWorkbench: React.FC<AncillaryProspectusWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [dematChoiceId, setDematChoiceId] = useState<string | null>(null);
  const [adChoiceId, setAdChoiceId] = useState<string | null>(null);
  const [adCheckedItems, setAdCheckedItems] = useState<string[]>([]);
  const [abridgedChoiceId, setAbridgedChoiceId] = useState<string | null>(null);
  const [flaggedNumberMismatch, setFlaggedNumberMismatch] = useState(false);
  const [sequenceChoiceId, setSequenceChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH35ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: AncillaryProspectusScenario | null = useMemo(
    () => CH3_5_ANCILLARY_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setDematChoiceId(null);
    setAdChoiceId(null);
    setAdCheckedItems([]);
    setAbridgedChoiceId(null);
    setFlaggedNumberMismatch(false);
    setSequenceChoiceId(null);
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
          <p className="font-mono text-xs uppercase tracking-wider text-amber-300">
            Mode: Public Company Only · Sec. 29, 30 &amp; 33
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.5 — Demat Public Offer, Advertisement &amp; Abridged Prospectus
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Enforce mandatory dematerialisation (Sec. 29), audit IPO advertisements (Sec. 30), and verify matching printed numbers on abridged prospectuses (Sec. 33). Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_5_ANCILLARY_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-amber-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">Public Only</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · Demat {priorOffer.dematOnly ? 'Yes' : 'No'} · {priorOffer.status}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-amber-300"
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

  const numbersMatch =
    scenario.abridgedCheck.prospectusPrintedNo === scenario.abridgedCheck.applicationAbridgedNo;
  const objectingShadow = scenario.shadows.find((s) => s.stance === 'object' && s.objection);

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Demat compliance (20)
    const dematOk = scenario.dematCheck.options.find((o) => o.id === dematChoiceId)?.isCorrect;
    const dematCompliance = dematOk ? 20 : dematChoiceId ? 5 : 0;

    // 2. Advertisement compliance (20)
    const adOk = scenario.advertisementCheck.options.find((o) => o.id === adChoiceId)?.isCorrect;
    const adRatio =
      adCheckedItems.length / Math.max(1, scenario.advertisementCheck.mandatoryItems.length);
    const advertisementCompliance = (adOk ? 14 : 0) + Math.round(adRatio * 6);

    // 3. Abridged prospectus attachment + same printed number (20)
    const abrOk = scenario.abridgedCheck.options.find((o) => o.id === abridgedChoiceId)?.isCorrect;
    const mismatchHandled = numbersMatch || flaggedNumberMismatch;
    const abridgedProspectus = (abrOk ? 14 : 0) + (mismatchHandled ? 6 : 0);

    // 4. Objection handling (20)
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const objectionHandling = objOk ? 20 : objectionChoice === 'ask_cs' ? 10 : objectionChoice ? 4 : 0;

    // 5. Filing sequence & law selection (20)
    const seqOk = scenario.filingSequenceCheck.options.find(
      (o) => o.id === sequenceChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8);
    const filingSequence = (seqOk ? 12 : 0) + lawPts;

    const total =
      dematCompliance +
      advertisementCompliance +
      abridgedProspectus +
      objectionHandling +
      filingSequence;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      dematCompliance >= PASS_RUBRIC_MIN &&
      advertisementCompliance >= PASS_RUBRIC_MIN &&
      abridgedProspectus >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN &&
      filingSequence >= PASS_RUBRIC_MIN;

    const breakdown: CH35ScoreBreakdown = {
      dematCompliance,
      advertisementCompliance,
      abridgedProspectus,
      objectionHandling,
      filingSequence,
      total,
      passed,
      notes: {
        dematCompliance: dematOk
          ? 'Demat-only mandate enforced (Sec. 29).'
          : 'Failed to reject physical certificates.',
        advertisementCompliance: `${adOk ? 'Sec. 30 rule applied' : 'Ad defect missed'} · ${adCheckedItems.length}/${scenario.advertisementCheck.mandatoryItems.length} MOA items.`,
        abridgedProspectus: abrOk && mismatchHandled
          ? 'Attachment & matching printed number verified.'
          : 'Abridged attachment or number mismatch missed.',
        objectionHandling: objOk
          ? 'Objection ruled correctly.'
          : 'Shadow objection mishandled.',
        filingSequence: `${seqOk ? 'Sequence accurate' : 'Sequence missed'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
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
        freshOfferAllowed: passed,
        dematOnly: Boolean(dematOk),
        advertisementCompliant: Boolean(adOk),
        abridgedProspectusAttached: Boolean(abrOk && mismatchHandled),
        status: passed ? 'approved' : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (!dematOk) flagsToAdd.push('public_offer_not_demat');
      if (!adOk) flagsToAdd.push('advertisement_as_prospectus');
      if (!abrOk || !mismatchHandled) flagsToAdd.push('abridged_prospectus_missing');

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.5 Ancillary Prospectus: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). DematOnly: ${offerRecord.dematOnly}, Abridged: ${offerRecord.abridgedProspectusAttached}.`,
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
                  ft === 'public_offer_not_demat'
                    ? 'Public offer permitted non-demat physical certificates'
                    : ft === 'advertisement_as_prospectus'
                      ? 'IPO advertisement substituted for prospectus / omitted MOA items'
                      : 'Abridged prospectus missing or mismatched printed number',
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
            <span>All CH3.5 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Event date{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.eventDate)}</span>
          </p>
        </div>
      </div>

      <nav aria-label="CH3.5 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-amber-400 bg-amber-400/15 text-amber-200'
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
            <div className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-4 text-xs text-amber-200">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{scenario.dematCheck.prompt}</h4>
            {scenario.dematCheck.options.map((opt) => {
              const picked = dematChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setDematChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-amber-400 bg-amber-400/10 text-white'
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
            <h4 className="text-lg font-semibold text-white">{scenario.advertisementCheck.prompt}</h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {scenario.advertisementCheck.mandatoryItems.map((item) => {
                const checked = adCheckedItems.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() =>
                      setAdCheckedItems((prev) =>
                        prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                      )
                    }
                    className={`flex items-center justify-between gap-2 rounded-lg border p-3 text-left text-xs ${
                      checked
                        ? 'border-emerald-500/60 bg-emerald-950/20 text-emerald-100'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        checked ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-slate-600'
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {scenario.advertisementCheck.options.map((opt) => {
                const picked = adChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setAdChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-amber-400 bg-amber-400/10 text-white'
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

        {stageIdx === 3 && (
          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4">
                <p className="text-xs text-slate-400">Filed Prospectus Printed No.</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {scenario.abridgedCheck.prospectusPrintedNo}
                </p>
              </div>
              <div
                className={`rounded-lg border p-4 ${
                  numbersMatch
                    ? 'border-emerald-500/40 bg-emerald-950/20'
                    : 'border-red-500/50 bg-red-950/20'
                }`}
              >
                <p className="text-xs text-slate-400">Application Form Batch No.</p>
                <p className={`mt-1 font-mono text-sm font-semibold ${numbersMatch ? 'text-emerald-300' : 'text-red-300'}`}>
                  {scenario.abridgedCheck.applicationAbridgedNo}
                </p>
              </div>
            </div>

            {!numbersMatch && (
              <button
                type="button"
                disabled={Boolean(score)}
                onClick={() => setFlaggedNumberMismatch((v) => !v)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-left text-sm ${
                  flaggedNumberMismatch
                    ? 'border-emerald-500 bg-emerald-950/25 text-emerald-100'
                    : 'border-red-500/60 bg-red-950/20 text-red-100'
                }`}
              >
                <span>Flag printed-number mismatch between filed prospectus and abridged form batch</span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    flaggedNumberMismatch ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-red-400'
                  }`}
                >
                  {flaggedNumberMismatch && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            )}

            <div className="space-y-2.5">
              <p className="text-sm font-medium text-white">{scenario.abridgedCheck.prompt}</p>
              {scenario.abridgedCheck.options.map((opt) => {
                const picked = abridgedChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setAbridgedChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-amber-400 bg-amber-400/10 text-white'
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

        {stageIdx === 4 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.filingSequenceCheck.prompt}</h4>
              {scenario.filingSequenceCheck.options.map((opt) => {
                const picked = sequenceChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setSequenceChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-amber-400 bg-amber-400/10 text-white'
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
                          ? 'border-amber-400 bg-amber-400 text-[#090F1D]'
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
                        {score.passed ? 'CH3.5 Passed — Ancillary Checks Logged' : 'CH3.5 Did Not Pass — Defect Flags Logged'}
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
                      ['Demat Compliance', score.dematCompliance, score.notes.dematCompliance],
                      ['Ad Compliance', score.advertisementCompliance, score.notes.advertisementCompliance],
                      ['Abridged & No.', score.abridgedProspectus, score.notes.abridgedProspectus],
                      ['Objection Handling', score.objectionHandling, score.notes.objectionHandling],
                      ['Filing Sequence', score.filingSequence, score.notes.filingSequence],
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

                <p className="text-xs leading-relaxed text-slate-300 border-t border-[#1A263D] pt-3">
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.5 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-amber-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-amber-300"
          >
            <span>Submit CH3.5 Assessment</span>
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
