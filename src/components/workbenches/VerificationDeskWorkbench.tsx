import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  FolderOpen,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import type { BadgeDef } from '../../data/badges';
import {
  Conclusion,
  FLAG_KIND_LABEL,
  FlagKind,
  FwCase,
  FwDecisionOption,
  MarkMap,
  markKey,
  Tick,
} from '../../data/fieldwork/types';
import { SPECIALIZED_BANK_EXTENSION } from '../../data/inter/specialized-bank';
import { SPECIALIZED_PAYROLL_EXTENSION } from '../../data/inter/specialized-payroll';
import { SPECIALIZED_STOCK_EXTENSION } from '../../data/inter/specialized-stock';
import { SPECIALIZED_VOUCHING_EXTENSION } from '../../data/inter/specialized-vouching';
import type { InterCaseDefinition } from '../../data/inter/types';
import type {
  FindingRecordInput,
  HintLevel,
  PersistedFinalAttempt,
} from '../../data/final/types';
import type {
  FirmCareerState,
  SpecializedAuditResult,
  SpecializedClientId,
} from '../../types/careerHub';
import { evaluateBadges } from '../../utils/badgeManager';
import {
  computeHoursUsed,
  HOURS_PER_DOC,
  RunSummary,
  scoreRun,
  toAuditResult,
} from '../../utils/fieldworkScoring';
import { BadgeGlyph, TIER_STYLE } from '../BadgeIcon';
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

type Phase = 'brief' | 'work' | 'decide' | 'review';
type VouchingDeskView = 'docs' | 'risk' | 'vouching' | 'memo' | 'debrief';
type VouchingSubView = 'ledger' | 'workbook';

interface ExtendedFieldworkConfig {
  extension: InterCaseDefinition;
  coreStorageKey: string;
  extStorageKey: string;
  deskSubtitle: string;
  deskTabLabel: string;
  memoTabLabel: string;
  sampleTag: string;
  docsRoomTitle: string;
  docsRoomSubtitle: string;
  jumpToDeskLabel: string;
  openDeskBtnLabel: string;
  ledgerSubTabLabel: string;
  workbookSubTabLabel: string;
  proceedMemoLabel: string;
  backToDeskLabel: string;
  proceedMemoLongLabel: string;
  memoHeaderTitle: string;
  backToWorkbookLabel: string;
  debriefScoreTag: string;
  viewBreakdownLabel: string;
  incompleteNotice: string;
  resumeDeskLabel: string;
  drawerTitle: string;
  drawerSubtitle: string;
}

const FIELDWORK_EXTENSIONS: Partial<
  Record<SpecializedClientId, ExtendedFieldworkConfig>
