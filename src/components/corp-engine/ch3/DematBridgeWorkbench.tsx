import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  Database,
  ShieldCheck,
} from 'lucide-react';
import type {
  CompanyLedger,
  ComplianceFlagType,
  CorpRole,
  DematComplianceRecord,
  LedgerMutation,
} from '../../../types/corp/companyLedger';
import type { ObjectionResponseId } from '../../../types/corp/companyLedger';
import {
  CH3_12_DEMAT_SCENARIOS,
  type DematBridgeScenario,
} from '../../../data/corp/ch3/ch3_12_demat';
import { getLawReferenceCh3ById } from '../../../data/corp/lawReferences.ch3';
import { ShadowAttendee } from '../ShadowAttendee';
import { formatDisplayDate } from '../DeadlineEngine';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { shuffleWithSeed } from '../optionShuffle';

interface DematBridgeWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  initialScenarioId?: string;
}

const STAGES = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Small-Co Test' },
  { num: 3, label: 'PAS-6 (60d)' },
  { num: 4, label: 'Demat Form' },
  { num: 5, label: 'Sec. 29 & Law' },
  { num: 6, label: 'Shadow Objection' },
] as const;

interface CH312ScoreBreakdown {
  smallCompanyExemption: number;
  pas6Timing: number;
  dematForm: number;
  publicOfferDemat: number;
  objectionHandling: number;
  total: number;
  passed: boolean;
  notes: Record<string, string>;
}

