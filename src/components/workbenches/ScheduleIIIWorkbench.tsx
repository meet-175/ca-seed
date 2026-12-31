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
import { SPECIALIZED_SCHEDULE_III_EXTENSION } from '../../data/inter/specialized-schedule-iii';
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

interface ScheduleIIIWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type DeskPhase = 1 | 2 | 3 | 4;

const SCHEDULE_III_CORE_STORAGE_KEY = 'ca_inter_schedule_iii_core_state_v1';
const SCHEDULE_III_EXT_STORAGE_KEY = 'ca_inter_schedule_iii_ext_attempt_v1';

type AuditAssertion =
  | 'Existence'
  | 'Completeness'
  | 'Valuation'
  | 'Rights & Obligations'
  | 'Cut-off'
  | 'Presentation';

type ScheduleIIIArea =
  | 'Share Capital'
  | 'Reserves'
  | 'PPE'
  | 'Inventory'
  | 'Trade Receivables'
  | 'Borrowings'
  | 'Revenue'
  | 'Expenses';

interface AuditCase {
  id: string;
  area: ScheduleIIIArea;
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

const SCHEDULE_III_CASES: AuditCase[] = [
  {
    id: 's3-sweat-equity',
    area: 'Share Capital',
    itemName: 'Sweat Equity Shares (Sec. 54)',
    amountLabel: '₹50.00 Lakh',
    clientClaim:
      'Client issued 50,000 sweat equity shares to the Managing Director for technical know-how supported only by a Board Resolution.',
    correctAssertion: 'Valuation',
    acceptedAssertions: ['Valuation', 'Rights & Obligations'],
    correctEvidence: 'Special Resolution + Registered Valuer Report',
    drawerDocuments: [
      'Special Resolution + Registered Valuer Report',
      'Board Resolution Only',
      'Bank Statement',
      'Consignment Agreement',
    ],
    trapExplanation:
      'Section 54 of the Companies Act, 2013 strictly requires a Special Resolution passed by the company and a Registered Valuer’s report justifying the valuation of know-how. Issuing sweat equity on a Board Resolution alone is invalid.',
    statutoryRef: 'Companies Act, 2013 · Sec. 54 (Sweat Equity)',
  },
  {
    id: 's3-share-discount',
    area: 'Share Capital',
    itemName: 'Shares Issued at Discount (Sec. 53)',
    amountLabel: '₹90.00 Lakh',
    clientClaim:
      'Client allotted 1,00,000 equity shares of face value ₹100 each at ₹90 per share (₹10 discount) to trade creditors outside any statutory debt-restructuring plan.',
    correctAssertion: 'Valuation',
    correctEvidence: 'Board Resolution',
    drawerDocuments: [
      'Board Resolution',
      'GRN & Invoice',
      'Consignment Agreement',
      'Utility Meter Bills',
    ],
    trapExplanation:
      'Section 53 strictly prohibits issuing shares at a discount (except sweat equity u/s 54 or statutory debt-restructuring conversion approved by RBI). Any other allotment at a discount is void and attracts heavy penalties.',
    statutoryRef: 'Companies Act, 2013 · Sec. 53 (Prohibition on Discount)',
  },
  {
    id: 's3-share-premium',
    area: 'Reserves',
    itemName: 'Securities Premium Utilization (Sec. 52)',
    amountLabel: '₹1.80 Crore',
    clientClaim:
      'Client utilized ₹1.80 Crore from the Securities Premium Account to declare and pay final equity dividends to shareholders.',
    correctAssertion: 'Presentation',
    correctEvidence: 'Bank Statement',
    drawerDocuments: [
      'Bank Statement',
      'Consignment Agreement',
      'GRN & Invoice',
      'Biometric Attendance Log',
    ],
    trapExplanation:
      'Section 52(2) of the Companies Act, 2013 strictly prohibits using Securities Premium for paying dividends. It may only be applied toward 5 statutory purposes (bonus shares, preliminary expenses, issue commission, redemption premium, or buy-back u/s 68).',
    statutoryRef: 'Companies Act, 2013 · Sec. 52(2) (Securities Premium)',
  },
  {
    id: 's3-inv-consignment',
    area: 'Inventory',
    itemName: 'Inventory Held on Consignment',
    amountLabel: '₹5.00 Lakh',
    clientClaim:
      'Closing inventory includes ₹5.00 Lakh of finished yarn held on consignment on behalf of an external textile principal.',
    correctAssertion: 'Rights & Obligations',
    correctEvidence: 'Consignment Agreement',
    drawerDocuments: [
      'Consignment Agreement',
      'Bank Statement',
      'Board Resolution',
      'Special Resolution',
    ],
    trapExplanation:
      'You accepted the consignment stock as inventory. This violates the "Rights & Obligations" assertion—the client does not own goods held on consignment and must exclude them so closing inventory and profits are not overstated.',
    statutoryRef: 'AS 2 / Ind AS 2 · Inventory Ownership & Schedule III',
  },
  {
    id: 's3-rev-cutoff',
    area: 'Revenue',
    itemName: 'Year-End Revenue Cut-Off',
    amountLabel: '₹64.00 Lakh',
    clientClaim:
      'Client booked ₹64.00 Lakh of sales on March 31st, but goods left the warehouse on April 1st and the Goods Receipt Note (GRN) is dated April 2nd.',
    correctAssertion: 'Cut-off',
    correctEvidence: 'GRN & Invoice',
    drawerDocuments: [
      'GRN & Invoice',
      'Board Resolution',
      'Bank Statement',
      'Consignment Agreement',
    ],
    trapExplanation:
      'Revenue was recognized before transfer of control / significant risks and rewards. Booking an April 2nd GRN delivery into March 31st sales violates the "Cut-off" assertion and inflates current-year revenue.',
    statutoryRef: 'Ind AS 115 / AS 9 · Revenue Cut-off Assertion',
  },
  {
    id: 's3-ppe-repairs',
    area: 'PPE',
    itemName: 'Routine Repairs Capitalized as PPE',
    amountLabel: '₹42.00 Lakh',
    clientClaim:
      'Client capitalized ₹42.00 Lakh of routine annual repainting and oiling of spinning looms into Plant & Machinery to improve operating profit.',
    correctAssertion: 'Valuation',
    correctEvidence: 'Maintenance Invoices & Engineering Log',
    drawerDocuments: [
      'Maintenance Invoices & Engineering Log',
      'Special Resolution',
      'Consignment Agreement',
      'Share Allotment Register',
    ],
    trapExplanation:
      'Under AS 10 (Revised) / Ind AS 16, day-to-day servicing and routine repairs do not increase future economic benefits and must be expensed to Profit & Loss. Capitalizing them overstates PPE valuation and profits.',
    statutoryRef: 'AS 10 (Revised) / Ind AS 16 · Subsequent Expenditure',
  },
  {
    id: 's3-ppe-title',
    area: 'PPE',
    itemName: 'PPE Immovable Property Title Deeds',
    amountLabel: '₹6.50 Crore',
    clientClaim:
      'Freehold warehouse land carried at ₹6.50 Crore is reported in PPE without Schedule III disclosure, even though the sale deed remains in a former promoter’s personal name.',
    correctAssertion: 'Rights & Obligations',
    correctEvidence: 'Registered Sale Deed & Land Extract',
    drawerDocuments: [
      'Registered Sale Deed & Land Extract',
      'GRN & Invoice',
      'Bank Statement',
      'Board Resolution',
    ],
    trapExplanation:
      'When title deeds of immovable property are not held in the company’s name, both ownership ("Rights & Obligations") and mandatory Schedule III / CARO Clause 3(i)(c) disclosures are violated if omitted.',
    statutoryRef: 'Schedule III Additional Regulatory Info · CARO 3(i)(c)',
  },
  {
    id: 's3-inv-nrv',
    area: 'Inventory',
    itemName: 'Damaged Inventory Carried Above NRV',
    amountLabel: '₹38.00 Lakh',
    clientClaim:
      'Water-damaged fabric rolls costing ₹38.00 Lakh remain valued at full historical cost despite written salvage quotes showing Net Realisable Value (NRV) of ₹14.00 Lakh.',
    correctAssertion: 'Valuation',
    correctEvidence: 'Salvage Valuation Quotes & QC Report',
    drawerDocuments: [
      'Salvage Valuation Quotes & QC Report',
      'Special Resolution',
      'Loan Sanction Letter',
      'Board Resolution',
    ],
    trapExplanation:
      'AS 2 / Ind AS 2 mandates valuing inventory at the lower of Cost or Net Realisable Value (NRV). Ignoring the ₹24.00 Lakh write-down violates the "Valuation" assertion and inflates current assets.',
    statutoryRef: 'AS 2 / Ind AS 2 · Lower of Cost or NRV',
  },
  {
    id: 's3-tr-aging',
    area: 'Trade Receivables',
    itemName: 'Disputed Debtors > 3 Years (Schedule III Aging)',
    amountLabel: '₹1.15 Crore',
    clientClaim:
      'A ₹1.15 Crore receivable under active NCLT litigation for over 3.5 years is grouped under "Undisputed Trade Receivables — Considered Good."',
    correctAssertion: 'Presentation',
    acceptedAssertions: ['Presentation', 'Valuation'],
    correctEvidence: 'Debtor Aging Schedule & Legal Confirmation',
    drawerDocuments: [
      'Debtor Aging Schedule & Legal Confirmation',
      'Consignment Agreement',
      'Biometric Attendance Log',
      'Board Resolution',
    ],
    trapExplanation:
      'Schedule III mandates a Trade Receivables Aging Schedule separating Undisputed vs. Disputed balances across aging buckets (<6m to >3 years) and identifying Credit Impaired receivables. Misclassifying a litigated debtor violates "Presentation."',
    statutoryRef: 'Schedule III · Trade Receivables Aging Disclosure',
  },
  {
    id: 's3-borrowing-current',
    area: 'Borrowings',
    itemName: 'Current Maturities of Long-Term Debt',
    amountLabel: '₹4.50 Crore',
    clientClaim:
      '₹4.50 Crore of term-loan principal instalments falling due within 12 months of March 31st is left inside Non-Current Long-Term Borrowings.',
    correctAssertion: 'Presentation',
    correctEvidence: 'Loan Sanction Letter & Repayment Schedule',
    drawerDocuments: [
      'Loan Sanction Letter & Repayment Schedule',
      'GRN & Invoice',
      'Consignment Agreement',
      'Special Resolution',
    ],
    trapExplanation:
      'Under amended Schedule III, Current Maturities of Long-Term Borrowings must be classified under "Short-Term Borrowings" (Current Liabilities). Leaving them in Non-Current Borrowings distorts the Current Ratio and violates "Presentation."',
    statutoryRef: 'Amended Schedule III · Short-Term Borrowings',
  },
  {
    id: 's3-exp-accrual',
    area: 'Expenses',
    itemName: 'Unrecorded March Utility & Freight Bills',
    amountLabel: '₹22.00 Lakh',
    clientClaim:
      'Management omitted accruing ₹22.00 Lakh of March factory electricity and inward freight expenses because the vendor bills were received on April 14th.',
    correctAssertion: 'Completeness',
    correctEvidence: 'Subsequent April Bank Payments & Meter Bills',
    drawerDocuments: [
      'Subsequent April Bank Payments & Meter Bills',
      'Share Allotment Register',
      'Consignment Agreement',
      'Registered Sale Deed',
    ],
    trapExplanation:
      'Under the accrual basis of accounting, expenses incurred for March operations must be accrued as liabilities as of March 31st regardless of when invoices arrive. Omitting them violates the "Completeness" assertion.',
    statutoryRef: 'AS 1 / Ind AS 1 · Accrual Basis & Completeness',
  },
  {
    id: 's3-exp-payroll',
    area: 'Expenses',
    itemName: 'Ghost Workers in Factory Payroll',
    amountLabel: '₹18.50 Lakh',
    clientClaim:
      'Employee Benefits Expense includes ₹18.50 Lakh paid to 9 contract workers who have zero factory biometric punches and share one supervisor’s bank account.',
    correctAssertion: 'Existence',
    correctEvidence: 'Biometric Attendance Log & Payroll Bank Sheet',
    drawerDocuments: [
      'Biometric Attendance Log & Payroll Bank Sheet',
      'Consignment Agreement',
      'GRN & Invoice',
      'Special Resolution',
    ],
    trapExplanation:
      'Paying wages to fictitious workers who never worked at the plant violates the "Existence" (Occurrence) assertion and indicates payroll fraud under SA 240, inflating Employee Benefits Expense.',
    statutoryRef: 'SA 240 & SA 315 · Occurrence / Existence of Payroll',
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

function buildRandomizedCases(): AuditCase[] {
  return shuffleArray(SCHEDULE_III_CASES).map((item) => ({
    ...item,
    drawerDocuments: shuffleArray(item.drawerDocuments),
  }));
}

interface CaseAuditOutcome {
  caseId: string;
  itemName: string;
  area: ScheduleIIIArea;
  assertionCorrect: boolean;
  evidenceCorrect: boolean;
  verdictOption: 'A' | 'B';
  scoreDelta: number;
  redPen: boolean;
}

interface PersistedScheduleIIICoreState {
  cases: AuditCase[];
  currentIndex: number;
  selectedAssertion: AuditAssertion | '';
  attachedEvidence: string | null;
  selectedVerdict: 'A' | 'B' | null;
  caseEvaluated: boolean;
  auditScore: number;
  outcomes: CaseAuditOutcome[];
  sessionCompleted: boolean;
  deskPhase: DeskPhase;
}

const ScheduleIIIWorkbench: React.FC<ScheduleIIIWorkbenchProps> = ({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedScheduleIIICoreState | null>(
      SCHEDULE_III_CORE_STORAGE_KEY,
      null
    ).value;
    if (saved && Array.isArray(saved.cases) && saved.cases.length === 12) {
      return saved;
    }
    return null;
  }, []);

  const [cases, setCases] = useState<AuditCase[]>(
    () => initialCoreState?.cases ?? buildRandomizedCases()
  );
  const [currentIndex, setCurrentIndex] = useState<number>(
    initialCoreState?.currentIndex ?? 0
  );

  // 3-Phase local state for active case
  const [selectedAssertion, setSelectedAssertion] = useState<AuditAssertion | ''>(
    initialCoreState?.selectedAssertion ?? ''
  );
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

  // Running metrics
  const [auditScore, setAuditScore] = useState<number>(
    initialCoreState?.auditScore ?? 0
  );
  const [outcomes, setOutcomes] = useState<CaseAuditOutcome[]>(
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
      SCHEDULE_III_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_SCHEDULE_III_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_SCHEDULE_III_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const payload: PersistedScheduleIIICoreState = {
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
    writeLocalStorageJson(SCHEDULE_III_CORE_STORAGE_KEY, payload);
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
    writeLocalStorageJson(SCHEDULE_III_EXT_STORAGE_KEY, extAttempt);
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
      evaluateCaseAttempt(SPECIALIZED_SCHEDULE_III_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_SCHEDULE_III_EXTENSION.decisions.filter(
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

  const handleSelectExtDecisionOption = (questionId: string, optionId: string) => {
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

  const handleToggleExtDecisionExhibit = (questionId: string, exhibitId: string) => {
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
    () => getPartnerScrutinyBanner(careerState, 'schedule-iii'),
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

  const handleConfirmVerdict = () => {
    if (!selectedAssertion || !attachedEvidence || !selectedVerdict) return;

    const assertionCorrect = isAssertionMatch(currentCase, selectedAssertion);
    const evidenceCorrect = attachedEvidence === currentCase.correctEvidence;
    const isLazyOptionB = selectedVerdict === 'B';

    const scoreDelta = isLazyOptionB ? -20 : 10;
    const nextScore = auditScore + scoreDelta;

    setAuditScore(nextScore);
    setCaseEvaluated(true);

    const newOutcome: CaseAuditOutcome = {
      caseId: currentCase.id,
      itemName: currentCase.itemName,
      area: currentCase.area,
      assertionCorrect,
      evidenceCorrect,
      verdictOption: selectedVerdict,
      scoreDelta,
      redPen: isLazyOptionB,
    };

    setOutcomes((prev) => [
      ...prev.filter((o) => o.caseId !== currentCase.id),
      newOutcome,
    ]);

    if (isLazyOptionB) {
      setRedPenModal({
        itemName: currentCase.itemName,
        explanation: currentCase.trapExplanation,
        statutoryRef: currentCase.statutoryRef,
      });
    }
  };

  const handleAdvanceOrFinish = () => {
    if (currentIndex < cases.length - 1) {
      setCurrentIndex((idx) => idx + 1);
      setSelectedAssertion('');
      setAttachedEvidence(null);
      setSelectedVerdict(null);
      setCaseEvaluated(false);
      return;
    }

    // Complete all 12 items and record to FirmCareerState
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
      clientId: 'schedule-iii',
      clientName: 'Schedule III Verification Board (12 Items)',
      auditType: 'Audit of Financial Statements (Ch. 5 · Schedule III)',
      score: normalizedScore,
      maxScore: 100,
      passed,
      riskDelta,
      localAuditRisk: redPenTotal * 15,
      redPenTriggered: redPenTotal > 0,
      rippleHeadline:
        redPenTotal > 0
          ? `Schedule III Misstatements Missed (${redPenTotal} Red Pen${redPenTotal === 1 ? '' : 's'})`
          : 'All 12 Schedule III Line Items Verified & Qualified Properly',
      rippleDetail:
        redPenTotal > 0
          ? `Accepted management's flawed explanation on ${redPenTotal} Schedule III item(s). Final Vouching Score: ${auditScore} pts.`
          : `Proposed adjustments on all 12 Schedule III cases (${assertionMatches}/12 assertions, ${evidenceMatches}/12 evidence documents matched).`,
      completedAt: new Date().toISOString(),
    });

    const writtenDone = Boolean(
      extAttempt.writtenResponses['s3-wq-01']?.submitted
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
    removeLocalStorageKey(SCHEDULE_III_CORE_STORAGE_KEY);
    removeLocalStorageKey(SCHEDULE_III_EXT_STORAGE_KEY);
    setCases(buildRandomizedCases());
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
    setExtAttempt(createFreshAttempt(SPECIALIZED_SCHEDULE_III_EXTENSION));
  };

  const canSubmitVerdict =
    Boolean(selectedAssertion) &&
    Boolean(attachedEvidence) &&
    Boolean(selectedVerdict);

  const redPenCount = outcomes.filter((o) => o.redPen).length;
  const assertionPassCount = outcomes.filter((o) => o.assertionCorrect).length;
  const evidencePassCount = outcomes.filter((o) => o.evidenceCorrect).length;

  return (
    <div className="min-h-screen bg-[#090E1A] text-slate-100 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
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
              {auditScore > 0 ? `+${auditScore}` : auditScore} pts
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs font-mono tabular-nums text-slate-400">
            <span className="font-semibold text-white">
              Schedule III Verification Board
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
              Audit Score: {auditScore > 0 ? `+${auditScore}` : auditScore}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-slate-100 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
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
              <span className="hidden sm:inline">Shuffle 12 Cases</span>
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

        {/* Dashboard Title & Items Audited Progress Bar */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-sky-400 tracking-wide">
              CA Inter Paper 5 · Chapter 5 · Audit of Items of Financial Statements (Schedule III)
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
              Sahyadri Looms &amp; Textiles Ltd. — Schedule III Verification &amp; Audit File
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl">
              Audit the ₹6,242.00 Lakhs Trial Balance, statutory registers, contracts, and all 12 Schedule III line items across Share Capital, Reserves, PPE, Inventory, Receivables, Borrowings, Revenue, and Expenses.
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
                className="fill-sky-400"
              />
            </svg>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums">
              <span>{progressPct}% Complete</span>
              <span>Red Pens: {redPenCount}</span>
            </div>
          </div>
        </section>

        {/* 45-60 Min Time Plan Pacing Strip, Stage Tabs & Concept Refresher */}
        <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">
                Sahyadri Looms &amp; Textiles Ltd. · Draft TB ₹6,242.00 L · Draft PBT ₹200.00 L · 5% OM = ₹10.00 L
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-400">
                <span>Briefing 3m</span>
                <span>·</span>
                <span>Documents 12m</span>
                <span>·</span>
                <span>Risk Assessment 6m</span>
                <span>·</span>
                <span>Testing &amp; 12-Item Board 18m</span>
                <span>·</span>
                <span>Discussion 4m</span>
                <span>·</span>
                <span>Written Task 11m</span>
                <span>·</span>
                <span>Debrief 5m</span>
                <span className="text-teal-400 font-semibold">(59m Plan)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
              {[
                { id: 1 as const, label: '1. Briefing, Docs & Risk' },
                { id: 2 as const, label: '2. 12-Item Board & Testing' },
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
                        ? 'bg-sky-600 text-white font-semibold'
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
            SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.conceptRefresher && (
              <ConceptRefresherCard
                config={SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport.conceptRefresher}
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
                  <p className="text-xs font-mono text-sky-300">
                    ENGAGEMENT BRIEFING (3 MIN) · DOCUMENTS ROOM (12 MIN) · RISK ASSESSMENT (6 MIN)
                  </p>
                  <h2 className="font-editorial text-xl font-semibold text-white">
                    {SPECIALIZED_SCHEDULE_III_EXTENSION.briefing.clientName} — Statutory Schedule III Engagement
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-md cursor-pointer self-start shrink-0"
                >
                  <span>Go to 12-Item Board &amp; Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SPECIALIZED_SCHEDULE_III_EXTENSION.briefing.financialSnapshot.map(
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
                {SPECIALIZED_SCHEDULE_III_EXTENSION.briefing.background.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="rounded-md border border-teal-700/50 bg-teal-950/30 p-3 text-teal-100">
                  {SPECIALIZED_SCHEDULE_III_EXTENSION.briefing.partnerMemo}
                </p>
              </div>
            </section>

            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  AUDIT BINDER · DOCUMENTS ROOM (12 MIN) &amp; RISK ASSESSMENT (6 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Trial Balance, Statutory Registers, Contracts &amp; Cut-Off Evidence Pack
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Flag relevant audit exhibits (Trial Balance, Registers, Contracts, Cut-Off Log, Debt &amp; Claims File) and leave routine CSR/boiler compliance records unflagged. Then compute Overall Materiality and evaluate Sec. 52–54 / Title Deed risks.
                </p>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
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
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 cursor-pointer"
                >
                  <span>Proceed to 12-Item Verification Board &amp; Testing (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 2: Existing 12-Item Verification Board + Shared Engine Substantive Testing (18 min) */}
        {deskPhase === 2 && (
          <div className="space-y-6">
            {!sessionCompleted ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT / MAIN 3-PHASE VOUCHING ENGINE (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Active Schedule III Line Item Card */}
                  <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-slate-800 pb-3">
                      <span className="text-amber-400 font-semibold">
                        Item {currentIndex + 1} of {cases.length} · {currentCase.area}
                      </span>
                      <span className="text-sky-300 font-semibold tabular-nums">
                        Exposure: {currentCase.amountLabel}
                      </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                    {currentCase.itemName}
                  </h2>
                  <div className="rounded-md border border-slate-800 bg-slate-950/80 p-3.5 sm:p-4 space-y-1">
                    <p className="text-[11px] font-mono text-slate-400">
                      MANAGEMENT&apos;S FINANCIAL STATEMENT CLAIM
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
                    <p className="text-xs font-mono text-sky-400 font-semibold">
                      PHASE 1 · FINANCIAL STATEMENT ASSERTION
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
                    htmlFor="assertion-select"
                    className="block text-xs text-slate-400"
                  >
                    Assertion Violated (SA 315)
                  </label>
                  <select
                    id="assertion-select"
                    disabled={caseEvaluated}
                    value={selectedAssertion}
                    onChange={(e) =>
                      setSelectedAssertion(e.target.value as AuditAssertion | '')
                    }
                    className="w-full sm:max-w-md min-h-[48px] px-3.5 py-2.5 text-sm text-white bg-slate-950 border border-slate-700 rounded-md focus:outline-none focus:border-sky-400 disabled:opacity-75 cursor-pointer"
                  >
                    <option value="">-- Choose an assertion --</option>
                    {ASSERTION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </section>

              {/* PHASE 2: THE EVIDENCE (DOCUMENT DRAWER -> AUDIT FILE DROP ZONE) */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-sky-400 font-semibold">
                      PHASE 2 · CORROBORATING AUDIT EVIDENCE (SA 500)
                    </p>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      Tap or Drag the Correct Evidence to the Audit File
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
                        ? 'Correct Document Filed ✓'
                        : `Expected: ${currentCase.correctEvidence}`}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  {/* Document Drawer (4 tap-or-drag documents) */}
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
                                ? 'bg-sky-950/50 border-sky-400 text-sky-100'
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
                                    ? 'bg-sky-400 text-slate-950 border-sky-400'
                                    : 'text-sky-300 bg-slate-950 border-slate-700'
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
                        ? 'border-sky-400 bg-sky-950/30'
                        : attachedEvidence
                          ? 'border-emerald-500/50 bg-emerald-950/20'
                          : 'border-slate-700 bg-slate-950/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono font-semibold text-slate-300">
                        WORKING PAPER AUDIT FILE
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Drop corroborating documentary evidence here to substantiate your vouching procedure.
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
                                Attached to Audit Working Paper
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
                      Status: {attachedEvidence ? 'Evidence Attached' : 'Awaiting Evidence'}
                    </p>
                  </div>
                </div>
              </section>

              {/* PHASE 3: THE VERDICT */}
              <section className="bg-slate-900 border border-slate-800 rounded-lg p-4 sm:p-6 space-y-5">
                <div>
                  <p className="text-xs font-mono text-sky-400 font-semibold">
                    PHASE 3 · AUDIT REPORT VERDICT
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
                      text: 'Propose an adjustment / Qualification.',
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
                            ? 'bg-sky-500/15 border-sky-400 text-white'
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

                {/* Inline Outcome Feedback */}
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
                          ? 'Red Pen Logged (-20 Audit Score): Management explanation accepted on a statutory violation.'
                          : 'Green Success (+10 Audit Score): Adjustment / Qualification proposed accurately!'}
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
                      ? canSubmitVerdict
                        ? 'All 3 phases filled. Record your vouching verdict.'
                        : 'Select an assertion, attach evidence, and choose Option A or B.'
                      : `Item ${currentIndex + 1} audited (${currentOutcome?.scoreDelta === 10 ? '+10' : '-20'} pts).`}
                  </span>

                  {!caseEvaluated ? (
                    <button
                      type="button"
                      disabled={!canSubmitVerdict}
                      onClick={handleConfirmVerdict}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md disabled:bg-slate-800 disabled:text-slate-500 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Vouching Verdict</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAdvanceOrFinish}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {currentIndex < cases.length - 1
                          ? `Next Line Item (${currentIndex + 2}/${cases.length})`
                          : 'Complete Schedule III Audit'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR: 12-ITEM SCHEDULE III LEDGER TRACKER (4 cols) */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">
                    Schedule III Audit Checklist
                  </h2>
                  <span className="font-mono text-xs text-sky-400 tabular-nums">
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
                            ? 'bg-slate-950 border-sky-400/70 text-white'
                            : 'bg-slate-950/50 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-medium truncate">
                            {idx + 1}. {c.itemName}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500">
                            {c.area} · {c.amountLabel}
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
                            <span className="text-sky-400">Active</span>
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
                12/12 VERIFICATION BOARD RECORDED · SCORE {auditScore > 0 ? `+${auditScore}` : auditScore} PTS
              </p>
              <p className="text-sm text-white font-semibold">
                {assertionPassCount}/12 assertions · {evidencePassCount}/12 evidence files · {cases.length - redPenCount}/12 adjustments proposed
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDeskPhase(3)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-md cursor-pointer shrink-0"
            >
              <span>Continue to Discussion &amp; Written Adjustments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

            {/* Shared Engine Substantive Testing Workbook, P&L/Inventory/GL 4210 Computations & Decisions */}
            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-sky-300">
                  SUBSTANTIVE TESTING &amp; COMPUTATIONS (18 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Sample Testing Workbook, P&amp;L Overstatement Bridge &amp; Ledger Cross-Verification
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch the 5 audit sample packs against EX-01..EX-05, quantify the downward PBT adjustment, Adjusted PBT, Adjusted Closing Inventory, and gross figures inside Ledger 4210, and record Condition/Criteria/Effect working papers.
                </p>
              </div>

              {SPECIALIZED_SCHEDULE_III_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_SCHEDULE_III_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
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
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex justify-end pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 rounded-md hover:bg-sky-500 cursor-pointer"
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
                <p className="text-xs font-mono text-sky-300">
                  CLIENT DISCUSSION (4 MIN) &amp; WRITTEN TASK — ADJUSTING ENTRIES &amp; DISCLOSURE NOTES (11 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  CFO Vikramaditya Mehta Closing Conference &amp; Schedule III Journal Entries Memorandum
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Resolve CFO pushback on the 12 findings and GL 4210, then draft balanced Adjusting Journal Entries, P&amp;L/Stock reconciliations, and Schedule III / Companies Act disclosure notes.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_SCHEDULE_III_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_SCHEDULE_III_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to 12-Item Board</span>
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

        {/* PHASE 4: Preserved 12-Item Completion Card + Shared Engine DebriefPanel (5 min) */}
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
                      ? `12-ITEM VERIFICATION BOARD IN PROGRESS · ${itemsAuditedCount}/12 AUDITED`
                      : redPenCount > 0
                        ? `SCHEDULE III REVIEW COMPLETE · ${redPenCount} RED PEN(S) LOGGED`
                        : 'SCHEDULE III VERIFICATION SIGNED OFF · CLEAN AUDIT'}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                    Final Audit Score: {auditScore > 0 ? `+${auditScore}` : auditScore}{' '}
                    pts · {itemsAuditedCount}/12 Items Audited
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
                    Assertions Identified
                  </p>
                  <p className="text-xl font-semibold text-white mt-1">
                    {assertionPassCount}/{cases.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-xs text-slate-400 font-sans">
                    Evidence Documents Filed
                  </p>
                  <p className="text-xl font-semibold text-sky-400 mt-1">
                    {evidencePassCount}/{cases.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950 p-4">
                  <p className="text-xs text-slate-400 font-sans">
                    Adjustments Proposed (Option A)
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
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Resume 12-Item Board ({itemsAuditedCount}/12)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Audit Fresh Shuffled Schedule III Set</span>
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
                caseData={SPECIALIZED_SCHEDULE_III_EXTENSION}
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
            aria-label="Sahyadri Looms Audit Documents Reference"
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
              <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Sahyadri Looms &amp; Textiles Ltd. — Audit Documents Reference (EX-01..EX-07)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Draft Trial Balance (₹6,242.00 L), Statutory Share &amp; Title Registers, Contracts, Cut-Off Log, Debt &amp; Claims File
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
                  exhibits={SPECIALIZED_SCHEDULE_III_EXTENSION.exhibits}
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

      {/* RED PEN MODAL (Option B Lazy Acceptance) */}
      {redPenModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="s3-red-pen-title"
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
                  id="s3-red-pen-title"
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

export default ScheduleIIIWorkbench;
