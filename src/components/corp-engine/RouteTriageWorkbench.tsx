import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Building2,
  Ban,
  Calculator,
  Check,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  CompanyType,
  CorpRole,
  LedgerMutation,
  ObjectionResponseId,
  TriageNoteRecord,
} from '../../types/corp/companyLedger';
import {
  PA1_SCENARIOS,
  type PA1Scenario,
  type TriageBucketId,
} from '../../data/corp/chapter3';
import { getLawReferenceCh3ById } from '../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from './ShadowAttendee';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from './ScoringEngine';
import { formatDisplayDate } from './DeadlineEngine';

interface RouteTriageWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const PA1_STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Entity Type' },
  { num: 3, label: 'Capital-Need Card' },
  { num: 4, label: 'Legal Route' },
  { num: 5, label: 'Obstacle & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

const BUCKETS: {
  id: TriageBucketId;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  borderClass: string;
  bgClass: string;
}[] = [
  {
    id: 'private_company',
    title: 'Private Company',
    subtitle: 'Permitted under Sec. 23(2) / Rule 14(2)',
    icon: Building2,
    borderClass: 'border-emerald-500/50',
    bgClass: 'bg-emerald-950/20',
  },
  {
    id: 'public_company',
    title: 'Public Company',
    subtitle: 'Permitted under Sec. 23(1) / Post-Sec. 14 conversion',
    icon: Landmark,
    borderClass: 'border-sky-500/50',
    bgClass: 'bg-sky-950/20',
  },
  {
    id: 'invalid_route',
    title: 'Invalid Route',
    subtitle: 'Barred / Deemed public offer breach',
    icon: Ban,
    borderClass: 'border-red-500/50',
    bgClass: 'bg-red-950/20',
  },
];

interface PA1ScoreBreakdown {
  routeLegality: number;
  entityEligibility: number;
  investorCountCap: number;
  legalConsequence: number;
  objectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const RouteTriageWorkbench: React.FC<RouteTriageWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);

  // Stage 2: Entity type check
  const [entityAnswer, setEntityAnswer] = useState<CompanyType | null>(null);
  // Stage 3: Drag/click triage assignments
  const [assignments, setAssignments] = useState<Record<string, TriageBucketId>>({});
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  // Stage 4: Route choice
  const [routeChoiceId, setRouteChoiceId] = useState<string | null>(null);
  // Stage 5: Obstacle, law citations, consequence
  const [obstacleChoiceId, setObstacleChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [consequenceChoiceId, setConsequenceChoiceId] = useState<string | null>(null);
  // Stage 6: Shadow objection
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);

  const [score, setScore] = useState<PA1ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: PA1Scenario | null = useMemo(
    () => PA1_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setEntityAnswer(null);
    setAssignments({});
    setDraggingCardId(null);
    setRouteChoiceId(null);
    setObstacleChoiceId(null);
    setSelectedLawIds([]);
    setConsequenceChoiceId(null);
    setObjectionChoice(null);
    setConsultedCs(false);
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-xl font-semibold text-white">PA1 — Route Triage Scenarios</h3>
          <p className="mt-1 text-sm text-slate-300">
            Classify proposed capital-raising cards across Private Company, Public Company, and Invalid Route. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric. No entries are written to <span className="font-mono text-slate-200">capital.offers[]</span>; PA1 appends a draft triage note only.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PA1_SCENARIOS.map((sc) => {
            const priorNote = (ledger.capital.triage ?? []).find((t) => t.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#E7C878]">{sc.code}</span>
                    <span className="font-mono text-slate-400">{sc.entityType}</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorNote && (
                    <p className={`text-xs font-mono ${priorNote.passed ? 'text-emerald-400' : 'text-amber-300'}`}>
                      Last: {priorNote.scoreTotal}/100 · {priorNote.passed ? 'Passed' : 'Retry'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#D4A448] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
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

  const assignCard = (cardId: string, bucket: TriageBucketId) => {
    if (score) return;
    setAssignments((prev) => ({ ...prev, [cardId]: bucket }));
  };

  const handleEvaluate = () => {
    // Rubric 1: Route legality (20)
    const routePick = scenario.routeOptions.find((o) => o.id === routeChoiceId);
    const routeLegality = routePick?.isCorrect ? 20 : routePick ? 6 : 0;

    // Rubric 2: Entity eligibility (20)
    const entityOk = entityAnswer === scenario.entityType;
    const entityEligibility = entityOk ? 20 : entityAnswer ? 5 : 0;

    // Rubric 3: Investor count & cap triage cards (20)
    const totalCards = scenario.cardsToTriage.length;
    const correctCards = scenario.cardsToTriage.filter(
      (c) => assignments[c.id] === c.expectedBucket
    ).length;
    const investorCountCap = totalCards > 0 ? Math.round((correctCards / totalCards) * 20) : 0;

    // Rubric 4: Legal consequence & law selection (20)
    const obstacleOk = scenario.obstacleOptions.find((o) => o.id === obstacleChoiceId)?.isCorrect;
    const consequenceOk = scenario.consequenceOptions.find((o) => o.id === consequenceChoiceId)?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const wrongLawCount = selectedLawIds.filter((id) => !scenario.requiredLawIds.includes(id)).length;
    const lawScore = Math.max(
      0,
      Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8) - wrongLawCount * 2
    );
    const legalConsequence = Math.min(
      20,
      (obstacleOk ? 6 : 0) + (consequenceOk ? 6 : 0) + lawScore
    );

    // Rubric 5: Objection handling (20)
    const expectedResp = objectingShadow?.objection?.correctResponseId;
    const objOk = objectionChoice === expectedResp;
    const objectionHandling = objOk ? 20 : objectionChoice === 'ask_cs' ? 10 : objectionChoice ? 4 : 0;

    const total =
      routeLegality + entityEligibility + investorCountCap + legalConsequence + objectionHandling;
    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      routeLegality >= PASS_RUBRIC_MIN &&
      entityEligibility >= PASS_RUBRIC_MIN &&
      investorCountCap >= PASS_RUBRIC_MIN &&
      legalConsequence >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: PA1ScoreBreakdown = {
      routeLegality,
      entityEligibility,
      investorCountCap,
      legalConsequence,
      objectionHandling,
      total,
      passed,
      notes: {
        routeLegality: routePick?.isCorrect
          ? 'Correct legal route selected.'
          : 'Proposed route violates entity or private placement rules.',
        entityEligibility: entityOk
          ? `Identified entity type correctly (${scenario.entityType}).`
          : `Expected ${scenario.entityType} company classification.`,
        investorCountCap: `${correctCards}/${totalCards} triage cards assigned accurately.`,
        legalConsequence: `${reqHit}/${scenario.requiredLawIds.length} core provisions cited${wrongLawCount > 0 ? ` (−${wrongLawCount * 2} decoy penalty)` : ''}.`,
        objectionHandling: objOk
          ? 'Ruled accurately on the shadow objection.'
          : 'Shadow objection was not ruled per statutory limit.',
      },
    };

    setScore(breakdown);

    if (!committed) {
      const noteRecord: TriageNoteRecord = {
        id: `triage-${scenario.id}-${Date.now()}`,
        scenarioId: scenario.id,
        date: scenario.eventDate,
        entityType: scenario.entityType,
        routeDecision: passed ? (scenario.entityType === 'Pvt' ? 'private_company' : 'public_company') : 'invalid_route',
        effectiveInvestorCount: scenario.investorMixCards?.[1]?.effectiveCount,
        passed,
        scoreTotal: total,
        summary: passed
          ? `${scenario.code} passed (${total}/100). Route triage logged as draft note only (no capital.offers[] entry).`
          : `${scenario.code} failed (${total}/100). Defect flagged for review.`,
      };

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `PA1 Route Triage: ${scenario.code}`,
          detail: noteRecord.summary,
          patch: (curr) => {
            const nextTriage = [
              ...(curr.capital.triage ?? []).filter((t) => t.scenarioId !== scenario.id),
              noteRecord,
            ];
            const nextFlags = [...curr.complianceFlags];
            if (!passed && scenario.defectFlagOnFail) {
              nextFlags.push({
                id: `flag-${scenario.id}-${Date.now()}`,
                type: scenario.defectFlagOnFail,
                severity: 'high',
                source: role,
                title: scenario.defectFlagTitle ?? 'PA1 route triage compliance defect',
                detail: scenario.defectFlagDetail ?? scenario.rationale,
                overdueDays: 0,
                linkedAssignment: scenario.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              });
            }
            return {
              capital: {
                ...curr.capital,
                triage: nextTriage,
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
            <span>All PA1 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} · Event date{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.eventDate)}</span> · 6-Stage Triage
          </p>
        </div>
      </div>

      {/* Stepper */}
      <nav aria-label="PA1 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {PA1_STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.num}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
                active
                  ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                  : 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="font-mono tabular-nums">{st.num}.</span>
              <span>{st.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Stage Surface */}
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
            <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 text-xs text-[#7DD3FC]">
              {scenario.briefing.capitalNeedSummary}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white">Identify Entity Type</h4>
              <p className="mt-1 text-sm text-slate-300">
                Confirm the statutory company status for <strong className="text-white">{scenario.companyName}</strong> before selecting permissible capital-raising routes.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {(['Pvt', 'Public'] as CompanyType[]).map((t) => {
                const picked = entityAnswer === t;
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setEntityAnswer(t)}
                    className={`rounded-xl border p-5 text-left transition-colors ${
                      picked
                        ? 'border-[#D4A448] bg-[#D4A448]/10'
                        : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                    }`}
                  >
                    <p className="text-base font-semibold text-white">
                      {t === 'Pvt' ? 'Private Company (Sec. 2(68))' : 'Public Company (Sec. 2(71))'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {t === 'Pvt'
                        ? 'Articles restrict share transfer, limit members to 200, and prohibit public invitations.'
                        : 'No Sec. 2(68) public-invitation ban; listed issuers attract SEBI ICDR overlay.'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-5">
            <div>
              <h4 className="text-lg font-semibold text-white">Triage Capital-Need &amp; Investor Cards</h4>
              <p className="mt-1 text-sm text-slate-300">
                Drag each card into its lawful bucket below (or use the quick-assign buttons for keyboard/touch accessibility).
              </p>
            </div>

            {scenario.investorMixCards && (
              <div className="rounded-lg border border-[#38BDF8]/30 bg-[#090F1D] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7DD3FC]">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>Rule 14(2) Investor-Count Breakdown (excl. QIBs &amp; ESOPs per kind/FY)</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#22314B] text-slate-400">
                        <th className="py-1.5 pr-3">Proposal</th>
                        <th className="py-1.5 pr-3 text-right">Gross</th>
                        <th className="py-1.5 pr-3 text-right">QIB</th>
                        <th className="py-1.5 pr-3 text-right">ESOP</th>
                        <th className="py-1.5 pr-3 text-right">Effective</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A263D] font-mono tabular-nums">
                      {scenario.investorMixCards.map((m) => (
                        <tr key={m.id}>
                          <td className="py-2 pr-3 font-sans text-slate-200">{m.label}</td>
                          <td className="py-2 pr-3 text-right text-slate-300">{m.totalProposed}</td>
                          <td className="py-2 pr-3 text-right text-sky-300">{m.qibCount}</td>
                          <td className="py-2 pr-3 text-right text-emerald-300">{m.esopCount}</td>
                          <td className="py-2 pr-3 text-right text-white">{m.effectiveCount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Unassigned tray */}
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-slate-400">
                Proposed Cards ({scenario.cardsToTriage.filter((c) => !assignments[c.id]).length} unassigned)
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {scenario.cardsToTriage.map((card) => {
                  const placed = assignments[card.id];
                  const isCorrect = score ? placed === card.expectedBucket : null;
                  return (
                    <div
                      key={card.id}
                      draggable={!score}
                      onDragStart={() => setDraggingCardId(card.id)}
                      onDragEnd={() => setDraggingCardId(null)}
                      className={`rounded-lg border p-4 space-y-3 ${
                        placed
                          ? 'border-[#D4A448]/60 bg-[#0B1322]'
                          : 'border-[#22314B] bg-[#090F1D]'
                      } ${!score ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{card.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{card.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {BUCKETS.map((b) => {
                          const active = placed === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              disabled={Boolean(score)}
                              onClick={() => assignCard(card.id, b.id)}
                              className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                active
                                  ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]'
                                  : 'border-[#22314B] text-slate-300 hover:border-slate-500'
                              }`}
                            >
                              {b.title}
                            </button>
                          );
                        })}
                      </div>
                      {score && (
                        <p className={`text-xs ${isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
                          {isCorrect ? 'Correct: ' : 'Expected ' + BUCKETS.find((b) => b.id === card.expectedBucket)?.title + ': '}
                          {card.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drop zones */}
            <div className="grid gap-3 md:grid-cols-3 pt-2">
              {BUCKETS.map((bucket) => {
                const Icon = bucket.icon;
                const cardsHere = scenario.cardsToTriage.filter((c) => assignments[c.id] === bucket.id);
                return (
                  <div
                    key={bucket.id}
                    onDragOver={(e) => {
                      if (!score) e.preventDefault();
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggingCardId) assignCard(draggingCardId, bucket.id);
                    }}
                    className={`min-h-[120px] rounded-xl border border-dashed p-3.5 space-y-2 ${bucket.borderClass} ${bucket.bgClass}`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-white">{bucket.title}</p>
                        <p className="text-[11px] text-slate-400">{bucket.subtitle}</p>
                      </div>
                    </div>
                    {cardsHere.length === 0 ? (
                      <p className="pt-2 text-[11px] text-slate-500">Drop card here</p>
                    ) : (
                      <ul className="space-y-1.5 pt-1">
                        {cardsHere.map((ch) => (
                          <li key={ch.id} className="rounded bg-[#090F1D]/80 px-2.5 py-1.5 text-[11px] text-slate-200">
                            {ch.title}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Select Lawful Route</h4>
            <div className="space-y-2.5">
              {scenario.routeOptions.map((opt) => {
                const picked = routeChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setRouteChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-4 text-left text-sm transition-colors ${
                      picked
                        ? 'border-[#D4A448] bg-[#D4A448]/10 text-white'
                        : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    <p>{opt.label}</p>
                    {score && picked && (
                      <p className={`mt-1.5 text-xs ${opt.isCorrect ? 'text-emerald-300' : 'text-red-300'}`}>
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
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white">Immediate Legal Obstacle</h4>
              <div className="space-y-2">
                {scenario.obstacleOptions.map((opt) => {
                  const picked = obstacleChoiceId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(score)}
                      onClick={() => setObstacleChoiceId(opt.id)}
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

            <div className="space-y-3 border-t border-[#22314B] pt-4">
              <p className="text-sm font-semibold text-white">
                Cite Governing Provisions (watch for close-neighbour decoys)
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

            <div className="space-y-3 border-t border-[#22314B] pt-4">
              <p className="text-sm font-semibold text-white">Predict Statutory Consequence of Breach</p>
              <div className="space-y-2">
                {scenario.consequenceOptions.map((opt) => {
                  const picked = consequenceChoiceId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(score)}
                      onClick={() => setConsequenceChoiceId(opt.id)}
                      className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                        picked
                          ? 'border-[#D4A448] bg-[#D4A448]/10 text-white'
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
          </div>
        )}

        {stageIdx === 5 && (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-white">Boardroom Shadow Objection</h4>
              <p className="mt-1 text-sm text-slate-300">
                Inspect the objecting stakeholder below and rule on their point of order before submitting for scoring.
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-center gap-6 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-6">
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
                  Objection Raised by {objectingShadow.name} ({objectingShadow.role})
                </p>
                <p className="text-sm text-white">“{objectingShadow.objection.text}”</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['sustain', 'Sustain Objection'],
                      ['overrule', 'Overrule Objection'],
                      ['adjourn', 'Adjourn for Legal Opinion'],
                      ['ask_cs', 'Ask Company Secretary'],
                    ] as [ObjectionResponseId, string][]
                  ).map(([respId, label]) => (
                    <button
                      key={respId}
                      type="button"
                      disabled={Boolean(score) && respId !== 'ask_cs'}
                      onClick={() => {
                        if (respId === 'ask_cs') {
                          setConsultedCs(true);
                        } else {
                          setObjectionChoice(respId);
                        }
                      }}
                      className={`min-h-[38px] rounded-lg border px-3.5 text-xs font-semibold ${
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
                    <strong>Company Secretary Note ({objectingShadow.objection.citation}): </strong>
                    {objectingShadow.objection.csAdvice}
                  </p>
                )}
              </div>
            )}

            {/* Final Score Card */}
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
                        {score.passed ? 'PA1 Passed — Triage Note Saved' : 'PA1 Did Not Pass — Defect Flagged'}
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
                      ['Entity Eligibility', score.entityEligibility, score.notes.entityEligibility],
                      ['Investor Count & Cap', score.investorCountCap, score.notes.investorCountCap],
                      ['Consequence & Law', score.legalConsequence, score.notes.legalConsequence],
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

                <p className="text-xs leading-relaxed text-slate-300 border-t border-[#1A263D] pt-3">
                  <strong>Statutory Rationale: </strong>
                  {scenario.rationale}
                </p>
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All PA1 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
          >
            <span>Next: {PA1_STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E2B864]"
          >
            <span>Submit PA1 Assessment</span>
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
