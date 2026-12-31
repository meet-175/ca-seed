/**
 * Corporate Action Workbench (`fmInter`).
 *
 * Implements all 8 capital allocation actions with strict analytical gates:
 *   1. INVEST              — Minimum evidence gate + sizing + optional credit line + post-trade risk preview
 *   2. STAY                — Quick thesis-intact confirmation for performing holdings
 *   3. HOLD                — Locked Active Hold Memo (turnaround) with live 6-axis validation & runway math
 *   4. AVERAGE_DOWN        — Requires fresh Hold Memo & exposure cap; flags sunk-cost penalty otherwise
 *   5. DIVEST              — Market-impact slippage, 2-cycle stagger flag, STCG/LTCG tax, realised IRR
 *   6. MERGE               — Level-gated (L5+) with swap ratio, synergy & valuation justification
 *   7. DISSOLVE            — Level-gated (L6+) with liquidation waterfall recovery math
 *   8. STRATEGIC_ALLIANCE  — Level-gated (L4+) with partner terms & margin/ROE rationale
 *
 * Zero hidden spoiler fields are rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import type {
  CareerLevel,
  CompanyRecord,
  CorporateActionType,
  HoldMemo,
  HoldMilestone,
  PlayerDeskState,
  PortfolioPosition,
} from '../../types/fmInter/core';
import {
  checkMinimumEvidenceGate,
  type FiledEvidenceIndicator,
} from './engine/evidenceAndMessyDataEngine';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
} from './engine/careerStore';
import {
  MONTHS_PER_CYCLE,
  computeAfterTaxExitComparison,
  computeRunwayMonths,
  validateAverageDown,
  validateHoldMemo,
  type AverageDownValidationResult,
  type HoldMemoValidationResult,
} from './engine/holdMemoEngine';
import {
  computeExitExecution,
  computeMarketImpact,
  computePortfolioRiskReport,
} from './engine/macroAndPortfolioEngine';
import { checkDisclosureObligation } from './engine/disclosureEngine';

// ---------------------------------------------------------------------------
// Public Types
// ---------------------------------------------------------------------------

export const ACTION_LEVEL_GATES: Readonly<Record<CorporateActionType, CareerLevel>> = {
  INVEST: 1,
  STAY: 1,
  HOLD: 2,
  AVERAGE_DOWN: 3,
  DIVEST: 1,
  STRATEGIC_ALLIANCE: 4,
  MERGE: 5,
  DISSOLVE: 6,
};

export interface CorporateActionExecutionPayload {
  action: CorporateActionType;
  companyId: string;
  cycle: number;
  amountCr: number;
  borrowedCr: number;
  allocationPct: number;
  note: string;
  bypassedEvidenceGate?: boolean;
  reputationPenalty: number;
  cleanBookPenalty: number;
  sunkCostBiasPenalty: number;
  holdMemo?: HoldMemo;
  holdMemoValidation?: HoldMemoValidationResult;
  averageDownValidation?: AverageDownValidationResult;
  divestSummary?: {
    exitFractionPct: number;
    grossProceedsCr: number;
    impactCostCr: number;
    taxCr: number;
    netAfterTaxProceedsCr: number;
    realisedIrrPct: number;
    requiresStaggeredExit: boolean;
  };
  /** Estimated market impact slippage cost incurred on entry (INR Cr). */
  marketImpactCostCr?: number;
  /** Optional personal co-investment amount committed alongside trade (INR Cr). */
  personalCoInvestCr?: number;
  /** True if player opted to file the required SEBI stake disclosure. */
  disclosureFiled?: boolean;
  /** Incremental stake added this FY (% of market cap). */
  fyStakeAddedPct?: number;
  specialActionDetails?: Record<string, string | number>;
}

