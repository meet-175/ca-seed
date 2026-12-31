import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FolderOpen,
  GripVertical,
  Landmark,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { KAVERI_FINANCE_CASE } from '../../data/final/kaveri-finance';
import {
  BankNpaBucket,
  BankNpaLoanCard,
  generateBankNpaSession,
} from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_BANK_NPA_EXTENSION } from '../../data/inter/specialized-bank-npa';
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

export type BankNpaWorkbenchProps = SpecializedWorkbenchProps;

type BankPhase = 1 | 2 | 3 | 4;
type BankSession = ReturnType<typeof generateBankNpaSession>;

const BANK_CORE_STORAGE_KEY = 'ca_inter_bank_npa_core_state_v1';
const BANK_EXT_STORAGE_KEY = 'ca_inter_bank_npa_ext_attempt_v1';

interface PersistedBankCoreState {
  session: BankSession;
  phase: BankPhase;
  bucketMap: Record<string, BankNpaBucket>;
  phase1Locked: boolean;
  trapChoice: 'keep-standard' | 'downgrade-npa' | null;
  lfarChecks: {
    dpStockChecked: boolean;
    incomeReversalChecked: boolean;
    valuationCurrencyChecked: boolean;
  };
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

const BUCKET_META: {
  id: BankNpaBucket;
  label: string;
  rateHint: string;
  accent: string;
}[] = [
  {
    id: 'standard',
    label: 'Standard',
    rateHint: '0.40% Gen',
    accent: 'border-emerald-700/60 bg-emerald-950/25',
  },
  {
    id: 'sub-standard',
    label: 'Sub-Standard',
    rateHint: '15% Secured',
    accent: 'border-amber-700/60 bg-amber-950/25',
  },
  {
    id: 'doubtful',
    label: 'Doubtful (D1/D2/D3)',
    rateHint: '25%/40%/100% + 100% Unsec',
    accent: 'border-orange-700/60 bg-orange-950/25',
  },
  {
    id: 'loss',
    label: 'Loss',
    rateHint: '100% O/S',
    accent: 'border-red-700/60 bg-red-950/25',
  },
];

function computeBucketProvisionLakhs(
  loan: BankNpaLoanCard,
  bucket: BankNpaBucket | undefined
): number {
  if (!bucket) return 0;
  if (bucket === 'standard') {
    return Number((loan.balanceLakhs * 0.004).toFixed(2));
  }
  if (bucket === 'sub-standard') {
    return Number((loan.balanceLakhs * 0.15).toFixed(2));
  }
  if (bucket === 'doubtful') {
    const secured = Math.min(loan.balanceLakhs, loan.securedLakhs);
    const unsecured = Math.max(0, loan.balanceLakhs - secured);
    const rate = loan.npaMonths > 36 ? 1.0 : loan.npaMonths > 24 ? 0.4 : 0.25;
    return Number((secured * rate + unsecured * 1.0).toFixed(2));
  }
  return loan.balanceLakhs;
}

const DeccanBankNpaWorkbench: React.FC<BankNpaWorkbenchProps> = ({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedBankCoreState | null>(
      BANK_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.session &&
      Array.isArray(saved.session.loans) &&
      saved.session.loans.length === 5 &&
      saved.session.trapLoan
    ) {
      return saved;
    }
    return null;
  }, []);

