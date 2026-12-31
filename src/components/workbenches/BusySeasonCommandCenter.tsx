import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BedDouble,
  CheckCircle2,
  Coins,
  Factory,
  Flame,
  FolderOpen,
  HeartHandshake,
  Laptop,
  PhoneCall,
  Radio,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  X,
  Zap,
} from 'lucide-react';
import {
  FirmCareerState,
  SpecializedAuditResult,
  getPartnerScrutinyBanner,
} from '../../types/careerHub';
import { SPECIALIZED_BUSY_SEASON_EXTENSION } from '../../data/inter/specialized-busy-season';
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

interface BusySeasonCommandCenterProps {
  careerState: FirmCareerState;
  onComplete: (result: SpecializedAuditResult) => void;
  onReturnHome: () => void;
  returnLabel?: string;
}

type DeskPhase = 1 | 2 | 3 | 4;

const BUSY_SEASON_CORE_STORAGE_KEY = 'ca_inter_busy_season_core_v1';
const BUSY_SEASON_EXT_STORAGE_KEY = 'ca_inter_busy_season_ext_v1';

type ClientTrackId = 'kaveri' | 'aasha' | 'hotel' | 'vindhya';

interface ClientTask {
  id: string;
  title: string;
  saCode: string;
  cost: number;
  riskReduction: number;
  detail: string;
}

interface ClientTrackConfig {
  id: ClientTrackId;
  code: string;
  name: string;
  auditType: string;
  deadline: string;
  riskEvent: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  tasks: ClientTask[];
}

interface PartnerPopupEvent {
  triggerActionCount: number;
  targetClientId: ClientTrackId;
  targetClientName: string;
  quote: string;
  context: string;
}

interface ActivityLogItem {
  id: string;
  turn: number;
  headline: string;
  tone: 'action' | 'partner' | 'alert';
}

interface PersistedBusySeasonCoreState {
  tokens: number;
  risks: Record<ClientTrackId, number>;
  ignoredTurns: Record<ClientTrackId, number>;
  completedTaskIds: string[];
  actionCount: number;
  triggeredPopups: number[];
  partnerPushbacks: number;
  partnerCaves: number;
  activityLog: ActivityLogItem[];
  finalOutcome: {
    tier: 'failure' | 'success' | 'caution';
    failedClientName?: string;
    result: SpecializedAuditResult;
  } | null;
  deskPhase: DeskPhase;
}

const TOTAL_TOKENS = 15;

const CLIENT_TRACKS: ClientTrackConfig[] = [
  {
    id: 'kaveri',
    code: 'CLIENT A',
    name: 'Kaveri Spinning',
    auditType: 'Statutory Audit',
    deadline: 'Due Apr 18 · Listed Group Pressure',
    riskEvent:
      'MD Anil Khanna called Partner Ravi to complain you are "asking too many questions" and is stalling sign-off!',
    Icon: Factory,
    tasks: [
      {
        id: 'kaveri-t1',
        title: 'Review related-party ledger',
        saCode: 'SA 550',
        cost: 2,
        riskReduction: 42,
        detail: 'Trace ₹11.7 Cr yarn dealings with Sri Balaji Traders & verify arm’s length pricing.',
      },
      {
        id: 'kaveri-t2',
        title: 'Chase Debtor confirmations',
        saCode: 'SA 505',
        cost: 1,
        riskReduction: 28,
        detail: 'Follow up on non-responding export debtors and run alternative subsequent-receipt tests.',
      },
      {
        id: 'kaveri-t3',
        title: 'Verify Bin 22 cut-off & damage write-down',
        saCode: 'SA 501 / 450',
        cost: 2,
        riskReduction: 36,
        detail: 'Document water-damaged cotton bales and finalize unadjusted misstatement schedule.',
      },
    ],
  },
  {
    id: 'aasha',
    code: 'CLIENT B',
    name: 'Aasha Foundation',
    auditType: 'NGO Audit',
    deadline: 'Due Apr 17 · Charity Commissioner Filing',
    riskEvent:
      'The Charity Commissioner flagged Aasha Foundation’s audit file for imminent late submission!',
    Icon: HeartHandshake,
    tasks: [
      {
        id: 'aasha-t1',
        title: 'Verify restricted grant vouchers',
        saCode: 'SA 500',
        cost: 1,
        riskReduction: 28,
        detail: 'Cross-check education corpus grants against beneficiary disbursement receipts.',
      },
      {
        id: 'aasha-t2',
        title: 'Review missing grant utilization certificate',
        saCode: 'SA 230',
        cost: 2,
        riskReduction: 42,
        detail: 'Obtain signed CSR utilization evidence before assembling the Form 10B audit file.',
      },
      {
        id: 'aasha-t3',
        title: 'Reconcile FCRA bank inflows & corpus log',
        saCode: 'Sec. 12A',
        cost: 1,
        riskReduction: 26,
        detail: 'Confirm zero commingling of foreign grants with unrestricted administrative funds.',
      },
    ],
  },
  {
    id: 'hotel',
    code: 'CLIENT C',
    name: 'Grand Palace Hotel',
    auditType: 'Hotel Audit',
    deadline: 'Due Apr 19 · Lender Covenant Review',
    riskEvent:
      'Critical gap: You are about to miss a massive revenue skimming fraud by the Hotel Manager!',
    Icon: BedDouble,
    tasks: [
      {
        id: 'hotel-t1',
        title: 'Investigate 95% occupancy vs. low bank deposits',
        saCode: 'SA 520 / 240',
        cost: 2,
        riskReduction: 44,
        detail: 'Reconcile PMS room-night occupancy logs against daily credit-card & cash banking.',
      },
      {
        id: 'hotel-t2',
        title: 'Review complimentary room logs',
        saCode: 'SA 500',
        cost: 1,
        riskReduction: 28,
        detail: 'Inspect front-desk complimentary overrides for unauthorized MD & VIP giveaways.',
      },
      {
        id: 'hotel-t3',
        title: 'Audit banquet POS cash settlements',
        saCode: 'SA 240',
        cost: 2,
        riskReduction: 36,
        detail: 'Cross-verify wedding event invoices against kitchen food-cost ratios.',
      },
    ],
  },
  {
    id: 'vindhya',
    code: 'CLIENT D',
    name: 'Vindhya Tech',
    auditType: 'First-Year Audit',
    deadline: 'Due Apr 20 · Board Audit Committee',
    riskEvent:
      'Blind reliance alert: Predecessor auditor’s work turns out to be materially misstated!',
    Icon: Laptop,
    tasks: [
      {
        id: 'vindhya-t1',
        title: 'Verify opening balances of PPE',
        saCode: 'SA 510',
        cost: 2,
        riskReduction: 42,
        detail: 'Inspect fixed asset register, title deeds & prior-year depreciation roll-forwards.',
      },
      {
        id: 'vindhya-t2',
        title: "Review predecessor auditor's working papers",
        saCode: 'SA 510 / 230',
        cost: 1,
        riskReduction: 28,
        detail: 'Evaluate outgoing auditor’s competence and identify prior-period cut-off exceptions.',
      },
      {
        id: 'vindhya-t3',
        title: 'Check Ind AS 8 comparative disclosures',
        saCode: 'SA 710',
        cost: 1,
        riskReduction: 26,
        detail: 'Verify opening equity restatement notes and comparative column alignment.',
      },
    ],
  },
];

