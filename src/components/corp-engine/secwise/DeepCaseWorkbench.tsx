import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileEdit,
  FileText,
  FolderOpen,
  Gavel,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type {
  SecWiseCatalogueEntry,
  SecWiseDecision,
  SecWiseHandoffArtifact,
  SecWiseLawReference,
  SecWiseRole,
  SecWiseRoleAttempt,
  SecWiseStorageState,
} from '../../../data/corp/secwise/types';
import {
  SECWISE_BM_RUBRIC_LABELS,
  SECWISE_CM_RUBRIC_LABELS,
  SECWISE_NO_CM_BANNER,
} from '../../../data/corp/secwise/types';
import type { DeepCaseModule } from '../../../data/corp/caFinal/types';
import { PASS_RUBRIC_MIN, PASS_TOTAL_THRESHOLD } from '../ScoringEngine';
import { optionDisplayLetter, shuffleWithSeed } from '../optionShuffle';
import {
  getSecWiseModuleState,
  loadSecWiseState,
  recordSecWiseBmCompletion,
  recordSecWiseCmCompletion,
} from './SecWiseStore';

type StageKey = 'data_room' | 'calculator' | 'decisions' | 'drafting' | 'handoff' | 'filings';

const STAGE_TABS: { id: StageKey; label: string; short: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'data_room', label: '1. Data Room', short: 'Exhibits', Icon: FolderOpen },
  { id: 'calculator', label: '2. Calculator', short: 'Math Gate', Icon: Calculator },
  { id: 'decisions', label: '3. Decisions', short: 'Statutes', Icon: Scale },
  { id: 'drafting', label: '4. Drafting', short: 'Redline', Icon: FileEdit },
  { id: 'handoff', label: '5. Handoff & Pushback', short: 'Challenge', Icon: ShieldAlert },
  { id: 'filings', label: '6. Filings & Debrief', short: 'Case Law', Icon: Gavel },
];

function scoreDecisions(decisions: SecWiseDecision[], answers: Record<string, string>) {
  const total = decisions.length;
  const correctCount = decisions.filter((d) =>
    d.options.some((o) => o.id === answers[d.id] && o.isCorrect)
  ).length;
  const pct = total > 0 ? correctCount / total : 0;
  const val = Math.round(pct * 20);
  const rubrics = [val, val, val, val, val];
  const score = rubrics.reduce((a, b) => a + b, 0);
  const passed = score >= PASS_TOTAL_THRESHOLD && rubrics.every((r) => r >= PASS_RUBRIC_MIN);
  return { correctCount, total, rubrics, score, passed };
}

export interface DeepCaseWorkbenchProps {
  module: DeepCaseModule;
  moduleState: ReturnType<typeof getSecWiseModuleState>;
  backLabel?: string;
  onSaveCm: (moduleId: string, attempt: SecWiseRoleAttempt, artifact: SecWiseHandoffArtifact) => void;
  onSaveBm: (moduleId: string, attempt: SecWiseRoleAttempt) => void;
  onBack: () => void;
}