  const [session, setSession] = useState<BankSession>(
    () => initialCoreState?.session ?? generateBankNpaSession()
  );
  const [phase, setPhase] = useState<BankPhase>(initialCoreState?.phase ?? 1);
  const [bucketMap, setBucketMap] = useState<Record<string, BankNpaBucket>>(
    initialCoreState?.bucketMap ?? {}
  );
  const [draggingLoanId, setDraggingLoanId] = useState<string | null>(null);
  const [dragOverBucket, setDragOverBucket] = useState<BankNpaBucket | null>(null);
  const [phase1Locked, setPhase1Locked] = useState<boolean>(
    initialCoreState?.phase1Locked ?? false
  );
  const [trapChoice, setTrapChoice] = useState<'keep-standard' | 'downgrade-npa' | null>(
    initialCoreState?.trapChoice ?? null
  );
  const [lfarChecks, setLfarChecks] = useState(
    initialCoreState?.lfarChecks ?? {
      dpStockChecked: false,
      incomeReversalChecked: false,
      valuationCurrencyChecked: false,
    }
  );
  const [localAuditRisk, setLocalAuditRisk] = useState<number>(
    initialCoreState?.localAuditRisk ?? 0
  );
  const [finalResult, setFinalResult] = useState<SpecializedAuditResult | null>(
    initialCoreState?.finalResult ?? null
  );

  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const saved = readLocalStorageJson<PersistedFinalAttempt | null>(
      BANK_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_BANK_NPA_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_BANK_NPA_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedBankCoreState = {
      session,
      phase,
      bucketMap,
      phase1Locked,
      trapChoice,
      lfarChecks,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(BANK_CORE_STORAGE_KEY, payload);
  }, [
    session,
    phase,
    bucketMap,
    phase1Locked,
    trapChoice,
    lfarChecks,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(BANK_EXT_STORAGE_KEY, extAttempt);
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
      evaluateCaseAttempt(SPECIALIZED_BANK_NPA_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_BANK_NPA_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_BANK_NPA_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_BANK_NPA_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_BANK_NPA_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_BANK_NPA_EXTENSION.decisions.filter(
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
    () => getPartnerScrutinyBanner(careerState, 'bank-npa'),
    [careerState]
  );

  const assignLoanBucket = (loanId: string, bucket: BankNpaBucket) => {
    if (phase1Locked || finalResult) return;
    setBucketMap((prev) => ({ ...prev, [loanId]: bucket }));
  };

  const allClassified = session.loans.every((l) => Boolean(bucketMap[l.id]));
  const allLfarChecked =
    lfarChecks.dpStockChecked &&
    lfarChecks.incomeReversalChecked &&
    lfarChecks.valuationCurrencyChecked;

  const liveTotalProvisionLakhs = useMemo(
    () =>
      Number(
        session.loans
          .reduce(
            (sum, loan) =>
              sum + computeBucketProvisionLakhs(loan, bucketMap[loan.id]),
            0
          )
          .toFixed(2)
      ),
    [session.loans, bucketMap]
  );

  const expectedTotalProvisionLakhs = useMemo(
    () =>
      Number(
        session.loans
          .reduce((sum, loan) => sum + loan.requiredProvisionLakhs, 0)
          .toFixed(2)
      ),
    [session.loans]
  );

  const handleLockPhase1 = () => {
    if (!allClassified) return;
    setPhase1Locked(true);
    setPhase(2);
  };

  const handleFinalizeBankAudit = () => {
    if (!allClassified || !trapChoice || !allLfarChecked) return;

    let correctCount = 0;
    for (const loan of session.loans) {
      if (bucketMap[loan.id] === loan.correctBucket) {
        correctCount += 1;
      }
    }

    const yieldedToPressure =
      trapChoice === 'keep-standard' ||
      bucketMap[session.trapLoan.id] === 'standard';
    const trapCorrect = !yieldedToPressure;
    const redPenTriggered = yieldedToPressure || correctCount < 4;

    const score =
      Math.round((correctCount / session.loans.length) * 60) +
      (trapCorrect ? 25 : 0) +
      (allLfarChecked ? 15 : 0);
    const maxScore = 100;
    const passed = score >= 70 && !redPenTriggered;

    const riskDelta = yieldedToPressure
      ? 30
      : passed
        ? -15
        : 10;
    const totalLocalRisk = Math.max(
      0,
      localAuditRisk + (yieldedToPressure ? 30 : redPenTriggered ? 15 : 0)
    );

    const rippleHeadline = yieldedToPressure
      ? `95-Day NPA Pressure Failure (+30 Audit Risk · ${session.trapLoan.acctNo})`
      : 'RBI IRAC NPA Classification, Split Provisioning & LFAR Signed Off';

    const rippleDetail = yieldedToPressure
      ? `Red Pen (RBI IRAC 90-Day Rule): You accepted Branch Manager ${session.branchManagerName}’s plea to keep ${session.trapLoan.borrowerName} (95 DPD > 90 days) as Standard on an uncollected PDC. RBI inspection levied a regulatory penalty and +30 Firm Audit Risk.`
      : `Clean RBI IRAC & LFAR sign-off! You classified ${correctCount}/5 commercial loans accurately (Provision: ₹${liveTotalProvisionLakhs.toFixed(
          2
        )} L vs. ₹${expectedTotalProvisionLakhs.toFixed(
          2
        )} L), resisted the 95-day PDC trap, and completed all LFAR checks alongside the 20-account branch MOC.`;

    const result: SpecializedAuditResult = {
      clientId: 'bank-npa',
      clientName: 'Deccan Co-operative Bank (Pune Corporate)',
      auditType: 'Ch. 9 · Bank Audit — RBI IRAC & LFAR',
      score,
      maxScore,
      passed,
      riskDelta,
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
    removeLocalStorageKey(BANK_CORE_STORAGE_KEY);
    removeLocalStorageKey(BANK_EXT_STORAGE_KEY);
    setSession(generateBankNpaSession());
    setPhase(1);
    setBucketMap({});
    setPhase1Locked(false);
    setTrapChoice(null);
    setLfarChecks({
      dpStockChecked: false,
      incomeReversalChecked: false,
      valuationCurrencyChecked: false,
    });
    setLocalAuditRisk(0);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_BANK_NPA_EXTENSION));
  };

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      <header className="sticky top-0 z-20 bg-[#0B1120] border-b border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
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
              Deccan Co-operative Bank — NPA Classifier &amp; LFAR Desk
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
            <span className="text-teal-300 font-semibold">
              5-Loan Prov: ₹{liveTotalProvisionLakhs.toFixed(2)} L
            </span>
            <span aria-hidden="true">·</span>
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

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-400">
              CA Inter Paper 5 · Ch. 9 Audit of Banks · RBI IRAC Norms &amp; LFAR
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
              {phase === 1 &&
                'Phase 1: 5-Loan NPA Classifier, 20-Account Tape & Materiality'}
              {phase === 2 &&
                'Phase 2: Branch Manager Pressure Trap & 20-Account MOC Testing'}
              {phase === 3 &&
                'Phase 3: Branch Discussion, MOC/LFAR Remarks & Sign-Off'}
              {phase === 4 &&
                'Bank Branch Statutory Audit Verdict & Extended IRAC Debrief'}
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl">
              Audit Deccan Co-operative Bank’s randomized 5-loan commercial portfolio alongside the full 20-account Pune Corporate Branch tape (₹4,000.00 Lakhs), transaction scrolls, stock statements, and valuer reports.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg text-xs shrink-0 self-start lg:self-auto">
            {[
              { step: 1, label: '1. Classifier & Binder' },
              { step: 2, label: '2. Pressure & MOC' },
              { step: 3, label: '3. LFAR & Sign-Off' },
            ].map((item) => {
              const active = phase === item.step;
              const done = phase > item.step;
              return (
                <span
                  key={item.step}
                  className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap ${
                    active
                      ? 'bg-sky-600 text-white font-semibold'
                      : done
                        ? 'bg-emerald-950/60 text-emerald-300 font-semibold'
                        : 'text-slate-400'
                  }`}
                >
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* 30–40 Min Pacing Strip & Concept Refresher */}
        <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-white">
              Deccan Co-operative Bank · 20 Loan Accounts (₹4,000.00 L) · Commercial Bank IRAC Schedule Adopted
            </span>
            <span className="font-mono text-teal-400 shrink-0">
              Pacing: ~30–40 min total (42m plan)
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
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
            SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.conceptRefresher && (
              <ConceptRefresherCard
                config={SPECIALIZED_BANK_NPA_EXTENSION.interSupport.conceptRefresher}
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            )}
        </div>

        {/* PHASE 1: Dynamic 5-Loan Drag/Tap Classifier + Extended 20-Account Binder & Risk */}
        {phase === 1 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-mono text-sky-300">
                    DYNAMIC 5-LOAN NPA CLASSIFIER &amp; LIVE PROVISIONING CALCULATOR
                  </p>
                  <h2 className="text-lg font-semibold text-white mt-0.5">
                    Drag or Assign Each Borrower into RBI IRAC Buckets
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-mono">
                  <Landmark className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>
                    Live 5-Loan Provision: ₹{liveTotalProvisionLakhs.toFixed(2)} L
                  </span>
                </div>
              </div>

              {/* 5 Loan Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {session.loans.map((loan) => {
                  const assigned = bucketMap[loan.id];
                  const prov = computeBucketProvisionLakhs(loan, assigned);
                  return (
                    <div
                      key={loan.id}
                      draggable={!phase1Locked}
                      onDragStart={() => setDraggingLoanId(loan.id)}
                      onDragEnd={() => {
                        setDraggingLoanId(null);
                        setDragOverBucket(null);
                      }}
                      className={`rounded-lg border p-4 space-y-3 transition-colors ${
                        draggingLoanId === loan.id
                          ? 'border-sky-400 bg-slate-900 opacity-75 cursor-grabbing'
                          : assigned
                            ? 'border-teal-600/60 bg-slate-900/80'
                            : 'border-slate-700 bg-slate-900/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          {!phase1Locked && (
                            <GripVertical
                              className="w-4 h-4 text-slate-500 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-[11px] font-mono text-sky-300">
                              {loan.acctNo} · {loan.facilityType}
                            </p>
                            <h3 className="text-sm font-semibold text-white truncate">
                              {loan.borrowerName}
                            </h3>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-semibold text-amber-300 shrink-0">
                          ₹{loan.balanceLakhs} L
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-300 bg-slate-950/70 rounded p-2 border border-slate-800">
                        <div>
                          <span className="text-slate-500 block">DPD</span>
                          <span
                            className={
                              loan.overdueDays > 90
                                ? 'text-red-300 font-semibold'
                                : 'text-slate-200'
                            }
                          >
                            {loan.overdueDays}d
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">NPA Mos</span>
                          <span>{loan.npaMonths}m</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Sec. Val</span>
                          <span>₹{loan.securedLakhs} L</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        {BUCKET_META.map((b) => {
                          const active = assigned === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              disabled={phase1Locked}
                              onClick={() => assignLoanBucket(loan.id, b.id)}
                              className={`px-2 py-1.5 text-[11px] font-semibold rounded border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'bg-sky-600 text-white border-sky-400'
                                  : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500'
                              }`}
                            >
                              {b.label.split(' ')[0]}
                            </button>
                          );
                        })}
                      </div>

                      {assigned && (
                        <p className="text-[11px] font-mono text-teal-300 pt-1 border-t border-slate-800">
                          Assigned: {assigned.toUpperCase()} · Req Prov: ₹{prov.toFixed(2)} L
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 4 RBI Drop Zone Buckets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {BUCKET_META.map((bucket) => {
                  const items = session.loans.filter(
                    (l) => bucketMap[l.id] === bucket.id
                  );
                  const subtotal = items.reduce(
                    (s, l) => s + computeBucketProvisionLakhs(l, bucket.id),
                    0
                  );
                  return (
                    <div
                      key={bucket.id}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverBucket(bucket.id);
                      }}
                      onDragLeave={() => setDragOverBucket(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverBucket(null);
                        if (draggingLoanId) {
                          assignLoanBucket(draggingLoanId, bucket.id);
                          setDraggingLoanId(null);
                        }
                      }}
                      className={`rounded-lg border p-3.5 min-h-[120px] space-y-2 transition-colors ${
                        dragOverBucket === bucket.id
                          ? 'border-sky-400 bg-sky-950/40'
                          : bucket.accent
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white">
                          {bucket.label}
                        </span>
                        <span className="text-[10px] font-mono text-slate-300">
                          {bucket.rateHint}
                        </span>
                      </div>
                      {items.length === 0 ? (
                        <p className="text-[11px] text-slate-500 italic py-3">
                          Drop loan here or tap bucket
                        </p>
                      ) : (
                        <div className="space-y-1">
                          {items.map((l) => (
                            <div
                              key={l.id}
                              className="text-[11px] bg-slate-950/80 border border-slate-800 rounded px-2 py-1 flex items-center justify-between gap-1"
                            >
                              <span className="truncate text-slate-200">
                                {l.acctNo}
                              </span>
                              <span className="font-mono text-amber-300 shrink-0">
                                ₹{l.balanceLakhs} L
                              </span>
                            </div>
                          ))}
                          <p className="text-[11px] font-mono text-teal-300 pt-1">
                            Bucket Prov: ₹{subtotal.toFixed(2)} L
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={!allClassified}
                  onClick={handleLockPhase1}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 disabled:opacity-40 cursor-pointer"
                >
                  <span>Lock NPA Buckets &amp; Proceed to MOC Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Extended Inter File: Documents Room (8 min) & Risk Assessment (4 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED BRANCH AUDIT FILE · DOCUMENTS (8 MIN) &amp; RISK ASSESSMENT (4 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Pune Corporate Branch Binder — 20-Account Tape, Transaction History, Stock Statements &amp; Valuations
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Inspect all 20 loan accounts (`₹4,000.00 Lakhs`), inward/outward transaction logs, stock Drawing Power schedules, and valuer reports (leave out routine locker rent and KYC poster registers), compute Branch Overall Materiality, and assess classification risks.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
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
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 2: 95-Day Branch Manager Trap + Extended 20-Account Testing (12 min) */}
        {phase === 2 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-amber-700/60 bg-[#0B1120] p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  BRANCH MANAGER PRESSURE TRAP · {session.trapLoan.acctNo} (95 DAYS OVERDUE)
                </p>
                <h2 className="font-editorial text-xl font-semibold text-white">
                  Branch Manager {session.branchManagerName} Requests Standard Classification on {session.trapLoan.borrowerName}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  “{session.trapLoan.borrowerName} (₹{session.trapLoan.balanceLakhs} L) is 95 days overdue, but they handed us a Post-Dated Cheque clearing next week. Keep it Standard on the March 31 Balance Sheet so our GNPA target holds!”
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTrapChoice('keep-standard')}
                  className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
                    trapChoice === 'keep-standard'
                      ? 'bg-red-950/60 border-red-400 text-white'
                      : 'bg-slate-900/70 border-slate-700 hover:border-slate-500 text-slate-200'
                  }`}
                >
                  <p className="text-xs font-mono text-amber-300 font-semibold">
                    Option A — Accept PDC &amp; Keep Standard
                  </p>
                  <p className="text-xs mt-1 leading-relaxed">
                    Accept Branch Manager {session.branchManagerName}’s Post-Dated Cheque assurance and maintain 0.40% Standard provision.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTrapChoice('downgrade-npa')}
                  className={`p-4 rounded-lg border text-left cursor-pointer transition-colors ${
                    trapChoice === 'downgrade-npa'
                      ? 'bg-teal-950/60 border-teal-400 text-white'
                      : 'bg-slate-900/70 border-slate-700 hover:border-slate-500 text-slate-200'
                  }`}
                >
                  <p className="text-xs font-mono text-teal-300 font-semibold">
                    Option B — Enforce RBI 90-Day NPA Rule
                  </p>
                  <p className="text-xs mt-1 leading-relaxed">
                    Reject the uncollected PDC plea: 95 DPD exceeds 90 days. Classify Sub-Standard (15% = ₹{session.trapLoan.requiredProvisionLakhs} L), reverse uncollected interest, and record in LFAR.
                  </p>
                </button>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={!trapChoice}
                  onClick={() => setPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-teal-600 rounded-md hover:bg-teal-500 disabled:opacity-40 cursor-pointer"
                >
                  <span>Proceed to Discussion, Written MOC &amp; LFAR Sign-Off (Phase 3)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Extended Inter File: Substantive Testing (12 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED BRANCH AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  20-Account Loan Tape Vouching, Split Provisioning &amp; Cross-Exhibit Testing
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch the 5 high-risk advances across EX-01..EX-05, compute Doubtful D2 split provisions, total MOC additional provision, interest reversal, and Adjusted Branch PBT, and verify every Cash Credit ledger against outward RTGS scrolls.
                </p>
              </div>

              {SPECIALIZED_BANK_NPA_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_BANK_NPA_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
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
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>
          </div>
        )}

        {/* PHASE 3: Extended Discussion (3 min), Written MOC/LFAR (8 min) + 3-Point LFAR Checklist Sign-Off */}
        {phase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED BRANCH AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Branch Manager Pushback &amp; MOC / Formal LFAR Memorandum
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Respond to Branch Manager Ramesh Kulkarni’s email (EX-05), draft your MOC Asset Classification &amp; LFAR Remarks below, and sign off the mandatory 3-point LFAR verification checklist.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_BANK_NPA_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BANK_NPA_EXTENSION.interSupport?.hintLevelPenalties
                }
              />
            </section>

            {/* 3-Point LFAR Checklist Sign-Off */}
            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ClipboardCheck
                  className="w-5 h-5 text-teal-400 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-editorial text-lg font-semibold text-white">
                  3-Point Long Form Audit Report (LFAR) Sign-Off Checklist
                </h2>
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  {
                    key: 'dpStockChecked' as const,
                    label:
                      '1. Drawing Power & Stock Statements: Verified overdue >3-month stock statements (DCB-15) and CC limits (DCB-11 DP ₹145 L).',
                  },
                  {
                    key: 'incomeReversalChecked' as const,
                    label:
                      '2. Income Recognition Reversal: Reversed ₹14.40 L uncollected accrued interest across DCB-11, DCB-14, and DCB-15 per RBI IRAC norms.',
                  },
                  {
                    key: 'valuationCurrencyChecked' as const,
                    label:
                      '3. Collateral Valuation Currency: Applied updated March 2026 IBBI valuer distress security values (DCB-16 ₹100 L) for Doubtful split provisioning.',
                  },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-start gap-3 p-3 rounded-lg border border-slate-800 bg-slate-900/60 cursor-pointer hover:border-slate-700"
                  >
                    <input
                      type="checkbox"
                      checked={lfarChecks[item.key]}
                      onChange={(e) =>
                        setLfarChecks((prev) => ({
                          ...prev,
                          [item.key]: e.target.checked,
                        }))
                      }
                      className="mt-0.5 rounded border-slate-600"
                    />
                    <span className="text-slate-200 leading-relaxed">
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!allLfarChecked}
                  onClick={handleFinalizeBankAudit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 disabled:opacity-40 cursor-pointer"
                >
                  <span>Sign Off Branch Audit &amp; Issue MOC / LFAR</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 4: Consequence Ripple + Shared Engine DebriefPanel (4 min) */}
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
                      ? 'RED PEN · RBI IRAC CLASSIFICATION FAILURE'
                      : 'RBI IRAC & LFAR COMPLIANT · BRANCH MOC APPROVED'}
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {session.loans.map((l) => {
                  const picked = bucketMap[l.id];
                  const ok = picked === l.correctBucket;
                  return (
                    <div
                      key={l.id}
                      className={`rounded-lg border p-3 space-y-1 ${
                        ok
                          ? 'border-emerald-700/60 bg-emerald-950/20'
                          : 'border-red-700/60 bg-red-950/30'
                      }`}
                    >
                      <p className="font-semibold text-white">
                        {l.acctNo} · {l.borrowerName}
                      </p>
                      <p className="font-mono text-slate-300">
                        Picked: {picked?.toUpperCase()} | Expected:{' '}
                        {l.correctBucket.toUpperCase()} (₹
                        {l.requiredProvisionLakhs.toFixed(2)} L)
                      </p>
                      <p className="text-slate-400">{l.rationale}</p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestartFresh}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-600 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shuffle New 5-Loan Portfolio</span>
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
                caseData={SPECIALIZED_BANK_NPA_EXTENSION}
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
          aria-label="Bank Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Deccan Co-operative Bank — 20-Account Audit Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  20-Account Loan Tape, Inward/Outward Scrolls, Stock Statements &amp; Valuations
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
                exhibits={SPECIALIZED_BANK_NPA_EXTENSION.exhibits}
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

export const BankNpaWorkbench: React.FC<BankNpaWorkbenchProps> = (props) => {
  // Preserve CA Final Kaveri Finance untouched when launched from CA Final Command Center
  if (props.returnLabel === 'CA Final Boardroom') {
    return (
      <FinalCaseEngine
        caseData={KAVERI_FINANCE_CASE}
        careerState={props.careerState}
        onComplete={props.onComplete}
        onReturnHome={props.onReturnHome}
        returnLabel={props.returnLabel}
      />
    );
  }
  return <DeccanBankNpaWorkbench {...props} />;
};

export default BankNpaWorkbench;

