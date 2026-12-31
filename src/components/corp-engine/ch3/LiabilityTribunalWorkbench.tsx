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
  CorpRole,
  LedgerMutation,
  LiabilityCaseRecord,
  ObjectionResponseId,
} from '../../../types/corp/companyLedger';
import {
  CH3_9_LIABILITY_SCENARIOS,
  type LiabilityScenario,
} from '../../../data/corp/ch3/ch3_9_liability';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface LiabilityTribunalWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Liable Persons' },
  { num: 3, label: 'Defences' },
  { num: 4, label: 'Classification' },
  { num: 5, label: 'Compensation & Law' },
  { num: 6, label: 'Tribunal Hearing' },
] as const;

interface CH39ScoreBreakdown {
  liablePersons: number;
  defencesApplicable: number;
  classification: number;
  compensationMechanics: number;
  objectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const LiabilityTribunalWorkbench: React.FC<LiabilityTribunalWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [selectedLiableIds, setSelectedLiableIds] = useState<string[]>([]);
  const [selectedDefenceIds, setSelectedDefenceIds] = useState<string[]>([]);
  const [classificationChoiceId, setClassificationChoiceId] = useState<string | null>(null);
  const [compensationChoiceId, setCompensationChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH39ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: LiabilityScenario | null = useMemo(
    () => CH3_9_LIABILITY_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setSelectedLiableIds([]);
    setSelectedDefenceIds([]);
    setClassificationChoiceId(null);
    setCompensationChoiceId(null);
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
          <p className="font-mono text-xs uppercase tracking-wider text-orange-300">
            Mode: Public Company Only · Sec. 34, 35 &amp; 36
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.9 — Liability for Misstatement Tribunal
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Distinguish criminal misstatement (Sec. 34 — VERIFIED), civil compensation (Sec. 35 — VERIFY quantification), and fraudulent inducement (Sec. 36 — VERIFY exact current penalty wording) across 7 tribunal participants. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_9_LIABILITY_SCENARIOS.map((sc) => {
            const priorCase = (ledger.liabilityCases ?? []).find((c) => c.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-orange-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">Public Only</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorCase && (
                    <p className="font-mono text-xs text-emerald-400">
                      Logged · {priorCase.liablePersons.length} liable party(ies)
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-orange-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-orange-300"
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

  const objectingShadow = scenario.shadows.find((s) => s.id === scenario.objectionShadowId && s.objection);

  const toggleItem = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    if (score) return;
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleEvaluate = () => {
    // 1. Identifying liable persons (20)
    const trueLiableIds = scenario.liablePersonsPool
      .filter((p) => p.isLiable)
      .map((p) => p.id);
    const liableHits = trueLiableIds.filter((id) => selectedLiableIds.includes(id)).length;
    const liableFalse = selectedLiableIds.filter((id) => !trueLiableIds.includes(id)).length;
    const liablePersons = Math.max(
      0,
      Math.min(20, Math.round((liableHits / Math.max(1, trueLiableIds.length)) * 20) - liableFalse * 6)
    );

    // 2. Defences applicable (20)
    const trueDefIds = scenario.defenceOptions
      .filter((d) => d.isApplicable)
      .map((d) => d.id);
    const defHits = trueDefIds.filter((id) => selectedDefenceIds.includes(id)).length;
    const defFalse = selectedDefenceIds.filter((id) => !trueDefIds.includes(id)).length;
    const defencesApplicable = Math.max(
      0,
      Math.min(20, Math.round((defHits / Math.max(1, trueDefIds.length)) * 20) - defFalse * 6)
    );

    // 3. Criminal vs civil vs fraudulent classification + law refs (20)
    const classOk = scenario.classificationCheck.options.find(
      (o) => o.id === classificationChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 6);
    const classification = (classOk ? 14 : classificationChoiceId ? 3 : 0) + lawPts;

    // 4. Compensation mechanics (20)
    const compOk = scenario.compensationCheck.options.find(
      (o) => o.id === compensationChoiceId
    )?.isCorrect;
    const compensationMechanics = compOk ? 20 : compensationChoiceId ? 5 : 0;

    // 5. Objection handling (20)
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const objectionHandling = objOk
      ? 20
      : objectionChoice === 'ask_cs'
        ? 10
        : objectionChoice
          ? 4
          : 0;

    const total =
      liablePersons +
      defencesApplicable +
      classification +
      compensationMechanics +
      objectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      liablePersons >= PASS_RUBRIC_MIN &&
      defencesApplicable >= PASS_RUBRIC_MIN &&
      classification >= PASS_RUBRIC_MIN &&
      compensationMechanics >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH39ScoreBreakdown = {
      liablePersons,
      defencesApplicable,
      classification,
      compensationMechanics,
      objectionHandling,
      total,
      passed,
      notes: {
        liablePersons: `${liableHits}/${trueLiableIds.length} liable parties${liableFalse > 0 ? ` (${liableFalse} false)` : ''}.`,
        defencesApplicable: `${defHits}/${trueDefIds.length} valid defences${defFalse > 0 ? ` (${defFalse} invalid)` : ''}.`,
        classification: `${classOk ? 'Section classified accurately' : 'Misclassified'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
        compensationMechanics: compOk
          ? 'Civil/criminal remedies distinguished.'
          : 'Compensation rule missed.',
        objectionHandling: objOk
          ? 'Tribunal objection ruled properly.'
          : 'Objection mishandled.',
      },
    };
    setScore(breakdown);

    if (!committed) {
      const chosenLiableLabels = scenario.liablePersonsPool
        .filter((p) => selectedLiableIds.includes(p.id))
        .map((p) => p.label);
      const chosenDefLabels = scenario.defenceOptions
        .filter((d) => selectedDefenceIds.includes(d.id))
        .map((d) => d.label);

      const caseRecord: LiabilityCaseRecord = {
        id: `liab-${scenario.id}`,
        scenarioId: scenario.id,
        type: scenario.caseType,
        liablePersons: chosenLiableLabels,
        defenceApplied: chosenDefLabels.join('; ') || 'None applied',
        penalty: scenario.penaltySummary,
        recordedAt: new Date().toISOString(),
        notes: scenario.rationale,
      };

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.9 Liability Tribunal: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). Logged ${scenario.caseType} with ${chosenLiableLabels.length} liable parties.`,
          patch: (curr) => {
            const nextCases = [
              ...(curr.liabilityCases ?? []).filter((c) => c.scenarioId !== scenario.id),
              caseRecord,
            ];
            const nextFlags = [
              ...curr.complianceFlags,
              {
                id: `flag-${scenario.id}-prospectus_misstatement-${Date.now()}`,
                type: 'prospectus_misstatement' as const,
                severity: 'critical' as const,
                source: role,
                title: `Prospectus misstatement / ${scenario.code} (${scenario.caseType})`,
                detail: scenario.rationale,
                overdueDays: 0,
                linkedAssignment: scenario.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              },
            ];
            return {
              liabilityCases: nextCases,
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
            <span>All CH3.9 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Hearing date{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.eventDate)}</span>
          </p>
        </div>
      </div>

      <nav aria-label="CH3.9 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-orange-400 bg-orange-400/15 text-orange-200'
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
            <div className="rounded-lg border border-orange-500/40 bg-orange-950/20 p-4 text-xs text-orange-100">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white">Identify Statutorily Liable Persons</h4>
              <p className="mt-1 text-xs text-slate-400">
                Select every person/entity exposed to liability under this proceeding (avoid unrelated parties).
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {scenario.liablePersonsPool.map((p) => {
                const active = selectedLiableIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => toggleItem(setSelectedLiableIds, p.id)}
                    className={`flex items-center justify-between gap-2 rounded-lg border p-3.5 text-left text-sm ${
                      active
                        ? 'border-orange-400 bg-orange-400/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <span>{p.label}</span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active ? 'border-orange-400 bg-orange-400 text-[#090F1D]' : 'border-slate-600'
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

        {stageIdx === 2 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white">Select Valid Statutory Defences</h4>
              <p className="mt-1 text-xs text-slate-400">
                Select ONLY defences recognised under the Companies Act, 2013.
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {scenario.defenceOptions.map((d) => {
                const active = selectedDefenceIds.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => toggleItem(setSelectedDefenceIds, d.id)}
                    className={`flex items-center justify-between gap-2 rounded-lg border p-3.5 text-left text-sm ${
                      active
                        ? 'border-emerald-400 bg-emerald-950/20 text-emerald-100'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <span>{d.label}</span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-slate-600'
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

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{scenario.classificationCheck.prompt}</h4>
            {scenario.classificationCheck.options.map((opt) => {
              const picked = classificationChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setClassificationChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-orange-400 bg-orange-400/10 text-white'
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
            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.compensationCheck.prompt}</h4>
              {scenario.compensationCheck.options.map((opt) => {
                const picked = compensationChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setCompensationChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-orange-400 bg-orange-400/10 text-white'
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
                      onClick={() => toggleItem(setSelectedLawIds, id)}
                      className={`flex items-start justify-between gap-2 rounded-lg border p-3 text-left ${
                        active
                          ? 'border-orange-400 bg-orange-400/10'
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
                          active ? 'border-orange-400 bg-orange-400 text-[#090F1D]' : 'border-slate-600'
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
            <div className="flex flex-wrap items-end justify-center gap-5 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-6">
              {scenario.shadows.map((sh) => (
                <ShadowAttendee
                  key={sh.id}
                  attendee={sh}
                  isTabled
                  isResolved={Boolean(objectionChoice)}
                  size={sh.id === scenario.objectionShadowId ? 'head' : 'side'}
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
                          ? 'border-orange-400 bg-orange-400 text-[#090F1D]'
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
                          ? 'CH3.9 Passed — Liability Case Logged'
                          : 'CH3.9 Did Not Pass — Misstatement Flag Logged'}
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
                      ['Liable Persons', score.liablePersons, score.notes.liablePersons],
                      ['Defences', score.defencesApplicable, score.notes.defencesApplicable],
                      ['Classification', score.classification, score.notes.classification],
                      ['Compensation', score.compensationMechanics, score.notes.compensationMechanics],
                      ['Objection Handling', score.objectionHandling, score.notes.objectionHandling],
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.9 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-orange-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-orange-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-orange-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-orange-300"
          >
            <span>Submit CH3.9 Assessment</span>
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
