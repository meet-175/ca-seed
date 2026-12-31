/**
 * SA 330 — "The Control Room" | Full 6-Screen Strategy Simulator
 *
 * README / WIRING GUIDE:
 * - Default export: `RiskControlWorkbench`
 * - Props:
 *   - `onComplete: (result: RiskControlResult) => void` — fired once when Screen 6 (Memo Review)
 *     evaluates the engagement. Payload includes `{ score, maxScore, percentage, passed, redPens,
 *     failed, tokensSpent, idealTotalTokens, efficiencyBonus, riskBreakdown, completedAt }`.
 *   - `onReturnHome?: () => void` — optional navigation callback back to HomeHub.
 * - Persistence: saves mid-session progress to `localStorage` under `"auditlab.sa330.v1"`
 *   (with `schemaVersion: 1` guard) and clears it automatically upon completion.
 * - Lazy-load example:
 *   `const RiskControlWorkbench = lazy(() => import('./components/workbenches/RiskControlWorkbench'));`
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  FolderOpen,
  GripVertical,
  HelpCircle,
  Inbox,
  PenLine,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  ControlDesignVerdict,
  ENGAGEMENT_BRIEF,
  getRiskById,
  RedPenItem,
  RESPONSE_PATH_LABELS,
  ResponsePath,
  RiskBreakdownItem,
  RiskControlResult,
  RiskControlRisk,
  RiskRating,
  SAMPLE_SIZE_OPTIONS,
  SampleSize,
  selectEngagementRisks,
  SubstantiveProcedureCard,
  TEST_TYPE_OPTIONS,
  TestTiming,
  TestType,
} from '../../data/workbenches/riskControlData';
import { SPECIALIZED_SA330_EXTENSION } from '../../data/inter/specialized-sa330';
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

export type { RiskControlResult };

const STORAGE_KEY = 'auditlab.sa330.v1';
const EXT_STORAGE_KEY = 'auditlab.sa330.ext.v1';
const EXT_VIEW_STORAGE_KEY = 'auditlab.sa330.deskview.v1';
const STORAGE_SCHEMA_VERSION = 1;
const MAX_BASE_SCORE = 340;
const PASS_PERCENTAGE = 70;
const MAX_MEERA_HINTS = 2;
const MEERA_HINT_COST = 5;

type ScreenStep = 1 | 2 | 3 | 4 | 5 | 6;
type MobilePane = 'inbox' | 'workbench' | 'file';
type DeskView = 'control-room' | 'docs-risk' | 'execution-testing' | 'written-debrief';

interface TriageEntry {
  rating: RiskRating | null;
  path: ResponsePath | null;
  locked: boolean;
}

interface ControlAssessmentEntry {
  designVerdict: ControlDesignVerdict | null;
  worthTesting: boolean | null;
}

interface TestAllocationEntry {
  testType: TestType;
  sampleSize: SampleSize;
  timing: TestTiming;
}

interface PersistedSa330Session {
  schemaVersion: number;
  riskIds: string[];
  screen: Exclude<ScreenStep, 6>;
  readMemoIds: string[];
  focusedRiskId: string;
  triage: Record<string, TriageEntry>;
  controls: Record<string, ControlAssessmentEntry>;
  escalatedRiskIds: string[];
  tests: Record<string, TestAllocationEntry>;
  substantiveLinks: Record<string, string[]>;
  meeraHintRiskIds: string[];
}

interface EvaluationReport {
  result: RiskControlResult;
  redPenItems: RedPenItem[];
  scoreParts: {
    ratingPts: number;
    pathPts: number;
    controlPts: number;
    testTypePts: number;
    samplePts: number;
    substantivePts: number;
    efficiencyBonus: number;
    hintPenalty: number;
    redPenPenalty: number;
  };
  overTestedRisks: { title: string; delta: number }[];
  underTestedRisks: { title: string; delta: number }[];
}

interface RiskControlWorkbenchProps {
  onComplete: (result: RiskControlResult) => void;
  onReturnHome?: () => void;
  returnLabel?: string;
}

const STEP_TITLES: { id: ScreenStep; short: string; full: string }[] = [
  { id: 1, short: 'Brief', full: '1. Brief' },
  { id: 2, short: 'Triage', full: '2. Risk Triage' },
  { id: 3, short: 'Controls', full: '3. Controls' },
  { id: 4, short: 'Test Design', full: '4. Test Design' },
  { id: 5, short: 'Substantive', full: '5. Substantive Link' },
  { id: 6, short: 'Review', full: '6. Memo Review' },
];

function getTestTypeCost(type: TestType): number {
  return TEST_TYPE_OPTIONS.find((o) => o.id === type)?.cost ?? 0;
}

function getTestTypeRank(type: TestType): number {
  return TEST_TYPE_OPTIONS.find((o) => o.id === type)?.rank ?? 0;
}

function getSampleCost(size: SampleSize): number {
  if (size === 'None') return 0;
  return SAMPLE_SIZE_OPTIONS.find((o) => o.id === size)?.cost ?? 0;
}

function getSampleRank(size: SampleSize): number {
  if (size === 'None') return 0;
  return SAMPLE_SIZE_OPTIONS.find((o) => o.id === size)?.rank ?? 0;
}

function getAllocationTokens(entry: TestAllocationEntry | undefined): number {
  if (!entry || entry.testType === 'None') return 0;
  return getTestTypeCost(entry.testType) + getSampleCost(entry.sampleSize);
}

function buildFreshSessionState(risks: RiskControlRisk[]): Omit<PersistedSa330Session, 'schemaVersion'> {
  const triage: Record<string, TriageEntry> = {};
  const controls: Record<string, ControlAssessmentEntry> = {};
  const tests: Record<string, TestAllocationEntry> = {};
  const substantiveLinks: Record<string, string[]> = {};

  for (const risk of risks) {
    triage[risk.id] = { rating: null, path: null, locked: false };
    tests[risk.id] = { testType: 'None', sampleSize: 'None', timing: 'Year-end' };
    substantiveLinks[risk.id] = [];
    for (const ctrl of risk.controls) {
      controls[ctrl.id] = { designVerdict: null, worthTesting: null };
    }
  }

  return {
    riskIds: risks.map((r) => r.id),
    screen: 1,
    readMemoIds: risks[0] ? [risks[0].id] : [],
    focusedRiskId: risks[0]?.id ?? '',
    triage,
    controls,
    escalatedRiskIds: [],
    tests,
    substantiveLinks,
    meeraHintRiskIds: [],
  };
}

function loadSavedSession(): PersistedSa330Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedSa330Session>;
    if (
      !parsed ||
      parsed.schemaVersion !== STORAGE_SCHEMA_VERSION ||
      !Array.isArray(parsed.riskIds) ||
      parsed.riskIds.length !== 4 ||
      typeof parsed.screen !== 'number' ||
      parsed.screen < 1 ||
      parsed.screen > 5
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    const resolved = parsed.riskIds.map((id) => getRiskById(id));
    if (resolved.some((r) => !r)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed as PersistedSa330Session;
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    return null;
  }
}

function clearSavedSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function buildProcedureTray(risks: RiskControlRisk[]): SubstantiveProcedureCard[] {
  const activeIds = new Set(risks.map((r) => r.id));
  const cards: SubstantiveProcedureCard[] = [];

  for (const risk of risks) {
    // Include all correct procedures for the active 4 risks
    for (const proc of risk.substantiveProcedures) {
      if (proc.isCorrect) {
        cards.push(proc);
      }
    }
    // Include 1 decoy from this risk whose target is not redundant
    const decoy = risk.substantiveProcedures.find((p) => !p.isCorrect);
    if (decoy) {
      cards.push(decoy);
    }
  }

  // Deterministic interleaved shuffle based on risk IDs so reloading mid-session keeps consistent order
  const seed = [...activeIds].join('').length;
  return cards
    .map((card, idx) => ({
      card,
      sortKey: ((idx * 37 + card.id.length * 13 + seed) % 97),
    }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((entry) => entry.card);
}

function evaluateStrategyMemo(params: {
  risks: RiskControlRisk[];
  triage: Record<string, TriageEntry>;
  controls: Record<string, ControlAssessmentEntry>;
  escalatedRiskIds: string[];
  tests: Record<string, TestAllocationEntry>;
  substantiveLinks: Record<string, string[]>;
  meeraHintRiskIds: string[];
}): EvaluationReport {
  const {
    risks,
    triage,
    controls,
    escalatedRiskIds,
    tests,
    substantiveLinks,
    meeraHintRiskIds,
  } = params;

  let ratingPts = 0;
  let pathPts = 0;
  let controlPts = 0;
  let testTypePts = 0;
  let samplePts = 0;
  let substantivePts = 0;

  const redPenItems: RedPenItem[] = [];
  const riskBreakdown: RiskBreakdownItem[] = [];
  const overTestedRisks: { title: string; delta: number }[] = [];
  const underTestedRisks: { title: string; delta: number }[] = [];

  let totalTokensSpent = 0;
  let idealTotalTokens = 0;

  for (const risk of risks) {
    const t = triage[risk.id];
    const alloc = tests[risk.id] ?? {
      testType: 'None' as TestType,
      sampleSize: 'None' as SampleSize,
      timing: 'Year-end' as TestTiming,
    };
    const linkedIds = substantiveLinks[risk.id] ?? [];
    const tokensSpent = getAllocationTokens(alloc);

    totalTokensSpent += tokensSpent;
    idealTotalTokens += risk.idealTokens;

    const delta = tokensSpent - risk.idealTokens;
    if (delta >= 2) {
      overTestedRisks.push({ title: risk.title, delta });
    } else if (delta <= -2) {
      underTestedRisks.push({ title: risk.title, delta });
    }

    const isTrulySignificant = risk.correctRating === 'Significant';
    const effectiveSignificant =
      t?.rating === 'Significant' || escalatedRiskIds.includes(risk.id);

    let riskPts = 0;

    // 1. Risk rating (10 pts)
    if (t?.rating === risk.correctRating) {
      ratingPts += 10;
      riskPts += 10;
    } else if (isTrulySignificant && t?.rating === 'Normal') {
      redPenItems.push({
        id: `rp-rating-${risk.id}`,
        riskId: risk.id,
        riskTitle: risk.title,
        reason: `Rated a Significant Risk (${risk.code}) as Normal — under-assessed inherent risk indicators.`,
        saRef: 'SA 315 ¶27 · SA 330 ¶15',
        penalty: 25,
      });
    }

    // 2. Response path (15 pts)
    if (t?.path === risk.correctPath) {
      pathPts += 15;
      riskPts += 15;
    }
    if (t?.path === 'C') {
      redPenItems.push({
        id: `rp-fullrel-${risk.id}`,
        riskId: risk.id,
        riskTitle: risk.title,
        reason: `Chose "(C) Full reliance on controls" on ${risk.code} — substantive procedures are mandatory for material balances.`,
        saRef: 'SA 330 ¶18',
        penalty: 25,
      });
    }

    // 3. Control assessment (2 × 10 = 20 pts per risk)
    for (const ctrl of risk.controls) {
      const ca = controls[ctrl.id];
      if (ctrl.designVerdict === 'Deficient') {
        if (ca?.designVerdict === 'Deficient') {
          controlPts += 10;
          riskPts += 10;
        } else {
          redPenItems.push({
            id: `rp-ctrl-${ctrl.id}`,
            riskId: risk.id,
            riskTitle: risk.title,
            reason: `Accepted deficient control ${ctrl.code} (${ctrl.title}) as Design Adequate${ctrl.isRedHerring ? ' — missed segregation/informality red herring' : ''}.`,
            saRef: 'SA 315 ¶29 · SA 330 ¶8',
            penalty: 25,
          });
        }
      } else {
        if (ca?.designVerdict === 'Adequate') {
          const pts = ca.worthTesting === ctrl.worthTesting ? 10 : 7;
          controlPts += pts;
          riskPts += pts;
        }
      }
    }

    // 4. Test appropriateness (15 pts)
    const minRank = getTestTypeRank(risk.minTestType);
    const chosenRank = getTestTypeRank(alloc.testType);
    if (alloc.testType !== 'None') {
      if (isTrulySignificant) {
        if (chosenRank >= minRank) {
          testTypePts += 15;
          riskPts += 15;
        } else if (chosenRank === minRank - 1 && alloc.testType !== 'Inquiry') {
          testTypePts += 7;
          riskPts += 7;
        }
      } else {
        // Normal risk: Observation/Inquiry/Inspection appropriate; full credit for Observation or Inquiry, slight deduction if over-engineering Reperformance
        if (alloc.testType === 'Observation' || alloc.testType === 'Inspection') {
          testTypePts += 15;
          riskPts += 15;
        } else if (alloc.testType === 'Inquiry' || alloc.testType === 'Reperformance') {
          testTypePts += 10;
          riskPts += 10;
        }
      }
    }

    // Red pen trigger 3: Inquiry alone on a significant risk
    if (isTrulySignificant && alloc.testType === 'Inquiry') {
      redPenItems.push({
        id: `rp-inquiry-${risk.id}`,
        riskId: risk.id,
        riskTitle: risk.title,
        reason: `Relied on Inquiry alone for Significant Risk ${risk.code} — inquiry is never sufficient appropriate evidence on its own.`,
        saRef: 'SA 330 ¶15 · SA 500 ¶A2',
        penalty: 25,
      });
    }

    // Red pen trigger 6: Under-tested significant risk (including untested None)
    if (
      isTrulySignificant &&
      (alloc.testType === 'None' || tokensSpent < risk.minTokensForSignificant)
    ) {
      // Avoid double-firing if already penalized solely for Inquiry? Actually spec lists both triggers explicitly;
      // fire under-tested when tokensSpent < minTokensForSignificant AND not already flagged as Inquiry-only with >= minTokens,
      // or fire clearly if untested/under-allocated.
      if (alloc.testType !== 'Inquiry') {
        redPenItems.push({
          id: `rp-undertest-${risk.id}`,
          riskId: risk.id,
          riskTitle: risk.title,
          reason:
            alloc.testType === 'None'
              ? `Left Significant Risk ${risk.code} completely untested (0 tokens allocated).`
              : `Under-tested Significant Risk ${risk.code} (${tokensSpent} tokens spent vs. minimum ${risk.minTokensForSignificant} required).`,
          saRef: 'SA 330 ¶6 & ¶21',
          penalty: 25,
        });
      }
    }

    // Red pen trigger 7: Wrong timing on year-end-mandatory risk
    if (
      risk.timingRule === 'year-end-required' &&
      alloc.testType !== 'None' &&
      alloc.timing !== 'Year-end'
    ) {
      redPenItems.push({
        id: `rp-timing-${risk.id}`,
        riskId: risk.id,
        riskTitle: risk.title,
        reason: `Scheduled Interim testing for ${risk.code} where Year-End procedures are mandatory.`,
        saRef: 'SA 330 ¶22 · SA 501 ¶4',
        penalty: 25,
      });
    }

    // 5. Sample adequacy (5 pts)
    const idealSampleRank = getSampleRank(risk.idealSampleSize);
    const chosenSampleRank = getSampleRank(alloc.sampleSize);
    if (alloc.testType !== 'None' && alloc.sampleSize !== 'None') {
      if (isTrulySignificant) {
        if (chosenSampleRank >= idealSampleRank) {
          samplePts += 5;
          riskPts += 5;
        } else if (chosenSampleRank === idealSampleRank - 1) {
          samplePts += 2;
          riskPts += 2;
        }
      } else {
        if (alloc.sampleSize === 'Small') {
          samplePts += 5;
          riskPts += 5;
        } else if (alloc.sampleSize === 'Medium') {
          samplePts += 3;
          riskPts += 3;
        }
      }
    }

    // 6. Substantive link (15 pts)
    const primaryCorrect = risk.substantiveProcedures.find(
      (p) => p.isCorrect && !p.isSecondaryCorrect
    );
    const secondaryCorrect = risk.substantiveProcedures.find(
      (p) => p.isCorrect && p.isSecondaryCorrect
    );
    const hasPrimary = primaryCorrect ? linkedIds.includes(primaryCorrect.id) : false;
    const hasSecondary = secondaryCorrect
      ? linkedIds.includes(secondaryCorrect.id)
      : false;
    const hasAnyWrong = linkedIds.some(
      (id) =>
        id !== primaryCorrect?.id &&
        id !== secondaryCorrect?.id
    );

    if (secondaryCorrect) {
      if (hasPrimary && hasSecondary && !hasAnyWrong) {
        substantivePts += 15;
        riskPts += 15;
      } else if ((hasPrimary || hasSecondary) && !hasAnyWrong) {
        substantivePts += hasPrimary ? 11 : 8;
        riskPts += hasPrimary ? 11 : 8;
      }
    } else if (hasPrimary && !hasAnyWrong) {
      substantivePts += 15;
      riskPts += 15;
    } else if (hasPrimary && hasAnyWrong) {
      substantivePts += 8;
      riskPts += 8;
    }

    // Red pen trigger 5: No valid substantive procedure linked on a significant risk
    if (isTrulySignificant && !hasPrimary && !hasSecondary) {
      redPenItems.push({
        id: `rp-sub-${risk.id}`,
        riskId: risk.id,
        riskTitle: risk.title,
        reason:
          linkedIds.length === 0
            ? `No substantive procedure linked to Significant Risk ${risk.code}.`
            : `Linked an unrelated decoy substantive procedure to Significant Risk ${risk.code}.`,
        saRef: 'SA 330 ¶18 & ¶21',
        penalty: 25,
      });
    }

    riskBreakdown.push({
      riskId: risk.id,
      riskTitle: risk.title,
      correctRating: risk.correctRating,
      playerRating: t?.rating ?? null,
      effectiveSignificant,
      tokensSpent,
      idealTokens: risk.idealTokens,
      pointsEarned: riskPts,
      maxPoints: 80,
    });
  }

  // Efficiency bonus (up to 20 pts, within ±2 of ideal)
  const diff = Math.abs(totalTokensSpent - idealTotalTokens);
  const efficiencyBonus =
    diff <= 2 ? 20 : diff <= 4 ? 12 : diff <= 6 ? 6 : 0;

  const hintPenalty = meeraHintRiskIds.length * MEERA_HINT_COST;
  const redPenPenalty = redPenItems.length * 25;

  const rawScore =
    ratingPts +
    pathPts +
    controlPts +
    testTypePts +
    samplePts +
    substantivePts +
    efficiencyBonus -
    hintPenalty -
    redPenPenalty;

  const finalScore = Math.max(0, Math.min(MAX_BASE_SCORE, rawScore));
  const percentage = Math.round((finalScore / MAX_BASE_SCORE) * 100);
  const failed = redPenItems.length >= ENGAGEMENT_BRIEF.redPenCap;
  const passed = !failed && percentage >= PASS_PERCENTAGE;

  return {
    result: {
      score: finalScore,
      maxScore: MAX_BASE_SCORE,
      percentage,
      passed,
      redPens: redPenItems.length,
      failed,
      tokensSpent: totalTokensSpent,
      idealTotalTokens,
      efficiencyBonus,
      riskBreakdown,
      completedAt: new Date().toISOString(),
    },
    redPenItems,
    scoreParts: {
      ratingPts,
      pathPts,
      controlPts,
      testTypePts,
      samplePts,
      substantivePts,
      efficiencyBonus,
      hintPenalty,
      redPenPenalty,
    },
    overTestedRisks,
    underTestedRisks,
  };
}

const RiskControlWorkbench: React.FC<RiskControlWorkbenchProps> = ({
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const initialSession = useMemo(() => {
    const saved = loadSavedSession();
    if (saved) {
      const risks = saved.riskIds
        .map((id) => getRiskById(id))
        .filter((r): r is RiskControlRisk => Boolean(r));
      if (risks.length === 4) {
        return { risks, session: saved };
      }
    }
    const freshRisks = selectEngagementRisks();
    return {
      risks: freshRisks,
      session: {
        schemaVersion: STORAGE_SCHEMA_VERSION,
        ...buildFreshSessionState(freshRisks),
      },
    };
  }, []);

  const [risks, setRisks] = useState<RiskControlRisk[]>(initialSession.risks);
  const [screen, setScreen] = useState<ScreenStep>(initialSession.session.screen);
  const [mobilePane, setMobilePane] = useState<MobilePane>('workbench');
  const [readMemoIds, setReadMemoIds] = useState<string[]>(
    initialSession.session.readMemoIds
  );
  const [focusedRiskId, setFocusedRiskId] = useState<string>(
    initialSession.session.focusedRiskId
  );
  const [triage, setTriage] = useState<Record<string, TriageEntry>>(
    initialSession.session.triage
  );
  const [controls, setControls] = useState<Record<string, ControlAssessmentEntry>>(
    initialSession.session.controls
  );
  const [escalatedRiskIds, setEscalatedRiskIds] = useState<string[]>(
    initialSession.session.escalatedRiskIds
  );
  const [tests, setTests] = useState<Record<string, TestAllocationEntry>>(
    initialSession.session.tests
  );
  const [substantiveLinks, setSubstantiveLinks] = useState<
    Record<string, string[]>
  >(initialSession.session.substantiveLinks);
  const [meeraHintRiskIds, setMeeraHintRiskIds] = useState<string[]>(
    initialSession.session.meeraHintRiskIds
  );

  // Ephemeral UI states
  const [escalationToast, setEscalationToast] = useState<string | null>(null);
  const [untestedWarningOpen, setUntestedWarningOpen] = useState(false);
  const [selectedTrayCardId, setSelectedTrayCardId] = useState<string | null>(
    null
  );
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);
  const [dragOverRiskId, setDragOverRiskId] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<EvaluationReport | null>(null);
  const [revealedRedPenCount, setRevealedRedPenCount] = useState<number>(0);

  // Extended SA 330 Execution Binder & Shared Engine State
  const [deskView, setDeskView] = useState<DeskView>(() => {
    const { value: saved } = readLocalStorageJson<DeskView>(
      EXT_VIEW_STORAGE_KEY,
      'control-room'
    );
    if (
      saved === 'control-room' ||
      saved === 'docs-risk' ||
      saved === 'execution-testing' ||
      saved === 'written-debrief'
    ) {
      return saved;
    }
    return 'control-room';
  });
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);
  const [extAttempt, setExtAttempt] = useState<PersistedFinalAttempt>(() => {
    const { value: saved } = readLocalStorageJson<PersistedFinalAttempt | null>(
      EXT_STORAGE_KEY,
      null
    );
    if (saved && saved.caseId === SPECIALIZED_SA330_EXTENSION.id) {
      return saved;
    }
    return createFreshAttempt(SPECIALIZED_SA330_EXTENSION);
  });

  const completedFiredRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const procedureTray = useMemo(() => buildProcedureTray(risks), [risks]);

  const focusedRisk =
    risks.find((r) => r.id === focusedRiskId) ?? risks[0];

  const totalTokensSpent = useMemo(
    () => risks.reduce((sum, r) => sum + getAllocationTokens(tests[r.id]), 0),
    [risks, tests]
  );
  const tokensRemaining = ENGAGEMENT_BRIEF.timeBudget - totalTokensSpent;

  // Persist mid-session progress automatically for screens 1..5
  useEffect(() => {
    if (screen === 6) return;
    const payload: PersistedSa330Session = {
      schemaVersion: STORAGE_SCHEMA_VERSION,
      riskIds: risks.map((r) => r.id),
      screen,
      readMemoIds,
      focusedRiskId,
      triage,
      controls,
      escalatedRiskIds,
      tests,
      substantiveLinks,
      meeraHintRiskIds,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    risks,
    screen,
    readMemoIds,
    focusedRiskId,
    triage,
    controls,
    escalatedRiskIds,
    tests,
    substantiveLinks,
    meeraHintRiskIds,
  ]);

  useEffect(() => {
    writeLocalStorageJson(EXT_STORAGE_KEY, extAttempt);
  }, [extAttempt]);

  useEffect(() => {
    writeLocalStorageJson(EXT_VIEW_STORAGE_KEY, deskView);
  }, [deskView]);

  useEffect(() => {
    if (extAttempt.submittedToDebrief) return;
    const timer = window.setInterval(() => {
      setExtAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [extAttempt.submittedToDebrief]);

  const extScoreReport = useMemo(
    () =>
      evaluateCaseAttempt(
        SPECIALIZED_SA330_EXTENSION,
        extAttempt,
        'inter'
      ),
    [extAttempt]
  );

  const riskCalculations = useMemo(
    () =>
      SPECIALIZED_SA330_EXTENSION.calculations.filter(
        (c) => c.stage === 'risk-materiality'
      ),
    []
  );
  const testingCalculations = useMemo(
    () =>
      SPECIALIZED_SA330_EXTENSION.calculations.filter(
        (c) => c.stage === 'testing'
      ),
    []
  );
  const riskDecisions = useMemo(
    () =>
      SPECIALIZED_SA330_EXTENSION.decisions.filter(
        (d) => d.stage === 'risk-materiality'
      ),
    []
  );
  const testingDecisions = useMemo(
    () =>
      SPECIALIZED_SA330_EXTENSION.decisions.filter(
        (d) => d.stage === 'testing'
      ),
    []
  );
  const discussionDecisions = useMemo(
    () =>
      SPECIALIZED_SA330_EXTENSION.decisions.filter(
        (d) => d.stage === 'confrontation'
      ),
    []
  );

  const isExtReadOnly = Boolean(extAttempt.submittedToDebrief);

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

  const handleUnlockExtDebrief = () => {
    setExtAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animate red pens landing sequentially on Screen 6
  useEffect(() => {
    if (screen !== 6 || !evaluation) return;
    const total = evaluation.redPenItems.length;
    if (total === 0) {
      setRevealedRedPenCount(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealedRedPenCount(total);
      return;
    }

    setRevealedRedPenCount(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setRevealedRedPenCount(current);
      if (current >= total) {
        window.clearInterval(timer);
      }
    }, 420);

    return () => window.clearInterval(timer);
  }, [screen, evaluation]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setEscalationToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setEscalationToast(null);
    }, 4500);
  };

  const handleSelectMemo = (riskId: string) => {
    setFocusedRiskId(riskId);
    if (!readMemoIds.includes(riskId)) {
      setReadMemoIds((prev) => [...prev, riskId]);
    }
  };

  // Screen 2 handlers
  const handleTriageChange = (
    riskId: string,
    patch: Partial<Pick<TriageEntry, 'rating' | 'path'>>
  ) => {
    setFocusedRiskId(riskId);
    setTriage((prev) => {
      const existing = prev[riskId];
      if (existing?.locked) return prev;
      return {
        ...prev,
        [riskId]: {
          rating: patch.rating !== undefined ? patch.rating : existing?.rating ?? null,
          path: patch.path !== undefined ? patch.path : existing?.path ?? null,
          locked: false,
        },
      };
    });
  };

  const handleLockTriage = (riskId: string) => {
    const entry = triage[riskId];
    if (!entry?.rating || !entry?.path) return;
    setTriage((prev) => ({
      ...prev,
      [riskId]: { ...prev[riskId], locked: true },
    }));
  };

  const allTriageLocked = risks.every((r) => triage[r.id]?.locked);

  // Screen 3 handlers
  const handleControlVerdict = (
    risk: RiskControlRisk,
    controlId: string,
    verdict: ControlDesignVerdict
  ) => {
    setFocusedRiskId(risk.id);
    setControls((prev) => ({
      ...prev,
      [controlId]: {
        designVerdict: verdict,
        worthTesting:
          verdict === 'Deficient'
            ? false
            : prev[controlId]?.worthTesting ?? null,
      },
    }));

    if (verdict === 'Deficient') {
      if (
        !escalatedRiskIds.includes(risk.id) &&
        triage[risk.id]?.rating !== 'Significant'
      ) {
        setEscalatedRiskIds((prev) => [...prev, risk.id]);
        showToast(
          `Design deficiency flagged — ${risk.code} (${risk.title}) escalated to Significant for testing effort.`
        );
      } else if (!escalatedRiskIds.includes(risk.id)) {
        setEscalatedRiskIds((prev) => [...prev, risk.id]);
      }
    } else {
      // Recompute escalation if neither control on this risk is marked Deficient
      const otherCtrl = risk.controls.find((c) => c.id !== controlId);
      const otherIsDeficient =
        otherCtrl && controls[otherCtrl.id]?.designVerdict === 'Deficient';
      if (!otherIsDeficient) {
        setEscalatedRiskIds((prev) => prev.filter((id) => id !== risk.id));
      }
    }
  };

  const handleControlWorthTesting = (controlId: string, worth: boolean) => {
    setControls((prev) => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        worthTesting: worth,
      },
    }));
  };

  const allControlsAssessed = risks.every((r) =>
    r.controls.every((c) => {
      const entry = controls[c.id];
      if (!entry?.designVerdict) return false;
      if (entry.designVerdict === 'Adequate') {
        return entry.worthTesting !== null;
      }
      return true;
    })
  );

  // Screen 4 handlers
  const wouldExceedBudget = (
    riskId: string,
    nextType: TestType,
    nextSample: SampleSize
  ): boolean => {
    const currentRiskTokens = getAllocationTokens(tests[riskId]);
    const proposedRiskTokens =
      nextType === 'None'
        ? 0
        : getTestTypeCost(nextType) + getSampleCost(nextSample);
    return (
      totalTokensSpent - currentRiskTokens + proposedRiskTokens >
      ENGAGEMENT_BRIEF.timeBudget
    );
  };

  const handleSelectTestType = (riskId: string, nextType: TestType) => {
    setFocusedRiskId(riskId);
    setUntestedWarningOpen(false);
    const existing = tests[riskId];
    const nextSample: SampleSize =
      nextType === 'None'
        ? 'None'
        : existing?.sampleSize && existing.sampleSize !== 'None'
          ? existing.sampleSize
          : 'Small';

    if (wouldExceedBudget(riskId, nextType, nextSample)) return;

    setTests((prev) => ({
      ...prev,
      [riskId]: {
        testType: nextType,
        sampleSize: nextSample,
        timing: prev[riskId]?.timing ?? 'Year-end',
      },
    }));
  };

  const handleSelectSampleSize = (
    riskId: string,
    nextSample: Exclude<SampleSize, 'None'>
  ) => {
    setFocusedRiskId(riskId);
    setUntestedWarningOpen(false);
    const existing = tests[riskId];
    if (!existing || existing.testType === 'None') return;
    if (wouldExceedBudget(riskId, existing.testType, nextSample)) return;

    setTests((prev) => ({
      ...prev,
      [riskId]: {
        ...prev[riskId],
        sampleSize: nextSample,
      },
    }));
  };

  const handleSelectTiming = (riskId: string, timing: TestTiming) => {
    setFocusedRiskId(riskId);
    setTests((prev) => ({
      ...prev,
      [riskId]: {
        ...prev[riskId],
        timing,
      },
    }));
  };

  const handleAskMeera = (riskId: string) => {
    if (meeraHintRiskIds.includes(riskId)) return;
    if (meeraHintRiskIds.length >= MAX_MEERA_HINTS) return;
    setMeeraHintRiskIds((prev) => [...prev, riskId]);
  };

  const untestedRisksCount = risks.filter(
    (r) => (tests[r.id]?.testType ?? 'None') === 'None'
  ).length;

  // Screen 5 handlers
  const placedCardIds = useMemo(() => {
    const set = new Set<string>();
    for (const ids of Object.values(substantiveLinks)) {
      for (const id of ids) set.add(id);
    }
    return set;
  }, [substantiveLinks]);

  const handlePlaceProcedure = (riskId: string, cardId: string) => {
    setFocusedRiskId(riskId);
    setSubstantiveLinks((prev) => {
      const cleaned: Record<string, string[]> = {};
      for (const [key, list] of Object.entries(prev)) {
        cleaned[key] = list.filter((id) => id !== cardId);
      }
      const targetList = cleaned[riskId] ?? [];
      // Allow up to 2 cards per risk (supports pairs like Inventory Count + NRV)
      cleaned[riskId] =
        targetList.length >= 2
          ? [targetList[1], cardId]
          : [...targetList, cardId];
      return cleaned;
    });
    setSelectedTrayCardId(null);
    setDraggingCardId(null);
    setDragOverRiskId(null);
  };

  const handleRemoveProcedure = (riskId: string, cardId: string) => {
    setSubstantiveLinks((prev) => ({
      ...prev,
      [riskId]: (prev[riskId] ?? []).filter((id) => id !== cardId),
    }));
  };

  // Phase Transitions (strictly forward-only)
  const handleAdvanceScreen = () => {
    if (screen === 1) {
      setReadMemoIds(risks.map((r) => r.id));
      setScreen(2);
      setMobilePane('workbench');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (screen === 2) {
      if (!allTriageLocked) return;
      setScreen(3);
      setMobilePane('workbench');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (screen === 3) {
      if (!allControlsAssessed) return;
      setScreen(4);
      setMobilePane('workbench');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (screen === 4) {
      if (untestedRisksCount > 0 && !untestedWarningOpen) {
        setUntestedWarningOpen(true);
        return;
      }
      setUntestedWarningOpen(false);
      setScreen(5);
      setMobilePane('workbench');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (screen === 5) {
      const report = evaluateStrategyMemo({
        risks,
        triage,
        controls,
        escalatedRiskIds,
        tests,
        substantiveLinks,
        meeraHintRiskIds,
      });
      setEvaluation(report);
      clearSavedSession();
      setScreen(6);
      setMobilePane('workbench');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!completedFiredRef.current) {
        completedFiredRef.current = true;
        onComplete(report.result);
      }
    }
  };

  const handleRunAnotherEngagement = () => {
    const nextRisks = selectEngagementRisks(risks.map((r) => r.id));
    const fresh = buildFreshSessionState(nextRisks);
    clearSavedSession();
    completedFiredRef.current = false;
    setRisks(nextRisks);
    setScreen(1);
    setMobilePane('workbench');
    setReadMemoIds(fresh.readMemoIds);
    setFocusedRiskId(fresh.focusedRiskId);
    setTriage(fresh.triage);
    setControls(fresh.controls);
    setEscalatedRiskIds([]);
    setTests(fresh.tests);
    setSubstantiveLinks(fresh.substantiveLinks);
    setMeeraHintRiskIds([]);
    setEvaluation(null);
    setRevealedRedPenCount(0);
    setUntestedWarningOpen(false);
    setSelectedTrayCardId(null);
    setEscalationToast(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFullEngagementReset = () => {
    removeLocalStorageKey(EXT_STORAGE_KEY);
    removeLocalStorageKey(EXT_VIEW_STORAGE_KEY);
    setExtAttempt(createFreshAttempt(SPECIALIZED_SA330_EXTENSION));
    setDeskView('control-room');
    handleRunAnotherEngagement();
  };

  const liveRedPenDisplay =
    screen === 6 && evaluation
      ? Math.min(revealedRedPenCount, evaluation.redPenItems.length)
      : 0;

  const canProceed =
    screen === 1 ||
    (screen === 2 && allTriageLocked) ||
    (screen === 3 && allControlsAssessed) ||
    screen === 4 ||
    screen === 5;

  const nextActionLabel =
    screen === 1
      ? 'Begin Risk Triage'
      : screen === 2
        ? 'Proceed to Control Assessment'
        : screen === 3
          ? 'Proceed to Test Design'
          : screen === 4
            ? untestedWarningOpen
              ? 'Proceed with Untested Risks'
              : 'Proceed to Substantive Link'
            : 'Submit Strategy Memo to Engagement Partner Meera';

  return (
    <div className="audit-lab-root min-h-screen flex flex-col bg-[#0B1220] text-slate-100 overflow-x-clip">
      {/* Top Bar + Sticky Mobile Token/Red-Pen Bar */}
      <header className="sticky top-0 z-30 bg-[#0F172A]/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{returnLabel ?? 'Hub'}</span>
              </button>
            )}
            <span className="text-slate-700 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <div className="min-w-0">
              <h1 className="font-editorial text-base sm:text-lg font-semibold text-white truncate">
                SA 330 — The Control Room
              </h1>
            </div>
          </div>

          {/* Always-Visible Documents Trigger + Token & Red Pen Readout */}
          <div className="flex items-center gap-2.5 sm:gap-4 text-xs font-mono tabular-nums shrink-0">
            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-sans text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span className="hidden sm:inline">
                Documents ({extAttempt.flaggedExhibitIds.length})
              </span>
              <span className="sm:hidden">Docs</span>
            </button>

            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span className="text-slate-400 hidden sm:inline">Tokens</span>
              <span
                className={`font-semibold ${
                  tokensRemaining <= 3
                    ? 'text-red-400'
                    : tokensRemaining <= 8
                      ? 'text-amber-300'
                      : 'text-amber-400'
                }`}
              >
                {tokensRemaining}/{ENGAGEMENT_BRIEF.timeBudget}
              </span>
            </div>

            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>

            <div className="flex items-center gap-1.5">
              <PenLine className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
              <span className="text-slate-400 hidden sm:inline">Red Pens</span>
              <span
                className={`font-semibold ${
                  liveRedPenDisplay >= ENGAGEMENT_BRIEF.redPenCap
                    ? 'text-red-400'
                    : liveRedPenDisplay > 0
                      ? 'text-amber-300'
                      : 'text-emerald-400'
                }`}
              >
                {liveRedPenDisplay}/{ENGAGEMENT_BRIEF.redPenCap}
              </span>
            </div>
          </div>
        </div>

        {/* 6-Screen Forward-Only Stepper (Control Room Desk) */}
        {deskView === 'control-room' && (
          <div className="border-t border-slate-800/80 bg-[#0D1526]">
            <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 overflow-x-auto">
              <ol
                aria-label="SA 330 engagement phases"
                className="flex items-center justify-between gap-2 min-w-[520px]"
              >
                {STEP_TITLES.map((stepItem) => {
                  const isActive = screen === stepItem.id;
                  const isDone = screen > stepItem.id;
                  return (
                    <li
                      key={stepItem.id}
                      className={`flex items-center gap-2 text-xs font-medium whitespace-nowrap ${
                        isActive
                          ? 'text-amber-300 font-semibold'
                          : isDone
                            ? 'text-emerald-400'
                            : 'text-slate-500'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono shrink-0 ${
                          isActive
                            ? 'bg-amber-500 text-slate-950 font-bold'
                            : isDone
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                              : 'bg-slate-800 text-slate-500 border border-slate-700'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3" aria-hidden="true" /> : stepItem.id}
                      </span>
                      <span>{stepItem.short}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        )}

        {/* Mobile 3-Tab Desk Switcher (< lg, Control Room Desk) */}
        {deskView === 'control-room' && (
          <div className="lg:hidden border-t border-slate-800 bg-[#0F172A] px-3 py-1.5">
            <div
              role="tablist"
              aria-label="Desk panels"
              className="grid grid-cols-3 gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800"
            >
              {(
                [
                  { id: 'inbox', label: 'Client Inbox' },
                  { id: 'workbench', label: 'Workbench' },
                  { id: 'file', label: 'Audit File' },
                ] as { id: MobilePane; label: string }[]
              ).map((tab) => {
                const active = mobilePane === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobilePane(tab.id)}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-slate-700 text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Non-Blocking Control Escalation Toast */}
      {escalationToast && (
        <div
          role="status"
          className="bg-amber-950/90 border-b border-amber-500/50 text-amber-100 px-4 py-2.5 text-xs sm:text-sm"
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <AlertTriangle
                className="w-4 h-4 text-amber-400 shrink-0"
                aria-hidden="true"
              />
              <span>{escalationToast}</span>
            </div>
            <button
              type="button"
              onClick={() => setEscalationToast(null)}
              aria-label="Dismiss notification"
              className="text-amber-300 hover:text-white p-1 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* SA 330 Execution Binder Stage Switcher, 42-Min Pacing Strip & Concept Refresher */}
      <div className="max-w-[1440px] w-full mx-auto px-3 sm:px-6 pt-4 space-y-3">
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-white">
              Vindhya Precision Forgings Ltd. · Turnover ₹14,280.00 L · Draft PBT ₹1,140.00 L · 5% OM = ₹57.00 L
            </p>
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
              <span className="text-amber-400 font-semibold">(42m Plan)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-lg text-xs">
            {[
              { id: 'control-room' as const, label: '1. Control Room (Screens 1–6)' },
              { id: 'docs-risk' as const, label: '2. Docs & Risk (EX-01..07)' },
              { id: 'execution-testing' as const, label: '3. Execution & Testing' },
              { id: 'written-debrief' as const, label: '4. Discussion, Written & Debrief' },
            ].map((tab) => {
              const active = deskView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDeskView(tab.id)}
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
        </section>

        {!isExtReadOnly &&
          SPECIALIZED_SA330_EXTENSION.interSupport?.conceptRefresher && (
            <ConceptRefresherCard
              config={SPECIALIZED_SA330_EXTENSION.interSupport.conceptRefresher}
              hasOpened={Boolean(extAttempt.conceptRefresherOpened)}
              onOpenRefresher={handleOpenExtRefresher}
            />
          )}
      </div>

      {deskView === 'control-room' ? (
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* ZONE 1: CLIENT INBOX (Risk Memos) */}
        <aside
          aria-label="Client Risk Inbox"
          className={`lg:col-span-3 min-w-0 space-y-3 ${
            mobilePane === 'inbox' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="bg-[#111B2E] border border-slate-800 rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Inbox className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Client Risk Inbox</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                {readMemoIds.length}/{risks.length} read
              </span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {risks.map((risk) => {
                const isFocused = focusedRisk?.id === risk.id;
                const isUnread = !readMemoIds.includes(risk.id);
                const riskTriage = triage[risk.id];
                const isEscalated = escalatedRiskIds.includes(risk.id);
                const spent = getAllocationTokens(tests[risk.id]);

                return (
                  <button
                    key={risk.id}
                    type="button"
                    onClick={() => {
                      handleSelectMemo(risk.id);
                      if (screen >= 2 && screen <= 5) {
                        setMobilePane('workbench');
                      }
                    }}
                    className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                      isFocused
                        ? 'bg-slate-800/90'
                        : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-amber-400 font-semibold">
                        {risk.code} · {risk.accountArea.split(' ')[0]}
                      </span>
                      {isUnread ? (
                        <span className="text-amber-300 font-semibold">
                          Unread
                        </span>
                      ) : screen >= 4 ? (
                        <span className="text-slate-400 tabular-nums">
                          {spent} tok
                        </span>
                      ) : (
                        <span className="text-slate-500">Read</span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-white mt-1 leading-snug">
                      {risk.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {risk.memoSubject}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-slate-400">
                      <span>{risk.exposureAmount}</span>
                      {riskTriage?.locked && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              isEscalated || riskTriage.rating === 'Significant'
                                ? 'text-amber-300'
                                : 'text-slate-300'
                            }
                          >
                            {isEscalated
                              ? 'Escalated: Significant'
                              : riskTriage.rating}
                          </span>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Memo Reader inside Inbox on Screen 1 */}
          {screen === 1 && focusedRisk && (
            <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{focusedRisk.memoFrom}</span>
                <span>{focusedRisk.memoDate}</span>
              </div>
              <h3 className="font-editorial text-base font-semibold text-white">
                {focusedRisk.memoSubject}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {focusedRisk.description}
              </p>
              <div className="pt-2 border-t border-slate-800 space-y-1">
                <p className="text-[11px] font-mono text-amber-400">
                  Key Inherent Risk Clues
                </p>
                <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                  {focusedRisk.inherentIndicators.map((ind) => (
                    <li key={ind}>{ind}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </aside>

        {/* ZONE 2: ACTIVE WORKBENCH STAGE */}
        <section
          aria-label="SA 330 Control Room Workbench"
          className={`lg:col-span-6 min-w-0 space-y-4 ${
            mobilePane === 'workbench' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* ================= SCREEN 1: BRIEF ================= */}
          {screen === 1 && (
            <div className="bg-[#111B2E] border border-slate-800 rounded-lg overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-slate-800 space-y-2">
                <p className="text-xs font-mono text-amber-400">
                  Phase 1 · Engagement Briefing · {ENGAGEMENT_BRIEF.financialYear}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                  {ENGAGEMENT_BRIEF.clientName}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  {ENGAGEMENT_BRIEF.industry} · {ENGAGEMENT_BRIEF.location}
                </p>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {ENGAGEMENT_BRIEF.contextBlurb}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-slate-800 font-mono tabular-nums">
                  <div>
                    <p className="text-[11px] text-slate-400">Turnover</p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {ENGAGEMENT_BRIEF.turnover}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Materiality</p>
                    <p className="text-sm font-semibold text-amber-300 mt-0.5">
                      ₹57.00 L
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Time Budget</p>
                    <p className="text-sm font-semibold text-amber-400 mt-0.5">
                      {ENGAGEMENT_BRIEF.timeBudget} Tokens
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Red Pen Cap</p>
                    <p className="text-sm font-semibold text-red-400 mt-0.5">
                      {ENGAGEMENT_BRIEF.redPenCap} = Fail
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 bg-[#0D1526] border border-slate-800 rounded-md p-4">
                  <p className="text-xs font-mono font-semibold text-amber-400">
                    Partner Directive
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {ENGAGEMENT_BRIEF.partnerNote}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-slate-300">
                      Four Risk Dossiers Assigned to You
                    </span>
                    <span className="text-slate-400">
                      Click any dossier to inspect its memo
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {risks.map((risk) => {
                      const isRead = readMemoIds.includes(risk.id);
                      return (
                        <button
                          key={risk.id}
                          type="button"
                          onClick={() => handleSelectMemo(risk.id)}
                          className={`text-left p-3.5 rounded-md border transition-all duration-200 ease-out hover:scale-[1.02] motion-reduce:hover:scale-100 hover:shadow-lg hover:shadow-amber-500/15 cursor-pointer ${
                            focusedRisk?.id === risk.id
                              ? 'bg-slate-800/90 border-amber-500/70 shadow-md shadow-amber-500/10'
                              : 'bg-[#0D1526] border-slate-800 hover:border-amber-400/50'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-amber-400 font-semibold">
                              {risk.code}
                            </span>
                            <span className={isRead ? 'text-emerald-400' : 'text-amber-300'}>
                              {isRead ? 'Inspected' : 'Unread'}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-white mt-1">
                            {risk.title}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {risk.exposureAmount}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    Effort follows risk. You cannot test everything; prove you tested the right things.
                  </p>
                  <button
                    type="button"
                    onClick={handleAdvanceScreen}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Begin Triage</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= SCREEN 2: RISK TRIAGE ================= */}
          {screen === 2 && (
            <div className="space-y-4">
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5">
                <p className="text-xs font-mono text-amber-400">
                  Phase 2 · Risk Triage · Cost: 0 Tokens
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-1">
                  Rate Inherent Risk &amp; Select SA 330 Response Path
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  Lock your judgment for all 4 risks. Feedback here is soft—Engagement Partner Meera notes questionable calls silently and reserves Red Pens for Memo Review.
                </p>
              </div>

              {risks.map((risk) => {
                const entry = triage[risk.id] ?? {
                  rating: null,
                  path: null,
                  locked: false,
                };
                const bothCorrect =
                  entry.locked &&
                  entry.rating === risk.correctRating &&
                  entry.path === risk.correctPath;

                return (
                  <article
                    key={risk.id}
                    onClick={() => handleSelectMemo(risk.id)}
                    className={`bg-[#111B2E] border rounded-lg p-4 sm:p-5 space-y-4 transition-all duration-200 ease-out hover:scale-[1.01] motion-reduce:hover:scale-100 hover:shadow-lg hover:shadow-amber-500/12 ${
                      focusedRisk?.id === risk.id
                        ? 'border-amber-500/60 shadow-md shadow-amber-500/10'
                        : 'border-slate-800 hover:border-amber-400/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono text-amber-400">
                          {risk.code} · {risk.accountArea} · {risk.exposureAmount}
                        </p>
                        <h3 className="font-editorial text-lg font-semibold text-white mt-0.5">
                          {risk.title}
                        </h3>
                      </div>

                      {entry.locked && (
                        <div
                          className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                            bothCorrect ? 'text-emerald-400' : 'text-amber-300'
                          }`}
                        >
                          {bothCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>Triage aligned</span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                              <span>Engagement Partner Meera makes a note</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {risk.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                      {/* Rating Radio Group */}
                      <fieldset className="space-y-2" disabled={entry.locked}>
                        <legend className="text-xs font-mono font-semibold text-slate-300">
                          A. Risk Rating
                        </legend>
                        <div className="grid grid-cols-2 gap-2">
                          {(['Significant', 'Normal'] as RiskRating[]).map((rOpt) => {
                            const selected = entry.rating === rOpt;
                            return (
                              <button
                                key={rOpt}
                                type="button"
                                disabled={entry.locked}
                                onClick={() =>
                                  handleTriageChange(risk.id, { rating: rOpt })
                                }
                                className={`py-2.5 px-3 rounded-md border text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                                  selected
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                {rOpt}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Response Path Radio Group */}
                      <fieldset className="space-y-2" disabled={entry.locked}>
                        <legend className="text-xs font-mono font-semibold text-slate-300">
                          B. SA 330 Response Path
                        </legend>
                        <div className="space-y-1.5">
                          {(['A', 'B', 'C'] as ResponsePath[]).map((pOpt) => {
                            const selected = entry.path === pOpt;
                            return (
                              <button
                                key={pOpt}
                                type="button"
                                disabled={entry.locked}
                                onClick={() =>
                                  handleTriageChange(risk.id, { path: pOpt })
                                }
                                className={`w-full text-left py-2 px-3 rounded-md border text-xs font-medium transition-colors cursor-pointer disabled:cursor-default ${
                                  selected
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                {RESPONSE_PATH_LABELS[pOpt]}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>
                    </div>

                    {!entry.locked && (
                      <div className="flex justify-end pt-1">
                        <button
                          type="button"
                          disabled={!entry.rating || !entry.path}
                          onClick={() => handleLockTriage(risk.id)}
                          className="px-4 py-2 text-xs font-semibold rounded-md bg-slate-200 text-slate-950 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                          Record Triage Judgment
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* ================= SCREEN 3: CONTROL ASSESSMENT ================= */}
          {screen === 3 && (
            <div className="space-y-4">
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5">
                <p className="text-xs font-mono text-amber-400">
                  Phase 3 · Internal Control Design Assessment · Cost: 0 Tokens
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-1">
                  Evaluate 8 Internal Control Narratives
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  Watch for segregation-of-duties holes and informal undocumented controls. Flagging a Design Deficiency automatically escalates the parent risk to Significant for testing effort.
                </p>
              </div>

              {risks.map((risk) => {
                const isEscalated = escalatedRiskIds.includes(risk.id);
                const playerRating = triage[risk.id]?.rating ?? 'Normal';

                return (
                  <article
                    key={risk.id}
                    onClick={() => handleSelectMemo(risk.id)}
                    className="bg-[#111B2E] border border-slate-800 rounded-lg overflow-hidden transition-all duration-200 ease-out hover:scale-[1.01] motion-reduce:hover:scale-100 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/12"
                  >
                    <div className="px-4 sm:px-5 py-3 bg-[#0D1526] border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-mono text-amber-400 font-semibold">
                          {risk.code}
                        </span>
                        <span className="text-slate-600 mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {risk.title}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-mono ${
                          isEscalated || playerRating === 'Significant'
                            ? 'text-amber-300 font-semibold'
                            : 'text-slate-400'
                        }`}
                      >
                        {isEscalated && playerRating !== 'Significant'
                          ? 'Escalated → Significant'
                          : `Triaged: ${playerRating}`}
                      </span>
                    </div>

                    <div className="divide-y divide-slate-800/80">
                      {risk.controls.map((ctrl) => {
                        const ca = controls[ctrl.id] ?? {
                          designVerdict: null,
                          worthTesting: null,
                        };
                        return (
                          <div key={ctrl.id} className="p-4 sm:p-5 space-y-3">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-sm font-semibold text-white">
                                <span className="font-mono text-xs text-slate-400 mr-2">
                                  {ctrl.code}
                                </span>
                                {ctrl.title}
                              </h3>
                              <span className="text-[11px] font-mono text-slate-400">
                                Owner: {ctrl.owner}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0D1526] p-3.5 rounded-md border border-slate-800">
                              {ctrl.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleControlVerdict(risk, ctrl.id, 'Adequate')
                                }
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                                  ca.designVerdict === 'Adequate'
                                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Design Adequate</span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleControlVerdict(risk, ctrl.id, 'Deficient')
                                }
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                                  ca.designVerdict === 'Deficient'
                                    ? 'bg-red-950/70 border-red-500 text-red-200'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Design Deficiency</span>
                              </button>
                            </div>

                            {ca.designVerdict === 'Adequate' && (
                              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                                <span className="text-slate-400 font-mono">
                                  Follow-up (SA 330 ¶8):
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleControlWorthTesting(ctrl.id, true)
                                  }
                                  className={`px-3 py-1.5 rounded border font-medium transition-colors cursor-pointer ${
                                    ca.worthTesting === true
                                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                                      : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                  }`}
                                >
                                  Worth testing
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleControlWorthTesting(ctrl.id, false)
                                  }
                                  className={`px-3 py-1.5 rounded border font-medium transition-colors cursor-pointer ${
                                    ca.worthTesting === false
                                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                                      : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                  }`}
                                >
                                  Not worth testing
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ================= SCREEN 4: TEST DESIGN & TOKEN ALLOCATION ================= */}
          {screen === 4 && (
            <div className="space-y-4">
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-amber-400">
                      Phase 4 · Test Design &amp; Time Token Allocation
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-1">
                      Allocate Your {ENGAGEMENT_BRIEF.timeBudget} Time Tokens Across 4 Risks
                    </h2>
                  </div>
                  <div className="text-left sm:text-right font-mono tabular-nums">
                    <p className="text-[11px] text-slate-400">Remaining Budget</p>
                    <p
                      className={`text-xl font-bold ${
                        tokensRemaining <= 3 ? 'text-red-400' : 'text-amber-400'
                      }`}
                    >
                      {tokensRemaining} / {ENGAGEMENT_BRIEF.timeBudget}
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Spend heavily where inherent risk and control deficiencies demand strong evidence, and stay lean on low-risk areas. Overspending is blocked automatically.
                </p>

                {/* Ask Meera Hint Bar */}
                {focusedRisk && (
                  <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                      <span>
                        Ask Engagement Partner Meera for minimum adequate test type on{' '}
                        <strong className="text-white">{focusedRisk.code}</strong>{' '}
                        (−{MEERA_HINT_COST} pts · {MAX_MEERA_HINTS - meeraHintRiskIds.length} uses left)
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={
                        meeraHintRiskIds.includes(focusedRisk.id) ||
                        meeraHintRiskIds.length >= MAX_MEERA_HINTS
                      }
                      onClick={() => handleAskMeera(focusedRisk.id)}
                      className="px-3 py-1.5 rounded-md border border-amber-500/60 bg-amber-500/10 text-amber-300 font-semibold hover:bg-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {meeraHintRiskIds.includes(focusedRisk.id)
                        ? 'Hint Revealed'
                        : `Ask Meera (−${MEERA_HINT_COST} pts)`}
                    </button>
                  </div>
                )}
              </div>

              {risks.map((risk) => {
                const alloc = tests[risk.id] ?? {
                  testType: 'None' as TestType,
                  sampleSize: 'None' as SampleSize,
                  timing: 'Year-end' as TestTiming,
                };
                const spent = getAllocationTokens(alloc);
                const isEscalated = escalatedRiskIds.includes(risk.id);
                const effectiveSig =
                  triage[risk.id]?.rating === 'Significant' || isEscalated;
                const hintRevealed = meeraHintRiskIds.includes(risk.id);

                return (
                  <article
                    key={risk.id}
                    onClick={() => setFocusedRiskId(risk.id)}
                    className={`bg-[#111B2E] border rounded-lg p-4 sm:p-5 space-y-4 transition-all duration-200 ease-out hover:scale-[1.01] motion-reduce:hover:scale-100 hover:shadow-lg hover:shadow-amber-500/12 ${
                      focusedRisk?.id === risk.id
                        ? 'border-amber-500/60 shadow-md shadow-amber-500/10'
                        : 'border-slate-800 hover:border-amber-400/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono">
                          <span className="text-amber-400 font-semibold">
                            {risk.code}
                          </span>
                          <span className="text-slate-600" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={
                              effectiveSig
                                ? 'text-red-300 font-semibold'
                                : 'text-slate-400'
                            }
                          >
                            {isEscalated && triage[risk.id]?.rating !== 'Significant'
                              ? 'Significant (Auto-escalated from Control Deficiency)'
                              : effectiveSig
                                ? 'Assessed: Significant'
                                : 'Assessed: Normal'}
                          </span>
                        </div>
                        <h3 className="font-editorial text-lg font-semibold text-white mt-0.5">
                          {risk.title}
                        </h3>
                      </div>

                      <div className="text-right font-mono tabular-nums">
                        <span className="text-xs text-slate-400">Allocated: </span>
                        <span className="text-sm font-bold text-amber-300">
                          {spent} tok
                        </span>
                      </div>
                    </div>

                    {hintRevealed && (
                      <div className="p-3 rounded-md bg-amber-950/50 border border-amber-500/40 text-xs text-amber-100">
                        <strong>Engagement Partner Meera (EQCR Hint):</strong> For {risk.code}, minimum adequate test strength is{' '}
                        <strong className="text-amber-300">{risk.minTestType}</strong>.
                      </div>
                    )}

                    {/* Dial 1: Test Type */}
                    <div className="space-y-2">
                      <p className="text-xs font-mono font-semibold text-slate-300">
                        1. Test Type (Nature of Procedure)
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {TEST_TYPE_OPTIONS.map((opt) => {
                          const selected = alloc.testType === opt.id;
                          const sampleForCheck: SampleSize =
                            opt.id === 'None'
                              ? 'None'
                              : alloc.sampleSize === 'None'
                                ? 'Small'
                                : alloc.sampleSize;
                          const blocked =
                            !selected &&
                            wouldExceedBudget(risk.id, opt.id, sampleForCheck);

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={blocked}
                              onClick={() => handleSelectTestType(risk.id, opt.id)}
                              className={`p-2.5 rounded-md border text-left transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                                selected
                                  ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                                  : 'bg-[#0D1526] border-slate-700 text-slate-200 hover:border-slate-500'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs font-semibold">
                                <span>{opt.label}</span>
                                <span className="font-mono text-amber-400 tabular-nums">
                                  {opt.cost}t
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                {opt.strengthLabel}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dial 2 & Dial 3: Sample Size + Timing */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                      <div className="space-y-2">
                        <p className="text-xs font-mono font-semibold text-slate-300">
                          2. Sample Size (Extent)
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {SAMPLE_SIZE_OPTIONS.map((sOpt) => {
                            const selected = alloc.sampleSize === sOpt.id;
                            const blocked =
                              alloc.testType === 'None' ||
                              (!selected &&
                                wouldExceedBudget(
                                  risk.id,
                                  alloc.testType,
                                  sOpt.id
                                ));
                            return (
                              <button
                                key={sOpt.id}
                                type="button"
                                disabled={blocked}
                                onClick={() =>
                                  handleSelectSampleSize(risk.id, sOpt.id)
                                }
                                className={`py-2 px-2 rounded-md border text-center text-xs transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                                  selected
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-semibold'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                <div>{sOpt.id}</div>
                                <div className="font-mono text-[10px] text-amber-400 tabular-nums">
                                  +{sOpt.cost}t
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-mono font-semibold text-slate-300">
                          3. Timing (0 Tokens)
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {(
                            [
                              { id: 'Interim', label: 'Interim + Roll-fwd' },
                              { id: 'Year-end', label: 'Year-End' },
                            ] as { id: TestTiming; label: string }[]
                          ).map((tOpt) => {
                            const selected = alloc.timing === tOpt.id;
                            return (
                              <button
                                key={tOpt.id}
                                type="button"
                                disabled={alloc.testType === 'None'}
                                onClick={() => handleSelectTiming(risk.id, tOpt.id)}
                                className={`py-2.5 px-2.5 rounded-md border text-xs font-medium transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                                  selected
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-semibold'
                                    : 'bg-[#0D1526] border-slate-700 text-slate-300 hover:border-slate-500'
                                }`}
                              >
                                {tOpt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {untestedWarningOpen && (
                <div
                  role="alert"
                  className="p-4 rounded-lg border border-red-500/60 bg-red-950/50 text-xs sm:text-sm text-red-100 space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle
                      className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Budget Warning:</strong> {untestedRisksCount} risk(s) currently have no test allocated (<strong>None</strong>). Any untested Significant Risk receives an automatic Engagement Partner Meera Red Pen (−25 pts). Click <strong>Proceed with Untested Risks</strong> below to confirm, or allocate tokens above.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= SCREEN 5: SUBSTANTIVE LINK ================= */}
          {screen === 5 && (
            <div className="space-y-4">
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5">
                <p className="text-xs font-mono text-amber-400">
                  Phase 5 · Substantive Procedure Linkage (SA 330 ¶18)
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white mt-1">
                  Link Primary Substantive Procedures to Each Risk
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  Drag cards from the procedure tray into the matching risk drop zone—or tap a card and then tap a risk box. Beware of decoys meant for other audit areas. Inventory accepts a valid pair (count + NRV).
                </p>
              </div>

              {/* Procedure Card Tray */}
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-slate-300">
                    Substantive Procedure Tray ({procedureTray.filter((c) => !placedCardIds.has(c.id)).length} available)
                  </span>
                  {selectedTrayCardId && (
                    <span className="text-amber-300 font-medium">
                      Card selected — tap any risk zone below to place
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {procedureTray.map((card) => {
                    const isPlaced = placedCardIds.has(card.id);
                    const isSelected = selectedTrayCardId === card.id;
                    if (isPlaced) return null;

                    return (
                      <div
                        key={card.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', card.id);
                          setDraggingCardId(card.id);
                          setSelectedTrayCardId(card.id);
                        }}
                        onDragEnd={() => {
                          setDraggingCardId(null);
                          setDragOverRiskId(null);
                        }}
                        onClick={() =>
                          setSelectedTrayCardId((prev) =>
                            prev === card.id ? null : card.id
                          )
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedTrayCardId((prev) =>
                              prev === card.id ? null : card.id
                            );
                          }
                        }}
                        className={`p-3 rounded-md border text-left transition-colors cursor-grab active:cursor-grabbing ${
                          isSelected || draggingCardId === card.id
                            ? 'bg-amber-500/15 border-amber-400 text-white'
                            : 'bg-[#0D1526] border-slate-700 hover:border-slate-500 text-slate-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <GripVertical
                            className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold leading-snug">
                              {card.label}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                              {card.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Risk Drop Zones */}
              <div className="space-y-3">
                {risks.map((risk) => {
                  const linkedIds = substantiveLinks[risk.id] ?? [];
                  const linkedCards = linkedIds
                    .map((id) => procedureTray.find((c) => c.id === id))
                    .filter((c): c is SubstantiveProcedureCard => Boolean(c));
                  const isOver = dragOverRiskId === risk.id;

                  return (
                    <div
                      key={risk.id}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverRiskId(risk.id);
                      }}
                      onDragLeave={() => setDragOverRiskId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        const cardId =
                          e.dataTransfer.getData('text/plain') || draggingCardId;
                        if (cardId) handlePlaceProcedure(risk.id, cardId);
                      }}
                      onClick={() => {
                        setFocusedRiskId(risk.id);
                        if (selectedTrayCardId) {
                          handlePlaceProcedure(risk.id, selectedTrayCardId);
                        }
                      }}
                      className={`p-4 rounded-lg border-2 border-dashed transition-colors ${
                        isOver
                          ? 'bg-amber-500/10 border-amber-400'
                          : selectedTrayCardId
                            ? 'bg-[#111B2E] border-amber-500/45 hover:border-amber-400 cursor-pointer'
                            : 'bg-[#111B2E] border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div>
                          <span className="text-xs font-mono text-amber-400 font-semibold mr-2">
                            {risk.code}
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {risk.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          {linkedCards.length} linked
                        </span>
                      </div>

                      {linkedCards.length === 0 ? (
                        <p className="text-xs text-slate-400 py-2">
                          {selectedTrayCardId
                            ? 'Tap here to link the selected procedure card.'
                            : 'Drop primary substantive procedure card here (or tap a card above, then tap here).'}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {linkedCards.map((card) => (
                            <div
                              key={card.id}
                              className="flex items-start justify-between gap-3 p-3 rounded-md bg-[#0D1526] border border-emerald-500/40 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="font-semibold text-emerald-200 leading-snug">
                                  {card.label}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                  {card.detail}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveProcedure(risk.id, card.id);
                                }}
                                aria-label={`Remove ${card.label}`}
                                className="text-slate-400 hover:text-red-400 p-1 cursor-pointer shrink-0"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= SCREEN 6: MEMO REVIEW & DEBRIEF ================= */}
          {screen === 6 && evaluation && (
            <div className="space-y-5">
              {/* Audit Failure / Pass Banner */}
              <div
                className={`rounded-lg border p-5 sm:p-6 space-y-4 ${
                  evaluation.result.failed
                    ? 'bg-red-950/60 border-red-500/70'
                    : evaluation.result.passed
                      ? 'bg-emerald-950/50 border-emerald-500/60'
                      : 'bg-amber-950/50 border-amber-500/60'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p
                      className={`text-xs font-mono font-semibold ${
                        evaluation.result.failed
                          ? 'text-red-300'
                          : evaluation.result.passed
                            ? 'text-emerald-300'
                            : 'text-amber-300'
                      }`}
                    >
                      Engagement Partner Meera Deshmukh (EQCR) · Strategy Memo Verdict
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-white">
                      {evaluation.result.failed
                        ? 'AUDIT FAILURE — Red Pen Cap Breached'
                        : evaluation.result.passed
                          ? 'Strategy Memo Cleared by EQCR'
                          : 'Memo Returned — Below 70% Pass Mark'}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                      {evaluation.result.failed
                        ? `You accumulated ${evaluation.result.redPens} EQCR Red Pens (cap is ${ENGAGEMENT_BRIEF.redPenCap}). Review every statutory debrief below before running a fresh engagement.`
                        : evaluation.result.passed
                          ? 'Your effort followed risk. Significant risks received substantive depth while low-risk areas stayed lean.'
                          : 'You avoided the 3-Red-Pen cap, but missed key strategy or efficiency points required for the 70% pass benchmark.'}
                    </p>
                  </div>

                  <div className="text-left sm:text-right font-mono tabular-nums">
                    <p className="text-xs text-slate-300">Final Score</p>
                    <p className="text-3xl font-bold text-white">
                      {evaluation.result.score}
                      <span className="text-base font-normal text-slate-400">
                        /{evaluation.result.maxScore}
                      </span>
                    </p>
                    <p className="text-xs font-semibold text-amber-300 mt-0.5">
                      {evaluation.result.percentage}% · Pass Mark {PASS_PERCENTAGE}%
                    </p>
                  </div>
                </div>

                {/* Score Breakdown Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs font-mono tabular-nums">
                  <div>
                    <p className="text-slate-400">Triage &amp; Path</p>
                    <p className="text-white font-semibold mt-0.5">
                      {evaluation.scoreParts.ratingPts + evaluation.scoreParts.pathPts}/100
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Controls</p>
                    <p className="text-white font-semibold mt-0.5">
                      {evaluation.scoreParts.controlPts}/80
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Tests &amp; Sub Link</p>
                    <p className="text-white font-semibold mt-0.5">
                      {evaluation.scoreParts.testTypePts +
                        evaluation.scoreParts.samplePts +
                        evaluation.scoreParts.substantivePts}
                      /140
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Efficiency / Pens</p>
                    <p className="text-white font-semibold mt-0.5">
                      +{evaluation.scoreParts.efficiencyBonus} / −
                      {evaluation.scoreParts.redPenPenalty +
                        evaluation.scoreParts.hintPenalty}
                    </p>
                  </div>
                </div>
              </div>

              {/* Animated Red Pen Stamp Log */}
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-lg font-semibold text-white flex items-center gap-2">
                    <PenLine className="w-4 h-4 text-red-400" aria-hidden="true" />
                    <span>EQCR Red Pen Markup Log</span>
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-slate-400">
                    {liveRedPenDisplay} / {ENGAGEMENT_BRIEF.redPenCap} cap
                  </span>
                </div>

                {evaluation.redPenItems.length === 0 ? (
                  <p className="text-xs sm:text-sm text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Zero Red Pens! Every SA 330 mandatory safeguard held up under EQCR scrutiny.</span>
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {evaluation.redPenItems
                      .slice(0, revealedRedPenCount)
                      .map((pen, idx) => (
                        <div
                          key={pen.id}
                          className="p-3.5 rounded-md border border-red-500/60 bg-red-950/50 text-xs sm:text-sm text-red-100 flex items-start justify-between gap-3 transition-opacity duration-200"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <XCircle
                              className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-red-200">
                                Red Pen #{idx + 1} · {pen.riskTitle}
                              </p>
                              <p className="text-red-100/90 mt-0.5 leading-relaxed">
                                {pen.reason}
                              </p>
                              <p className="text-[11px] font-mono text-red-300 mt-1">
                                {pen.saRef}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold text-red-300 shrink-0 tabular-nums">
                            −{pen.penalty}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Efficiency Report */}
              <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg font-semibold text-white">
                    Budget Efficiency Report
                  </h3>
                  <span className="text-xs font-mono tabular-nums text-amber-300">
                    Total Spent: {evaluation.result.tokensSpent} vs. Ideal:{' '}
                    {evaluation.result.idealTotalTokens} (Bonus +
                    {evaluation.result.efficiencyBonus}/20)
                  </span>
                </div>

                {(evaluation.overTestedRisks.length > 0 ||
                  evaluation.underTestedRisks.length > 0) && (
                  <p className="text-xs sm:text-sm text-amber-200 bg-amber-950/40 border border-amber-500/40 rounded-md p-3">
                    {evaluation.overTestedRisks.length > 0 && (
                      <span>
                        You over-tested{' '}
                        <strong>
                          {evaluation.overTestedRisks
                            .map((r) => `${r.title} (+${r.delta}t)`)
                            .join(', ')}
                        </strong>
                        .{' '}
                      </span>
                    )}
                    {evaluation.underTestedRisks.length > 0 && (
                      <span>
                        You under-tested{' '}
                        <strong>
                          {evaluation.underTestedRisks
                            .map((r) => `${r.title} (${r.delta}t)`)
                            .join(', ')}
                        </strong>
                        .
                      </span>
                    )}
                  </p>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse font-mono tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400">
                        <th className="py-2 pr-3 font-sans font-semibold">Risk</th>
                        <th className="py-2 px-2">Spent</th>
                        <th className="py-2 px-2">Ideal</th>
                        <th className="py-2 pl-2 text-right">Variance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {evaluation.result.riskBreakdown.map((row) => {
                        const diff = row.tokensSpent - row.idealTokens;
                        return (
                          <tr key={row.riskId}>
                            <td className="py-2.5 pr-3 font-sans text-slate-200 font-medium">
                              {row.riskTitle}
                            </td>
                            <td className="py-2.5 px-2 text-white">
                              {row.tokensSpent}t
                            </td>
                            <td className="py-2.5 px-2 text-slate-400">
                              {row.idealTokens}t
                            </td>
                            <td
                              className={`py-2.5 pl-2 text-right font-semibold ${
                                Math.abs(diff) <= 1
                                  ? 'text-emerald-400'
                                  : diff > 1
                                    ? 'text-amber-300'
                                    : 'text-red-400'
                              }`}
                            >
                              {diff > 0 ? `+${diff}t` : `${diff}t`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Per-Risk Debrief Cards */}
              <div className="space-y-4">
                <h3 className="font-editorial text-xl font-semibold text-white">
                  Per-Risk Statutory Debrief
                </h3>

                {risks.map((risk) => {
                  const playerTriage = triage[risk.id];
                  const playerAlloc = tests[risk.id];
                  const linkedIds = substantiveLinks[risk.id] ?? [];
                  const primaryCorrect = risk.substantiveProcedures.find(
                    (p) => p.isCorrect && !p.isSecondaryCorrect
                  );

                  return (
                    <article
                      key={risk.id}
                      className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 sm:p-5 space-y-4 transition-all duration-200 ease-out hover:scale-[1.01] motion-reduce:hover:scale-100 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/12"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-800 pb-3">
                        <div>
                          <span className="text-xs font-mono text-amber-400 font-semibold mr-2">
                            {risk.code}
                          </span>
                          <span className="font-editorial text-lg font-semibold text-white">
                            {risk.title}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-slate-400">
                          True Rating:{' '}
                          <strong
                            className={
                              risk.correctRating === 'Significant'
                                ? 'text-red-300'
                                : 'text-emerald-300'
                            }
                          >
                            {risk.correctRating}
                          </strong>
                        </span>
                      </div>

                      {/* Side-by-side comparison */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-md bg-[#0D1526] border border-slate-800 space-y-1.5">
                          <p className="font-mono font-semibold text-slate-400">
                            Your Strategy
                          </p>
                          <p className="text-slate-200">
                            Rating: <strong>{playerTriage?.rating ?? 'None'}</strong>
                          </p>
                          <p className="text-slate-200">
                            Path:{' '}
                            <strong>
                              {playerTriage?.path
                                ? RESPONSE_PATH_LABELS[playerTriage.path]
                                : 'None'}
                            </strong>
                          </p>
                          <p className="text-slate-200">
                            Test:{' '}
                            <strong>
                              {playerAlloc?.testType ?? 'None'} /{' '}
                              {playerAlloc?.sampleSize ?? 'None'} /{' '}
                              {playerAlloc?.timing ?? '—'}
                            </strong>
                          </p>
                          <p className="text-slate-200">
                            Controls:{' '}
                            {risk.controls
                              .map(
                                (c) =>
                                  `${c.code} (${controls[c.id]?.designVerdict ?? '—'})`
                              )
                              .join(', ')}
                          </p>
                          <p className="text-slate-200">
                            Substantive Link:{' '}
                            <strong>
                              {linkedIds.length === 0
                                ? 'None'
                                : linkedIds
                                    .map(
                                      (id) =>
                                        procedureTray.find((p) => p.id === id)
                                          ?.label ?? id
                                    )
                                    .join(' + ')}
                            </strong>
                          </p>
                        </div>

                        <div className="p-3 rounded-md bg-emerald-950/25 border border-emerald-500/30 space-y-1.5">
                          <p className="font-mono font-semibold text-emerald-300">
                            ICAI / EQCR Benchmark
                          </p>
                          <p className="text-slate-100">
                            Rating: <strong>{risk.correctRating}</strong>
                          </p>
                          <p className="text-slate-100">
                            Path:{' '}
                            <strong>{RESPONSE_PATH_LABELS[risk.correctPath]}</strong>
                          </p>
                          <p className="text-slate-100">
                            Test:{' '}
                            <strong>
                              {risk.minTestType} / {risk.idealSampleSize} /{' '}
                              {risk.timingRule === 'year-end-required'
                                ? 'Year-end (Mandatory)'
                                : 'Interim or Year-end'}
                            </strong>
                          </p>
                          <p className="text-slate-100">
                            Controls:{' '}
                            {risk.controls
                              .map(
                                (c) =>
                                  `${c.code} (${c.designVerdict}${
                                    c.designVerdict === 'Adequate'
                                      ? c.worthTesting
                                        ? ' · Test'
                                        : ' · Skip test'
                                      : ''
                                  })`
                              )
                              .join(', ')}
                          </p>
                          <p className="text-slate-100">
                            Primary Substantive:{' '}
                            <strong>{primaryCorrect?.label}</strong>
                          </p>
                        </div>
                      </div>

                      {/* Trap Alert & Statutory Basis */}
                      <div className="p-3.5 rounded-md bg-amber-950/35 border border-amber-500/40 space-y-1 text-xs">
                        <p className="font-mono font-semibold text-amber-300 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>TRAP ALERT</span>
                        </p>
                        <p className="text-amber-100/95 leading-relaxed">
                          {risk.trapAlert}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-md bg-[#0D1526] border border-slate-800 space-y-1.5 text-xs">
                        <p className="font-mono font-semibold text-slate-300 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                          <span>STATUTORY BASIS</span>
                        </p>
                        <ul className="space-y-1 text-slate-300 list-disc list-inside">
                          {risk.statutoryBasis.map((ref) => (
                            <li key={ref}>{ref}</li>
                          ))}
                        </ul>
                        <p className="pt-1.5 border-t border-slate-800 text-slate-400">
                          <strong className="text-slate-200">Examiner Tip:</strong>{' '}
                          {risk.examinerTip}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Post-Review Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setDeskView(
                        extAttempt.submittedToDebrief ? 'written-debrief' : 'docs-risk'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Proceed to Execution Test Data &amp; Written Conclusion</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleRunAnotherEngagement}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 rounded-md hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Run Another Engagement (Reshuffle 4 of 8)</span>
                  </button>
                </div>

                {onReturnHome && (
                  <button
                    type="button"
                    onClick={onReturnHome}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{returnLabel ?? 'Return to Hub'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ZONE 3: AUDIT FILE (Contextual Reference, Control Narrative, SA 330 Extract) */}
        <aside
          aria-label="Audit File Reference"
          className={`lg:col-span-3 min-w-0 space-y-4 ${
            mobilePane === 'file' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Budget & Red Pen Telemetry Card */}
          <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <FolderOpen className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Control Room Budget</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                <span className="text-slate-400">Time Tokens Left</span>
                <span className="font-semibold text-amber-300">
                  {tokensRemaining} / {ENGAGEMENT_BRIEF.timeBudget}
                </span>
              </div>
              <div
                aria-label={`${tokensRemaining} of ${ENGAGEMENT_BRIEF.timeBudget} time tokens remaining`}
                className="grid grid-cols-12 gap-1"
              >
                {Array.from({ length: ENGAGEMENT_BRIEF.timeBudget }).map(
                  (_, idx) => {
                    const active = idx < tokensRemaining;
                    return (
                      <span
                        key={idx}
                        aria-hidden="true"
                        className={`h-2 rounded-[2px] transition-colors ${
                          active
                            ? tokensRemaining <= 3
                              ? 'bg-red-500'
                              : tokensRemaining <= 8
                                ? 'bg-amber-400'
                                : 'bg-emerald-500'
                            : 'bg-slate-800'
                        }`}
                      />
                    );
                  }
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs font-mono tabular-nums">
              <span className="text-slate-400">EQCR Red Pens</span>
              <span
                className={`font-semibold ${
                  liveRedPenDisplay >= ENGAGEMENT_BRIEF.redPenCap
                    ? 'text-red-400'
                    : liveRedPenDisplay > 0
                      ? 'text-amber-300'
                      : 'text-emerald-400'
                }`}
              >
                {liveRedPenDisplay} / {ENGAGEMENT_BRIEF.redPenCap}
              </span>
            </div>
          </div>

          {/* Contextual Audit File Card */}
          {focusedRisk && screen >= 3 && screen <= 5 ? (
            <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-semibold">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Active Dossier · {focusedRisk.code}</span>
              </div>
              <h3 className="font-editorial text-base font-semibold text-white">
                {focusedRisk.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {focusedRisk.description}
              </p>
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <p className="text-[11px] font-mono text-slate-400">
                  Control Narratives ({focusedRisk.code})
                </p>
                {focusedRisk.controls.map((c) => (
                  <div
                    key={c.id}
                    className="p-2.5 rounded bg-[#0D1526] border border-slate-800 text-xs space-y-1"
                  >
                    <p className="font-semibold text-slate-200">
                      {c.code}: {c.title}
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      {c.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-amber-400">
                Prior-Year Audit Finding
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {ENGAGEMENT_BRIEF.priorYearFinding}
              </p>
            </div>
          )}

          {/* SA 330 Quick Reference Extract */}
          <div className="bg-[#111B2E] border border-slate-800 rounded-lg p-4 space-y-3">
            <p className="text-xs font-mono font-semibold text-slate-200 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>SA 330 Extract</span>
            </p>
            <div className="space-y-2.5">
              {ENGAGEMENT_BRIEF.sa330Extract.clauses.map((cl) => (
                <div key={cl.ref} className="text-xs space-y-0.5">
                  <p className="font-mono text-[11px] text-amber-400 font-semibold">
                    {cl.ref}
                  </p>
                  <p className="text-slate-300 leading-relaxed">{cl.text}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>
      ) : (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-4 space-y-6">
          {deskView === 'docs-risk' && (
            <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-amber-300">
                    DOCUMENTS ROOM (8 MIN) &amp; RISK ASSESSMENT (4 MIN)
                  </p>
                  <h2 className="text-lg font-semibold text-white">
                    Execution Binder — Financial Summary, Cut-Off Logs, TOC Runs &amp; Payroll File (EX-01..EX-07)
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Flag relevant audit exhibits (EX-01..EX-05) while leaving routine canteen/CSR invoices (EX-06) and ISO/boiler logs (EX-07) unflagged. Then compute Overall Materiality and evaluate the R-05 Sahyadri Alloys LLP response.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeskView('execution-testing')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer shrink-0"
                >
                  <span>Proceed to Execution &amp; Testing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <ExhibitViewer
                exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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
                  SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={riskDecisions}
                exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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
                  SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskView('control-room')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Control Room</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeskView('execution-testing')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
                >
                  <span>Proceed to Execution &amp; Testing (12m)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {deskView === 'execution-testing' && (
            <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <p className="text-xs font-mono text-amber-300">
                  TEST EXECUTION &amp; DATA RECONCILIATION (12 MIN)
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Executed Test Data Workbook, Inventory/PBT Computations &amp; Control Reality Check
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Vouch the 5 field test data packs across R-01 to R-05, quantify the R-02 inventory write-down, combined pre-tax reduction, and Adjusted PBT, record Condition/Criteria/Effect findings, and reconcile the paper TOC logs against raw substantive data.
                </p>
              </div>

              {SPECIALIZED_SA330_EXTENSION.testingWorkbook && (
                <TestingWorkbookPanel
                  config={SPECIALIZED_SA330_EXTENSION.testingWorkbook}
                  exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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
                  SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <DecisionPanel
                questions={testingDecisions}
                exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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
                  SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                }
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setDeskView('docs-risk')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Docs &amp; Risk</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeskView('written-debrief')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md cursor-pointer"
                >
                  <span>Proceed to Discussion, Written Memo &amp; Debrief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}

          {deskView === 'written-debrief' && (
            <div className="space-y-6">
              <section className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 sm:p-6 space-y-8">
                <div className="border-b border-slate-800 pb-4 space-y-1">
                  <p className="text-xs font-mono text-amber-300">
                    CLOSING DISCUSSION (3 MIN) &amp; OVERALL RESPONSE MEMO (8 MIN)
                  </p>
                  <h2 className="text-lg font-semibold text-white">
                    MD Vikramaditya Joshi Conference &amp; SA 330 Dossier-by-Dossier Conclusion Memorandum
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Respond to promoter pushback on RPT advances, revenue cut-off, stock shortages, and payroll fraud, then draft your overall SA 330 response and conclusion per dossier before unlocking the extended debrief.
                  </p>
                </div>

                <DecisionPanel
                  questions={discussionDecisions}
                  exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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
                    SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                  }
                />

                <WrittenReportPanel
                  questions={SPECIALIZED_SA330_EXTENSION.writtenQuestions}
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
                    SPECIALIZED_SA330_EXTENSION.interSupport?.hintLevelPenalties
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setDeskView('execution-testing')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 border border-slate-700 rounded-md hover:bg-slate-700 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Execution &amp; Testing</span>
                  </button>
                  {!extAttempt.submittedToDebrief && (
                    <button
                      type="button"
                      onClick={handleUnlockExtDebrief}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md cursor-pointer"
                    >
                      <span>Finalize &amp; Unlock Extended Debrief (4m)</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>

              {extAttempt.submittedToDebrief && (
                <section className="rounded-2xl bg-[#0B1120] border border-slate-800 p-5 sm:p-6 text-slate-100">
                  <DebriefPanel
                    caseData={SPECIALIZED_SA330_EXTENSION}
                    report={extScoreReport}
                    elapsedSeconds={extAttempt.elapsedSeconds}
                    flaggedExhibitIds={extAttempt.flaggedExhibitIds}
                    selectedSampleIds={extAttempt.selectedSampleIds}
                    testingFindings={extAttempt.testingFindings}
                    onReplay={handleFullEngagementReset}
                    onReturnHome={onReturnHome ?? (() => setDeskView('control-room'))}
                    returnLabel={returnLabel ?? 'Return to Hub'}
                    mode="inter"
                  />
                </section>
              )}
            </div>
          )}
        </main>
      )}

      {/* Quick Documents Drawer (EX-01..EX-07 Accessible from Any Screen) */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vindhya Precision Forgings SA 330 Execution Documents"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] text-slate-100 flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Vindhya Precision Forgings Ltd. — SA 330 Execution Documents (EX-01..EX-07)
                </h2>
                <p className="text-xs text-slate-400">
                  Draft P&amp;L (₹1,140.00 L PBT), R-01/R-04 Cut-Off &amp; SA 505 Data, C-03B/C-06B/C-08A TOC Runs, R-02 Stock Count, R-05 MCA Extract &amp; R-03 Payroll NEFT Pack
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Documents Drawer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={SPECIALIZED_SA330_EXTENSION.exhibits}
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

      {/* ZONE 4: BOTTOM ACTION / QUERY BAR (Hidden on Screen 6 or Outside Control Room) */}
      {deskView === 'control-room' && screen < 6 && (
        <footer className="sticky bottom-0 z-20 bg-[#0F172A]/95 backdrop-blur-sm border-t border-slate-800">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-slate-300">
              <span>
                Phase <strong className="text-white">{screen}/6</strong>
              </span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span>
                Spent:{' '}
                <strong className="text-amber-300">
                  {totalTokensSpent}/{ENGAGEMENT_BRIEF.timeBudget} tokens
                </strong>
              </span>
              {screen === 2 && !allTriageLocked && (
                <>
                  <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-400 hidden sm:inline">
                    Lock all 4 triage judgments to advance
                  </span>
                </>
              )}
              {screen === 3 && !allControlsAssessed && (
                <>
                  <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-400 hidden sm:inline">
                    Assess all 8 controls to advance
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              disabled={!canProceed}
              onClick={handleAdvanceScreen}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold rounded-md bg-amber-400 text-slate-950 hover:bg-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap ml-auto"
            >
              <span>{nextActionLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default RiskControlWorkbench;
