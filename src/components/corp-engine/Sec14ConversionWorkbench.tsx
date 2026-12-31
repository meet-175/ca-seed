import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Scale,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import type {
  CompanyLedger,
  CorpRole,
  LedgerMutation,
} from '../../types/corp/companyLedger';
import {
  SEC14_DECISIONS,
  SEC14_SCENARIO_META,
  SEC14_WORKFLOW_STAGES,
} from '../../data/corp/sec14Conversion';
import { shuffleWithSeed } from './optionShuffle';
import {
  SEC14_LAW_REFERENCES,
  SEC14_VERIFY_ITEMS,
} from '../../data/corp/lawReferences.sec14';
import {
  buildSec14ConversionMutations,
  computeConvertedCin,
  computeDeterministicInc27Srn,
  evaluateConversionUnlockCascade,
} from './ConversionUnlockCascade';
import type { SecWiseHandoffArtifact, SecWiseRole, SecWiseRoleAttempt } from '../../data/corp/secwise/types';
import {
  countDualRoleProgress,
  loadLabDualRoleState,
  persistLabDualRoleState,
  recordLabBmCompletion,
  recordLabCmCompletion,
} from '../../data/corp/dualRole/types';
import {
  SEC14_DUAL_ROLE_SPECS,
  SEC14_DUAL_ROLE_STORAGE_KEY,
} from '../../data/corp/dualRole/sec14DualRole';
import {
  DualRoleBmPanel,
  DualRoleHandoffSaveBar,
  DualRoleLabBanner,
} from './dualRole/DualRoleLabBanner';

export interface Sec14ConversionWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onOpenChapter3?: () => void;
  onOpenLedger?: () => void;
  onOpenFilingDesk?: (formId: string) => void;
  onExit: () => void;
}

type WorkbenchTab = 'briefing' | 'decisions' | 'execute' | 'checklist';

