import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSearch,
  FolderOpen,
  Globe2,
  Home,
  Landmark,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { PROJECT_MIRAGE_CASE } from '../../data/final/project-mirage';
import { generateForensicSession } from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_FORENSIC_EXTENSION } from '../../data/inter/specialized-forensic';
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
  FinalCaseEngine,
  TestingWorkbookPanel,
  WrittenReportPanel,
  createFreshAttempt,
  evaluateCaseAttempt,
  readLocalStorageJson,
  removeLocalStorageKey,
  writeLocalStorageJson,
} from '../final-engine';
import {
  getPartnerScrutinyBanner,
  SpecializedAuditResult,
} from '../../types/careerHub';

export type ForensicAuditWorkbenchProps = SpecializedWorkbenchProps;

type ForensicPhase = 1 | 2 | 3 | 4;
type ForensicSession = ReturnType<typeof generateForensicSession>;

const FORENSIC_CORE_STORAGE_KEY = 'ca_inter_forensic_core_state_v1';
const FORENSIC_EXT_STORAGE_KEY = 'ca_inter_forensic_ext_attempt_v1';

interface PersistedForensicCoreState {
  session: ForensicSession;
  phase: ForensicPhase;
  inspectedSupplierIds: string[];
  flaggedSupplierId: string | null;
  phase1Locked: boolean;
  swiftTraced: boolean;
  decisionId: 'A' | 'B' | 'C' | null;
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

const GhostTradersForensicWorkbench: React.FC<ForensicAuditWorkbenchProps> = ({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedForensicCoreState | null>(
      FORENSIC_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.session &&
      Array.isArray(saved.session.suppliers) &&
      saved.session.fakeSupplier &&
      saved.session.shellEntity &&
      saved.session.beneficiaryAsset
    ) {
      return saved;
    }
    return null;
  }, []);

