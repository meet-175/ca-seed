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
  DocumentSubmission,
  LedgerMutation,
  ObjectionResponseId,
  OfferRecord,
} from '../../../types/corp/companyLedger';
import {
  CH3_4_DEEMED_PROSPECTUS_SCENARIOS,
  type DeemedProspectusScenario,
} from '../../../data/corp/ch3/ch3_4_deemedProspectus';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { DocumentWorkspace } from '../DocumentWorkspace';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface DeemedProspectusWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Classify Document' },
  { num: 3, label: 'Company vs Member' },
  { num: 4, label: 'Sec. 26 Statement' },
  { num: 5, label: 'Filing & Law' },
  { num: 6, label: 'Shadow Objections' },
] as const;

interface CH34ScoreBreakdown {
  classification: number;
  sec26Completeness: number;
  filingBeforeCirculation: number;
  offerorDistinction: number;
  shadowObjectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const DeemedProspectusWorkbench: React.FC<DeemedProspectusWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [classificationChoiceId, setClassificationChoiceId] = useState<string | null>(null);
  const [offerorChoiceId, setOfferorChoiceId] = useState<string | null>(null);
  const [doc, setDoc] = useState<DocumentSubmission>({ draftText: '' });
  const [filingChoiceId, setFilingChoiceId] = useState<string | null>(null);
  const [rocFiledDate, setRocFiledDate] = useState('');
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionResponses, setObjectionResponses] = useState<Record<string, ObjectionResponseId>>({});
  const [consultedCsIds, setConsultedCsIds] = useState<string[]>([]);
  const [score, setScore] = useState<CH34ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: DeemedProspectusScenario | null = useMemo(
    () => CH3_4_DEEMED_PROSPECTUS_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setClassificationChoiceId(null);
    setOfferorChoiceId(null);
    setDoc({ draftText: '' });
    setFilingChoiceId(null);
    setRocFiledDate('');
    setSelectedLawIds([]);
    setObjectionResponses({});
    setConsultedCsIds([]);
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    return (
      <div className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-purple-300">
            Mode: Public Company Only · Deemed Prospectus &amp; OFS
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.4 — Sections 25 &amp; 28: Deemed Prospectus &amp; Offer for Sale by Members
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Identify deemed prospectuses issued via companies/issuing houses (Sec. 25) and existing members/promoters (Sec. 28), verify Sec. 26 statements of details, and confirm filing prior to circulation. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_4_DEEMED_PROSPECTUS_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-purple-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">
                      Offeror: {sc.offerorType}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · {priorOffer.type} · {priorOffer.status}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-purple-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-purple-300"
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

  const objectingShadows = scenario.shadows.filter((s) => s.stance === 'object' && s.objection);

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Classification (20)
    const classOk = scenario.classificationCheck.options.find(
      (o) => o.id === classificationChoiceId
    )?.isCorrect;
    const classification = classOk ? 20 : classificationChoiceId ? 5 : 0;

    // 2. Sec 26 statement completeness (20)
    const lowerDraft = (doc.draftText ?? '').toLowerCase();
    const sec26Completeness = scenario.documentSpec.criteria.reduce((sum, crit) => {
      const hit = crit.keywords.some((kw) => lowerDraft.includes(kw.toLowerCase()));
      return sum + (hit ? crit.weight : 0);
    }, 0);

    // 3. Filing before circulation (20)
    const filingOptOk = scenario.filingCheck.options.find(
      (o) => o.id === filingChoiceId
    )?.isCorrect;
    const dateOk = Boolean(rocFiledDate) && rocFiledDate <= scenario.filingCheck.circulationDate;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawOk = reqHit >= Math.max(1, scenario.requiredLawIds.length - 1);
    const filingBeforeCirculation =
      (filingOptOk ? 10 : 0) + (dateOk ? 6 : 0) + (lawOk ? 4 : 0);

    // 4. Offer-by-members vs offer-by-company distinction (20)
    const offerorOk = scenario.offerorDistinctionCheck.options.find(
      (o) => o.id === offerorChoiceId
    )?.isCorrect;
    const offerorDistinction = offerorOk ? 20 : offerorChoiceId ? 6 : 0;

    // 5. Shadow objection handling (20)
    const objTotal = Math.max(1, objectingShadows.length);
    const objPts = objectingShadows.reduce((sum, sh) => {
      const chosen = objectionResponses[sh.id];
      if (!chosen) return sum;
      if (chosen === sh.objection?.correctResponseId) return sum + 20 / objTotal;
      if (chosen === 'ask_cs') return sum + 10 / objTotal;
      return sum + 4 / objTotal;
    }, 0);
    const shadowObjectionHandling = Math.round(Math.min(20, objPts));

    const total =
      classification +
      sec26Completeness +
      filingBeforeCirculation +
      offerorDistinction +
      shadowObjectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      classification >= PASS_RUBRIC_MIN &&
      sec26Completeness >= PASS_RUBRIC_MIN &&
      filingBeforeCirculation >= PASS_RUBRIC_MIN &&
      offerorDistinction >= PASS_RUBRIC_MIN &&
      shadowObjectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH34ScoreBreakdown = {
      classification,
      sec26Completeness,
      filingBeforeCirculation,
      offerorDistinction,
      shadowObjectionHandling,
      total,
      passed,
      notes: {
        classification: classOk
          ? 'Identified deemed prospectus accurately.'
          : 'Failed to recognise deemed prospectus status.',
        sec26Completeness: `${sec26Completeness}/20 from Sec. 26 & Sec. 25(2)–(3) statement draft.`,
        filingBeforeCirculation: dateOk
          ? `Filed ${formatDisplayDate(rocFiledDate)} before circulation.`
          : 'Filing date missing or after circulation.',
        offerorDistinction: offerorOk
          ? 'Sec. 25 vs Sec. 28 distinction verified.'
          : 'Company vs member offeror rule missed.',
        shadowObjectionHandling: `${objectingShadows.filter((s) => objectionResponses[s.id] === s.objection?.correctResponseId).length}/${objectingShadows.length} objections ruled accurately.`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'deemed_prospectus',
        securityKind: 'equity',
        entityType: 'Public',
        targetAmount: scenario.targetAmount,
        investorCount: 0,
        srPassed: passed,
        separateAccount: true,
        freshOfferAllowed: passed,
        prospectusFiledDate: dateOk ? rocFiledDate : undefined,
        rocAcknowledged: Boolean(passed && dateOk),
        offerorType: scenario.offerorType,
        subjectToSec26: true,
        sec34LiabilityAttached: true,
        status: passed ? 'approved' : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (sec26Completeness < PASS_RUBRIC_MIN) flagsToAdd.push('deemed_prospectus_missing_sec26_statement');
      if (!dateOk || !filingOptOk) flagsToAdd.push('deemed_prospectus_not_filed');

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.4 Deemed Prospectus: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). Offeror: ${scenario.offerorType}, Sec. 26 & 34 attached.`,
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
                  ft === 'deemed_prospectus_not_filed'
                    ? 'Deemed prospectus not filed with ROC before circulation'
                    : 'Deemed prospectus missing mandatory Sec. 26 statement',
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
            <span>All CH3.4 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public) · Offeror: <span className="font-mono text-purple-300">{scenario.offerorType}</span> · ₹{(scenario.targetAmount / 10_000_000).toFixed(0)} Cr
          </p>
        </div>
      </div>

      <nav aria-label="CH3.4 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-purple-400 bg-purple-400/15 text-purple-200'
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
            <div className="rounded-lg border border-purple-500/40 bg-purple-950/20 p-4 text-xs text-purple-200">
              {scenario.briefing.statutoryNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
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
                      ? 'border-purple-400 bg-purple-400/10 text-white'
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
            <h4 className="text-lg font-semibold text-white">{scenario.offerorDistinctionCheck.prompt}</h4>
            {scenario.offerorDistinctionCheck.options.map((opt) => {
              const picked = offerorChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setOfferorChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-purple-400 bg-purple-400/10 text-white'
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
          <DocumentWorkspace
            spec={scenario.documentSpec}
            value={doc}
            onChange={setDoc}
            readOnly={Boolean(score)}
          />
        )}

        {stageIdx === 4 && (
          <div className="space-y-5">
            <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <CalendarClock className="h-4 w-4 text-purple-300" aria-hidden="true" />
              <span>
                Scheduled Circulation Date:{' '}
                <strong className="font-mono text-white">
                  {formatDisplayDate(scenario.filingCheck.circulationDate)}
                </strong>
              </span>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.filingCheck.prompt}</h4>
              {scenario.filingCheck.options.map((opt) => {
                const picked = filingChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setFilingChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-purple-400 bg-purple-400/10 text-white'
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

            <div className="space-y-1.5 border-t border-[#22314B] pt-4">
              <label htmlFor="dp-roc-date" className="block text-sm font-medium text-slate-200">
                ROC Filing Date (on or before circulation)
              </label>
              <input
                id="dp-roc-date"
                type="date"
                disabled={Boolean(score)}
                value={rocFiledDate}
                onChange={(e) => setRocFiledDate(e.target.value)}
                className="min-h-[42px] rounded-lg border border-[#22314B] bg-[#090F1D] px-3 font-mono text-sm text-slate-100 focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="space-y-2.5 border-t border-[#22314B] pt-4">
              <p className="text-sm font-semibold text-white">Cite Applicable Provisions</p>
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
            <div>
              <h4 className="text-lg font-semibold text-white">
                Shadow Objections ({objectingShadows.length} to rule)
              </h4>
              <p className="mt-1 text-sm text-slate-300">
                Evaluate every objection from the promoter, merchant banker, buyer, or ROC desk before submitting.
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-center gap-6 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-6">
              {scenario.shadows.map((sh) => (
                <ShadowAttendee
                  key={sh.id}
                  attendee={sh}
                  isTabled
                  isResolved={Boolean(objectionResponses[sh.id])}
                  size={sh.stance === 'object' ? 'head' : 'side'}
                />
              ))}
            </div>

            <div className="space-y-4">
              {objectingShadows.map((sh) => {
                if (!sh.objection) return null;
                const chosen = objectionResponses[sh.id];
                const csOpen = consultedCsIds.includes(sh.id);
                return (
                  <div
                    key={sh.id}
                    className={`rounded-lg border p-4 space-y-3 ${
                      chosen
                        ? 'border-emerald-500/40 bg-[#090F1D]'
                        : 'border-red-500/40 bg-red-950/20'
                    }`}
                  >
                    <p className="text-xs font-mono uppercase tracking-wider text-red-300">
                      {sh.name} ({sh.role})
                    </p>
                    <p className="text-sm text-white">“{sh.objection.text}”</p>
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
                            if (respId === 'ask_cs') {
                              setConsultedCsIds((prev) =>
                                prev.includes(sh.id) ? prev : [...prev, sh.id]
                              );
                            } else {
                              setObjectionResponses((prev) => ({ ...prev, [sh.id]: respId }));
                            }
                          }}
                          className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold ${
                            chosen === respId
                              ? 'border-purple-400 bg-purple-400 text-[#090F1D]'
                              : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    {csOpen && (
                      <p className="rounded border border-[#38BDF8]/40 bg-[#0B1220] p-3 text-xs text-[#BAE6FD]">
                        <strong>CS Advice ({sh.objection.citation}): </strong>
                        {sh.objection.csAdvice}
                      </p>
                    )}
                    {score && (
                      <p className={`text-xs ${chosen === sh.objection.correctResponseId ? 'text-emerald-300' : 'text-amber-300'}`}>
                        Expected: <strong>{sh.objection.correctResponseId}</strong> — {sh.objection.legalPoint}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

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
                          ? 'CH3.4 Passed — Deemed Prospectus Logged'
                          : 'CH3.4 Did Not Pass — Defect Flags Recorded'}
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
                      ['Classification', score.classification, score.notes.classification],
                      ['Sec. 26 Completeness', score.sec26Completeness, score.notes.sec26Completeness],
                      ['Filing Timing', score.filingBeforeCirculation, score.notes.filingBeforeCirculation],
                      ['Company vs Member', score.offerorDistinction, score.notes.offerorDistinction],
                      ['Shadow Objections', score.shadowObjectionHandling, score.notes.shadowObjectionHandling],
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
                  <p className="text-[#7DD3FC]"><strong>Model Reference: </strong>{scenario.documentSpec.modelAnswer}</p>
                </div>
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.4 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-purple-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-purple-300"
          >
            <span>Submit CH3.4 Assessment</span>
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