> = {
  'fw-vouching': {
    extension: SPECIALIZED_VOUCHING_EXTENSION,
    coreStorageKey: 'ca_inter_vouching_core_v1',
    extStorageKey: 'ca_inter_vouching_ext_v1',
    deskSubtitle: '25-Voucher Substantive Vouching & Findings Desk',
    deskTabLabel: '3. 25-Voucher Desk',
    memoTabLabel: '4. Findings Memo',
    sampleTag: 'CA INTER FIELDWORK DESK · 25-VOUCHER SAMPLE',
    docsRoomTitle:
      'Exhibits EX-01..EX-07 — Trial Balance, Registries, Bank Advices & Gate Logs',
    docsRoomSubtitle:
      'Flag key substantive evidence packs (EX-01..EX-05), separate out routine factory compliance packs (EX-06..EX-07), and cross-check schedules before opening individual vouchers.',
    jumpToDeskLabel: 'Jump to 25-Voucher Desk',
    openDeskBtnLabel: 'Open 25-Voucher Vouching Desk (Phase 3)',
    ledgerSubTabLabel: 'A. 25-Voucher Tick-and-Tie Desk (VCH-01..VCH-25)',
    workbookSubTabLabel: 'B. Adjustment Computations & Testing Workbook',
    proceedMemoLabel: 'Proceed to Findings Memo',
    backToDeskLabel: 'Back to 25-Voucher Tick-and-Tie',
    proceedMemoLongLabel: 'Proceed to Discussion & Audit Findings Memo (Phase 4)',
    memoHeaderTitle:
      'Management Clearance Conference & Partner Audit Findings Memorandum',
    backToWorkbookLabel: 'Back to Vouching & Workbook',
    debriefScoreTag: '25-VOUCHER TICK-AND-TIE SCORE',
    viewBreakdownLabel: 'View Full Voucher Breakdown',
    incompleteNotice:
      'You have not yet submitted your 25-voucher tick-and-tie conclusions in Step 3. Submit the 25-voucher file to record your Firm Career scorecard.',
    resumeDeskLabel: 'Resume 25-Voucher Desk',
    drawerTitle: 'Sahyadri Auto Components — Audit Evidence Pack (EX-01..EX-07)',
    drawerSubtitle:
      'Cross-reference Draft TB (EX-01), Vendor/MCA/MSME KYC (EX-02), Freight/Bank/GSTR-2B (EX-03), Gate/GRN Log (EX-04), and Capex/Prepaids (EX-05).',
  },
  'fw-stock': {
    extension: SPECIALIZED_STOCK_EXTENSION,
    coreStorageKey: 'ca_inter_stock_core_v1',
    extStorageKey: 'ca_inter_stock_ext_v1',
    deskSubtitle: '10-Lot Count, Cut-Off & Valuation Reconciliation Desk',
    deskTabLabel: '3. 10-Lot Stock Desk',
    memoTabLabel: '4. Qualification Note',
    sampleTag: 'CA INTER FIELDWORK DESK · 10-LOT INVENTORY',
    docsRoomTitle:
      'Exhibits EX-01..EX-07 — Stock Summary, Count Sheets, Cut-Off Logs & NRV Data',
    docsRoomSubtitle:
      'Flag material audit evidence packs (EX-01..EX-05), separate routine operational inspection logs (EX-06..EX-07), and cross-check count sheets against gate receipts and despatches.',
    jumpToDeskLabel: 'Jump to 10-Lot Stock Desk',
    openDeskBtnLabel: 'Open 10-Lot Stock Count Desk (Phase 3)',
    ledgerSubTabLabel: 'A. 10-Lot Count & Cut-Off Desk (INV-01..INV-10)',
    workbookSubTabLabel: 'B. Valuation Computations & Testing Workbook',
    proceedMemoLabel: 'Proceed to Qualification Note',
    backToDeskLabel: 'Back to 10-Lot Count & Cut-Off',
    proceedMemoLongLabel: 'Proceed to Discussion & Qualification Note (Phase 4)',
    memoHeaderTitle:
      'Management Clearance Conference & Stock Qualification Note',
    backToWorkbookLabel: 'Back to Stock Count & Workbook',
    debriefScoreTag: '10-LOT INVENTORY VERIFICATION SCORE',
    viewBreakdownLabel: 'View Full Inventory Lot Breakdown',
    incompleteNotice:
      'You have not yet submitted your 10-lot inventory conclusions in Step 3. Submit the 10-lot stock file to record your Firm Career scorecard.',
    resumeDeskLabel: 'Resume 10-Lot Stock Desk',
    drawerTitle: 'Ganga Agro-Foods Ltd. — Inventory Audit Evidence Pack (EX-01..EX-07)',
    drawerSubtitle:
      'Cross-reference Stock Summary (EX-01), Physical Count Sheets (EX-02), Gate Cut-Off Log (EX-03), NRV Quotes (EX-04), and Custody/Overhead (EX-05).',
  },
  'fw-bank': {
    extension: SPECIALIZED_BANK_EXTENSION,
    coreStorageKey: 'ca_inter_bank_core_v1',
    extStorageKey: 'ca_inter_bank_ext_v1',
    deskSubtitle: 'BRS Preparation, Cut-Off Trace & SA 505 Verification Desk',
    deskTabLabel: '3. 8-Item BRS Desk',
    memoTabLabel: '4. BRS & Findings',
    sampleTag: 'CA INTER FIELDWORK DESK · CASH & BANK BRS',
    docsRoomTitle:
      'Exhibits EX-01..EX-07 — Cash Books, 31-Mar Statements, April Cut-Offs & SA 505 Confirmations',
    docsRoomSubtitle:
      'Flag material banking audit packs (EX-01..EX-05), separate routine KYC/ECGC vouchers (EX-06..EX-07), and cross-check bank books against April statements before clearing reconciling items.',
    jumpToDeskLabel: 'Jump to 8-Item BRS Desk',
    openDeskBtnLabel: 'Open 8-Item BRS Verification Desk (Phase 3)',
    ledgerSubTabLabel: 'A. 8-Item BRS & Confirmation Desk (BNK-01..BNK-08)',
    workbookSubTabLabel: 'B. BRS Preparation Computations & Testing Workbook',
    proceedMemoLabel: 'Proceed to BRS & Findings Note',
    backToDeskLabel: 'Back to 8-Item BRS Desk',
    proceedMemoLongLabel: 'Proceed to Discussion & BRS Findings Note (Phase 4)',
    memoHeaderTitle:
      'Treasury Clearance Discussion & Bank Reconciliation Findings Note',
    backToWorkbookLabel: 'Back to BRS Desk & Workbook',
    debriefScoreTag: 'CASH & BANK BRS VERIFICATION SCORE',
    viewBreakdownLabel: 'View Full BRS Exception Breakdown',
    incompleteNotice:
      'You have not yet submitted your 8-item BRS conclusions in Step 3. Submit the BRS file to record your Firm Career scorecard.',
    resumeDeskLabel: 'Resume 8-Item BRS Desk',
    drawerTitle: 'Rajhans Exports Pvt. Ltd. — Banking Evidence Pack (EX-01..EX-07)',
    drawerSubtitle:
      'Cross-reference Draft Cash Summary (EX-01), Axis Cash Book/BRS (EX-02), Sahyadri Commercial Bank/EEFC (EX-03), Deccan Commercial Bank Cash Book/Stmt (EX-04), and National Industrial Bank Confirmations (EX-05).',
  },
  'fw-payroll': {
    extension: SPECIALIZED_PAYROLL_EXTENSION,
    coreStorageKey: 'ca_inter_payroll_core_v1',
    extStorageKey: 'ca_inter_payroll_ext_v1',
    deskSubtitle: '420-Agent Payroll Analytics, Existence & Controls Desk',
    deskTabLabel: '3. 8-Item Payroll Desk',
    memoTabLabel: '4. Ghost Employee Report',
    sampleTag: 'CA INTER FIELDWORK DESK · 420-ROW PAYROLL ANALYTICS',
    docsRoomTitle:
      'Exhibits EX-01..EX-07 — Note 24 TB, 420-Row Payroll, Biometric/HR & Bank Scan Files',
    docsRoomSubtitle:
      'Flag substantive payroll/statutory files (EX-01..EX-05), separate clean welfare/admin packs (EX-06..EX-07), and filter/search all 420 employee rows across Payroll, Biometric, and Bank registers.',
    jumpToDeskLabel: 'Jump to 8-Item Payroll Desk',
    openDeskBtnLabel: 'Open 8-Item Payroll Verification Desk (Phase 3)',
    ledgerSubTabLabel: 'A. 8-Item Payroll & Control Desk (PAY-01..PAY-08)',
    workbookSubTabLabel: 'B. 420-Row Analytics Computations & Testing Workbook',
    proceedMemoLabel: 'Proceed to Ghost Employee Report',
    backToDeskLabel: 'Back to 8-Item Payroll Desk',
    proceedMemoLongLabel: 'Proceed to Discussion & Ghost Employee Report (Phase 4)',
    memoHeaderTitle:
      'Management Clearance Conference & Ghost Employee Investigation Report',
    backToWorkbookLabel: 'Back to Payroll Desk & Workbook',
    debriefScoreTag: 'PAYROLL & GHOST ANALYTICS SCORE',
    viewBreakdownLabel: 'View Full Payroll Exception Breakdown',
    incompleteNotice:
      'You have not yet submitted your 8-item payroll conclusions in Step 3. Submit the payroll file to record your Firm Career scorecard.',
    resumeDeskLabel: 'Resume 8-Item Payroll Desk',
    drawerTitle: 'Orbit Contact Centres Pvt. Ltd. — 420-Row Payroll Evidence Pack (EX-01..EX-07)',
    drawerSubtitle:
      'Cross-reference Note 24 TB (EX-01), 420-Row Payroll (EX-02), 420-Row Biometric/CRM/HR (EX-03), 420-Row Bank Scan (EX-04), and Board/EPF/OT (EX-05).',
  },
};

interface PersistedVouchingCoreState {
  phase: Phase;
  deskView: VouchingDeskView;
  vouchingSubView: VouchingSubView;
  selectedItemId: string;
  selectedDocIdByItem: Record<string, string>;
  openedDocs: string[];
  marks: MarkMap;
  conclusions: Record<string, Conclusion>;
  answers: Record<string, string>;
  summary: RunSummary | null;
}

const CONCLUSION_META: Record<
  Conclusion,
  { label: string; short: string; activeClass: string; badgeClass: string }
