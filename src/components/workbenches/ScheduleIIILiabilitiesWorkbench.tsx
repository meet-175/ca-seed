import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderOpen,
  GripVertical,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  FirmCareerState,
  getPartnerScrutinyBanner,
  SpecializedAuditResult,
} from '../../types/careerHub';
import { SPECIALIZED_SCHEDULE_III_PART2_EXTENSION } from '../../data/inter/specialized-schedule-iii-part2';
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

interface ScheduleIIILiabilitiesWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type DeskPhase = 1 | 2 | 3 | 4;

const SCHEDULE_III_PART2_CORE_STORAGE_KEY =
  'ca_inter_schedule_iii_part2_core_state_v1';
const SCHEDULE_III_PART2_EXT_STORAGE_KEY =
  'ca_inter_schedule_iii_part2_ext_attempt_v1';

type AuditAssertion =
  | 'Existence'
  | 'Completeness'
  | 'Valuation'
  | 'Rights & Obligations'
  | 'Cut-off'
  | 'Presentation';

interface AuditCase {
  id: string;
  sectionTag: string;
  itemName: string;
  amountLabel: string;
  clientClaim: string;
  correctAssertion: AuditAssertion;
  acceptedAssertions?: AuditAssertion[];
  correctEvidence: string;
  drawerDocuments: string[];
  trapExplanation: string;
  statutoryRef: string;
}

const ASSERTION_OPTIONS: AuditAssertion[] = [
  'Existence',
  'Completeness',
  'Valuation',
  'Rights & Obligations',
  'Cut-off',
  'Presentation',
];

