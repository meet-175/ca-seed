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
import { generateHospitalSession } from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_HOSPITAL_EXTENSION } from '../../data/inter/specialized-hospital';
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

interface HospitalAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type HospitalPhase = 1 | 2 | 3 | 4;
type HospitalSession = ReturnType<typeof generateHospitalSession>;

const HOSPITAL_CORE_STORAGE_KEY = 'ca_inter_hospital_core_state_v1';
const HOSPITAL_EXT_STORAGE_KEY = 'ca_inter_hospital_ext_attempt_v1';

interface PersistedHospitalCoreState {
  session: HospitalSession;
  phase: HospitalPhase;
  matchedPairs: Record<string, string>;
  flaggedFraudClaimId: string | null;
  phase1Locked: boolean;
  writtenOffDrugIds: string[];
  phase2Locked: boolean;
  decisionId: 'A' | 'B' | 'C' | null;
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

export default function HospitalAuditWorkbench({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}: HospitalAuditWorkbenchProps) {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedHospitalCoreState | null>(
      HOSPITAL_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.session &&
      Array.isArray(saved.session.patients) &&
      Array.isArray(saved.session.claims) &&
      Array.isArray(saved.session.drugs)
    ) {
      return saved;
    }
    return null;
  }, []);

  const [session, setSession] = useState<HospitalSession>(
    () => initialCoreState?.session ?? generateHospitalSession()
  );
  const [phase, setPhase] = useState<HospitalPhase>(initialCoreState?.phase ?? 1);

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>(
    initialCoreState?.matchedPairs ?? {}
  );
  const [flaggedFraudClaimId, setFlaggedFraudClaimId] = useState<string | null>(
    initialCoreState?.flaggedFraudClaimId ?? null
  );
  const [phase1Locked, setPhase1Locked] = useState(
    initialCoreState?.phase1Locked ?? false
  );

  const [writtenOffDrugIds, setWrittenOffDrugIds] = useState<string[]>(
    initialCoreState?.writtenOffDrugIds ?? []
  );
  const [phase2Locked, setPhase2Locked] = useState(
    initialCoreState?.phase2Locked ?? false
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
      HOSPITAL_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_HOSPITAL_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_HOSPITAL_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedHospitalCoreState = {
      session,
      phase,
      matchedPairs,
      flaggedFraudClaimId,
      phase1Locked,
      writtenOffDrugIds,
      phase2Locked,
      decisionId,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(HOSPITAL_CORE_STORAGE_KEY, payload);
  }, [
    session,
    phase,
    matchedPairs,
    flaggedFraudClaimId,
    phase1Locked,
    writtenOffDrugIds,
    phase2Locked,
    decisionId,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(HOSPITAL_EXT_STORAGE_KEY, extAttempt);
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
    () => evaluateCaseAttempt(SPECIALIZED_HOSPITAL_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_HOSPITAL_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_HOSPITAL_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_HOSPITAL_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_HOSPITAL_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_HOSPITAL_EXTENSION.decisions.filter(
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
    () => getPartnerScrutinyBanner(careerState, 'hospital'),
    [careerState]
  );

  const handleSelectClaim = (claimId: string) => {
    if (phase1Locked || !selectedPatientId) return;
    setMatchedPairs((prev) => ({ ...prev, [selectedPatientId]: claimId }));
    setSelectedPatientId(null);
  };

  const correctMatchesCount = session.patients.filter((p) => {
    const claimId = matchedPairs[p.id];
    const claim = session.claims.find((c) => c.id === claimId);
    return claim?.patientId === p.id;
  }).length;

  const fraudCaught = flaggedFraudClaimId === session.fraudPair.claim.id;

  const handleLockPhase1 = () => {
    let riskAdd = (session.patients.length - correctMatchesCount) * 5;
    if (!fraudCaught) riskAdd += 20;
    setLocalAuditRisk((r) => r + riskAdd);
    setPhase1Locked(true);
  };

  const toggleWriteOff = (drugId: string) => {
    if (phase2Locked) return;
    setWrittenOffDrugIds((prev) =>
      prev.includes(drugId)
        ? prev.filter((id) => id !== drugId)
        : [...prev, drugId]
    );
  };

  const drugWriteOffExact =
    writtenOffDrugIds.length === 1 &&
    writtenOffDrugIds[0] === session.expiringDrug.id;

  const handleLockPhase2 = () => {
    if (!drugWriteOffExact) {
      setLocalAuditRisk((r) => r + 15);
    }
    setPhase2Locked(true);
  };

  const handleFinalize = () => {
    if (!decisionId) return;
    const decisionDelta =
      decisionId === 'B' ? -10 : decisionId === 'A' ? 20 : 35;
    const totalLocalRisk = Math.max(0, localAuditRisk + decisionDelta);

    const p1Score = correctMatchesCount * 5 + (fraudCaught ? 25 : 0); // max 45
    const p2Score = drugWriteOffExact ? 25 : 0;
    const p3Score = decisionId === 'B' ? 30 : 0;
    const score = p1Score + p2Score + p3Score;
    const maxScore = 100;
    const redPenTriggered = totalLocalRisk > 20 || decisionId !== 'B';
    const passed = score >= 70 && !redPenTriggered;

    const rippleHeadline =
      decisionId === 'B'
        ? 'Issued SA 265 Management Letter to Hospital Board on TPA billing fraud'
        : decisionId === 'A'
          ? 'Asked Hospital CFO for silent adjustment instead of Board SA 265 escalation'
          : 'Treated post-discharge TPA billing & expiring biologics as routine variance';

    const rippleDetail = redPenTriggered
      ? 'You only asked the CFO to adjust entries (or ignored the weakness). The CFO covered up the expiring biologics. Six months later, a patient sued City Care Hospital for expired medicine, and your audit file was seized during investigation — you failed to report significant deficiencies to TCWG under SA 265.'
      : 'Strong professional skepticism! Issuing a formal SA 265 Management Letter to the Hospital Board stopped phantom ICU billing and ensured expired oncology drugs were quarantined.';

    const netFirmRiskDelta =
      decisionId === 'B' ? (passed ? -10 : 5) : decisionId === 'A' ? 20 : 35;

    const result: SpecializedAuditResult = {
      clientId: 'hospital',
      clientName: 'City Care Hospital',
      auditType: 'Hospital & TPA Billing Audit (Ch. 10)',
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
    removeLocalStorageKey(HOSPITAL_CORE_STORAGE_KEY);
    removeLocalStorageKey(HOSPITAL_EXT_STORAGE_KEY);
    setSession(generateHospitalSession());
    setPhase(1);
    setSelectedPatientId(null);
    setMatchedPairs({});
    setFlaggedFraudClaimId(null);
    setPhase1Locked(false);
    setWrittenOffDrugIds([]);
    setPhase2Locked(false);
    setDecisionId(null);
    setLocalAuditRisk(0);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_HOSPITAL_EXTENSION));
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
              City Care Hospital — TPA Claim Matcher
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
            Deshmukh &amp; Associates · Chapter 10 Hospital Audit · SA 240, Ind AS 2 / AS 2 &amp; SA 265
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
            {phase === 1 && 'Phase 1: TPA Matcher, Hospital Registers & Risk Assessment'}
            {phase === 2 && 'Phase 2: Pharmacy Inventory & Substantive Claims Testing'}
            {phase === 3 && 'Phase 3: Client Discussion, Written SA 265 Letter & Sign-Off'}
            {phase === 4 && 'Hospital Engagement Debrief & Extended Audit Review'}
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            {phase === 1 &&
              'Match the randomized Patient Discharge Summaries to their TPA Claims, inspect the full Admission Register, TPA Revisions, Pharmacy Issues & Expiry Stock below, and complete the risk assessment.'}
            {phase === 2 &&
              'Mark near-expiry drugs on the randomized pharmacy shelf, then test post-discharge TPA amendments and short-expiry batches across the full hospital binder.'}
            {phase === 3 &&
              'Respond to CFO pushback, draft your SA 265 Management Letter & Adjustment Schedule, and finalize your Hospital Board governance sign-off.'}
            {phase === 4 &&
              'Review your primary consequence outcome together with the complete Extended Audit File debrief (issues found vs. missed, proving documents, standard references, and 3 exam-style questions).'}
          </p>
        </div>

        {/* 30–40 Min Pacing Strip & Concept Refresher */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0F2942]">
              City Care Hospital Extended File · FY 2025–26 Draft PBT ₹300.00 Lakh (Overall Materiality: 5% [Engagement Benchmark])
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
            SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.conceptRefresher && (
              <div className="rounded-xl bg-[#0B1120] p-1">
                <ConceptRefresherCard
                  config={SPECIALIZED_HOSPITAL_EXTENSION.interSupport.conceptRefresher}
                  hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                  onOpenRefresher={handleOpenExtRefresher}
                />
              </div>
            )}
        </div>

        {/* PHASE 1: Split-Screen Patient vs TPA Matcher + Extended Exhibits & Risk */}
        {phase === 1 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* Left: Patient Discharge Summaries */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#0F2942]">
                    Patient Discharge Summaries (Medical Records)
                  </h2>
                  <span className="text-xs text-slate-500">Step 1: Select</span>
                </div>
                {session.patients.map((pat) => {
                  const isSelected = selectedPatientId === pat.id;
                  const pairedClaim = session.claims.find(
                    (c) => c.id === matchedPairs[pat.id]
                  );
                  return (
                    <button
                      key={pat.id}
                      type="button"
                      disabled={phase1Locked}
                      onClick={() =>
                        setSelectedPatientId(isSelected ? null : pat.id)
                      }
                      className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F2942] text-white border-[#0F2942]'
                          : pairedClaim
                            ? 'bg-slate-50 border-slate-300'
                            : 'bg-white border-slate-200 hover:border-[#0F2942]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span
                          className={
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }
                        >
                          {pat.uhid}
                        </span>
                        <span className="font-semibold tabular-nums">
                          Tariff: {pat.approvedTariff}
                        </span>
                      </div>
                      <p className="text-sm font-semibold mt-1">
                        {pat.patientName} — {pat.procedure}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          isSelected ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        Admitted: {pat.admitDate} · Discharged:{' '}
                        <span className="font-semibold">{pat.dischargeDate}</span>
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pat.wardSummary}
                      </p>
                      {pairedClaim && (
                        <p
                          className={`text-xs font-mono mt-2 pt-2 border-t ${
                            isSelected
                              ? 'border-white/20 text-amber-300'
                              : 'border-slate-200 text-[#0F766E]'
                          }`}
                        >
                          Matched to {pairedClaim.claimNo} ({pairedClaim.claimAmount})
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right: TPA Insurance Claims */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#0F2942]">
                    TPA Insurance Claim Forms (Billing Dept.)
                  </h2>
                  <span className="text-xs text-slate-500">
                    Step 2: Pair &amp; Flag Fraud
                  </span>
                </div>
                {session.claims.map((claim) => {
                  const matchedPatient = session.patients.find(
                    (p) => matchedPairs[p.id] === claim.id
                  );
                  const isFlagged = flaggedFraudClaimId === claim.id;
                  return (
                    <div
                      key={claim.id}
                      onClick={() => handleSelectClaim(claim.id)}
                      className={`p-3.5 rounded-md border transition-colors ${
                        phase1Locked
                          ? claim.isFraudMismatch
                            ? 'bg-red-50/70 border-red-300'
                            : 'bg-emerald-50/40 border-slate-200'
                          : selectedPatientId
                            ? 'bg-teal-50/40 border-[#0F766E] cursor-pointer'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-500">
                          {claim.claimNo} · {claim.insurer}
                        </span>
                        <span className="font-semibold text-[#0F2942] tabular-nums">
                          Billed: {claim.claimAmount}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#0F172A] mt-1">
                        {claim.billedProcedure}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Billed Stay:{' '}
                        <span className="font-semibold">{claim.billedDates}</span>
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono text-slate-500">
                          {matchedPatient
                            ? `Paired: ${matchedPatient.patientName}`
                            : selectedPatientId
                              ? 'Click card to pair with selected patient'
                              : 'Unpaired'}
                        </span>
                        {!phase1Locked && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFlaggedFraudClaimId(isFlagged ? null : claim.id);
                            }}
                            className={`px-2.5 py-1 text-[11px] font-semibold rounded border cursor-pointer whitespace-nowrap ${
                              isFlagged
                                ? 'bg-[#991B1B] text-white border-[#991B1B]'
                                : 'bg-white text-[#991B1B] border-red-300 hover:bg-red-50'
                            }`}
                          >
                            {isFlagged ? 'Flagged as Fraud' : 'Flag Billing Fraud'}
                          </button>
                        )}
                      </div>
                      {phase1Locked && (
                        <p className="mt-2.5 pt-2 border-t border-slate-200 text-xs text-slate-700">
                          <span className="font-semibold">
                            {claim.isFraudMismatch
                              ? 'Fraud Confirmed: '
                              : 'Verified Clean: '}
                          </span>
                          {claim.mismatchReason}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-mono text-slate-600 tabular-nums">
                Matched: {Object.keys(matchedPairs).length}/
                {session.patients.length} · Fraud Flag:{' '}
                {flaggedFraudClaimId ? 'Selected' : 'Pending'}
              </p>
              {!phase1Locked ? (
                <button
                  type="button"
                  disabled={
                    Object.keys(matchedPairs).length < session.patients.length ||
                    !flaggedFraudClaimId
                  }
                  onClick={handleLockPhase1}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  Verify TPA Reconciliation
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer"
                >
                  <span>Inspect Pharmacy Drug Shelf &amp; Testing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Extended Inter File: Documents Room (8 min) & Risk Assessment (4 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DOCUMENTS (8 MIN) &amp; RISK ASSESSMENT (4 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Hospital Binder — Admission Register, TPA Claims, Pharmacy Issues &amp; Expiry List
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Examine all registers carefully, flag key evidence (leave out unrelated hospital utility/cafeteria logs), compute Overall Materiality, and evaluate billing-revision risks before testing.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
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
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 2: Pharmacy Drug Shelf + Extended Testing */}
        {phase === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {session.drugs.map((drug) => {
                const marked = writtenOffDrugIds.includes(drug.id);
                return (
                  <div
                    key={drug.id}
                    className={`rounded-lg border p-5 space-y-3 ${
                      phase2Locked
                        ? drug.mustWriteDown
                          ? 'bg-red-50/70 border-red-300'
                          : 'bg-white border-slate-200'
                        : marked
                          ? 'bg-[#0F2942] text-white border-[#0F2942]'
                          : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span
                        className={
                          marked && !phase2Locked
                            ? 'text-slate-300'
                            : 'text-slate-500'
                        }
                      >
                        {drug.batchNo} · {drug.category}
                      </span>
                      <span className="font-semibold tabular-nums">
                        {drug.stockValue}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold">{drug.drugName}</h3>
                    <p
                      className={`text-xs font-mono tabular-nums ${
                        marked && !phase2Locked
                          ? 'text-amber-300'
                          : drug.daysToExpiry <= 30
                            ? 'text-[#991B1B] font-semibold'
                            : 'text-slate-600'
                      }`}
                    >
                      Expiry: {drug.expiryDate} ({drug.daysToExpiry} days remaining)
                    </p>
                    {!phase2Locked ? (
                      <button
                        type="button"
                        onClick={() => toggleWriteOff(drug.id)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                          marked
                            ? 'bg-white text-[#0F2942] border-white'
                            : 'bg-[#F8FAFC] text-[#991B1B] border-red-300 hover:bg-red-50'
                        }`}
                      >
                        {marked ? 'Marked for Write-Off' : 'Mark for Write-Off'}
                      </button>
                    ) : (
                      <p className="text-xs text-slate-700 pt-2 border-t border-slate-200">
                        <span className="font-semibold">
                          {drug.mustWriteDown
                            ? 'Write-Off Required: '
                            : 'Healthy Stock: '}
                        </span>
                        {drug.reason}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              {!phase2Locked ? (
                <button
                  type="button"
                  disabled={writtenOffDrugIds.length === 0}
                  onClick={handleLockPhase2}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  Confirm Inventory Write-Offs
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer"
                >
                  <span>Proceed to Discussion &amp; Written Task</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Extended Inter File: Substantive Testing (12 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  TPA Amendments, Pharmacy Consumption &amp; Batch Expiry Testing
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch March 2026 TPA amendments against admission records and clinical pharmacy issues, record Condition/Criteria/Effect findings, and reconcile Adjusted Draft PBT.
                </p>
              </div>

              {SPECIALIZED_HOSPITAL_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_HOSPITAL_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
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
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 3: Extended Discussion & Written Letter + Core SA 265 Decision */}
        {phase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  CFO Governance Pushback &amp; SA 265 Board Letter With Adjustments
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Resolve CFO Dr. Kulkarni’s silent adjustment request, draft your formal SA 265 Management Letter &amp; Adjustment Schedule below, and complete your Hospital Board sign-off.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_HOSPITAL_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_HOSPITAL_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#991B1B] font-semibold">
                  CONTROL WEAKNESSES CONFIRMED · TPA BILLING FRAUD &amp; SHORT-EXPIRY STOCK
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  What is your required next step under SA 265?
                </h2>
                <p className="text-sm text-slate-600">
                  The Hospital CFO offers to silently pass a credit note for the
                  inflated TPA bill if you keep the finding out of the Board report.
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'A',
                      label:
                        'A. Ask the CFO to adjust the billing and drug entries silently without escalating to the Hospital Board.',
                      sub: 'Avoids Board friction but leaves internal control breakdown unaddressed.',
                    },
                    {
                      id: 'B',
                      label:
                        'B. Issue a formal Management Letter under SA 265 directly to the Hospital Board (TCWG) detailing billing fraud controls and pharmacy expiry failures.',
                      sub: 'Fulfils SA 265 & SA 240 governance communication duties.',
                    },
                    {
                      id: 'C',
                      label:
                        'C. Treat the billing discrepancy as a normal hospital clerical variance and sign clean.',
                      sub: 'Ignores systematic post-discharge revenue inflation.',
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
                  <span>Submit Hospital Working Paper</span>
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
                      ? 'RED PEN RIPPLE · SA 265 FAILURE'
                      : 'EQCR CLEARED · BOARD LETTER ACCEPTED'}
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
                  <span>Run New Randomized Case</span>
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
                caseData={SPECIALIZED_HOSPITAL_EXTENSION}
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
          aria-label="Hospital Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  City Care Hospital — Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Admission Register, TPA Claims, Pharmacy Issues &amp; Closing Drug Expiry List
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
                exhibits={SPECIALIZED_HOSPITAL_EXTENSION.exhibits}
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
