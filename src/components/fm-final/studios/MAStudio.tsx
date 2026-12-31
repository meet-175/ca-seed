/**
 * Interactive M&A, Corporate Restructuring & LBO Calculation Studio
 * for CA Final AFM Chapter 14 mandates.
 *
 * Panels:
 *   1. Synergy Valuation (`computeSynergyValuation`)
 *   2. Swap Ratio & EPS Accretion/Dilution (`computeSwapRatio`)
 *   3. LBO Capital Structure, IRR & Returns Attribution
 *   4. Takeover Defence Tactics Comparison
 *   5. Fairness Opinion & Defensibility (`checkFairnessOpinionLiability`)
 *   6. Deal Friction Simulator (`rollDealFrictionEvents`, `respondToFriction`)
 *   7. Recommendation & `MandateMemo` Deliverable Filing
 *
 * Decoupling Note:
 *   - Purely within `fmFinal`; zero imports from or edits to CA Inter FM files.
 *   - Tailwind CSS only (zero inline styles, zero separate CSS files).
 */

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Flame,
  Gavel,
  Layers,
  Plus,
  Scale,
  Shield,
  ShieldAlert,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AFM_CHAPTER_LABELS,
  type DealFrictionImpact,
  type DealFrictionType,
  type Mandate,
  type MandateMemo,
  type MandateMemoRubricBreakdown,
} from '../../../types/fmFinal/core';
import {
  computeSwapRatio,
  computeSynergyValuation,
  type SynergySource,
} from '../engine/afmMathEngine';
import {
  respondToFriction,
  rollDealFrictionEvents,
  type DealFrictionEventWithWindow,
  type RespondToFrictionResult,
} from '../engine/dealFrictionEngine';
import {
  checkFairnessOpinionLiability,
  type FairnessOpinionResult,
} from '../engine/regulatoryWallsEngine';

// ---------------------------------------------------------------------------
// 1. Public Types
// ---------------------------------------------------------------------------

export type MaStudioTab =
  | 'synergy'
  | 'swap'
  | 'lbo'
  | 'defence'
  | 'fairness'
  | 'friction'
  | 'recommend';

export type DefenceTacticId =
  | 'POISON_PILL'
  | 'WHITE_KNIGHT'
  | 'STAGGERED_BOARD'
  | 'CROWN_JEWEL'
  | 'NONE';

export type DealStructureChoice =
  | 'ALL_STOCK_MERGER'
  | 'CASH_AND_DEBT'
  | 'LBO_BUYOUT'
  | 'CROSS_BORDER_SPV'
  | 'DEMERGER_SPINOFF'
  | 'REVERSE_MERGER'
  | 'DEFENCE_PACKAGE'
  | 'SPAC_DE_SPAC';

export interface ValuationRangeInput {
  lowCr: number;
  highCr: number;
  method?: string;
}

export interface MAStudioProps {
  mandate: Mandate;
  currentCycle?: number;
  /** Optional valuation range handed off from ValuationStudio. */
  valuationRangeCr?: ValuationRangeInput;
  /** Invoked whenever the player resolves friction events in the simulator. */
  onFrictionResolved?: (result: RespondToFrictionResult) => void;
  /** Invoked when the player files the completed P1 MandateMemo deliverable. */
  onFileDeliverable?: (memo: MandateMemo) => void;
  /** Optional initial active tab override. */
  initialTab?: MaStudioTab;
}

// ---------------------------------------------------------------------------
// 2. Constants & Helpers
// ---------------------------------------------------------------------------

interface DefenceTacticProfile {
  id: Exclude<DefenceTacticId, 'NONE'>;
  name: string;
  costLabel: string;
  costCrFactor: number; // % of target EV
  regulatoryRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  boardApprovalRequired: boolean;
  shareholderVoteNote: string;
  successProbabilityPct: number;
  summary: string;
  indiaNote: string;
}

const DEFENCE_TACTICS: readonly DefenceTacticProfile[] = [
  {
    id: 'POISON_PILL',
    name: 'Poison Pill (Rights Plan)',
    costLabel: 'Low direct (~0.5% EV); dilution risk',
    costCrFactor: 0.005,
    regulatoryRisk: 'HIGH',
    boardApprovalRequired: true,
    shareholderVoteNote: 'Board triggers; SEBI SAST restricts discriminatory dilution',
    successProbabilityPct: 68,
    summary: 'Allows existing shareholders to subscribe to new equity at steep discount once acquirer crosses ownership trigger.',
    indiaNote: 'Heavily constrained under SEBI (SAST) Takeover Code & Companies Act preferential allotment rules.',
  },
  {
    id: 'WHITE_KNIGHT',
    name: 'White Knight',
    costLabel: 'Moderate (~1.5% EV break-fee/advisory)',
    costCrFactor: 0.015,
    regulatoryRisk: 'LOW',
    boardApprovalRequired: true,
    shareholderVoteNote: 'Board-supported competing open offer; shareholder choice',
    successProbabilityPct: 78,
    summary: 'Recruits a friendly strategic or PE bidder to launch a competing offer at a superior valuation and aligned governance.',
    indiaNote: 'Widely permitted under SEBI Reg 20 competing-offer framework; strong fiduciary defensibility.',
  },
  {
    id: 'STAGGERED_BOARD',
    name: 'Staggered / Classified Board',
    costLabel: 'Low (~0.2% EV governance/legal)',
    costCrFactor: 0.002,
    regulatoryRisk: 'MEDIUM',
    boardApprovalRequired: true,
    shareholderVoteNote: 'Requires AoA amendment via special resolution (75%)',
    successProbabilityPct: 55,
    summary: 'Retires only one-third of directors annually so a hostile acquirer cannot replace board control in a single AGM.',
    indiaNote: 'Consistent with Companies Act rotational director rules, though proxy advisors scrutinize entrenchment.',
  },
  {
    id: 'CROWN_JEWEL',
    name: 'Crown Jewel Defence',
    costLabel: 'High (~3.5% EV tax, friction & value loss)',
    costCrFactor: 0.035,
    regulatoryRisk: 'HIGH',
    boardApprovalRequired: true,
    shareholderVoteNote: 'Requires special resolution (Sec 180(1)(a)) & lender consent',
    successProbabilityPct: 62,
    summary: 'Divests or ring-fences the most coveted operating division to make the remaining entity unattractive to the bidder.',
    indiaNote: 'High fiduciary-duty & shareholder-litigation risk if sold below fair market value.',
  },
];

const ASSUMPTION_SOURCE_OPTIONS = [
  'Audited FY Financials & Data Room',
  '10Y Indian G-Sec Yield Curve (Rf)',
  'Damodaran / Industry ERP & Beta',
  'Comparable Listed Peer Multiples',
  'Management 5-Year Business Plan',
  'Independent Fairness Opinion Workpapers',
] as const;

const FRICTION_TYPES: readonly DealFrictionType[] = [
  'DD',
  'APPROVAL',
  'FINANCING',
  'VOTE',
  'INTEGRATION',
];