const PARTNER_POPUPS: PartnerPopupEvent[] = [
  {
    triggerActionCount: 3,
    targetClientId: 'vindhya',
    targetClientName: 'Vindhya Tech',
    quote:
      'Drop Vindhya Tech. The fees are too low. Focus on Kaveri Spinning!',
    context:
      'Engagement Partner Ravi Sharma is calling from the Partner’s cabin during peak April 15 review.',
  },
  {
    triggerActionCount: 6,
    targetClientId: 'aasha',
    targetClientName: 'Aasha Foundation',
    quote:
      'Aasha Foundation is just a small NGO—skip the utilization certificate check and get Kaveri signed off today!',
    context:
      'Commercial fee pressure vs. SA 220 & Charity Commissioner statutory deadlines.',
  },
  {
    triggerActionCount: 9,
    targetClientId: 'hotel',
    targetClientName: 'Grand Palace Hotel',
    quote:
      'The Hotel Manager promised to email bank reconciliations next week. Don’t hold up the report over occupancy variances!',
    context:
      'Yielding now risks missing active cash-skimming fraud under SA 240.',
  },
];

function getRiskColorClasses(risk: number): {
  text: string;
  barFill: string;
  cardBorder: string;
  statusLabel: string;
} {
  if (risk > 70) {
    return {
      text: 'text-rose-400',
      barFill: 'fill-rose-500',
      cardBorder: 'border-rose-500/80 shadow-lg shadow-rose-950/50',
      statusLabel: 'CRITICAL',
    };
  }
  if (risk >= 40) {
    return {
      text: 'text-amber-400',
      barFill: 'fill-amber-400',
      cardBorder: 'border-amber-500/60',
      statusLabel: 'ELEVATED',
    };
  }
  return {
    text: 'text-emerald-400',
    barFill: 'fill-emerald-400',
    cardBorder: 'border-slate-700/80',
    statusLabel: 'CONTROLLED',
  };
}

