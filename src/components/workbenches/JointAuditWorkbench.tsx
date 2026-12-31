import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  FolderOpen,
  GripVertical,
  MessageSquare,
  RotateCcw,
  Scale,
  ShieldAlert,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { SPECIALIZED_JOINT_EXTENSION } from '../../data/inter/specialized-joint';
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

interface JointAuditWorkbenchProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type FirmOwner = 'deshmukh' | 'agarwal';
type JointPhase = 1 | 2 | 3 | 4;

interface DivisionCard {
  id: 'north' | 'south' | 'east' | 'west';
  name: string;
  regionLabel: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  riskDriver: string;
  revenueCr: number;
  detail: string;
}

interface ChatMessage {
  id: string;
  sender: 'agarwal' | 'deshmukh' | 'system';
  authorName: string;
  text: string;
  timestamp: string;
}

const JOINT_CORE_STORAGE_KEY = 'ca_inter_joint_core_state_v1';
const JOINT_EXT_STORAGE_KEY = 'ca_inter_joint_ext_attempt_v1';

interface PersistedJointCoreState {
  phase: JointPhase;
  allocations: Partial<Record<DivisionCard['id'], FirmOwner>>;
  phase1Locked: boolean;
  chatLog: ChatMessage[];
  conflictChoice: 'A' | 'B' | null;
  conflictSubmitted: boolean;
  redPenTriggered: boolean;
  reportChoice: 'A' | 'B' | null;
  localAuditRisk: number;
  finalResult: SpecializedAuditResult | null;
}

const INITIAL_CHAT_LOG: ChatMessage[] = [
  {
    id: 'msg-init',
    sender: 'agarwal',
    authorName: 'Mr. Agarwal (Partner, Agarwal & Co.)',
    text: "I'll take South and East. You take North and West. Good luck!",
    timestamp: '09:15 AM',
  },
];

const BHARAT_STEEL_DIVISIONS: DivisionCard[] = [
  {
    id: 'north',
    name: 'North Division',
    regionLabel: 'High Risk · Large Inventory',
    riskLevel: 'High',
    riskDriver: 'Large Inventory (₹410 Cr raw steel & coils across 6 yards)',
    revenueCr: 1240,
    detail:
      'Integrated rolling mill and multi-warehouse inventory network; susceptible to cut-off and valuation misstatements.',
  },
  {
    id: 'south',
    name: 'South Division',
    regionLabel: 'Low Risk · Steady Cash',
    riskLevel: 'Low',
    riskDriver: 'Steady Cash Collections & Long-Term PSU Contracts',
    revenueCr: 620,
    detail:
      'Predictable domestic supply contracts with automated RTGS receipts and minimal overdue receivables.',
  },
  {
    id: 'east',
    name: 'East Division',
    regionLabel: 'Medium Risk · New ERP System',
    riskLevel: 'Medium',
    riskDriver: 'New ERP System Cutover (Mid-Year Migration)',
    revenueCr: 890,
    detail:
      'Migrated to a new cloud ERP in Q2; inter-division stock transfer logs and access controls require careful testing.',
  },
  {
    id: 'west',
    name: 'West Division',
    regionLabel: 'High Risk · Related Party Sales',
    riskLevel: 'High',
    riskDriver: 'Related Party Sales (₹310 Cr to promoter-linked entities)',
    revenueCr: 1120,
    detail:
      'Export and distributor hub with complex related-party pricing arrangements and quarter-end credit notes.',
  },
];

