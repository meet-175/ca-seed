import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { generateHotelSession } from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_HOTEL_EXTENSION } from '../../data/inter/specialized-hotel';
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

interface HotelAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type HotelPhase = 1 | 2 | 3 | 4;
type HotelScenario = ReturnType<typeof generateHotelSession>;

const HOTEL_CORE_STORAGE_KEY = 'ca_inter_hotel_core_state_v1';
const HOTEL_EXT_STORAGE_KEY = 'ca_inter_hotel_ext_attempt_v1';

interface PersistedHotelCoreState {
  scenario: HotelScenario;
  phase: HotelPhase;
  selectedLine: string | null;
  phase1Locked: boolean;
  compLogOpened: boolean;
  decisionId: 'A' | 'B' | 'C' | null;
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

export default function HotelAuditWorkbench({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}: HotelAuditWorkbenchProps) {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedHotelCoreState | null>(
      HOTEL_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.scenario &&
      Array.isArray(saved.scenario.normalLines) &&
      saved.scenario.suspectLine
    ) {
      return saved;
    }
    return null;
  }, []);

  const [scenario, setScenario] = useState<HotelScenario>(
    () => initialCoreState?.scenario ?? generateHotelSession()
  );
  const [phase, setPhase] = useState<HotelPhase>(initialCoreState?.phase ?? 1);
  const [selectedLine, setSelectedLine] = useState<string | null>(
    initialCoreState?.selectedLine ?? null
  );
  const [phase1Locked, setPhase1Locked] = useState(
    initialCoreState?.phase1Locked ?? false
  );

  const [compLogOpened, setCompLogOpened] = useState(
    initialCoreState?.compLogOpened ?? false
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
      HOTEL_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_HOTEL_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_HOTEL_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedHotelCoreState = {
      scenario,
      phase,
      selectedLine,
      phase1Locked,
      compLogOpened,
      decisionId,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(HOTEL_CORE_STORAGE_KEY, payload);
  }, [
    scenario,
    phase,
    selectedLine,
    phase1Locked,
    compLogOpened,
    decisionId,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(HOTEL_EXT_STORAGE_KEY, extAttempt);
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
    () => evaluateCaseAttempt(SPECIALIZED_HOTEL_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_HOTEL_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_HOTEL_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_HOTEL_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_HOTEL_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_HOTEL_EXTENSION.decisions.filter(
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
    () => getPartnerScrutinyBanner(careerState, 'hotel'),
    [careerState]
  );

  const lineIsSuspect = selectedLine === 'suspect';

  const handleLockPhase1 = () => {
    if (!lineIsSuspect) setLocalAuditRisk((r) => r + 20);
    setPhase1Locked(true);
  };

  const handleFinalize = () => {
    if (!decisionId) return;
    const delta = decisionId === 'B' ? -20 : decisionId === 'A' ? 40 : 25;
    const totalLocalRisk = Math.max(0, localAuditRisk + delta);

    const score =
      (lineIsSuspect ? 35 : 0) +
      (compLogOpened ? 25 : 0) +
      (decisionId === 'B' ? 40 : 0);
    const maxScore = 100;
    const redPenTriggered = totalLocalRisk > 30 || decisionId !== 'B';
    const passed = score >= 70 && !redPenTriggered;

    const rippleHeadline =
      decisionId === 'B'
        ? 'Escalated hotel banquet cash skimming & MD complimentary rooms under SA 240'
        : decisionId === 'A'
          ? 'Treated peak-season MD complimentary suites & cash gap as standard policy'
          : 'Raised hotel skimming only verbally without SA 240 documentation';

    const rippleDetail = redPenTriggered
      ? 'You ignored the unapproved complimentary rooms and banquet cash leakage. The tax auditor later disallowed the giveaways as non-business promoter benefits, GST authorities levied heavy penalties, and Engagement Partner Meera red-penned your failure to apply professional skepticism.'
      : 'Textbook hotel audit skepticism! Cross-referencing PMS occupancy, banquet covers, and complimentary override logs exposed both cash skimming (SA 240) and undisclosed related-party perquisites.';

    const netFirmRiskDelta =
      decisionId === 'B' ? (passed ? -15 : 5) : decisionId === 'A' ? 40 : 25;

    const result: SpecializedAuditResult = {
      clientId: 'hotel',
      clientName: 'The Grand Palace Hotel',
      auditType: 'Hotel Night Audit & Skimming Review (Ch. 10)',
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
    removeLocalStorageKey(HOTEL_CORE_STORAGE_KEY);
    removeLocalStorageKey(HOTEL_EXT_STORAGE_KEY);
    setScenario(generateHotelSession());
    setPhase(1);
    setSelectedLine(null);
    setPhase1Locked(false);
    setCompLogOpened(false);
    setDecisionId(null);
    setLocalAuditRisk(0);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_HOTEL_EXTENSION));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2942] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Assignment Board</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="font-editorial text-sm sm:text-base font-semibold text-[#0F2942] truncate">
              The Grand Palace Hotel — Night Audit Reconciler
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
            <span>Phase {Math.min(phase, 3)}/3</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                careerState.globalAuditRisk >= 50
                  ? 'text-[#991B1B] font-semibold'
                  : 'text-[#0F2942]'
              }
            >
              Firm Risk {careerState.globalAuditRisk}/100
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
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

        <div className="space-y-1">
          <p className="text-xs font-medium text-[#0F766E]">
            Deshmukh &amp; Associates · Chapter 10 Hotel Audit · PMS vs. Bank Skimming &amp; SA 240
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
            {phase === 1 && 'Phase 1: Night Audit Variance, Hospitality Logs & Risk Assessment'}
            {phase === 2 && 'Phase 2: Complimentary Room Register & Substantive Clearing Tests'}
            {phase === 3 && 'Phase 3: GM Discussion, Written Note & SA 240 Sign-Off'}
            {phase === 4 && 'Hotel Engagement Debrief & Extended Audit Review'}
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Event under review:{' '}
            <span className="font-semibold text-[#0F2942]">
              {scenario.eventTitle}
            </span>{' '}
            ({scenario.weekendDates}).
          </p>
        </div>

        {/* 30–40 Min Pacing Strip & Concept Refresher */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0F2942]">
              The Grand Palace Hotel Extended File · FY 2025–26 Draft PBT ₹800.00 Lakh (Overall Materiality: 5% [Engagement Benchmark])
            </span>
            <span className="font-mono text-[#0F766E] shrink-0">
              Pacing: ~30–40 min total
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
          {phase < 4 &&
            SPECIALIZED_HOTEL_EXTENSION.interSupport?.conceptRefresher && (
              <div className="rounded-xl bg-[#0B1120] p-1">
                <ConceptRefresherCard
                  config={SPECIALIZED_HOTEL_EXTENSION.interSupport.conceptRefresher}
                  hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                  onOpenRefresher={handleOpenExtRefresher}
                />
              </div>
            )}
        </div>

        {/* KPI Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-lg p-4">
          <div>
            <p className="text-xs text-slate-500">PMS Occupancy Rate</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2942] tabular-nums mt-1">
              {scenario.occupancyPct}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Expected Banquet/F&amp;B</p>
            <p className="font-mono text-2xl font-semibold text-[#0F2942] tabular-nums mt-1">
              ₹{scenario.pmsExpectedBanquetLakhs.toFixed(2)}L
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Bank Deposited F&amp;B</p>
            <p className="font-mono text-2xl font-semibold text-[#0F766E] tabular-nums mt-1">
              ₹{scenario.bankDepositedLakhs.toFixed(2)}L
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Unexplained Gap</p>
            <p className="font-mono text-2xl font-semibold text-[#991B1B] tabular-nums mt-1">
              −₹{scenario.skimmingGapLakhs.toFixed(2)}L
            </p>
          </div>
        </div>

        {/* PHASE 1: Variance Table + Extended Exhibits & Risk */}
        {phase === 1 && (
          <div className="space-y-6">
            <div className="space-y-5">
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F2942]">
                    Night Audit Revenue Reconciliation Schedule
                  </span>
                  <span className="text-slate-500">
                    Click the revenue stream showing cash skimming risk
                  </span>
                </div>
                <div className="divide-y divide-slate-200">
                  {scenario.normalLines.map((line, idx) => {
                    const key = `norm-${idx}`;
                    const isPicked = selectedLine === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={phase1Locked}
                        onClick={() => setSelectedLine(key)}
                        className={`w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isPicked && !phase1Locked
                            ? 'bg-[#0F2942] text-white'
                            : 'bg-white hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-sm font-semibold">{line.label}</span>
                        <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                          <span>PMS: {line.pms}</span>
                          <span>Bank: {line.ledger}</span>
                          <span
                            className={
                              isPicked && !phase1Locked
                                ? 'text-emerald-300'
                                : 'text-[#047857]'
                            }
                          >
                            {line.status}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    disabled={phase1Locked}
                    onClick={() => setSelectedLine('suspect')}
                    className={`w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors cursor-pointer ${
                      phase1Locked
                        ? 'bg-red-50/70'
                        : selectedLine === 'suspect'
                          ? 'bg-[#0F2942] text-white'
                          : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-semibold">
                      {scenario.suspectLine.label}
                    </span>
                    <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
                      <span>PMS: {scenario.suspectLine.pms}</span>
                      <span>Bank: {scenario.suspectLine.ledger}</span>
                      <span
                        className={
                          selectedLine === 'suspect' && !phase1Locked
                            ? 'text-amber-300 font-semibold'
                            : 'text-[#991B1B] font-semibold'
                        }
                      >
                        {scenario.suspectLine.gap}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                {!phase1Locked ? (
                  <button
                    type="button"
                    disabled={!selectedLine}
                    onClick={handleLockPhase1}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                  >
                    Flag Revenue Discrepancy
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPhase(2)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer"
                  >
                    <span>Investigate Complimentary Room Log</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Extended Inter File: Documents Room (8 min) & Risk Assessment (4 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DOCUMENTS (8 MIN) &amp; RISK ASSESSMENT (4 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Hotel Binder — PMS Occupancy Logs, POS Outlets, Bank Deposits &amp; Comp Register
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Inspect all year-end hospitality documents, flag the key audit evidence (filter out unrelated pool/laundry logs), calculate Overall Materiality, and trace which closing gaps cleared in April.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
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
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 2: Complimentary Room Log Investigation + Extended Testing */}
        {phase === 2 && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                    Front-Office Override &amp; Complimentary Room Register
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Inspect how peak-season room inventory was zero-rated during the{' '}
                    {scenario.occupancyPct}% sold-out event.
                  </p>
                </div>
                {!compLogOpened && (
                  <button
                    type="button"
                    onClick={() => setCompLogOpened(true)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    Pull PMS Complimentary Log
                  </button>
                )}
              </div>

              {compLogOpened && (
                <div className="rounded-md border border-red-200 bg-red-50/60 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#991B1B] font-semibold">
                    <span>OVERRIDE ANOMALY DETECTED</span>
                    <span>
                      {scenario.compRoomsCount} Luxury Suites · Lost Rack Tariff ₹
                      {scenario.compRoomRackValueLakhs.toFixed(2)}L
                    </span>
                  </div>
                  <p className="text-sm text-[#0F172A] leading-relaxed">
                    {scenario.compRecipientNote}
                  </p>
                  <p className="text-xs text-slate-700">
                    Combined exposure: ₹{scenario.skimmingGapLakhs.toFixed(2)}L cash
                    bar/banquet skimming gap + ₹
                    {scenario.compRoomRackValueLakhs.toFixed(2)}L unauthorized
                    related-party complimentary suites.
                  </p>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!compLogOpened}
                  onClick={() => setPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] disabled:opacity-40 cursor-pointer"
                >
                  <span>Proceed to Audit Judgment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Extended Inter File: Substantive Testing (12 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Bank Clearing Reconciliation, Banquet Vault Testing &amp; Comp Register Audit
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch every closing gap against 02 April bank credits and safe-drop vault receipts, compute timing vs. skimming and combined irregular exposure, and document your Condition/Criteria/Effect findings.
                </p>
              </div>

              {SPECIALIZED_HOTEL_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_HOTEL_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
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
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 3: Extended Discussion & Written Task + Core SA 240 Decision */}
        {phase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  GM Oral Closure Pushback &amp; Revenue Reconciliation / SA 240 Note
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Respond to GM Kabir Mehta’s request for informal tea-time closure, draft your Revenue Reconciliation &amp; SA 240 Fraud Escalation Note to the Audit Committee, and finalize your hotel audit judgment below.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_HOTEL_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOTEL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
              <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                Is this a standard hospitality policy or suspected fraud (SA 240)?
              </h2>
              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'A',
                      label:
                        'A. Treat the complimentary rooms and banquet variance as standard hospitality marketing policy and move on.',
                      sub: 'Accepts GM’s oral assurance without corroboration.',
                    },
                    {
                      id: 'B',
                      label:
                        'B. Flag as suspected revenue skimming (SA 240) and undisclosed related-party benefit (Ind AS 24 / Sec. 188), escalating to the Audit Committee.',
                      sub: 'Applies professional skepticism and preserves tax/statutory integrity.',
                    },
                    {
                      id: 'C',
                      label:
                        'C. Mention it informally to the Hotel Manager at the exit tea without logging a working paper exception.',
                      sub: 'Fails SA 230 documentation and SA 240 escalation rules.',
                    },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDecisionId(opt.id)}
                    className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                      decisionId === opt.id
                        ? 'bg-[#0F2942] text-white border-[#0F2942]'
                        : 'bg-white border-slate-200 hover:border-[#0F2942]/50'
                    }`}
                  >
                    <p className="text-sm font-semibold">{opt.label}</p>
                    <p
                      className={`text-xs mt-1 ${
                        decisionId === opt.id ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {opt.sub}
                    </p>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!decisionId}
                  onClick={handleFinalize}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  <span>Submit Night Audit File</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PHASE 4: Consequence Debrief + Shared Engine Extended Debrief */}
        {phase === 4 && finalResult && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div className="space-y-1">
                  <p
                    className={`text-xs font-mono font-semibold ${
                      finalResult.redPenTriggered
                        ? 'text-[#991B1B]'
                        : 'text-[#047857]'
                    }`}
                  >
                    {finalResult.redPenTriggered
                      ? 'RED PEN RIPPLE · SKEPTICISM FAILURE'
                      : 'EQCR CLEARED · SKIMMING EXPOSED'}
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

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartFresh}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Run New Randomized Event</span>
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
                caseData={SPECIALIZED_HOTEL_EXTENSION}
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
          aria-label="Hotel Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  The Grand Palace Hotel — Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  PMS Occupancy Logs, POS Outlets, April Bank Clearing Schedule &amp; Complimentary Register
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
                exhibits={SPECIALIZED_HOTEL_EXTENSION.exhibits}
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