export const Sec14ConversionWorkbench: React.FC<Sec14ConversionWorkbenchProps> = ({
  ledger,
  role,
  onCommitMutations,
  onOpenChapter3,
  onOpenLedger,
  onOpenFilingDesk,
  onExit,
}) => {
  const isAlreadyPublic = ledger.identity.type === 'Public';
  const [tab, setTab] = useState<WorkbenchTab>(isAlreadyPublic ? 'checklist' : 'briefing');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [eventDate, setEventDate] = useState<string>(
    ledger.identity.conversionDate ?? ledger.referenceDate ?? SEC14_SCENARIO_META.defaultEventDate
  );
  const [justConvertedInfo, setJustConvertedInfo] = useState<{
    srn: string;
    cin: string;
    dueDate: string;
  } | null>(null);
  const [dualRoleState, setDualRoleState] = useState(() =>
    loadLabDualRoleState(SEC14_DUAL_ROLE_STORAGE_KEY)
  );
  const [activeRole, setActiveRole] = useState<SecWiseRole>(role === 'BM' ? 'BM' : 'CM');

  const sec14Spec = SEC14_DUAL_ROLE_SPECS[0];
  const progress = countDualRoleProgress(
    dualRoleState,
    SEC14_DUAL_ROLE_SPECS.map((s) => s.scenarioId)
  );

  const handleChangeRole = (next: SecWiseRole) => {
    setActiveRole(next);
    setDualRoleState((prev) => {
      const updated = { ...prev, currentRole: next };
      persistLabDualRoleState(SEC14_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveCm = (scenarioId: string, artifact: SecWiseHandoffArtifact) => {
    const attempt: SecWiseRoleAttempt = {
      score: Math.max(decisionScore, 0),
      rubrics: [20, 20, 20, 20, 20],
      decisions: Object.values(answers),
      completedAt: new Date().toISOString(),
    };
    setDualRoleState((prev) => {
      const updated = recordLabCmCompletion(prev, scenarioId, attempt, artifact);
      persistLabDualRoleState(SEC14_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const handleSaveBm = (scenarioId: string, attempt: SecWiseRoleAttempt) => {
    setDualRoleState((prev) => {
      const updated = recordLabBmCompletion(prev, scenarioId, attempt);
      persistLabDualRoleState(SEC14_DUAL_ROLE_STORAGE_KEY, updated);
      return updated;
    });
  };

  const cascade = useMemo(() => evaluateConversionUnlockCascade(ledger), [ledger]);
  const previewCin = useMemo(() => computeConvertedCin(ledger.identity.cin), [ledger.identity.cin]);
  const previewSrn = useMemo(
    () => computeDeterministicInc27Srn(eventDate, previewCin),
    [eventDate, previewCin]
  );
  const inc27Record = useMemo(
    () =>
      ledger.filings.find(
        (f) => f.form === 'INC-27' && f.relatedModuleId === 'sec14-conversion'
      ) ?? ledger.filings.find((f) => f.form === 'INC-27'),
    [ledger.filings]
  );
  const mgt14Sec14Record = useMemo(
    () =>
      ledger.filings.find(
        (f) => f.form === 'MGT-14' && f.relatedModuleId === 'sec14-conversion'
      ),
    [ledger.filings]
  );
  const inc27Filed = inc27Record?.status === 'filed';

  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () =>
      SEC14_DECISIONS.filter((d) => {
        const chosen = answers[d.id];
        return d.options.some((o) => o.id === chosen && o.isCorrect);
      }).length,
    [answers]
  );
  const decisionScore = Math.round((correctCount / SEC14_DECISIONS.length) * 100);
  const canExecute = answeredCount === SEC14_DECISIONS.length && !isAlreadyPublic;

  const handleSelectOption = (decisionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [decisionId]: optionId }));
  };

  const handleExecuteConversion = () => {
    const built = buildSec14ConversionMutations(ledger, {
      actorRole: role,
      eventDate,
      decisionScore,
      passedCount: correctCount,
    });
    onCommitMutations(built.mutations);
    setJustConvertedInfo({
      srn: built.srn,
      cin: built.convertedCin,
      dueDate: built.dueDate,
    });
    setTab('checklist');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="font-semibold text-[#E7C878]">{SEC14_SCENARIO_META.code}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  isAlreadyPublic
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/15 text-amber-200 border border-amber-500/40'
                }`}
              >
                {isAlreadyPublic ? 'Converted · Public (LTD)' : 'Pre-Conversion · Private (PTC)'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-white">
              {SEC14_SCENARIO_META.title}
            </h1>
            <p className="text-sm text-slate-300">{SEC14_SCENARIO_META.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center sm:min-w-[220px]">
            <div className="rounded-xl border border-[#22314B] bg-[#090F1D] px-3 py-2.5">
              <div className="font-mono text-lg font-bold text-[#E7C878] tabular-nums">
                {answeredCount}/{SEC14_DECISIONS.length}
              </div>
              <div className="text-[11px] text-slate-400">Answered</div>
            </div>
            <div className="rounded-xl border border-[#22314B] bg-[#090F1D] px-3 py-2.5">
              <div className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
                {correctCount}/{SEC14_DECISIONS.length}
              </div>
              <div className="text-[11px] text-slate-400">Accurate</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (CM Path) */}
        {activeRole === 'CM' && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#22314B] pt-4">
            {(
              [
                { id: 'briefing', label: '1. Briefing & Workflow', icon: Building2 },
                {
                  id: 'decisions',
                  label: `2. 10 Decisions (${answeredCount}/10)`,
                  icon: Scale,
                },
                {
                  id: 'execute',
                  label: isAlreadyPublic ? '3. Conversion Record' : '3. Execute INC-27',
                  icon: FileCheck2,
                },
                {
                  id: 'checklist',
                  label: `4. Post-Conversion Cascade (${cascade.unlockedCount} Unlocked)`,
                  icon: ClipboardCheck,
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#D4A448] bg-[#D4A448]/15 text-[#E7C878]'
                      : 'border-[#22314B] bg-[#090F1D] text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <DualRoleLabBanner
        labTitle="Sec. 14 Conversion"
        activeRole={activeRole}
        cmDone={progress.cmDone}
        bmDone={progress.bmDone}
        totalScenarios={progress.total}
        onChangeRole={handleChangeRole}
      />

      {activeRole === 'BM' ? (
        <DualRoleBmPanel
          key={sec14Spec.scenarioId}
          spec={sec14Spec}
          moduleState={dualRoleState.scenarios[sec14Spec.scenarioId]}
          onSaveBm={handleSaveBm}
          onSwitchToCm={() => handleChangeRole('CM')}
        />
      ) : (
        <>
          {/* TAB 1: BRIEFING & WORKFLOW */}
          {tab === 'briefing' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <section className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-semibold text-white">Conversion Mandate</h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {SEC14_SCENARIO_META.briefing}
              </p>
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-3.5 text-xs text-amber-100 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>{SEC14_VERIFY_ITEMS.length} statutory items flagged for cross-check:</strong>{' '}
                  {SEC14_VERIFY_ITEMS.map((i) => i.citation).join(', ')}. Review their exact source notes below before locking statutory positions.
                </span>
              </div>
            </section>

            <section className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-4">
              <h2 className="text-base font-semibold text-white">
                8-Stage Sec. 14 Conversion Workflow
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {SEC14_WORKFLOW_STAGES.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl border border-[#22314B] bg-[#090F1D] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#E7C878] font-semibold">
                        STEP {st.step}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          st.status === 'VERIFY'
                            ? 'bg-amber-500/20 text-amber-200'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-white">{st.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{st.detail}</p>
                    <div className="text-[11px] font-mono text-slate-500">{st.citation}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-3">
              <h2 className="text-base font-semibold text-white">
                Legal Reference Register ({SEC14_LAW_REFERENCES.length})
              </h2>
              <div className="space-y-2.5">
                {SEC14_LAW_REFERENCES.map((ref) => (
                  <div
                    key={ref.id}
                    className="rounded-xl border border-[#22314B] bg-[#090F1D] p-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-[#E7C878]">
                        {ref.citation} · {ref.actOrRules}
                      </span>
                      <div className="flex items-center gap-2 text-[10px] font-mono">
                        <span className="text-slate-400">Eff: {ref.effectiveFrom}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-semibold ${
                            ref.status === 'VERIFY'
                              ? 'bg-amber-500/20 text-amber-200'
                              : 'bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          {ref.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-white">{ref.title}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{ref.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Rail: Snapshot */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 space-y-4">
              <h3 className="text-sm font-semibold text-white">Live Ledger Snapshot</h3>
              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Company Name</dt>
                  <dd className="text-right font-medium text-white">{ledger.identity.name}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Type</dt>
                  <dd className="font-mono font-semibold text-[#E7C878]">
                    {ledger.identity.type}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">CIN</dt>
                  <dd className="font-mono text-slate-200">{ledger.identity.cin}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Paid-up Capital</dt>
                  <dd className="font-mono text-white tabular-nums">
                    ₹{cascade.metrics.paidUpCr} Cr
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Annual Turnover</dt>
                  <dd className="font-mono text-white tabular-nums">
                    ₹{cascade.metrics.turnoverCr} Cr
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Borrowings / Debt</dt>
                  <dd className="font-mono text-white tabular-nums">
                    ₹{cascade.metrics.borrowingsCr} Cr
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#22314B] pb-2">
                  <dt className="text-slate-400">Active Directors</dt>
                  <dd className="font-mono text-white tabular-nums">
                    {cascade.metrics.activeDirectorsCount}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-400">AOA Pvt Clauses</dt>
                  <dd className="font-mono text-slate-200">
                    {ledger.constitution.aoa.privateCompanyRestrictions ? 'Present' : 'Deleted'}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setTab('decisions')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A448] px-4 py-2.5 text-sm font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors"
              >
                <span>Start 10 Decisions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: 10-DECISION ASSESSMENT */}
      {tab === 'decisions' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-300">
              Complete all 10 statutory decisions to unlock the{' '}
              <span className="font-mono text-[#E7C878]">INC-27</span> conversion execution step.
            </span>
            <span className="font-mono font-semibold text-emerald-300 tabular-nums">
              Score: {decisionScore}% ({correctCount}/{SEC14_DECISIONS.length})
            </span>
          </div>

          <div className="space-y-4">
            {SEC14_DECISIONS.map((dec) => {
              const selectedId = answers[dec.id];
              const selectedOpt = dec.options.find((o) => o.id === selectedId);
              return (
                <section
                  key={dec.id}
                  className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#D4A448]/15 px-2 py-0.5 font-semibold text-[#E7C878]">
                        D{dec.stepNumber}
                      </span>
                      <span className="text-slate-400">{dec.stage}</span>
                    </div>
                    {selectedId && dec.verifyBadge && (
                      <span className="rounded bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                        {dec.verifyBadge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-white">{dec.title}</h3>
                    <p className="text-sm text-slate-300">{dec.prompt}</p>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {shuffleWithSeed(dec.options, `sec14:${dec.id}`).map((opt) => {
                      const isChosen = selectedId === opt.id;
                      let stateCls =
                        'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-[#D4A448]/60';
                      if (isChosen) {
                        stateCls = opt.isCorrect
                          ? 'border-emerald-500 bg-emerald-950/40 text-emerald-100'
                          : 'border-rose-500 bg-rose-950/40 text-rose-100';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(dec.id, opt.id)}
                          className={`rounded-xl border p-3.5 text-left text-xs leading-relaxed transition-colors ${stateCls}`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOpt && (
                    <div
                      className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                        selectedOpt.isCorrect
                          ? 'border-emerald-500/30 bg-emerald-950/25 text-emerald-200'
                          : 'border-rose-500/30 bg-rose-950/25 text-rose-200'
                      }`}
                    >
                      {selectedOpt.feedback}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setTab('execute')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4A448] px-5 py-2.5 text-sm font-semibold text-[#090F1D] hover:bg-[#E7C878] transition-colors"
            >
              <span>Proceed to Execute INC-27</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: EXECUTE CONVERSION */}
      {tab === 'execute' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-white">
              {isAlreadyPublic
                ? 'Conversion Completed on Ledger'
                : 'Execute Sec. 14 Conversion & Log INC-27'}
            </h2>

            {!isAlreadyPublic ? (
              <>
                <p className="text-xs leading-relaxed text-slate-300">
                  Executing this conversion records the EGM Special Resolution under Sec. 14(1), queues Form{' '}
                  <span className="font-mono text-[#E7C878]">INC-27</span> (60d Rule 33(1)) and{' '}
                  <span className="font-mono text-[#E7C878]">MGT-14</span> (30d Sec. 117(3)) as <strong>due</strong> in the Filing Desk, updates{' '}
                  <span className="font-mono text-white">identity.type</span> to{' '}
                  <span className="font-mono text-emerald-300">Public</span>, switches CIN from{' '}
                  <span className="font-mono">PTC</span> to <span className="font-mono">LTD</span>, deletes all three Sec. 2(68) clauses from AOA, and appends entries to Members, Directors, and Charges registers.
                </p>

                <div className="space-y-2">
                  <label
                    htmlFor="sec14-event-date"
                    className="block text-xs font-medium text-slate-300"
                  >
                    EGM / Special Resolution &amp; Conversion Date
                  </label>
                  <input
                    id="sec14-event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 py-2 text-sm text-white focus:border-[#D4A448] focus:outline-none"
                  />
                </div>

                {answeredCount < SEC14_DECISIONS.length && (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-3 text-xs text-amber-200">
                    Answer all 10 decisions first ({SEC14_DECISIONS.length - answeredCount} remaining) before committing the conversion.
                  </div>
                )}

                <button
                  type="button"
                  disabled={!canExecute}
                  onClick={handleExecuteConversion}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    canExecute
                      ? 'bg-emerald-500 text-[#042F2E] hover:bg-emerald-400'
                      : 'cursor-not-allowed bg-slate-800 text-slate-500'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Execute Sec. 14 Conversion (INC-27)</span>
                </button>
              </>
            ) : (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-4 space-y-2 text-xs text-emerald-100">
                <div className="flex items-center gap-2 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Fresh Certificate of Incorporation Recorded</span>
                </div>
                <p>
                  Company Name: <strong>{ledger.identity.name}</strong>
                </p>
                <p className="font-mono">
                  CIN: {ledger.identity.cin} · Ref: {ledger.identity.conversionRef ?? justConvertedInfo?.srn ?? 'INC-27'}
                </p>
                <p className="font-mono">
                  Conversion Date: {ledger.identity.conversionDate ?? eventDate}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setTab('checklist')}
                    className="rounded-lg bg-emerald-500 px-3 py-1.5 font-semibold text-[#042F2E] hover:bg-emerald-400"
                  >
                    View Unlock Cascade
                  </button>
                  {onOpenLedger && (
                    <button
                      type="button"
                      onClick={onOpenLedger}
                      className="rounded-lg border border-emerald-500/40 px-3 py-1.5 font-semibold text-emerald-200 hover:bg-emerald-900/40"
                    >
                      Inspect Updated Ledger
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6 space-y-3">
            <h2 className="text-base font-semibold text-white">Pre- vs Post-Conversion Preview</h2>
            <div className="space-y-2 text-xs">
              {[
                {
                  label: 'Entity Name',
                  before: 'Aarav Technologies Private Limited',
                  after: 'Aarav Technologies Limited',
                },
                {
                  label: 'Company Type',
                  before: 'Pvt',
                  after: 'Public',
                },
                {
                  label: 'CIN Code',
                  before: ledger.identity.cin,
                  after: previewCin,
                },
                {
                  label: 'Sec. 2(68) AOA Clauses',
                  before: 'Present (3 restrictions)',
                  after: 'Deleted via Sec. 14(1) SR',
                },
                {
                  label: 'Filing Reference',
                  before: '—',
                  after: `INC-27:${previewSrn}`,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-[#22314B] bg-[#090F1D] p-3 grid grid-cols-1 sm:grid-cols-3 gap-1.5"
                >
                  <span className="font-medium text-slate-400">{row.label}</span>
                  <span className="font-mono text-slate-300">{row.before}</span>
                  <span className="font-mono font-semibold text-emerald-300">{row.after}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-amber-200/90">
              Note: INC-27 (60d Rule 33(1)) and MGT-14 (30d Sec. 117(3)) are queued as due in the MCA Filing Desk — complete the INC-27 walkthrough there to record your SRN and finish the conversion.
            </p>
          </section>
        </div>
      )}

      {/* TAB 4: POST-CONVERSION COMPLIANCE CHECKLIST & CASCADE */}
      {tab === 'checklist' && (
        <div className="space-y-5">
          {isAlreadyPublic && (
            inc27Filed ? (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-100">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Conversion complete</strong> — <strong>Aarav Technologies Limited</strong> (
                    <span className="font-mono">{ledger.identity.cin}</span>) · Filed{' '}
                    <span className="font-mono">INC-27:{inc27Record?.srn ?? ledger.identity.conversionRef}</span>.
                    Conversion effective — Chapter III PA3–PA10 unlocked.
                  </span>
                </div>
                {onOpenChapter3 && (
                  <button
                    type="button"
                    onClick={onOpenChapter3}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-semibold text-[#042F2E] hover:bg-emerald-400"
                  >
                    <span>Explore Chapter III PA3–PA10</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="rounded-xl border border-amber-500/45 bg-amber-950/30 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-100">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="h-5 w-5 text-amber-300 shrink-0" aria-hidden="true" />
                    <span>
                      <strong>
                        INC-27 filing pending — due by {inc27Record?.dueDate ?? justConvertedInfo?.dueDate ?? 'TBD'}. File now to complete the conversion.
                      </strong>
                      {mgt14Sec14Record && mgt14Sec14Record.status !== 'filed' && (
                        <>
                          {' '}· <span className="font-mono text-amber-200">MGT-14</span> (Sec. 117(3)) due by{' '}
                          <span className="font-mono">{mgt14Sec14Record.dueDate}</span>.
                        </>
                      )}
                    </span>
                  </div>
                  {onOpenFilingDesk && (
                    <button
                      type="button"
                      onClick={() => onOpenFilingDesk('inc-27')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4A448] px-3.5 py-2 font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
                    >
                      <span>File INC-27 →</span>
                    </button>
                  )}
                </div>
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-100">
                  <div className="flex items-center gap-2">
                    <Unlock className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>Conversion effective — Chapter III PA3–PA10 unlocked.</span>
                  </div>
                  {onOpenChapter3 && (
                    <button
                      type="button"
                      onClick={onOpenChapter3}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 px-3 py-1 font-semibold text-emerald-200 hover:bg-emerald-900/40"
                    >
                      <span>Explore Chapter III PA3–PA10</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
              <div className="font-mono text-2xl font-bold text-emerald-300 tabular-nums">
                {cascade.unlockedCount}
              </div>
              <div className="text-xs text-slate-400">Active / Unlocked Provisions</div>
            </div>
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
              <div className="font-mono text-2xl font-bold text-sky-300 tabular-nums">
                {cascade.thresholdGatedCount}
              </div>
              <div className="text-xs text-slate-400">Threshold-Gated (Next to Cross)</div>
            </div>
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
              <div className="font-mono text-2xl font-bold text-amber-300 tabular-nums">
                {cascade.verifyCount}
              </div>
              <div className="text-xs text-slate-400">Checklist Items for Cross-Check</div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {cascade.items.map((item) => {
              const Icon =
                item.category === 'unlocked'
                  ? Unlock
                  : item.category === 'locked'
                    ? Lock
                    : Scale;
              const badgeCls =
                item.category === 'unlocked'
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : item.category === 'locked'
                    ? 'bg-slate-700/40 text-slate-300 border-slate-600/40'
                    : 'bg-sky-500/15 text-sky-200 border-sky-500/30';
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#E7C878] shrink-0" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    </div>
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-mono font-semibold whitespace-nowrap ${badgeCls}`}>
                      {item.statusLabel}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">{item.citation}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                  {item.nextThreshold && (
                    <div className="text-[11px] text-sky-200 bg-sky-950/30 border border-sky-500/20 rounded-lg px-2.5 py-1.5">
                      Next threshold: {item.nextThreshold}
                    </div>
                  )}
                  {item.verifyFlag && (
                    <div className="text-[11px] text-amber-200 bg-amber-950/30 border border-amber-500/25 rounded-lg px-2.5 py-1.5">
                      {item.verifyFlag}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

          <DualRoleHandoffSaveBar
            spec={sec14Spec}
            moduleState={dualRoleState.scenarios[sec14Spec.scenarioId]}
            onSaveCm={handleSaveCm}
            onSwitchToBm={() => handleChangeRole('BM')}
          />
        </>
      )}
    </div>
  );
};