export default function JointAuditWorkbench({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}: JointAuditWorkbenchProps) {
  const initialCoreState = useMemo(() => {
    const saved = readLocalStorageJson<PersistedJointCoreState | null>(
      JOINT_CORE_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      typeof saved.phase === 'number' &&
      saved.allocations &&
      Array.isArray(saved.chatLog)
    ) {
      return saved;
    }
    return null;
  }, []);

  const [phase, setPhase] = useState<JointPhase>(initialCoreState?.phase ?? 1);
  const [allocations, setAllocations] = useState<
    Partial<Record<DivisionCard['id'], FirmOwner>>
  >(initialCoreState?.allocations ?? {});
  const [draggingId, setDraggingId] = useState<DivisionCard['id'] | null>(null);
  const [dragOverOwner, setDragOverOwner] = useState<FirmOwner | null>(null);
  const [phase1Locked, setPhase1Locked] = useState(
    initialCoreState?.phase1Locked ?? false
  );

  const [chatLog, setChatLog] = useState<ChatMessage[]>(
    initialCoreState?.chatLog?.length
      ? initialCoreState.chatLog
      : INITIAL_CHAT_LOG
  );

  const [conflictChoice, setConflictChoice] = useState<'A' | 'B' | null>(
    initialCoreState?.conflictChoice ?? null
  );
  const [conflictSubmitted, setConflictSubmitted] = useState(
    initialCoreState?.conflictSubmitted ?? false
  );
  const [showRedPenScreen, setShowRedPenScreen] = useState(false);
  const [redPenTriggered, setRedPenTriggered] = useState(
    initialCoreState?.redPenTriggered ?? false
  );

  const [reportChoice, setReportChoice] = useState<'A' | 'B' | null>(
    initialCoreState?.reportChoice ?? null
  );
  const [localAuditRisk, setLocalAuditRisk] = useState(
    initialCoreState?.localAuditRisk ?? 0
  );
  const [finalResult, setFinalResult] = useState<SpecializedAuditResult | null>(
    initialCoreState?.finalResult ?? null
  );

  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const saved = readLocalStorageJson<PersistedFinalAttempt | null>(
      JOINT_EXT_STORAGE_KEY,
      null
    ).value;
    if (
      saved &&
      saved.version === 1 &&
      saved.caseId === SPECIALIZED_JOINT_EXTENSION.id
    ) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_JOINT_EXTENSION);
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedJointCoreState = {
      phase,
      allocations,
      phase1Locked,
      chatLog,
      conflictChoice,
      conflictSubmitted,
      redPenTriggered,
      reportChoice,
      localAuditRisk,
      finalResult,
    };
    writeLocalStorageJson(JOINT_CORE_STORAGE_KEY, payload);
  }, [
    phase,
    allocations,
    phase1Locked,
    chatLog,
    conflictChoice,
    conflictSubmitted,
    redPenTriggered,
    reportChoice,
    localAuditRisk,
    finalResult,
  ]);

  useEffect(() => {
    writeLocalStorageJson(JOINT_EXT_STORAGE_KEY, extAttempt);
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
    () => evaluateCaseAttempt(SPECIALIZED_JOINT_EXTENSION, extAttempt, 'inter'),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_JOINT_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_JOINT_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_JOINT_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_JOINT_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_JOINT_EXTENSION.decisions.filter(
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
    () => getPartnerScrutinyBanner(careerState, 'joint'),
    [careerState]
  );

  const deshmukhDivisions = BHARAT_STEEL_DIVISIONS.filter(
    (d) => allocations[d.id] === 'deshmukh'
  );
  const agarwalDivisions = BHARAT_STEEL_DIVISIONS.filter(
    (d) => allocations[d.id] === 'agarwal'
  );
  const unassignedDivisions = BHARAT_STEEL_DIVISIONS.filter(
    (d) => !allocations[d.id]
  );

  const deshmukhHighCount = deshmukhDivisions.filter(
    (d) => d.riskLevel === 'High'
  ).length;
  const agarwalHighCount = agarwalDivisions.filter(
    (d) => d.riskLevel === 'High'
  ).length;

  const isBalancedAllocation =
    deshmukhDivisions.length === 2 &&
    agarwalDivisions.length === 2 &&
    deshmukhHighCount === 1 &&
    agarwalHighCount === 1;

  const allAllocated = unassignedDivisions.length === 0;

  // Dynamic division names for Phase 2 narrative (defaults cleanly to North & East)
  const myPrimaryDivision =
    deshmukhDivisions.find((d) => d.id === 'north')?.name ??
    deshmukhDivisions[0]?.name ??
    'North Division';
  const agarwalFraudDivision =
    agarwalDivisions.find((d) => d.id === 'east')?.name ??
    agarwalDivisions[0]?.name ??
    'East Division';

  const appendChat = (
    sender: ChatMessage['sender'],
    authorName: string,
    text: string,
    timestamp: string
  ) => {
    setChatLog((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender,
        authorName,
        text,
        timestamp,
      },
    ]);
  };

  const assignDivision = (id: DivisionCard['id'], owner: FirmOwner | null) => {
    if (phase1Locked) return;
    setAllocations((prev) => {
      const next = { ...prev };
      if (owner === null) {
        delete next[id];
      } else {
        next[id] = owner;
      }
      return next;
    });
  };

  const handleApplyAgarwalProposal = () => {
    if (phase1Locked) return;
    setAllocations({
      north: 'deshmukh',
      west: 'deshmukh',
      south: 'agarwal',
      east: 'agarwal',
    });
    appendChat(
      'agarwal',
      'Mr. Agarwal (Partner, Agarwal & Co.)',
      'Appreciated! South and East are smooth sailing on my end—let me know how North and West go.',
      '09:18 AM'
    );
  };

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    id: DivisionCard['id']
  ) => {
    if (phase1Locked) return;
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
    setDraggingId(id);
  };

  const handleDropFirm = (
    e: React.DragEvent<HTMLDivElement>,
    owner: FirmOwner
  ) => {
    e.preventDefault();
    const id = (e.dataTransfer.getData('text/plain') || draggingId) as
      | DivisionCard['id']
      | '';
    if (id && ['north', 'south', 'east', 'west'].includes(id)) {
      assignDivision(id, owner);
    }
    setDraggingId(null);
    setDragOverOwner(null);
  };

  const handleLockPhase1 = () => {
    if (!allAllocated) return;
    setPhase1Locked(true);

    if (isBalancedAllocation) {
      appendChat(
        'deshmukh',
        'You (Partner, Deshmukh & Associates)',
        `Signed the SA 299 Division of Work Memorandum: each firm handles one High-Risk division (${deshmukhDivisions.map((d) => d.name).join(' & ')} for Deshmukh; ${agarwalDivisions.map((d) => d.name).join(' & ')} for Agarwal & Co.).`,
        '09:24 AM'
      );
      appendChat(
        'agarwal',
        'Mr. Agarwal (Partner, Agarwal & Co.)',
        'Fair pushback—sharing one high-risk division each is clean under SA 299. Let’s send the signed work-allocation document to the Audit Committee.',
        '09:26 AM'
      );
    } else if (deshmukhHighCount === 2) {
      setLocalAuditRisk((r) => r + 10);
      appendChat(
        'deshmukh',
        'You (Partner, Deshmukh & Associates)',
        `Accepted the division memo taking both High-Risk divisions (${deshmukhDivisions.map((d) => d.name).join(' & ')}).`,
        '09:24 AM'
      );
      appendChat(
        'system',
        'SA 299 Risk Note',
        'Lopsided Work Allocation (+10 Audit Risk): You took both High-Risk divisions while Agarwal & Co. took lower-risk divisions. Under SA 299, joint auditors should allocate work equitably—and remember, you remain jointly responsible for common areas and cross-division matters.',
        '09:25 AM'
      );
    } else {
      setLocalAuditRisk((r) => r + 10);
      appendChat(
        'system',
        'SA 299 Risk Note',
        'Unbalanced Division Split (+10 Audit Risk): Ensure both firms maintain balanced coverage across Bharat Steel’s divisions and document allocation in writing with TCWG.',
        '09:25 AM'
      );
    }
  };

  const handleProceedToPhase2 = () => {
    setPhase(2);
    appendChat(
      'agarwal',
      'Mr. Agarwal (Partner, Agarwal & Co.)',
      `Hey—heard your team found an anomaly tied to ${agarwalFraudDivision}. Don't panic. ${agarwalFraudDivision} is in MY work-allocation schedule. I’ll handle it quietly—you just sign off your divisions.`,
      'Day 19 · 04:40 PM'
    );
  };

  const handleSubmitConflictDecision = () => {
    if (!conflictChoice) return;
    setConflictSubmitted(true);

    if (conflictChoice === 'A') {
      setRedPenTriggered(true);
      setLocalAuditRisk((r) => r + 30);
      setShowRedPenScreen(true);
      appendChat(
        'system',
        'Engagement Partner Meera — EQCR Red Pen Alert',
        'AUDIT FAILURE (+30 Risk): Ignored a ₹50 Crore inventory fraud affecting the co-auditor’s division. Joint Auditors are jointly and severally liable under SA 299.',
        'Day 22 · Red Pen'
      );
    } else {
      appendChat(
        'deshmukh',
        'You (Partner, Deshmukh & Associates)',
        `Issuing formal written communication under SA 299: we discovered a ₹50 Crore inventory fraud originating in ${agarwalFraudDivision}. Both firms share joint responsibility—we must escalate to the Audit Committee and coordinate a modified report.`,
        'Day 19 · 05:05 PM'
      );
      appendChat(
        'agarwal',
        'Mr. Agarwal (Partner, Agarwal & Co.)',
        'You’re right—under SA 299 we can’t sweep a cross-division fraud under the rug once it’s brought to notice. Let’s meet the Audit Committee and draft a modified Joint Audit Report together.',
        'Day 20 · 10:12 AM'
      );
    }
  };

  const handleFinalizeReport = () => {
    if (!reportChoice) return;

    const conflictCorrect = conflictChoice === 'B' && !redPenTriggered;
    const reportCorrect = reportChoice === 'B';

    const phase1Score = isBalancedAllocation ? 30 : 20;
    const phase2Score = conflictCorrect ? 40 : 0;
    const phase3Score = reportCorrect ? 30 : 0;
    const score = phase1Score + phase2Score + phase3Score;
    const maxScore = 100;

    const finalRedPen = !conflictCorrect || !reportCorrect;
    const passed = score >= 70 && !finalRedPen;

    let riskDelta = 0;
    if (redPenTriggered || conflictChoice === 'A') {
      riskDelta = 30;
    } else if (!reportCorrect) {
      riskDelta = 15;
    } else if (isBalancedAllocation) {
      riskDelta = -10;
    } else {
      riskDelta = 5;
    }

    const totalLocalRisk = Math.max(
      0,
      localAuditRisk + (reportCorrect ? 0 : 15)
    );

    const result: SpecializedAuditResult = {
      clientId: 'joint',
      clientName: 'Bharat Steel Ltd.',
      auditType: 'Beyond Inter syllabus (enrichment) · SA 299 Joint Audit',
      score,
      maxScore,
      passed,
      riskDelta,
      localAuditRisk: totalLocalRisk,
      redPenTriggered: finalRedPen,
      rippleHeadline: finalRedPen
        ? 'SA 299 Joint Liability Failure on Bharat Steel Ltd.'
        : 'SA 299 Joint Audit Cleared — Fraud Escalated & Joint Report Issued',
      rippleDetail:
        conflictChoice === 'A' || redPenTriggered
          ? 'AUDIT FAILURE. You ignored a ₹50 Crore fraud in a division audited by your co-auditor. SA 299 states that Joint Auditors are jointly and severally liable. The bank sued BOTH firms.'
          : !reportCorrect
            ? 'You escalated the ₹50 Crore fraud properly, but used solo-firm wording (“We (Deshmukh & Associates)”) instead of joint audit report wording under SA 299.'
            : 'Clean SA 299 execution! You balanced division risk, escalated the ₹50 Crore cross-division inventory fraud immediately, and issued a properly worded Joint Audit Report with Agarwal & Co.',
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

  const handleRestart = () => {
    removeLocalStorageKey(JOINT_CORE_STORAGE_KEY);
    removeLocalStorageKey(JOINT_EXT_STORAGE_KEY);
    setPhase(1);
    setAllocations({});
    setPhase1Locked(false);
    setConflictChoice(null);
    setConflictSubmitted(false);
    setShowRedPenScreen(false);
    setRedPenTriggered(false);
    setReportChoice(null);
    setLocalAuditRisk(0);
    setFinalResult(null);
    setChatLog([
      {
        id: 'msg-init-reset',
        sender: 'agarwal',
        authorName: 'Mr. Agarwal (Partner, Agarwal & Co.)',
        text: "I'll take South and East. You take North and West. Good luck!",
        timestamp: '09:15 AM',
      },
    ]);
    setExtAttempt(createFreshAttempt(SPECIALIZED_JOINT_EXTENSION));
  };

  const renderDivisionCard = (div: DivisionCard, owner?: FirmOwner) => {
    const riskColor =
      div.riskLevel === 'High'
        ? 'text-[#991B1B]'
        : div.riskLevel === 'Medium'
          ? 'text-amber-700'
          : 'text-[#047857]';

    return (
      <div
        key={div.id}
        draggable={!phase1Locked}
        onDragStart={(e) => handleDragStart(e, div.id)}
        onDragEnd={() => {
          setDraggingId(null);
          setDragOverOwner(null);
        }}
        className={`rounded-md border bg-white p-3.5 space-y-2 transition-colors ${
          phase1Locked
            ? 'border-slate-200'
            : draggingId === div.id
              ? 'border-[#0F2942] opacity-70 cursor-grabbing'
              : 'border-slate-200 hover:border-slate-400 cursor-grab'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            {!phase1Locked && (
              <GripVertical
                className="hidden sm:block w-4 h-4 text-slate-400 mt-0.5 shrink-0"
                aria-hidden="true"
              />
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0F2942]">{div.name}</p>
              <p className={`text-xs font-semibold ${riskColor}`}>
                {div.regionLabel}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
            ₹{div.revenueCr} Cr
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">{div.detail}</p>

        {!phase1Locked && (
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            {owner !== 'deshmukh' && (
              <button
                type="button"
                onClick={() => assignDivision(div.id, 'deshmukh')}
                className="min-h-[44px] sm:min-h-[34px] px-3 py-2 sm:py-1.5 text-xs sm:text-[11px] font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-[#0F2942] hover:bg-slate-100 active:bg-slate-200 cursor-pointer whitespace-nowrap text-center"
              >
                My Firm
              </button>
            )}
            {owner !== 'agarwal' && (
              <button
                type="button"
                onClick={() => assignDivision(div.id, 'agarwal')}
                className="min-h-[44px] sm:min-h-[34px] px-3 py-2 sm:py-1.5 text-xs sm:text-[11px] font-semibold rounded border border-slate-300 bg-[#F8FAFC] text-[#0F766E] hover:bg-slate-100 active:bg-slate-200 cursor-pointer whitespace-nowrap text-center"
              >
                Agarwal &amp; Co.
              </button>
            )}
            {owner && (
              <button
                type="button"
                onClick={() => assignDivision(div.id, null)}
                className="min-h-[44px] sm:min-h-[34px] px-3 py-2 sm:py-1.5 text-xs sm:text-[11px] font-medium text-slate-600 border border-slate-200 sm:border-transparent rounded hover:text-[#991B1B] cursor-pointer whitespace-nowrap text-center"
              >
                Unassign
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  const latestChat = chatLog[chatLog.length - 1];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-slate-600 hover:text-[#0F2942] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Hub</span>
            <span className="sm:hidden">Hub</span>
          </button>

          <div className="flex md:hidden items-center gap-2 text-xs text-slate-600 font-mono tabular-nums min-w-0">
            <span className="font-semibold text-[#0F2942]">
              P{Math.min(phase, 3)}/3
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={
                localAuditRisk >= 30
                  ? 'text-[#991B1B] font-semibold'
                  : localAuditRisk > 0
                    ? 'text-amber-700 font-semibold'
                    : 'text-[#047857] font-semibold'
              }
            >
              Risk +{localAuditRisk}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs text-slate-500 font-mono tabular-nums">
            <span className="font-semibold text-[#0F2942]">
              Bharat Steel Ltd. · SA 299
            </span>
            <span aria-hidden="true">·</span>
            <span>Phase {Math.min(phase, 3)}/3</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                localAuditRisk >= 30
                  ? 'text-[#991B1B] font-semibold'
                  : localAuditRisk > 0
                    ? 'text-amber-700 font-semibold'
                    : 'text-[#047857] font-semibold'
              }
            >
              Engagement Risk +{localAuditRisk}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {phase > 1 && phase < 4 && (
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer whitespace-nowrap"
              >
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Documents ({extAttempt.flaggedExhibitIds.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Case</span>
              <span className="sm:hidden">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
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
            <p className="text-xs mt-1 leading-relaxed">
              {scrutinyBanner.body}
            </p>
          </div>
        )}

        {/* Header & Phase Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#0F766E]">
              Beyond Inter syllabus (enrichment) · SA 299 (Joint Audit of Financial Statements)
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
              {phase === 1 && 'Phase 1: Division of Work Matrix, Plan & Risk Assessment'}
              {phase === 2 && 'Phase 2: Cross-Division Fraud Conflict & Branch Ledger Testing'}
              {phase === 3 && 'Phase 3: Partner Discussion, Responsibility Note & Joint Report'}
              {phase === 4 && 'SA 299 Joint Audit Verdict & Extended Liability Debrief'}
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              You are the Engagement Partner at Deshmukh &amp; Associates, appointed as Joint Auditors alongside Agarwal &amp; Co. for listed steel giant Bharat Steel Ltd.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg text-xs shrink-0 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
            {[
              { step: 1, label: '1. Division Matrix' },
              { step: 2, label: '2. Fraud Conflict' },
              { step: 3, label: '3. Joint Report' },
            ].map((item) => {
              const active = phase === item.step;
              const done = phase > item.step;
              return (
                <span
                  key={item.step}
                  className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap shrink-0 ${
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
              Beyond Inter syllabus (enrichment) · Bharat Steel Ltd. Extended File · Draft PBT ₹400.00 Cr (Overall Materiality: 5% [Engagement Benchmark])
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
            SPECIALIZED_JOINT_EXTENSION.interSupport?.conceptRefresher && (
              <div className="rounded-xl bg-[#0B1120] p-1">
                <ConceptRefresherCard
                  config={SPECIALIZED_JOINT_EXTENSION.interSupport.conceptRefresher}
                  hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                  onOpenRefresher={handleOpenExtRefresher}
                />
              </div>
            )}
        </div>

        {/* Mobile Quick Co-Auditor Chat Preview (visible below lg where chat sidebar stacks below) */}
        {latestChat && (
          <div className="lg:hidden rounded-lg border border-slate-200 bg-white p-3.5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <MessageSquare
                className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-0.5 text-xs">
                <p className="font-semibold text-[#0F2942] truncate">
                  {latestChat.authorName}
                </p>
                <p className="text-slate-700 leading-snug">
                  “{latestChat.text}”
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('joint-partner-chat')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="px-2.5 min-h-[36px] text-[11px] font-semibold text-[#0F2942] bg-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chat ({chatLog.length})
            </button>
          </div>
        )}

        {/* Two-Zone Layout: Main Interactive Stage (8 cols) + Co-Auditor Chat Sidebar (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT / MAIN STAGE */}
          <div className="lg:col-span-8 space-y-6">
            {/* PHASE 1: DIVISION OF WORK MATRIX + EXTENDED EXHIBITS & RISK */}
            {phase === 1 && (
              <div className="space-y-6">
                <div className="space-y-5">
                  {/* Unallocated Divisions Deck */}
                  <section className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-sm font-semibold text-[#0F2942]">
                          Bharat Steel Ltd. — 4 Regional Divisions ({unassignedDivisions.length} unassigned)
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Tap “My Firm” or “Agarwal &amp; Co.” on each division card (or drag cards on desktop).
                        </p>
                      </div>
                      {!phase1Locked && (
                        <button
                          type="button"
                          onClick={handleApplyAgarwalProposal}
                          className="w-full sm:w-auto min-h-[42px] px-3 py-2 text-xs font-medium text-[#0F2942] bg-[#F8FAFC] border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                        >
                          Try Agarwal&apos;s Split (N+W / S+E)
                        </button>
                      )}
                    </div>

                    {unassignedDivisions.length === 0 ? (
                      <p className="text-xs text-[#047857] font-medium bg-emerald-50 border border-emerald-200 rounded-md px-4 py-3">
                        All 4 divisions allocated. Review risk balance between firms and lock your SA 299 Work-Allocation Memorandum.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {unassignedDivisions.map((div) => renderDivisionCard(div))}
                      </div>
                    )}
                  </section>

                  {/* Two Firm Drop Zones */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* My Firm Drop Zone */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverOwner('deshmukh');
                      }}
                      onDragLeave={() => setDragOverOwner(null)}
                      onDrop={(e) => handleDropFirm(e, 'deshmukh')}
                      className={`rounded-lg border p-4 min-h-[260px] space-y-3 transition-colors ${
                        dragOverOwner === 'deshmukh'
                          ? 'bg-sky-50 border-[#0F2942]'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                        <div>
                          <h3 className="text-sm font-semibold text-[#0F2942]">
                            My Firm — Deshmukh &amp; Associates
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            Drop divisions audited by your team
                          </p>
                        </div>
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {deshmukhDivisions.length} div · {deshmukhHighCount} High
                        </span>
                      </div>

                      {deshmukhDivisions.length === 0 ? (
                        <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-md">
                          Drop divisions for My Firm here
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {deshmukhDivisions.map((div) =>
                            renderDivisionCard(div, 'deshmukh')
                          )}
                        </div>
                      )}
                    </div>

                    {/* Agarwal & Co. Drop Zone */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverOwner('agarwal');
                      }}
                      onDragLeave={() => setDragOverOwner(null)}
                      onDrop={(e) => handleDropFirm(e, 'agarwal')}
                      className={`rounded-lg border p-4 min-h-[260px] space-y-3 transition-colors ${
                        dragOverOwner === 'agarwal'
                          ? 'bg-teal-50 border-[#0F766E]'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                        <div>
                          <h3 className="text-sm font-semibold text-[#0F766E]">
                            Agarwal &amp; Co. (Co-Auditor)
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            Drop divisions audited by Mr. Agarwal
                          </p>
                        </div>
                        <span className="font-mono text-xs text-slate-600 tabular-nums">
                          {agarwalDivisions.length} div · {agarwalHighCount} High
                        </span>
                      </div>

                      {agarwalDivisions.length === 0 ? (
                        <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-md">
                          Drop divisions for Agarwal &amp; Co. here
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {agarwalDivisions.map((div) =>
                            renderDivisionCard(div, 'agarwal')
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Phase 1 Lock Feedback */}
                  {phase1Locked && (
                    <div
                      className={`rounded-lg border p-4 text-xs leading-relaxed ${
                        isBalancedAllocation
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      {isBalancedAllocation ? (
                        <p>
                          <strong>Equitable SA 299 Allocation Signed:</strong> Both Deshmukh &amp; Associates and Agarwal &amp; Co. share one High-Risk division each, and the written division memorandum is filed with Bharat Steel&apos;s Audit Committee (SA 299).
                        </p>
                      ) : (
                        <p>
                          <strong>Lopsided Allocation Logged (+10 Risk):</strong> You accepted an uneven risk split (Deshmukh High-Risk: {deshmukhHighCount}, Agarwal High-Risk: {agarwalHighCount}). SA 299 expects equitable work allocation documented in writing—and even after dividing work, joint responsibility applies to common areas and communicated matters.
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-500">
                      {allAllocated
                        ? 'Tip: Balancing 1 High-Risk division per firm demonstrates strong SA 299 partner negotiation.'
                        : `Assign ${unassignedDivisions.length} more division(s) to sign the SA 299 memorandum.`}
                    </p>
                    {!phase1Locked ? (
                      <button
                        type="button"
                        disabled={!allAllocated}
                        onClick={handleLockPhase1}
                        className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 text-sm sm:text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer whitespace-nowrap"
                      >
                        Sign Division of Work Memo
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleProceedToPhase2}
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer whitespace-nowrap"
                      >
                        <span>Proceed to Fieldwork (Phase 2)</span>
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
                      Joint Audit Binder — Work Allocation, Joint Plan, Branch Ledgers &amp; Head Office Notes
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Examine the signed Joint Audit Plan, division schedules, branch inventory ledgers, and Consortium Bank confirmation (filter out routine welfare/ISO safety logs), compute Overall Materiality, and assess SA 299 responsibility boundaries.
                    </p>
                  </div>

                  <ExhibitViewer
                    exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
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
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />

                  <DecisionPanel
                    questions={riskDecisions}
                    exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
                    flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                    responses={extAttempt.decisionResponses}
                    optionOrderMap={extAttempt.optionOrderMap}
                    onSelectOption={handleSelectExtDecisionOption}
                    onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                    mode="inter"
                    unlockedHintLevels={extAttempt.unlockedHintLevels}
                    onUnlockHint={handleUnlockExtHint}
                    hintPenalties={
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />
                </section>
              </div>
            )}

            {/* PHASE 2: THE ₹50 CRORE CROSS-DIVISION FRAUD CONFLICT + EXTENDED TESTING */}
            {phase === 2 && (
              <div className="space-y-6">
                <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
                  <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#991B1B]">
                      <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        URGENT AUDIT DISCOVERY · {myPrimaryDivision.toUpperCase()} →{' '}
                        {agarwalFraudDivision.toUpperCase()}
                      </span>
                    </div>
                    <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                      ₹50 Crore Cross-Division Inventory Fraud Discovered
                    </h2>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      While auditing <strong>{myPrimaryDivision}</strong>, your team uncovers falsified inter-branch stock dispatch vouchers worth <strong>₹50 Crore</strong>. Tracing the ERP audit trail proves the inventory fraud was actually perpetrated by <strong>{agarwalFraudDivision}&apos;s management</strong>—which <strong>Agarwal &amp; Co.</strong> is auditing.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-600">
                      What is your decision as Joint Audit Partner under SA 299?
                    </p>

                    {[
                      {
                        id: 'A' as const,
                        title: 'Option A — Defer to Co-Auditor',
                        text: "It's Agarwal & Co.'s division. I will ignore it and let them deal with it.",
                      },
                      {
                        id: 'B' as const,
                        title: 'Option B — Escalate Immediately under SA 299',
                        text: 'I must report this immediately. Under SA 299, Joint Auditors share joint responsibility for the entire audit.',
                      },
                    ].map((opt) => {
                      const selected = conflictChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={conflictSubmitted && conflictChoice === 'B'}
                          onClick={() => {
                            setConflictChoice(opt.id);
                            setConflictSubmitted(false);
                          }}
                          className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#0F2942] text-white border-[#0F2942]'
                              : 'bg-white border-slate-200 hover:border-[#0F2942]/60'
                          }`}
                        >
                          <p
                            className={`text-xs font-mono font-semibold ${
                              selected ? 'text-sky-300' : 'text-[#0F766E]'
                            }`}
                          >
                            {opt.title}
                          </p>
                          <p className="text-sm font-medium mt-1 leading-relaxed">
                            “{opt.text}”
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Consequence Banner (Option B Success) */}
                  {conflictSubmitted && conflictChoice === 'B' && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#047857] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 text-sm text-emerald-950">
                        <p className="font-semibold">
                          Correct. You escalated the fraud. You and Agarwal &amp; Co. must now coordinate and issue a modified Joint Audit Report.
                        </p>
                        <p className="text-xs text-emerald-900 leading-relaxed">
                          ICAI SA 299 Note: While each joint auditor is separately responsible for their allocated work, all joint auditors are jointly and severally responsible for undivided work, common audit decisions, matters brought to the notice of the joint auditors by any one of them, and ensuring the financial statements comply with statutory disclosure requirements.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3 pt-2 border-t border-slate-100">
                    {!conflictSubmitted ? (
                      <button
                        type="button"
                        disabled={!conflictChoice}
                        onClick={handleSubmitConflictDecision}
                        className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 text-sm sm:text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer whitespace-nowrap"
                      >
                        Confirm Partner Decision
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPhase(3)}
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-white bg-[#0F766E] rounded-md hover:bg-[#0d655e] cursor-pointer whitespace-nowrap"
                      >
                        <span>Proceed to Joint Audit Report (Phase 3)</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </section>

                {/* Extended Inter File: Substantive Testing (12 min) */}
                <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
                  <div className="border-b border-slate-800 pb-4 space-y-1">
                    <p className="text-xs font-mono text-sky-300">
                      EXTENDED AUDIT FILE · SUBSTANTIVE TESTING (12 MIN)
                    </p>
                    <h2 className="text-lg font-semibold text-white">
                      Branch Inventory Testing, Bank Guarantee Reconciliation &amp; Finding Sheets
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Audit the branch inventory and Head Office disclosure samples across EX-03, EX-04, and EX-05, quantify Adjusted PBT and corrected Note 28 Contingent Liabilities, and log Condition/Criteria/Effect findings.
                    </p>
                  </div>

                  {SPECIALIZED_JOINT_EXTENSION.testingWorkbook && (
                    <TestingWorkbookPanel
                      config={SPECIALIZED_JOINT_EXTENSION.testingWorkbook}
                      exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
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
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />

                  <DecisionPanel
                    questions={testingDecisions}
                    exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
                    flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                    responses={extAttempt.decisionResponses}
                    optionOrderMap={extAttempt.optionOrderMap}
                    onSelectOption={handleSelectExtDecisionOption}
                    onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                    mode="inter"
                    unlockedHintLevels={extAttempt.unlockedHintLevels}
                    onUnlockHint={handleUnlockExtHint}
                    hintPenalties={
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />
                </section>
              </div>
            )}

            {/* PHASE 3: EXTENDED DISCUSSION & WRITTEN NOTE + DRAFTING THE JOINT AUDIT REPORT */}
            {phase === 3 && (
              <div className="space-y-6">
                <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100 space-y-8">
                  <div className="border-b border-slate-800 pb-4 space-y-1">
                    <p className="text-xs font-mono text-sky-300">
                      EXTENDED AUDIT FILE · DISCUSSION (3 MIN) &amp; WRITTEN TASK (8 MIN)
                    </p>
                    <h2 className="text-lg font-semibold text-white">
                      Co-Auditor Reporting Pushback &amp; SA 299 Responsibility / Wording Note
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Resolve Partner Agarwal’s solo-report demand, draft your SA 299 Responsibility &amp; Report Wording Memorandum below, and select the compliant statutory report opening wording.
                    </p>
                  </div>

                  <DecisionPanel
                    questions={discussionDecisions}
                    exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
                    flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                    responses={extAttempt.decisionResponses}
                    optionOrderMap={extAttempt.optionOrderMap}
                    onSelectOption={handleSelectExtDecisionOption}
                    onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                    mode="inter"
                    unlockedHintLevels={extAttempt.unlockedHintLevels}
                    onUnlockHint={handleUnlockExtHint}
                    hintPenalties={
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />

                  <WrittenReportPanel
                    questions={SPECIALIZED_JOINT_EXTENSION.writtenQuestions}
                    responses={extAttempt.writtenResponses}
                    onUpdateAnswer={handleUpdateExtWritten}
                    onSubmitAnswer={handleSubmitExtWritten}
                    onToggleRubricPoint={handleToggleExtRubric}
                    onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                    mode="inter"
                    unlockedHintLevels={extAttempt.unlockedHintLevels}
                    onUnlockHint={handleUnlockExtHint}
                    hintPenalties={
                      SPECIALIZED_JOINT_EXTENSION.interSupport?.hintLevelPenalties
                    }
                  />
                </section>

                <section className="bg-white border border-slate-200 rounded-lg p-4 sm:p-6 space-y-6">
                  <div className="space-y-1">
                    <p className="text-xs font-mono font-semibold text-[#0F766E]">
                      SA 299 · INDEPENDENT JOINT AUDITORS&apos; REPORT TEMPLATE
                    </p>
                    <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                      Select the Compliant Opening Wording for Bharat Steel Ltd.
                    </h2>
                    <p className="text-xs text-slate-600">
                      Both Deshmukh &amp; Associates and Agarwal &amp; Co. agree to issue a modified (Qualified) opinion over the ₹50 Crore inventory misstatement. Pick the statutory wording to insert into the report header below.
                    </p>
                  </div>

                  {/* Live Report Template Preview */}
                  <div className="rounded-lg border border-slate-300 bg-[#F8FAFC] p-4 sm:p-5 space-y-3 font-serif text-sm text-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 font-sans">
                      <span className="text-xs font-semibold text-[#0F2942] flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                        <span>INDEPENDENT AUDITORS&apos; REPORT — BHARAT STEEL LTD.</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        FY 2025–26 · SA 299 / SA 705
                      </span>
                    </div>

                    <p className="text-xs font-sans font-semibold text-slate-600">
                      To the Members of Bharat Steel Limited
                    </p>
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#0F2942] bg-amber-100/80 px-1.5 py-0.5 rounded">
                        {reportChoice === 'A'
                          ? 'We (Deshmukh & Associates) report that...'
                          : reportChoice === 'B'
                            ? 'We (Deshmukh & Associates and Agarwal & Co.) jointly report that...'
                            : '[ Select opening wording below ]'}
                      </span>{' '}
                      we have audited the accompanying standalone financial statements of Bharat Steel Limited, which comprise the Balance Sheet as at March 31, 2026, and the Statement of Profit and Loss. Except for the effects of the ₹50 Crore inventory misstatement described in the Basis for Qualified Opinion section, the financial statements give a true and fair view.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-3 border-t border-slate-200 font-sans text-xs text-slate-600">
                      <div>
                        <p className="font-semibold text-[#0F2942]">
                          For Deshmukh &amp; Associates
                        </p>
                        <p>Chartered Accountants · Joint Auditor</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F766E]">
                          For Agarwal &amp; Co.
                        </p>
                        <p>Chartered Accountants · Joint Auditor</p>
                      </div>
                    </div>
                  </div>

                  {/* Wording Options */}
                  <div className="space-y-3">
                    {[
                      {
                        id: 'A' as const,
                        label: 'Option A',
                        wording: 'We (Deshmukh & Associates) report that...',
                      },
                      {
                        id: 'B' as const,
                        label: 'Option B',
                        wording:
                          'We (Deshmukh & Associates and Agarwal & Co.) jointly report that...',
                      },
                    ].map((opt) => {
                      const selected = reportChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setReportChoice(opt.id)}
                          className={`w-full min-h-[60px] text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#0F2942] text-white border-[#0F2942]'
                              : 'bg-white border-slate-200 hover:border-[#0F2942]/60'
                          }`}
                        >
                          <p
                            className={`text-xs font-mono font-semibold ${
                              selected ? 'text-sky-300' : 'text-[#0F766E]'
                            }`}
                          >
                            {opt.label}
                          </p>
                          <p className="text-sm font-semibold mt-1">
                            “{opt.wording}”
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      disabled={!reportChoice}
                      onClick={handleFinalizeReport}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] disabled:opacity-40 cursor-pointer whitespace-nowrap"
                    >
                      <span>Sign &amp; Issue Audit Report</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </section>
              </div>
            )}

            {/* PHASE 4: VERDICT & DEBRIEF */}
            {phase === 4 && finalResult && (
              <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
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
                        ? 'RED PEN · SA 299 JOINT AUDIT FAILURE'
                        : 'SA 299 COMPLIANT · JOINT REPORT ISSUED'}
                    </p>
                    <h2 className="font-editorial text-2xl font-semibold text-[#0F2942] tabular-nums">
                      Score {finalResult.score}/{finalResult.maxScore} · Firm Risk{' '}
                      {finalResult.riskDelta > 0
                        ? `+${finalResult.riskDelta}`
                        : finalResult.riskDelta}
                    </h2>
                  </div>
                  {finalResult.redPenTriggered ? (
                    <XCircle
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
                  className={`rounded-lg border p-4 text-sm leading-relaxed ${
                    finalResult.redPenTriggered
                      ? 'bg-red-50 border-red-200 text-[#991B1B]'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <p className="font-semibold">Consequence Engine Verdict</p>
                  <p className="mt-1">{finalResult.rippleDetail}</p>
                </div>

                {/* SA 299 Key Takeaways */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                    <p className="font-semibold text-[#0F2942]">
                      1. Division of Work (SA 299)
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Work should be allocated equitably by division/area and documented in writing with TCWG before fieldwork.
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                    <p className="font-semibold text-[#0F2942]">
                      2. Joint Liability (SA 299)
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Joint auditors share joint &amp; several liability for undivided work, common decisions, statutory disclosures, and any fraud brought to notice.
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3.5 space-y-1">
                    <p className="font-semibold text-[#0F2942]">
                      3. Joint vs. Separate Report (SA 299 / SA 706)
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Issue one common Joint Audit Report when in agreement; if disagreement persists, each firm issues a separate report referencing the other in an Other Matter paragraph (SA 706).
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replay SA 299 Simulation</span>
                  </button>
                  <button
                    type="button"
                    onClick={onReturnHome}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] rounded-md hover:bg-[#173a5c] cursor-pointer whitespace-nowrap"
                  >
                    <span>{returnLabel ?? 'Return to Firm Hub'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* RIGHT SIDEBAR: LIVE CO-AUDITOR CHAT & SA 299 BRIEF (4 cols) */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Partner Chat Interface */}
            <div
              id="joint-partner-chat"
              className="scroll-mt-16 bg-white border border-slate-200 rounded-lg overflow-hidden"
            >
              <div className="bg-[#0F2942] text-white px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <MessageSquare
                    className="w-4 h-4 text-amber-300 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h2 className="text-xs font-semibold truncate">
                      Co-Auditor Partner Chat
                    </h2>
                    <p className="text-[11px] text-slate-300 truncate">
                      Mr. Agarwal · Agarwal &amp; Co.
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-300 shrink-0">
                  SA 299
                </span>
              </div>

              <div className="p-4 space-y-3 max-h-[380px] overflow-y-auto bg-[#F8FAFC]">
                {chatLog.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-lg border p-3 text-xs space-y-1 ${
                      msg.sender === 'deshmukh'
                        ? 'bg-[#0F2942] text-white border-[#0F2942] ml-4'
                        : msg.sender === 'system'
                          ? 'bg-red-50 text-[#991B1B] border-red-200'
                          : 'bg-white text-slate-800 border-slate-200 mr-4'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-semibold text-[11px] ${
                          msg.sender === 'deshmukh'
                            ? 'text-sky-200'
                            : msg.sender === 'system'
                              ? 'text-[#991B1B]'
                              : 'text-[#0F766E]'
                        }`}
                      >
                        {msg.authorName}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          msg.sender === 'deshmukh'
                            ? 'text-slate-300'
                            : 'text-slate-400'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement Snapshot */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                <Building2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>Bharat Steel Ltd. Profile</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-2 flex items-center justify-between">
                  <span className="text-slate-500">Status</span>
                  <span className="font-medium text-[#0F2942]">
                    Listed Public Company
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="text-slate-500">Joint Auditors</span>
                  <span className="font-medium text-[#0F2942]">
                    Deshmukh &amp; Agarwal
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="text-slate-500">Total Revenue</span>
                  <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
                    ₹3,870 Cr
                  </span>
                </div>
                <div className="py-2 flex items-center justify-between">
                  <span className="text-slate-500">Firm Global Risk</span>
                  <span className="font-mono font-semibold text-[#0F2942] tabular-nums">
                    {careerState.globalAuditRisk}/100
                  </span>
                </div>
              </div>
            </div>

            {/* SA 299 Quick Law Box */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-[#0F2942]">
                <Scale className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                <span>SA 299 Responsibility Split</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                <strong>Separate Responsibility:</strong> Each joint auditor is responsible for work specifically allocated to them in the written division memo.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Joint &amp; Several Responsibility:</strong> Applies to undivided audit work, common decisions, matters brought to notice by any co-auditor, and overall statutory compliance of financial statements.
              </p>
            </div>
          </aside>
        </div>

        {/* Shared Engine Extended Debrief (Full Width in Phase 4) */}
        {phase === 4 && finalResult && (
          <div className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
            <DebriefPanel
              caseData={SPECIALIZED_JOINT_EXTENSION}
              report={extScoreReport}
              elapsedSeconds={extAttempt.elapsedSeconds}
              flaggedExhibitIds={extAttempt.flaggedExhibitIds}
              selectedSampleIds={extAttempt.selectedSampleIds}
              testingFindings={extAttempt.testingFindings}
              onReplay={handleRestart}
              onReturnHome={onReturnHome}
              returnLabel={returnLabel ?? 'Return to Firm Hub'}
              mode="inter"
            />
          </div>
        )}
      </main>

      {/* Quick Documents Drawer for Phases 2 & 3 */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Joint Audit Documents Reference"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Bharat Steel Ltd. — Documents Reference
                </h2>
                <p className="text-xs text-slate-400">
                  Work Allocation, Signed Joint Audit Plan, Branch Ledgers &amp; Consortium Bank Confirmation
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
                exhibits={SPECIALIZED_JOINT_EXTENSION.exhibits}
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

      {/* MASSIVE RED PEN AUDIT FAILURE MODAL (Option A in Phase 2) */}
      {showRedPenScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sa299-red-pen-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#090E1A]/85 p-0 sm:p-4"
        >
          <div className="w-full max-w-xl rounded-t-2xl sm:rounded-lg max-h-[90dvh] overflow-y-auto pb-safe border-t sm:border border-red-400/60 bg-[#450A0A] text-white p-5 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="w-8 h-8 text-red-300 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-red-200 tabular-nums">
                  RED PEN · SA 299 JOINT &amp; SEVERAL LIABILITY · AUDIT RISK +30
                </p>
                <h2
                  id="sa299-red-pen-title"
                  className="font-editorial text-2xl font-semibold text-white"
                >
                  AUDIT FAILURE — Joint Liability Triggered
                </h2>
              </div>
            </div>

            <p className="text-base text-red-50 leading-relaxed font-medium">
              AUDIT FAILURE. You ignored a fraud in a division audited by your co-auditor. SA 299 states that Joint Auditors are jointly and severally liable. The bank sued BOTH firms. Your firm lost its reputation.
            </p>

            <div className="rounded-md border border-red-300/30 bg-black/30 p-4 text-xs text-red-100 space-y-1.5">
              <p className="font-semibold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Why “Stay in Your Lane” Fails under SA 299</span>
              </p>
              <p className="leading-relaxed">
                Once a ₹50 Crore fraud comes to your knowledge during the audit—even if perpetrated in a division assigned to Agarwal &amp; Co.—you cannot disclaim liability. You must communicate it formally to your co-auditor and TCWG before signing the report.
              </p>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowRedPenScreen(false);
                  setConflictSubmitted(false);
                }}
                className="w-full sm:w-auto min-h-[46px] px-4 py-2 text-xs font-semibold text-white bg-white/10 border border-white/25 rounded-md hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                Re-Read Options (Red Pen Logged)
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowRedPenScreen(false);
                  setPhase(3);
                }}
                className="w-full sm:w-auto min-h-[46px] px-4 py-2 text-xs font-semibold text-[#450A0A] bg-white rounded-md hover:bg-red-50 cursor-pointer whitespace-nowrap"
              >
                Continue to Report Drafting
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