export const DematBridgeWorkbench: React.FC<DematBridgeWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  initialScenarioId,
}) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(
    initialScenarioId ?? null
  );
  const [stageIdx, setStageIdx] = useState(0);
  const [smallCoChoiceId, setSmallCoChoiceId] = useState<string | null>(null);
  const [pas6ChoiceId, setPas6ChoiceId] = useState<string | null>(null);
  const [pas6DueDateInput, setPas6DueDateInput] = useState('');
  const [dematChoiceId, setDematChoiceId] = useState<string | null>(null);
  const [publicDematChoiceId, setPublicDematChoiceId] = useState<string | null>(null);
  const [selectedLawIds, setSelectedLawIds] = useState<string[]>([]);
  const [objectionChoice, setObjectionChoice] = useState<ObjectionResponseId | null>(null);
  const [consultedCs, setConsultedCs] = useState(false);
  const [score, setScore] = useState<CH312ScoreBreakdown | null>(null);
  const [committed, setCommitted] = useState(false);

  const scenario: DematBridgeScenario | null = useMemo(
    () => CH3_12_DEMAT_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? null,
    [selectedScenarioId]
  );

  const resetAttempt = (nextId: string | null) => {
    setSelectedScenarioId(nextId);
    setStageIdx(0);
    setSmallCoChoiceId(null);
    setPas6ChoiceId(null);
    setPas6DueDateInput('');
    setDematChoiceId(null);
    setPublicDematChoiceId(null);
    setSelectedLawIds([]);
    setObjectionChoice(null);
    setConsultedCs(false);
    setScore(null);
    setCommitted(false);
  };

  if (!scenario) {
    const dc = ledger.capital.dematCompliance;
    return (
      <div className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
            Mode: Both (Private &amp; Public) · Rule 9A, Form PAS-6 &amp; Sec. 29
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            CH3.12 — Rule 9A: Demat Bridge &amp; PAS-6
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Evaluate the small-company exemption threshold (paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr), compute the 60-day half-yearly Form PAS-6 filing deadline (VERIFIED), verify dematerialisation of issued securities, and enforce Sec. 29 demat for public offers (VERIFIED). Pass requires ≥ {PASS_TOTAL_THRESHOLD}/100 total and ≥ {PASS_RUBRIC_MIN}/20 per rubric.
          </p>
          {dc && (
            <p className="mt-2 font-mono text-xs text-emerald-400">
              Ledger status · coveredByRule9A: {String(dc.coveredByRule9A)} · smallCompanyExemption: {String(dc.smallCompanyExemption)} · PAS-6 filings logged: {dc.pas6FiledDates.length}
            </p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {CH3_12_DEMAT_SCENARIOS.map((sc) => (
            <div
              key={sc.id}
              className="flex flex-col justify-between rounded-xl border border-[#22314B] bg-[#0F1829] p-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-violet-300">{sc.code}</span>
                  <span className="font-mono text-slate-400">
                    {sc.entityType === 'Pvt' ? 'Private (Threshold Test)' : 'Public (Rule 9A)'}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-white">{sc.title}</h4>
                <p className="text-xs leading-relaxed text-slate-400">{sc.subtitle}</p>
                <p className="font-mono text-[11px] text-slate-400">
                  Paid-up: ₹{sc.paidUpCapitalCr.toFixed(2)} Cr · Turnover: ₹{sc.turnoverCr.toFixed(2)} Cr
                </p>
              </div>
              <button
                type="button"
                onClick={() => resetAttempt(sc.id)}
                className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-violet-400 px-3 text-xs font-semibold text-[#090F1D] hover:bg-violet-300"
              >
                <span>Start {sc.code}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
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
    // 1. Small-company exemption check (20)
    const scOk = scenario.smallCompanyCheck.options.find(
      (o) => o.id === smallCoChoiceId
    )?.isCorrect;
    const smallCompanyExemption = scOk ? 20 : smallCoChoiceId ? 5 : 0;

    // 2. PAS-6 filing timing (20)
    const ptOk = scenario.pas6TimingCheck.options.find(
      (o) => o.id === pas6ChoiceId
    )?.isCorrect;
    let datePts = 6;
    if (scenario.requiresDueDateInput) {
      datePts = pas6DueDateInput.trim() === scenario.expectedPas6DueDate ? 6 : pas6DueDateInput.trim() ? 2 : 0;
    }
    const pas6Timing = (ptOk ? 14 : 0) + datePts;

    // 3. Demat form of issued securities (20)
    const dfOk = scenario.dematFormCheck.options.find(
      (o) => o.id === dematChoiceId
    )?.isCorrect;
    const dematForm = dfOk ? 20 : dematChoiceId ? 5 : 0;

    // 4. Public offer demat requirement + law selection (20)
    const poOk = scenario.publicOfferDematCheck.options.find(
      (o) => o.id === publicDematChoiceId
    )?.isCorrect;
    const reqHit = scenario.requiredLawIds.filter((id) => selectedLawIds.includes(id)).length;
    const lawPts = Math.round((reqHit / Math.max(1, scenario.requiredLawIds.length)) * 8);
    const publicOfferDemat = (poOk ? 12 : 0) + lawPts;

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
      smallCompanyExemption +
      pas6Timing +
      dematForm +
      publicOfferDemat +
      objectionHandling;

    const passed =
      total >= PASS_TOTAL_THRESHOLD &&
      smallCompanyExemption >= PASS_RUBRIC_MIN &&
      pas6Timing >= PASS_RUBRIC_MIN &&
      dematForm >= PASS_RUBRIC_MIN &&
      publicOfferDemat >= PASS_RUBRIC_MIN &&
      objectionHandling >= PASS_RUBRIC_MIN;

    const breakdown: CH312ScoreBreakdown = {
      smallCompanyExemption,
      pas6Timing,
      dematForm,
      publicOfferDemat,
      objectionHandling,
      total,
      passed,
      notes: {
        smallCompanyExemption: scOk ? 'Exemption threshold applied.' : 'Small-company test missed.',
        pas6Timing: scenario.requiresDueDateInput
          ? `${ptOk ? '60d rule met' : '60d rule missed'} · Due date ${datePts}/6 (${formatDisplayDate(scenario.expectedPas6DueDate)}).`
          : ptOk
            ? '60-day PAS-6 timing verified.'
            : 'PAS-6 timing missed.',
        dematForm: dfOk ? 'Demat requirement verified.' : 'Demat form missed.',
        publicOfferDemat: `${poOk ? 'Sec. 29 met' : 'Sec. 29 missed'} · ${reqHit}/${scenario.requiredLawIds.length} laws.`,
        objectionHandling: objOk
          ? consultedCs
            ? 'Overruled with CS advice.'
            : 'Objection ruled correctly.'
          : 'Objection mishandled.',
      },
    };
    setScore(breakdown);

    if (!committed) {
      const flagsToAdd: ComplianceFlagType[] = [];
      if (!dfOk || !scOk || scenario.physicalShareCount > 0) {
        if (!passed || scenario.id === 'ch3-12-s3-unlisted-public') {
          flagsToAdd.push('rule9a_not_complied');
        }
      }
      if (!ptOk || (scenario.requiresDueDateInput && pas6DueDateInput.trim() !== scenario.expectedPas6DueDate)) {
        flagsToAdd.push('pas6_not_filed');
      }

      const mutations: LedgerMutation[] = [
        {
          actorRole: role,
          assignmentId: scenario.id,
          action: `CH3.12 Demat Bridge & PAS-6: ${scenario.code}`,
          detail: `${scenario.code} ${passed ? 'passed' : 'failed'} (${total}/100). CoveredByRule9A: ${scenario.coveredByRule9A}, SmallCoExempt: ${scenario.isSmallCompanyExempt}.`,
          patch: (curr) => {
            const existingDates = curr.capital.dematCompliance?.pas6FiledDates ?? [];
            const nextDates =
              passed && ptOk && !existingDates.includes(scenario.expectedPas6DueDate)
                ? [...existingDates, scenario.expectedPas6DueDate]
                : existingDates;

            const nextDematCompliance: DematComplianceRecord = {
              coveredByRule9A: scenario.coveredByRule9A,
              smallCompanyExemption: scenario.isSmallCompanyExempt,
              pas6FiledDates: nextDates,
              isin: scenario.isin,
              lastScenarioId: scenario.id,
              notes: scenario.rationale,
            };

            const nextFlags = [...curr.complianceFlags];
            flagsToAdd.forEach((ft) => {
              nextFlags.push({
                id: `flag-${scenario.id}-${ft}-${Date.now()}`,
                type: ft,
                severity: 'high',
                source: role,
                title:
                  ft === 'rule9a_not_complied'
                    ? 'Rule 9A dematerialisation non-compliance (physical securities remaining)'
                    : 'Form PAS-6 half-yearly reconciliation return overdue / not filed',
                detail: scenario.rationale,
                overdueDays: 0,
                linkedAssignment: scenario.id,
                resolved: false,
                createdAt: new Date().toISOString(),
              });
            });

            return {
              capital: {
                ...curr.capital,
                dematCompliance: nextDematCompliance,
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => resetAttempt(null)}
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All CH3.12 Scenarios</span>
          </button>
          <h3 className="text-xl font-semibold text-white">
            {scenario.code} · {scenario.title}
          </h3>
          <p className="text-xs text-slate-400">
            {scenario.companyName} · Paid-up ₹{scenario.paidUpCapitalCr.toFixed(2)} Cr · Turnover ₹{scenario.turnoverCr.toFixed(2)} Cr · Half-year end{' '}
            <span className="font-mono tabular-nums">{formatDisplayDate(scenario.halfYearEndDate)}</span>
          </p>
        </div>
      </div>

      <nav aria-label="CH3.12 stages" className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap ${
              idx === stageIdx
                ? 'border-violet-400 bg-violet-400/15 text-violet-200'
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
                <p className="text-slate-400">Paid-Up Capital</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.paidUpCapitalCr <= 4 ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  ₹{scenario.paidUpCapitalCr.toFixed(2)} Cr
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Turnover</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.turnoverCr <= 40 ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  ₹{scenario.turnoverCr.toFixed(2)} Cr
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Demat Shares</p>
                <p className="mt-1 font-mono text-sm font-semibold text-white">
                  {scenario.dematShareCount.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-3 text-xs">
                <p className="text-slate-400">Physical Shares</p>
                <p
                  className={`mt-1 font-mono text-sm font-semibold ${
                    scenario.physicalShareCount === 0 ? 'text-emerald-300' : 'text-red-300'
                  }`}
                >
                  {scenario.physicalShareCount.toLocaleString('en-IN')}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg border border-violet-500/40 bg-violet-950/20 p-4 text-xs text-violet-100">
              <Database className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <span>{scenario.briefing.statutoryNote}</span>
            </div>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              {scenario.smallCompanyCheck.prompt}
            </h4>
            {shuffleWithSeed(scenario.smallCompanyCheck.options, `${scenario.id}:smallCompanyCheck`).map((opt) => {
              const picked = smallCoChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setSmallCoChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-violet-400 bg-violet-400/10 text-white'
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
            <h4 className="text-lg font-semibold text-white">{scenario.pas6TimingCheck.prompt}</h4>
            {shuffleWithSeed(scenario.pas6TimingCheck.options, `${scenario.id}:pas6TimingCheck`).map((opt) => {
              const picked = pas6ChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setPas6ChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                    picked
                      ? 'border-violet-400 bg-violet-400/10 text-white'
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

            {scenario.requiresDueDateInput && (
              <div className="rounded-lg border border-[#22314B] bg-[#090F1D] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <CalendarClock className="h-4 w-4 text-violet-300" aria-hidden="true" />
                  <span>
                    Compute exact PAS-6 due date (60 days from{' '}
                    {formatDisplayDate(scenario.halfYearEndDate)}):
                  </span>
                </div>
                <input
                  type="date"
                  disabled={Boolean(score)}
                  value={pas6DueDateInput}
                  onChange={(e) => setPas6DueDateInput(e.target.value)}
                  className="w-56 rounded-lg border border-[#22314B] bg-[#0F1829] px-3 py-2 font-mono text-sm text-white focus:border-violet-400 focus:outline-none"
                />
                {score && (
                  <p className="text-xs text-slate-300">
                    Expected statutory due date: {formatDisplayDate(scenario.expectedPas6DueDate)} ({scenario.expectedPas6DueDate}).
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {stageIdx === 3 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">{scenario.dematFormCheck.prompt}</h4>
            {shuffleWithSeed(scenario.dematFormCheck.options, `${scenario.id}:dematFormCheck`).map((opt) => {
              const picked = dematChoiceId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(score)}
                  onClick={() => setDematChoiceId(opt.id)}
                  className={`w-full rounded-lg border p-4 text-left text-sm ${
                    picked
                      ? 'border-violet-400 bg-violet-400/10 text-white'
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
              <h4 className="text-base font-semibold text-white">
                {scenario.publicOfferDematCheck.prompt}
              </h4>
              {shuffleWithSeed(scenario.publicOfferDematCheck.options, `${scenario.id}:publicOfferDematCheck`).map((opt) => {
                const picked = publicDematChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(score)}
                    onClick={() => setPublicDematChoiceId(opt.id)}
                    className={`w-full rounded-lg border p-3.5 text-left text-sm ${
                      picked
                        ? 'border-violet-400 bg-violet-400/10 text-white'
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
                          ? 'border-violet-400 bg-violet-400/10'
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
                          active ? 'border-violet-400 bg-violet-400 text-[#090F1D]' : 'border-slate-600'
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
                          ? 'border-violet-400 bg-violet-400 text-[#090F1D]'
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
                          ? 'CH3.12 Passed — Demat Compliance Logged'
                          : 'CH3.12 Did Not Pass — Demat Defect Flags Logged'}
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
                      ['Small-Co Check', score.smallCompanyExemption, score.notes.smallCompanyExemption],
                      ['PAS-6 Timing', score.pas6Timing, score.notes.pas6Timing],
                      ['Demat Form', score.dematForm, score.notes.dematForm],
                      ['Public Offer Demat', score.publicOfferDemat, score.notes.publicOfferDemat],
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
          <span>{stageIdx > 0 ? 'Previous Stage' : 'All CH3.12 Scenarios'}</span>
        </button>

        {stageIdx < 5 ? (
          <button
            type="button"
            onClick={() => setStageIdx(stageIdx + 1)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-violet-300"
          >
            <span>Next: {STAGES[stageIdx + 1].label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : !score ? (
          <button
            type="button"
            onClick={handleEvaluate}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-400 px-5 text-xs font-semibold text-[#090F1D] hover:bg-violet-300"
          >
            <span>Submit CH3.12 Assessment</span>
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
