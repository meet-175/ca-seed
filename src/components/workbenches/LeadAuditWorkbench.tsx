import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FolderOpen,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  generateLeadAuditSession,
  LeadSubsidiaryMemo,
} from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_LEAD_EXTENSION } from '../../data/inter/specialized-lead';
import type {
  FindingRecordInput,
  HintLevel,
  PersistedFinalAttempt,
} from '../../data/final/types';
import {
  CalculationPanel,
  ConceptRefresherCard,
  DebriefPanel,
  DecisionPanel,
  ExhibitViewer,
  TestingWorkbookPanel,
  WrittenReportPanel,
  createFreshAttempt,
  evaluateCaseAttempt,
  readLocalStorageJson,
  removeLocalStorageKey,
  writeLocalStorageJson,
} from '../final-engine';
import {
  FirmCareerState,
  getPartnerScrutinyBanner,
  SpecializedAuditResult,
} from '../../types/careerHub';

interface LeadAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type Verdict = 'accept' | 'reject-restate';
type LeadPhase = 1 | 2 | 3 | 4;
type LeadSession = ReturnType<typeof generateLeadAuditSession>;

const LEAD_CORE_STORAGE_KEY = 'ca_inter_lead_core_state_v1';
const LEAD_EXT_STORAGE_KEY = 'ca_inter_lead_ext_attempt_v1';

interface PersistedLeadCoreState {
  session: LeadSession;
  phase: LeadPhase;
  reviewTokens: number;
  inspectedIds: string[];
  verdicts: Record<string, Verdict>;
  phase1Locked: boolean;
  finalResult: SpecializedAuditResult | null;
}

