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
  CH3_7_RHP_SCENARIOS,
  type RedHerringScenario,
} from '../../../data/corp/ch3/ch3_7_rhp';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { diffDaysIso, formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface RedHerringWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: '3-Day Filing (32(2))' },
  { num: 3, label: 'Variations (32(5))' },
  { num: 4, label: 'Final Prospectus' },
  { num: 5, label: 'Docs & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH37ScoreBreakdown {
  filingTiming: number;
  variationHighlighting: number;
  fullProspectusReq: number;
  objectionHandling: number;
  documentation: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const RedHerringWorkbench: React.FC<RedHerringWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [filingChoiceId, setFilingChoiceId] = useState<string | null>(null);
  const [latestFilingDateInput, setLatestFilingDateInput] = useState('');
  const [highlightedVarIds, setHighlightedVarIds] = useState<string[]>([]);
  const [fullProspectusChoiceId, setFullProspectusChoiceId] = useState<string | null>(null);
  const [docChoiceId, setDocChoiceId] = useState<string | null>(null);
  const [docDraftText, setDocDraftText] = useState('');
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH37ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: RedHerringScenario | null = useMemo(
    () => CH3_7_RHP_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setFilingChoiceId(null);
    setLatestFilingDateInput('');
    setHighlightedVarIds([]);
    setFullProspectusChoiceId(null);
    setDocChoiceId(null);
    setDocDraftText('');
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
          <p className="font-mono text-xs uppercase tracking-wider text-rose-300">
            Mode: Public Company Only · Sec. 32 Red Herring Prospectus
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.7 — Red Herring Prospectus (RHP)
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Enforce the 3-day pre-opening ROC filing deadline (Sec. 32(2) — VERIFIED), highlight variations between the RHP and final prospectus (Sec. 32(5) — VERIFY sub-rule), and reject attempts to treat an RHP as a final prospectus. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_7_RHP_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-rose-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">Public Only</span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · Filed {priorOffer.rhpFiledDate ?? '—'} · Variations {priorOffer.variationsHighlighted ? 'Yes' : 'No'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-rose-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-rose-300"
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

  const daysBeforeOpen = diffDaysIso(scenario.proposedRhpFilingDate, scenario.offerOpenDate);
  const objectingShadow = scenario.shadows.find((s) => s.stance === 'object' && s.objection);

  const toggleVariation = (id: string) => {
    if (score) return;
    setHighlightedVarIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Filing timing (3 days before) (20)
    const filingOk = scenario.filingTimingCheck.options.find(
      (o) => o.id === filingChoiceId
    )?.isCorrect;
    const dateDelta = latestFilingDateInput
      ? Math.abs(diffDaysIso(scenario.expectedLatestRhpFilingDate, latestFilingDateInput))
      : 999;
    const datePts = dateDelta === 0 ? 8 : dateDelta === 1 ? 4 : 0;
    const filingTiming = (filingOk ? 12 : filingChoiceId ? 3 : 0) + datePts;

    // 2. Variation highlighting (20)
    const trueVarIds = scenario.variationItems.filter((v) => v.hasVariation).map((v) => v.id);
    const hits = trueVarIds.filter((id) => highlightedVarIds.includes(id)).length;
    const falsePos = highlightedVarIds.filter((id) => !trueVarIds.includes(id)).length;
    const rawVarScore =
      trueVarIds.length > 0
        ? Math.round((hits / trueVarIds.length) * 20) - falsePos * 5
        : 20;
    const variationHighlighting = Math.max(0, Math.min(20, rawVarScore));

    // 3. Full prospectus requirement (20)
    const fullOk = scenario.fullProspectusCheck.options.find(
      (o) => o.id === fullProspectusChoiceId
    )?.isCorrect;
    const fullProspectusReq = fullOk ? 20 : fullProspectusChoiceId ? 5 : 0;

    // 4. Objection handling (20)
    const objOk = objectionChoice === objectingShadow?.objection?.correctResponseId;
    const objectionHandling = objOk
      ? 20
      : objectionChoice === 'ask_cs'
        ? 10
        : objectionChoice
          ? 4
          : 0;

    // 5. Documentation & law references (20)
    const docOk = scenario.documentationCheck.options.find(
      (o) => o.id === docChoiceId
    )?.isCorrect;
    const lowerDraft = docDraftText.toLowerCase();
    const matchedWeight = scenario.docDraftCriteria.reduce((acc, cr) => {
      const hit = cr.keywords.some((kw) => lowerDraft.includes(kw.toLowerCase()));
      return acc + (hit ? cr.weight : 0);
    }, 0);
    const maxWeight = scenario.docDraftCriteria.reduce((acc, cr) => acc + cr.weight, 0);
    const draftPts = maxWeight > 0 ? Math.round((matchedWeight / maxWeight) * 6) : 0;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 6);
    const documentation = (docOk ? 8 : 0) + draftPts + lawPts;

    const total =
      filingTiming +
      variationHighlighting +
      fullProspectusReq +
      objectionHandling +
      documentation;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      filingTiming >= PASS_RUBRIC_MIN &&
      variationHighlighting >= PASS_RUBRIC_MIN &&
      fullProspectusReq >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN &&
      documentation >= PASS_RUBRIC_MIN;

    const breakdown: CH37ScoreBreakdown = {
      filingTiming,
      variationHighlighting,
      fullProspectusReq,
      objectionHandling,
      documentation,
      total,
      passed,
      notes: {
        filingTiming: `${filingOk ? 'Timing rule met' : 'Timing rule missed'} · Latest ${scenario.expectedLatestRhpFilingDate}.`,
        variationHighlighting: `${hits}/${trueVarIds.length} variations flagged${falsePos > 0 ? ` (${falsePos} false)` : ''}.`,
        fullProspectusReq: fullOk
          ? 'Final prospectus mandate upheld.'
          : 'Failed to require final prospectus.',
        objectionHandling: objOk
          ? 'Objection overruled correctly.'
          : 'Shadow objection mishandled.',
        documentation: `${docOk ? 'ROC+SEBI filing confirmed' : 'Recipients missed'} · Draft ${draftPts}/6 · Laws ${reqHit}/${scenario.requiredLawIds.length}.`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const filedThreeDaysBefore = !scenario.isLateFilingTrap && daysBeforeOpen >= 3;
      const allVarsHighlighted = hits === trueVarIds.length && falsePos === 0;
      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'rhp',
        securityKind: 'equity',
        entityType: 'Public',
        targetAmount: scenario.targetAmount,
        investorCount: 0,
        srPassed: passed,
        separateAccount: true,
        freshOfferAllowed: passed && filedThreeDaysBefore,
        prospectusType: 'red_herring',
        rhpFiledDate: scenario.proposedRhpFilingDate,
        rhpFiledThreeDaysBefore: filedThreeDaysBefore,
        finalProspectusRequired: true,
        variationsHighlighted: allVarsHighlighted,
        status: passed ? 'approved' : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (scenario.isLateFilingTrap && !filingOk) {
        flagsToAdd.push('rhp_filed_late');
      }
      if (!allVarsHighlighted) {
        flagsToAdd.push('rhp_variations_not_highlighted');
      }

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.7 Red Herring Prospectus: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). RHP filed ${scenario.proposedRhpFilingDate} (${daysBeforeOpen}d before open), variations highlighted: ${allVarsHighlighted}.`,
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
                  ft === 'rhp_filed_late'
                    ? 'RHP filed less than 3 days before offer opening (Sec. 32(2))'
                    : 'Variations between RHP and final prospectus not highlighted',
                detail: scenario.rationale,
                overdueDays: ft === 'rhp_filed_late' ? Math.max(0, 3 - daysBeforeOpen) : 0,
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
            <span>All CH3.7 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Offer opens{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.offerOpenDate)}</span>
            {' · '}Proposed RHP filing:{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.proposedRhpFilingDate)}</span>
            {' '}({daysBeforeOpen}d before open)
          </p>
        </div>
      </div>

      <nav aria-label="CH3.7 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-rose-400 bg-rose-400/15 text-rose-200'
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
                <p className="text-slate-400">Proposed RHP Filing Date</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {formatDisplayDate(scenario.proposedRhpFilingDate)} ({daysBeforeOpen} day(s) before open)
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3.5 text-xs">
                <p className="text-slate-400">Offer Opening Date</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {formatDisplayDate(scenario.offerOpenDate)} ({scenario.offerOpenDate})
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/20 p-4 text-xs text-rose-100">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-lg font-semibold text-white">{scenario.filingTimingCheck.prompt}</h4>
              {scenario.filingTimingCheck.options.map((opt) => {
                const picked = filingChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setFilingChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-4 text-left text-sm ${
                      picked
                        ? 'border-rose-400 bg-rose-400/10 text-white'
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
                <CalendarClock className="h-4 w-4 text-rose-300" aria-hidden="true" />
                <span>Compute the latest lawful RHP filing date (≥ 3 days prior to {scenario.offerOpenDate}):</span>
              </div>
              <input
                type="date"
                disabled={Boolean(score)}
                value={latestFilingDateInput}
                onChange={(e) => setLatestFilingDateInput(e.target.value)}
                className="rounded-lg border border-[#22314B] bg-[#0F1829] px-3 py-2 font-mono text-sm text-white focus:border-rose-400 focus:outline-none"
              />
              {score && (
                <p className="text-xs text-slate-300">
                  Expected latest ROC filing date: <strong className="font-mono text-rose-200">{scenario.expectedLatestRhpFilingDate}</strong>
                </p>
              )}
            </div>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white">
                Compare RHP vs. Final Prospectus — Flag Every Variation
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Click every row where the final prospectus differs from the RHP (do not flag unchanged fields).
              </p>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#22314B]">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead className="bg-[#090F1D] text-slate-400">
                  <tr>
                    <th className="p-3">Field</th>
                    <th className="p-3">RHP Text</th>
                    <th className="p-3">Final Prospectus Text</th>
                    <th className="p-3 text-right">Highlight Variation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {scenario.variationItems.map((item) => {
                    const active = highlightedVarIds.includes(item.id);
                    return (
                      <tr key={item.id} className={active ? 'bg-rose-950/20' : 'bg-[#0F1829]'}>
                        <td className="p-3 font-semibold text-white">{item.field}</td>
                        <td className="p-3 text-slate-300">{item.rhpValue}</td>
                        <td className="p-3 text-slate-200">{item.finalValue}</td>
                        <td className="p-3 text-right">
                          <button
                            type="button"
                            disabled={Boolean(score)}
                            onClick={() => toggleVariation(item.id)}
                            className={`inline-flex min-h-[30px] items-center gap-1 rounded border px-2.5 text-[11px] font-semibold ${
                              active
                                ? 'border-rose-400 bg-rose-400 text-[#090F1D]'
                                : 'border-[#22314B] bg-[#090F1D] text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                            <span>{active ? 'Flagged' : 'Flag'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {score && (
              <p className="text-xs text-slate-300">
                Actual variations: {scenario.variationItems.filter((v) => v.hasVariation).map((v) => v.field).join(', ')}.
              </p>
            )}
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{scenario.fullProspectusCheck.prompt}</h4>
            {scenario.fullProspectusCheck.options.map((opt) => {
              const picked = fullProspectusChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setFullProspectusChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-rose-400 bg-rose-400/10 text-white'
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
              <h4 className="text-base font-semibold text-white">{scenario.documentationCheck.prompt}</h4>
              {scenario.documentationCheck.options.map((opt) => {
                const picked = docChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setDocChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-rose-400 bg-rose-400/10 text-white'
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

            <div className="space-y-2 border-t border-[#22314B] pt-4">
              <label htmlFor="rhp-doc-draft" className="block text-sm font-semibold text-white">
                Blind Draft: Final Prospectus Variation &amp; Filing Note
              </label>
              <textarea
                id="rhp-doc-draft"
                rows={4}
                disabled={Boolean(score)}
                value={docDraftText}
                onChange={(e) => setDocDraftText(e.target.value)}
                placeholder="Document RHP filing lead time, omitted price/quantum, variation highlights, and post-closing ROC/SEBI filing..."
                className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
              />
              {score && (
                <div className="space-y-1.5 rounded-lg border border-[#22314B] bg-[#090F1D] p-3.5 text-xs">
                  {scenario.docDraftCriteria.map((cr) => {
                    const hit = cr.keywords.some((kw) => docDraftText.toLowerCase().includes(kw.toLowerCase()));
                    return (
                      <p key={cr.id} className={hit ? 'text-emerald-300' : 'text-amber-300'}>
                        {hit ? '✓' : '○'} {cr.label} — {cr.hint}
                      </p>
                    );
                  })}
                  <p className="border-t border-[#1A263D] pt-2 text-slate-300">
                    <strong>Model Note: </strong>{scenario.modelDocSummary}
                  </p>
                </div>
              )}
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
                          ? 'border-rose-400 bg-rose-400/10'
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
                          active ? 'border-rose-400 bg-rose-400 text-[#090F1D]' : 'border-slate-600'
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
                          ? 'border-rose-400 bg-rose-400 text-[#090F1D]'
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
                          ? 'CH3.7 Passed — RHP Compliance Logged'
                          : 'CH3.7 Did Not Pass — Defect Flags Logged'}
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
                      ['Filing Timing (3d)', score.filingTiming, score.notes.filingTiming],
                      ['Variations', score.variationHighlighting, score.notes.variationHighlighting],
                      ['Full Prospectus', score.fullProspectusReq, score.notes.fullProspectusReq],
                      ['Objection Handling', score.objectionHandling, score.notes.objectionHandling],
                      ['Documentation', score.documentation, score.notes.documentation],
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.7 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-rose-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-rose-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-rose-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-rose-300"
          >
            <span>Submit CH3.7 Assessment</span>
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