export const DeepCaseWorkbench: React.FC<DeepCaseWorkbenchProps> = ({
  module,
  moduleState,
  backLabel = 'Back to Chapter XI Index',
  onSaveCm,
  onSaveBm,
  onBack,
}) => {
  const cmCompleted = Boolean(moduleState.handoff?.cmCompleted && moduleState.cm);
  // Mandatory rule: default to CM whenever cmCompleted is false.
  const [selectedRole, setSelectedRole] = useState<SecWiseRole>('CM');
  const [stage, setStage] = useState<StageKey>('data_room');
  const [calcInputs, setCalcInputs] = useState<Record<string, string>>({});
  const [calcChecked, setCalcChecked] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [draftText, setDraftText] = useState('');
  const [challengePick, setChallengePick] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const isCM = selectedRole === 'CM';

  const activeDecisions = useMemo<SecWiseDecision[]>(() => {
    if (selectedRole === 'CM') return module.cmPath.decisions;
    if (cmCompleted) return module.bmPath.decisions;
    return [module.bmPath.standaloneDecision, ...module.bmPath.decisions.slice(1)];
  }, [selectedRole, cmCompleted, module]);

  const draftMatches = useMemo(() => {
    const lower = draftText.toLowerCase();
    return module.draftingTask.requiredKeywords.map((kw) => ({
      kw,
      hit: lower.includes(kw.toLowerCase()),
    }));
  }, [draftText, module.draftingTask.requiredKeywords]);

  const draftScorePct = useMemo(() => {
    const hits = draftMatches.filter((m) => m.hit).length;
    return draftMatches.length > 0 ? Math.round((hits / draftMatches.length) * 100) : 0;
  }, [draftMatches]);

  const allAnswered = activeDecisions.length > 0 && activeDecisions.every((d) => Boolean(answers[d.id]));
  const result = scoreDecisions(activeDecisions, answers);
  const rubricLabels = isCM ? SECWISE_CM_RUBRIC_LABELS : SECWISE_BM_RUBRIC_LABELS;

  const handleChooseRole = (nextRole: SecWiseRole) => {
    setSelectedRole(nextRole);
    setAnswers({});
    setSubmitted(false);
    setChallengePick('');
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const attempt: SecWiseRoleAttempt = {
      score: result.score,
      rubrics: result.rubrics,
      decisions: activeDecisions.map((d) => answers[d.id] ?? ''),
      completedAt: new Date().toISOString(),
    };
    if (selectedRole === 'CM') {
      onSaveCm(module.id, attempt, module.cmPath.handoffArtifact);
    } else {
      onSaveBm(module.id, attempt);
    }
    setStage('filings');
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header & Role Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <button
            type="button"
            onClick={onBack}
            className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">
            {module.id.toUpperCase()} · {module.section} · {module.estimatedMinutes} min Dual-Role Simulation
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">{module.title}</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            {module.companyProfile.name} · {module.companyProfile.entityType} ·{' '}
            <span className="text-[#7DD3FC]">{module.companyProfile.primaryMechanic}</span>
          </p>
        </div>

        <div
          role="group"
          aria-label="Switch simulation role"
          className="inline-flex items-center rounded-lg border border-[#22314B] bg-[#0B1220] p-1 shrink-0"
        >
          <button
            type="button"
            onClick={() => handleChooseRole('CM')}
            data-testid="deepcase-pick-cm"
            className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold cursor-pointer transition-colors ${
              isCM ? 'bg-[#D4A448] text-[#090F1D]' : 'text-slate-300 hover:text-white'
            }`}
          >
            CM Path
          </button>
          <button
            type="button"
            onClick={() => handleChooseRole('BM')}
            data-testid="deepcase-pick-bm"
            className={`min-h-[36px] rounded-md px-3.5 text-xs font-semibold cursor-pointer transition-colors ${
              !isCM ? 'bg-[#38BDF8] text-[#082F49]' : 'text-slate-300 hover:text-white'
            }`}
          >
            BM Path
          </button>
        </div>
      </div>

      {/* Warning banner ONLY when explicitly in BM without CM completed */}
      {selectedRole === 'BM' && !cmCompleted && (
        <div
          role="alert"
          data-testid="deepcase-no-cm-banner"
          className="rounded-xl border border-amber-400/50 bg-amber-950/30 px-4 py-3 text-sm text-amber-100 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 flex-1 min-w-[220px]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300 mt-1" aria-hidden="true" />
            <span>{SECWISE_NO_CM_BANNER}</span>
          </div>
          <button
            type="button"
            onClick={() => handleChooseRole('CM')}
            className="shrink-0 min-h-[34px] rounded-lg bg-[#D4A448] px-3.5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
          >
            Switch to CM Now
          </button>
        </div>
      )}

      {/* Company Profile + Cross-Links Strip */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 rounded-xl border border-[#22314B] bg-[#0B1220] p-4 text-xs">
        <div>
          <span className="block text-slate-400">Paid-up / Turnover</span>
          <span className="font-mono font-semibold text-slate-200">
            {module.companyProfile.paidUpCapital} / {module.companyProfile.turnover}
          </span>
        </div>
        <div>
          <span className="block text-slate-400">Borrowings / Status</span>
          <span className="font-mono font-semibold text-slate-200">
            {module.companyProfile.borrowings} · {module.companyProfile.listingStatus}
          </span>
        </div>
        <div>
          <span className="block text-slate-400">Companies Act Cross-Links</span>
          <span className="font-mono text-[#E7C878]">
            {module.crossLinks.companiesActChapters.join(', ')}
          </span>
        </div>
        <div>
          <span className="block text-slate-400">Allied Law Links</span>
          <span className="font-mono text-[#7DD3FC]">
            {module.crossLinks.alliedLaws.join(', ')}
          </span>
        </div>
      </div>

      {/* 6-Stage Real-World Practitioner Stepper */}
      <nav aria-label="Six-stage simulation steps" className="overflow-x-auto">
        <div role="tablist" className="flex items-center gap-1.5 min-w-max">
          {STAGE_TABS.map(({ id, label, Icon }) => {
            const active = stage === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`deepcase-stage-${id}`}
                onClick={() => setStage(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#D4A448] text-[#090F1D]'
                    : 'border border-[#22314B] bg-[#0F1829] text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* STAGE 1 — DATA ROOM & MESSY EXHIBITS */}
      {stage === 'data_room' && (
        <div className="space-y-4" data-testid="deepcase-panel-data_room">
          <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E7C878]">
              {isCM ? 'CM Role Briefing' : 'BM Role Briefing'}
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
              {isCM ? module.cmPath.briefing : module.bmPath.briefing}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {module.exhibits.map((ex) => (
              <article
                key={ex.id}
                className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#E7C878]">
                    {ex.code} · {ex.tag}
                  </span>
                  <span className="text-slate-400">{ex.date}</span>
                </div>
                <h3 className="text-sm font-semibold text-white">{ex.title}</h3>
                <p className="text-xs text-slate-400">Source: {ex.source}</p>
                <p className="text-sm leading-relaxed text-slate-200">{ex.body}</p>
                <p className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3 py-2 text-xs leading-relaxed text-amber-200">
                  <strong>Red-flag clue:</strong> {ex.contradictionHint}
                </p>
              </article>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('calculator')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
            >
              <span>Proceed to Calculator Gate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2 — QUANTITATIVE / STATUTORY CALCULATOR GATE */}
      {stage === 'calculator' && (
        <div className="space-y-4" data-testid="deepcase-panel-calculator">
          {module.calculators.map((calc) => {
            const raw = calcInputs[calc.id] ?? '';
            const num = Number(raw);
            const checked = Boolean(calcChecked[calc.id]);
            const tol = calc.tolerance ?? 0.01;
            const ok = raw.trim() !== '' && Number.isFinite(num) && Math.abs(num - calc.expectedValue) <= tol;
            return (
              <div
                key={calc.id}
                className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#E7C878]">{calc.title}</span>
                  <span className="text-slate-400">{calc.citation}</span>
                </div>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-200">{calc.prompt}</p>
                <p className="text-xs text-slate-300">Formula Hint: {calc.formulaHint}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="number"
                    step="any"
                    value={raw}
                    onChange={(e) => {
                      setCalcInputs((prev) => ({ ...prev, [calc.id]: e.target.value }));
                      setCalcChecked((prev) => ({ ...prev, [calc.id]: false }));
                    }}
                    placeholder={`Enter numeric answer (${calc.unit})`}
                    className="w-56 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#D4A448] focus:outline-none"
                  />
                  <span className="font-mono text-xs text-slate-300">{calc.unit}</span>
                  <button
                    type="button"
                    onClick={() => setCalcChecked((prev) => ({ ...prev, [calc.id]: true }))}
                    className="min-h-[38px] rounded-lg bg-[#38BDF8] px-4 text-xs font-semibold text-[#082F49] hover:bg-[#7DD3FC] cursor-pointer"
                  >
                    Verify Calculation
                  </button>
                </div>
                {checked && (
                  <div
                    className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
                      ok
                        ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100'
                        : 'border-amber-500/40 bg-amber-950/25 text-amber-100'
                    }`}
                  >
                    <strong>
                      {ok
                        ? `Correct (${calc.expectedValue} ${calc.unit}).`
                        : `Expected ${calc.expectedValue} ${calc.unit}.`}
                    </strong>{' '}
                    {calc.explanation}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('decisions')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
            >
              <span>Proceed to Statutory Decisions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3 — MULTI-STEP STATUTORY DECISIONS */}
      {stage === 'decisions' && (
        <div className="space-y-5" data-testid="deepcase-panel-decisions">
          {!isCM && cmCompleted && moduleState.handoff?.artifact && (
            <div
              data-testid="deepcase-handoff-artifact"
              className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>CM Handoff Artifact ({moduleState.handoff.artifact.type})</span>
                </span>
                <span className="text-emerald-200">CM Score: {moduleState.cm?.score ?? 0}/100</span>
              </div>
              <h4 className="text-sm font-semibold text-white">{moduleState.handoff.artifact.title}</h4>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
                {moduleState.handoff.artifact.content}
              </p>
            </div>
          )}

          {activeDecisions.map((decision, idx) => {
            const pickedId = answers[decision.id];
            return (
              <div
                key={decision.id}
                className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#E7C878]">
                      {selectedRole} Decision {idx + 1} of {activeDecisions.length}
                    </span>
                    {decision.isHandoffCheck && (
                      <span className="rounded border border-emerald-400/50 bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-200">
                        HANDOFF CHECK
                      </span>
                    )}
                    <span className="text-slate-400">
                      Citations: {decision.requiredCitations.join(', ')}
                    </span>
                  </div>
                  <p className="max-w-3xl text-sm font-medium leading-relaxed text-white">
                    {decision.prompt}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {shuffleWithSeed(decision.options, `${module.id}:${decision.id}`).map((opt, optIdx) => {
                    const selected = pickedId === opt.id;
                    let cls = 'border-[#22314B] bg-[#0B1220] text-slate-200 hover:border-slate-400';
                    if (submitted && opt.isCorrect) {
                      cls = 'border-emerald-500/60 bg-emerald-950/30 text-emerald-100';
                    } else if (submitted && selected && !opt.isCorrect) {
                      cls = 'border-red-500/60 bg-red-950/30 text-red-100';
                    } else if (selected) {
                      cls = 'border-[#D4A448] bg-[#D4A448]/15 text-white';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [decision.id]: opt.id }))}
                        className={`text-left rounded-lg border p-4 text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono text-xs font-bold uppercase text-slate-400 shrink-0">
                            {optionDisplayLetter(optIdx)}.
                          </span>
                          <div className="space-y-1">
                            <p>{opt.label}</p>
                            {submitted && (selected || opt.isCorrect) && (
                              <p className="pt-1 text-xs leading-relaxed opacity-95">
                                <span className="font-mono font-semibold">{opt.citation}:</span>{' '}
                                {opt.feedback}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22314B] bg-[#0B1220] p-4">
            <span className="font-mono text-xs text-slate-300">
              Answered: {Object.keys(answers).length}/{activeDecisions.length}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStage('drafting')}
                className="min-h-[40px] rounded-lg border border-[#22314B] bg-[#0F1829] px-4 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
              >
                Next: Drafting →
              </button>
              <button
                type="button"
                disabled={!allAnswered || submitted}
                onClick={handleSubmit}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Submit {isCM ? 'CM Path & Create Handoff' : 'BM Review'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 4 — DOCUMENT DRAFTING & CLAUSE REDLINING */}
      {stage === 'drafting' && (
        <div className="space-y-4" data-testid="deepcase-panel-drafting">
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-semibold text-[#E7C878]">
                {module.draftingTask.documentType} — {module.draftingTask.title}
              </span>
              <span className="text-slate-400">{module.draftingTask.citation}</span>
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
              {module.draftingTask.prompt}
            </p>
            <textarea
              rows={7}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder={module.draftingTask.templatePrompt}
              className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] p-4 font-mono text-sm leading-relaxed text-slate-100 placeholder:text-slate-400 focus:border-[#D4A448] focus:outline-none"
            />
            <div className="space-y-2">
              <p className="font-mono text-xs text-slate-300">
                Statutory Precision Keyword Check: <strong>{draftScorePct}%</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {draftMatches.map((m) => (
                  <span
                    key={m.kw}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                      m.hit
                        ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200'
                        : 'border-[#22314B] bg-[#0B1220] text-slate-300'
                    }`}
                  >
                    {m.hit ? '✓ ' : '○ '}
                    {m.kw}
                  </span>
                ))}
              </div>
            </div>
            <details className="rounded-lg border border-[#22314B] bg-[#0B1220] p-4 text-sm text-slate-200">
              <summary className="cursor-pointer font-mono text-xs font-semibold text-[#7DD3FC]">
                View Model Operative Clause
              </summary>
              <p className="mt-2 max-w-3xl leading-relaxed text-slate-300">
                {module.draftingTask.modelExcerpt}
              </p>
            </details>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('handoff')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
            >
              <span>Proceed to Handoff &amp; Pushback</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 5 — CROSS-ROLE HANDOFF & ADVERSARIAL CHALLENGE */}
      {stage === 'handoff' && (
        <div className="space-y-4" data-testid="deepcase-panel-handoff">
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-emerald-300">
              Formal CM Handoff Artifact ({module.cmPath.handoffArtifact.type})
            </p>
            <h3 className="text-base font-semibold text-white">
              {module.cmPath.handoffArtifact.title}
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-200">
              {module.cmPath.handoffArtifact.content}
            </p>
          </div>

          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
              Adversarial Challenge — {module.adversarialChallenge.challenger}
            </p>
            <blockquote className="rounded-lg border-l-4 border-amber-400 bg-[#0B1220] px-4 py-3 text-sm italic leading-relaxed text-slate-200">
              “{module.adversarialChallenge.pushbackQuote}”
            </blockquote>
            <p className="max-w-3xl text-sm font-medium text-white">
              {module.adversarialChallenge.prompt}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {module.adversarialChallenge.options.map((opt) => {
                const selected = challengePick === opt.id;
                const cls = selected
                  ? opt.isCorrect
                    ? 'border-emerald-500/60 bg-emerald-950/30 text-emerald-100'
                    : 'border-red-500/60 bg-red-950/30 text-red-100'
                  : 'border-[#22314B] bg-[#0B1220] text-slate-200 hover:border-slate-400';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChallengePick(opt.id)}
                    className={`text-left rounded-lg border p-4 text-sm leading-relaxed cursor-pointer transition-colors ${cls}`}
                  >
                    <p>{opt.label}</p>
                    {selected && (
                      <p className="mt-1.5 text-xs opacity-95">
                        <strong className="font-mono">{opt.citation}:</strong> {opt.feedback}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('filings')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
            >
              <span>Proceed to Filings &amp; Debrief</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 6 — FILING CASCADE, PENALTY EXPOSURE & LANDMARK CASE LAW */}
      {stage === 'filings' && (
        <div className="space-y-5" data-testid="deepcase-panel-filings">
          {submitted && (
            <div
              className={`rounded-xl border p-5 space-y-4 ${
                result.passed
                  ? 'border-emerald-500/50 bg-emerald-950/25'
                  : 'border-amber-500/50 bg-amber-950/25'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  )}
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {selectedRole} Score: {result.score}/100 ({result.correctCount}/{result.total} correct)
                    </h4>
                    <p className="text-xs text-slate-300">
                      {result.passed ? 'Passed — Honours Standard' : 'Review explanations in Stage 3 & retry'}
                    </p>
                  </div>
                </div>
                {isCM && (
                  <button
                    type="button"
                    onClick={() => {
                      handleChooseRole('BM');
                      setStage('decisions');
                    }}
                    className="min-h-[36px] rounded-lg bg-[#38BDF8] px-4 text-xs font-semibold text-[#082F49] hover:bg-[#7DD3FC] cursor-pointer"
                  >
                    Review as BM →
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
                {rubricLabels.map((label, idx) => (
                  <div key={label} className="rounded-lg border border-[#22314B] bg-[#090F1D]/70 p-2.5">
                    <div className="text-slate-300">{label}</div>
                    <div className="mt-0.5 font-semibold text-white">{result.rubrics[idx]}/20</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-3">
            <h3 className="text-base font-semibold text-white">
              Statutory Filing Cascade &amp; Penalty Exposure
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#22314B] text-slate-300">
                    <th className="py-2 pr-3">Form / Return</th>
                    <th className="py-2 pr-3">Purpose</th>
                    <th className="py-2 pr-3">Due Date Rule</th>
                    <th className="py-2 pr-3">Section</th>
                    <th className="py-2">Penalty / Late Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A263D]">
                  {module.filingCascade.map((item) => (
                    <tr key={item.formCode}>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-[#E7C878]">
                        {item.formCode}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-200">{item.purpose}</td>
                      <td className="py-2.5 pr-3 text-slate-300">{item.dueDateRule}</td>
                      <td className="py-2.5 pr-3 font-mono text-[#7DD3FC]">{item.section}</td>
                      <td className="py-2.5 text-amber-200">{item.penaltyExposure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {module.landmarkDebrief.map((lc) => (
              <div
                key={lc.caseName}
                className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#E7C878]">{lc.caseName}</span>
                  <span className="text-slate-400">{lc.forum}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">{lc.principle}</p>
                <p className="text-xs leading-relaxed text-[#7DD3FC]">
                  <strong>Exam Takeaway:</strong> {lc.examTakeaway}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export interface DeepCaseLabProps {
  title: string;
  eyebrow: string;
  description: string;
  storageKey: string;
  catalogue: SecWiseCatalogueEntry[];
  getModule: (id: string) => DeepCaseModule | undefined;
  lawReferences: SecWiseLawReference[];
  initialModuleId?: string;
  onExit: () => void;
}

export const DeepCaseLab: React.FC<DeepCaseLabProps> = ({
  title,
  eyebrow,
  description,
  storageKey,
  catalogue,
  getModule,
  lawReferences,
  initialModuleId,
  onExit,
}) => {
  const [store, setStore] = useState<SecWiseStorageState>(() => loadSecWiseState(storageKey));
  const [activeModuleId, setActiveModuleId] = useState<string | null>(initialModuleId ?? null);
  const [showLawIndex, setShowLawIndex] = useState(false);
  const [query, setQuery] = useState('');

  const activeModule = useMemo(
    () => (activeModuleId ? getModule(activeModuleId) ?? null : null),
    [activeModuleId, getModule]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalogue;
    return catalogue.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [catalogue, query]);

  const handleSaveCm = (
    moduleId: string,
    attempt: SecWiseRoleAttempt,
    artifact: SecWiseHandoffArtifact
  ) => {
    setStore((prev) =>
      recordSecWiseCmCompletion(prev, { moduleId, attempt, artifact }, storageKey)
    );
  };

  const handleSaveBm = (moduleId: string, attempt: SecWiseRoleAttempt) => {
    setStore((prev) => recordSecWiseBmCompletion(prev, { moduleId, attempt }, storageKey));
  };

  if (activeModule) {
    return (
      <DeepCaseWorkbench
        key={activeModule.id}
        module={activeModule}
        moduleState={getSecWiseModuleState(store, activeModule.id)}
        onSaveCm={handleSaveCm}
        onSaveBm={handleSaveBm}
        onBack={() => setActiveModuleId(null)}
      />
    );
  }

  const cmDone = catalogue.filter((e) => Boolean(getSecWiseModuleState(store, e.id).cm)).length;
  const bmDone = catalogue.filter((e) => Boolean(getSecWiseModuleState(store, e.id).bm)).length;

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#22314B] pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <button
            type="button"
            onClick={onExit}
            className="mb-1 inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Corporate Affairs Home</span>
          </button>
          <p className="font-mono text-xs uppercase tracking-wider text-[#E7C878]">{eyebrow}</p>
          <h2 className="text-2xl font-semibold text-white">{title}</h2>
          <p className="text-sm leading-relaxed text-slate-300">{description}</p>
          <p className="pt-1 font-mono text-xs text-[#7DD3FC]" data-testid="deepcase-progress">
            Completed: {cmDone} of {catalogue.length} CM | {bmDone} of {catalogue.length} BM
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowLawIndex((v) => !v)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-[#0F1829] px-4 text-xs font-semibold text-amber-200 hover:border-amber-300 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Law Index ({lawReferences.length})</span>
        </button>
      </div>

      <label className="relative block max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search modules or sections…"
          className="w-full rounded-lg border border-[#22314B] bg-[#0B1220] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-[#D4A448] focus:outline-none"
        />
      </label>

      {showLawIndex && (
        <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-5 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-[#22314B] text-slate-300">
                <th className="py-2 pr-3">Module</th>
                <th className="py-2 pr-3">Citation</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A263D]">
              {lawReferences.map((r) => (
                <tr key={r.id}>
                  <td className="py-2 pr-3 font-mono text-slate-300">{r.moduleId}</td>
                  <td className="py-2 pr-3 font-semibold text-white">{r.citation}</td>
                  <td className="py-2 pr-3 font-mono text-amber-300">{r.status}</td>
                  <td className="py-2 text-slate-300">{r.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((entry) => {
          const st = getSecWiseModuleState(store, entry.id);
          const cmOk = Boolean(st.cm);
          const bmOk = Boolean(st.bm);
          return (
            <div
              key={entry.id}
              data-testid={`deepcase-card-${entry.id}`}
              className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="font-semibold text-[#E7C878]">{entry.section}</span>
                <span>
                  <span className={cmOk ? 'text-emerald-300 font-semibold' : 'text-slate-400'}>
                    CM {cmOk ? '✓' : '○'}
                  </span>
                  <span className="mx-1 text-slate-400">|</span>
                  <span className={bmOk ? 'text-[#7DD3FC] font-semibold' : 'text-slate-400'}>
                    BM {bmOk ? '✓' : '○'}
                  </span>
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
                {entry.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModuleId(entry.id)}
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#D4A448] px-3 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878] cursor-pointer"
              >
                <span>Open</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