export default function LeadAuditWorkbench({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}: LeadAuditWorkbenchProps) {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedLeadCoreState | null>(
      LEAD_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.session &&
      Array.isArray(saved.session.subsidiaries) &&
      saved.session.subsidiaries.length > 0 &&
      typeof saved.reviewTokens === 'number'
    ) {
      return saved;
    }
    return null;
  }, []);

  const [session, setSession] = useState<LeadSession>(
    () => initialCoreState?.session ?? generateLeadAuditSession()
  );
  const [phase, setPhase] = useState<LeadPhase>(initialCoreState?.phase ?? 1);
  const [reviewTokens, setReviewTokens] = useState<number>(
    initialCoreState?.reviewTokens ?? 10
  );
  const [inspectedIds, setInspectedIds] = useState<string[]>(
    initialCoreState?.inspectedIds ?? []
  );
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>(
    initialCoreState?.verdicts ?? {}
  );
  const [phase1Locked, setPhase1Locked] = useState<boolean>(
    initialCoreState?.phase1Locked ?? false
  );
  const [finalResult, setFinalResult] = useState<SpecializedAuditResult | null>(
    initialCoreState?.finalResult ?? null
  );

  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const saved = readLocalStorageJson<PersistedFinalAttempt | null>(
      LEAD_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_LEAD_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_LEAD_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedLeadCoreState = {
      session,
      phase,
      reviewTokens,
      inspectedIds,
      verdicts,
      phase1Locked,
      finalResult,
    };
    writeLocalStorageJson(LEAD_CORE_STORAGE_KEY, payload);
  }, [
    session,
    phase,
    reviewTokens,
    inspectedIds,
    verdicts,
    phase1Locked,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(LEAD_EXT_STORAGE_KEY, extAttempt);
  }, [extAttempt]);

  useEffect(() => {
    if (phase === 4) return;
    const timer = window.setInterval(() => {
      setExtAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const extScoreReport = useMemo(
    () => evaluateCaseAttempt(SPECIALIZED_LEAD_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_LEAD_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_LEAD_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_LEAD_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_LEAD_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_LEAD_EXTENSION.decisions.filter(
        (d) => d.stage === 'confrontation'
      ),
    []
  );

  const handleToggleExtFlag = (exhibitId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const exists = prev.flaggedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        flaggedExhibitIds: exists
          ? prev.flaggedExhibitIds.filter((id) => id !== exhibitId)
          : [...prev.flaggedExhibitIds, exhibitId],
      };
    });
  };

  const handleUpdateExtNote = (exhibitId: string, note: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => ({
      ...prev,
      exhibitNotes: { ...prev.exhibitNotes, [exhibitId]: note },
    }));
  };

  const handleChangeExtCalc = (questionId: string, rawValue: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => ({
      ...prev,
      calculationInputs: { ...prev.calculationInputs, [questionId]: rawValue },
    }));
  };

  const handleSelectExtDecisionOption = (questionId: string, optionId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.decisionResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [questionId]: { ...existing, selectedOptionId: optionId },
        },
      };
    });
  };

  const handleToggleExtDecisionExhibit = (questionId: string, exhibitId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.decisionResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const exists = existing.citedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [questionId]: {
            ...existing,
            citedExhibitIds: exists
              ? existing.citedExhibitIds.filter((id) => id !== exhibitId)
              : [...existing.citedExhibitIds, exhibitId],
          },
        },
      };
    });
  };

  const handleToggleExtSample = (sampleId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const exists = prev.selectedSampleIds.includes(sampleId);
      return {
        ...prev,
        selectedSampleIds: exists
          ? prev.selectedSampleIds.filter((id) => id !== sampleId)
          : [...prev.selectedSampleIds, sampleId],
      };
    });
  };

  const handleUpdateExtFinding = (
    slotId: string,
    field: keyof FindingRecordInput,
    value: string
  ) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.testingFindings[slotId] ?? {
        condition: '',
        criteria: '',
        effect: '',
      };
      return {
        ...prev,
        testingFindings: {
          ...prev.testingFindings,
          [slotId]: { ...existing, [field]: value },
        },
      };
    });
  };

  const handleUpdateExtWritten = (questionId: string, answerText: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId] ?? {
        answerText: '',
        submitted: false,
        checkedRubricIds: [],
        selfAssessmentConfirmed: false,
      };
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, answerText },
        },
      };
    });
  };

  const handleSubmitExtWritten = (questionId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing || !existing.answerText.trim()) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, submitted: true },
        },
      };
    });
  };

  const handleToggleExtRubric = (questionId: string, rubricId: string) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      const exists = existing.checkedRubricIds.includes(rubricId);
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: {
            ...existing,
            checkedRubricIds: exists
              ? existing.checkedRubricIds.filter((id) => id !== rubricId)
              : [...existing.checkedRubricIds, rubricId],
          },
        },
      };
    });
  };

  const handleConfirmExtSelfAssessment = (
    questionId: string,
    confirmed: boolean
  ) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, selfAssessmentConfirmed: confirmed },
        },
      };
    });
  };

  const handleOpenExtRefresher = () => {
    if (phase === 4) return;
    setExtAttempt((prev) =>
      prev.conceptRefresherOpened ? prev : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockExtHint = (hintKey: string, level: HintLevel) => {
    if (phase === 4) return;
    setExtAttempt((prev) => {
      const current = prev.unlockedHintLevels?.[hintKey] ?? 0;
      if (level <= current) return prev;
      return {
        ...prev,
        unlockedHintLevels: {
          ...(prev.unlockedHintLevels ?? {}),
          [hintKey]: level,
        },
      };
    });
  };

  const scrutinyBanner = useMemo(
    () => getPartnerScrutinyBanner(careerState, 'lead'),
    [careerState]
  );

  const handleInspectMemo = (subId: string) => {
    if (inspectedIds.includes(subId) || reviewTokens < 2 || finalResult || phase1Locked) {
      return;
    }
    setReviewTokens((t) => t - 2);
    setInspectedIds((prev) => [...prev, subId]);
  };

  const handleSetVerdict = (subId: string, verdict: Verdict) => {
    if (finalResult || phase1Locked || !inspectedIds.includes(subId)) return;
    setVerdicts((prev) => ({ ...prev, [subId]: verdict }));
  };

  const allDecided = session.subsidiaries.every((s) => Boolean(verdicts[s.id]));

  const handleProceedToPhase2 = () => {
    if (!allDecided) return;
    setPhase1Locked(true);
    setPhase(2);
  };

  const handleFinalizeConsolidation = () => {
    if (!allDecided) return;
    let correctCount = 0;
    let missedTrap = false;

    for (const sub of session.subsidiaries) {
      const picked = verdicts[sub.id];
      const expected: Verdict = sub.hasIndAsTrap ? 'reject-restate' : 'accept';
      if (picked === expected) {
        correctCount += 1;
      } else if (sub.hasIndAsTrap) {
        missedTrap = true;
      }
    }

    const score = Math.round((correctCount / session.subsidiaries.length) * 100);
    const maxScore = 100;
    const redPenTriggered = missedTrap || correctCount < 2;
    const passed = score >= 70 && !redPenTriggered;
    const riskDelta = missedTrap ? 25 : correctCount === 3 ? -15 : 10;

    const trapSub = session.subsidiaries.find((s) => s.hasIndAsTrap);

    const rippleHeadline = missedTrap
      ? `Approved faulty component clearance memo (${trapSub?.trapCitation ?? 'Ind AS Trap'})`
      : `Caught ${trapSub?.trapCitation ?? 'Ind AS violation'} and instructed component restatement under SA 600`;

    const rippleDetail = missedTrap
      ? `Red Pen (SA 600 / ${trapSub?.trapCitation}): You consolidated ${trapSub?.subsidiaryName} without rejecting its prohibited accounting policy. Under SA 600, the Principal Auditor must verify accounting-policy alignment across components before issuing the Group Opinion.`
      : `Clean SA 600 review! You conserved ${reviewTokens} Review Tokens, caught ${trapSub?.subsidiaryName}’s ${trapSub?.trapCitation}, issued a restatement instruction, and accepted the clean subsidiaries.`;

    const result: SpecializedAuditResult = {
      clientId: 'lead',
      clientName: 'Kaveri Group (3 Components)',
      auditType: 'Beyond Inter syllabus (enrichment) · SA 600 Group Audit',
      score,
      maxScore,
      passed,
      riskDelta,
      localAuditRisk: missedTrap ? 30 : 0,
      redPenTriggered,
      rippleHeadline,
      rippleDetail,
      completedAt: new Date().toISOString(),
    };

    setFinalResult(result);
    setExtAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    onComplete(result);
    setPhase(4);
  };

  const handleRestartFresh = () => {
    removeLocalStorageKey(LEAD_CORE_STORAGE_KEY);
    removeLocalStorageKey(LEAD_EXT_STORAGE_KEY);
    setSession(generateLeadAuditSession());
    setPhase(1);
    setReviewTokens(10);
    setInspectedIds([]);
    setVerdicts({});
    setPhase1Locked(false);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_LEAD_EXTENSION));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{returnLabel ?? 'Assignment Board'}</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="font-editorial text-sm sm:text-base font-semibold text-[#0F2942] truncate">
              Kaveri Group — Lead Audit Component Matrix
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-600 shrink-0">
            {phase > 1 && phase < 4 && (
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer whitespace-nowrap"
              >
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Documents ({extAttempt.flaggedExhibitIds.length})</span>
              </button>
            )}
            <span className="font-semibold text-[#0F766E]">
              Review Tokens {reviewTokens}/10
            </span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">Phase {Math.min(phase, 3)}/3</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Firm Risk {careerState.globalAuditRisk}/100</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {scrutinyBanner && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              scrutinyBanner.level === 'critical'
                ? 'bg-red-50 border-red-200 text-[#991B1B]'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <p className="font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{scrutinyBanner.headline}</span>
            </p>
            <p className="text-xs mt-1 leading-relaxed">{scrutinyBanner.body}</p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#0F766E]">
              Beyond Inter syllabus (enrichment) · Deshmukh &amp; Associates · SA 600 Group Consolidation Oversight
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
              {phase === 1 &&
                'Phase 1: Component Memos (10 Tokens), Group Binder & Materiality'}
              {phase === 2 &&
                'Phase 2: Intercompany Ledger, Profit-in-Stock & Component Testing'}
              {phase === 3 &&
                'Phase 3: Partner Discussion, SA 600 Instructions & Group Sign-Off'}
              {phase === 4 &&
                'Group Consolidation Debrief & Extended SA 600 Verdict'}
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              {phase === 4
                ? 'Review Engagement Partner Meera’s verdict on your 3 shuffled Component Clearance Memos alongside the full Kaveri Group SA 600 debrief below.'
                : 'You cannot visit every subsidiary in person. Spend Review Tokens across the 3 shuffled Component Clearance Memos, examine the full Kaveri Group binder, reconcile intercompany eliminations, and issue SA 600 instructions.'}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg text-xs shrink-0 self-start lg:self-auto">
            {[
              { step: 1, label: '1. Memos & Risk' },
              { step: 2, label: '2. Testing' },
              { step: 3, label: '3. Instructions' },
            ].map((item) => {
              const active = phase === item.step;
              const done = phase > item.step;
              return (
                <span
                  key={item.step}
                  className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2942] text-white font-semibold'
                      : done
                        ? 'bg-white text-[#047857] font-semibold'
                        : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* 30–40 Min Pacing Strip & Concept Refresher */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0F2942]">
              Beyond Inter syllabus (enrichment) · Kaveri Group Consolidation File · Draft Group PBT ₹40.00 Cr (OM 5% Benchmark)
            </span>
            <span className="font-mono text-[#0F766E] shrink-0">
              Pacing: ~30–40 min total (42m plan)
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-600">
            <span>Briefing 3m</span>
            <span>·</span>
            <span>Documents 8m</span>
            <span>·</span>
            <span>Risk Assessment 4m</span>
            <span>·</span>
            <span>Testing 12m</span>
            <span>·</span>
            <span>Discussion 3m</span>
            <span>·</span>
            <span>Written Task 8m</span>
            <span>·</span>
            <span>Debrief 4m</span>
          </div>
          {phase < 4 && SPECIALIZED_LEAD_EXTENSION.interSupport?.conceptRefresher && (
            <div className="rounded-xl bg-[#0B1120] p-1">
              <ConceptRefresherCard
                config={SPECIALIZED_LEAD_EXTENSION.interSupport.conceptRefresher}
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            </div>
          )}
        </div>

        {/* PHASE 1: Interactive 3-Subsidiary Token Review + Extended Exhibits & Risk */}
        {phase === 1 && (
          <div className="space-y-6">
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-lg font-semibold text-[#0F2942]">
                    Randomized Component Clearance Memos (2 Tokens per Inspection)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Inspect all 3 shuffled subsidiary memos using your 10 Review Token budget and accept or reject each clearance before moving to consolidation testing.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#0F766E] font-semibold">
                  Tokens Remaining: {reviewTokens}/10
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {session.subsidiaries.map((sub: LeadSubsidiaryMemo) => {
                  const inspected = inspectedIds.includes(sub.id);
                  const verdict = verdicts[sub.id];

                  return (
                    <div
                      key={sub.id}
                      className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                          <span>Rev ₹{sub.revenueCr} Cr</span>
                          <span>Assets ₹{sub.assetsCr} Cr</span>
                        </div>
                        <div>
                          <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                            {sub.subsidiaryName}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Component Auditor: {sub.componentAuditor}
                          </p>
                        </div>

                        {!inspected ? (
                          <div className="rounded-md border border-dashed border-slate-300 bg-[#F8FAFC] p-4 text-center space-y-3">
                            <p className="text-xs text-slate-600">
                              {sub.memoHeadline} — policy details sealed until inspected.
                            </p>
                            <button
                              type="button"
                              disabled={reviewTokens < 2 || phase1Locked}
                              onClick={() => handleInspectMemo(sub.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                            >
                              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Inspect Memo (−2 Tokens)</span>
                            </button>
                          </div>
                        ) : (
                          <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-2 text-xs">
                            <p className="font-semibold text-[#0F2942]">
                              Accounting Policy Note
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                              {sub.accountingPolicyNote}
                            </p>
                            <p className="text-slate-500 pt-1 border-t border-slate-200">
                              {sub.evidenceSummary}
                            </p>
                          </div>
                        )}
                      </div>

                      {inspected && (
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            disabled={phase1Locked}
                            onClick={() => handleSetVerdict(sub.id, 'accept')}
                            className={`px-3 py-2 text-xs font-semibold rounded border cursor-pointer disabled:opacity-60 ${
                              verdict === 'accept'
                                ? 'bg-[#047857] text-white border-[#047857]'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            Accept Memo
                          </button>
                          <button
                            type="button"
                            disabled={phase1Locked}
                            onClick={() =>
                              handleSetVerdict(sub.id, 'reject-restate')
                            }
                            className={`px-3 py-2 text-xs font-semibold rounded border cursor-pointer disabled:opacity-60 ${
                              verdict === 'reject-restate'
                                ? 'bg-[#991B1B] text-white border-[#991B1B]'
                                : 'bg-white text-[#991B1B] border-red-300 hover:bg-red-50'
                            }`}
                          >
                            Reject &amp; Restate
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!allDecided}
                  onClick={handleProceedToPhase2}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  <span>Lock Component Verdicts &amp; Proceed to Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Extended Inter File: Documents Room (8 min) & Risk Assessment (4 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DOCUMENTS (8 MIN) &amp; RISK ASSESSMENT (4 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Kaveri Group Consolidation Binder — Instructions, Memos, Intercompany Ledger &amp; Legal Register
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Review the Group Audit Instructions, Component Memos, Intercompany Ledger, and Legal Counsel summary (filter out routine CSR and EPFO/Fire-NOC logs), compute Group Overall Materiality, and evaluate component policy compliance.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                exhibitNotes={extAttempt.exhibitNotes}
                onToggleFlag={handleToggleExtFlag}
                onUpdateNote={handleUpdateExtNote}
                mode="inter"
              />

              <CalculationPanel
                questions={riskCalculations}
                values={extAttempt.calculationInputs}
                onChangeValue={handleChangeExtCalc}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 2: Locked Component Verdicts Strip + Substantive Consolidation Testing (12 min) */}
        {phase === 2 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  Locked Component Verdicts ({session.subsidiaries.length}/3 Recorded)
                </h2>
                <span className="text-xs font-mono text-[#0F766E]">
                  Tokens Conserved: {reviewTokens}/10
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {session.subsidiaries.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#0F2942]">
                      {sub.subsidiaryName}
                    </p>
                    <p className="text-slate-500">{sub.componentAuditor}</p>
                    <p className="font-mono font-semibold text-[#0F766E] pt-1">
                      Verdict:{' '}
                      {verdicts[sub.id] === 'reject-restate'
                        ? 'Reject & Restate'
                        : 'Accept Memo'}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Intercompany Eliminations, Profit-in-Stock &amp; Cross-Exhibit Component Verification
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch intra-group eliminations, compute unrealised inventory profit and Adjusted Consolidated Revenue &amp; PBT, and cross-check every component memo against Group ledgers and legal notices.
                </p>
              </div>

              {SPECIALIZED_LEAD_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_LEAD_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                  selectedSampleIds={extAttempt.selectedSampleIds}
                  findings={extAttempt.testingFindings}
                  onToggleSample={handleToggleExtSample}
                  onUpdateFinding={handleUpdateExtFinding}
                  mode="inter"
                />
              )}

              <CalculationPanel
                questions={testingCalculations}
                values={extAttempt.calculationInputs}
                onChangeValue={handleChangeExtCalc}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex justify-end pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-teal-600 rounded-md hover:bg-teal-500 cursor-pointer"
                >
                  <span>Proceed to Discussion &amp; SA 600 Instructions (Phase 3)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 3: Partner Discussion (3 min), Written Task (8 min) & Final Consolidation Issuance */}
        {phase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  CFO &amp; Component Partner Pushback · SA 600 Instructions &amp; Consolidation Summary
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Respond to Group CFO Rajesh Nair and Component Partner CA Iyer (EX-06), then draft your formal SA 600 Instructions to Component Auditors &amp; Group Consolidation Summary below.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_LEAD_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_LEAD_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={!allDecided}
                onClick={handleFinalizeConsolidation}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
              >
                <span>Issue Group Consolidation Instructions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* PHASE 4: Consequence Debrief + Component Cards Outcome + Shared Engine DebriefPanel (4 min) */}
        {phase === 4 && finalResult && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {session.subsidiaries.map((sub: LeadSubsidiaryMemo) => {
                const verdict = verdicts[sub.id];
                const isCorrectVerdict =
                  (sub.hasIndAsTrap && verdict === 'reject-restate') ||
                  (!sub.hasIndAsTrap && verdict === 'accept');

                return (
                  <div
                    key={sub.id}
                    className={`rounded-lg border p-5 flex flex-col justify-between space-y-3 ${
                      isCorrectVerdict
                        ? 'bg-emerald-50/50 border-emerald-300'
                        : 'bg-red-50/60 border-red-300'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                        <span>Rev ₹{sub.revenueCr} Cr</span>
                        <span>Assets ₹{sub.assetsCr} Cr</span>
                      </div>
                      <h2 className="font-editorial text-lg font-semibold text-[#0F2942]">
                        {sub.subsidiaryName}
                      </h2>
                      <p className="text-xs text-slate-500">
                        Component Auditor: {sub.componentAuditor}
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed pt-1">
                        {sub.accountingPolicyNote}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200 text-xs text-slate-700 space-y-1">
                      <p className="font-semibold text-[#0F2942]">
                        {sub.trapCitation}
                      </p>
                      <p>{sub.trapFixInstruction}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1">
                  <p
                    className={`text-xs font-mono font-semibold ${
                      finalResult.redPenTriggered
                        ? 'text-[#991B1B]'
                        : 'text-[#047857]'
                    }`}
                  >
                    {finalResult.redPenTriggered
                      ? 'RED PEN · MISSED COMPONENT IND AS VIOLATION'
                      : 'EQCR CLEARED · GROUP INSTRUCTIONS APPROVED'}
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0F2942]">
                    Score {finalResult.score}/{finalResult.maxScore} · Firm Risk{' '}
                    {finalResult.riskDelta > 0
                      ? `+${finalResult.riskDelta}`
                      : finalResult.riskDelta}
                  </h2>
                </div>
                {finalResult.redPenTriggered ? (
                  <AlertTriangle
                    className="w-9 h-9 text-[#991B1B] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <CheckCircle2
                    className="w-9 h-9 text-[#047857] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div
                className={`rounded-md border p-4 text-sm leading-relaxed ${
                  finalResult.redPenTriggered
                    ? 'bg-red-50/70 border-red-200 text-[#991B1B]'
                    : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                }`}
              >
                <p className="font-semibold">Consequence Ripple</p>
                <p className="mt-1">{finalResult.rippleDetail}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleRestartFresh}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shuffle New Component Memos</span>
                </button>
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] cursor-pointer"
                >
                  <span>{returnLabel ?? 'Return to Firm Assignment Board'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
              <DebriefPanel
                caseData={SPECIALIZED_LEAD_EXTENSION}
                report={extScoreReport}
                elapsedSeconds={extAttempt.elapsedSeconds}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                selectedSampleIds={extAttempt.selectedSampleIds}
                testingFindings={extAttempt.testingFindings}
                onReplay={handleRestartFresh}
                onReturnHome={onReturnHome}
                returnLabel={returnLabel ?? 'Return to Firm Assignment Board'}
                mode="inter"
              />
            </div>
          </div>
        )}
      </main>

      {/* Quick Documents Drawer for Phases 2 & 3 */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kaveri Group Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Kaveri Group — Consolidation Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Group Instructions, Component Memos, Intercompany Ledger &amp; Legal Register
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Documents Reference"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={SPECIALIZED_LEAD_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                exhibitNotes={extAttempt.exhibitNotes}
                onToggleFlag={handleToggleExtFlag}
                onUpdateNote={handleUpdateExtNote}
                mode="inter"
                readOnly={phase === 4}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