> = {
  clean: {
    label: 'Clean — No Exception',
    short: 'Clean',
    activeClass: 'bg-emerald-700 text-white border-emerald-700',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  exception: {
    label: 'Audit Exception',
    short: 'Exception',
    activeClass: 'bg-amber-600 text-white border-amber-600',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  fraud_indicator: {
    label: 'Fraud / Override Indicator',
    short: 'Fraud Risk',
    activeClass: 'bg-rose-700 text-white border-rose-700',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
};

function shuffleOptions(options: FwDecisionOption[]): FwDecisionOption[] {
  const arr = [...options];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface VerificationDeskWorkbenchProps {
  caseData: FwCase;
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

function buildDefaultOpenedDocs(caseData: FwCase): Set<string> {
  const initial = new Set<string>();
  for (const item of caseData.items) {
    item.docs.forEach((d, idx) => {
      if (d.opensFree ?? idx === 0) {
        initial.add(`${item.id}::${d.id}`);
      }
    });
  }
  return initial;
}

function buildDefaultDocSelection(caseData: FwCase): Record<string, string> {
  return Object.fromEntries(
    caseData.items.map((item) => [item.id, item.docs[0]?.id ?? ''])
  );
}

export const VerificationDeskWorkbench: React.FC<VerificationDeskWorkbenchProps> = ({
  caseData,
  onComplete,
  onReturnHome,
  returnLabel = 'Audit Hub',
}) => {
  const extConfig = FIELDWORK_EXTENSIONS[caseData.clientId] ?? null;
  const isExtendedDesk = extConfig !== null;
  const extCase = extConfig?.extension ?? SPECIALIZED_VOUCHING_EXTENSION;

  const savedCore = useMemo(() => {
    if (!extConfig) return null;
    const { value } = readLocalStorageJson<Partial<PersistedVouchingCoreState> | null>(
      extConfig.coreStorageKey,
      null
    );
    if (!value || !Array.isArray(value.openedDocs)) return null;
    return value;
  }, [extConfig]);

  const [phase, setPhase] = useState<Phase>(() =>
    savedCore?.phase && ['brief', 'work', 'decide', 'review'].includes(savedCore.phase)
      ? savedCore.phase
      : 'brief'
  );
  const [deskView, setDeskView] = useState<VouchingDeskView>(() =>
    savedCore?.deskView && ['docs', 'risk', 'vouching', 'memo', 'debrief'].includes(savedCore.deskView)
      ? savedCore.deskView
      : 'docs'
  );
  const [vouchingSubView, setVouchingSubView] = useState<VouchingSubView>(() =>
    savedCore?.vouchingSubView === 'workbook' ? 'workbook' : 'ledger'
  );
  const [attemptSeed, setAttemptSeed] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState<string>(() => {
    if (savedCore?.selectedItemId && caseData.items.some((i) => i.id === savedCore.selectedItemId)) {
      return savedCore.selectedItemId;
    }
    return caseData.items[0]?.id ?? '';
  });
  const [selectedDocIdByItem, setSelectedDocIdByItem] = useState<Record<string, string>>(() => ({
    ...buildDefaultDocSelection(caseData),
    ...(savedCore?.selectedDocIdByItem ?? {}),
  }));
  const [openedDocs, setOpenedDocs] = useState<Set<string>>(() => {
    const base = buildDefaultOpenedDocs(caseData);
    if (savedCore?.openedDocs) {
      savedCore.openedDocs.forEach((k) => base.add(k));
    }
    return base;
  });
  const [marks, setMarks] = useState<MarkMap>(() => savedCore?.marks ?? {});
  const [conclusions, setConclusions] = useState<Record<string, Conclusion>>(
    () => savedCore?.conclusions ?? {}
  );
  const [answers, setAnswers] = useState<Record<string, string>>(
    () => savedCore?.answers ?? {}
  );
  const [summary, setSummary] = useState<RunSummary | null>(
    () => savedCore?.summary ?? null
  );
  const [unlockedBadges, setUnlockedBadges] = useState<BadgeDef[]>([]);

  // Shared-engine state for registered extended fieldwork cases (fw-vouching, fw-stock)
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);
  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    if (!extConfig) {
      return createFreshAttempt(extCase);
    }
    const { value } = readLocalStorageJson<Partial<PersistedFinalAttempt> | null>(
      extConfig.extStorageKey,
      null
    );
    if (value && value.caseId === extCase.id) {
      const fresh = createFreshAttempt(extCase);
      return {
        ...fresh,
        ...value,
        flaggedExhibitIds: Array.isArray(value.flaggedExhibitIds)
          ? value.flaggedExhibitIds
          : fresh.flaggedExhibitIds,
        selectedSampleIds: Array.isArray(value.selectedSampleIds)
          ? value.selectedSampleIds
          : fresh.selectedSampleIds,
        exhibitNotes: value.exhibitNotes ?? fresh.exhibitNotes,
        calculationInputs: value.calculationInputs ?? fresh.calculationInputs,
        decisionResponses: value.decisionResponses ?? fresh.decisionResponses,
        writtenResponses: value.writtenResponses ?? fresh.writtenResponses,
        testingFindings: value.testingFindings ?? fresh.testingFindings,
        unlockedHintLevels: value.unlockedHintLevels ?? fresh.unlockedHintLevels,
      };
    }
    return createFreshAttempt(extCase);
  });

  useEffect(() => {
    if (!extConfig) return;
    const payload: PersistedVouchingCoreState = {
      phase,
      deskView,
      vouchingSubView,
      selectedItemId,
      selectedDocIdByItem,
      openedDocs: Array.from(openedDocs),
      marks,
      conclusions,
      answers,
      summary,
    };
    writeLocalStorageJson(extConfig.coreStorageKey, payload);
  }, [
    extConfig,
    phase,
    deskView,
    vouchingSubView,
    selectedItemId,
    selectedDocIdByItem,
    openedDocs,
    marks,
    conclusions,
    answers,
    summary,
  ]);

  useEffect(() => {
    if (!extConfig) return;
    writeLocalStorageJson(extConfig.extStorageKey, {
      ...extAttempt,
      lastSavedAt: new Date().toISOString(),
    });
  }, [extConfig, extAttempt]);

  useEffect(() => {
    if (!isExtendedDesk || extAttempt.submittedToDebrief) return;
    const timer = window.setInterval(() => {
      setExtAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isExtendedDesk, extAttempt.submittedToDebrief]);

  const extScoreReport = useMemo(
    () => evaluateCaseAttempt(extCase, extAttempt),
    [extCase, extAttempt]
  );

  const riskDecisions = useMemo(
    () => extCase.decisions.filter((d) => d.stage === 'risk-materiality'),
    [extCase]
  );
  const discussionDecisions = useMemo(
    () => extCase.decisions.filter((d) => d.stage === 'confrontation'),
    [extCase]
  );
  const riskCalculations = useMemo(
    () => extCase.calculations.filter((c) => c.stage === 'risk-materiality'),
    [extCase]
  );
  const testingCalculations = useMemo(
    () => extCase.calculations.filter((c) => c.stage === 'testing'),
    [extCase]
  );

  const isExtReadOnly = isExtendedDesk && extAttempt.submittedToDebrief;

  const handleOpenExtRefresher = () => {
    setExtAttempt((prev) =>
      prev.conceptRefresherOpened ? prev : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockExtHint = (key: string, level: HintLevel) => {
    setExtAttempt((prev) => {
      const current = prev.unlockedHintLevels?.[key] ?? 0;
      if (level <= current) return prev;
      return {
        ...prev,
        unlockedHintLevels: { ...(prev.unlockedHintLevels ?? {}), [key]: level },
      };
    });
  };

  const handleToggleExtFlag = (exhibitId: string) => {
    if (isExtReadOnly) return;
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
    if (isExtReadOnly) return;
    setExtAttempt((prev) => ({
      ...prev,
      exhibitNotes: { ...prev.exhibitNotes, [exhibitId]: note },
    }));
  };

  const handleUpdateExtCalculation = (calcId: string, value: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => ({
      ...prev,
      calculationInputs: { ...prev.calculationInputs, [calcId]: value },
    }));
  };

  const handleToggleExtSample = (sampleId: string) => {
    if (isExtReadOnly) return;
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
    if (isExtReadOnly) return;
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

  const handleSelectExtDecisionOption = (decisionId: string, optionId: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => {
      const existing = prev.decisionResponses[decisionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [decisionId]: { ...existing, selectedOptionId: optionId },
        },
      };
    });
  };

  const handleToggleExtDecisionExhibit = (decisionId: string, exhibitId: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => {
      const existing = prev.decisionResponses[decisionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const exists = existing.citedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [decisionId]: {
            ...existing,
            citedExhibitIds: exists
              ? existing.citedExhibitIds.filter((id) => id !== exhibitId)
              : [...existing.citedExhibitIds, exhibitId],
          },
        },
      };
    });
  };

  const handleUpdateExtWritten = (questionId: string, answerText: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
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
    if (isExtReadOnly) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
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
    if (isExtReadOnly) return;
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

  const handleConfirmExtSelfAssessment = (questionId: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, selfAssessmentConfirmed: true },
        },
      };
    });
  };

  const handleCompleteVouchingDebrief = () => {
    setExtAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    setDeskView('debrief');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shuffledDecisions = useMemo(
    () =>
      caseData.decisions.map((dec) => ({
        ...dec,
        options: shuffleOptions(dec.options),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [caseData, attemptSeed]
  );

  const selectedItem =
    caseData.items.find((i) => i.id === selectedItemId) ?? caseData.items[0];
  const activeDocId =
    selectedDocIdByItem[selectedItem.id] ?? selectedItem.docs[0]?.id ?? '';
  const activeDoc =
    selectedItem.docs.find((d) => d.id === activeDocId) ?? selectedItem.docs[0];

  const hoursUsed = useMemo(
    () => computeHoursUsed(caseData, openedDocs),
    [caseData, openedDocs]
  );
  const overBudget = hoursUsed > caseData.hoursBudget;

  const concludedCount = caseData.items.filter(
    (item) => Boolean(conclusions[item.id])
  ).length;
  const flaggedCount = Object.values(marks).filter((m) => m.tick === 'flag').length;
  const allDecisionsAnswered = caseData.decisions.every(
    (dec) => Boolean(answers[dec.id])
  );

  const handleOpenDoc = (itemId: string, docId: string) => {
    const key = `${itemId}::${docId}`;
    setOpenedDocs((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    setSelectedDocIdByItem((prev) => ({ ...prev, [itemId]: docId }));
  };

  const handleSetTick = (
    itemId: string,
    docId: string,
    fieldId: string,
    tick: Tick
  ) => {
    const key = markKey(itemId, docId, fieldId);
    setMarks((prev) => {
      const existing = prev[key];
      if (existing?.tick === tick) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: {
          tick,
          kind: tick === 'flag' ? existing?.kind ?? 'overstatement' : undefined,
        },
      };
    });
  };

  const handleSetKind = (
    itemId: string,
    docId: string,
    fieldId: string,
    kind: FlagKind
  ) => {
    const key = markKey(itemId, docId, fieldId);
    setMarks((prev) => ({
      ...prev,
      [key]: { tick: 'flag', kind },
    }));
  };

  const handleSubmitFile = () => {
    const runSummary = scoreRun(caseData, {
      openedDocs,
      marks,
      conclusions,
      answers,
    });
    const auditResult = toAuditResult(caseData, runSummary);
    onComplete(auditResult);
    const newlyUnlocked = evaluateBadges({
      fieldworkCaseId: caseData.clientId,
      summary: runSummary,
    });
    setUnlockedBadges(newlyUnlocked);
    setSummary(runSummary);
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    if (extConfig) {
      removeLocalStorageKey(extConfig.coreStorageKey);
      removeLocalStorageKey(extConfig.extStorageKey);
      setExtAttempt(createFreshAttempt(extCase));
      setDeskView('vouching');
      setVouchingSubView('ledger');
    }
    setOpenedDocs(buildDefaultOpenedDocs(caseData));
    setMarks({});
    setConclusions({});
    setAnswers({});
    setSummary(null);
    setUnlockedBadges([]);
    setSelectedItemId(caseData.items[0]?.id ?? '');
    setSelectedDocIdByItem(buildDefaultDocSelection(caseData));
    setAttemptSeed((n) => n + 1);
    setPhase('work');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{returnLabel}</span>
            </button>
            <div className="min-w-0">
              <h1 className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942] truncate">
                {caseData.title}
              </h1>
              <p className="text-[11px] font-mono text-slate-500 truncate">
                {caseData.clientName} · {caseData.financialYear} ·{' '}
                {caseData.standards.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-mono">
            {isExtendedDesk && (
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-sans font-semibold text-[#0F2942] bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-md transition-colors cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                <span>Exhibits ({extAttempt.flaggedExhibitIds.length})</span>
              </button>
            )}
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border tabular-nums font-semibold ${
                overBudget
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : hoursUsed >= caseData.hoursBudget * 0.85
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-slate-50 border-slate-200 text-[#0F2942]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {hoursUsed.toFixed(1)}h / {caseData.hoursBudget.toFixed(1)}h
              </span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 tabular-nums">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>
                {concludedCount}/{caseData.items.length} items
              </span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-200 text-rose-800 tabular-nums">
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{flaggedCount} flags</span>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {isExtendedDesk && extConfig && (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#0F2942]">
                  {caseData.clientName} · {extConfig.deskSubtitle}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-500">
                  <span>Briefing {extCase.stageTimePlanMinutes?.briefing ?? 3}m</span>
                  <span>·</span>
                  <span>Documents {extCase.stageTimePlanMinutes?.['exhibit-room'] ?? 12}m</span>
                  <span>·</span>
                  <span>Risk Assessment {extCase.stageTimePlanMinutes?.['risk-materiality'] ?? 6}m</span>
                  <span>·</span>
                  <span>Testing {extCase.stageTimePlanMinutes?.testing ?? 18}m</span>
                  <span>·</span>
                  <span>Discussion {extCase.stageTimePlanMinutes?.confrontation ?? 4}m</span>
                  <span>·</span>
                  <span>Written Task {extCase.stageTimePlanMinutes?.['written-report'] ?? 11}m</span>
                  <span>·</span>
                  <span>Debrief {extCase.stageTimePlanMinutes?.debrief ?? 5}m</span>
                  <span className="text-[#0F766E] font-semibold">
                    (
                    {Object.values(
                      extCase.stageTimePlanMinutes ?? {
                        a: 3,
                        b: 12,
                        c: 6,
                        d: 18,
                        e: 4,
                        f: 11,
                        g: 5,
                      }
                    ).reduce((s, n) => s + n, 0)}
                    m Plan)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-slate-100 border border-slate-200 p-1 rounded-lg text-xs">
                {[
                  { id: 'docs' as const, label: '1. Briefing & Docs' },
                  { id: 'risk' as const, label: '2. Risk & Calc' },
                  { id: 'vouching' as const, label: extConfig.deskTabLabel },
                  { id: 'memo' as const, label: extConfig.memoTabLabel },
                  { id: 'debrief' as const, label: '5. Review & Debrief' },
                ].map((tab) => {
                  const active = deskView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        if (tab.id === 'vouching' && phase === 'brief') {
                          setPhase('work');
                        }
                        setDeskView(tab.id);
                      }}
                      className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F2942] text-white font-semibold'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {deskView !== 'debrief' && extCase.interSupport?.conceptRefresher && (
              <ConceptRefresherCard
                config={extCase.interSupport.conceptRefresher}
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            )}
          </section>
        )}

        {/* EXTENDED VIEW 1: BRIEFING & EXHIBITS */}
        {isExtendedDesk && extConfig && deskView === 'docs' && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#0F2942] shadow-sm p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-semibold text-[#0F766E]">{extConfig.sampleTag}</span>
                <span className="text-slate-500">Materiality: {caseData.materialityLabel}</span>
              </div>
              <div className="space-y-1.5">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                  {caseData.title}
                </h2>
                <p className="text-sm font-medium text-[#0F766E]">{caseData.subtitle}</p>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{caseData.briefing}</p>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                {extCase.briefing.financialSnapshot.map((m) => (
                  <div key={m.label} className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <p className="text-[10px] font-mono uppercase text-slate-500">{m.label}</p>
                    <p className="text-xs font-semibold text-[#0F2942] mt-0.5 tabular-nums">{m.value}</p>
                    {m.sublabel && <p className="text-[11px] text-slate-500 mt-0.5">{m.sublabel}</p>}
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-xs text-amber-950 leading-relaxed">
                {extCase.briefing.partnerMemo}
              </div>
            </div>

            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <p className="text-xs font-mono text-[#0F766E] font-semibold">
                  DOCUMENTS &amp; REGISTRIES ROOM (
                  {extCase.stageTimePlanMinutes?.['exhibit-room'] ?? 12} MIN)
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  {extConfig.docsRoomTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{extConfig.docsRoomSubtitle}</p>
              </div>
              <ExhibitViewer
                exhibits={extCase.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                exhibitNotes={extAttempt.exhibitNotes}
                onToggleFlag={handleToggleExtFlag}
                onUpdateNote={handleUpdateExtNote}
                mode="inter"
                readOnly={isExtReadOnly}
              />
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setPhase('work');
                    setDeskView('vouching');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{extConfig.jumpToDeskLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeskView('risk');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                >
                  <span>Proceed to Risk &amp; Computations (Phase 2)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* EXTENDED VIEW 2: RISK ASSESSMENT & MATERIALITY */}
        {isExtendedDesk && extConfig && deskView === 'risk' && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-mono text-[#0F766E] font-semibold">
                  RISK ASSESSMENT &amp; MATERIALITY BENCHMARKING (
                  {extCase.stageTimePlanMinutes?.['risk-materiality'] ?? 6} MIN)
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Planning Materiality, Cut-Off Boundaries &amp; Qualitative Risk Policy
                </h2>
              </div>

              <CalculationPanel
                questions={riskCalculations}
                values={extAttempt.calculationInputs}
                onChangeValue={handleUpdateExtCalculation}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={extCase.interSupport?.hintLevelPenalties}
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={extCase.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={extCase.interSupport?.hintLevelPenalties}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setDeskView('docs')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Exhibits</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (phase === 'brief') setPhase('work');
                    setDeskView('vouching');
                    setVouchingSubView('ledger');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                >
                  <span>{extConfig.openDeskBtnLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* EXTENDED SUB-SWITCHER INSIDE VERIFICATION DESK */}
        {isExtendedDesk && extConfig && deskView === 'vouching' && (
          <div className="rounded-xl bg-white border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setVouchingSubView('ledger')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  vouchingSubView === 'ledger'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {extConfig.ledgerSubTabLabel}
              </button>
              <button
                type="button"
                onClick={() => setVouchingSubView('workbook')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  vouchingSubView === 'workbook'
                    ? 'bg-[#0F2942] text-white border-[#0F2942]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {extConfig.workbookSubTabLabel}
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setDeskView('memo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>{extConfig.proceedMemoLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* EXTENDED SUB-VIEW B: CALCULATIONS & TESTING WORKBOOK */}
        {isExtendedDesk && extConfig && deskView === 'vouching' && vouchingSubView === 'workbook' && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-mono text-[#0F766E] font-semibold">
                  TESTING SYNTHESIS &amp; QUANTIFICATION (
                  {extCase.stageTimePlanMinutes?.testing ?? 18} MIN BUDGET SHARE)
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Adjustment Computations &amp; Condition / Criteria / Effect Workbook
                </h2>
              </div>

              <CalculationPanel
                questions={testingCalculations}
                values={extAttempt.calculationInputs}
                onChangeValue={handleUpdateExtCalculation}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={extCase.interSupport?.hintLevelPenalties}
              />

              {extCase.testingWorkbook && (
                <TestingWorkbookPanel
                  config={extCase.testingWorkbook}
                  exhibits={extCase.exhibits}
                  selectedSampleIds={extAttempt.selectedSampleIds}
                  findings={extAttempt.testingFindings}
                  onToggleSample={handleToggleExtSample}
                  onUpdateFinding={handleUpdateExtFinding}
                  mode="inter"
                  readOnly={isExtReadOnly}
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setVouchingSubView('ledger')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{extConfig.backToDeskLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeskView('memo');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                >
                  <span>{extConfig.proceedMemoLongLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* CORE FIELDWORK DESK (unchanged for all other cases; active on 'vouching' -> 'ledger' for extended cases) */}
        {(!isExtendedDesk || (deskView === 'vouching' && vouchingSubView === 'ledger')) && (
        <>
        {/* ==================== PHASE 1: BRIEFING ==================== */}
        {phase === 'brief' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#0F2942] shadow-sm p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-semibold text-[#0F766E]">
                  {caseData.level === 'CA_FINAL' ? 'CA FINAL CASE LAB' : 'CA INTER FIELDWORK DESK'}
                </span>
                <span className="text-slate-500">
                  Materiality: {caseData.materialityLabel}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                  {caseData.title}
                </h2>
                <p className="text-sm font-medium text-[#0F766E]">
                  {caseData.subtitle}
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {caseData.briefing}
              </p>

              {caseData.inspiredBy && (
                <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 space-y-1.5">
                  <p className="text-xs font-mono font-semibold uppercase tracking-wide text-amber-900">
                    Real-World Context · {caseData.inspiredBy.headline}
                  </p>
                  <p className="text-xs text-amber-950 leading-relaxed">
                    {caseData.inspiredBy.summary}
                  </p>
                  <p className="text-[11px] text-amber-800 italic">
                    {caseData.inspiredBy.disclaimer}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Your Role
                  </p>
                  <p className="text-xs font-semibold text-[#0F2942] mt-0.5">
                    {caseData.roleTitle}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Reviewer
                  </p>
                  <p className="text-xs font-semibold text-[#0F2942] mt-0.5">
                    {caseData.managerName}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Audit Budget
                  </p>
                  <p className="text-xs font-semibold text-[#0F2942] mt-0.5 tabular-nums">
                    {caseData.hoursBudget.toFixed(1)} hours ({HOURS_PER_DOC}h / supporting doc)
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs text-slate-700">
                <p className="font-semibold text-[#0F2942]">How the Verification Desk works</p>
                <ul className="space-y-1 list-disc pl-4">
                  <li>
                    Each sampled item opens its primary schedule for free. Pulling extra supporting documents (GRNs, confirmations, bank statements, HR files) costs{' '}
                    <strong>{HOURS_PER_DOC}h</strong> each — pull only where risk warrants it.
                  </li>
                  <li>
                    Tick fields with <strong>✓</strong> (verified), <strong>?</strong> (needs inquiry), or{' '}
                    <strong>✗</strong> (exception) and pick the exact exception category. Avoid false-positive red flags on clean fields.
                  </li>
                  <li>
                    Record an item-level conclusion for all {caseData.items.length} items, then answer {caseData.managerName}&apos;s escalation calls.
                  </li>
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setPhase('work')}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-xl transition-colors cursor-pointer"
                >
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Open Working File</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== PHASE 2: FIELDWORK DESK ==================== */}
        {phase === 'work' && selectedItem && activeDoc && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Rail: Sampled Items */}
            <aside className="lg:col-span-4 space-y-3">
              <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F2942]">
                    Sampled Items ({caseData.items.length})
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    Materiality: {caseData.materialityLabel}
                  </span>
                </div>
                <div
                  className={`divide-y divide-slate-100 ${
                    caseData.items.length > 10 ? 'max-h-[620px] overflow-y-auto' : ''
                  }`}
                >
                  {caseData.items.map((item) => {
                    const isSelected = item.id === selectedItem.id;
                    const itemConc = conclusions[item.id];
                    const itemFlagCount = Object.entries(marks).filter(
                      ([k, v]) => k.startsWith(`${item.id}::`) && v.tick === 'flag'
                    ).length;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItemId(item.id)}
                        className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex flex-col gap-1 ${
                          isSelected
                            ? 'bg-[#0F2942]/5 border-l-4 border-l-[#0F2942]'
                            : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-semibold text-[#0F766E]">
                            {item.code}
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-slate-700 tabular-nums">
                            {item.amountLabel}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#0F2942] leading-snug">
                          {item.title}
                        </p>
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="text-[10px] font-mono text-slate-500">
                            {itemFlagCount > 0
                              ? `${itemFlagCount} flag${itemFlagCount === 1 ? '' : 's'}`
                              : `${item.docs.length} docs`}
                          </span>
                          {itemConc ? (
                            <span
                              className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${CONCLUSION_META[itemConc].badgeClass}`}
                            >
                              {CONCLUSION_META[itemConc].short}
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-slate-400">
                              Pending
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0F2942]">
                    Ready for Manager Review?
                  </span>
                  <span className="font-mono text-slate-500 tabular-nums">
                    {concludedCount}/{caseData.items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhase('decide');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={concludedCount < caseData.items.length}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-lg transition-colors ${
                    concludedCount === caseData.items.length
                      ? 'bg-[#0F2942] text-white hover:bg-[#173a5c] cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>Proceed to Escalation Decisions</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                {concludedCount < caseData.items.length && (
                  <p className="text-[11px] text-slate-500 text-center">
                    Set a conclusion on all {caseData.items.length} items to proceed.
                  </p>
                )}
              </div>
            </aside>

            {/* Right Workspace: Active Item Documents & Ticking */}
            <section className="lg:col-span-8 space-y-4">
              <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono font-semibold text-[#0F766E]">
                      {selectedItem.code} · {selectedItem.saRef}
                    </p>
                    <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                      {selectedItem.title}
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono font-bold text-[#0F2942] tabular-nums">
                      {selectedItem.amountLabel}
                    </p>
                    {selectedItem.materialityTag && (
                      <p className="text-[10px] font-mono uppercase text-slate-500">
                        {selectedItem.materialityTag === 'above'
                          ? 'Above Materiality'
                          : selectedItem.materialityTag === 'qualitative'
                            ? 'Qualitatively Material'
                            : 'Below Materiality'}
                      </p>
                    )}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                  {selectedItem.ledgerSummary}
                </p>

                {/* Document Tabs */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {selectedItem.docs.map((d, idx) => {
                    const docKey = `${selectedItem.id}::${d.id}`;
                    const isOpen = openedDocs.has(docKey);
                    const isActive = activeDoc.id === d.id;
                    const isFree = d.opensFree ?? idx === 0;
                    const docFlagCount = d.fields.filter(
                      (field) =>
                        marks[markKey(selectedItem.id, d.id, field.id)]?.tick === 'flag'
                    ).length;

                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => handleOpenDoc(selectedItem.id, d.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                          isActive && isOpen
                            ? 'bg-[#0F2942] text-white border-[#0F2942]'
                            : isOpen
                              ? 'bg-white text-[#0F2942] border-slate-300 hover:bg-slate-50'
                              : 'bg-amber-50/70 text-amber-900 border-amber-300 hover:bg-amber-100/70'
                        }`}
                      >
                        {isOpen ? (
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{d.title}</span>
                        {!isOpen && !isFree && (
                          <span className="text-[10px] font-mono opacity-80">
                            (+{HOURS_PER_DOC}h)
                          </span>
                        )}
                        {docFlagCount > 0 && (
                          <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px] font-mono">
                            {docFlagCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Document Viewer */}
              <div className="rounded-xl bg-white border border-slate-200 overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F2942]">
                      {activeDoc.title}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-500">
                      Source: {activeDoc.source}
                      {activeDoc.refNo ? ` · Ref: ${activeDoc.refNo}` : ''}
                      {activeDoc.date ? ` · Date: ${activeDoc.date}` : ''}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                    {activeDoc.kind.replace('_', ' ')}
                  </span>
                </div>

                {activeDoc.summary && (
                  <p className="px-5 py-2.5 text-xs text-slate-600 bg-slate-50/50 border-b border-slate-100">
                    {activeDoc.summary}
                  </p>
                )}

                <div className="divide-y divide-slate-100">
                  {activeDoc.fields.map((field) => {
                    const key = markKey(selectedItem.id, activeDoc.id, field.id);
                    const mark = marks[key];

                    return (
                      <div
                        key={field.id}
                        className={`px-5 py-3.5 flex flex-col gap-2 transition-colors ${
                          mark?.tick === 'flag'
                            ? 'bg-rose-50/60'
                            : mark?.tick === 'query'
                              ? 'bg-amber-50/50'
                              : mark?.tick === 'ok'
                                ? 'bg-emerald-50/40'
                                : 'bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-mono uppercase tracking-wide text-slate-500">
                              {field.label}
                            </p>
                            <p className="text-sm font-medium text-[#0F172A] break-words">
                              {field.value}
                            </p>
                            {field.note && (
                              <p className="text-[11px] text-slate-500 mt-0.5 italic">
                                {field.note}
                              </p>
                            )}
                          </div>

                          <div
                            className="inline-flex items-center gap-1 shrink-0"
                            role="group"
                            aria-label={`Audit tick for ${field.label}`}
                          >
                            <button
                              type="button"
                              title="Verified (Clean)"
                              aria-pressed={mark?.tick === 'ok'}
                              onClick={() =>
                                handleSetTick(selectedItem.id, activeDoc.id, field.id, 'ok')
                              }
                              className={`px-2.5 py-1.5 min-w-[36px] text-xs font-mono font-bold rounded-md border transition-colors cursor-pointer ${
                                mark?.tick === 'ok'
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-emerald-700'
                              }`}
                            >
                              ✓
                            </button>
                            <button
                              type="button"
                              title="Query / Follow-up"
                              aria-pressed={mark?.tick === 'query'}
                              onClick={() =>
                                handleSetTick(selectedItem.id, activeDoc.id, field.id, 'query')
                              }
                              className={`px-2.5 py-1.5 min-w-[36px] text-xs font-mono font-bold rounded-md border transition-colors cursor-pointer ${
                                mark?.tick === 'query'
                                  ? 'bg-amber-500 text-white border-amber-500'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-amber-400 hover:text-amber-700'
                              }`}
                            >
                              ?
                            </button>
                            <button
                              type="button"
                              title="Flag Exception"
                              aria-pressed={mark?.tick === 'flag'}
                              onClick={() =>
                                handleSetTick(selectedItem.id, activeDoc.id, field.id, 'flag')
                              }
                              className={`px-2.5 py-1.5 min-w-[36px] text-xs font-mono font-bold rounded-md border transition-colors cursor-pointer ${
                                mark?.tick === 'flag'
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-rose-400 hover:text-rose-700'
                              }`}
                            >
                              ✗
                            </button>
                          </div>
                        </div>

                        {mark?.tick === 'flag' && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <label
                              htmlFor={`kind-${key}`}
                              className="text-[11px] font-mono font-semibold text-rose-800"
                            >
                              Exception Type:
                            </label>
                            <select
                              id={`kind-${key}`}
                              value={mark.kind ?? 'overstatement'}
                              onChange={(e) =>
                                handleSetKind(
                                  selectedItem.id,
                                  activeDoc.id,
                                  field.id,
                                  e.target.value as FlagKind
                                )
                              }
                              className="text-xs rounded-md border border-rose-300 bg-white px-2.5 py-1 text-slate-900 focus:outline-none focus:border-rose-500"
                            >
                              {(Object.keys(FLAG_KIND_LABEL) as FlagKind[]).map((k) => (
                                <option key={k} value={k}>
                                  {FLAG_KIND_LABEL[k]}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Item Conclusion Bar */}
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0F2942]">
                    Working Paper Conclusion for {selectedItem.code}
                  </p>
                  {conclusions[selectedItem.id] && (
                    <span className="text-[11px] font-mono text-emerald-700 font-semibold">
                      Recorded
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['clean', 'exception', 'fraud_indicator'] as Conclusion[]).map(
                    (c) => {
                      const active = conclusions[selectedItem.id] === c;
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() =>
                            setConclusions((prev) => ({
                              ...prev,
                              [selectedItem.id]: c,
                            }))
                          }
                          className={`px-3 py-2.5 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? CONCLUSION_META[c].activeClass
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {CONCLUSION_META[c].label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== PHASE 3: ESCALATION DECISIONS ==================== */}
        {phase === 'decide' && (
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="rounded-xl bg-white border border-slate-200 p-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase text-[#0F766E] font-semibold">
                  Phase 2 · Escalation &amp; Reporting Calls
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  {caseData.managerName}&apos;s Review Questions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPhase('work')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Evidence</span>
              </button>
            </div>

            {shuffledDecisions.map((dec, idx) => (
              <div
                key={dec.id}
                className="rounded-xl bg-white border border-slate-200 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                  <span>Decision {idx + 1} of {shuffledDecisions.length}</span>
                  <span className="text-[#0F766E] font-semibold">{dec.saRef}</span>
                </div>
                <p className="text-sm font-semibold text-[#0F2942] leading-snug">
                  {dec.prompt}
                </p>
                <div className="space-y-2 pt-1">
                  {dec.options.map((opt) => {
                    const selected = answers[dec.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [dec.id]: opt.id }))
                        }
                        className={`w-full text-left px-4 py-3 rounded-lg border text-xs leading-relaxed transition-colors cursor-pointer flex items-start gap-2.5 ${
                          selected
                            ? 'bg-[#0F2942] text-white border-[#0F2942]'
                            : 'bg-slate-50/60 text-slate-800 border-slate-200 hover:border-[#0F2942]/50 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected
                              ? 'border-white bg-white text-[#0F2942]'
                              : 'border-slate-400'
                          }`}
                        >
                          {selected && <Check className="w-2.5 h-2.5" aria-hidden="true" />}
                        </span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleSubmitFile}
                disabled={!allDecisionsAnswered}
                className={`inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold rounded-xl transition-colors ${
                  allDecisionsAnswered
                    ? 'bg-emerald-700 text-white hover:bg-emerald-600 cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Submit Working File for Sign-Off</span>
              </button>
            </div>
          </div>
        )}

        {/* ==================== PHASE 4: MANAGER REVIEW ==================== */}
        {phase === 'review' && summary && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Score Banner */}
            <div
              className={`rounded-2xl border-2 p-6 sm:p-8 bg-white shadow-sm space-y-5 ${
                summary.passed ? 'border-emerald-500' : 'border-rose-500'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-bold uppercase ${
                      summary.passed
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {summary.passed ? (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>
                      {summary.isCleanSweep
                        ? 'Clean Sweep Sign-Off'
                        : summary.passed
                          ? 'File Signed Off'
                          : 'Peer Review Flag'}
                    </span>
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942] pt-1">
                    {caseData.title} — Manager Review
                  </h2>
                  <p className="text-xs text-slate-600">
                    Reviewed by {caseData.managerName} · {caseData.clientName}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-4xl font-mono font-bold text-[#0F2942] tabular-nums">
                    {summary.score}
                    <span className="text-lg text-slate-400">/100</span>
                  </p>
                  <p className="text-xs font-mono text-slate-500">
                    {summary.withinBudget
                      ? `Within budget (${summary.hoursUsed.toFixed(1)}h / ${summary.hoursBudget.toFixed(1)}h)`
                      : `Over budget by +${summary.overBudgetHours.toFixed(1)}h`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Exact Exceptions
                  </p>
                  <p className="text-base font-mono font-bold text-[#0F2942] tabular-nums">
                    {summary.exactFlags}/{summary.totalFlags}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    False Positives
                  </p>
                  <p
                    className={`text-base font-mono font-bold tabular-nums ${
                      summary.falsePositives.length === 0
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {summary.falsePositives.length}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Item Conclusions
                  </p>
                  <p className="text-base font-mono font-bold text-[#0F2942] tabular-nums">
                    {summary.conclusionsRight}/{summary.totalItems}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    Escalation Calls
                  </p>
                  <p className="text-base font-mono font-bold text-[#0F2942] tabular-nums">
                    {summary.decisionsRight}/{summary.totalDecisions}
                  </p>
                </div>
              </div>

              {unlockedBadges.length > 0 && (
                <div className="rounded-xl bg-yellow-50 border border-yellow-300 p-4 space-y-2">
                  <p className="text-xs font-mono font-bold uppercase text-yellow-900 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                    <span>New Trophies Unlocked</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {unlockedBadges.map((b) => {
                      const tier = TIER_STYLE[b.tier];
                      return (
                        <div
                          key={b.id}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border ${tier.ring} text-xs`}
                        >
                          <BadgeGlyph icon={b.icon} className={`w-4 h-4 ${tier.text}`} />
                          <span className="font-semibold text-[#0F2942]">{b.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Replay Case (Reshuffled)</span>
                </button>
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Return to {returnLabel}</span>
                </button>
              </div>
            </div>

            {/* Planted Exceptions Breakdown */}
            <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
                <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  Planted Audit Exceptions ({summary.totalFlags})
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {summary.flagOutcomes.map((o) => (
                  <div
                    key={`${o.itemId}-${o.docId}-${o.fieldId}`}
                    className="p-4 sm:p-5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-mono font-semibold text-[#0F2942]">
                        {o.itemCode} · {o.docTitle} · {o.fieldLabel}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                          o.status === 'exact'
                            ? 'bg-emerald-100 text-emerald-800'
                            : o.status === 'right_field_wrong_kind'
                              ? 'bg-amber-100 text-amber-800'
                              : o.status === 'queried'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {o.status === 'exact' && <Check className="w-3 h-3" aria-hidden="true" />}
                        {o.status === 'missed' && <XCircle className="w-3 h-3" aria-hidden="true" />}
                        {(o.status === 'right_field_wrong_kind' || o.status === 'queried') && (
                          <HelpCircle className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>
                          {o.status === 'exact'
                            ? 'Exact Match'
                            : o.status === 'right_field_wrong_kind'
                              ? 'Caught (Wrong Category)'
                              : o.status === 'queried'
                                ? 'Queried Only'
                                : 'Missed'}
                        </span>
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-800">
                      Value: <span className="font-mono">{o.fieldValue}</span> · Correct
                      Category:{' '}
                      <span className="font-semibold text-[#0F766E]">
                        {FLAG_KIND_LABEL[o.flag.kind]}
                      </span>
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {o.flag.why}{' '}
                      <span className="font-mono text-[11px] text-slate-500">
                        ({o.flag.ref})
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* False Positives */}
            {summary.falsePositives.length > 0 && (
              <section className="rounded-xl bg-amber-50/70 border border-amber-300 p-5 space-y-2.5">
                <h3 className="text-sm font-semibold text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>
                    False-Positive Red Flags ({summary.falsePositives.length})
                  </span>
                </h3>
                <ul className="space-y-1 text-xs text-amber-950 list-disc pl-5">
                  {summary.falsePositives.map((fp, i) => (
                    <li key={i}>
                      <strong>{fp.itemCode}</strong> · {fp.docTitle} — {fp.fieldLabel} ({fp.fieldValue}) was clean evidence.
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Item Conclusions & Escalation Decisions */}
            <section className="rounded-xl bg-white border border-slate-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200">
                <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                  Item Conclusions &amp; Reporting Calls
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {summary.conclusionOutcomes.map((c) => (
                  <div key={c.itemId} className="p-4 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0F2942]">
                        {c.itemCode} — {c.itemTitle}
                      </p>
                      <span
                        className={`text-[11px] font-mono font-semibold ${
                          c.correct ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {c.correct
                          ? `Correct (${CONCLUSION_META[c.expected].short})`
                          : `You chose ${c.chosen ? CONCLUSION_META[c.chosen].short : 'None'} · Expected ${CONCLUSION_META[c.expected].short}`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {c.managerNote}{' '}
                      <span className="font-mono text-[11px] text-slate-500">
                        ({c.saRef})
                      </span>
                    </p>
                  </div>
                ))}
                {summary.decisionOutcomes.map((d) => (
                  <div key={d.decisionId} className="p-4 bg-slate-50/40 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0F2942]">
                        {d.prompt}
                      </p>
                      <span
                        className={`text-[11px] font-mono font-semibold ${
                          d.correct ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {d.correct ? 'Correct Call' : 'Needs Correction'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      <strong>Correct action:</strong> {d.correctOptionLabel}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {d.explanation}{' '}
                      <span className="font-mono text-[11px] text-slate-500">
                        ({d.saRef})
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
        </>
        )}

        {/* EXTENDED VIEW 4: MANAGEMENT DISCUSSION & WRITTEN NOTE / MEMO */}
        {isExtendedDesk && extConfig && deskView === 'memo' && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-mono text-[#0F766E] font-semibold">
                  CLIENT DISCUSSION ({extCase.stageTimePlanMinutes?.confrontation ?? 4} MIN) &amp;
                  WRITTEN WORKING MEMORANDUM (
                  {extCase.stageTimePlanMinutes?.['written-report'] ?? 11} MIN)
                </p>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  {extConfig.memoHeaderTitle}
                </h2>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={extCase.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={extCase.interSupport?.hintLevelPenalties}
              />

              <WrittenReportPanel
                questions={extCase.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                lockedForDebrief={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={extCase.interSupport?.hintLevelPenalties}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setDeskView('vouching');
                    setVouchingSubView('workbook');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{extConfig.backToWorkbookLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompleteVouchingDebrief}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
                >
                  <span>Finalize &amp; Unlock Review Debrief (Phase 5)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* EXTENDED VIEW 5: COMBINED MANAGER REVIEW & SHARED DEBRIEF */}
        {isExtendedDesk && extConfig && deskView === 'debrief' && (
          <div className="space-y-6">
            {summary ? (
              <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#0F766E]">
                    {extConfig.debriefScoreTag} · {summary.score}/100 ({summary.exactFlags}/{summary.totalFlags} exact flags · {summary.conclusionsRight}/{summary.totalItems} item conclusions)
                  </p>
                  <h2 className="font-editorial text-lg font-semibold text-[#0F2942] mt-0.5">
                    Working Paper Sign-Off Recorded ({summary.hoursUsed.toFixed(1)}h / {summary.hoursBudget.toFixed(1)}h)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhase('review');
                    setDeskView('vouching');
                    setVouchingSubView('ledger');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer shrink-0"
                >
                  {extConfig.viewBreakdownLabel}
                </button>
              </section>
            ) : (
              <section className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-amber-950">{extConfig.incompleteNotice}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (phase === 'brief') setPhase('work');
                    setDeskView('vouching');
                    setVouchingSubView('ledger');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer shrink-0"
                >
                  {extConfig.resumeDeskLabel}
                </button>
              </section>
            )}

            <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
              <DebriefPanel
                caseData={extCase}
                report={extScoreReport}
                elapsedSeconds={extAttempt.elapsedSeconds}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                selectedSampleIds={extAttempt.selectedSampleIds}
                testingFindings={extAttempt.testingFindings}
                onReplay={handleReplay}
                onReturnHome={onReturnHome}
                returnLabel={returnLabel}
                mode="inter"
              />
            </section>
          </div>
        )}
      </main>

      {/* QUICK EXHIBITS DRAWER MODAL */}
      {isExtendedDesk && extConfig && exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={extConfig.drawerTitle}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-200 bg-white text-[#0F172A] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F2942]">
                  {extConfig.drawerTitle}
                </h2>
                <p className="text-xs text-slate-500">{extConfig.drawerSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Exhibits Drawer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-[#0F2942] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={extCase.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                exhibitNotes={extAttempt.exhibitNotes}
                onToggleFlag={handleToggleExtFlag}
                onUpdateNote={handleUpdateExtNote}
                mode="inter"
                readOnly={isExtReadOnly}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerificationDeskWorkbench;
