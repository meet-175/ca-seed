import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CalendarClock,
  Check,
  ShieldCheck,
  UserCheck,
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
  CH3_3_PROSPECTUS_BUILD_SCENARIOS,
  type ProspectusBuildScenario,
} from '../../../data/corp/ch3/ch3_3_prospectusBuild';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { DocumentWorkspace } from '../DocumentWorkspace';
import { ShadowAttendee } from '../ShadowAttendee';
import { addDaysIso, formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';

interface ProspectusBuildWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Draft Prospectus' },
  { num: 3, label: 'Filing Timing (26(2))' },
  { num: 4, label: 'Expert Consent (26(5))' },
  { num: 5, label: 'Terms & Law (26(3))' },
  { num: 6, label: 'Shadow Objections' },
] as const;

interface CH33ScoreBreakdown {
  contentCompleteness: number;
  filingTiming: number;
  expertConsent: number;
  variationOfTerms: number;
  shadowObjectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const ProspectusBuildWorkbench: React.FC<ProspectusBuildWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);

  // Stage 2: Draft prospectus (DocumentWorkspace) + 13-section checklist
  const [doc, setDoc] = useState<DocumentSubmission>({ draftText: '' });
  const [checkedSectionIds, setCheckedSectionIds] = useState<string[]>([]);

  // Stage 3: Filing-before-circulation
  const [filingChoiceId, setFilingChoiceId] = useState<string | null>(null);
  const [rocFiledDateInput, setRocFiledDateInput] = useState('');

  // Stage 4: Expert consent & withdrawal
  const [consentChoiceId, setConsentChoiceId] = useState<string | null>(null);
  const [correctedWithdrawal, setCorrectedWithdrawal] = useState(false);

  // Stage 5: Variation of terms & law citations
  const [variationChoiceId, setVariationChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);

  // Stage 6: Multiple shadow objections (2–3 per scenario)
  const [objectionResponses, setObjectionResponses] = useState<Record<string, ObjectionResponseId>>({});
  const [consultedCsIds, setConsultedCsIds] = useState<string[]>([]);
  const [activeShadowId, setActiveShadowId] = useState<string | null>(null);

  const [score, setScore] = useState<CH33ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: ProspectusBuildScenario | null = useMemo(
    () => CH3_3_PROSPECTUS_BUILD_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setDoc({ draftText: '' });
    setCheckedSectionIds([]);
    setFilingChoiceId(null);
    setRocFiledDateInput('');
    setConsentChoiceId(null);
    setCorrectedWithdrawal(false);
    setVariationChoiceId(null);
    setSelectedLawIds([]);
    setObjectionResponses({});
    setConsultedCsIds([]);
    setActiveShadowId(null);
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    return (
      <div className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
            Mode: Public Company Only · Ordinary Prospectus
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.3 — Section 26: Contents &amp; Filing of Prospectus
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Draft all 13 mandatory prospectus sections, enforce ROC filing prior to circulation (Sec. 26(2)), handle expert consent withdrawal (Sec. 26(5)), and confirm Sec. 26(3) variation-of-terms discipline. Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_3_PROSPECTUS_BUILD_SCENARIOS.map((sc) => {
            const priorOffer = (ledger.capital.offers ?? []).find((o) => o.scenarioId === sc.id);
            const objCount = sc.shadows.filter((s) => s.stance === 'object' && s.objection).length;
            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-emerald-300">{sc.code}</span>
                    <span className="font-mono text-slate-400">
                      ₹{(sc.targetAmount / 10_000_000).toFixed(0)} Cr · {objCount} objections
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                  {priorOffer && (
                    <p className="font-mono text-xs text-emerald-400">
                      Recorded · {priorOffer.status} · ROC {priorOffer.rocAcknowledged ? 'Ack' : 'Pending'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => resetAttempt(sc.id)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-emerald-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-emerald-300"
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
  const validUntilDate = rocFiledDateInput ? addDaysIso(rocFiledDateInput, 90) : '';
  const hasWithdrawal = scenario.expertConsentCheck.defaultExperts.some(
    (e) => e.withdrawnBeforeCirculation
  );

  const toggleLaw = (id: string) => {
    if (score) return;
    setSelectedLawIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSection = (id: string) => {
    if (score) return;
    setCheckedSectionIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleEvaluate = () => {
    // 1. Content completeness (20): DocumentWorkspace rubric (14) + checklist (6)
    const lowerDraft = (doc.draftText ?? '').toLowerCase();
    const draftPtsRaw = scenario.documentSpec.criteria.reduce((sum, crit) => {
      const hit = crit.keywords.some((kw) => lowerDraft.includes(kw.toLowerCase()));
      return sum + (hit ? crit.weight : 0);
    }, 0);
    const checklistRatio =
      checkedSectionIds.length / Math.max(1, scenario.mandatorySectionsList.length);
    const contentCompleteness = Math.min(
      20,
      Math.round((draftPtsRaw / 20) * 14) + Math.round(checklistRatio * 6)
    );

    // 2. Filing timing (20): option choice (12) + filing date <= circulation date (8)
    const filingOptOk = scenario.filingTimingCheck.options.find(
      (o) => o.id === filingChoiceId
    )?.isCorrect;
    const dateOnOrBefore =
      Boolean(rocFiledDateInput) &&
      rocFiledDateInput <= scenario.filingTimingCheck.proposedCirculationDate;
    const filingTiming = (filingOptOk ? 12 : 0) + (dateOnOrBefore ? 8 : 0);

    // 3. Expert consent (20): consent choice (14) + withdrawal fix ack if applicable (6)
    const consentOptOk = scenario.expertConsentCheck.options.find(
      (o) => o.id === consentChoiceId
    )?.isCorrect;
    const withdrawalOk = !hasWithdrawal || correctedWithdrawal;
    const expertConsent = (consentOptOk ? 14 : 0) + (withdrawalOk ? 6 : 0);

    // 4. Variation of contract terms (20): Sec. 26(3) choice (12) + law selection (8)
    const variationOptOk = scenario.variationCheck.options.find(
      (o) => o.id === variationChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const wrongLaw = selectedLawIds.filter((id) => !scenario.requiredLawIds.includes(id)).length;
    const lawPts = Math.max(
      0,
      Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8) - wrongLaw * 2
    );
    const variationOfTerms = Math.min(20, (variationOptOk ? 12 : 0) + lawPts);

    // 5. Shadow objection handling (20): all objecting shadows scored proportionally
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
      contentCompleteness +
      filingTiming +
      expertConsent +
      variationOfTerms +
      shadowObjectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      contentCompleteness >= PASS_RUBRIC_MIN &&
      filingTiming >= PASS_RUBRIC_MIN &&
      expertConsent >= PASS_RUBRIC_MIN &&
      variationOfTerms >= PASS_RUBRIC_MIN &&
      shadowObjectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH33ScoreBreakdown = {
      contentCompleteness,
      filingTiming,
      expertConsent,
      variationOfTerms,
      shadowObjectionHandling,
      total,
      passed,
      notes: {
        contentCompleteness: `${draftPtsRaw}/20 draft rubric · ${checkedSectionIds.length}/${scenario.mandatorySectionsList.length} sections verified.`,
        filingTiming: dateOnOrBefore
          ? `Filed ${formatDisplayDate(rocFiledDateInput)} before circulation.`
          : 'ROC filing date must be on or before circulation.',
        expertConsent: consentOptOk && withdrawalOk
          ? 'Consent statement & withdrawal handling verified.'
          : 'Expert consent or withdrawal fix incomplete.',
        variationOfTerms: `${variationOptOk ? 'Sec. 26(3) SR rule correct' : 'Variation rule missed'} · ${reqHit}/${scenario.requiredLawIds.length} core laws.`,
        shadowObjectionHandling: `${objectingShadows.filter((s) => objectionResponses[s.id] === s.objection?.correctResponseId).length}/${objectingShadows.length} objections ruled accurately.`,
      },
    };
    setScore(breakdown);

    if (!committed) {
      const finalExperts = scenario.expertConsentCheck.defaultExperts.map((exp) => ({
        ...exp,
        prospectusCorrected: exp.withdrawnBeforeCirculation ? correctedWithdrawal : true,
      }));

      const offerRecord: OfferRecord = {
        id: `offer-${scenario.id}`,
        type: 'public_offer',
        securityKind: 'equity',
        entityType: 'Public',
        targetAmount: scenario.targetAmount,
        investorCount: 0,
        srPassed: Boolean(variationOptOk),
        separateAccount: true,
        freshOfferAllowed: passed,
        prospectusFiledDate: dateOnOrBefore ? rocFiledDateInput : undefined,
        prospectusType: scenario.prospectusType,
        rocAcknowledged: Boolean(passed && dateOnOrBefore),
        expertConsents: finalExperts,
        status: passed ? 'approved' : 'flagged',
        scenarioId: scenario.id,
        notes: scenario.rationale,
      };

      const flagsToAdd: ComplianceFlagType[] = [];
      if (!dateOnOrBefore || !filingOptOk) flagsToAdd.push('public_offer_no_roc_filing');
      if (!consentOptOk || !withdrawalOk) flagsToAdd.push('prospectus_no_expert_consent_statement');

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.3 Prospectus Build: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). Prospectus type: ordinary, ROC Ack: ${offerRecord.rocAcknowledged ? 'Yes' : 'No'}.`,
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
                  ft === 'public_offer_no_roc_filing'
                    ? 'Public offer prospectus not filed with ROC before circulation'
                    : 'Prospectus missing valid Sec. 26(5) expert consent statement',
                detail: scenario.defectFlagDetail ?? scenario.rationale,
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
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All CH3.3 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} (Public · Listed) · Ordinary Prospectus · ₹{(scenario.targetAmount / 10_000_000).toFixed(0)} Cr IPO
          </p>
        </div>
      </div>

      {/* Stepper */}
      <nav aria-label="CH3.3 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-emerald-400 bg-emerald-400/15 text-emerald-200'
                : 'border-[#22314B] bg-[#0F1829] text-slate-300 hover:border-slate-500'
            }`}
          >
            <span className="font-mono tabular-nums">{st.num}.</span>
            <span>{st.label}</span>
          </button>
        ))}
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
            <div className="rounded-lg border border-amber-500/40 bg-amber-950/20 p-4 text-xs text-amber-200">
              <strong>SEBI ICDR Overlay Note: </strong>
              {scenario.briefing.icdrOverlayNote}
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-5">
            <DocumentWorkspace
              spec={scenario.documentSpec}
              value={doc}
              onChange={setDoc}
              readOnly={Boolean(score)}
            />
            <div className="border-t border-[#22314B] pt-4 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-white">
                  13 Mandatory Prospectus Sections Checklist (Sec. 26(1) · VERIFY vs ICDR Schedule VI)
                </p>
                <span className="font-mono text-xs text-emerald-300 tabular-nums">
                  {checkedSectionIds.length}/{scenario.mandatorySectionsList.length} verified
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {scenario.mandatorySectionsList.map((sec) => {
                  const checked = checkedSectionIds.includes(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      disabled={Boolean(score)}
                      onClick={() => toggleSection(sec.id)}
                      className={`flex items-start justify-between gap-2 rounded-lg border p-2.5 text-left text-xs ${
                        checked
                          ? 'border-emerald-500/60 bg-emerald-950/20 text-emerald-100'
                          : 'border-[#22314B] bg-[#090F1D] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span>{sec.label}</span>
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-slate-600'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="space-y-5">
            <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <CalendarClock className="h-4 w-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>
                Scheduled Circulation Date:{' '}
                <strong className="font-mono text-white">
                  {formatDisplayDate(scenario.filingTimingCheck.proposedCirculationDate)}
                </strong>
              </span>
              <span>
                Proposed Draft Filing Date:{' '}
                <strong className="font-mono text-amber-300">
                  {formatDisplayDate(scenario.filingTimingCheck.proposedFilingDate)}
                </strong>
              </span>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">{scenario.filingTimingCheck.prompt}</h4>
              {scenario.filingTimingCheck.options.map((opt) => {
                const picked = filingChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setFilingChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-emerald-400 bg-emerald-400/10 text-white'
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
              <label htmlFor="roc-filed-date" className="block text-sm font-medium text-slate-200">
                Set Compliant ROC Filing Date (must be on or before circulation)
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <input
                  id="roc-filed-date"
                  type="date"
                  disabled={Boolean(score)}
                  value={rocFiledDateInput}
                  onChange={(e) => setRocFiledDateInput(e.target.value)}
                  className="min-h-[42px] rounded-lg border border-[#22314B] bg-[#090F1D] px-3 font-mono text-sm text-slate-100 focus:border-emerald-400 focus:outline-none"
                />
                {validUntilDate && (
                  <span className="text-xs text-slate-400">
                    90-day issue validity ends:{' '}
                    <strong className="font-mono text-emerald-300">{formatDisplayDate(validUntilDate)}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <UserCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>Expert Consents Register (Sec. 26(5) — VERIFIED)</span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#22314B] bg-[#090F1D]">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#22314B] text-slate-400">
                    <th className="px-4 py-2.5">Expert</th>
                    <th className="px-4 py-2.5">Role</th>
                    <th className="px-4 py-2.5">Written Consent</th>
                    <th className="px-4 py-2.5">Pre-Circulation Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {scenario.expertConsentCheck.defaultExperts.map((exp) => (
                    <tr key={exp.id}>
                      <td className="px-4 py-2.5 font-medium text-white">{exp.expertName}</td>
                      <td className="px-4 py-2.5 text-slate-300">{exp.role}</td>
                      <td className="px-4 py-2.5 font-mono text-emerald-300">
                        {exp.consentGiven ? 'Given' : 'Missing'}
                      </td>
                      <td className="px-4 py-2.5 font-mono">
                        {exp.withdrawnBeforeCirculation ? (
                          <span className="text-red-400 font-semibold">WITHDRAWN — Action Required</span>
                        ) : (
                          <span className="text-emerald-400">Active (Not Withdrawn)</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-medium text-white">{scenario.expertConsentCheck.prompt}</p>
              {scenario.expertConsentCheck.options.map((opt) => {
                const picked = consentChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setConsentChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-emerald-400 bg-emerald-400/10 text-white'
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

            {hasWithdrawal && (
              <button
                type="button"
                disabled={Boolean(score)}
                onClick={() => setCorrectedWithdrawal((v) => !v)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-left text-sm ${
                  correctedWithdrawal
                    ? 'border-emerald-500 bg-emerald-950/30 text-emerald-100'
                    : 'border-red-500/50 bg-red-950/20 text-red-100'
                }`}
              >
                <span>
                  Halt circulation, correct the prospectus for the auditor’s withdrawal, and re-file with ROC prior to release (Sec. 26(5))
                </span>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    correctedWithdrawal ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]' : 'border-red-400'
                  }`}
                >
                  {correctedWithdrawal && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            )}
          </div>
        )}

        {stageIdx === 4 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h4 className="text-base font-semibold text-white">Variation of Contract Terms / Objects (Sec. 26(3) / Sec. 27)</h4>
              <p className="text-sm text-slate-300">{scenario.variationCheck.prompt}</p>
              {scenario.variationCheck.options.map((opt) => {
                const picked = variationChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setVariationChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-emerald-400 bg-emerald-400/10 text-white'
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
              <p className="text-sm font-semibold text-white">Select Applicable Governing Provisions</p>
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
                Boardroom Shadow Objections ({objectingShadows.length} to rule)
              </h4>
              <p className="mt-1 text-sm text-slate-300">
                Rule on every objection raised by the CFO, Merchant Banker, ROC Interface, or Statutory Auditor before submitting for scoring.
              </p>
            </div>

            <div className="flex flex-wrap items-end justify-center gap-6 rounded-xl border border-[#22314B] bg-[#070B14] px-4 py-6">
              {scenario.shadows.map((sh) => (
                <ShadowAttendee
                  key={sh.id}
                  attendee={sh}
                  isTabled
                  isResolved={Boolean(objectionResponses[sh.id])}
                  isSelected={activeShadowId === sh.id}
                  onSelectObjection={(att) => setActiveShadowId(att.id)}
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
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono uppercase tracking-wider text-red-300">
                        {sh.name} ({sh.role})
                      </span>
                      {chosen && (
                        <span className="font-mono text-emerald-300">
                          Ruled: {chosen}
                        </span>
                      )}
                    </div>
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
                              ? 'border-emerald-400 bg-emerald-400 text-[#090F1D]'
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
                      <p
                        className={`text-xs ${
                          chosen === sh.objection.correctResponseId
                            ? 'text-emerald-300'
                            : 'text-amber-300'
                        }`}
                      >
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
                          ? 'CH3.3 Passed — Public Offer Recorded'
                          : 'CH3.3 Did Not Pass — Compliance Flags Logged'}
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
                      ['Content Completeness', score.contentCompleteness, score.notes.contentCompleteness],
                      ['Filing Timing', score.filingTiming, score.notes.filingTiming],
                      ['Expert Consent', score.expertConsent, score.notes.expertConsent],
                      ['Variation of Terms', score.variationOfTerms, score.notes.variationOfTerms],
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

      {/* Footer Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (stageIdx > 0 ? setStageIdx(stageIdx - 1) : resetAttempt(null))}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-xs font-medium text-slate-200 hover:border-slate-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.3 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-emerald-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-emerald-300"
          >
            <span>Submit CH3.3 Assessment</span>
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