  const [session, setSession] = useState<ForensicSession>(
    () => initialCoreState?.session ?? generateForensicSession()
  );
  const [phase, setPhase] = useState<ForensicPhase>(initialCoreState?.phase ?? 1);
  const [inspectedSupplierIds, setInspectedSupplierIds] = useState<string[]>(
    initialCoreState?.inspectedSupplierIds ?? []
  );
  const [flaggedSupplierId, setFlaggedSupplierId] = useState<string | null>(
    initialCoreState?.flaggedSupplierId ?? null
  );
  const [phase1Locked, setPhase1Locked] = useState(
    initialCoreState?.phase1Locked ?? false
  );
  const [swiftTraced, setSwiftTraced] = useState(
    initialCoreState?.swiftTraced ?? false
  );
  const [decisionId, setDecisionId] = useState<'A' | 'B' | 'C' | null>(
    initialCoreState?.decisionId ?? null
  );
  const [localAuditRisk, setLocalAuditRisk] = useState(
    initialCoreState?.localAuditRisk ?? 0
  );
  const [finalResult, setFinalResult] = useState<SpecializedAuditResult | null>(
    initialCoreState?.finalResult ?? null
  );

  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const saved = readLocalStorageJson<PersistedFinalAttempt | null>(
      FORENSIC_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_FORENSIC_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_FORENSIC_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedForensicCoreState = {
      session,
      phase,
      inspectedSupplierIds,
      flaggedSupplierId,
      phase1Locked,
      swiftTraced,
      decisionId,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(FORENSIC_CORE_STORAGE_KEY, payload);
  }, [
    session,
    phase,
    inspectedSupplierIds,
    flaggedSupplierId,
    phase1Locked,
    swiftTraced,
    decisionId,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(FORENSIC_EXT_STORAGE_KEY, extAttempt);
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
    () =>
      evaluateCaseAttempt(SPECIALIZED_FORENSIC_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_FORENSIC_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_FORENSIC_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_FORENSIC_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_FORENSIC_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_FORENSIC_EXTENSION.decisions.filter(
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
      prev.conceptRefresherOpened
        ? prev
        : { ...prev, conceptRefresherOpened: true }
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
    () => getPartnerScrutinyBanner(careerState, 'forensic'),
    [careerState]
  );

  const shellCorrectlyFlagged = flaggedSupplierId === session.fakeSupplier.id;

  const handleInspectSupplier = (supplierId: string) => {
    if (phase1Locked) return;
    setInspectedSupplierIds((prev) =>
      prev.includes(supplierId) ? prev : [...prev, supplierId]
    );
  };

  const handleLockPhase1 = () => {
    if (!flaggedSupplierId) return;
    if (!shellCorrectlyFlagged) setLocalAuditRisk((r) => r + 20);
    setPhase1Locked(true);
  };

  const handleFinalize = () => {
    if (!decisionId) return;
    const delta = decisionId === 'B' ? -15 : decisionId === 'A' ? 35 : 25;
    const totalLocalRisk = Math.max(0, localAuditRisk + delta);

    const score =
      (shellCorrectlyFlagged ? 35 : 0) +
      (swiftTraced ? 25 : 0) +
      (decisionId === 'B' ? 40 : 0);
    const maxScore = 100;
    const redPenTriggered = totalLocalRisk > 25 || decisionId !== 'B';
    const passed = score >= 70 && !redPenTriggered;

    const rippleHeadline =
      decisionId === 'B'
        ? 'Exposed Ghost Traders shell trail & escalated under SA 240 / Sec. 143(12)'
        : decisionId === 'A'
          ? 'Allowed silent export reversal without Form ADT-4 or SA 240 escalation'
          : 'Stopped at Tier-1 shell invoice without tracing offshore SWIFT or benami end-use';

    const rippleDetail = redPenTriggered
      ? 'You failed to trace the full money trail or succumbed to management pressure to suppress statutory fraud reporting under Section 143(12). State Consortium Bank suffered unrecovered loan losses and Engagement Partner Meera issued a critical partner warning.'
      : 'Textbook forensic skepticism! You isolated the cancelled-GSTIN shell supplier, traced the offshore SWIFT hops to the MD’s family villa and round-trip sales, and enforced SA 240 & Section 143(12) reporting.';

    const netFirmRiskDelta =
      decisionId === 'B' ? (passed ? -15 : 5) : decisionId === 'A' ? 35 : 25;

    const result: SpecializedAuditResult = {
      clientId: 'forensic',
      clientName: 'Ghost Traders Pvt. Ltd.',
      auditType: 'Beyond Inter syllabus (enrichment) · SA 240 Forensic Audit',
      score,
      maxScore,
      passed,
      riskDelta: netFirmRiskDelta,
      localAuditRisk: totalLocalRisk,
      redPenTriggered,
      rippleHeadline,
      rippleDetail,
      completedAt: new Date().toISOString(),
    };

    setLocalAuditRisk(totalLocalRisk);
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
    removeLocalStorageKey(FORENSIC_CORE_STORAGE_KEY);
    removeLocalStorageKey(FORENSIC_EXT_STORAGE_KEY);
    setSession(generateForensicSession());
    setPhase(1);
    setInspectedSupplierIds([]);
    setFlaggedSupplierId(null);
    setPhase1Locked(false);
    setSwiftTraced(false);
    setDecisionId(null);
    setLocalAuditRisk(0);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_FORENSIC_EXTENSION));
  };

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      <header className="sticky top-0 z-20 bg-[#0B1120] border-b border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{returnLabel ?? 'Assignment Board'}</span>
            </button>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="font-editorial text-sm sm:text-base font-semibold text-white truncate">
              Ghost Traders Pvt. Ltd. — Forensic Money Trail
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-300 shrink-0">
            {phase > 1 && phase < 4 && (
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md cursor-pointer whitespace-nowrap"
              >
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Documents ({extAttempt.flaggedExhibitIds.length})</span>
              </button>
            )}
            <span>Phase {Math.min(phase, 3)}/3</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                careerState.globalAuditRisk >= 50
                  ? 'text-red-400 font-semibold'
                  : 'text-sky-300'
              }
            >
              Firm Risk {careerState.globalAuditRisk}/100
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {scrutinyBanner && (
          <div
            className={`rounded-lg border p-4 text-sm ${
              scrutinyBanner.level === 'critical'
                ? 'bg-red-950/60 border-red-700/70 text-red-100'
                : 'bg-amber-950/50 border-amber-700/70 text-amber-100'
            }`}
          >
            <p className="font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{scrutinyBanner.headline}</span>
            </p>
            <p className="text-xs mt-1 leading-relaxed opacity-90">
              {scrutinyBanner.body}
            </p>
          </div>
        )}

        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-400">
            Beyond Inter syllabus (enrichment) · Deshmukh &amp; Associates · SA 240 Forensic Money Trail &amp; Sec. 143(12)
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
            {phase === 1 && 'Phase 1: Money Trail Node Graph, Bank & GSTIN Inspection'}
            {phase === 2 && 'Phase 2: Offshore SWIFT Trace, Export Ledger Verification & Testing'}
            {phase === 3 && 'Phase 3: MD Confrontation, Flow-of-Funds Memo & SA 240 Sign-Off'}
            {phase === 4 && 'Forensic Mandate Verdict & Extended Audit Debrief'}
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl">
            Mandate from <span className="font-semibold text-white">{session.lenderBank}</span>: Trace the defaulted <span className="font-semibold text-amber-300">₹{session.loanAmountCr}.00 Crore</span> facility disbursed to <span className="font-semibold text-white">{session.borrowerName}</span> alongside the complete January 2026 forensic binder.
          </p>
        </div>

        {/* 45–60 Min Pacing Strip & Concept Refresher */}
        <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-white">
              Beyond Inter syllabus (enrichment) · Ghost Traders Extended File · ₹50.00 Cr Tranche Forensics
            </span>
            <span className="font-mono text-teal-400 shrink-0">
              Pacing: ~45–60 min total (59m plan)
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
            <span>Briefing 3m</span>
            <span>·</span>
            <span>Documents 12m</span>
            <span>·</span>
            <span>Risk Assessment 6m</span>
            <span>·</span>
            <span>Testing 18m</span>
            <span>·</span>
            <span>Discussion 4m</span>
            <span>·</span>
            <span>Written Task 11m</span>
            <span>·</span>
            <span>Debrief 5m</span>
          </div>
          {phase < 4 &&
            SPECIALIZED_FORENSIC_EXTENSION.interSupport?.conceptRefresher && (
              <ConceptRefresherCard
                config={SPECIALIZED_FORENSIC_EXTENSION.interSupport.conceptRefresher}
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            )}
        </div>

        {/* PHASE 1: Interactive Money Trail Node Graph + Extended Exhibits & Risk */}
        {phase === 1 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-mono text-sky-300">
                    INTERACTIVE MONEY TRAIL GRAPH · LOAN DISBURSAL TRANCHE (₹{session.loanAmountCr} CR)
                  </p>
                  <h2 className="text-lg font-semibold text-white mt-0.5">
                    Inspect Supplier Nodes for Cancelled GSTIN &amp; Fake E-Way Bills
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-mono">
                  <Landmark className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <span>{session.lenderBank} → {session.borrowerName}: ₹{session.loanAmountCr}.00 Cr</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {session.suppliers.map((sup) => {
                  const inspected = inspectedSupplierIds.includes(sup.id);
                  const flagged = flaggedSupplierId === sup.id;
                  return (
                    <div
                      key={sup.id}
                      className={`rounded-lg border p-4 space-y-3 transition-colors ${
                        phase1Locked
                          ? sup.isFakeShell
                            ? 'bg-red-950/40 border-red-500/70'
                            : 'bg-emerald-950/20 border-slate-700'
                          : flagged
                            ? 'bg-red-950/30 border-red-500'
                            : 'bg-slate-900/70 border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Building2 className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                          <span className="text-sm font-semibold text-white truncate">
                            {sup.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-semibold text-amber-300 shrink-0">
                          ₹{sup.amountCr} Cr
                        </span>
                      </div>

                      <p className="text-xs font-mono text-slate-400">
                        Invoice: {sup.invoiceNo}
                      </p>

                      {inspected ? (
                        <div className="rounded border border-slate-700 bg-slate-950/80 p-3 space-y-1.5 text-xs">
                          <p className={sup.isFakeShell ? 'text-red-300 font-semibold' : 'text-emerald-300 font-semibold'}>
                            GST: {sup.gstStatus}
                          </p>
                          <p className="text-slate-300">
                            E-Way: {sup.ewayBillStatus}
                          </p>
                          <p className="text-slate-400 text-[11px] leading-relaxed">
                            {sup.inspectionNote}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">
                          Click &ldquo;Inspect Invoice &amp; Vahan&rdquo; to pull GSTN and lorry logs.
                        </p>
                      )}

                      {!phase1Locked && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleInspectSupplier(sup.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700 cursor-pointer"
                          >
                            <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{inspected ? 'Inspected' : 'Inspect Invoice & Vahan'}</span>
                          </button>
                          {inspected && (
                            <button
                              type="button"
                              onClick={() =>
                                setFlaggedSupplierId(flagged ? null : sup.id)
                              }
                              className={`px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                                flagged
                                  ? 'bg-red-600 text-white border-red-500'
                                  : 'bg-slate-900 text-red-300 border-red-700 hover:bg-red-950/60'
                              }`}
                            >
                              {flagged ? 'Flagged Shell Node' : 'Flag Fake Shell'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-800">
                {!phase1Locked ? (
                  <button
                    type="button"
                    disabled={!flaggedSupplierId}
                    onClick={handleLockPhase1}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 disabled:opacity-40 cursor-pointer"
                  >
                    Lock Shell Supplier Identification
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPhase(2)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-teal-600 rounded-md hover:bg-teal-500 cursor-pointer"
                  >
                    <span>Trace Offshore SWIFT Hop (Phase 2)</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </section>

            {/* Extended Inter File: Documents Room (12 min) & Risk Assessment (6 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DOCUMENTS (12 MIN) &amp; RISK ASSESSMENT (6 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Forensic Binder — Bank Statements, GSTIN/E-Way Records, Registry Extracts &amp; Correspondence
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Review every bank statement, GSTN/E-Way record, and MCA/property extract, flag the key forensic evidence (leave out unrelated safety/pantry files), quantify the Tier-1 shell outflow, and evaluate entity legitimacy.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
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
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 2: Offshore SWIFT Trace & Extended Testing */}
        {phase === 2 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-sky-300">
                    OUTWARD SWIFT LAYERING TRACE · {session.fakeSupplier.name.toUpperCase()}
                  </p>
                  <h2 className="text-lg font-semibold text-white mt-0.5">
                    Trace Cross-Border SWIFT Hop to Ultimate Beneficial Asset
                  </h2>
                </div>
                {!swiftTraced && (
                  <button
                    type="button"
                    onClick={() => setSwiftTraced(true)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 cursor-pointer whitespace-nowrap"
                  >
                    Run SWIFT &amp; Property KYC Trace
                  </button>
                )}
              </div>

              {swiftTraced && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-amber-700/60 bg-amber-950/30 p-4 space-y-2 text-xs">
                    <p className="font-semibold text-amber-300 flex items-center gap-2">
                      <Globe2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Hop 1: Offshore Shell Conduit</span>
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {session.shellEntity.name} ({session.shellEntity.jurisdiction})
                    </p>
                    <p className="font-mono text-slate-300">
                      A/c: {session.shellEntity.bankAccount} · {session.shellEntity.transferDate}
                    </p>
                    <p className="text-slate-300">{session.shellEntity.narration}</p>
                  </div>
                  <div className="rounded-lg border border-red-700/60 bg-red-950/30 p-4 space-y-2 text-xs">
                    <p className="font-semibold text-red-300 flex items-center gap-2">
                      <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Hop 2: MD Personal / Benami Asset</span>
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {session.beneficiaryAsset.assetTitle}
                    </p>
                    <p className="text-red-200 font-semibold">
                      Beneficiary: {session.beneficiaryAsset.beneficiaryName}
                    </p>
                    <p className="text-slate-300">{session.beneficiaryAsset.registryDetail}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={!swiftTraced}
                  onClick={() => setPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-teal-600 rounded-md hover:bg-teal-500 disabled:opacity-40 cursor-pointer"
                >
                  <span>Proceed to MD Discussion &amp; Written Memo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Extended Inter File: Substantive Testing (18 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (18 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Bank Trail Vouching, EBITDA Covenant Impact &amp; Cross-Exhibit Testing
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch every Rupee across EX-01..EX-05, quantify unreturned cash, returned sales collections, and True Operating EBITDA, and document Condition/Criteria/Effect forensic findings.
                </p>
              </div>

              {SPECIALIZED_FORENSIC_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_FORENSIC_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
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
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 3: Extended Discussion & Written Memo + SA 240 Escalation Decision */}
        {phase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DISCUSSION (4 MIN) &amp; WRITTEN TASK (11 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  MD Pushback &amp; Flow-of-Funds / Factual Findings Memorandum
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Evaluate MD Vikram Malhotra’s response to the January audit queries (EX-05), draft your Flow-of-Funds &amp; Factual Findings Memorandum below, and finalize your SA 240 / Sec. 143(12) statutory decision.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_FORENSIC_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_FORENSIC_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>

            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-6 space-y-5">
              <h2 className="font-editorial text-xl font-semibold text-white">
                Final Forensic Action under SA 240 &amp; Companies Act Sec. 143(12)
              </h2>
              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'A',
                      label:
                        'A. Allow MD Vikram Malhotra to quietly reverse the export invoices in Board minutes without filing Form ADT-4.',
                      sub: 'Violates mandatory Section 143(12) Central Government fraud escalation.',
                    },
                    {
                      id: 'B',
                      label:
                        'B. Escalate all uncovered fund diversion, benami property & revenue-manipulation findings under SA 240, notify Board/Audit Committee within 2 days, and initiate Form ADT-4.',
                      sub: 'Upholds SA 240, Section 143(12) & CARO 2020 fraud reporting.',
                    },
                    {
                      id: 'C',
                      label:
                        'C. Report only the Tier-1 vendor invoice defect as a clerical GSTR-2B mismatch without pursuing offshore or benami trails.',
                      sub: 'Fails forensic end-use verification.',
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDecisionId(opt.id)}
                    className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                      decisionId === opt.id
                        ? 'bg-sky-900/60 text-white border-sky-400'
                        : 'bg-slate-900/70 border-slate-700 hover:border-slate-500 text-slate-100'
                    }`}
                  >
                    <p className="text-sm font-semibold">{opt.label}</p>
                    <p className="text-xs mt-1 text-slate-300">{opt.sub}</p>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!decisionId}
                  onClick={handleFinalize}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 disabled:opacity-40 cursor-pointer"
                >
                  <span>Submit Forensic Investigation File</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 4: Consequence Debrief + Shared Engine Extended Debrief */}
        {phase === 4 && finalResult && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div className="space-y-1">
                  <p
                    className={`text-xs font-mono font-semibold ${
                      finalResult.redPenTriggered
                        ? 'text-red-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {finalResult.redPenTriggered
                      ? 'RED PEN RIPPLE · FORENSIC ESCALATION FAILURE'
                      : 'SA 240 & SEC. 143(12) COMPLIANT · TRAIL EXPOSED'}
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-white">
                    Score {finalResult.score}/{finalResult.maxScore} · Firm Risk{' '}
                    {finalResult.riskDelta > 0
                      ? `+${finalResult.riskDelta}`
                      : finalResult.riskDelta}
                  </h2>
                </div>
                {finalResult.redPenTriggered ? (
                  <AlertTriangle
                    className="w-9 h-9 text-red-400 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <CheckCircle2
                    className="w-9 h-9 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div
                className={`rounded-md border p-4 text-sm leading-relaxed ${
                  finalResult.redPenTriggered
                    ? 'bg-red-950/50 border-red-700/60 text-red-100'
                    : 'bg-emerald-950/40 border-emerald-700/60 text-emerald-100'
                }`}
              >
                <p className="font-semibold">Consequence Ripple</p>
                <p className="mt-1">{finalResult.rippleDetail}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartFresh}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-600 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Run New Randomized Case</span>
                </button>
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 cursor-pointer"
                >
                  <span>{returnLabel ?? 'Return to Assignment Board'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
              <DebriefPanel
                caseData={SPECIALIZED_FORENSIC_EXTENSION}
                report={extScoreReport}
                elapsedSeconds={extAttempt.elapsedSeconds}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                selectedSampleIds={extAttempt.selectedSampleIds}
                testingFindings={extAttempt.testingFindings}
                onReplay={handleRestartFresh}
                onReturnHome={onReturnHome}
                returnLabel={returnLabel ?? 'Return to Assignment Board'}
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
          aria-label="Forensic Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Ghost Traders Pvt. Ltd. — Forensic Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Bank Statements, GSTIN/E-Way Records, Registry Extracts &amp; Statutory Guidance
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
                exhibits={SPECIALIZED_FORENSIC_EXTENSION.exhibits}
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
};

export const ForensicAuditWorkbench: React.FC<ForensicAuditWorkbenchProps> = (
  props
) => {
  // Preserve CA Final Project Mirage untouched when launched from CA Final Command Center
  if (props.returnLabel === 'CA Final Boardroom') {
    return (
      <FinalCaseEngine
        caseData={PROJECT_MIRAGE_CASE}
        careerState={props.careerState}
        onComplete={props.onComplete}
        onReturnHome={props.onReturnHome}
        returnLabel={props.returnLabel}
      />
    );
  }
  return <GhostTradersForensicWorkbench {...props} />;
};

export default ForensicAuditWorkbench;
