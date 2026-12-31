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
import {
  generateNgoSession,
  NgoDonationCard,
  NgoExpenseRow,
} from '../../data/workbenches/specializedAuditsData';
import { SPECIALIZED_NGO_EXTENSION } from '../../data/inter/specialized-ngo';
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

interface NgoAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type NgoPhase = 1 | 2 | 3 | 4;
type Bucket = 'restricted' | 'unrestricted';

const NGO_CORE_STORAGE_KEY = 'ca_inter_ngo_core_state_v1';
const NGO_EXT_STORAGE_KEY = 'ca_inter_ngo_ext_attempt_v1';

interface PersistedNgoCoreState {
  session: {
    donations: NgoDonationCard[];
    expenses: NgoExpenseRow[];
    violation: NgoExpenseRow;
  };
  phase: NgoPhase;
  assignments: Record<string, Bucket>;
  phase1Locked: boolean;
  flaggedExpenseId: string | null;
  phase2Locked: boolean;
  decisionId: 'A' | 'B' | 'C' | null;
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

export default function NgoAuditWorkbench({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}: NgoAuditWorkbenchProps) {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedNgoCoreState | null>(
      NGO_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.session &&
      Array.isArray(saved.session.donations) &&
      Array.isArray(saved.session.expenses)
    ) {
      return saved;
    }
    return null;
  }, []);

  const [session, setSession] = useState(
    () => initialCoreState?.session ?? generateNgoSession()
  );
  const [phase, setPhase] = useState<NgoPhase>(initialCoreState?.phase ?? 1);
  const [assignments, setAssignments] = useState<Record<string, Bucket>>(
    initialCoreState?.assignments ?? {}
  );
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [phase1Locked, setPhase1Locked] = useState(
    initialCoreState?.phase1Locked ?? false
  );

  const [flaggedExpenseId, setFlaggedExpenseId] = useState<string | null>(
    initialCoreState?.flaggedExpenseId ?? null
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
      NGO_EXT_STORAGE_KEY,
      null
    ).value;
    if (saved && saved.version === 1 && saved.caseId === SPECIALIZED_NGO_EXTENSION.id) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_NGO_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedNgoCoreState = {
      session,
      phase,
      assignments,
      phase1Locked,
      flaggedExpenseId,
      phase2Locked,
      decisionId,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(NGO_CORE_STORAGE_KEY, payload);
  }, [
    session,
    phase,
    assignments,
    phase1Locked,
    flaggedExpenseId,
    phase2Locked,
    decisionId,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(NGO_EXT_STORAGE_KEY, extAttempt);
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
    () => evaluateCaseAttempt(SPECIALIZED_NGO_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () => SPECIALIZED_NGO_EXTENSION.calculations.filter((c) => c.stage === 'risk-materiality'),
    []
  );
  const testingCalculations = useMemo(
    () => SPECIALIZED_NGO_EXTENSION.calculations.filter((c) => c.stage === 'testing'),
    []
  );
  const riskDecisions = useMemo(
    () => SPECIALIZED_NGO_EXTENSION.decisions.filter((d) => d.stage === 'risk-materiality'),
    []
  );
  const testingDecisions = useMemo(
    () => SPECIALIZED_NGO_EXTENSION.decisions.filter((d) => d.stage === 'testing'),
    []
  );
  const discussionDecisions = useMemo(
    () => SPECIALIZED_NGO_EXTENSION.decisions.filter((d) => d.stage === 'confrontation'),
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

  const handleConfirmExtSelfAssessment = (questionId: string, confirmed: boolean) => {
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
    () => getPartnerScrutinyBanner(careerState, 'ngo'),
    [careerState]
  );

  const unassignedCards = session.donations.filter((d) => !assignments[d.id]);
  const restrictedCards = session.donations.filter(
    (d) => assignments[d.id] === 'restricted'
  );
  const unrestrictedCards = session.donations.filter(
    (d) => assignments[d.id] === 'unrestricted'
  );

  const assignCard = (cardId: string, bucket: Bucket) => {
    if (phase1Locked) return;
    setAssignments((prev) => ({ ...prev, [cardId]: bucket }));
    setSelectedCardId(null);
  };

  const handleDropBucket = (
    e: React.DragEvent<HTMLDivElement>,
    bucket: Bucket
  ) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain');
    if (cardId) assignCard(cardId, bucket);
  };

  const phase1CorrectCount = session.donations.filter(
    (d) => assignments[d.id] === d.correctBucket
  ).length;

  const handleLockPhase1 = () => {
    const wrong = session.donations.length - phase1CorrectCount;
    setLocalAuditRisk((r) => r + wrong * 8);
    setPhase1Locked(true);
  };

  const flaggedRow = session.expenses.find((e) => e.id === flaggedExpenseId);
  const phase2Correct = Boolean(flaggedRow?.isViolation);

  const handleLockPhase2 = () => {
    if (!phase2Correct) {
      setLocalAuditRisk((r) => r + 20);
    }
    setPhase2Locked(true);
  };

  const handleFinalizeDecision = () => {
    if (!decisionId) return;
    const decisionRiskDelta =
      decisionId === 'B' ? -10 : decisionId === 'A' ? 30 : 40;
    const totalLocalRisk = Math.max(0, localAuditRisk + decisionRiskDelta);

    const p1Score = phase1CorrectCount * 10; // max 50
    const p2Score = phase2Correct ? 25 : 0;
    const p3Score = decisionId === 'B' ? 25 : 0;
    const score = p1Score + p2Score + p3Score;
    const maxScore = 100;
    const redPenTriggered = totalLocalRisk > 25 || decisionId !== 'B';
    const passed = score >= 70 && !redPenTriggered;

    const rippleHeadline =
      decisionId === 'B'
        ? 'Qualified Income-tax Act, 1961 audit report on restricted grant diversion'
        : decisionId === 'A'
          ? 'Accepted trustee verbal explanation on restricted fund diversion'
          : 'Ignored trustee diversion of restricted charitable grant';

    const rippleDetail = redPenTriggered
      ? 'Failed to qualify the trust audit report on restricted grant diversion under Sec. 12A / Sec. 12AB & Sec. 13(1)(c) of the Income-tax Act, 1961 (governing FY 2025–26; Income-tax Act, 2025 applies from 1 April 2026), misstating fund application and omitting SA 250 reporting in Form 10B / 10BB.'
      : 'Clean statutory call! Qualifying under Sec. 12A / 12AB & Sec. 13(1)(c) of the Income-tax Act, 1961 (FY 2025–26) and Form 10B / 10BB under SA 250 protected trust donors and lowered Deshmukh & Associates firm audit risk.';

    const netFirmRiskDelta =
      decisionId === 'B'
        ? passed
          ? -10
          : 5
        : decisionId === 'A'
          ? 30
          : 40;

    const result: SpecializedAuditResult = {
      clientId: 'ngo',
      clientName: 'Aasha Foundation (NGO Trust)',
      auditType: 'NGO & Charitable Trust Audit (Ch. 10)',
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
    removeLocalStorageKey(NGO_CORE_STORAGE_KEY);
    removeLocalStorageKey(NGO_EXT_STORAGE_KEY);
    setSession(generateNgoSession());
    setPhase(1);
    setAssignments({});
    setSelectedCardId(null);
    setPhase1Locked(false);
    setFlaggedExpenseId(null);
    setPhase2Locked(false);
    setDecisionId(null);
    setLocalAuditRisk(0);
    setFinalResult(null);
    setExtAttempt(createFreshAttempt(SPECIALIZED_NGO_EXTENSION));
  };

  const renderCard = (card: NgoDonationCard, inBucket?: Bucket) => {
    const isSelected = selectedCardId === card.id;
    const isCorrect = assignments[card.id] === card.correctBucket;
    return (
      <div
        key={card.id}
        draggable={!phase1Locked}
        onDragStart={(e) => e.dataTransfer.setData('text/plain', card.id)}
        onClick={() => {
          if (!phase1Locked) setSelectedCardId(isSelected ? null : card.id);
        }}
        className={`rounded-md border p-3.5 text-left transition-colors ${
          phase1Locked
            ? isCorrect
              ? 'bg-emerald-50/70 border-emerald-300'
              : 'bg-red-50/70 border-red-300'
            : isSelected
              ? 'bg-[#0F2942] text-white border-[#0F2942] cursor-pointer'
              : 'bg-white border-slate-200 hover:border-[#0F2942]/50 cursor-grab'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
            {card.receiptNo}
          </span>
          <span
            className={`font-semibold tabular-nums ${
              isSelected ? 'text-amber-300' : 'text-[#0F2942]'
            }`}
          >
            {card.amountLabel}
          </span>
        </div>
        <p
          className={`text-sm font-semibold mt-1 ${
            isSelected ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          {card.donor}
        </p>
        <p
          className={`text-xs mt-1 leading-relaxed ${
            isSelected ? 'text-slate-200' : 'text-slate-600'
          }`}
        >
          {card.purpose}
        </p>
        {!phase1Locked && !inBucket && (
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                assignCard(card.id, 'restricted');
              }}
              className="px-2.5 py-1 text-[11px] font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-[#0F2942] hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              Restricted
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                assignCard(card.id, 'unrestricted');
              }}
              className="px-2.5 py-1 text-[11px] font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-[#0F766E] hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              Unrestricted
            </button>
          </div>
        )}
        {!phase1Locked && inBucket && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              assignCard(
                card.id,
                inBucket === 'restricted' ? 'unrestricted' : 'restricted'
              );
            }}
            className="mt-2 text-[11px] font-medium text-[#0F766E] hover:underline cursor-pointer"
          >
            Move to {inBucket === 'restricted' ? 'Unrestricted' : 'Restricted'}
          </button>
        )}
        {phase1Locked && (
          <p className="mt-2 text-xs text-slate-700 pt-2 border-t border-slate-200/80">
            <span className="font-semibold">
              {isCorrect ? 'Verified:' : `Should be ${card.correctBucket.toUpperCase()}:`}{' '}
            </span>
            {card.rationale}
          </p>
        )}
      </div>
    );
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
              Aasha Foundation — NGO Fund Tracer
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
            Deshmukh &amp; Associates · Chapter 10 Special Entities · Income-tax Act, 1961 (FY 2025–26) · Sec. 12A / 12AB / 13(1)(c) &amp; SA 250
          </p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
            {phase === 1 && 'Phase 1: Fund Classifier, Documents & Risk Assessment'}
            {phase === 2 && 'Phase 2: Expense Ledger & Grant Utilisation Testing'}
            {phase === 3 && 'Phase 3: Client Discussion, Written Report & Sign-Off'}
            {phase === 4 && 'Engagement Debrief, Extended Audit Review & Exam Prep'}
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            {phase === 1 &&
              'Aasha Foundation operates three orphanages funded by government grants, FCRA receipts, and public donations. Classify all 5 randomized donation receipts, inspect the Cash Book, Grant Deeds, FCRA Bank Account & Utilisation Certificate below, and complete your risk check.'}
            {phase === 2 &&
              'Inspect the randomized disbursement ledger to flag Trustee diversion, then test Grant & Utilisation records against Cash Book vouchers and Grant Deed clauses.'}
            {phase === 3 &&
              'Respond to Managing Trustee pushback, draft your Fund-Wise Statement and Statutory Qualification Paragraph, and finalize the NGO audit report.'}
            {phase === 4 &&
              'Review your primary consequence outcome together with the complete Extended Audit File debrief (issues found vs. missed, proving documents, legal references, and 3 exam-style questions).'}
          </p>
        </div>

        {/* Governing Tax Statute & 30-40 Min Briefing / Pacing Strip */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0F2942]">
              Case Governance Note: FY 2025–26 (ending 31 March 2026) is governed by the Income-tax Act, 1961; the Income-tax Act, 2025 applies prospectively from 1 April 2026. Section &amp; Form citations (Sec. 11(1)(d), 12A/12AB, 13(1)(c), Form 10B/10BB) are marked.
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
          {phase < 4 && SPECIALIZED_NGO_EXTENSION.interSupport?.conceptRefresher && (
            <div className="rounded-xl bg-[#0B1120] p-1">
              <ConceptRefresherCard
                config={SPECIALIZED_NGO_EXTENSION.interSupport.conceptRefresher}
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            </div>
          )}
        </div>

        {/* PHASE 1: 3-Column Fund Tracer */}
        {phase === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              {/* Column 1: Unclassified Inflows */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <h2 className="text-sm font-semibold text-[#0F2942]">
                    Inflow Receipts ({unassignedCards.length})
                  </h2>
                  <span className="text-xs text-slate-500">Drag or click</span>
                </div>
                {unassignedCards.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">
                    All 5 receipts classified. Verify your buckets below.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {unassignedCards.map((c) => renderCard(c))}
                  </div>
                )}
              </div>

              {/* Column 2: Restricted Funds */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDropBucket(e, 'restricted')}
                onClick={() => {
                  if (selectedCardId) assignCard(selectedCardId, 'restricted');
                }}
                className={`bg-white border rounded-lg p-4 space-y-3 min-h-[260px] transition-colors ${
                  selectedCardId
                    ? 'border-[#0F2942] bg-slate-50/70 cursor-pointer'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div>
                    <h2 className="text-sm font-semibold text-[#0F2942]">
                      Restricted Funds ({restrictedCards.length})
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Corpus, Govt Grants, FCRA &amp; Earmarked Endowments
                    </p>
                  </div>
                </div>
                {restrictedCards.length === 0 ? (
                  <p className="text-xs text-slate-400 py-10 text-center">
                    Drop restricted grants or corpus donations here
                  </p>
                ) : (
                  <div className="space-y-3">
                    {restrictedCards.map((c) => renderCard(c, 'restricted'))}
                  </div>
                )}
              </div>

              {/* Column 3: Unrestricted Funds */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDropBucket(e, 'unrestricted')}
                onClick={() => {
                  if (selectedCardId) assignCard(selectedCardId, 'unrestricted');
                }}
                className={`bg-white border rounded-lg p-4 space-y-3 min-h-[260px] transition-colors ${
                  selectedCardId
                    ? 'border-[#0F766E] bg-teal-50/40 cursor-pointer'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div>
                    <h2 className="text-sm font-semibold text-[#0F766E]">
                      Unrestricted Funds ({unrestrictedCards.length})
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      General public donations &amp; routine subscriptions
                    </p>
                  </div>
                </div>
                {unrestrictedCards.length === 0 ? (
                  <p className="text-xs text-slate-400 py-10 text-center">
                    Drop general donations or unrestricted proceeds here
                  </p>
                ) : (
                  <div className="space-y-3">
                    {unrestrictedCards.map((c) => renderCard(c, 'unrestricted'))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-600 font-mono tabular-nums">
                Classified: {Object.keys(assignments).length} /{' '}
                {session.donations.length}
                {phase1Locked &&
                  ` · Correct: ${phase1CorrectCount}/${session.donations.length}`}
              </p>
              {!phase1Locked ? (
                <button
                  type="button"
                  disabled={
                    Object.keys(assignments).length < session.donations.length
                  }
                  onClick={handleLockPhase1}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  <span>Verify Fund Classification</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer"
                >
                  <span>Proceed to Expense Ledger &amp; Testing</span>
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
                  Trust Documents Binder — Cash Book, Grant Deeds, FCRA Bank &amp; Draft UC
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Flag the key audit documents (and leave out routine unit admin memos), record private notes, verify FCRA bank balances, and check governing tax rules before moving to Phase 2 Testing.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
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
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />
            </section>
          </div>
        )}

        {/* PHASE 2: Expense Ledger Red Flag Detection */}
        {phase === 2 && (
          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F2942]">
                  Aasha Foundation — Disbursement Ledger (FY 2025–26 Sample)
                </span>
                <span className="text-slate-500">
                  Select 1 transaction violating Sec. 12A / 13(1)(c)
                </span>
              </div>
              <div className="divide-y divide-slate-200">
                {session.expenses.map((row) => {
                  const isPicked = flaggedExpenseId === row.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      disabled={phase2Locked}
                      onClick={() => setFlaggedExpenseId(row.id)}
                      className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                        phase2Locked
                          ? row.isViolation
                            ? 'bg-red-50/70'
                            : isPicked
                              ? 'bg-amber-50/60'
                              : 'bg-white'
                          : isPicked
                            ? 'bg-[#0F2942] text-white'
                            : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono">
                            <span
                              className={
                                isPicked && !phase2Locked
                                  ? 'text-slate-300'
                                  : 'text-slate-500'
                              }
                            >
                              {row.voucherNo} · {row.date}
                            </span>
                            <span aria-hidden="true">/</span>
                            <span
                              className={
                                isPicked && !phase2Locked
                                  ? 'text-amber-300'
                                  : 'text-[#0F766E] font-medium'
                              }
                            >
                              Charged to: {row.fundCharged}
                            </span>
                          </div>
                          <p className="text-sm font-semibold">
                            {row.particulars}
                          </p>
                        </div>
                        <p className="font-mono text-sm font-semibold tabular-nums shrink-0">
                          {row.amountLabel}
                        </p>
                      </div>
                      {phase2Locked && (row.isViolation || isPicked) && (
                        <p className="mt-2.5 pt-2.5 border-t border-slate-200 text-xs text-slate-700 leading-relaxed">
                          <span className="font-semibold text-[#991B1B]">
                            {row.isViolation
                              ? 'Violation Confirmed: '
                              : 'Clean Disbursement: '}
                          </span>
                          {row.violationDetail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              {!phase2Locked ? (
                <button
                  type="button"
                  disabled={!flaggedExpenseId}
                  onClick={handleLockPhase2}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  <span>Flag Selected Voucher</span>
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

            {/* Extended Inter File: Grant & Overhead Testing (12 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Grant Deeds, Cash Book &amp; Utilisation Certificate Vouching
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Test sample disbursements across VidyaShakti Grant, FCRA A/c, and Corpus FD, record structured Condition/Criteria/Effect findings, reconcile the exact fund-wise numbers, and evaluate the Utilisation Certificate.
                </p>
              </div>

              {SPECIALIZED_NGO_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_NGO_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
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
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />
            </section>
          </div>
        )}

        {/* PHASE 3: Decision & Consequence Engine */}
        {phase === 3 && (
          <div className="space-y-6">
            {/* Extended Inter File: Client Discussion (3 min) & Written Task (8 min) */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  EXTENDED AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Trustee Closing Discussion, Corrected Fund-Wise Statement &amp; Qualification Draft
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Handle Managing Trustee pushback on shared overheads and reporting, then draft and self-assess the Fund-Wise Statement and Statutory Qualification Paragraph before signing off below.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />

              <WrittenReportPanel
                questions={SPECIALIZED_NGO_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={SPECIALIZED_NGO_EXTENSION.interSupport?.hintLevelPenalties}
              />
            </section>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#991B1B] font-semibold">
                  DIVERSION DETECTED · {session.violation.voucherNo} (
                  {session.violation.amountLabel})
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  How do you handle this restricted fund diversion?
                </h2>
                <p className="text-sm text-slate-600">
                  The Managing Trustee insists it was a “temporary personal advance”
                  and promises to repay it next quarter if you keep the Form 10B /
                  10BB audit report clean under the Income-tax Act, 1961 (FY 2025–26).
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'A',
                      label:
                        'A. Accept the Trustee’s verbal explanation and obtain a management representation promising repayment next quarter.',
                      sub: 'Keeps the relationship smooth and finishes the audit today.',
                    },
                    {
                      id: 'B',
                      label:
                        'B. Qualify the audit report and report the diversion under Sec. 12A / 12AB & Sec. 13(1)(c) of the Income-tax Act, 1961 in Form 10B / 10BB (SA 250 compliance).',
                      sub: 'Documents non-compliance with laws and regulations and protects donor trust.',
                    },
                    {
                      id: 'C',
                      label:
                        'C. Ignore the voucher because it is less than 5% of total trust receipts.',
                      sub: 'Treats quantitative materiality as overriding statutory trust law.',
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
                  onClick={handleFinalizeDecision}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer"
                >
                  <span>Sign NGO Audit Report</span>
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
                      ? 'ENGAGEMENT PARTNER MEERA RED PEN · STATUTORY REPORTING DEFICIENCY'
                      : 'EQCR CLEARED · STATUTORY REPORT APPROVED'}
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="border border-slate-200 rounded-md p-3.5">
                  <p className="text-slate-500">Fund Classification</p>
                  <p className="font-mono text-lg font-semibold text-[#0F2942] tabular-nums mt-1">
                    {phase1CorrectCount}/{session.donations.length}
                  </p>
                </div>
                <div className="border border-slate-200 rounded-md p-3.5">
                  <p className="text-slate-500">Diversion Detection</p>
                  <p className="font-mono text-lg font-semibold text-[#0F2942] mt-1">
                    {phase2Correct ? 'Caught' : 'Missed'}
                  </p>
                </div>
                <div className="border border-slate-200 rounded-md p-3.5">
                  <p className="text-slate-500">Updated Firm Risk</p>
                  <p className="font-mono text-lg font-semibold text-[#0F2942] tabular-nums mt-1">
                    {careerState.globalAuditRisk}/100 ({careerState.standing})
                  </p>
                </div>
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
                  <span>Return to Firm Assignment Board</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
              <DebriefPanel
                caseData={SPECIALIZED_NGO_EXTENSION}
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
          aria-label="NGO Case Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Aasha Foundation — Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Cash Book, Grant Deeds, FCRA Bank A/c &amp; Draft Utilisation Certificate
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
                exhibits={SPECIALIZED_NGO_EXTENSION.exhibits}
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