function readNum(obj: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const val = obj?.[key];
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

function readStr(obj: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const val = obj?.[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : fallback;
}

function fmt(n: number | null | undefined, digits = 2): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtCr(n: number | null | undefined, digits = 1): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return `₹${n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} Cr`;
}

function inferDefaultTab(variant: string, fairnessReq: boolean): MaStudioTab {
  const v = variant.toUpperCase();
  if (v.includes('LBO')) return 'lbo';
  if (v.includes('DEFENCE') || v.includes('DEFENSE')) return 'defence';
  if (fairnessReq && v.includes('REVERSE')) return 'fairness';
  return 'synergy';
}

function inferDefaultStructure(variant: string): DealStructureChoice {
  const v = variant.toUpperCase();
  if (v.includes('LBO')) return 'LBO_BUYOUT';
  if (v.includes('CROSS_BORDER')) return 'CROSS_BORDER_SPV';
  if (v.includes('DEMERGER') || v.includes('SPIN')) return 'DEMERGER_SPINOFF';
  if (v.includes('REVERSE')) return 'REVERSE_MERGER';
  if (v.includes('DEFENCE')) return 'DEFENCE_PACKAGE';
  if (v.includes('SPAC')) return 'SPAC_DE_SPAC';
  if (v.includes('VERTICAL')) return 'CASH_AND_DEBT';
  return 'ALL_STOCK_MERGER';
}

function hasFairnessRequirement(mandate: Mandate): boolean {
  const filings = mandate.dataRoom.regulatoryFilings ?? [];
  const inFilings = filings.some(
    (f) => f.defensibilityStatementRequired === true || String(f.regime ?? '').toLowerCase().includes('fairness')
  );
  const inNotes = (mandate.dataRoom.boardNotes ?? []).some((n) =>
    n.toLowerCase().includes('fairness opinion')
  );
  return inFilings || inNotes || (mandate.type === 'M_A_STRUCTURE' && mandate.client.clientType === 'LISTED_TREASURY');
}

// ---------------------------------------------------------------------------
// 3. Component
// ---------------------------------------------------------------------------

export default function MAStudio({
  mandate,
  currentCycle = 1,
  valuationRangeCr,
  onFrictionResolved,
  onFileDeliverable,
  initialTab,
}: MAStudioProps) {
  const exposures = mandate.dataRoom.exposures;
  const marketData = mandate.dataRoom.marketData;
  const financials = mandate.dataRoom.financials;

  const sector = readStr(exposures, 'underlying', mandate.client.sector || 'Diversified');
  const variant = readStr(exposures, 'variant', readStr(exposures, 'direction', 'HORIZONTAL_MERGER'));
  const notionalCr = readNum(exposures, 'notionalCr', readNum(financials, 'notionalCr', 2500));
  const seedSwapRatio = readNum(marketData, 'spotOrCurrentRate', 0.72);
  const clampedSwap = seedSwapRatio >= 0.05 && seedSwapRatio <= 5 ? seedSwapRatio : 0.72;
  const seedSynergyPct = readNum(marketData, 'forwardOrBenchmarkRate', 6.5);
  const fairnessRequired = useMemo(() => hasFairnessRequirement(mandate), [mandate]);

  const [activeTab, setActiveTab] = useState<MaStudioTab>(
    initialTab ?? inferDefaultTab(variant, fairnessRequired)
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [filedMemo, setFiledMemo] = useState<MandateMemo | null>(null);

  // --- Panel 1: Synergy State ---
  const [acquirerValueCr, setAcquirerValueCr] = useState<number>(Math.round(notionalCr * 1.4));
  const [targetValueCr, setTargetValueCr] = useState<number>(Math.round(notionalCr * 0.6));
  const [synergySources, setSynergySources] = useState<SynergySource[]>([
    { type: 'COST', pvCr: Math.round(notionalCr * (seedSynergyPct / 100) * 0.55) },
    { type: 'REVENUE', pvCr: Math.round(notionalCr * (seedSynergyPct / 100) * 0.3) },
    { type: 'FINANCIAL', pvCr: Math.round(notionalCr * (seedSynergyPct / 100) * 0.15) },
  ]);
  const [integrationCostCr, setIntegrationCostCr] = useState<number>(
    Math.round(notionalCr * (seedSynergyPct / 100) * 0.22)
  );
  const [targetSynSharePct, setTargetSynSharePct] = useState<number>(35);

  // --- Panel 2: Swap Ratio State ---
  const [acqPrice, setAcqPrice] = useState<number>(500);
  const [tgtPrice, setTgtPrice] = useState<number>(Math.round(500 * clampedSwap));
  const [acqEps, setAcqEps] = useState<number>(28);
  const [tgtEps, setTgtEps] = useState<number>(Number((28 * (clampedSwap * 0.92)).toFixed(2)));
  const [acqSharesCr, setAcqSharesCr] = useState<number>(Math.max(1, Math.round((notionalCr * 1.4) / 500)));
  const [tgtSharesCr, setTgtSharesCr] = useState<number>(
    Math.max(1, Math.round((notionalCr * 0.6) / Math.max(50, 500 * clampedSwap)))
  );
  const [chosenSwapRatio, setChosenSwapRatio] = useState<number>(clampedSwap);
  const [swapRangeLow, setSwapRangeLow] = useState<number>(Number((clampedSwap * 0.92).toFixed(2)));
  const [swapRangeHigh, setSwapRangeHigh] = useState<number>(Number((clampedSwap * 1.06).toFixed(2)));

  // --- Panel 3: LBO State ---
  const [lboEntryEvCr, setLboEntryEvCr] = useState<number>(Math.round(notionalCr * 0.8));
  const [lboBankDebtPct, setLboBankDebtPct] = useState<number>(45);
  const [lboSubDebtPct, setLboSubDebtPct] = useState<number>(18);
  const [lboEntryEbitdaCr, setLboEntryEbitdaCr] = useState<number>(Math.round((notionalCr * 0.8) / 9.5));
  const [lboExitEbitdaCr, setLboExitEbitdaCr] = useState<number>(Math.round(((notionalCr * 0.8) / 9.5) * 1.55));
  const [lboExitMultiple, setLboExitMultiple] = useState<number>(10.0);
  const [lboHoldingYears, setLboHoldingYears] = useState<number>(5);
  const [lboDebtPaydownPct, setLboDebtPaydownPct] = useState<number>(50);
  const [lboBankRatePct, setLboBankRatePct] = useState<number>(9.5);
  const [lboSubRatePct, setLboSubRatePct] = useState<number>(13.5);

  // --- Panel 4: Takeover Defence State ---
  const [selectedDefence, setSelectedDefence] = useState<DefenceTacticId>(
    variant.toUpperCase().includes('DEFENCE') ? 'WHITE_KNIGHT' : 'NONE'
  );

  // --- Panel 5: Fairness Opinion State ---
  const [foLowCr, setFoLowCr] = useState<number>(
    valuationRangeCr ? valuationRangeCr.lowCr : Math.round(targetValueCr * 0.92)
  );
  const [foHighCr, setFoHighCr] = useState<number>(
    valuationRangeCr ? valuationRangeCr.highCr : Math.round(targetValueCr * 1.08)
  );
  const [defensibilityStatement, setDefensibilityStatement] = useState<string>('');
  const [selectedSources, setSelectedSources] = useState<string[]>([
    ASSUMPTION_SOURCE_OPTIONS[0],
  ]);
  const [simulateChallenge, setSimulateChallenge] = useState<boolean>(false);

  // --- Panel 6: Deal Friction Simulator State ---
  const [frictionEvents, setFrictionEvents] = useState<DealFrictionEventWithWindow[]>([]);
  const [frictionResponses, setFrictionResponses] = useState<Record<string, string>>({});
  const [frictionActions, setFrictionActions] = useState<Record<string, DealFrictionImpact>>({});
  const [frictionResults, setFrictionResults] = useState<Record<string, RespondToFrictionResult>>({});
  const [workingMandate, setWorkingMandate] = useState<Mandate>(mandate);

  // --- Panel 7: Recommendation State ---
  const [dealStructure, setDealStructure] = useState<DealStructureChoice>(
    inferDefaultStructure(variant)
  );
  const [memoNote, setMemoNote] = useState<string>('');

  // ---------------------------------------------------------------------------
  // 4. Live Engine Calculations
  // ---------------------------------------------------------------------------

  const synergyResult = useMemo(
    () =>
      computeSynergyValuation({
        acquirerValueCr,
        targetValueCr,
        synergySources,
        integrationCostCr,
        targetShareOfSynergyPct: targetSynSharePct,
      }),
    [acquirerValueCr, targetValueCr, synergySources, integrationCostCr, targetSynSharePct]
  );

  const netSynergyForSwap =
    synergyResult.ok && synergyResult.result ? synergyResult.result.netSynergyPv : 0;

  const swapResult = useMemo(
    () =>
      computeSwapRatio({
        acquirerPrice: acqPrice,
        targetPrice: tgtPrice,
        acquirerEps: acqEps,
        targetEps: tgtEps,
        synergiesNetCr: netSynergyForSwap * 0.25, // annualized steady-state contribution proxy
        acquirerSharesCr: acqSharesCr,
        targetSharesCr: tgtSharesCr,
        chosenRatio: chosenSwapRatio,
      }),
    [acqPrice, tgtPrice, acqEps, tgtEps, netSynergyForSwap, acqSharesCr, tgtSharesCr, chosenSwapRatio]
  );

  const lboCalc = useMemo(() => {
    const bankDebtCr = lboEntryEvCr * (lboBankDebtPct / 100);
    const subDebtCr = lboEntryEvCr * (lboSubDebtPct / 100);
    const totalDebtCr = bankDebtCr + subDebtCr;
    const equityPct = Math.max(1, 100 - lboBankDebtPct - lboSubDebtPct);
    const sponsorEquityCr = Math.max(1, lboEntryEvCr * (equityPct / 100));
    const entryMultiple = lboEntryEbitdaCr > 0 ? lboEntryEvCr / lboEntryEbitdaCr : 0;
    const exitEvCr = lboExitEbitdaCr * lboExitMultiple;
    const debtRepaidCr = totalDebtCr * (lboDebtPaydownPct / 100);
    const exitDebtCr = Math.max(0, totalDebtCr - debtRepaidCr);
    const exitEquityCr = Math.max(0, exitEvCr - exitDebtCr);
    const moic = sponsorEquityCr > 0 ? exitEquityCr / sponsorEquityCr : 0;
    const irrPct =
      moic > 0 && lboHoldingYears > 0
        ? (Math.pow(moic, 1 / lboHoldingYears) - 1) * 100
        : -100;

    // Value creation bridge (returns split)
    const ebitdaGrowthGain = (lboExitEbitdaCr - lboEntryEbitdaCr) * entryMultiple;
    const multipleExpansionGain = (lboExitMultiple - entryMultiple) * lboExitEbitdaCr;
    const deleveragingGain = debtRepaidCr;
    const annualCashInterest =
      bankDebtCr * (lboBankRatePct / 100) + subDebtCr * (lboSubRatePct / 100);

    return {
      bankDebtCr,
      subDebtCr,
      totalDebtCr,
      equityPct,
      sponsorEquityCr,
      entryMultiple,
      exitEvCr,
      debtRepaidCr,
      exitDebtCr,
      exitEquityCr,
      moic,
      irrPct,
      ebitdaGrowthGain,
      multipleExpansionGain,
      deleveragingGain,
      annualCashInterest,
      interestCoverage: annualCashInterest > 0 ? lboEntryEbitdaCr / annualCashInterest : 99,
    };
  }, [
    lboEntryEvCr,
    lboBankDebtPct,
    lboSubDebtPct,
    lboEntryEbitdaCr,
    lboExitEbitdaCr,
    lboExitMultiple,
    lboHoldingYears,
    lboDebtPaydownPct,
    lboBankRatePct,
    lboSubRatePct,
  ]);

  const fairnessCheck: FairnessOpinionResult = useMemo(
    () =>
      checkFairnessOpinionLiability(
        workingMandate,
        {
          reportId: `FO-${mandate.mandateId}`,
          defensibilityStatement,
          assumptionSources: selectedSources,
          failedDefenseLater: simulateChallenge,
          includesFairnessOpinion: fairnessRequired,
        },
        { currentCycle }
      ),
    [
      workingMandate,
      mandate.mandateId,
      defensibilityStatement,
      selectedSources,
      simulateChallenge,
      fairnessRequired,
      currentCycle,
    ]
  );

  // ---------------------------------------------------------------------------
  // 5. Friction Simulator Handlers
  // ---------------------------------------------------------------------------

  const handleSimulateFriction = (forceAll: boolean) => {
    const intake = Math.max(1, mandate.deadlineCycle - Math.max(2, mandate.dueInCycles));
    const rolled = rollDealFrictionEvents(workingMandate, mandate.mandateId, currentCycle + (forceAll ? 2 : 0), {
      intakeCycle: intake,
      closingCycle: mandate.deadlineCycle,
      forceRollChance: forceAll ? 1.0 : undefined,
    });

    let nextList = rolled;
    if (forceAll) {
      // Ensure all 5 friction types appear for comprehensive interactive review
      const existingTypes = new Set(rolled.map((e) => e.type));
      const extras: DealFrictionEventWithWindow[] = [];
      for (const ft of FRICTION_TYPES) {
        if (!existingTypes.has(ft)) {
          const sample = rollDealFrictionEvents(
            workingMandate,
            `${mandate.mandateId}-${ft}`,
            ft === 'INTEGRATION'
              ? mandate.deadlineCycle + 2
              : ft === 'VOTE'
                ? mandate.deadlineCycle
                : ft === 'FINANCING'
                  ? Math.max(intake + 1, mandate.deadlineCycle - 1)
                  : ft === 'APPROVAL'
                    ? intake + 4
                    : intake + 2,
            {
              intakeCycle: intake,
              closingCycle: mandate.deadlineCycle,
              alreadyClosed: ft === 'INTEGRATION',
              forceRollChance: 1.0,
            }
          );
          const match = sample.find((s) => s.type === ft);
          if (match) extras.push(match);
        }
      }
      nextList = [...rolled, ...extras];
    }

    setFrictionEvents(nextList);
    setFrictionResults({});
    setNotice(
      nextList.length === 0
        ? 'No friction events fired on this roll (deal risk profile held steady). Try "Force All 5" to stress-test every risk axis.'
        : `${nextList.length} deal friction event(s) fired. Respond to each event to protect deal closing.`
    );
  };

  const handleRespondToFriction = (event: DealFrictionEventWithWindow) => {
    const text = frictionResponses[event.eventId] ?? '';
    const action = frictionActions[event.eventId] ?? event.impactOnDeal;
    const res = respondToFriction(event, text, workingMandate, action, 1);
    setFrictionResults((prev) => ({ ...prev, [event.eventId]: res }));
    setWorkingMandate(res.updatedMandate);
    onFrictionResolved?.(res);
  };

  // ---------------------------------------------------------------------------
  // 6. Rubric & Deliverable Filing
  // ---------------------------------------------------------------------------

  const computeMaRubric = (): {
    qualityScore: number;
    rubricBreakdown: MandateMemoRubricBreakdown;
    clientSatisfactionImpact: number;
  } => {
    // 1. Calculation Accuracy (0–20)
    let calculationAccuracy = 0;
    if (synergyResult.ok) calculationAccuracy += 8;
    if (swapResult.ok) calculationAccuracy += 8;
    if (lboCalc.irrPct > -50 && Number.isFinite(lboCalc.irrPct)) calculationAccuracy += 4;

    // 2. Method Appropriateness (0–20)
    const methodUpper = mandate.hiddenCorrectMethod.toUpperCase();
    let methodAppropriateness = 11;
    if (
      (dealStructure === 'LBO_BUYOUT' && methodUpper.includes('LBO')) ||
      (dealStructure === 'DEFENCE_PACKAGE' && (methodUpper.includes('DEFENCE') || methodUpper.includes('DEFENSE') || methodUpper.includes('WHITE'))) ||
      (dealStructure === 'CROSS_BORDER_SPV' && methodUpper.includes('CROSS_BORDER')) ||
      (dealStructure === 'DEMERGER_SPINOFF' && (methodUpper.includes('DEMERGER') || methodUpper.includes('SPIN'))) ||
      (dealStructure === 'REVERSE_MERGER' && methodUpper.includes('REVERSE')) ||
      (dealStructure === 'SPAC_DE_SPAC' && methodUpper.includes('SPAC')) ||
      (dealStructure === 'ALL_STOCK_MERGER' && (methodUpper.includes('MERGER') || methodUpper.includes('EPS') || methodUpper.includes('SWAP'))) ||
      (dealStructure === 'CASH_AND_DEBT' && (methodUpper.includes('VERTICAL') || methodUpper.includes('CASH') || methodUpper.includes('DEBT')))
    ) {
      methodAppropriateness = 20;
    }

    // 3. Client Fit (0–20)
    let clientFit = 12;
    if (fairnessCheck.liabilityExposure === 'LOW') clientFit += 5;
    else if (fairnessCheck.liabilityExposure === 'HIGH') clientFit -= 4;
    if (variant.toUpperCase().includes('DEFENCE') && selectedDefence !== 'NONE') clientFit += 3;
    else if (!variant.toUpperCase().includes('DEFENCE')) clientFit += 3;
    clientFit = Math.max(0, Math.min(20, clientFit));

    // 4. Recommendation Quality (0–20)
    const resolvedFrictions = Object.values(frictionResults);
    const avgFrictionScore =
      resolvedFrictions.length > 0
        ? resolvedFrictions.reduce((a, r) => a + r.resolutionScore, 0) / resolvedFrictions.length
        : 65;
    let recommendation = Math.round((avgFrictionScore / 100) * 12);
    if (swapRangeLow > 0 && swapRangeHigh >= swapRangeLow) recommendation += 8;
    recommendation = Math.min(20, recommendation);

    // 5. Documentation (0–20)
    let documentation = 0;
    const defWords = defensibilityStatement.trim().length;
    if (selectedSources.length >= 2) documentation += 7;
    if (defWords >= 40) documentation += 7;
    else if (defWords >= 15) documentation += 3;
    if (memoNote.trim().split(/\s+/).filter(Boolean).length >= 15) documentation += 6;
    documentation = Math.min(20, documentation);

    const rubricBreakdown: MandateMemoRubricBreakdown = {
      calculationAccuracy,
      methodAppropriateness,
      clientFit,
      recommendation,
      documentation,
    };
    const qualityScore =
      calculationAccuracy + methodAppropriateness + clientFit + recommendation + documentation;
    const clientSatisfactionImpact =
      qualityScore >= 85 ? 12 : qualityScore >= 70 ? 6 : qualityScore >= 55 ? 0 : -6;

    return { qualityScore, rubricBreakdown, clientSatisfactionImpact };
  };

  const handleFileDeliverable = () => {
    if (filedMemo) return;
    if (fairnessRequired && (defensibilityStatement.trim().length < 20 || selectedSources.length < 2)) {
      setNotice(
        'Fairness opinion is required on this mandate — document defensibility statement & at least 2 assumption sources before filing (or face high indemnity risk).'
      );
      setActiveTab('fairness');
      return;
    }

    const scored = computeMaRubric();
    const memo: MandateMemo = {
      memoId: `MEMO-${mandate.mandateId}-C${currentCycle}`,
      mandateId: mandate.mandateId,
      cycle: currentCycle,
      type: mandate.requiredDeliverable,
      content: {
        dealStructure,
        swapRatioRange: { low: swapRangeLow, high: swapRangeHigh },
        defenceStrategy: selectedDefence,
        synergy: synergyResult.ok ? synergyResult.result : null,
        swap: swapResult.ok ? swapResult.result : null,
        lbo: lboCalc,
        fairnessOpinion: {
          required: fairnessRequired,
          rangeCr: { low: foLowCr, high: foHighCr },
          liabilityExposure: fairnessCheck.liabilityExposure,
          sources: selectedSources,
          defensibilityStatement: defensibilityStatement.trim(),
        },
        frictionResolutions: Object.values(frictionResults).map((r) => ({
          eventId: r.updatedEvent.eventId,
          type: r.updatedEvent.type,
          resolutionScore: r.resolutionScore,
          dealKilled: r.dealKilled,
        })),
        memoNote: memoNote.trim(),
      },
      qualityScore: scored.qualityScore,
      rubricBreakdown: scored.rubricBreakdown,
      clientSatisfactionImpact: scored.clientSatisfactionImpact,
    };

    setFiledMemo(memo);
    setNotice(`M&A deliverable ${memo.memoId} filed (${memo.qualityScore}/100).`);
    onFileDeliverable?.(memo);
  };

  const tabs: Array<{ id: MaStudioTab; label: string; icon: typeof Layers; badge?: string }> = [
    { id: 'synergy', label: 'Synergy', icon: Layers },
    { id: 'swap', label: 'Swap Ratio', icon: ArrowLeftRight },
    { id: 'lbo', label: 'LBO & IRR', icon: TrendingUp },
    { id: 'defence', label: 'Defence', icon: Shield },
    {
      id: 'fairness',
      label: 'Fairness Opinion',
      icon: Scale,
      badge: fairnessRequired ? fairnessCheck.liabilityExposure : undefined,
    },
    {
      id: 'friction',
      label: 'Deal Friction',
      icon: Flame,
      badge: frictionEvents.length > 0 ? `${frictionEvents.length} live` : '5 risks',
    },
    {
      id: 'recommend',
      label: 'Recommendation',
      icon: ClipboardCheck,
      badge: filedMemo ? `${filedMemo.qualityScore}/100` : 'File',
    },
  ];

  // ---------------------------------------------------------------------------
  // 7. Render
  // ---------------------------------------------------------------------------

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-sm">
      {/* Header */}
      <div className="rounded-t-xl border-b border-slate-800 bg-slate-900 px-5 py-4 text-slate-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-300">
              <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-indigo-300 ring-1 ring-indigo-400/30">
                Ch {mandate.chapterTag} · {AFM_CHAPTER_LABELS[mandate.chapterTag]}
              </span>
              <span className="font-mono text-slate-400">{mandate.mandateId}</span>
              <span className="rounded bg-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                {variant.replace(/_/g, ' ')}
              </span>
              {fairnessRequired && (
                <span className="rounded bg-amber-500/25 px-2 py-0.5 text-[10px] font-bold text-amber-200 ring-1 ring-amber-400/30">
                  Fairness Opinion Req
                </span>
              )}
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {mandate.client.name} — M&A & Restructuring Studio
            </h2>
            <p className="text-xs text-slate-300">
              Sector: <span className="text-white">{sector}</span> · Deal Size:{' '}
              <span className="font-mono text-white">{fmtCr(notionalCr, 0)}</span> · Status:{' '}
              <span className="font-semibold text-emerald-300">{workingMandate.status}</span> · Deadline:{' '}
              <span className="font-mono text-white">Cycle {workingMandate.deadlineCycle}</span>
            </p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-right">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Indemnity Risk</div>
            <div
              className={`mt-0.5 font-mono text-sm font-bold ${
                fairnessCheck.liabilityExposure === 'HIGH'
                  ? 'text-rose-400'
                  : fairnessCheck.liabilityExposure === 'MEDIUM'
                    ? 'text-amber-300'
                    : 'text-emerald-400'
              }`}
            >
              {fairnessCheck.liabilityExposure}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive ? 'bg-slate-900 text-white' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900">
          <div className="flex items-center gap-2 font-medium">
            {filedMemo ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            )}
            <span>{notice}</span>
          </div>
          <button type="button" onClick={() => setNotice(null)} className="text-amber-700 underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="p-5">
        {/* ================================================================= */}
        {/* TAB 1: SYNERGY                                                    */}
        {/* ================================================================= */}
        {activeTab === 'synergy' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Standalone Values & Synergy Sources (PV)
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setSynergySources((prev) => [...prev, { type: 'COST', pvCr: 25 }])
                  }
                  className="inline-flex items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-medium hover:bg-slate-100"
                >
                  <Plus className="h-3 w-3" /> Add Source
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Acquirer Standalone (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={acquirerValueCr}
                    onChange={(e) => setAcquirerValueCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Target Standalone (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={targetValueCr}
                    onChange={(e) => setTargetValueCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
              </div>

              <div className="mt-4 space-y-2 text-xs">
                {synergySources.map((src, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <select
                      value={src.type}
                      onChange={(e) =>
                        setSynergySources((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, type: e.target.value } : row))
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-medium"
                    >
                      <option value="COST">COST Synergy</option>
                      <option value="REVENUE">REVENUE Synergy</option>
                      <option value="FINANCIAL">FINANCIAL / Tax</option>
                    </select>
                    <input
                      type="number"
                      step="5"
                      value={src.pvCr}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setSynergySources((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, pvCr: v } : row))
                        );
                      }}
                      className="flex-1 rounded border border-slate-300 px-2.5 py-1.5 text-right font-mono"
                    />
                    <span className="text-slate-400">Cr</span>
                    <button
                      type="button"
                      disabled={synergySources.length <= 1}
                      onClick={() =>
                        setSynergySources((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-slate-400 hover:text-rose-600 disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Integration Cost PV (₹ Cr)</span>
                  <input
                    type="number"
                    min="0"
                    step="5"
                    value={integrationCostCr}
                    onChange={(e) => setIntegrationCostCr(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="flex justify-between text-slate-500">
                    <span>Target Share of Synergy</span>
                    <span className="font-mono font-semibold">{targetSynSharePct}%</span>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={targetSynSharePct}
                    onChange={(e) => setTargetSynSharePct(Number(e.target.value))}
                    className="mt-2.5 w-full accent-slate-900"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Net Synergy & Value Allocation
              </h3>
              {synergyResult.ok && synergyResult.result ? (
                <>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="text-slate-500">Gross Synergy PV</div>
                      <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                        {fmtCr(synergyResult.result.grossSynergyPv, 1)}
                      </div>
                    </div>
                    <div
                      className={`rounded-lg border p-3 ${
                        synergyResult.result.netSynergyPv >= 0
                          ? 'border-emerald-200 bg-emerald-50'
                          : 'border-rose-200 bg-rose-50'
                      }`}
                    >
                      <div className="text-slate-600">Net Synergy PV</div>
                      <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                        {fmtCr(synergyResult.result.netSynergyPv, 1)}
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-900 p-3 text-white sm:col-span-1 col-span-2">
                      <div className="text-slate-300">Combined Value</div>
                      <div className="mt-1 font-mono text-lg font-bold">
                        {fmtCr(synergyResult.result.combinedValue, 1)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          {
                            party: 'Acquirer',
                            standalone: acquirerValueCr,
                            implied: Number(
                              synergyResult.result.shareSplitEstimate.acquirerImpliedValueCr.toFixed(1)
                            ),
                          },
                          {
                            party: 'Target',
                            standalone: targetValueCr,
                            implied: Number(
                              synergyResult.result.shareSplitEstimate.targetImpliedValueCr.toFixed(1)
                            ),
                          },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="party" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip
                          formatter={(val: unknown) =>
                            typeof val === 'number' ? fmtCr(val, 1) : String(val)
                          }
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Bar dataKey="standalone" name="Standalone (₹ Cr)" fill="#64748b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="implied" name="Post-Synergy Implied (₹ Cr)" fill="#0f172a" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-2 rounded bg-slate-50 p-2.5 text-xs font-mono text-slate-700 border border-slate-200">
                    Acquirer Share:{' '}
                    <strong>{synergyResult.result.shareSplitEstimate.acquirerSharePct.toFixed(1)}%</strong>{' '}
                    ({fmtCr(synergyResult.result.shareSplitEstimate.acquirerImpliedValueCr, 1)}) · Target
                    Share:{' '}
                    <strong>{synergyResult.result.shareSplitEstimate.targetSharePct.toFixed(1)}%</strong>{' '}
                    ({fmtCr(synergyResult.result.shareSplitEstimate.targetImpliedValueCr, 1)})
                  </div>

                  <ul className="mt-3 space-y-0.5 font-mono text-[11px] text-slate-600">
                    {synergyResult.workingNotes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3 text-xs text-rose-700">{synergyResult.error}</p>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: SWAP RATIO                                                 */}
        {/* ================================================================= */}
        {activeTab === 'swap' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Exchange Ratio Inputs
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Acquirer MPS (₹)</span>
                  <input
                    type="number"
                    min="1"
                    value={acqPrice}
                    onChange={(e) => setAcqPrice(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Target MPS (₹)</span>
                  <input
                    type="number"
                    min="1"
                    value={tgtPrice}
                    onChange={(e) => setTgtPrice(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Acquirer EPS (₹)</span>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={acqEps}
                    onChange={(e) => setAcqEps(Math.max(0.5, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Target EPS (₹)</span>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={tgtEps}
                    onChange={(e) => setTgtEps(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Acquirer Shares (Cr)</span>
                  <input
                    type="number"
                    min="0.1"
                    step="0.5"
                    value={acqSharesCr}
                    onChange={(e) => setAcqSharesCr(Math.max(0.1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Target Shares (Cr)</span>
                  <input
                    type="number"
                    min="0.1"
                    step="0.5"
                    value={tgtSharesCr}
                    onChange={(e) => setTgtSharesCr(Math.max(0.1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="col-span-2 block">
                  <span className="flex justify-between text-slate-500">
                    <span>Proposed Swap Ratio (Acq shares per 1 Tgt)</span>
                    <span className="font-mono font-bold text-slate-900">
                      {chosenSwapRatio.toFixed(3)}:1
                    </span>
                  </span>
                  <input
                    type="range"
                    min="0.1"
                    max="2.5"
                    step="0.01"
                    value={chosenSwapRatio}
                    onChange={(e) => setChosenSwapRatio(Number(e.target.value))}
                    className="mt-2 w-full accent-slate-900"
                  />
                </label>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Rec Range Low (:1)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={swapRangeLow}
                    onChange={(e) => setSwapRangeLow(Math.max(0.01, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Rec Range High (:1)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={swapRangeHigh}
                    onChange={(e) => setSwapRangeHigh(Math.max(0.01, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Swap Ratio Benchmarks & EPS Accretion / Dilution
              </h3>
              {swapResult.ok && swapResult.result ? (
                <>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="text-slate-500">EPS-Based Ratio</div>
                      <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {swapResult.result.epsBasedRatio.toFixed(4)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <div className="text-slate-500">MPS-Based Ratio</div>
                      <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {swapResult.result.mpsBasedRatio.toFixed(4)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-3">
                      <div className="text-indigo-700">Synergy-Adj Max</div>
                      <div className="mt-1 font-mono text-xl font-bold text-indigo-900">
                        {swapResult.result.synergyAdjustedRatio.toFixed(4)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <div className="text-slate-500">Pro-Forma EPS</div>
                      <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                        ₹{fmt(swapResult.result.proFormaEps, 2)}
                      </div>
                    </div>
                    <div
                      className={`rounded-lg border p-3 sm:col-span-2 ${
                        swapResult.result.accretionDilutionPct >= 0
                          ? 'border-emerald-200 bg-emerald-50'
                          : 'border-rose-200 bg-rose-50'
                      }`}
                    >
                      <div className="text-slate-600">Accretion / Dilution per Acquirer Share</div>
                      <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {swapResult.result.proFormaEps - acqEps >= 0 ? '+' : ''}₹
                        {fmt(swapResult.result.proFormaEps - acqEps, 2)} (
                        {swapResult.result.accretionDilutionPct >= 0 ? '+' : ''}
                        {swapResult.result.accretionDilutionPct.toFixed(2)}%){' '}
                        <span className="text-xs font-semibold uppercase">
                          {swapResult.result.accretionDilutionPct >= 0 ? 'Accretive' : 'Dilutive'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        const lo = Math.min(swapResult.result!.epsBasedRatio, swapResult.result!.mpsBasedRatio);
                        const hi = Math.max(swapResult.result!.epsBasedRatio, swapResult.result!.synergyAdjustedRatio);
                        setSwapRangeLow(Number(lo.toFixed(2)));
                        setSwapRangeHigh(Number(hi.toFixed(2)));
                      }}
                      className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-medium hover:bg-slate-100"
                    >
                      Set Recommended Range from Benchmarks
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-600">
                    {swapResult.workingNotes.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3 text-xs text-rose-700">{swapResult.error}</p>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: LBO & IRR                                                  */}
        {/* ================================================================= */}
        {activeTab === 'lbo' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                LBO Entry, Debt Structure & Exit Assumptions
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Entry EV (₹ Cr)</span>
                  <input
                    type="number"
                    min="10"
                    step="25"
                    value={lboEntryEvCr}
                    onChange={(e) => setLboEntryEvCr(Math.max(10, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Holding Period (Yrs)</span>
                  <input
                    type="number"
                    min="2"
                    max="10"
                    value={lboHoldingYears}
                    onChange={(e) => setLboHoldingYears(Math.max(2, Math.min(10, Number(e.target.value))))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Bank Debt (% EV)</span>
                  <input
                    type="number"
                    min="0"
                    max="70"
                    value={lboBankDebtPct}
                    onChange={(e) => setLboBankDebtPct(Math.max(0, Math.min(70, Number(e.target.value))))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Sub / Mezz Debt (% EV)</span>
                  <input
                    type="number"
                    min="0"
                    max="40"
                    value={lboSubDebtPct}
                    onChange={(e) => setLboSubDebtPct(Math.max(0, Math.min(40, Number(e.target.value))))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Bank Rate (%)</span>
                  <input
                    type="number"
                    step="0.25"
                    value={lboBankRatePct}
                    onChange={(e) => setLboBankRatePct(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Sub Debt Rate (%)</span>
                  <input
                    type="number"
                    step="0.25"
                    value={lboSubRatePct}
                    onChange={(e) => setLboSubRatePct(Number(e.target.value))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Entry EBITDA (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={lboEntryEbitdaCr}
                    onChange={(e) => setLboEntryEbitdaCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Exit EBITDA (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={lboExitEbitdaCr}
                    onChange={(e) => setLboExitEbitdaCr(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Exit Multiple (×)</span>
                  <input
                    type="number"
                    step="0.25"
                    min="1"
                    value={lboExitMultiple}
                    onChange={(e) => setLboExitMultiple(Math.max(1, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Debt Paydown (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={lboDebtPaydownPct}
                    onChange={(e) => setLboDebtPaydownPct(Math.max(0, Math.min(100, Number(e.target.value))))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
              </div>
              <div className="mt-3 rounded bg-slate-50 p-2.5 font-mono text-[11px] text-slate-700 border border-slate-200">
                Bank: {fmtCr(lboCalc.bankDebtCr, 0)} · Sub: {fmtCr(lboCalc.subDebtCr, 0)} · Sponsor Eq:{' '}
                <strong>{fmtCr(lboCalc.sponsorEquityCr, 0)}</strong> ({lboCalc.equityPct.toFixed(0)}%)
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Sponsor IRR, MOIC & Returns Split
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
                <div className={`rounded-lg border p-3 ${lboCalc.irrPct >= 20 ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
                  <div className="text-slate-600">Sponsor IRR</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {lboCalc.irrPct.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">MOIC</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {lboCalc.moic.toFixed(2)}×
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Exit Equity</div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {fmtCr(lboCalc.exitEquityCr, 0)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-slate-500">Interest Cov (Y1)</div>
                  <div className={`mt-1 font-mono text-xl font-bold ${lboCalc.interestCoverage >= 2 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {lboCalc.interestCoverage.toFixed(2)}×
                  </div>
                </div>
              </div>

              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { driver: 'EBITDA Growth', gainCr: Number(lboCalc.ebitdaGrowthGain.toFixed(1)) },
                      { driver: 'Multiple Exp.', gainCr: Number(lboCalc.multipleExpansionGain.toFixed(1)) },
                      { driver: 'Deleveraging', gainCr: Number(lboCalc.deleveragingGain.toFixed(1)) },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="driver" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <ReferenceLine y={0} stroke="#64748b" />
                    <Tooltip formatter={(val: unknown) => (typeof val === 'number' ? fmtCr(val, 1) : String(val))} />
                    <Bar dataKey="gainCr" name="Equity Value Driver (₹ Cr)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-[11px] text-slate-500">
                Entry {lboCalc.entryMultiple.toFixed(1)}× EBITDA → Exit {lboExitMultiple.toFixed(1)}× EBITDA · Exit EV {fmtCr(lboCalc.exitEvCr, 0)} less Exit Debt {fmtCr(lboCalc.exitDebtCr, 0)}.
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: TAKEOVER DEFENCE                                           */}
        {/* ================================================================= */}
        {activeTab === 'defence' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Takeover Defence Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Select a recommended defensive tactic (or N/A for friendly transactions).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDefence('NONE')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  selectedDefence === 'NONE'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                N/A (Friendly Deal)
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {DEFENCE_TACTICS.map((tactic) => {
                const isSelected = selectedDefence === tactic.id;
                const estCostCr = targetValueCr * tactic.costCrFactor;
                return (
                  <button
                    key={tactic.id}
                    type="button"
                    onClick={() => setSelectedDefence(tactic.id)}
                    className={`rounded-lg border p-4 text-left transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/30'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <Gavel className="h-4 w-4 text-indigo-600" />
                          <span>{tactic.name}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{tactic.summary}</p>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tactic.successProbabilityPct}% win
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-2.5 text-[11px]">
                      <div>
                        <span className="text-slate-500">Est. Cost:</span>{' '}
                        <span className="font-mono font-semibold text-slate-800">
                          ~{fmtCr(estCostCr, 1)}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Reg Risk:</span>{' '}
                        <span
                          className={`font-bold ${
                            tactic.regulatoryRisk === 'HIGH'
                              ? 'text-rose-700'
                              : tactic.regulatoryRisk === 'MEDIUM'
                                ? 'text-amber-700'
                                : 'text-emerald-700'
                          }`}
                        >
                          {tactic.regulatoryRisk}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Board Approval:</span>{' '}
                        <span className="font-semibold text-slate-800">
                          {tactic.boardApprovalRequired ? 'Required' : 'No'}
                        </span>
                      </div>
                      <div className="truncate text-slate-600">{tactic.shareholderVoteNote}</div>
                    </div>
                    <p className="mt-2 rounded bg-slate-100 px-2.5 py-1.5 text-[11px] text-slate-700">
                      <strong>India Context:</strong> {tactic.indiaNote}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: FAIRNESS OPINION                                           */}
        {/* ================================================================= */}
        {activeTab === 'fairness' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Fairness Opinion & Defensibility Statement
                  </h3>
                  <p className="text-xs text-slate-500">
                    {fairnessRequired
                      ? 'MANDATORY on this mandate — document sources and rationale to avoid indemnity claim exposure.'
                      : 'Optional advisory protection for board reliance.'}
                  </p>
                </div>
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-bold uppercase ${
                    fairnessCheck.liabilityExposure === 'HIGH'
                      ? 'bg-rose-100 text-rose-800'
                      : fairnessCheck.liabilityExposure === 'MEDIUM'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {fairnessCheck.liabilityExposure} Liability
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-500">Valuation Range Low (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={foLowCr}
                    onChange={(e) => setFoLowCr(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-500">Valuation Range High (₹ Cr)</span>
                  <input
                    type="number"
                    min="1"
                    value={foHighCr}
                    onChange={(e) => setFoHighCr(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono"
                  />
                </label>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-700">
                  Verified Assumption Sources ({selectedSources.length} selected — min 2 required)
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {ASSUMPTION_SOURCE_OPTIONS.map((source) => {
                    const checked = selectedSources.includes(source);
                    return (
                      <label
                        key={source}
                        className={`flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-2 text-xs ${
                          checked
                            ? 'border-slate-900 bg-slate-50 font-medium text-slate-900'
                            : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedSources((prev) =>
                              prev.includes(source)
                                ? prev.filter((s) => s !== source)
                                : [...prev, source]
                            )
                          }
                          className="accent-slate-900"
                        />
                        <span>{source}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <label className="block text-xs">
                <span className="flex justify-between font-semibold text-slate-700">
                  <span>Defensibility Statement (min 40 chars)</span>
                  <span className="font-mono font-normal text-slate-500">
                    {defensibilityStatement.trim().length} chars
                  </span>
                </span>
                <textarea
                  rows={5}
                  value={defensibilityStatement}
                  onChange={(e) => setDefensibilityStatement(e.target.value)}
                  placeholder="Document how the valuation range was triangulated across DCF, peers, and precedent deals; disclose scope limitations, management reliance, and key sensitivity boundaries..."
                  className="mt-1.5 w-full rounded-md border border-slate-300 p-3 text-xs leading-relaxed focus:border-slate-900 focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <ShieldAlert className="h-4 w-4 text-slate-700" />
                  <span>Indemnity Liability Assessment</span>
                </div>
                <p className="mt-2 text-xs text-slate-700">{fairnessCheck.reason}</p>

                <label className="mt-4 flex cursor-pointer items-center gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <input
                    type="checkbox"
                    checked={simulateChallenge}
                    onChange={(e) => setSimulateChallenge(e.target.checked)}
                    className="accent-amber-700"
                  />
                  <span>Simulate later shareholder litigation challenge</span>
                </label>

                {fairnessCheck.indemnityFailureEvent && (
                  <div className="mt-3 rounded-md border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                    <div className="font-bold">
                      {fairnessCheck.indemnityFailureEvent.type} Triggered
                    </div>
                    <p className="mt-1">{fairnessCheck.indemnityFailureEvent.immediateEffect}</p>
                    <p className="mt-1 text-[11px] text-rose-700">
                      Recovery: {fairnessCheck.indemnityFailureEvent.recoveryPath}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 6: DEAL FRICTION SIMULATOR                                    */}
        {/* ================================================================= */}
        {activeTab === 'friction' && (
          <div className="space-y-4">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Deal Friction Profile (5 Risk Axes)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Probabilities sourced from mandate execution profile. Respond directly to each fired event.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleSimulateFriction(false)}
                    className="rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Roll Cycle Friction
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateFriction(true)}
                    className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Force All 5 Axes
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5 text-xs">
                {(
                  [
                    ['DD', mandate.dealFrictionProfile.ddRisk],
                    ['APPROVAL', mandate.dealFrictionProfile.approvalRisk],
                    ['FINANCING', mandate.dealFrictionProfile.financingRisk],
                    ['VOTE', mandate.dealFrictionProfile.voteRisk],
                    ['INTEGRATION', mandate.dealFrictionProfile.integrationRisk],
                  ] as const
                ).map(([label, prob]) => (
                  <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
                    <div className="text-[11px] font-semibold uppercase text-slate-500">{label}</div>
                    <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                      {(prob * 100).toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {frictionEvents.length > 0 && (
              <div className="space-y-3">
                {frictionEvents.map((ev) => {
                  const res = frictionResults[ev.eventId];
                  const action = frictionActions[ev.eventId] ?? ev.impactOnDeal;
                  return (
                    <div
                      key={ev.eventId}
                      className="rounded-lg border border-slate-200 bg-white p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-rose-100 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-800">
                            {ev.type}
                          </span>
                          <span className="font-mono text-slate-400">
                            Default Impact: {ev.impactOnDeal} · Due Cycle {ev.responseDeadlineCycle}
                          </span>
                        </div>
                        {res && (
                          <span
                            className={`rounded px-2 py-0.5 font-mono font-bold ${
                              res.dealKilled
                                ? 'bg-rose-600 text-white'
                                : 'bg-emerald-600 text-white'
                            }`}
                          >
                            {res.dealKilled ? 'DEAL KILLED' : `SCORE ${res.resolutionScore}/100`}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-medium text-slate-900">{ev.found}</p>
                      <div className="mt-1 text-[11px] text-slate-500">
                        Key terms: <span className="font-mono">{ev.findingKeywords.join(', ')}</span>
                      </div>

                      {!res ? (
                        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                          <select
                            value={action}
                            onChange={(e) =>
                              setFrictionActions((prev) => ({
                                ...prev,
                                [ev.eventId]: e.target.value as DealFrictionImpact,
                              }))
                            }
                            className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-medium"
                          >
                            <option value="RENEGOTIATE">RENEGOTIATE</option>
                            <option value="DELAY">DELAY</option>
                            <option value="KILL">KILL</option>
                          </select>
                          <input
                            type="text"
                            value={frictionResponses[ev.eventId] ?? ''}
                            onChange={(e) =>
                              setFrictionResponses((prev) => ({
                                ...prev,
                                [ev.eventId]: e.target.value,
                              }))
                            }
                            placeholder="Write substantive mitigation referencing finding keywords & numeric terms..."
                            className="flex-1 rounded border border-slate-300 px-3 py-1.5"
                          />
                          <button
                            type="button"
                            onClick={() => handleRespondToFriction(ev)}
                            className="rounded bg-slate-900 px-4 py-1.5 font-semibold text-white hover:bg-slate-800"
                          >
                            Respond
                          </button>
                        </div>
                      ) : (
                        <div className="mt-3 rounded border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-700">
                          <div>{res.feedback}</div>
                          <div className="mt-1 font-mono text-slate-500">
                            Rep {res.reputationDelta >= 0 ? `+${res.reputationDelta}` : res.reputationDelta} ·
                            Sat {res.clientSatisfactionDelta >= 0 ? `+${res.clientSatisfactionDelta}` : res.clientSatisfactionDelta} ·
                            Ext +{res.deadlineExtendedByCycles} cycle(s)
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 7: RECOMMENDATION & FILING                                    */}
        {/* ================================================================= */}
        {activeTab === 'recommend' && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 lg:col-span-7">
              <h3 className="text-sm font-bold text-slate-900">
                Final M&A Recommendation & Deliverable Filing
              </h3>

              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <label className="block">
                  <span className="font-semibold text-slate-700">Deal Structure</span>
                  <select
                    value={dealStructure}
                    disabled={Boolean(filedMemo)}
                    onChange={(e) => setDealStructure(e.target.value as DealStructureChoice)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-medium disabled:bg-slate-100"
                  >
                    <option value="ALL_STOCK_MERGER">All-Stock Merger</option>
                    <option value="CASH_AND_DEBT">Cash & Debt Acquisition</option>
                    <option value="LBO_BUYOUT">Leveraged Buyout (LBO)</option>
                    <option value="CROSS_BORDER_SPV">Cross-Border SPV / FEMA Structure</option>
                    <option value="DEMERGER_SPINOFF">Demerger / Spin-off</option>
                    <option value="REVERSE_MERGER">Reverse Merger</option>
                    <option value="DEFENCE_PACKAGE">Takeover Defence Package</option>
                    <option value="SPAC_DE_SPAC">SPAC / De-SPAC</option>
                  </select>
                </label>

                <label className="block">
                  <span className="font-semibold text-slate-700">Defence Strategy</span>
                  <select
                    value={selectedDefence}
                    disabled={Boolean(filedMemo)}
                    onChange={(e) => setSelectedDefence(e.target.value as DefenceTacticId)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-medium disabled:bg-slate-100"
                  >
                    <option value="NONE">Not Applicable (Friendly)</option>
                    <option value="WHITE_KNIGHT">White Knight</option>
                    <option value="POISON_PILL">Poison Pill</option>
                    <option value="STAGGERED_BOARD">Staggered Board</option>
                    <option value="CROWN_JEWEL">Crown Jewel Defence</option>
                  </select>
                </label>

                <label className="block">
                  <span className="font-semibold text-slate-700">Swap Ratio Low (:1)</span>
                  <input
                    type="number"
                    step="0.01"
                    disabled={Boolean(filedMemo)}
                    value={swapRangeLow}
                    onChange={(e) => setSwapRangeLow(Math.max(0.01, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono disabled:bg-slate-100"
                  />
                </label>
                <label className="block">
                  <span className="font-semibold text-slate-700">Swap Ratio High (:1)</span>
                  <input
                    type="number"
                    step="0.01"
                    disabled={Boolean(filedMemo)}
                    value={swapRangeHigh}
                    onChange={(e) => setSwapRangeHigh(Math.max(0.01, Number(e.target.value)))}
                    className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 font-mono disabled:bg-slate-100"
                  />
                </label>
              </div>

              <label className="block text-xs">
                <span className="font-semibold text-slate-700">Board Executive Summary</span>
                <textarea
                  rows={5}
                  disabled={Boolean(filedMemo)}
                  value={memoNote}
                  onChange={(e) => setMemoNote(e.target.value)}
                  placeholder="Summarize net synergies, swap ratio fairness, regulatory remedies (CCI/SEBI/FEMA), financing covenants, and post-close integration milestones..."
                  className="mt-1 w-full rounded-md border border-slate-300 p-3 text-xs leading-relaxed disabled:bg-slate-100"
                />
              </label>

              <button
                type="button"
                disabled={Boolean(filedMemo)}
                onClick={handleFileDeliverable}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:bg-emerald-600"
              >
                <FileCheck2 className="h-4 w-4" />
                {filedMemo ? 'Deliverable Filed (MandateMemo)' : 'File Deliverable (MandateMemo)'}
              </button>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {!filedMemo ? (
                <div className="rounded-lg border border-slate-200 bg-white p-5 text-xs">
                  <div className="font-bold uppercase tracking-wider text-slate-600">
                    Filing Checklist
                  </div>
                  <ul className="mt-3 space-y-2">
                    {[
                      { ok: synergyResult.ok, label: 'Synergy PV & allocation computed' },
                      { ok: swapResult.ok, label: 'Swap ratio & EPS accretion modeled' },
                      {
                        ok: !fairnessRequired || fairnessCheck.liabilityExposure === 'LOW',
                        label: fairnessRequired
                          ? 'Fairness opinion defensibility complete (LOW liability)'
                          : 'No mandatory fairness opinion required',
                      },
                      {
                        ok: memoNote.trim().split(/\s+/).filter(Boolean).length >= 15,
                        label: 'Board summary written (15+ words)',
                      },
                    ].map((row, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full font-bold ${
                            row.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {row.ok ? '✓' : '•'}
                        </span>
                        <span className={row.ok ? 'font-medium text-slate-900' : 'text-slate-500'}>
                          {row.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="rounded-lg border border-emerald-200 bg-white p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-emerald-700">
                        {filedMemo.memoId}
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {dealStructure.replace(/_/g, ' ')}
                      </div>
                    </div>
                    <div className="font-mono text-3xl font-bold text-slate-900">
                      {filedMemo.qualityScore}
                      <span className="text-sm font-normal text-slate-400">/100</span>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    {(
                      [
                        ['Calculation Accuracy', filedMemo.rubricBreakdown.calculationAccuracy],
                        ['Method Appropriateness', filedMemo.rubricBreakdown.methodAppropriateness],
                        ['Client Fit & Liability', filedMemo.rubricBreakdown.clientFit],
                        ['Recommendation & Friction', filedMemo.rubricBreakdown.recommendation],
                        ['Documentation', filedMemo.rubricBreakdown.documentation],
                      ] as const
                    ).map(([label, score]) => (
                      <div
                        key={label}
                        className="flex justify-between rounded bg-slate-50 px-3 py-2 border border-slate-100"
                      >
                        <span>{label}</span>
                        <span className="font-mono font-bold">{score}/20</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-lg bg-slate-900 p-3.5 text-xs text-slate-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      Benchmark Method & Rationale
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-emerald-300">
                      {mandate.hiddenCorrectMethod}
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-200">
                      {mandate.hiddenCorrectRecommendation}
                    </p>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {mandate.hiddenMethodRationale}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