export const BusySeasonCommandCenter: React.FC<BusySeasonCommandCenterProps> = ({
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const initialCore = useMemo(() => {
    const { value } = readLocalStorageJson<PersistedBusySeasonCoreState | null>(
      BUSY_SEASON_CORE_STORAGE_KEY,
      null
    );
    if (
      value &&
      typeof value.tokens === 'number' &&
      value.risks &&
      Array.isArray(value.completedTaskIds)
    ) {
      return value;
    }
    return null;
  }, []);

  const [tokens, setTokens] = useState<number>(initialCore?.tokens ?? TOTAL_TOKENS);
  const [risks, setRisks] = useState<Record<ClientTrackId, number>>(
    initialCore?.risks ?? {
      kaveri: 0,
      aasha: 0,
      hotel: 0,
      vindhya: 0,
    }
  );
  const [ignoredTurns, setIgnoredTurns] = useState<Record<ClientTrackId, number>>(
    initialCore?.ignoredTurns ?? {
      kaveri: 0,
      aasha: 0,
      hotel: 0,
      vindhya: 0,
    }
  );
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(
    initialCore?.completedTaskIds ?? []
  );
  const [actionCount, setActionCount] = useState<number>(initialCore?.actionCount ?? 0);
  const [activePartnerPopup, setActivePartnerPopup] = useState<PartnerPopupEvent | null>(null);
  const [triggeredPopups, setTriggeredPopups] = useState<number[]>(
    initialCore?.triggeredPopups ?? []
  );
  const [partnerPushbacks, setPartnerPushbacks] = useState<number>(
    initialCore?.partnerPushbacks ?? 0
  );
  const [partnerCaves, setPartnerCaves] = useState<number>(initialCore?.partnerCaves ?? 0);
  const [mobileSelectedClient, setMobileSelectedClient] = useState<ClientTrackId | 'all'>('all');
  const [activityLog, setActivityLog] = useState<ActivityLogItem[]>(
    initialCore?.activityLog ?? [
      {
        id: 'init',
        turn: 0,
        headline:
          'April 15 War Room Online — 4 concurrent audits active with 15 Manager Attention Tokens.',
        tone: 'action',
      },
    ]
  );
  const [finalOutcome, setFinalOutcome] = useState<{
    tier: 'failure' | 'success' | 'caution';
    failedClientName?: string;
    result: SpecializedAuditResult;
  } | null>(initialCore?.finalOutcome ?? null);
  const [outcomeModalOpen, setOutcomeModalOpen] = useState<boolean>(false);

  const [deskPhase, setDeskPhase] = useState<DeskPhase>(initialCore?.deskPhase ?? 1);
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState<boolean>(false);
  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const { value: saved } = readLocalStorageJson<PersistedFinalAttempt | null>(
      BUSY_SEASON_EXT_STORAGE_KEY,
      null
    );
    if (saved && saved.caseId === SPECIALIZED_BUSY_SEASON_EXTENSION.id) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_BUSY_SEASON_EXTENSION);
  });

  useEffect(() => {
    const payload: PersistedBusySeasonCoreState = {
      tokens,
      risks,
      ignoredTurns,
      completedTaskIds,
      actionCount,
      triggeredPopups,
      partnerPushbacks,
      partnerCaves,
      activityLog,
      finalOutcome,
      deskPhase,
    };
    writeLocalStorageJson(BUSY_SEASON_CORE_STORAGE_KEY, payload);
  }, [
    tokens,
    risks,
    ignoredTurns,
    completedTaskIds,
    actionCount,
    triggeredPopups,
    partnerPushbacks,
    partnerCaves,
    activityLog,
    finalOutcome,
    deskPhase,
  ]);

  useEffect(() => {
    writeLocalStorageJson(BUSY_SEASON_EXT_STORAGE_KEY, extAttempt);
  }, [extAttempt]);

  useEffect(() => {
    if (extAttempt.submittedToDebrief || deskPhase === 4) return;
    const timer = window.setInterval(() => {
      setExtAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [extAttempt.submittedToDebrief, deskPhase]);

  const extScoreReport = useMemo(
    () =>
      evaluateCaseAttempt(
        SPECIALIZED_BUSY_SEASON_EXTENSION,
        extAttempt,
        'inter'
      ),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_BUSY_SEASON_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_BUSY_SEASON_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_BUSY_SEASON_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_BUSY_SEASON_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_BUSY_SEASON_EXTENSION.decisions.filter(
        (d) => d.stage === 'confrontation'
      ),
    []
  );

  const isExtReadOnly = Boolean(extAttempt.submittedToDebrief || deskPhase === 4);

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

  const handleChangeExtCalc = (questionId: string, rawValue: string) => {
    if (isExtReadOnly) return;
    setExtAttempt((prev) => ({
      ...prev,
      calculationInputs: { ...prev.calculationInputs, [questionId]: rawValue },
    }));
  };

  const handleSelectExtDecisionOption = (
    questionId: string,
    optionId: string
  ) => {
    if (isExtReadOnly) return;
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
    if (isExtReadOnly) return;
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

  const handleUpdateExtWritten = (questionId: string, answerText: string) => {
    if (isExtReadOnly) return;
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
    if (isExtReadOnly) return;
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

  const handleConfirmExtSelfAssessment = (
    questionId: string,
    confirmed: boolean
  ) => {
    if (isExtReadOnly) return;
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
    if (isExtReadOnly) return;
    setExtAttempt((prev) =>
      prev.conceptRefresherOpened
        ? prev
        : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockExtHint = (hintKey: string, level: HintLevel) => {
    if (isExtReadOnly) return;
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

  const scrutinyBanner = getPartnerScrutinyBanner(careerState, 'busy-season');

  const maxRiskEntry = useMemo(() => {
    const entries = CLIENT_TRACKS.map((c) => ({
      id: c.id,
      name: c.name,
      risk: risks[c.id],
    }));
    return entries.reduce((a, b) => (b.risk > a.risk ? b : a), entries[0]);
  }, [risks]);

  const finalizeBusySeason = (
    finalRisks: Record<ClientTrackId, number>,
    pushbacks: number,
    caves: number,
    tasksDoneCount: number
  ) => {
    const sortedByRisk = CLIENT_TRACKS.map((c) => ({
      id: c.id,
      name: c.name,
      risk: finalRisks[c.id],
    })).sort((a, b) => b.risk - a.risk);

    const worstClient = sortedByRisk[0];
    const allUnder40 = sortedByRisk.every((c) => c.risk < 40);
    const anyOver80 = worstClient.risk > 80;

    const avgRisk = Math.round(
      sortedByRisk.reduce((sum, c) => sum + c.risk, 0) / sortedByRisk.length
    );

    const tier: 'failure' | 'success' | 'caution' = anyOver80
      ? 'failure'
      : allUnder40
        ? 'success'
        : 'caution';

    const score =
      tier === 'success'
        ? Math.min(100, 90 + pushbacks * 5)
        : tier === 'caution'
          ? Math.max(55, 84 - Math.round((worstClient.risk - 40) * 0.6))
          : Math.max(15, 45 - Math.round((worstClient.risk - 80) * 1.2));

    const passed = tier === 'success';
    const riskDelta = tier === 'success' ? -10 : tier === 'caution' ? 6 : 25;

    const result: SpecializedAuditResult = {
      clientId: 'busy-season',
      clientName: 'Busy Season Command Center (4 Audits)',
      auditType: 'CA Inter Master Capstone',
      score,
      maxScore: 100,
      passed,
      riskDelta,
      localAuditRisk: avgRisk,
      redPenTriggered: tier === 'failure',
      rippleHeadline:
        tier === 'success'
          ? 'Promoted to Senior Manager — All 4 Busy Season Audits Balanced'
          : tier === 'failure'
            ? `Audit Failure & Negligence Lawsuit on ${worstClient.name}`
            : 'Busy Season Signed Off With Elevated File Risk',
      rippleDetail:
        tier === 'success'
          ? `Completed ${tasksDoneCount} procedures and resisted Partner fee pressure ${pushbacks}× while keeping all 4 clients under 40% risk.`
          : tier === 'failure'
            ? `${worstClient.name} hit ${worstClient.risk}% risk (severe scope limitations). Partner caves: ${caves}.`
            : `Avoided collapse, but ${worstClient.name} ended at ${worstClient.risk}% risk (target: all clients under 40%).`,
      completedAt: new Date().toISOString(),
    };

    setFinalOutcome({
      tier,
      failedClientName: anyOver80 ? worstClient.name : undefined,
      result,
    });
    setOutcomeModalOpen(true);
    onComplete(result);
  };

  const handleCompleteExtendedDebrief = () => {
    setExtAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    setDeskPhase(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRunTask = (client: ClientTrackConfig, task: ClientTask) => {
    if (finalOutcome || activePartnerPopup) return;
    if (completedTaskIds.includes(task.id)) return;
    if (tokens < task.cost) return;

    const nextTokens = tokens - task.cost;
    const nextActionCount = actionCount + 1;
    const nextCompleted = [...completedTaskIds, task.id];

    const nextRisks: Record<ClientTrackId, number> = { ...risks };
    const nextIgnored: Record<ClientTrackId, number> = { ...ignoredTurns };

    // Apply risk reduction to focused client
    nextRisks[client.id] = Math.max(0, nextRisks[client.id] - task.riskReduction);
    nextIgnored[client.id] = 0;

    // Apply attention drift to the other 3 concurrent clients
    const newAlerts: ActivityLogItem[] = [];
    CLIENT_TRACKS.forEach((other) => {
      if (other.id === client.id) return;
      const otherCompletedCount = other.tasks.filter((t) =>
        nextCompleted.includes(t.id)
      ).length;
      const allOtherDone = otherCompletedCount === other.tasks.length;
      if (allOtherDone) return;

      const nextStreak = nextIgnored[other.id] + 1;
      nextIgnored[other.id] = nextStreak;
      // Ignoring a client 3+ actions in a row accelerates risk drift
      const perTokenDrift = nextStreak >= 3 ? 13 : 9;
      const addedRisk = task.cost * perTokenDrift;
      const updatedRisk = Math.min(100, nextRisks[other.id] + addedRisk);

      if (updatedRisk > 70 && nextRisks[other.id] <= 70) {
        newAlerts.push({
          id: `alert-${nextActionCount}-${other.id}`,
          turn: nextActionCount,
          headline: `${other.name} crossed 70% Risk! ${other.riskEvent}`,
          tone: 'alert',
        });
      }
      nextRisks[other.id] = updatedRisk;
    });

    setTokens(nextTokens);
    setActionCount(nextActionCount);
    setCompletedTaskIds(nextCompleted);
    setRisks(nextRisks);
    setIgnoredTurns(nextIgnored);

    setActivityLog((prev) => [
      ...newAlerts,
      {
        id: `act-${nextActionCount}`,
        turn: nextActionCount,
        headline: `${client.name}: Completed "${task.title}" (${task.saCode}, -${task.cost} Token${task.cost > 1 ? 's' : ''}, Risk -${task.riskReduction}%).`,
        tone: 'action',
      },
      ...prev.slice(0, 14),
    ]);

    // Check if tokens ran out immediately
    if (nextTokens === 0) {
      finalizeBusySeason(nextRisks, partnerPushbacks, partnerCaves, nextCompleted.length);
      return;
    }

    // Trigger Partner Pop-up every 3 actions (3, 6, 9) if tokens remain
    const matchingPopup = PARTNER_POPUPS.find(
      (p) =>
        p.triggerActionCount === nextActionCount &&
        !triggeredPopups.includes(p.triggerActionCount)
    );
    if (matchingPopup && nextTokens > 0) {
      setTriggeredPopups((prev) => [...prev, matchingPopup.triggerActionCount]);
      setActivePartnerPopup(matchingPopup);
    }
  };

  const handlePartnerDecision = (decision: 'follow' | 'pushback') => {
    if (!activePartnerPopup) return;
    const targetId = activePartnerPopup.targetClientId;
    const targetName = activePartnerPopup.targetClientName;

    let nextTokens = tokens;
    const nextRisks = { ...risks };
    let nextPushbacks = partnerPushbacks;
    let nextCaves = partnerCaves;

    if (decision === 'follow') {
      nextCaves += 1;
      nextRisks[targetId] = Math.min(100, nextRisks[targetId] + 32);
      setActivityLog((prev) => [
        {
          id: `partner-cave-${actionCount}`,
          turn: actionCount,
          headline: `Followed Engagement Partner Ravi Sharma — dropped priority on ${targetName} (Risk spiked +32%!).`,
          tone: 'alert',
        },
        ...prev.slice(0, 14),
      ]);
    } else {
      const spend = Math.min(1, nextTokens);
      nextTokens -= spend;
      nextPushbacks += 1;
      nextRisks[targetId] = Math.max(0, nextRisks[targetId] - 12);
      setActivityLog((prev) => [
        {
          id: `partner-push-${actionCount}`,
          turn: actionCount,
          headline: `Pushed back against Engagement Partner Ravi Sharma (-${spend} Token) — maintained SA 220 quality on ${targetName} (Risk -12%).`,
          tone: 'partner',
        },
        ...prev.slice(0, 14),
      ]);
    }

    setTokens(nextTokens);
    setRisks(nextRisks);
    setPartnerPushbacks(nextPushbacks);
    setPartnerCaves(nextCaves);
    setActivePartnerPopup(null);

    if (nextTokens === 0) {
      finalizeBusySeason(nextRisks, nextPushbacks, nextCaves, completedTaskIds.length);
    }
  };

  const handleRestart = () => {
    removeLocalStorageKey(BUSY_SEASON_CORE_STORAGE_KEY);
    removeLocalStorageKey(BUSY_SEASON_EXT_STORAGE_KEY);
    setTokens(TOTAL_TOKENS);
    setRisks({ kaveri: 0, aasha: 0, hotel: 0, vindhya: 0 });
    setIgnoredTurns({ kaveri: 0, aasha: 0, hotel: 0, vindhya: 0 });
    setCompletedTaskIds([]);
    setActionCount(0);
    setActivePartnerPopup(null);
    setTriggeredPopups([]);
    setPartnerPushbacks(0);
    setPartnerCaves(0);
    setFinalOutcome(null);
    setOutcomeModalOpen(false);
    setDeskPhase(1);
    setExtAttempt(createFreshAttempt(SPECIALIZED_BUSY_SEASON_EXTENSION));
    setActivityLog([
      {
        id: 'init-reset',
        turn: 0,
        headline:
          'April 15 War Room Reset — 15 Manager Attention Tokens restored across 4 concurrent audits.',
        tone: 'action',
      },
    ]);
  };

  const visibleClients =
    mobileSelectedClient === 'all'
      ? CLIENT_TRACKS
      : CLIENT_TRACKS.filter((c) => c.id === mobileSelectedClient);

  const anyRemainingAffordableTask = CLIENT_TRACKS.some((c) =>
    c.tasks.some((t) => !completedTaskIds.includes(t.id) && t.cost <= tokens)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-slate-100 overflow-x-clip">
      {/* WAR ROOM STICKY HEADER */}
      <header className="sticky top-0 z-30 bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center justify-between lg:justify-start gap-3 min-w-0">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{returnLabel ?? 'Audit Hub'}</span>
            </button>

            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span className="hidden sm:inline">
                Client Packs ({extAttempt.flaggedExhibitIds.length})
              </span>
              <span className="sm:hidden">Files</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono text-rose-400">
                <Radio className="w-3.5 h-3.5 animate-pulse shrink-0" aria-hidden="true" />
                <span className="truncate">APRIL 15 · BUSY SEASON WAR ROOM · CAPSTONE</span>
              </div>
              <h1 className="font-editorial text-base sm:text-xl font-semibold text-white truncate">
                Busy Season Command Center — Deshmukh &amp; Associates
              </h1>
            </div>
          </div>

          {/* Glowing Manager Attention Coins Bar */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 bg-slate-900/90 border border-amber-500/30 rounded-xl px-3.5 py-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/60 flex items-center justify-center shadow-sm shadow-amber-400/30">
                <Coins className="w-4 h-4 text-amber-300" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-amber-300 uppercase tracking-wider">
                  Manager Attention
                </p>
                <p className="text-sm font-mono font-bold text-white tabular-nums">
                  {tokens} / {TOTAL_TOKENS} Tokens
                </p>
              </div>
            </div>

            {/* 15 Glowing Coin Pips */}
            <div
              className="flex items-center gap-1 flex-wrap max-w-[210px]"
              aria-label={`${tokens} attention tokens remaining`}
            >
              {Array.from({ length: TOTAL_TOKENS }).map((_, idx) => {
                const active = idx < tokens;
                return (
                  <span
                    key={idx}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                      active
                        ? 'bg-amber-400 shadow-sm shadow-amber-300/80 ring-1 ring-amber-200/60'
                        : 'bg-slate-800 border border-slate-700'
                    }`}
                  />
                );
              })}
            </div>

            {!finalOutcome && (
              <button
                type="button"
                onClick={() =>
                  finalizeBusySeason(
                    risks,
                    partnerPushbacks,
                    partnerCaves,
                    completedTaskIds.length
                  )
                }
                disabled={actionCount === 0}
                className="px-3 py-1.5 min-h-[36px] text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-35 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Sign Off Files
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5">
        {scrutinyBanner && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-3.5 text-xs text-amber-200 leading-relaxed">
            <p className="font-semibold text-amber-300">{scrutinyBanner.headline}</p>
            <p className="mt-0.5 text-amber-200/90">{scrutinyBanner.body}</p>
          </div>
        )}

        {/* 59-Min Busy Season Time Plan, Phase Switcher & Concept Refresher */}
        <section className="rounded-2xl border border-slate-800 bg-[#0F172A] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">
                Deshmukh &amp; Associates · Kaveri Spinning · Aasha Foundation · Grand Palace Hotel · Vindhya Tech
              </p>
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
                <span className="text-amber-400 font-semibold">(59m Plan)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
              {[
                { id: 1 as const, label: '1. War Room, Packs & Risk' },
                { id: 2 as const, label: '2. Testing & Adjustments' },
                { id: 3 as const, label: '3. Partner Conf. & Review Notes' },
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
            SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.conceptRefresher && (
              <ConceptRefresherCard
                config={
                  SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport
                    .conceptRefresher
                }
                hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
                onOpenRefresher={handleOpenExtRefresher}
              />
            )}
        </section>

        {deskPhase === 1 && (
          <div className="space-y-5">
            {/* Mission Briefing & Status Strip */}
        <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono text-amber-400 uppercase tracking-wider">
              Objective · Balance All 4 Audits Under 40% Risk
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              Spending tokens on one client reduces its risk—but neglecting the other three causes their Risk Meters to climb. Keep every client below <strong className="text-emerald-400">40%</strong> to earn a Senior Manager promotion; letting any client cross <strong className="text-rose-400">80%</strong> triggers an Audit Failure lawsuit.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono shrink-0 tabular-nums">
            <div className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2">
              <p className="text-[10px] text-slate-400">PEAK RISK</p>
              <p
                className={`text-sm font-bold ${
                  maxRiskEntry.risk > 70
                    ? 'text-rose-400'
                    : maxRiskEntry.risk >= 40
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                }`}
              >
                {maxRiskEntry.risk}% ({maxRiskEntry.name.split(' ')[0]})
              </p>
            </div>
            <div className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2">
              <p className="text-[10px] text-slate-400">ACTIONS</p>
              <p className="text-sm font-bold text-white">{actionCount} Logged</p>
            </div>
          </div>
        </section>

        {/* Mobile Quick Filter Tabs (visible on smaller screens) */}
        <nav
          aria-label="Filter client columns"
          className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          <button
            type="button"
            onClick={() => setMobileSelectedClient('all')}
            className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border ${
              mobileSelectedClient === 'all'
                ? 'bg-amber-400 text-slate-950 border-amber-400'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            All 4 Clients
          </button>
          {CLIENT_TRACKS.map((client) => {
            const r = risks[client.id];
            return (
              <button
                key={client.id}
                type="button"
                onClick={() => setMobileSelectedClient(client.id)}
                className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border tabular-nums ${
                  mobileSelectedClient === client.id
                    ? 'bg-amber-400 text-slate-950 border-amber-400'
                    : r > 70
                      ? 'bg-rose-950/60 text-rose-300 border-rose-500/70'
                      : 'bg-slate-900 text-slate-300 border-slate-700'
                }`}
              >
                {client.name.split(' ')[0]} ({r}%)
              </button>
            );
          })}
        </nav>

        {/* 4-COLUMN KANBAN COMMAND BOARD */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          {visibleClients.map((client) => {
            const ClientIcon = client.Icon;
            const risk = risks[client.id];
            const styles = getRiskColorClasses(risk);
            const isCriticalPulse = risk > 70;
            const completedForClient = client.tasks.filter((t) =>
              completedTaskIds.includes(t.id)
            ).length;

            return (
              <article
                key={client.id}
                className={`rounded-2xl bg-[#0F172A] border-2 ${styles.cardBorder} p-4 flex flex-col justify-between gap-4 transition-all ${
                  isCriticalPulse ? 'ring-1 ring-rose-500/60' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                        <ClientIcon className="w-4 h-4 text-amber-300" aria-hidden={true} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono text-slate-400 uppercase">
                          {client.code} · {client.auditType}
                        </p>
                        <h2 className="font-editorial text-lg font-semibold text-white leading-tight truncate">
                          {client.name}
                        </h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">{client.deadline}</p>
                      </div>
                    </div>
                  </div>

                  {/* Risk Meter (Pulses Red when > 70%) */}
                  <div
                    className={`rounded-xl bg-slate-950/90 border p-3 space-y-2 ${
                      isCriticalPulse
                        ? 'border-rose-500/80 animate-pulse'
                        : 'border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        {isCriticalPulse && (
                          <Flame className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                        )}
                        <span>RISK METER</span>
                      </span>
                      <span className={`font-bold tabular-nums ${styles.text}`}>
                        {risk}% · {styles.statusLabel}
                      </span>
                    </div>

                    <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                      <svg
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        className="w-full h-full block"
                        aria-label={`${client.name} risk ${risk} percent`}
                      >
                        <rect
                          x="0"
                          y="0"
                          width={Math.min(100, risk)}
                          height="10"
                          className={styles.barFill}
                        />
                      </svg>
                    </div>

                    <p className="text-[11px] leading-snug text-slate-400">
                      {risk > 70 ? (
                        <span className="text-rose-300 font-medium">{client.riskEvent}</span>
                      ) : (
                        <span>
                          Tasks cleared: {completedForClient}/{client.tasks.length} · Ignored streak:{' '}
                          <span className="font-mono text-slate-300 tabular-nums">
                            {ignoredTurns[client.id]}
                          </span>
                        </span>
                      )}
                    </p>
                  </div>

                  {/* Task Action Queue */}
                  <div className="space-y-2.5">
                    {client.tasks.map((task) => {
                      const isDone = completedTaskIds.includes(task.id);
                      const canAfford = tokens >= task.cost && !finalOutcome && !activePartnerPopup;

                      return (
                        <button
                          key={task.id}
                          type="button"
                          disabled={isDone || !canAfford}
                          onClick={() => handleRunTask(client, task)}
                          className={`w-full text-left rounded-xl border p-3.5 transition-all min-h-[88px] flex flex-col justify-between gap-2 ${
                            isDone
                              ? 'bg-emerald-950/30 border-emerald-700/50 text-slate-400 cursor-default'
                              : canAfford
                                ? 'bg-slate-900/90 border-slate-700 hover:border-amber-400/70 hover:bg-slate-800/90 cursor-pointer'
                                : 'bg-slate-900/40 border-slate-800 opacity-45 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={`text-xs font-semibold leading-snug ${
                                isDone ? 'text-emerald-300 line-through' : 'text-white'
                              }`}
                            >
                              {task.title}
                            </p>
                            <span
                              className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 tabular-nums ${
                                isDone
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-amber-400/15 text-amber-300 border border-amber-400/40'
                              }`}
                            >
                              {isDone ? 'DONE' : `${task.cost}T`}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            {task.detail}
                          </p>

                          <div className="flex items-center justify-between text-[10px] font-mono pt-1 border-t border-slate-800/80">
                            <span className="text-teal-300">{task.saCode}</span>
                            <span className="inline-flex items-center gap-1 text-emerald-400 tabular-nums">
                              <TrendingDown className="w-3 h-3" aria-hidden="true" />
                              <span>-{task.riskReduction}% Risk</span>
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Finish Prompt if Tokens Remain but No Tasks Left */}
        {!finalOutcome && tokens > 0 && !anyRemainingAffordableTask && (
          <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-emerald-200 font-medium">
              All affordable tasks completed with {tokens} token(s) to spare! Ready for final sign-off.
            </p>
            <button
              type="button"
              onClick={() =>
                finalizeBusySeason(
                  risks,
                  partnerPushbacks,
                  partnerCaves,
                  completedTaskIds.length
                )
              }
              className="px-5 py-2.5 min-h-[44px] text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg cursor-pointer shrink-0"
            >
              Sign Off All 4 Audit Files
            </button>
          </div>
        )}

        {/* Live War Room Activity Ticker */}
        <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>War Room Audit Dispatch Log</span>
            </p>
            <span className="text-[11px] font-mono text-slate-500">
              Partner Pop-up triggers every 3 actions
            </span>
          </div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {activityLog.map((entry) => (
              <div
                key={entry.id}
                className={`text-xs rounded-lg px-3 py-2 border flex items-start gap-2 ${
                  entry.tone === 'alert'
                    ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    : entry.tone === 'partner'
                      ? 'bg-teal-950/40 border-teal-500/40 text-teal-200'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70 shrink-0 mt-0.5 tabular-nums">
                  #{entry.turn}
                </span>
                <span>{entry.headline}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PHASE 1 CONTINUATION: Briefing Snapshot (3m), Client Evidence Packs EX-01..EX-07 (12m) & Risk Assessment (6m) */}
        <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
          <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-mono text-amber-300">
                CLIENT EVIDENCE PACKS (12 MIN) &amp; CROSS-FILE RISK ASSESSMENT (6 MIN)
              </p>
              <h2 className="text-lg font-semibold text-white">
                4 Client Working-Paper Packs (EX-01..EX-04), External Confirmations (EX-05) &amp; Risk Assessment
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Flag EX-01 through EX-05 across all four clients and independent confirmations while leaving routine firm pantry/cab vouchers (EX-06) and fire/ISO certificates (EX-07) unflagged. Then compute Kaveri Spinning’s planning materiality and assess overall file risk.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDeskPhase(2)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer shrink-0"
            >
              <span>Proceed to Testing &amp; Adjustments (Phase 2)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SPECIALIZED_BUSY_SEASON_EXTENSION.briefing.financialSnapshot.map(
              (metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5 space-y-1"
                >
                  <p className="text-[11px] font-mono text-slate-400">
                    {metric.label}
                  </p>
                  <p className="text-sm font-semibold text-white font-mono">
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

          <ExhibitViewer
            exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
            flaggedExhibitIds={extAttempt.flaggedExhibitIds}
            exhibitNotes={extAttempt.exhibitNotes}
            onToggleFlag={handleToggleExtFlag}
            onUpdateNote={handleUpdateExtNote}
            mode="inter"
            readOnly={isExtReadOnly}
          />

          <CalculationPanel
            questions={riskCalculations}
            values={extAttempt.calculationInputs}
            onChangeValue={handleChangeExtCalc}
            mode="inter"
            readOnly={isExtReadOnly}
            unlockedHintLevels={extAttempt.unlockedHintLevels}
            onUnlockHint={handleUnlockExtHint}
            hintPenalties={
              SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
            }
          />

          <DecisionPanel
            questions={riskDecisions}
            exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
            flaggedExhibitIds={extAttempt.flaggedExhibitIds}
            responses={extAttempt.decisionResponses}
            optionOrderMap={extAttempt.optionOrderMap}
            onSelectOption={handleSelectExtDecisionOption}
            onToggleCitedExhibit={handleToggleExtDecisionExhibit}
            mode="inter"
            readOnly={isExtReadOnly}
            unlockedHintLevels={extAttempt.unlockedHintLevels}
            onUnlockHint={handleUnlockExtHint}
            hintPenalties={
              SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
            }
          />

          <div className="flex justify-end pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setDeskPhase(2)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
            >
              <span>Proceed to Testing Workbook &amp; Adjustments (Phase 2)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
          </div>
        )}

        {/* PHASE 2: Client File Vouching Workbook & Computations (18m) */}
        {deskPhase === 2 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  FILE TESTING WORKBOOK &amp; ADJUSTMENT QUANTIFICATIONS (18 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Client-by-Client Vouching Workbook, Misstatement Quantification &amp; Reporting Decisions
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch the 5 engagement samples across EX-01..EX-07, quantify P&amp;L/Cash/Equity hits for Kaveri Spinning, Grand Palace Hotel, and Vindhya Tech, evaluate Aasha Foundation’s CSR vs. FCRA split and Vindhya Tech’s SA 510/SA 570 reporting, and document Condition/Criteria/Effect Manager Findings.
                </p>
              </div>

              {SPECIALIZED_BUSY_SEASON_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_BUSY_SEASON_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
                  selectedSampleIds={extAttempt.selectedSampleIds}
                  findings={extAttempt.testingFindings}
                  onToggleSample={handleToggleExtSample}
                  onUpdateFinding={handleUpdateExtFinding}
                  mode="inter"
                  readOnly={isExtReadOnly}
                />
              )}

              <CalculationPanel
                questions={testingCalculations}
                values={extAttempt.calculationInputs}
                onChangeValue={handleChangeExtCalc}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(1)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to War Room &amp; Evidence Packs</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeskPhase(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
                >
                  <span>Proceed to Partner Conference &amp; Review Notes (Phase 3)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 3: Partner Conference (4m) & 4-Client Manager Review Notes (11m) */}
        {deskPhase === 3 && (
          <div className="space-y-6">
            <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  PARTNER DISCUSSION (4 MIN) &amp; MANAGER REVIEW NOTES MEMORANDUM (11 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Engagement Partner Ravi Sharma Sign-Off Conference &amp; Four-Client Manager Review Notes
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Handle Partner Engagement Partner Ravi Sharma’s April 15 fee-pressure conference under SA 220, then draft formal Manager Review Notes across Clients A–D with exact figures, SA/statutory references, and sign-off instructions.
                </p>
              </div>

              <DecisionPanel
                questions={discussionDecisions}
                exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                responses={extAttempt.decisionResponses}
                optionOrderMap={extAttempt.optionOrderMap}
                onSelectOption={handleSelectExtDecisionOption}
                onToggleCitedExhibit={handleToggleExtDecisionExhibit}
                mode="inter"
                readOnly={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <WrittenReportPanel
                questions={SPECIALIZED_BUSY_SEASON_EXTENSION.writtenQuestions}
                responses={extAttempt.writtenResponses}
                onUpdateAnswer={handleUpdateExtWritten}
                onSubmitAnswer={handleSubmitExtWritten}
                onToggleRubricPoint={handleToggleExtRubric}
                onConfirmSelfAssessment={handleConfirmExtSelfAssessment}
                mode="inter"
                lockedForDebrief={isExtReadOnly}
                unlockedHintLevels={extAttempt.unlockedHintLevels}
                onUnlockHint={handleUnlockExtHint}
                hintPenalties={
                  SPECIALIZED_BUSY_SEASON_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskPhase(2)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Testing &amp; Adjustments</span>
                </button>
                <button
                  type="button"
                  onClick={handleCompleteExtendedDebrief}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md cursor-pointer"
                >
                  <span>Finalize &amp; Unlock Master Debrief (Phase 4)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PHASE 4: Preserved War Room Sign-Off Outcome + Shared Engine DebriefPanel (5m) */}
        {deskPhase === 4 && (
          <div className="space-y-6">
            {finalOutcome ? (
              <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-mono text-amber-300">
                      WAR ROOM SCORE RECORDED · {finalOutcome.result.score}/100
                    </p>
                    <h2 className="font-editorial text-xl font-semibold text-white">
                      {finalOutcome.result.rippleHeadline}
                    </h2>
                    <p className="text-xs text-slate-300 mt-1">
                      {finalOutcome.result.rippleDetail}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOutcomeModalOpen(true)}
                    className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer shrink-0"
                  >
                    View War Room Scorecard Modal
                  </button>
                </div>
              </section>
            ) : (
              <section className="rounded-2xl bg-amber-950/30 border border-amber-500/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-amber-200 leading-relaxed">
                  You have not yet signed off the 15-Token War Room board in Phase 1. You can jump back to finish spending Attention Tokens anytime before leaving.
                </p>
                <button
                  type="button"
                  onClick={() => setDeskPhase(1)}
                  className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer shrink-0"
                >
                  Resume Phase 1 War Room
                </button>
              </section>
            )}

            <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
              <DebriefPanel
                caseData={SPECIALIZED_BUSY_SEASON_EXTENSION}
                report={extScoreReport}
                elapsedSeconds={extAttempt.elapsedSeconds}
                flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                selectedSampleIds={extAttempt.selectedSampleIds}
                testingFindings={extAttempt.testingFindings}
                onReplay={handleRestart}
                onReturnHome={onReturnHome}
                returnLabel={returnLabel ?? 'Return to Audit Hub'}
                mode="inter"
              />
            </section>
          </div>
        )}
      </main>

      {/* Quick Client Packs Drawer (EX-01..EX-07) */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Deshmukh & Associates Client Evidence Packs"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Busy Season Client Evidence Packs &amp; Confirmations (EX-01..EX-07)
                </h2>
                <p className="text-xs text-slate-400">
                  Kaveri Spinning (EX-01), Aasha Foundation (EX-02), Grand Palace Hotel (EX-03), Vindhya Tech (EX-04), External Confirmations &amp; MCA Pack (EX-05)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Client Packs Drawer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={SPECIALIZED_BUSY_SEASON_EXTENSION.exhibits}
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

      {/* PARTNER POP-UP INTERCOM MODAL (Every 3 Actions) */}
      {activePartnerPopup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full rounded-2xl bg-[#0F172A] border-2 border-amber-400 shadow-2xl overflow-hidden">
            <div className="bg-amber-400 text-slate-950 px-5 py-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 animate-bounce shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-lg font-bold">
                  Incoming Partner Call — Engagement Partner Ravi Sharma
                </h3>
              </div>
              <span className="text-[11px] font-mono font-bold uppercase">URGENT</span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <p className="text-xs font-mono text-amber-300">{activePartnerPopup.context}</p>
              <blockquote className="rounded-xl bg-slate-950 border-l-4 border-amber-400 p-4 font-editorial text-lg text-white leading-relaxed">
                &ldquo;{activePartnerPopup.quote}&rdquo;
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handlePartnerDecision('follow')}
                  className="text-left rounded-xl border border-rose-500/50 bg-rose-950/30 hover:bg-rose-950/60 p-4 space-y-1 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-mono font-bold text-rose-300">
                    FOLLOW PARTNER · 0 TOKENS
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Obey fee pressure. Saves a token, but spikes{' '}
                    <strong>{activePartnerPopup.targetClientName}</strong> Risk by{' '}
                    <strong className="text-rose-300">+32%</strong>.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handlePartnerDecision('pushback')}
                  className="text-left rounded-xl border border-emerald-500/60 bg-emerald-950/30 hover:bg-emerald-950/60 p-4 space-y-1 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-mono font-bold text-emerald-300">
                    PUSH BACK · COSTS 1 TOKEN
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Defend SA 220 audit quality. Protects{' '}
                    <strong>{activePartnerPopup.targetClientName}</strong> (Risk{' '}
                    <strong className="text-emerald-300">-12%</strong>).
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FINAL DEBRIEF / CONSEQUENCE MODAL */}
      {finalOutcome && outcomeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            className={`max-w-2xl w-full rounded-2xl bg-[#0F172A] border-2 shadow-2xl overflow-hidden my-4 ${
              finalOutcome.tier === 'failure'
                ? 'border-[#BE123C]'
                : finalOutcome.tier === 'success'
                  ? 'border-emerald-400'
                  : 'border-amber-400'
            }`}
          >
            <div
              className={`px-6 py-4 flex items-center justify-between gap-3 ${
                finalOutcome.tier === 'failure'
                  ? 'bg-[#BE123C] text-white'
                  : finalOutcome.tier === 'success'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-amber-400 text-slate-950'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {finalOutcome.tier === 'failure' ? (
                  <AlertOctagon className="w-6 h-6 shrink-0" aria-hidden="true" />
                ) : finalOutcome.tier === 'success' ? (
                  <Award className="w-6 h-6 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}
                <h2 className="font-editorial text-xl font-bold">
                  {finalOutcome.tier === 'failure'
                    ? 'RED PEN — BUSY SEASON AUDIT FAILURE'
                    : finalOutcome.tier === 'success'
                      ? 'MASTERFUL MANAGEMENT — PROMOTED TO SENIOR MANAGER'
                      : 'BUSY SEASON COMPLETE — REVIEW NOTES ISSUED'}
                </h2>
              </div>
              <span className="font-mono text-sm font-bold tabular-nums shrink-0">
                {finalOutcome.result.score}/100
              </span>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm sm:text-base text-white leading-relaxed font-medium">
                {finalOutcome.tier === 'failure'
                  ? `AUDIT FAILURE. You failed to manage your time. The ${finalOutcome.failedClientName} audit was signed off with severe scope limitations, and the firm is facing a negligence lawsuit.`
                  : finalOutcome.tier === 'success'
                    ? 'Masterful Management. You balanced high-risk statutory audits with tight deadlines. The Partner is promoting you to Senior Manager.'
                    : 'You avoided a catastrophic audit collapse, but one or more client files remained above the 40% target risk threshold. Rebalance your 15 Attention Tokens to bring all 4 clients under 40%.'}
              </p>

              {/* 4-Client Final Risk Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CLIENT_TRACKS.map((client) => {
                  const r = risks[client.id];
                  const cls = getRiskColorClasses(r);
                  return (
                    <div
                      key={client.id}
                      className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1"
                    >
                      <p className="text-[10px] font-mono text-slate-400 truncate">
                        {client.name}
                      </p>
                      <p className={`text-xl font-mono font-bold tabular-nums ${cls.text}`}>
                        {r}%
                      </p>
                      <p className="text-[10px] font-mono text-slate-500">{cls.statusLabel}</p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                {finalOutcome.tier === 'success' ? (
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p>
                  <strong>Busy Season Takeaway:</strong> Effective audit managers rotate attention across statutory, NGO, hospitality, and first-year engagements (SA 550, SA 505, SA 520, SA 510, SA 500) and push back against fee-driven Partner shortcuts under SA 220.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOutcomeModalOpen(false);
                    setDeskPhase(extAttempt.submittedToDebrief ? 4 : 2);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Proceed to Client Packs, Review Notes &amp; Debrief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{returnLabel ?? 'Return to Audit Hub'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Replay Busy Season</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusySeasonCommandCenter;