export interface CorporateActionWorkbenchProps {
  company: CompanyRecord;
  currentCycle: number;
  careerLevel: CareerLevel;
  capitalPoolCr: number;
  cashCr: number;
  borrowingLineCr: number;
  borrowedAmountCr: number;
  borrowingCostPct: number;
  marketBenchmarkReturnPct?: number;
  holding?: PortfolioPosition;
  portfolio: readonly PortfolioPosition[];
  companiesMap: Readonly<Record<string, CompanyRecord>>;
  filedEvidence: readonly FiledEvidenceIndicator[];
  defaultAction?: CorporateActionType;
  actionSlotsRemaining?: number;
  personalNetWorthCr?: number;
  personalCoInvestPct?: number;
  deskState?: PlayerDeskState;
  onExecuteAction: (payload: CorporateActionExecutionPayload) => void;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const ALL_ACTIONS: ReadonlyArray<{ type: CorporateActionType; label: string }> = [
  { type: 'INVEST', label: 'Invest' },
  { type: 'STAY', label: 'Stay' },
  { type: 'HOLD', label: 'Hold (Turnaround)' },
  { type: 'AVERAGE_DOWN', label: 'Average Down' },
  { type: 'DIVEST', label: 'Divest' },
  { type: 'STRATEGIC_ALLIANCE', label: 'Alliance' },
  { type: 'MERGE', label: 'Merge' },
  { type: 'DISSOLVE', label: 'Dissolve' },
];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function fmtInr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return 'N/A';
  return `₹${n.toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

function computeAnnualisedIrrPct(
  investedCr: number,
  afterTaxProceedsCr: number,
  holdingMonths: number
): number {
  if (investedCr <= 0 || afterTaxProceedsCr <= 0) return -100;
  const years = Math.max(0.25, holdingMonths / 12);
  return round2((Math.pow(afterTaxProceedsCr / investedCr, 1 / years) - 1) * 100);
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const CorporateActionWorkbench: React.FC<CorporateActionWorkbenchProps> = ({
  company,
  currentCycle,
  careerLevel,
  capitalPoolCr,
  cashCr,
  borrowingLineCr,
  borrowedAmountCr,
  borrowingCostPct,
  marketBenchmarkReturnPct = 11.5,
  holding,
  portfolio,
  companiesMap,
  filedEvidence,
  defaultAction,
  actionSlotsRemaining = DEFAULT_ACTION_SLOTS_PER_CYCLE,
  personalNetWorthCr = 0,
  personalCoInvestPct = 5,
  deskState,
  onExecuteAction,
}) => {
  const [selectedAction, setSelectedAction] = useState<CorporateActionType>(
    defaultAction ?? (holding ? 'STAY' : 'INVEST')
  );
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const latest = company.financials3Y[2];
  const currentPrice = latest.sharePrice;
  const availableCreditCr = Math.max(0, borrowingLineCr - borrowedAmountCr);

  // --- Evidence Gate ---
  const evidenceGate = useMemo(
    () => checkMinimumEvidenceGate(filedEvidence),
    [filedEvidence]
  );

  // --- 1. INVEST state ---
  const [investPct, setInvestPct] = useState(8);
  const [borrowForTradeCr, setBorrowForTradeCr] = useState(0);
  const [allowGateBypass, setAllowGateBypass] = useState(false);
  const [coInvestPersonally, setCoInvestPersonally] = useState(false);
  const [fileDisclosureNow, setFileDisclosureNow] = useState(false);
  const [investNote, setInvestNote] = useState('');

  // --- 2. STAY state ---
  const [stayThesisConfirmed, setStayThesisConfirmed] = useState(false);
  const [stayNote, setStayNote] = useState('');

  // --- 3 & 4. HOLD / AVERAGE DOWN memo state ---
  const impliedMonthlyBurn = useMemo(() => {
    const customBurn = company.caFinalExtensionHooks?.monthlyCashBurnCr;
    if (typeof customBurn === 'number' && customBurn > 0) return customBurn;
    const fcf = latest.cfo - latest.capex;
    return fcf < 0 ? round2(Math.abs(fcf) / 12) : 0;
  }, [company, latest]);
  const liveRunwayMonths = useMemo(
    () => computeRunwayMonths(latest.cash, impliedMonthlyBurn),
    [latest.cash, impliedMonthlyBurn]
  );

  const [memoThesis, setMemoThesis] = useState('');
  const [memoHorizon, setMemoHorizon] = useState(4);
  const [memoFundingPath, setMemoFundingPath] = useState('');
  const [memoOppCost, setMemoOppCost] = useState('');
  const [memoMaxExposureCapPct, setMemoMaxExposureCapPct] = useState(
    holding?.holdMemo?.maxExposureCapPct ?? 12
  );
  const [memoMilestones, setMemoMilestones] = useState<HoldMilestone[]>([
    {
      description: '',
      metric: 'EBITDA Margin %',
      dueCycle: currentCycle + 1,
      met: false,
    },
    {
      description: '',
      metric: 'Net Debt / EBITDA',
      dueCycle: currentCycle + 2,
      met: false,
    },
  ]);
  const [memoExitTriggers, setMemoExitTriggers] = useState<string[]>([
    'Exit immediately if DSCR drops below 1.1x or auditor issues qualification',
  ]);
  const [avgDownPct, setAvgDownPct] = useState(3);
  const [confirmAvgDownPenalty, setConfirmAvgDownPenalty] = useState(false);

  // --- 5. DIVEST state ---
  const [exitFractionPct, setExitFractionPct] = useState(100);
  const [divestNote, setDivestNote] = useState('');

  // --- 6–8. MERGE / DISSOLVE / STRATEGIC_ALLIANCE state ---
  const [mergeTarget, setMergeTarget] = useState('');
  const [mergeSwapRatio, setMergeSwapRatio] = useState(1.0);
  const [mergeSynergyCr, setMergeSynergyCr] = useState(25);
  const [dissolveSecuredDebtCr, setDissolveSecuredDebtCr] = useState(
    round2(latest.totalDebt)
  );
  const [dissolveStatutoryDuesCr, setDissolveStatutoryDuesCr] = useState(
    round2(latest.currentLiabilities * 0.25)
  );
  const [dissolveAssetRealisationCr, setDissolveAssetRealisationCr] = useState(
    round2(latest.equity + latest.totalDebt)
  );
  const [alliancePartner, setAlliancePartner] = useState('');
  const [allianceCommitmentCr, setAllianceCommitmentCr] = useState(
    round2(capitalPoolCr * 0.05)
  );
  const [specialJustification, setSpecialJustification] = useState('');

  // --- Live Post-Trade Risk Preview (INVEST) ---
  const investAmountCr = round2((capitalPoolCr * clamp(investPct, 0, 40)) / 100);
  const avgDownAmountCrPreview = round2((capitalPoolCr * clamp(avgDownPct, 0, 25)) / 100);
  const safeBorrowCr = round2(clamp(borrowForTradeCr, 0, availableCreditCr));
  const ownCashUsedCr = round2(Math.max(0, investAmountCr - safeBorrowCr));
  const postTradeCashCr = round2(Math.max(0, cashCr - ownCashUsedCr));
  const postTradeTotalBorrowedCr = round2(borrowedAmountCr + safeBorrowCr);
  const postTradeLeveragePct =
    capitalPoolCr > 0 ? round2((postTradeTotalBorrowedCr / capitalPoolCr) * 100) : 0;

  const entryImpactPreview = useMemo(
    () =>
      computeMarketImpact(
        investAmountCr,
        company.marketCapCr,
        company.liquidityScore,
        capitalPoolCr
      ),
    [investAmountCr, company.marketCapCr, company.liquidityScore, capitalPoolCr]
  );
  const entryImpactCostCr = round2(
    (investAmountCr * entryImpactPreview.priceImpactPct) / 100
  );

  const personalCoInvestAmountCr = useMemo(() => {
    if (!coInvestPersonally || personalNetWorthCr <= 0) return 0;
    const maxPersonalCr = personalNetWorthCr * (clamp(personalCoInvestPct, 0, 25) / 100);
    const proportionalCr = maxPersonalCr * clamp(investPct / 20, 0.1, 1);
    return round2(Math.min(maxPersonalCr, proportionalCr));
  }, [coInvestPersonally, personalNetWorthCr, personalCoInvestPct, investPct]);

  const disclosureObligation = useMemo(() => {
    if (selectedAction !== 'INVEST' && selectedAction !== 'AVERAGE_DOWN') return null;
    const proposedAdditionalCr =
      selectedAction === 'INVEST' ? investAmountCr : avgDownAmountCrPreview;
    return checkDisclosureObligation(
      holding,
      company,
      deskState ?? ({} as PlayerDeskState),
      proposedAdditionalCr
    );
  }, [selectedAction, investAmountCr, avgDownAmountCrPreview, holding, company, deskState]);

  const postTradeRisk = useMemo(() => {
    const simPortfolio: PortfolioPosition[] = [...portfolio];
    const existingIdx = simPortfolio.findIndex((p) => p.companyId === company.id);
    if (existingIdx >= 0) {
      const existing = simPortfolio[existingIdx];
      simPortfolio[existingIdx] = {
        ...existing,
        currentValueCr: existing.currentValueCr + investAmountCr,
        investedCr: existing.investedCr + investAmountCr,
      };
    } else if (investAmountCr > 0) {
      simPortfolio.push({
        positionId: `SIM-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        status: 'ACTIVE',
        entryCycle: currentCycle,
        lastActionCycle: currentCycle,
        investedCr: investAmountCr,
        currentValueCr: investAmountCr,
        averageEntryPrice: currentPrice,
        unitsCr: currentPrice > 0 ? investAmountCr / currentPrice : 0,
        ownershipPct: capitalPoolCr > 0 ? (investAmountCr / capitalPoolCr) * 100 : 0,
        unrealisedPnlCr: 0,
        realisedPnlCr: 0,
        dividendsReceivedCr: 0,
        diligenceCompleted: evidenceGate.unlocked,
        discoveredRedFlagIds: [],
        reconciledDiscrepancyIds: [],
        actionHistory: [],
      });
    }
    const mapWithCompany = { ...companiesMap, [company.id]: company };
    return computePortfolioRiskReport(
      simPortfolio,
      mapWithCompany,
      capitalPoolCr,
      postTradeCashCr
    );
  }, [
    portfolio,
    company,
    investAmountCr,
    currentCycle,
    currentPrice,
    capitalPoolCr,
    evidenceGate.unlocked,
    companiesMap,
    postTradeCashCr,
  ]);

  // --- Live Hold Memo Draft & Validation ---
  const draftHoldMemo: HoldMemo = useMemo(
    () => ({
      thesis: memoThesis,
      milestones: memoMilestones,
      horizonCycles: memoHorizon,
      runwayMonths: Number.isFinite(liveRunwayMonths) ? liveRunwayMonths : 999,
      fundingPath: memoFundingPath,
      exitTriggers: memoExitTriggers.filter((t) => t.trim().length > 0),
      opportunityCostNote: memoOppCost,
      maxExposureCapPct: memoMaxExposureCapPct,
      lockedAtCycle: currentCycle,
      convictionScore: 70,
      forcedTriggersFired: holding?.holdMemo?.forcedTriggersFired ?? [],
    }),
    [
      memoThesis,
      memoMilestones,
      memoHorizon,
      liveRunwayMonths,
      memoFundingPath,
      memoOppCost,
      memoMaxExposureCapPct,
      currentCycle,
      memoExitTriggers,
      holding,
    ]
  );

  const memoValidation = useMemo(
    () => validateHoldMemo(draftHoldMemo, company, marketBenchmarkReturnPct),
    [draftHoldMemo, company, marketBenchmarkReturnPct]
  );

  const currentExposurePct = holding
    ? capitalPoolCr > 0
      ? round2((holding.currentValueCr / capitalPoolCr) * 100)
      : holding.ownershipPct
    : 0;

  const avgDownValidation = useMemo(() => {
    const dummyHolding: PortfolioPosition = holding ?? {
      positionId: 'PREVIEW',
      companyId: company.id,
      ticker: company.ticker,
      companyName: company.name,
      status: 'ACTIVE',
      entryCycle: Math.max(1, currentCycle - 1),
      lastActionCycle: Math.max(1, currentCycle - 1),
      investedCr: 0,
      currentValueCr: 0,
      averageEntryPrice: currentPrice,
      unitsCr: 0,
      ownershipPct: 0,
      unrealisedPnlCr: 0,
      realisedPnlCr: 0,
      dividendsReceivedCr: 0,
      diligenceCompleted: false,
      discoveredRedFlagIds: [],
      reconciledDiscrepancyIds: [],
      actionHistory: [],
    };
    const hasMeaningfulMemo = memoThesis.trim().length >= 25;
    return validateAverageDown(
      dummyHolding,
      hasMeaningfulMemo ? draftHoldMemo : null,
      avgDownPct,
      currentExposurePct
    );
  }, [
    holding,
    company,
    currentCycle,
    currentPrice,
    memoThesis,
    draftHoldMemo,
    avgDownPct,
    currentExposurePct,
  ]);

  // --- Live DIVEST Preview ---
  const divestPreview = useMemo(() => {
    if (!holding) return null;
    const fraction = clamp(exitFractionPct, 1, 100) / 100;
    const trancheHolding: PortfolioPosition = {
      ...holding,
      investedCr: holding.investedCr * fraction,
      unitsCr: holding.unitsCr * fraction,
      currentValueCr: holding.currentValueCr * fraction,
    };
    const grossCr = round2(trancheHolding.unitsCr * currentPrice);
    const exec = computeExitExecution(grossCr, company.liquidityScore);
    const holdingMonths = Math.max(
      1,
      (currentCycle - holding.entryCycle) * MONTHS_PER_CYCLE
    );
    const tax = computeAfterTaxExitComparison(
      trancheHolding,
      holdingMonths,
      currentPrice
    );
    const activeTaxCr =
      tax.currentTaxRegime === 'LTCG' ? tax.ltcgTaxCr : tax.stcgTaxCr;
    const netAfterImpactAndTaxCr = round2(Math.max(0, exec.netProceedsCr - activeTaxCr));
    const realisedIrrPct = computeAnnualisedIrrPct(
      trancheHolding.investedCr,
      netAfterImpactAndTaxCr,
      holdingMonths
    );

    return {
      grossCr,
      exec,
      tax,
      activeTaxCr,
      netAfterImpactAndTaxCr,
      realisedIrrPct,
    };
  }, [holding, exitFractionPct, currentPrice, company.liquidityScore, currentCycle]);

  // --- Special Action Waterfall Preview (DISSOLVE) ---
  const waterfall = useMemo(() => {
    const residualAfterSecured = dissolveAssetRealisationCr - dissolveSecuredDebtCr;
    const residualEquityCr = round2(residualAfterSecured - dissolveStatutoryDuesCr);
    const equityRecoveryPct =
      latest.equity > 0 ? round2((Math.max(0, residualEquityCr) / latest.equity) * 100) : 0;
    return {
      residualEquityCr,
      equityRecoveryPct,
    };
  }, [
    dissolveAssetRealisationCr,
    dissolveSecuredDebtCr,
    dissolveStatutoryDuesCr,
    latest.equity,
  ]);

  const minLevelRequired = ACTION_LEVEL_GATES[selectedAction];
  const isLevelLocked = careerLevel < minLevelRequired;

  const updateMilestone = (idx: number, patch: Partial<HoldMilestone>) => {
    setMemoMilestones((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, ...patch } : m))
    );
  };

  const addMilestone = () => {
    setMemoMilestones((prev) => [
      ...prev,
      {
        description: '',
        metric: '',
        dueCycle: currentCycle + Math.min(memoHorizon, prev.length + 1),
        met: false,
      },
    ]);
  };

  const removeMilestone = (idx: number) => {
    if (memoMilestones.length <= 2) return;
    setMemoMilestones((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleExecute = () => {
    setFeedbackBanner(null);

    if (isLevelLocked) {
      setFeedbackBanner(`Requires Career Level ${minLevelRequired} or higher.`);
      return;
    }

    if (selectedAction === 'INVEST') {
      if (!evidenceGate.unlocked && !allowGateBypass) {
        setFeedbackBanner(
          'Minimum evidence gate not satisfied. File missing categories or explicitly accept bypass penalty.'
        );
        return;
      }
      const bypassed = !evidenceGate.unlocked && allowGateBypass;
      const addedStakePct =
        company.marketCapCr > 0 ? round2((investAmountCr / company.marketCapCr) * 100) : 0;
      onExecuteAction({
        action: 'INVEST',
        companyId: company.id,
        cycle: currentCycle,
        amountCr: investAmountCr,
        borrowedCr: safeBorrowCr,
        allocationPct: investPct,
        note: investNote.trim() || `Invested ${investPct}% (${fmtInr(investAmountCr, 1)} Cr).`,
        bypassedEvidenceGate: bypassed,
        reputationPenalty: bypassed ? evidenceGate.penaltyIfBypassed.reputationPenalty : 0,
        cleanBookPenalty: bypassed ? evidenceGate.penaltyIfBypassed.cleanBookPenalty : 0,
        sunkCostBiasPenalty: 0,
        marketImpactCostCr: entryImpactCostCr,
        personalCoInvestCr: personalCoInvestAmountCr,
        disclosureFiled: disclosureObligation ? fileDisclosureNow : undefined,
        fyStakeAddedPct: addedStakePct,
      });
      setFeedbackBanner(
        bypassed
          ? `Executed INVEST with evidence-bypass penalty (-${evidenceGate.penaltyIfBypassed.reputationPenalty} rep).`
          : `Executed INVEST of ${fmtInr(investAmountCr, 1)} Cr cleanly${personalCoInvestAmountCr > 0 ? ` (+${fmtInr(personalCoInvestAmountCr, 2)} Cr personal co-invest)` : ''}.`
      );
      return;
    }

    if (selectedAction === 'STAY') {
      if (!stayThesisConfirmed) {
        setFeedbackBanner('Confirm that the core thesis remains intact before logging STAY.');
        return;
      }
      onExecuteAction({
        action: 'STAY',
        companyId: company.id,
        cycle: currentCycle,
        amountCr: 0,
        borrowedCr: 0,
        allocationPct: currentExposurePct,
        note: stayNote.trim() || 'Thesis intact; maintaining existing position.',
        reputationPenalty: 0,
        cleanBookPenalty: 0,
        sunkCostBiasPenalty: 0,
      });
      setFeedbackBanner('Logged passive STAY confirmation for this cycle.');
      return;
    }

    if (selectedAction === 'HOLD') {
      if (!memoValidation.valid) {
        setFeedbackBanner(
          `Hold Memo incomplete (${memoValidation.missingFields.length} required item(s) missing).`
        );
        return;
      }
      const lockedMemo: HoldMemo = {
        ...draftHoldMemo,
        convictionScore: memoValidation.totalScore,
      };
      onExecuteAction({
        action: 'HOLD',
        companyId: company.id,
        cycle: currentCycle,
        amountCr: 0,
        borrowedCr: 0,
        allocationPct: currentExposurePct,
        note: `Locked Active Hold Memo (score ${memoValidation.totalScore}/100, horizon ${memoHorizon} cycles).`,
        reputationPenalty: 0,
        cleanBookPenalty: 0,
        sunkCostBiasPenalty: 0,
        holdMemo: lockedMemo,
        holdMemoValidation: memoValidation,
      });
      setFeedbackBanner(
        `Active Hold Memo locked for ${memoHorizon} cycles (score ${memoValidation.totalScore}/100).`
      );
      return;
    }

    if (selectedAction === 'AVERAGE_DOWN') {
      if (!avgDownValidation.allowedCleanly && !confirmAvgDownPenalty) {
        setFeedbackBanner(
          'Re-underwriting required for clean averaging down. File a fresh Hold Memo within cap or confirm sunk-cost penalty.'
        );
        return;
      }
      const addCr = round2((capitalPoolCr * clamp(avgDownPct, 0, 25)) / 100);
      const addedStakePct =
        company.marketCapCr > 0 ? round2((addCr / company.marketCapCr) * 100) : 0;
      const lockedMemo: HoldMemo | undefined =
        memoThesis.trim().length >= 25
          ? { ...draftHoldMemo, convictionScore: memoValidation.totalScore }
          : undefined;
      onExecuteAction({
        action: 'AVERAGE_DOWN',
        companyId: company.id,
        cycle: currentCycle,
        amountCr: addCr,
        borrowedCr: 0,
        allocationPct: avgDownPct,
        note: avgDownValidation.allowedCleanly
          ? `Averaged down ${avgDownPct}% with fresh Hold Memo.`
          : `Averaged down ${avgDownPct}% without clean re-underwrite (sunk-cost penalty).`,
        reputationPenalty: avgDownValidation.reputationPenalty,
        cleanBookPenalty: avgDownValidation.allowedCleanly ? 0 : 4,
        sunkCostBiasPenalty: avgDownValidation.sunkCostBiasPenalty,
        holdMemo: lockedMemo,
        averageDownValidation: avgDownValidation,
        disclosureFiled: disclosureObligation ? fileDisclosureNow : undefined,
        fyStakeAddedPct: addedStakePct,
      });
      setFeedbackBanner(
        avgDownValidation.allowedCleanly
          ? `Clean AVERAGE DOWN executed (+${fmtInr(addCr, 1)} Cr).`
          : `AVERAGE DOWN logged with sunk-cost bias penalty (+${avgDownValidation.sunkCostBiasPenalty}).`
      );
      return;
    }

    if (selectedAction === 'DIVEST') {
      if (!holding || !divestPreview) {
        setFeedbackBanner('No active holding found to divest.');
        return;
      }
      onExecuteAction({
        action: 'DIVEST',
        companyId: company.id,
        cycle: currentCycle,
        amountCr: divestPreview.grossCr,
        borrowedCr: 0,
        allocationPct: exitFractionPct,
        note:
          divestNote.trim() ||
          `Divested ${exitFractionPct}% (net after impact & tax ${fmtInr(divestPreview.netAfterImpactAndTaxCr, 1)} Cr, IRR ${divestPreview.realisedIrrPct.toFixed(1)}%).`,
        reputationPenalty: 0,
        cleanBookPenalty: 0,
        sunkCostBiasPenalty: 0,
        divestSummary: {
          exitFractionPct,
          grossProceedsCr: divestPreview.grossCr,
          impactCostCr: divestPreview.exec.impactCostCr,
          taxCr: divestPreview.activeTaxCr,
          netAfterTaxProceedsCr: divestPreview.netAfterImpactAndTaxCr,
          realisedIrrPct: divestPreview.realisedIrrPct,
          requiresStaggeredExit: divestPreview.exec.requiresStaggeredExit,
        },
      });
      setFeedbackBanner(
        divestPreview.exec.requiresStaggeredExit
          ? 'Divestment initiated (flagged for 2-cycle staggered execution due to liquidity).'
          : 'Divestment executed cleanly in 1 cycle.'
      );
      return;
    }

    if (specialJustification.trim().length < 40) {
      setFeedbackBanner(
        'Provide at least 40 characters of valuation, synergy, or liquidation-waterfall justification.'
      );
      return;
    }

    onExecuteAction({
      action: selectedAction,
      companyId: company.id,
      cycle: currentCycle,
      amountCr: selectedAction === 'STRATEGIC_ALLIANCE' ? allianceCommitmentCr : 0,
      borrowedCr: 0,
      allocationPct: currentExposurePct,
      note: specialJustification.trim(),
      reputationPenalty: 0,
      cleanBookPenalty: 0,
      sunkCostBiasPenalty: 0,
      specialActionDetails:
        selectedAction === 'MERGE'
          ? { mergeTarget, mergeSwapRatio, mergeSynergyCr }
          : selectedAction === 'DISSOLVE'
            ? {
                securedDebtCr: dissolveSecuredDebtCr,
                statutoryDuesCr: dissolveStatutoryDuesCr,
                assetRealisationCr: dissolveAssetRealisationCr,
                residualEquityCr: waterfall.residualEquityCr,
              }
            : { alliancePartner, allianceCommitmentCr },
    });
    setFeedbackBanner(`Submitted ${selectedAction.replace('_', ' ')} proposal to IC.`);
  };

  const inputClass =
    'w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60';
  const labelClass = 'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';

  return (
    <div className="audit-lab-root w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 bg-[#fcfbf8] dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-xl border border-slate-200 dark:border-slate-800">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
          {company.ticker} · {company.sector} · Liquidity {company.liquidityScore}/100 · Level {careerLevel}
        </p>
        <h2 className="text-2xl font-editorial font-semibold">
          Corporate Action Workbench — {company.name}
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 tabular-nums">
          CMP {fmtInr(currentPrice)} · Capital Pool {fmtInr(capitalPoolCr, 1)} Cr · Cash {fmtInr(cashCr, 1)} Cr · Credit Line Avail {fmtInr(availableCreditCr, 1)} Cr @ {borrowingCostPct.toFixed(2)}%
        </p>
      </div>

      {/* Action Selector Bar */}
      <div className="flex flex-wrap gap-1.5 py-4 border-b border-slate-200 dark:border-slate-800">
        {ALL_ACTIONS.map((item) => {
          const locked = careerLevel < ACTION_LEVEL_GATES[item.type];
          const active = selectedAction === item.type;
          return (
            <button
              key={item.type}
              type="button"
              data-guide-target={item.type === 'STAY' ? 'fm-action-stay' : undefined}
              onClick={() => {
                setSelectedAction(item.type);
                setFeedbackBanner(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                active
                  ? 'bg-slate-900 dark:bg-amber-600 text-white'
                  : 'bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-slate-700'
              }`}
            >
              {locked && <Lock className="w-3 h-3" />}
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Level Lock Banner */}
      {isLevelLocked && (
        <div className="mt-4 py-3 px-4 rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            <strong>{selectedAction.replace(/_/g, ' ')}</strong> unlocks at Career Level {minLevelRequired}. Current level: L{careerLevel}.
          </span>
        </div>
      )}

      {/* Action Body */}
      <div className="pt-6 space-y-6">
        {/* 1. INVEST */}
        {selectedAction === 'INVEST' && (
          <div className="space-y-5">
            <div
              className={`p-4 rounded-md border text-xs space-y-1.5 ${
                evidenceGate.unlocked
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
                  : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/25 text-rose-900 dark:text-rose-200'
              }`}
            >
              <div className="font-semibold flex items-center gap-2">
                {evidenceGate.unlocked ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <ShieldAlert className="w-4 h-4" />
                )}
                Minimum Evidence Gate: {evidenceGate.unlocked ? 'Unlocked' : 'Incomplete'}
              </div>
              {!evidenceGate.unlocked && (
                <>
                  <p>Missing: {evidenceGate.missingCategories.join(', ')}</p>
                  <label className="inline-flex items-center gap-2 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowGateBypass}
                      onChange={(e) => setAllowGateBypass(e.target.checked)}
                      className="accent-rose-700"
                    />
                    Acknowledge bypass penalty (-{evidenceGate.penaltyIfBypassed.reputationPenalty} reputation, -{evidenceGate.penaltyIfBypassed.cleanBookPenalty} clean book)
                  </label>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>
                  Position Sizing (% of Capital Pool → {fmtInr(investAmountCr, 1)} Cr)
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="1"
                  max="40"
                  value={investPct}
                  onChange={(e) => setInvestPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Borrow from Credit Line (Cr, max {availableCreditCr.toFixed(1)} Cr)
                </label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max={availableCreditCr}
                  value={borrowForTradeCr}
                  onChange={(e) => setBorrowForTradeCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-slate-200 dark:border-slate-800 text-xs tabular-nums">
              <div>
                <span className="block text-slate-500 dark:text-slate-400">Own Cash Used</span>
                <span className="font-mono text-sm font-semibold">{fmtInr(ownCashUsedCr, 1)} Cr</span>
              </div>
              <div>
                <span className="block text-slate-500 dark:text-slate-400">Post-Trade Cash</span>
                <span className="font-mono text-sm font-semibold">{fmtInr(postTradeCashCr, 1)} Cr</span>
              </div>
              <div>
                <span className="block text-slate-500 dark:text-slate-400">Desk Leverage</span>
                <span className="font-mono text-sm font-semibold">{postTradeLeveragePct.toFixed(1)}%</span>
              </div>
              <div>
                <span className="block text-slate-500 dark:text-slate-400">Macro Shock Drawdown</span>
                <span className="font-mono text-sm font-semibold text-rose-700 dark:text-rose-400">
                  {postTradeRisk.estimatedShockDrawdownPct.toFixed(1)}%
                </span>
              </div>
            </div>

            {postTradeRisk.concentrationWarnings.length > 0 && (
              <div className="space-y-1 text-xs text-amber-800 dark:text-amber-300">
                {postTradeRisk.concentrationWarnings.map((w) => (
                  <p key={`${w.scope}-${w.key}`} className="flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {w.message}
                  </p>
                ))}
              </div>
            )}

            {disclosureObligation && (
              <div className="p-3.5 rounded-md border border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200 space-y-1.5">
                <div className="font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  SEBI Disclosure Required: {disclosureObligation.form}
                </div>
                <p>
                  {disclosureObligation.reason} Deadline: {disclosureObligation.deadlineCycles} cycle · Unfiled penalty: −{disclosureObligation.penaltyIfMissed} rep, −5 clean book.
                </p>
                <label className="inline-flex items-center gap-2 pt-0.5 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={fileDisclosureNow}
                    onChange={(e) => setFileDisclosureNow(e.target.checked)}
                    className="accent-amber-700"
                  />
                  File {disclosureObligation.form} alongside this trade
                </label>
              </div>
            )}

            <div className="p-3.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-xs space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={coInvestPersonally}
                    disabled={personalNetWorthCr <= 0}
                    onChange={(e) => setCoInvestPersonally(e.target.checked)}
                    className="accent-amber-700"
                  />
                  Co-invest personally (up to {personalCoInvestPct}% of personal net worth)
                </label>
                <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                  Est. entry impact: −{entryImpactPreview.priceImpactPct.toFixed(2)}% ({fmtInr(entryImpactCostCr, 2)} Cr)
                </span>
              </div>
              {coInvestPersonally && (
                <p className="text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                  Committing <strong className="font-mono text-slate-900 dark:text-slate-100">{fmtInr(personalCoInvestAmountCr, 2)} Cr</strong> from personal net worth ({fmtInr(personalNetWorthCr, 2)} Cr). Dropping below ₹0 Cr triggers personal bankruptcy.
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Entry Rationale</label>
              <input
                type="text"
                value={investNote}
                onChange={(e) => setInvestNote(e.target.value)}
                placeholder="One-line margin of safety and catalyst note..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 2. STAY */}
        {selectedAction === 'STAY' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Use <strong>Stay</strong> only for performing holdings where the original thesis remains intact and no forced re-underwrite trigger has fired. Use <strong>Hold (Turnaround)</strong> for distressed or thesis-challenged positions.
            </p>
            <label
              data-guide-target="fm-stay-confirm"
              className="flex items-start gap-2.5 text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={stayThesisConfirmed}
                onChange={(e) => setStayThesisConfirmed(e.target.checked)}
                className="mt-1 accent-amber-700"
              />
              <span>
                I confirm {company.ticker}&rsquo;s operating performance, balance sheet, and red-flag profile remain within underwriting assumptions.
              </span>
            </label>
            <div>
              <label className={labelClass}>Check-in Note (Optional)</label>
              <input
                type="text"
                value={stayNote}
                onChange={(e) => setStayNote(e.target.value)}
                placeholder="Key quarterly metric verified..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 3. HOLD (Active Turnaround) & 4. AVERAGE DOWN shared Hold Memo form */}
        {(selectedAction === 'HOLD' || selectedAction === 'AVERAGE_DOWN') && (
          <div className="space-y-5">
            {selectedAction === 'AVERAGE_DOWN' && (
              <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      Additional Allocation (% of Capital Pool)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.5"
                      max="25"
                      value={avgDownPct}
                      onChange={(e) => setAvgDownPct(Number(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                  <div className="text-xs self-end pb-2 tabular-nums text-slate-600 dark:text-slate-400">
                    Current {currentExposurePct.toFixed(1)}% + Add {avgDownPct.toFixed(1)}% ={' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      {avgDownValidation.projectedExposurePct.toFixed(1)}%
                    </strong>{' '}
                    (Cap: {avgDownValidation.maxExposureCapPct.toFixed(1)}%)
                  </div>
                </div>
                {!avgDownValidation.allowedCleanly && (
                  <div className="p-3 rounded-md border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/25 text-xs text-rose-900 dark:text-rose-200 space-y-1">
                    <p className="font-semibold">
                      Sunk-Cost Bias Warning (+{avgDownValidation.sunkCostBiasPenalty} bias, -{avgDownValidation.reputationPenalty} rep)
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {avgDownValidation.reasons.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                    <label className="inline-flex items-center gap-2 pt-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={confirmAvgDownPenalty}
                        onChange={(e) => setConfirmAvgDownPenalty(e.target.checked)}
                        className="accent-rose-700"
                      />
                      Proceed anyway with sunk-cost penalty
                    </label>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
              <span className="text-slate-600 dark:text-slate-400">
                Cash: <strong>{fmtInr(latest.cash, 1)} Cr</strong> · Implied Monthly Burn:{' '}
                <strong>{fmtInr(impliedMonthlyBurn, 2)} Cr</strong> · Runway:{' '}
                <strong>
                  {Number.isFinite(liveRunwayMonths)
                    ? `${liveRunwayMonths.toFixed(1)} months`
                    : 'Self-funding'}
                </strong>
              </span>
              <span className="font-mono font-semibold">
                Memo Score: {memoValidation.totalScore}/100
              </span>
            </div>

            <div>
              <label className={labelClass}>Falsifiable Turnaround Thesis</label>
              <textarea
                rows={2}
                value={memoThesis}
                onChange={(e) => setMemoThesis(e.target.value)}
                placeholder="State measurable catalyst (e.g., gross margin recovery to 18% and DSO cut below 75 days by cycle +2)..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Horizon (2–6 Cycles)</label>
                <input
                  type="number"
                  min={2}
                  max={6}
                  value={memoHorizon}
                  onChange={(e) => setMemoHorizon(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Exposure Cap (%)</label>
                <input
                  type="number"
                  min={1}
                  max={35}
                  value={memoMaxExposureCapPct}
                  onChange={(e) => setMemoMaxExposureCapPct(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Market Benchmark (%)</label>
                <div className="py-2 font-mono text-sm tabular-nums">
                  {marketBenchmarkReturnPct.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Dated, Testable Milestones (minimum 2)
                </label>
                <button
                  type="button"
                  onClick={addMilestone}
                  className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 dark:text-amber-400 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Milestone
                </button>
              </div>
              {memoMilestones.map((m, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={m.description}
                    onChange={(e) => updateMilestone(idx, { description: e.target.value })}
                    placeholder="Milestone description..."
                    className={`${inputClass} sm:col-span-6`}
                  />
                  <input
                    type="text"
                    value={m.metric}
                    onChange={(e) => updateMilestone(idx, { metric: e.target.value })}
                    placeholder="Metric"
                    className={`${inputClass} sm:col-span-3`}
                  />
                  <input
                    type="number"
                    min={currentCycle + 1}
                    value={m.dueCycle}
                    onChange={(e) => updateMilestone(idx, { dueCycle: Number(e.target.value) })}
                    className={`${inputClass} sm:col-span-2`}
                  />
                  <button
                    type="button"
                    onClick={() => removeMilestone(idx)}
                    disabled={memoMilestones.length <= 2}
                    aria-label="Remove milestone"
                    className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Funding Path &amp; Dilution Estimate</label>
                <input
                  type="text"
                  value={memoFundingPath}
                  onChange={(e) => setMemoFundingPath(e.target.value)}
                  placeholder="e.g., Internal accruals + ₹50 Cr rights issue (~8% dilution)..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Opportunity-Cost Note vs Benchmark</label>
                <input
                  type="text"
                  value={memoOppCost}
                  onChange={(e) => setMemoOppCost(e.target.value)}
                  placeholder={`Why hold beats redeploying at ${marketBenchmarkReturnPct}% benchmark...`}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Hard Exit / Stop-Loss Triggers (one per line)</label>
              <textarea
                rows={2}
                value={memoExitTriggers.join('\n')}
                onChange={(e) => setMemoExitTriggers(e.target.value.split('\n'))}
                className={inputClass}
              />
            </div>

            {memoValidation.missingFields.length > 0 && (
              <p className="text-xs text-rose-700 dark:text-rose-400">
                Missing: {memoValidation.missingFields.join(' · ')}
              </p>
            )}
          </div>
        )}

        {/* 5. DIVEST */}
        {selectedAction === 'DIVEST' && (
          <div className="space-y-4">
            {!holding || !divestPreview ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No active position in {company.ticker} to divest.
              </p>
            ) : (
              <>
                <div className="max-w-xs">
                  <label className={labelClass}>Exit Size (% of Holding)</label>
                  <input
                    type="number"
                    min={10}
                    max={100}
                    step={10}
                    value={exitFractionPct}
                    onChange={(e) => setExitFractionPct(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-y border-slate-200 dark:border-slate-800 text-xs tabular-nums">
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">Gross Exit</span>
                    <span className="font-mono text-sm font-semibold">{fmtInr(divestPreview.grossCr, 2)} Cr</span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">Market Impact</span>
                    <span className="font-mono text-sm font-semibold text-amber-700 dark:text-amber-400">
                      -{fmtInr(divestPreview.exec.impactCostCr, 2)} Cr ({divestPreview.exec.impactCostPct}%)
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">
                      Tax ({divestPreview.tax.currentTaxRegime})
                    </span>
                    <span className="font-mono text-sm font-semibold">
                      -{fmtInr(divestPreview.activeTaxCr, 2)} Cr
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">Realised IRR</span>
                    <span
                      className={`font-mono text-sm font-semibold ${
                        divestPreview.realisedIrrPct >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {divestPreview.realisedIrrPct.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {divestPreview.exec.executionNote}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Tax comparison: STCG after-tax {fmtInr(divestPreview.tax.stcgAfterTaxProceedsCr, 2)} Cr vs LTCG after-tax {fmtInr(divestPreview.tax.ltcgAfterTaxProceedsCr, 2)} Cr (break-even drop if waiting for LTCG: {divestPreview.tax.valueTrapBreakEvenDropPct.toFixed(1)}%).
                </p>
                <div>
                  <label className={labelClass}>Exit Note</label>
                  <input
                    type="text"
                    value={divestNote}
                    onChange={(e) => setDivestNote(e.target.value)}
                    placeholder="Reason for exit (target met, thesis broken, redeployment)..."
                    className={inputClass}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* 6. MERGE */}
        {selectedAction === 'MERGE' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Target Name / Ticker</label>
                <input
                  type="text"
                  value={mergeTarget}
                  onChange={(e) => setMergeTarget(e.target.value)}
                  placeholder="e.g., Target Ltd (TARGET)"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Proposed Swap Ratio</label>
                <input
                  type="number"
                  step="0.05"
                  value={mergeSwapRatio}
                  onChange={(e) => setMergeSwapRatio(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Annual Synergy Est. (Cr)</label>
                <input
                  type="number"
                  step="5"
                  value={mergeSynergyCr}
                  onChange={(e) => setMergeSynergyCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Valuation &amp; Synergy Justification</label>
              <textarea
                rows={3}
                value={specialJustification}
                onChange={(e) => setSpecialJustification(e.target.value)}
                placeholder="Justify swap ratio, cost/revenue synergies, EPS impact, and integration milestones..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 7. DISSOLVE */}
        {selectedAction === 'DISSOLVE' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Secured Debt Claims (Cr)</label>
                <input
                  type="number"
                  value={dissolveSecuredDebtCr}
                  onChange={(e) => setDissolveSecuredDebtCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Statutory &amp; Employee Dues (Cr)</label>
                <input
                  type="number"
                  value={dissolveStatutoryDuesCr}
                  onChange={(e) => setDissolveStatutoryDuesCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Est. Asset Realisation (Cr)</label>
                <input
                  type="number"
                  value={dissolveAssetRealisationCr}
                  onChange={(e) => setDissolveAssetRealisationCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
            <p className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
              Residual Equity Waterfall: {fmtInr(waterfall.residualEquityCr, 1)} Cr ({waterfall.equityRecoveryPct.toFixed(1)}% of book net worth)
            </p>
            <div>
              <label className={labelClass}>Liquidation Waterfall Justification</label>
              <textarea
                rows={3}
                value={specialJustification}
                onChange={(e) => setSpecialJustification(e.target.value)}
                placeholder="Explain recovery assumptions, IBC priority order, and why dissolution outperforms hold..."
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* 8. STRATEGIC ALLIANCE */}
        {selectedAction === 'STRATEGIC_ALLIANCE' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Partner Entity</label>
                <input
                  type="text"
                  value={alliancePartner}
                  onChange={(e) => setAlliancePartner(e.target.value)}
                  placeholder="JV / distribution / tech partner name..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Capital Commitment (Cr)</label>
                <input
                  type="number"
                  step="1"
                  value={allianceCommitmentCr}
                  onChange={(e) => setAllianceCommitmentCr(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Strategic &amp; Governance Justification</label>
              <textarea
                rows={3}
                value={specialJustification}
                onChange={(e) => setSpecialJustification(e.target.value)}
                placeholder="Outline revenue-share economics, IP ring-fencing, exit clause, and expected ROE uplift..."
                className={inputClass}
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Execute Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {actionSlotsRemaining < ACTION_SLOT_COSTS.CORPORATE_ACTION
            ? `No action slots left (${actionSlotsRemaining}/${DEFAULT_ACTION_SLOTS_PER_CYCLE}). Advance cycle to continue.`
            : feedbackBanner ??
              `Minimum required level: L${minLevelRequired} · Cost: ${ACTION_SLOT_COSTS.CORPORATE_ACTION} slot`}
        </span>
        <button
          type="button"
          data-guide-target="fm-execute-stay"
          onClick={handleExecute}
          disabled={isLevelLocked || actionSlotsRemaining < ACTION_SLOT_COSTS.CORPORATE_ACTION}
          className="px-5 py-2 text-xs font-semibold rounded-md bg-slate-900 dark:bg-amber-600 text-white hover:bg-slate-800 dark:hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          Execute {selectedAction.replace(/_/g, ' ')} ({ACTION_SLOT_COSTS.CORPORATE_ACTION} slot)
        </button>
      </div>
    </div>
  );
};

export default CorporateActionWorkbench;