const PART2_AUDIT_CASES: AuditCase[] = [
  {
    id: 's3p2-msme-payables',
    sectionTag: 'Current Liabilities',
    itemName: 'Trade Payables (MSME)',
    amountLabel: '₹50.00 Lakh',
    clientClaim:
      'Trade payables include ₹50L owed to MSMEs, but no interest is provided for delayed payment.',
    correctAssertion: 'Completeness',
    acceptedAssertions: ['Completeness', 'Presentation'],
    correctEvidence: 'MSME Vendor Ageing Schedule & Udyam Certificates',
    drawerDocuments: [
      'MSME Vendor Ageing Schedule & Udyam Certificates',
      'Board Resolution',
      'Fixed Deposit Receipts',
      'Legal Opinion',
    ],
    trapExplanation:
      'Section 22 of the MSMED Act, 2006 mandates providing compound interest on delayed payments to MSMEs and requires compulsory Schedule III disclosure of unpaid principal and interest.',
    statutoryRef: 'MSMED Act, 2006 Sec. 22 · Schedule III Trade Payables',
  },
  {
    id: 's3p2-lt-borrowings',
    sectionTag: 'Non-Current Liabilities',
    itemName: 'Long-Term Borrowings',
    amountLabel: '₹10.00 Crore',
    clientClaim:
      'We have a ₹10 Cr bank loan, but we showed the entire amount under Non-Current Liabilities.',
    correctAssertion: 'Presentation',
    correctEvidence: 'Loan Sanction Letter & Repayment Schedule',
    drawerDocuments: [
      'Loan Sanction Letter & Repayment Schedule',
      'Ageing Schedule',
      'Legal Opinion',
      'Board Resolution',
    ],
    trapExplanation:
      'Current maturities (the portion of long-term borrowings due within 12 months of March 31) must be reclassified out of Non-Current Liabilities to Current Liabilities (Short-Term Borrowings under amended Schedule III / Other Current Liabilities).',
    statutoryRef: 'Schedule III · Current Maturities of Long-Term Debt',
  },
  {
    id: 's3p2-provisions-contingent',
    sectionTag: 'Provisions & Notes',
    itemName: 'Provisions vs. Contingent Liabilities',
    amountLabel: '₹2.00 Crore',
    clientClaim:
      "We have a pending tax dispute of ₹2 Cr. We didn't make a provision because our lawyer says we will win.",
    correctAssertion: 'Presentation',
    acceptedAssertions: ['Presentation', 'Completeness'],
    correctEvidence: 'Legal Opinion & Tax Demand Order',
    drawerDocuments: [
      'Legal Opinion & Tax Demand Order',
      'Loan Sanction Letter',
      'Fixed Deposit Receipts',
      'Board Resolution',
    ],
    trapExplanation:
      'Under AS 29 / Ind AS 37, if the probability of outflow is "possible" (not remote), it must be disclosed as a Contingent Liability in the Notes to Accounts. If "probable", a Provision is required. Omitting it altogether misleads users.',
    statutoryRef: 'AS 29 / Ind AS 37 · Provisions & Contingent Liabilities',
  },
  {
    id: 's3p2-cwip',
    sectionTag: 'Non-Current Assets',
    itemName: 'Capital Work-in-Progress (CWIP)',
    amountLabel: '₹15.00 Crore',
    clientClaim: 'We have ₹15 Cr in CWIP for a new factory.',
    correctAssertion: 'Presentation',
    correctEvidence: 'CWIP Ageing Schedule & Project Completion Plan',
    drawerDocuments: [
      'CWIP Ageing Schedule & Project Completion Plan',
      'Legal Opinion',
      'Customer Advance Receipt',
      'Board Resolution',
    ],
    trapExplanation:
      'Schedule III mandates an Ageing Schedule for CWIP (<1 yr, 1–2 yrs, 2–3 yrs, >3 yrs) showing Projects in Progress vs. Temporarily Suspended, plus a completion schedule if projects are overdue or have exceeded budgeted cost.',
    statutoryRef: 'Amended Schedule III · CWIP Ageing Disclosure',
  },
  {
    id: 's3p2-trade-receivables',
    sectionTag: 'Current Assets',
    itemName: 'Trade Receivables (Debtor in Liquidation)',
    amountLabel: '₹5.00 Crore',
    clientClaim:
      "We have a debtor of ₹5 Cr who is in liquidation, but we haven't provided for bad debts.",
    correctAssertion: 'Valuation',
    correctEvidence: 'NCLT Liquidation Notice & Debtor Ageing Schedule',
    drawerDocuments: [
      'NCLT Liquidation Notice & Debtor Ageing Schedule',
      'Loan Sanction Letter',
      'Board Resolution',
      'Import Bill of Entry',
    ],
    trapExplanation:
      'Valuation assertion failed. Carrying a ₹5 Cr receivable from a debtor already in liquidation without creating a provision for doubtful debts / ECL overstates Current Assets and Net Profit.',
    statutoryRef: 'SA 540 · Ind AS 109 / AS 4 · Impairment of Receivables',
  },
  {
    id: 's3p2-cash-fds',
    sectionTag: 'Current Assets',
    itemName: 'Cash & Cash Equivalents (Fixed Deposits)',
    amountLabel: '₹2.00 Crore',
    clientClaim: 'We have ₹2 Cr in Fixed Deposits, so we showed it as Cash.',
    correctAssertion: 'Presentation',
    correctEvidence: 'Fixed Deposit Receipts & Bank Confirmation',
    drawerDocuments: [
      'Fixed Deposit Receipts & Bank Confirmation',
      'Ageing Schedule',
      'Legal Opinion',
      'Board Resolution',
    ],
    trapExplanation:
      'Fixed Deposits with an original maturity of more than 3 months do not qualify as Cash & Cash Equivalents—they must be classified separately under Other Bank Balances / Other Current Assets (or Non-Current Investments if >12 months).',
    statutoryRef: 'AS 3 / Ind AS 7 · Schedule III Cash & Bank Balances',
  },
  {
    id: 's3p2-revenue-advance',
    sectionTag: 'Revenue from Operations',
    itemName: 'Revenue (Advance Received as Sales)',
    amountLabel: '₹1.00 Crore',
    clientClaim:
      'We received an advance of ₹1 Cr for goods to be delivered next year, and we recorded it as Sales.',
    correctAssertion: 'Cut-off',
    correctEvidence: 'Customer Advance Receipt & Dispatch Register',
    drawerDocuments: [
      'Customer Advance Receipt & Dispatch Register',
      'Loan Sanction Letter',
      'Legal Opinion',
      'Board Resolution',
    ],
    trapExplanation:
      'Cut-off assertion violated. Under Ind AS 115 / AS 9, revenue cannot be recognized before transfer of control of goods to the buyer. The ₹1 Cr advance must be recorded as a Contract Liability / Advance from Customers.',
    statutoryRef: 'Ind AS 115 / AS 9 · Revenue Recognition Cut-off',
  },
  {
    id: 's3p2-finance-costs',
    sectionTag: 'Statement of Profit & Loss',
    itemName: 'Finance Costs (Working Capital Interest)',
    amountLabel: '₹48.00 Lakh',
    clientClaim:
      "We capitalized the interest on a loan taken for working capital as 'Borrowing Costs'.",
    correctAssertion: 'Valuation',
    acceptedAssertions: ['Valuation', 'Presentation'],
    correctEvidence: 'Working Capital Loan Agreement & Interest Ledger',
    drawerDocuments: [
      'Working Capital Loan Agreement & Interest Ledger',
      'Ageing Schedule',
      'Legal Opinion',
      'Fixed Deposit Receipts',
    ],
    trapExplanation:
      'AS 16 / Ind AS 23 only permits capitalizing borrowing costs directly attributable to acquiring or constructing a Qualifying Asset. Interest on working capital loans must be expensed immediately under Finance Costs.',
    statutoryRef: 'AS 16 / Ind AS 23 · Borrowing Costs',
  },
  {
    id: 's3p2-forex-machinery',
    sectionTag: 'Other Expenses / PPE',
    itemName: 'Other Expenses (Forex Loss on Imported Machinery)',
    amountLabel: '₹50.00 Lakh',
    clientClaim:
      'Due to rupee depreciation, we had a forex loss of ₹50L on imported machinery.',
    correctAssertion: 'Valuation',
    acceptedAssertions: ['Valuation', 'Presentation'],
    correctEvidence: 'Import Bill of Entry & Asset Commissioning Certificate',
    drawerDocuments: [
      'Import Bill of Entry & Asset Commissioning Certificate',
      'Ageing Schedule',
      'Legal Opinion',
      'Board Resolution',
    ],
    trapExplanation:
      'If the imported machinery is not yet ready for intended use (and qualifies under AS 11 ¶46A / AS 16 ¶4(e) borrowing-cost adjustment rules), the eligible forex loss should be adjusted in the carrying cost of the asset rather than expensed prematurely.',
    statutoryRef: 'AS 11 (¶46A) & AS 16 (¶4(e)) · Foreign Exchange on Capital Assets',
  },
  {
    id: 's3p2-deferred-tax',
    sectionTag: 'Taxation & Deferred Tax',
    itemName: 'Deferred Tax Asset (Brought-Forward Losses)',
    amountLabel: '₹1.35 Crore',
    clientClaim:
      'We created a Deferred Tax Asset (DTA) on our brought-forward business losses.',
    correctAssertion: 'Valuation',
    acceptedAssertions: ['Valuation', 'Existence'],
    correctEvidence: 'Income Tax Return (ITR-6) & Future Profit Projections',
    drawerDocuments: [
      'Income Tax Return (ITR-6) & Future Profit Projections',
      'Fixed Deposit Receipts',
      'Loan Sanction Letter',
      'Board Resolution',
    ],
    trapExplanation:
      'A Deferred Tax Asset (DTA) on carried-forward business losses can only be recognized when there is virtual certainty supported by convincing evidence (AS 22) or probable future taxable profit (Ind AS 12). Without proof, DTA overstates assets and profit.',
    statutoryRef: 'AS 22 / Ind AS 12 · Recognition of Deferred Tax Asset',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildRandomizedPart2Cases(): AuditCase[] {
  return shuffleArray(PART2_AUDIT_CASES).map((c) => ({
    ...c,
    drawerDocuments: shuffleArray(c.drawerDocuments),
  }));
}

interface CaseOutcome {
  caseId: string;
  itemName: string;
  assertionCorrect: boolean;
  evidenceCorrect: boolean;
  verdictOption: 'A' | 'B';
  scoreDelta: number;
  redPen: boolean;
}

interface PersistedScheduleIIIPart2CoreState {
  cases: AuditCase[];
  currentIndex: number;
  selectedAssertion: AuditAssertion | '';
  attachedEvidence: string | null;
  selectedVerdict: 'A' | 'B' | null;
  caseEvaluated: boolean;
  auditScore: number;
  outcomes: CaseOutcome[];
  sessionCompleted: boolean;
  deskPhase: DeskPhase;
}

const ScheduleIIILiabilitiesWorkbench: React.FC<
  ScheduleIIILiabilitiesWorkbenchProps
> = ({ careerState, onComplete, onReturnHome, returnLabel }) => {
  const initialCoreState = useMemo(() => {
    const saved =
      readLocalStorageJson<PersistedScheduleIIIPart2CoreState | null>(
        SCHEDULE_III_PART2_CORE_STORAGE_KEY,
        null
      ).value;
    if (saved && Array.isArray(saved.cases) && saved.cases.length === 10) {
      return saved;
    }
    return null;
  }, []);

  const [cases, setCases] = useState<AuditCase[]>(
    () => initialCoreState?.cases ?? buildRandomizedPart2Cases()
  );
  const [currentIndex, setCurrentIndex] = useState<number>(
    initialCoreState?.currentIndex ?? 0
  );

  const [selectedAssertion, setSelectedAssertion] = useState<
    AuditAssertion | ''
  >(initialCoreState?.selectedAssertion ?? '');
  const [attachedEvidence, setAttachedEvidence] = useState<string | null>(
    initialCoreState?.attachedEvidence ?? null
  );
  const [draggingDoc, setDraggingDoc] = useState<string | null>(null);
  const [dropZoneActive, setDropZoneActive] = useState<boolean>(false);
  const [selectedVerdict, setSelectedVerdict] = useState<'A' | 'B' | null>(
    initialCoreState?.selectedVerdict ?? null
  );
  const [caseEvaluated, setCaseEvaluated] = useState<boolean>(
    initialCoreState?.caseEvaluated ?? false
  );

  const [auditScore, setAuditScore] = useState<number>(
    initialCoreState?.auditScore ?? 0
  );
  const [outcomes, setOutcomes] = useState<CaseOutcome[]>(
    initialCoreState?.outcomes ?? []
  );
  const [redPenModal, setRedPenModal] = useState<{
    itemName: string;
    explanation: string;
    statutoryRef: string;
  } | null>(null);
  const [sessionCompleted, setSessionCompleted] = useState<boolean>(
    initialCoreState?.sessionCompleted ?? false
  );
  const [deskPhase, setDeskPhase] = useState<DeskPhase>(
    initialCoreState?.deskPhase ?? 1
  );

  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const saved = readLocalStorageJson<PersistedFinalAttempt | null>(
      SCHEDULE_III_PART2_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_SCHEDULE_III_PART2_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const payload: PersistedScheduleIIIPart2CoreState = {
      cases,
      currentIndex,
      selectedAssertion,
      attachedEvidence,
      selectedVerdict,
      caseEvaluated,
      auditScore,
      outcomes,
      sessionCompleted,
      deskPhase,
    };
    writeLocalStorageJson(SCHEDULE_III_PART2_CORE_STORAGE_KEY, payload);
  }, [
    cases,
    currentIndex,
    selectedAssertion,
    attachedEvidence,
    selectedVerdict,
    caseEvaluated,
    auditScore,
    outcomes,
    sessionCompleted,
    deskPhase,
  ]);

  useEffect(() => {
    writeLocalStorageJson(SCHEDULE_III_PART2_EXT_STORAGE_KEY, extAttempt);
  }, [extAttempt]);

  useEffect(() => {
    if (deskPhase === 4) return;
    const timer = window.setInterval(() => {
      setExtAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [deskPhase]);

  const extScoreReport = useMemo(
    () =>
      evaluateCaseAttempt(
        SPECIALIZED_SCHEDULE_III_PART2_EXTENSION,
        extAttempt,
        'inter'
      ),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.decisions.filter(
        (d) => d.stage === 'confrontation'
      ),
    []
  );

  const handleToggleExtFlag = (exhibitId: string) => {
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
    setExtAttempt((prev) => ({
      ...prev,
      exhibitNotes: { ...prev.exhibitNotes, [exhibitId]: note },
    }));
  };

  const handleChangeExtCalc = (questionId: string, rawValue: string) => {
    if (deskPhase === 4) return;
    setExtAttempt((prev) => ({
      ...prev,
      calculationInputs: { ...prev.calculationInputs, [questionId]: rawValue },
    }));
  };

  const handleSelectExtDecisionOption = (
    questionId: string,
    optionId: string
  ) => {
    if (deskPhase === 4) return;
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

  const handleToggleExtDecisionExhibit = (
    questionId: string,
    exhibitId: string
  ) => {
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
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
    if (deskPhase === 4) return;
    setExtAttempt((prev) =>
      prev.conceptRefresherOpened
        ? prev
        : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockExtHint = (hintKey: string, level: HintLevel) => {
    if (deskPhase === 4) return;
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

  const currentCase = cases[currentIndex];
  const scrutinyBanner = useMemo(
    () => getPartnerScrutinyBanner(careerState, 'schedule-iii-part2'),
    [careerState]
  );

  const currentOutcome = outcomes.find((o) => o.caseId === currentCase.id);
  const itemsAuditedCount = outcomes.length;
  const progressPct = Math.round((itemsAuditedCount / cases.length) * 100);

  const isAssertionMatch = (item: AuditCase, picked: AuditAssertion | '') => {
    if (!picked) return false;
    if (item.acceptedAssertions?.includes(picked)) return true;
    return picked === item.correctAssertion;
  };

  const handleDragStartDoc = (
    e: React.DragEvent<HTMLDivElement>,
    docName: string
  ) => {
    if (caseEvaluated) return;
    e.dataTransfer.setData('text/plain', docName);
    e.dataTransfer.effectAllowed = 'move';
    setDraggingDoc(docName);
  };

  const handleDropEvidence = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (caseEvaluated) return;
    const doc = e.dataTransfer.getData('text/plain') || draggingDoc;
    if (doc) {
      setAttachedEvidence(doc);
    }
    setDraggingDoc(null);
    setDropZoneActive(false);
  };

  const handleSubmitVerdict = () => {
    if (!selectedAssertion || !attachedEvidence || !selectedVerdict) return;

    const assertionCorrect = isAssertionMatch(currentCase, selectedAssertion);
    const evidenceCorrect = attachedEvidence === currentCase.correctEvidence;
    const isLazyOptionB = selectedVerdict === 'B';

    const scoreDelta = isLazyOptionB ? -20 : 10;
    setAuditScore((prev) => prev + scoreDelta);
    setCaseEvaluated(true);

    setOutcomes((prev) => [
      ...prev.filter((o) => o.caseId !== currentCase.id),
      {
        caseId: currentCase.id,
        itemName: currentCase.itemName,
        assertionCorrect,
        evidenceCorrect,
        verdictOption: selectedVerdict,
        scoreDelta,
        redPen: isLazyOptionB,
      },
    ]);

    if (isLazyOptionB) {
      setRedPenModal({
        itemName: currentCase.itemName,
        explanation: currentCase.trapExplanation,
        statutoryRef: currentCase.statutoryRef,
      });
    }
  };

  const handleNextOrComplete = () => {
    if (currentIndex < cases.length - 1) {
      setCurrentIndex((idx) => idx + 1);
      setSelectedAssertion('');
      setAttachedEvidence(null);
      setSelectedVerdict(null);
      setCaseEvaluated(false);
      return;
    }

    const redPenTotal = outcomes.filter((o) => o.redPen).length;
    const optionACount = outcomes.filter((o) => o.verdictOption === 'A').length;
    const assertionMatches = outcomes.filter((o) => o.assertionCorrect).length;
    const evidenceMatches = outcomes.filter((o) => o.evidenceCorrect).length;

    const normalizedScore = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          (optionACount / cases.length) * 50 +
            (assertionMatches / cases.length) * 25 +
            (evidenceMatches / cases.length) * 25
        )
      )
    );
    const passed = redPenTotal === 0 && normalizedScore >= 70;
    const riskDelta =
      redPenTotal > 0 ? Math.min(40, redPenTotal * 15) : passed ? -10 : 5;

    setSessionCompleted(true);

    onComplete({
      clientId: 'schedule-iii-part2',
      clientName: 'Schedule III Part 2 — Current Assets & Liabilities',
      auditType: 'Trial Balance Review (Ch. 5 · Schedule III Part 2)',
      score: normalizedScore,
      maxScore: 100,
      passed,
      riskDelta,
      localAuditRisk: redPenTotal * 15,
      redPenTriggered: redPenTotal > 0,
      rippleHeadline:
        redPenTotal > 0
          ? `Current Assets & Liabilities Misstatements Missed (${redPenTotal} Red Pen${redPenTotal === 1 ? '' : 's'})`
          : 'All 10 Current Assets, Liabilities & P&L Items Verified',
      rippleDetail:
        redPenTotal > 0
          ? `Accepted flawed management claims on ${redPenTotal} Schedule III Part 2 item(s). Final Vouching Score: ${auditScore} pts.`
          : `Proposed adjustments/notes on all 10 cases (${assertionMatches}/10 assertions, ${evidenceMatches}/10 evidence files matched).`,
      completedAt: new Date().toISOString(),
    });

    const writtenDone = Boolean(
      extAttempt.writtenResponses['s3p2-wq-01']?.submitted
    );
    if (writtenDone) {
      setExtAttempt((prev) => ({
        ...prev,
        submittedToDebrief: true,
        currentStage: 'debrief',
      }));
      setDeskPhase(4);
    } else {
      setDeskPhase(3);
    }
  };

  const handleCompleteExtendedDebrief = () => {
    setExtAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    setDeskPhase(4);
  };

  const handleRestart = () => {
    removeLocalStorageKey(SCHEDULE_III_PART2_CORE_STORAGE_KEY);
    removeLocalStorageKey(SCHEDULE_III_PART2_EXT_STORAGE_KEY);
    setCases(buildRandomizedPart2Cases());
    setCurrentIndex(0);
    setSelectedAssertion('');
    setAttachedEvidence(null);
    setDraggingDoc(null);
    setDropZoneActive(false);
    setSelectedVerdict(null);
    setCaseEvaluated(false);
    setAuditScore(0);
    setOutcomes([]);
    setRedPenModal(null);
    setSessionCompleted(false);
    setDeskPhase(1);
    setExtAttempt(createFreshAttempt(SPECIALIZED_SCHEDULE_III_PART2_EXTENSION));
  };

  const canSubmit =
    Boolean(selectedAssertion) &&
    Boolean(attachedEvidence) &&
    Boolean(selectedVerdict);

  const redPenCount = outcomes.filter((o) => o.redPen).length;
  const assertionPassCount = outcomes.filter((o) => o.assertionCorrect).length;
  const evidencePassCount = outcomes.filter((o) => o.evidenceCorrect).length;

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar with Required Title */}
      <header className="sticky top-0 z-30 bg-[#0B1220]/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {returnLabel ?? 'Back to Firm Board'}
            </span>
            <span className="sm:hidden">Board</span>
          </button>

          <div className="flex md:hidden items-center gap-2 text-xs font-mono tabular-nums text-slate-300 min-w-0">
            <span className="text-amber-400 font-semibold">TB</span>
            <span>
              {itemsAuditedCount}/{cases.length}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`font-semibold ${
                auditScore < 0
                  ? 'text-rose-400'
                  : auditScore > 0
                    ? 'text-emerald-400'
                    : 'text-sky-400'
              }`}
            >
              {auditScore > 0 ? `+${auditScore}` : auditScore}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs font-mono tabular-nums text-slate-400">
            <span className="font-semibold text-amber-400">
              Trial Balance Review: Current Assets &amp; Liabilities
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Items Audited: {itemsAuditedCount}/{cases.length}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={`font-semibold ${
                auditScore < 0
                  ? 'text-rose-400'
                  : auditScore > 0
                    ? 'text-emerald-400'
                    : 'text-sky-400'
              }`}
            >
              Score: {auditScore > 0 ? `+${auditScore}` : auditScore}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span className="hidden sm:inline">
                Documents ({extAttempt.flaggedExhibitIds.length})
              </span>
              <span className="sm:hidden">Docs</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Shuffle 10 Cases</span>
              <span className="sm:hidden">Shuffle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {scrutinyBanner && (
          <div
            className={`rounded-lg border p-4 text-xs flex items-start gap-3 ${
              scrutinyBanner.level === 'critical'
                ? 'bg-rose-950/40 border-rose-500/40 text-rose-100'
                : 'bg-amber-950/35 border-amber-500/40 text-amber-100'
            }`}
          >
            <ShieldAlert
              className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-semibold">{scrutinyBanner.headline}</p>
              <p className="text-slate-300 leading-relaxed">
                {scrutinyBanner.body}
              </p>
            </div>
          </div>
        )}

        {/* Header & Progress Bar */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-amber-400 tracking-wide">
              CA Inter Paper 5 · Chapter 5 · Schedule III Verification Board (Part 2)
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
              Konkan Precision Forgings Ltd. — Current Assets, Liabilities &amp; P&amp;L Review
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl">
              Audit the ₹8,865.00 Lakhs Draft Trial Balance, ageing schedules, loan agreements, tax demands, FD advices, and 10 high-tested Schedule III Part 2 items.
            </p>
          </div>

          <div className="w-full lg:w-80 bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-slate-300 font-semibold">
                Items Audited: {itemsAuditedCount}/{cases.length}
              </span>
              <span
                className={`font-semibold ${
                  auditScore < 0 ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                Score {auditScore > 0 ? `+${auditScore}` : auditScore}
              </span>
            </div>
            <svg
              viewBox="0 0 100 8"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="w-full h-2 rounded-full overflow-hidden bg-slate-800"
            >
              <rect
                x="0"
                y="0"
                width={progressPct}
                height="8"
                className="fill-amber-400"
              />
            </svg>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums">
              <span>{progressPct}% Reviewed</span>
              <span>Red Pens: {redPenCount}</span>
            </div>
          </div>
        </section>

        {/* 45-60 Min Time Plan Pacing Strip, Stage Tabs & Concept Refresher */}
        <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">
                Konkan Precision Forgings Ltd. · Draft TB ₹8,865.00 L · Draft PBT ₹800.00 L · 5% OM = ₹40.00 L
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                <span>Briefing 3m</span>
                <span>·</span>
                <span>Documents 12m</span>
                <span>·</span>
                <span>Risk Assessment 6m</span>
                <span>·</span>
                <span>Testing &amp; 10-Item Board 18m</span>
                <span>·</span>
                <span>Discussion 4m</span>
                <span>·</span>
                <span>Written Task 11m</span>
                <span>·</span>
                <span>Debrief 5m</span>
                <span className="text-amber-400 font-semibold">(59m Plan)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
              {[
                { id: 1 as const, label: '1. Briefing, Docs & Risk' },
                { id: 2 as const, label: '2. 10-Item Board & Testing' },
                { id: 3 as const, label: '3. Discussion & Written' },
                { id: 4 as const, label: '4. Sign-Off & Debrief' },
              ].map((tab) => {
                const active = deskPhase === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDeskPhase(tab.id)}
                    className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {deskPhase < 4 &&
            SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
              ?.conceptRefresher && (
              <ConceptRefresherCard
                config={
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    .conceptRefresher
                }
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            )}
        </section>

        {/* PHASE 1: Briefing (3m), Documents (12m) & Risk Assessment (6m) */}
        {deskPhase === 1 && (
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 sm:p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-amber-300">
                    ENGAGEMENT BRIEFING (3 MIN) · DOCUMENTS ROOM (12 MIN) · RISK ASSESSMENT (6 MIN)
                  </p>
                  <h2 className="font-editorial text-xl font-semibold text-white">
                    {SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.briefing.clientName} — Schedule III Part 2 Engagement
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer self-start shrink-0"
                >
                  <span>Go to 10-Item Board &amp; Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.briefing.financialSnapshot.map(
                  (metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 space-y-1"
                    >
                      <p className="text-[11px] font-mono text-slate-400">
                        {metric.label}
                      </p>
                      <p className="text-base font-semibold text-white font-mono">
                        {metric.value}
                      </p>
                      {metric.sublabel && (
                        <p className="text-[11px] text-slate-400">
                          {metric.sublabel}
                        </p>
                      )}
                    </div>
                  )
                )}
              </div>

              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.briefing.background.map(
                  (p) => (
                    <p key={p}>{p}</p>
                  )
                )}
                <p className="rounded-md border border-teal-700/50 bg-teal-950/30 p-3 text-teal-100">
                  {SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.briefing.partnerMemo}
                </p>
              </div>
            </section>

            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  AUDIT BINDER · DOCUMENTS ROOM (12 MIN) &amp; RISK ASSESSMENT (6 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Trial Balance, Ageing Schedules, Loan Agreements, FD Advices &amp; Demand File
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Flag relevant audit exhibits (Trial Balance, Ageing Schedules, Loan Agreements, FD/Advance/BOE File, and Tax/NCLT/ITR-6/Covenant Pack) and leave routine fleet insurance/ISO compliance records unflagged. Then compute Overall Materiality and evaluate MSME/CWIP/FD/GST risks.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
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
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 cursor-pointer"
                >
                  <span>Proceed to 10-Item Verification Board &amp; Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 2: Existing 10-Item Verification Board + Shared Engine Substantive Testing (18 min) */}
        {deskPhase === 2 && (
          <div className="space-y-6">
            {!sessionCompleted ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT / MAIN 3-PHASE INSPECTION ENGINE (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Active Trial Balance Item */}
                  <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-slate-800 pb-3">
                  <span className="text-amber-400 font-semibold">
                    Case {currentIndex + 1} of {cases.length} ·{' '}
                    {currentCase.sectionTag}
                  </span>
                  <span className="text-emerald-400 font-semibold tabular-nums">
                    Balance: {currentCase.amountLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                    {currentCase.itemName}
                  </h2>
                  <div className="rounded-md border border-slate-800 bg-slate-950/80 p-3.5 sm:p-4 space-y-1">
                    <p className="text-[11px] font-mono text-slate-400">
                      CLIENT MANAGEMENT CLAIM
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed font-medium">
                      “{currentCase.clientClaim}”
                    </p>
                  </div>
                </div>
              </section>

              {/* PHASE 1: THE ASSERTION */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-amber-400 font-semibold">
                      PHASE 1 · THE ASSERTION
                    </p>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      Select the Primary Assertion Violated
                    </h3>
                  </div>
                  {caseEvaluated && currentOutcome && (
                    <span
                      className={`text-xs font-semibold ${
                        currentOutcome.assertionCorrect
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {currentOutcome.assertionCorrect
                        ? 'Assertion Matched ✓'
                        : `Primary: ${currentCase.correctAssertion}`}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="part2-assertion-select"
                    className="block text-xs text-slate-400"
                  >
                    Financial Statement Assertion (SA 315)
                  </label>
                  <select
                    id="part2-assertion-select"
                    disabled={caseEvaluated}
                    value={selectedAssertion}
                    onChange={(e) =>
                      setSelectedAssertion(
                        e.target.value as AuditAssertion | ''
                      )
                    }
                    className="w-full sm:max-w-md min-h-[48px] px-3.5 py-2.5 text-sm text-white bg-slate-950 border border-slate-700 rounded-md focus:outline-none focus:border-amber-400 disabled:opacity-75 cursor-pointer"
                  >
                    <option value="">-- Select violated assertion --</option>
                    {ASSERTION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </section>

              {/* PHASE 2: DOCUMENT DRAWER -> AUDIT FILE */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-amber-400 font-semibold">
                      PHASE 2 · THE EVIDENCE (SA 500)
                    </p>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      Tap or Drag the Correct Document into the Audit File
                    </h3>
                  </div>
                  {caseEvaluated && currentOutcome && (
                    <span
                      className={`text-xs font-semibold ${
                        currentOutcome.evidenceCorrect
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {currentOutcome.evidenceCorrect
                        ? 'Correct Evidence Filed ✓'
                        : `Expected: ${currentCase.correctEvidence}`}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  {/* Document Drawer */}
                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5 sm:p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 pb-2 border-b border-slate-800">
                      <FolderOpen
                        className="w-3.5 h-3.5 text-amber-400"
                        aria-hidden="true"
                      />
                      <span>Document Drawer (Tap or Drag)</span>
                    </p>
                    <div className="space-y-2">
                      {currentCase.drawerDocuments.map((doc) => {
                        const isAttached = attachedEvidence === doc;
                        return (
                          <div
                            key={doc}
                            role={caseEvaluated ? undefined : 'button'}
                            tabIndex={caseEvaluated ? undefined : 0}
                            draggable={!caseEvaluated}
                            onClick={() => {
                              if (!caseEvaluated) setAttachedEvidence(doc);
                            }}
                            onKeyDown={(e) => {
                              if (
                                !caseEvaluated &&
                                (e.key === 'Enter' || e.key === ' ')
                              ) {
                                e.preventDefault();
                                setAttachedEvidence(doc);
                              }
                            }}
                            onDragStart={(e) => handleDragStartDoc(e, doc)}
                            onDragEnd={() => {
                              setDraggingDoc(null);
                              setDropZoneActive(false);
                            }}
                            className={`min-h-[48px] rounded-md border px-3 py-2.5 flex items-center justify-between gap-2.5 text-xs transition-colors ${
                              isAttached
                                ? 'bg-amber-950/40 border-amber-400 text-amber-100'
                                : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600'
                            } ${caseEvaluated ? 'cursor-default' : 'cursor-pointer sm:cursor-grab sm:active:cursor-grabbing'}`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <GripVertical
                                className="hidden sm:block w-3.5 h-3.5 text-slate-500 shrink-0"
                                aria-hidden="true"
                              />
                              <FileText
                                className="w-4 h-4 text-slate-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-medium leading-snug whitespace-normal">
                                {doc}
                              </span>
                            </div>
                            {!caseEvaluated && (
                              <span
                                className={`px-2.5 py-1 text-[11px] font-semibold rounded border whitespace-nowrap shrink-0 ${
                                  isAttached
                                    ? 'bg-amber-400 text-slate-950 border-amber-400'
                                    : 'text-amber-300 bg-slate-950 border-slate-700'
                                }`}
                              >
                                {isAttached ? 'Filed' : 'Attach'}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Audit File Drop Zone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      if (!caseEvaluated) setDropZoneActive(true);
                    }}
                    onDragLeave={() => setDropZoneActive(false)}
                    onDrop={handleDropEvidence}
                    className={`rounded-lg border-2 border-dashed p-5 flex flex-col justify-between transition-colors ${
                      dropZoneActive
                        ? 'border-amber-400 bg-amber-950/25'
                        : attachedEvidence
                          ? 'border-emerald-500/50 bg-emerald-950/20'
                          : 'border-slate-700 bg-slate-950/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono font-semibold text-slate-300">
                        AUDIT WORKING PAPER FILE
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Drop the corroborating document here to verify the Schedule III balance.
                      </p>
                    </div>

                    {attachedEvidence ? (
                      <div className="my-4 rounded-md border border-emerald-500/40 bg-slate-900 p-4 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <FileCheck2
                              className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white">
                                {attachedEvidence}
                              </p>
                              <p className="text-[11px] text-emerald-400 mt-0.5">
                                Filed as Audit Evidence
                              </p>
                            </div>
                          </div>
                          {!caseEvaluated && (
                            <button
                              type="button"
                              onClick={() => setAttachedEvidence(null)}
                              className="min-h-[36px] px-2 text-xs text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="my-5 text-center text-xs text-slate-500">
                        Tap a document in the drawer above (or drag and drop it here)
                      </div>
                    )}

                    <p className="text-[11px] font-mono text-slate-500">
                      Status: {attachedEvidence ? 'Document Attached' : 'Awaiting Evidence'}
                    </p>
                  </div>
                </div>
              </section>

              {/* PHASE 3: THE VERDICT */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-5">
                <div>
                  <p className="text-xs font-mono text-amber-400 font-semibold">
                    PHASE 3 · THE VERDICT
                  </p>
                  <h3 className="text-base font-semibold text-white mt-0.5">
                    How do you treat this in the audit report?
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: 'A' as const,
                      label: 'Option A',
                      text: 'Propose an adjustment / Qualification / Note disclosure.',
                    },
                    {
                      id: 'B' as const,
                      label: 'Option B',
                      text: "Accept management's explanation.",
                    },
                  ].map((opt) => {
                    const active = selectedVerdict === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={caseEvaluated}
                        onClick={() => setSelectedVerdict(opt.id)}
                        className={`min-h-[60px] text-left p-4 rounded-lg border transition-colors ${
                          active
                            ? 'bg-amber-500/15 border-amber-400 text-white'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                        } ${caseEvaluated ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                      >
                        <p className="text-xs font-mono font-semibold text-amber-400">
                          {opt.label}
                        </p>
                        <p className="text-sm font-semibold mt-1">{opt.text}</p>
                      </button>
                    );
                  })}
                </div>

                {caseEvaluated && currentOutcome && (
                  <div
                    className={`rounded-lg border p-4 flex items-start gap-3 ${
                      currentOutcome.redPen
                        ? 'bg-rose-950/45 border-rose-500/45 text-rose-100'
                        : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                    }`}
                  >
                    {currentOutcome.redPen ? (
                      <XCircle
                        className="w-5 h-5 text-rose-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="text-sm font-semibold">
                        {currentOutcome.redPen
                          ? 'Red Pen Logged (-20 Audit Score): Management explanation accepted.'
                          : 'Green Success (+10 Audit Score): Adjustment / Qualification / Note disclosure proposed!'}
                      </p>
                      <p className="text-slate-200">
                        {currentCase.trapExplanation}
                      </p>
                      <p className="font-mono text-[11px] text-slate-400 pt-0.5">
                        Authority: {currentCase.statutoryRef}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800">
                  <span className="text-xs text-slate-400">
                    {!caseEvaluated
                      ? canSubmit
                        ? 'Ready to record your audit verdict.'
                        : 'Complete Phase 1, Phase 2, and Phase 3 above.'
                      : `Case ${currentIndex + 1} recorded (${currentOutcome?.scoreDelta === 10 ? '+10' : '-20'} pts).`}
                  </span>

                  {!caseEvaluated ? (
                    <button
                      type="button"
                      disabled={!canSubmit}
                      onClick={handleSubmitVerdict}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md disabled:bg-slate-800 disabled:text-slate-500 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Trial Balance Verdict</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextOrComplete}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {currentIndex < cases.length - 1
                          ? `Next Item (${currentIndex + 2}/${cases.length})`
                          : 'Finish Trial Balance Review'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR: 10-ITEM TRACKER (4 cols) */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">
                    Part 2 Schedule III Queue
                  </h2>
                  <span className="font-mono text-xs text-amber-400 tabular-nums">
                    {itemsAuditedCount}/{cases.length}
                  </span>
                </div>

                <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
                  {cases.map((c, idx) => {
                    const out = outcomes.find((o) => o.caseId === c.id);
                    const isActive = idx === currentIndex;
                    return (
                      <div
                        key={c.id}
                        className={`rounded-md border px-3 py-2 text-xs flex items-center justify-between gap-2 ${
                          isActive
                            ? 'bg-slate-950 border-amber-400/70 text-white'
                            : 'bg-slate-950/50 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-medium truncate">
                            {idx + 1}. {c.itemName}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500">
                            {c.sectionTag} · {c.amountLabel}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] shrink-0">
                          {out ? (
                            out.redPen ? (
                              <span className="text-rose-400 font-semibold">
                                -20
                              </span>
                            ) : (
                              <span className="text-emerald-400 font-semibold">
                                +10
                              </span>
                            )
                          ) : isActive ? (
                            <span className="text-amber-400">Active</span>
                          ) : (
                            'Queued'
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
            ) : (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-semibold text-emerald-300">
                    10/10 VERIFICATION BOARD RECORDED · SCORE {auditScore > 0 ? `+${auditScore}` : auditScore} PTS
                  </p>
                  <p className="text-sm text-white font-semibold">
                    {assertionPassCount}/{cases.length} assertions · {evidencePassCount}/{cases.length} evidence files · {cases.length - redPenCount}/{cases.length} adjustments proposed
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeskPhase(3)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer shrink-0"
                >
                  <span>Continue to Discussion &amp; Written Task</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Shared Engine Substantive Testing Workbook, PBT/PAT Computations & Borrowings Decision */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  SUBSTANTIVE TESTING &amp; COMPUTATIONS (18 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Sample Testing Workbook, PBT / PAT Adjustments &amp; Loan Covenant Check
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch the 5 substantive testing packs across EX-01..EX-05, quantify Adjusted PBT, Adjusted PAT (after DTA reversal), and Current DIFL Borrowings, and document Condition/Criteria/Effect working papers.
                </p>
              </div>

              {SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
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
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 cursor-pointer"
                >
                  <span>Proceed to CFO Discussion &amp; Written Task (Phase 3)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 3: CFO Discussion (4 min) & Written Adjusting Entries / Disclosure Notes (11 min) */}
        {deskPhase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  CLIENT DISCUSSION (4 MIN) &amp; WRITTEN TASK — ADJUSTING ENTRIES &amp; DISCLOSURE NOTES (11 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  CFO Suresh Kulkarni Closing Conference &amp; Schedule III Part 2 Memorandum
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Resolve CFO pushback on the DIFL term loan, NCLT debtor, and DTA reversal, then draft balanced Adjusting Journal Entries (PBT/PAT/CWIP bridges), Balance Sheet reclassifications, and Schedule III Notes.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.interSupport
                    ?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to 10-Item Board</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompleteExtendedDebrief}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 cursor-pointer"
                >
                  <span>View Final Verdict &amp; Extended Debrief (Phase 4)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 4: Preserved 10-Item Completion Card + Shared Engine DebriefPanel (5 min) */}
        {deskPhase === 4 && (
          <div className="space-y-6">
            <section className="bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div className="space-y-1">
                  <p
                    className={`font-mono text-xs font-semibold ${
                      redPenCount > 0 ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {!sessionCompleted
                      ? `10-ITEM VERIFICATION BOARD IN PROGRESS · ${itemsAuditedCount}/10 REVIEWED`
                      : redPenCount > 0
                        ? `TRIAL BALANCE REVIEW COMPLETE · ${redPenCount} RED PEN(S)`
                        : 'TRIAL BALANCE REVIEW SIGNED OFF · CLEAN AUDIT'}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    Final Audit Score: {auditScore > 0 ? `+${auditScore}` : auditScore}{' '}
                    pts · {itemsAuditedCount}/10 Items Reviewed
                  </h2>
                </div>
                {redPenCount > 0 ? (
                  <AlertTriangle
                    className="w-10 h-10 text-rose-400 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <CheckCircle2
                    className="w-10 h-10 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono tabular-nums">
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-xs text-slate-400 font-sans">
                    Assertions Matched
                  </p>
                  <p className="text-xl font-semibold text-white mt-1">
                    {assertionPassCount}/{cases.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-xs text-slate-400 font-sans">
                    Correct Evidence Filed
                  </p>
                  <p className="text-xl font-semibold text-amber-400 mt-1">
                    {evidencePassCount}/{cases.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-xs text-slate-400 font-sans">
                    Adjustments / Notes Proposed
                  </p>
                  <p className="text-xl font-semibold text-emerald-400 mt-1">
                    {itemsAuditedCount - redPenCount}/{cases.length}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {!sessionCompleted && (
                    <button
                      type="button"
                      onClick={() => setDeskPhase(2)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Resume 10-Item Board ({itemsAuditedCount}/10)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replay Shuffled Part 2 Set</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{returnLabel ?? 'Return to Firm Assignment Board'}</span>
                </button>
              </div>
            </section>

            <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
              <DebriefPanel
                caseData={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION}
                report={extScoreReport}
                elapsedSeconds={extAttempt.elapsedSeconds}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                selectedSampleIds={extAttempt.selectedSampleIds}
                testingFindings={extAttempt.testingFindings}
                onReplay={handleRestart}
                onReturnHome={onReturnHome}
                returnLabel={returnLabel ?? 'Return to Assignment Board'}
                mode="inter"
              />
            </div>
          </div>
        )}

        {/* Quick Documents Drawer (EX-01..EX-07) */}
        {exhibitDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Konkan Precision Forgings Audit Documents Reference"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
              <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Konkan Precision Forgings Ltd. — Audit Documents Reference (EX-01..EX-07)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Draft Trial Balance (₹8,865.00 L), Ageing Schedules, Loan Agreements, FD/Advance/BOE Advices &amp; Legal/Demand/ITR-6 Pack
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
                  exhibits={SPECIALIZED_SCHEDULE_III_PART2_EXTENSION.exhibits}
                  flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                  exhibitNotes={extAttempt.exhibitNotes}
                  onToggleFlag={handleToggleExtFlag}
                  onUpdateNote={handleUpdateExtNote}
                  mode="inter"
                  readOnly={deskPhase === 4}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* RED PEN MODAL */}
      {redPenModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="s3p2-red-pen-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-0 sm:p-4"
        >
          <div className="w-full max-w-lg rounded-t-2xl sm:rounded-lg max-h-[90dvh] overflow-y-auto pb-safe border-t sm:border border-rose-500/60 bg-[#2C0B11] text-white p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="w-7 h-7 text-rose-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-rose-300 tabular-nums">
                  ENGAGEMENT PARTNER MEERA RED PEN · AUDIT SCORE -20
                </p>
                <h2
                  id="s3p2-red-pen-title"
                  className="font-editorial text-xl font-semibold text-white"
                >
                  {redPenModal.itemName} — Misstatement Accepted
                </h2>
              </div>
            </div>

            <p className="text-sm text-rose-50 leading-relaxed">
              {redPenModal.explanation}
            </p>

            <p className="text-xs text-rose-200 bg-black/30 border border-rose-400/25 rounded-md p-3">
              <strong>Statutory Basis:</strong> {redPenModal.statutoryRef}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setRedPenModal(null)}
                className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 text-sm sm:text-xs font-semibold text-[#2C0B11] bg-white rounded-md hover:bg-rose-50 cursor-pointer whitespace-nowrap"
              >
                Acknowledge Red Pen (-20 Score)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleIIILiabilitiesWorkbench;
