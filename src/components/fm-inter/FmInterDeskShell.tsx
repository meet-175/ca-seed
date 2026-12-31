/**
 * CA Inter Financial Management Desk Shell (`fmInter`).
 *
 * Full-stack lazy-loaded workspace integrating all 10 `fmInter` modules:
 *   - DealPipelineView (400-company paginated screener)
 *   - CompanyAnalysisWorkbench (3-source data room + chained FM math + evidence gate)
 *   - CorporateActionWorkbench (all 8 gated actions + Hold Memo)
 *   - PortfolioRiskDashboard (holdings, STCG/LTCG, patience tracker, shock sim)
 *   - DeliverableEquityCredit & DeliverableMacroMaFiling (all 5 deliverables)
 *   - EventsAndInfoDesk (8 corporate events, mgmt calls, noisy channel checks, restatements)
 *   - FirmAndLpDashboard (Firm P&L, borrowing/margin monitor, LP relations, Book)
 *   - CareerAndFirmSwitchView (L1–L8 ladder, L3+ delegation, T1–T4 firm switch)
 *   - EthicsAndPostMortem (ethical interrupt modal, bias tracker, 4-quadrant report)
 *
 * Wires the **Advance Cycle** button to the exact 7-step ordered pipeline:
 *   1. Accrue borrowing interest & Firm P&L
 *   2. Resolve due investment & hold outcomes
 *   3. Trigger corporate events / restatements / ethical dilemmas
 *   4. Process LP redemptions
 *   5. Run Promotion / Demotion check
 *   6. Surface Firm-Switch offers
 *   7. Render the Post-Mortem Learning Report
 *
 * Zero hidden answer-key fields are rendered in UI views.
 */

import React, { useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatInr } from '../../lib/plans';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  FastForward,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  InteractiveGuideOverlay,
  isGuideCompleted,
  resetGuideCompleted,
  type GuideStep,
} from '../InteractiveGuideOverlay';
import { RulesScoringModal } from '../RulesScoringModal';
import {
  CAREER_LEVEL_TITLES,
  FIRM_TIER_LABELS,
  type CareerLevel,
  type CompanyRecord,
  type CorporateActionType,
  type FinalCareerReport,
  type FirmTier,
  type PlayerDeskState,
  type PortfolioPosition,
} from '../../types/fmInter/core';
import {
  ALL_400_COMPANIES,
  COMPANIES_MAP,
  getPipelineForDesk,
} from '../../data/fmInter/companyRegistry';
import {
  ACTION_SLOT_COSTS,
  DEFAULT_ACTION_SLOTS_PER_CYCLE,
  LEVEL_CONFIG,
  advanceDeskCycleTasks,
  applyEndOfCycleEnergyAndBurnout,
  computePersonalExpensesCr,
  consumeActionSlots,
  createNewCareer,
  loadCareerState,
  markPriorCareerHistory,
  readCareerHistoryMeta,
  saveCareerState,
  takeBurnoutLeave,
  type TrackRoleInput,
} from './engine/careerStore';
import { advanceMacroRegime } from './engine/macroAndPortfolioEngine';
import {
  resolveHoldOutcome,
  resolveInvestmentOutcome,
} from './engine/outcomeEngine';
import {
  computeCycleFirmPnl,
  processLpBehaviour,
} from './engine/firmPnlAndLpEngine';
import {
  ETHICAL_DILEMMAS,
  evaluateCycleCareerReview,
} from './engine/careerAndEthicsEngine';
import { computeCohortRanking } from './engine/peerRankingEngine';
import type { FiledEvidenceIndicator } from './engine/evidenceAndMessyDataEngine';
import { DealPipelineView } from './DealPipelineView';
import { CompanyAnalysisWorkbench } from './CompanyAnalysisWorkbench';
import {
  CorporateActionWorkbench,
  type CorporateActionExecutionPayload,
} from './CorporateActionWorkbench';
import { PortfolioRiskDashboard } from './PortfolioRiskDashboard';
import { DeliverableEquityCredit } from './DeliverableEquityCredit';
import { DeliverableMacroMaFiling } from './DeliverableMacroMaFiling';
import { EventsAndInfoDesk } from './EventsAndInfoDesk';
import { FirmAndLpDashboard } from './FirmAndLpDashboard';
import { CareerAndFirmSwitchView } from './CareerAndFirmSwitchView';
import {
  EthicsAndPostMortem,
  EthicalDilemmaModal,
} from './EthicsAndPostMortem';

// ---------------------------------------------------------------------------
// Constants & Helpers
// ---------------------------------------------------------------------------

const LEVELS: readonly CareerLevel[] = [1, 2, 3, 4, 5, 6, 7, 8];
const FIRM_TIERS: readonly FirmTier[] = [
  'T1_BOUTIQUE',
  'T2_MID_DOMESTIC',
  'T3_LARGE_DOMESTIC',
  'T4_GLOBAL',
];

const DEFAULT_FIRM_NAMES: Record<FirmTier, string> = {
  T1_BOUTIQUE: 'Malabar Street Research Partners',
  T2_MID_DOMESTIC: 'Sahyadri Capital & Advisory',
  T3_LARGE_DOMESTIC: 'Bharath Institutional AMC',
  T4_GLOBAL: 'Indus Global Investment Partners',
};

const fmtCr = (n: number, d = 1): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '0.0'} Cr`;

const clamp = (n: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, n));

const round2 = (n: number): number => Math.round(n * 100) / 100;

interface CycleAdvanceSummary {
  completedCycle: number;
  nextCycle: number;
  macroRegimeLabel: string;
  firmNetPnlCr: number;
  borrowingInterestCr: number;
  outcomesResolvedCount: number;
  fraudBlowupsCount: number;
  eventsTriggeredNote: string;
  redemptionsCount: number;
  careerOutcome: string;
  careerNarrative: string;
  firmSwitchOfferNote: string;
}

// ---------------------------------------------------------------------------
// New Career Setup Modal
// ---------------------------------------------------------------------------

export interface NewCareerSetupModalProps {
  hasPriorCareer?: boolean;
  onStartCareer: (state: PlayerDeskState) => void;
  onCancel?: () => void;
}

export const NewCareerSetupModal: React.FC<NewCareerSetupModalProps> = ({
  hasPriorCareer: hasPriorCareerProp,
  onStartCareer,
  onCancel,
}) => {
  const hasPriorCareer = hasPriorCareerProp ?? readCareerHistoryMeta().hasPriorCareer;
  const [startAnywhereEnabled, setStartAnywhereEnabled] = useState<boolean>(hasPriorCareer);
  const [startLevel, setStartLevel] = useState<CareerLevel>(1);
  const [firmTier, setFirmTier] = useState<FirmTier>('T1_BOUTIQUE');
  const [trackRole, setTrackRole] = useState<TrackRoleInput>('INVESTMENT');
  const [firmName, setFirmName] = useState<string>(DEFAULT_FIRM_NAMES.T1_BOUTIQUE);
  const [customSeed, setCustomSeed] = useState<string>('');
  const [setupError, setSetupError] = useState<string | null>(null);

  const handleTierChange = (nextTier: FirmTier) => {
    setFirmTier(nextTier);
    if (Object.values(DEFAULT_FIRM_NAMES).includes(firmName.trim()) || !firmName.trim()) {
      setFirmName(DEFAULT_FIRM_NAMES[nextTier]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError(null);
    try {
      const state = createNewCareer({
        startLevel,
        firmTier,
        trackRole,
        firmName: firmName.trim() || DEFAULT_FIRM_NAMES[firmTier],
        customSeed: customSeed.trim() || undefined,
        hasPriorCareer,
      });
      saveCareerState(state);
      onStartCareer(state);
    } catch (err) {
      setSetupError(err instanceof Error ? err.message : 'Unable to start career with selected rank.');
    }
  };

  const selectedLevelMeta = CAREER_LEVEL_TITLES[startLevel];
  const selectedLevelCfg = LEVEL_CONFIG[startLevel];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-career-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 overflow-y-auto"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden my-auto"
      >
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            CA Inter Financial Management Simulator
          </p>
          <h2 id="new-career-title" className="font-editorial text-2xl font-semibold mt-0.5">
            Configure New Desk &amp; Career
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Jump into any rank from Research Associate (L1) to CIO / Managing Partner (L8). All
            progress auto-saves locally.
          </p>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Role Track
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  [
                    'INVESTMENT',
                    'Investment Track',
                    'Buyside analyst → Portfolio Manager → CIO running live capital & LPs.',
                  ],
                  [
                    'ADVISORY',
                    'Advisory / CA Track',
                    'Associate → Manager → Managing Partner running valuations, M&A & filings.',
                  ],
                ] as Array<[TrackRoleInput, string, string]>
              ).map(([role, title, desc]) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setTrackRole(role)}
                  className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    trackRole === role
                      ? 'border-amber-700 bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  <div className="text-sm font-semibold">{title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label
              className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs ${
                hasPriorCareer
                  ? 'border-slate-200 dark:border-slate-800 cursor-pointer'
                  : 'border-dashed border-slate-300 dark:border-slate-700 opacity-75 cursor-not-allowed'
              }`}
              title={
                hasPriorCareer
                  ? 'Toggle to start directly at any level from L1 to L8.'
                  : 'Locked on your first run. Complete or reset a career once to unlock L1–L8 start-anywhere mode.'
              }
            >
              <input
                type="checkbox"
                checked={hasPriorCareer && startAnywhereEnabled}
                disabled={!hasPriorCareer}
                onChange={(e) => {
                  const enabled = e.target.checked;
                  setStartAnywhereEnabled(enabled);
                  if (!enabled && startLevel > 2) {
                    setStartLevel(1);
                  }
                }}
                className="mt-0.5 accent-amber-700"
              />
              <span>
                <span className="font-semibold">
                  Start-anywhere mode (only available after a career reset)
                </span>
                {!hasPriorCareer && (
                  <span className="block text-[11px] text-slate-500 mt-0.5">
                    First career starts at L1 (or L2 with reputation seed ≥ 60). Reset or finish a career to unlock L3–L8.
                  </span>
                )}
              </span>
            </label>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Starting Career Level (L1–L8)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {LEVELS.map((lvl) => {
                  const locked = lvl > 2 && !(hasPriorCareer && startAnywhereEnabled);
                  return (
                    <button
                      key={lvl}
                      type="button"
                      disabled={locked}
                      title={
                        locked
                          ? 'Unlocks after a career reset via start-anywhere mode.'
                          : `Start at L${lvl}`
                      }
                      onClick={() => setStartLevel(lvl)}
                      className={`py-2 rounded-md border font-mono text-xs font-semibold transition-colors ${
                        startLevel === lvl
                          ? 'border-amber-700 bg-amber-700 text-white dark:border-amber-500 dark:bg-amber-600 cursor-pointer'
                          : locked
                            ? 'border-slate-200 dark:border-slate-800 opacity-35 cursor-not-allowed'
                            : 'border-slate-200 dark:border-slate-800 hover:border-amber-600 cursor-pointer'
                      }`}
                    >
                      L{lvl}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                <strong className="text-slate-900 dark:text-slate-100">
                  {trackRole === 'INVESTMENT'
                    ? selectedLevelMeta.investmentTitle
                    : selectedLevelMeta.advisoryCaTitle}
                </strong>{' '}
                — {selectedLevelMeta.typicalAuthorityScope} ·{' '}
                <span className="font-mono">
                  {selectedLevelCfg.teamSlots} team slot(s) · {DEFAULT_ACTION_SLOTS_PER_CYCLE} actions/cycle
                </span>
              </p>
            </div>

            {startLevel === 8 && (
              <div className="p-3.5 rounded-lg border border-amber-400 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200 font-medium">
                L8 Mode: You are Managing Partner / CIO. Goal: maximize final reputation and Clean Book Score within 20 cycles. No further promotion ladder — your career arc is the firm&rsquo;s arc.
              </div>
            )}

            {setupError && (
              <div className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-xs text-rose-800 dark:text-rose-200">
                {setupError}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Firm Tier (T1–T4)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FIRM_TIERS.map((tier) => {
                const meta = FIRM_TIER_LABELS[tier];
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => handleTierChange(tier)}
                    className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      firmTier === tier
                        ? 'border-amber-700 bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <div className="text-xs font-semibold">{meta.label}</div>
                    <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-0.5 tabular-nums">
                      Pool ₹{meta.startingCapitalPoolCr} Cr · Line {Math.round(meta.borrowingLineMultiple * 100)}%
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Firm Name
              </label>
              <input
                type="text"
                value={firmName}
                onChange={(e) => setFirmName(e.target.value)}
                required
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Custom Seed (Optional)
              </label>
              <input
                type="text"
                value={customSeed}
                onChange={(e) => setCustomSeed(e.target.value)}
                placeholder="Auto-generated if blank"
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 bg-slate-50/70 dark:bg-slate-900/40">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="px-5 py-2 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-amber-500 cursor-pointer"
          >
            Launch Career Desk
          </button>
        </div>
      </form>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main Desk Shell
// ---------------------------------------------------------------------------

type DeskTab =
  | 'PIPELINE'
  | 'ANALYSIS'
  | 'ACTIONS'
  | 'PORTFOLIO'
  | 'DELIVERABLES'
  | 'EVENTS'
  | 'FIRM_LP'
  | 'CAREER'
  | 'ETHICS';

type DeliverableSubTab = 'EQUITY_CREDIT' | 'MACRO_MA_FILING';

export interface FmInterDeskShellProps {
  onBack?: () => void;
}

const navTabClass = (active: boolean) =>
  `px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
    active
      ? 'border-amber-700 text-amber-900 dark:border-amber-500 dark:text-amber-300'
      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
  }`;

export const FmInterDeskShell: React.FC<FmInterDeskShellProps> = ({ onBack }) => {
  const { hasFullModuleAccess, openPaymentModal } = useAuth();
  const hasFullFmAccess = hasFullModuleAccess('fm');
  const [deskState, setDeskState] = useState<PlayerDeskState | null>(() => loadCareerState());
  const [showSetupModal, setShowSetupModal] = useState<boolean>(() => loadCareerState() === null);
  const [activeTab, setActiveTab] = useState<DeskTab>('PIPELINE');
  const [deliverableSubTab, setDeliverableSubTab] =
    useState<DeliverableSubTab>('EQUITY_CREDIT');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(
    ALL_400_COMPANIES[0]?.id ?? 'FM-001'
  );
  const [defaultAction, setDefaultAction] = useState<CorporateActionType>('INVEST');
  const [evidenceByCompany, setEvidenceByCompany] = useState<
    Record<string, FiledEvidenceIndicator[]>
  >({});
  const [toast, setToast] = useState<string | null>(null);
  const [cycleSummary, setCycleSummary] = useState<CycleAdvanceSummary | null>(null);
  const [interruptDilemmaId, setInterruptDilemmaId] = useState<string | null>(null);
  const [tutorialStep, setTutorialStep] = useState<number>(0);
  const [tookLeaveThisCycle, setTookLeaveThisCycle] = useState<boolean>(false);
  const [showRulesModal, setShowRulesModal] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(() => !isGuideCompleted('fm_inter'));
  const [guideRunKey, setGuideRunKey] = useState<number>(0);

  const fmGuideSteps = useMemo<GuideStep[]>(
    () => [
      {
        id: 'fm-step-pipeline',
        target: 'fm-open-bprebear',
        title: '1. Open BPREBEAR from Pipeline',
        whereToClick: 'Click [Open] / [Inspect] on BPREBEAR (FM-001).',
        whatToDo: 'Start diligence by opening Bharat Precision Bearings Ltd inside the Analyst Workbench.',
        whatCanHappen: 'Public ratios look strong on the screener, but hidden audit flags stay locked until primary filings are reconciled.',
        scoringImpact: 'Prevents blind trades that hurt Reputation and Clean Book %.',
        onEnter: () => setActiveTab('PIPELINE'),
      },
      {
        id: 'fm-step-mgmt-tab',
        target: 'fm-tab-management',
        title: '2a. Open Management Deck',
        whereToClick: 'Click the [Management Deck] tab in the 3-Source Financial Data Room.',
        whatToDo: 'Compare Management presentations directly against Audited Financials to spot aggressive reporting.',
        whatCanHappen: 'Management decks often present EBITDA or profit numbers inflated above audited statements.',
        scoringImpact: 'Skipping reconciliation lets discrepancies slip into filings.',
        onEnter: () => {
          setSelectedCompanyId('FM-001');
          setActiveTab('ANALYSIS');
        },
      },
      {
        id: 'fm-step-flag',
        target: 'fm-flag-discrepancy',
        title: '2b. Flag Discrepancy',
        whereToClick: 'Click [Flag Discrepancy] on the highlighted / inflated line item.',
        whatToDo: 'Log a review flag whenever a presentation differs from audited figures (costs 1 slot).',
        whatCanHappen: 'Missing discrepancies drops Clean Book %, which triggers LP dissatisfaction and early redemption requests.',
        scoringImpact: 'Accurate flags protect Clean Book % and LP Satisfaction (0–100).',
      },
      {
        id: 'fm-step-wacc',
        target: 'fm-pillar-wacc',
        title: '3a. File Pillar 1 — WACC (Risk)',
        whereToClick: 'Click [File to Gate] inside Section 2: Cost of Capital (WACC).',
        whatToDo: 'Lock your market-value WACC and EVA spread into the Minimum Evidence Gate (costs 1 slot).',
        whatCanHappen: 'Progress moves from 0/3 toward 3/3 Core Pillars.',
        scoringImpact: 'Unlocks clean underwriting without the gate-bypass penalty.',
      },
      {
        id: 'fm-step-wc',
        target: 'fm-pillar-wc',
        title: '3b. File Pillar 2 — Working Capital',
        whereToClick: 'Click [File to Gate] inside Section 4: Working Capital & Operating Cycle.',
        whatToDo: 'File Gross Operating Cycle / CCC days to prove liquidity discipline (costs 1 slot).',
        whatCanHappen: 'Reveals any hidden funding gap if projected sales grow faster than cash conversion.',
        scoringImpact: 'Completes the Liquidity & WC pillar (2/3 Core Pillars).',
      },
      {
        id: 'fm-step-valuation',
        target: 'fm-pillar-valuation',
        title: '3c. File Pillar 3 — Valuation',
        whereToClick: 'Click [File to Gate] inside Section 7: Equity Valuation Range.',
        whatToDo: 'Blend DCF + P/E + EV/EBITDA to unlock all 3/3 Core Pillars (costs 1 slot).',
        whatCanHappen: 'Reveals Margin of Safety = (Blended Fair Value − CMP) / Blended Fair Value (e.g. negative % = overpriced).',
        scoringImpact: 'Unlocks disciplined trading on the Action Workbench.',
      },
      {
        id: 'fm-step-proceed',
        target: 'fm-proceed-actions',
        title: '4a. Proceed to Action Workbench',
        whereToClick: 'Click [Proceed to Action Workbench] at the top of the analysis card.',
        whatToDo: 'Move from research into capital allocation once 3/3 Core Pillars are green.',
        whatCanHappen: 'If you bypassed the gate earlier, trades carry a Clean Book & Reputation penalty.',
        scoringImpact: 'All 3 pillars verified keeps your trade clean.',
      },
      {
        id: 'fm-step-stay-tab',
        target: 'fm-action-stay',
        title: '4b. Choose STAY',
        whereToClick: 'Click the [Stay] button in the action bar.',
        whatToDo: 'When a stock looks overpriced (negative Margin of Safety), pass instead of overpaying.',
        whatCanHappen: 'Chasing an overvalued stock exposes your Capital Pool to valuation compression.',
        scoringImpact: 'Disciplined passes preserve Capital Pool and Reputation.',
        onEnter: () => setActiveTab('ACTIONS'),
      },
      {
        id: 'fm-step-stay-confirm',
        target: 'fm-stay-confirm',
        title: '4c. Confirm Underwriting Check',
        whereToClick: 'Tick the thesis confirmation checkbox.',
        whatToDo: 'Verify operating performance, balance sheet, and red-flag profile before logging STAY.',
        whatCanHappen: 'The Execute STAY button enforces this check so passive decisions are deliberate.',
        scoringImpact: 'Documents your rationale for the LP book.',
      },
      {
        id: 'fm-step-execute-stay',
        target: 'fm-execute-stay',
        title: '4d. Execute STAY',
        whereToClick: 'Click [Execute STAY (1 slot)].',
        whatToDo: 'Commit the pass decision for this cycle (costs 1 action slot).',
        whatCanHappen: 'Your Capital Pool stays intact for higher Margin of Safety opportunities.',
        scoringImpact: 'Protects Reputation and avoids overpayment drawdowns.',
      },
      {
        id: 'fm-step-advance',
        target: 'fm-advance-cycle',
        title: '4e. Advance Cycle',
        whereToClick: 'Click [Advance Cycle] in the top HUD bar.',
        whatToDo: 'Close the quarter to accrue interest, resolve holdings, check LP redemptions, and refresh your 6 Action Slots.',
        whatCanHappen: 'Opens the 7-step Post-Mortem Cycle Summary showing P&L, events, and career review.',
        scoringImpact: 'Drives Rank (#1–100), Reputation, and LP Satisfaction across cycles.',
      },
    ],
    []
  );

  const updateAndSave = (updater: (prev: PlayerDeskState) => PlayerDeskState) => {
    setDeskState((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveCareerState(next);
      return next;
    });
  };

  const curatedPipeline = useMemo(() => {
    if (!deskState) return [];
    return getPipelineForDesk(
      deskState.careerState.level,
      deskState.careerState.firmTier,
      deskState.randomSeed,
      deskState.currentCycle,
      12
    );
  }, [deskState]);

  const selectedCompany: CompanyRecord =
    COMPANIES_MAP[selectedCompanyId] ?? curatedPipeline[0] ?? ALL_400_COMPANIES[0];

  const selectedHolding = useMemo(
    () =>
      deskState?.portfolio.find(
        (p) => p.companyId === selectedCompany.id && p.status === 'ACTIVE'
      ),
    [deskState, selectedCompany.id]
  );

  const filedEvidenceForSelected = useMemo<FiledEvidenceIndicator[]>(() => {
    const manual = evidenceByCompany[selectedCompany.id] ?? [];
    if (!deskState) return manual;
    const reports = deskState.bookOfReports.filter((r) => r.companyId === selectedCompany.id);
    const derived: FiledEvidenceIndicator[] = [];
    for (const r of reports) {
      if (r.deliverableType === 'EQUITY_VALUATION') {
        derived.push({ key: 'dcf', value: r.keyValuationValue ?? 1, hasCalculationChain: true });
      }
      if (r.deliverableType === 'CREDIT_RESEARCH') {
        derived.push({ key: 'icr', value: 2.5, hasCalculationChain: true });
        derived.push({ key: 'currentratio', value: 1.4, hasCalculationChain: true });
      }
    }
    const merged = new Map<string, FiledEvidenceIndicator>();
    for (const d of derived) merged.set(d.key, d);
    for (const m of manual) merged.set(m.key, m);
    return Array.from(merged.values());
  }, [deskState, evidenceByCompany, selectedCompany.id]);

  const handleSelectCompany = (company: CompanyRecord) => {
    setSelectedCompanyId(company.id);
    setActiveTab('ANALYSIS');
    setToast(`Opened ${company.ticker} (${company.name}) in the Analysis Workbench.`);
  };

  const handleQuickAction = (pos: PortfolioPosition, action: CorporateActionType) => {
    setSelectedCompanyId(pos.companyId);
    setDefaultAction(action);
    setActiveTab('ACTIONS');
  };

  const handleExecuteAction = (payload: CorporateActionExecutionPayload) => {
    updateAndSave((prev) => {
      const investedDelta =
        payload.action === 'INVEST' || payload.action === 'AVERAGE_DOWN'
          ? payload.amountCr
          : 0;
      const cashDelta =
        payload.action === 'DIVEST' && payload.divestSummary
          ? payload.divestSummary.netAfterTaxProceedsCr
          : -(investedDelta - payload.borrowedCr);

      const nextBorrowed = Math.max(0, prev.borrowedAmountCr + payload.borrowedCr);
      const nextCapital = Math.max(0, prev.capitalPoolCr + cashDelta);

      const nextPortfolio = [...prev.portfolio];
      const existingIdx = nextPortfolio.findIndex(
        (p) => p.companyId === payload.companyId && p.status === 'ACTIVE'
      );

      if (payload.action === 'INVEST' && existingIdx === -1) {
        const cmp = COMPANIES_MAP[payload.companyId]?.financials3Y[2].sharePrice || 100;
        nextPortfolio.unshift({
          positionId: `POS-${prev.currentCycle}-${payload.companyId}`,
          companyId: payload.companyId,
          ticker: COMPANIES_MAP[payload.companyId]?.ticker ?? payload.companyId,
          companyName: COMPANIES_MAP[payload.companyId]?.name ?? payload.companyId,
          status: 'ACTIVE',
          entryCycle: prev.currentCycle,
          lastActionCycle: prev.currentCycle,
          investedCr: payload.amountCr,
          currentValueCr: payload.amountCr,
          averageEntryPrice: cmp,
          unitsCr: payload.amountCr / cmp,
          ownershipPct: payload.allocationPct,
          unrealisedPnlCr: 0,
          realisedPnlCr: 0,
          dividendsReceivedCr: 0,
          diligenceCompleted: !payload.bypassedEvidenceGate,
          discoveredRedFlagIds: [],
          reconciledDiscrepancyIds: [],
          marketImpactCostCr: payload.marketImpactCostCr ?? 0,
          personalCoInvestCr: payload.personalCoInvestCr ?? 0,
          disclosureFiled: payload.disclosureFiled,
          fyStakeAddedPct: payload.fyStakeAddedPct ?? 0,
          actionHistory: [
            {
              cycle: prev.currentCycle,
              action: payload.action,
              amountCr: payload.amountCr,
              note: payload.note,
            },
          ],
        });
      } else if (existingIdx >= 0) {
        const cur = nextPortfolio[existingIdx];
        nextPortfolio[existingIdx] = {
          ...cur,
          lastActionCycle: prev.currentCycle,
          investedCr:
            payload.action === 'AVERAGE_DOWN' ? cur.investedCr + payload.amountCr : cur.investedCr,
          currentValueCr:
            payload.action === 'AVERAGE_DOWN'
              ? cur.currentValueCr + payload.amountCr
              : payload.action === 'DIVEST' && payload.divestSummary?.exitFractionPct === 100
              ? 0
              : cur.currentValueCr,
          realisedPnlCr:
            payload.action === 'DIVEST' && payload.divestSummary
              ? round2(
                  cur.realisedPnlCr +
                    (payload.divestSummary.netAfterTaxProceedsCr -
                      cur.investedCr * (payload.divestSummary.exitFractionPct / 100))
                )
              : cur.realisedPnlCr,
          marketImpactCostCr: round2(
            (cur.marketImpactCostCr ?? 0) +
              (payload.marketImpactCostCr ?? payload.divestSummary?.impactCostCr ?? 0)
          ),
          personalCoInvestCr: round2(
            (cur.personalCoInvestCr ?? 0) + (payload.personalCoInvestCr ?? 0)
          ),
          disclosureFiled:
            payload.disclosureFiled !== undefined ? payload.disclosureFiled : cur.disclosureFiled,
          fyStakeAddedPct: round2(
            (cur.fyStakeAddedPct ?? 0) + (payload.fyStakeAddedPct ?? 0)
          ),
          status:
            payload.action === 'DIVEST' && payload.divestSummary?.exitFractionPct === 100
              ? 'EXITED'
              : payload.action === 'MERGE'
              ? 'MERGED'
              : payload.action === 'DISSOLVE'
              ? 'DISSOLVED'
              : 'ACTIVE',
          holdMemo: payload.holdMemo ?? cur.holdMemo,
          actionHistory: [
            ...cur.actionHistory,
            {
              cycle: prev.currentCycle,
              action: payload.action,
              amountCr: payload.amountCr,
              note: payload.note,
            },
          ],
        };
      }

      const draft = { ...prev };
      const slotRes = consumeActionSlots(draft, 'CORPORATE_ACTION');
      if (!slotRes.ok) return prev;

      return {
        ...draft,
        capitalPoolCr: round2(nextCapital),
        borrowedAmountCr: round2(nextBorrowed),
        reputation: clamp(prev.reputation - payload.reputationPenalty, 0, 100),
        cleanBookScore: clamp(prev.cleanBookScore - payload.cleanBookPenalty, 0, 100),
        portfolio: nextPortfolio,
        behaviouralBiases: {
          ...prev.behaviouralBiases,
          sunkCostFallacy: clamp(
            prev.behaviouralBiases.sunkCostFallacy + payload.sunkCostBiasPenalty,
            0,
            100
          ),
        },
      };
    });
    setToast(`${payload.action} executed for ${selectedCompany.ticker}.`);
  };

  const handleConsumeActionSlot = (actionKey: keyof typeof ACTION_SLOT_COSTS): boolean => {
    if (!deskState) return false;
    const cost = ACTION_SLOT_COSTS[actionKey] ?? 1;
    if (deskState.actionSlotsRemaining < cost) {
      setToast(
        `Insufficient action slots for ${actionKey.replace(/_/g, ' ')} (need ${cost}, have ${deskState.actionSlotsRemaining}/${DEFAULT_ACTION_SLOTS_PER_CYCLE}).`
      );
      return false;
    }
    updateAndSave((prev) => {
      const draft = { ...prev };
      const res = consumeActionSlots(draft, actionKey);
      return res.ok ? draft : prev;
    });
    return true;
  };

  /**
   * Full 7-Step Ordered Advance Cycle Pipeline:
   *  1. Accrue borrowing interest & Firm P&L
   *  2. Resolve due investment & hold outcomes
   *  3. Trigger corporate events / restatements / ethical dilemmas
   *  4. Process LP redemptions
   *  5. Run Promotion / Demotion check
   *  6. Surface Firm-Switch offers
   *  7. Render the Post-Mortem Learning Report
   */
  const handleAdvanceCycle = () => {
    if (!deskState) return;

    const prev = deskState;
    const completedCycle = prev.currentCycle;
    const nextCycle = completedCycle + 1;

    // 1. Accrue borrowing interest & Firm P&L
    const firmPnl = computeCycleFirmPnl(prev, { cycleReturnPct: 2.8 });

    // 2. Resolve due investment & hold outcomes
    let outcomesResolvedCount = 0;
    let fraudBlowupsCount = 0;
    let repDeltaFromOutcomes = 0;
    let personalCoInvestPnlDeltaCr = 0;
    let runningPersonalNetWorthCr = prev.personalNetWorthCr;
    let runningPersonalDrawdownPct = prev.personalDrawdownPct;
    let personalBankruptcyTriggered = false;

    const nextPortfolio: PortfolioPosition[] = prev.portfolio.map((pos) => {
      if (pos.status !== 'ACTIVE') return pos;
      const company = COMPANIES_MAP[pos.companyId];
      if (!company) return pos;

      if (pos.holdMemo && completedCycle >= pos.holdMemo.lockedAtCycle + pos.holdMemo.horizonCycles) {
        const res = resolveHoldOutcome(
          prev.randomSeed,
          pos,
          pos.holdMemo,
          pos.holdMemo.convictionScore,
          prev.macroRegime.name,
          { company, cycle: completedCycle }
        );
        outcomesResolvedCount += 1;
        repDeltaFromOutcomes += res.reputationDelta;
        const newVal = round2(Math.max(0.5, pos.currentValueCr * (1 + res.returnPct / 100)));
        return {
          ...pos,
          currentValueCr: newVal,
          unrealisedPnlCr: round2(newVal - pos.investedCr),
          resolvedOutcome: res.thesisValidated ? 'EXPECTED_RETURN' : 'BELOW_EXPECTED',
          holdOutcome: res.outcome,
          opportunityCostPct: res.opportunityCostPct,
          resolvedAtCycle: completedCycle,
        };
      }

      if (completedCycle - pos.entryCycle >= 2 && !pos.resolvedOutcome) {
        const analysisScore = pos.diligenceCompleted ? 78 : 48;
        const holdingCycles = Math.max(1, completedCycle - pos.entryCycle);
        const laggedMomentum = prev.macroRegime.sectorMomentum?.[company.sector];
        const res = resolveInvestmentOutcome(
          prev.randomSeed,
          company,
          analysisScore,
          pos.discoveredRedFlagIds,
          prev.macroRegime.name,
          completedCycle,
          pos.investedCr,
          holdingCycles,
          {
            sectorMomentumPct: laggedMomentum,
            marketCapCr: company.marketCapCr,
            liquidityScore: company.liquidityScore,
            totalCapitalPoolCr: prev.capitalPoolCr,
            personalCoInvestCr: pos.personalCoInvestCr ?? 0,
            personalNetWorthCr: runningPersonalNetWorthCr,
          }
        );
        outcomesResolvedCount += 1;
        if (res.fraudRevealed) fraudBlowupsCount += 1;
        repDeltaFromOutcomes += res.reputationDelta;
        personalCoInvestPnlDeltaCr = round2(personalCoInvestPnlDeltaCr + res.personalPnlCr);
        if (typeof res.updatedPersonalNetWorthCr === 'number') {
          runningPersonalNetWorthCr = res.updatedPersonalNetWorthCr;
        }
        if (res.personalDrawdownPct < 0) {
          runningPersonalDrawdownPct = res.personalDrawdownPct;
        }
        if (res.personalBankruptcyTriggered) {
          personalBankruptcyTriggered = true;
        }
        const newVal = round2(Math.max(0.5, pos.currentValueCr * (1 + res.returnPct / 100)));
        return {
          ...pos,
          currentValueCr: newVal,
          unrealisedPnlCr: round2(newVal - pos.investedCr),
          dividendsReceivedCr: round2(pos.dividendsReceivedCr + res.accumulatedDividendsCr),
          marketImpactCostCr: round2((pos.marketImpactCostCr ?? 0) + res.marketImpactCostCr),
          resolvedOutcome: res.outcome,
          resolvedAtCycle: completedCycle,
        };
      }

      return pos;
    });

    // Deduct personal lifestyle expenses per cycle
    const personalExpenseCr = computePersonalExpensesCr(
      prev.careerState.level,
      prev.personalLifestyleTier
    );
    runningPersonalNetWorthCr = round2(runningPersonalNetWorthCr - personalExpenseCr);
    if (runningPersonalNetWorthCr < 0 && !personalBankruptcyTriggered) {
      personalBankruptcyTriggered = true;
      repDeltaFromOutcomes -= 20;
    }

    // Advance macro regime for next cycle
    const macroResult = advanceMacroRegime(prev.macroRegime, prev.randomSeed, nextCycle, ALL_400_COMPANIES);

    // 3. Trigger corporate events / restatements / ethical dilemmas
    let triggeredDilemmaId: string | null = null;
    if (nextCycle % 2 === 0 || fraudBlowupsCount > 0) {
      const idx = (nextCycle + prev.ethicalLog.length) % ETHICAL_DILEMMAS.length;
      triggeredDilemmaId = ETHICAL_DILEMMAS[idx].id;
    }
    const eventsTriggeredNote = personalBankruptcyTriggered
      ? 'Personal bankruptcy triggered: rep −20, credit line cut 50%, LP raises frozen 4 cycles.'
      : triggeredDilemmaId
        ? 'New corporate events queued · Ethical compliance interrupt triggered.'
        : 'Corporate action & restatement queue refreshed for new cycle.';

    // 4. Process LP redemptions
    const breachedHolds = nextPortfolio.filter(
      (p) =>
        p.status === 'ACTIVE' &&
        p.holdMemo &&
        nextCycle > p.holdMemo.lockedAtCycle + p.holdMemo.horizonCycles
    ).length;
    const lpResult = processLpBehaviour(
      prev.lps,
      firmPnl.revenue.excessReturnAboveHurdlePct + 2,
      clamp(prev.reputation + repDeltaFromOutcomes, 0, 100),
      prev.cleanBookScore,
      breachedHolds
    );

    const interimState: PlayerDeskState = {
      ...prev,
      currentCycle: nextCycle,
      actionSlotsRemaining: DEFAULT_ACTION_SLOTS_PER_CYCLE,
      capitalPoolCr: round2(Math.max(10, prev.capitalPoolCr + firmPnl.netOperatingPnlCr)),
      borrowingLineCr: personalBankruptcyTriggered
        ? round2(prev.borrowingLineCr * 0.5)
        : prev.borrowingLineCr,
      lpFundraisingBlockedUntilCycle: personalBankruptcyTriggered
        ? nextCycle + 4
        : prev.lpFundraisingBlockedUntilCycle,
      personalNetWorthCr: runningPersonalNetWorthCr,
      personalDrawdownPct: runningPersonalDrawdownPct,
      personalExpensesCrPerCycle: personalExpenseCr,
      personalCoInvestPnlCr: round2(
        (prev.personalCoInvestPnlCr ?? 0) + personalCoInvestPnlDeltaCr
      ),
      reputation: clamp(prev.reputation + repDeltaFromOutcomes, 0, 100),
      macroRegime: macroResult.macroRegime,
      borrowingCostPct: round2(
        Math.max(
          6,
          macroResult.macroRegime.repoRatePct +
            macroResult.macroRegime.creditSpreadBps / 100 -
            Math.max(0, (prev.reputation - 50) * 0.025)
        )
      ),
      portfolio: nextPortfolio,
      taskQueue: prev.taskQueue.map((t) => ({ ...t })),
      firmPnlHistory: [...prev.firmPnlHistory, firmPnl.cyclePnlEntry],
      lps: lpResult.updatedLps,
      tutorialSeen: true,
      careerState: {
        ...prev.careerState,
        cyclesAtCurrentLevel: prev.careerState.cyclesAtCurrentLevel + 1,
      },
    };

    // Energy rest & burnout check (skip penalty if player took full leave this cycle)
    const energyUpdated = tookLeaveThisCycle
      ? { ...interimState, energyLevel: 100, burnoutFlag: false }
      : applyEndOfCycleEnergyAndBurnout(interimState);

    // Mark unfinished tasks MISSED, record missedTasksThisCycle, clear queue & generate fresh cycle tasks
    advanceDeskCycleTasks(energyUpdated, nextCycle);

    // 5. Run Promotion / Demotion check (recomputes Clean-Book Score, SEBI disclosures, cohort percentile, biases)
    const currentRank = computeCohortRanking(energyUpdated, 100);
    const careerReview = evaluateCycleCareerReview(energyUpdated, {
      companiesById: COMPANIES_MAP,
      peerPercentile: currentRank.percentile,
      forfeitPpThisCycle: tookLeaveThisCycle,
    });
    const finalState: PlayerDeskState = {
      ...energyUpdated,
      reputation: clamp(
        energyUpdated.reputation + careerReview.reputationPenaltyFromDisclosures,
        0,
        100
      ),
      cleanBookScore: careerReview.cleanBookScore,
      ethicalLog:
        careerReview.complianceLogEntries.length > 0
          ? [...careerReview.complianceLogEntries, ...energyUpdated.ethicalLog]
          : energyUpdated.ethicalLog,
      behaviouralBiases: careerReview.nextBehaviouralBiases,
      careerState: careerReview.nextCareerState,
      ...(careerReview.finalCareerReport
        ? { finalCareerReport: careerReview.finalCareerReport }
        : {}),
    };

    // 6. Surface Firm-Switch offers
    const firmSwitchOfferNote =
      finalState.cleanBookScore >= 70
        ? 'Clean Book ≥70% — eligible for +1 lateral jump offers in Career & Firm Switch.'
        : 'T1–T4 firm switch offers refreshed in the Career & Firm Switch tab.';

    // Save state & render step 7 (Post-Mortem Learning Report)
    saveCareerState(finalState);
    setDeskState(finalState);
    setTookLeaveThisCycle(false);
    setCycleSummary({
      completedCycle,
      nextCycle,
      macroRegimeLabel: macroResult.macroRegime.name.replace(/_/g, ' '),
      firmNetPnlCr: firmPnl.netOperatingPnlCr,
      borrowingInterestCr: firmPnl.costs.borrowingInterestCr,
      outcomesResolvedCount,
      fraudBlowupsCount,
      eventsTriggeredNote,
      redemptionsCount: lpResult.redemptionRequests.length,
      careerOutcome: careerReview.outcome,
      careerNarrative: careerReview.narrativeSummary,
      firmSwitchOfferNote,
    });
    if (triggeredDilemmaId) {
      setInterruptDilemmaId(triggeredDilemmaId);
    }
  };

  const activeCashCr = useMemo(() => {
    if (!deskState) return 0;
    const deployed = deskState.portfolio
      .filter((p) => p.status === 'ACTIVE')
      .reduce((s, p) => s + p.currentValueCr, 0);
    return Math.max(0, round2(deskState.capitalPoolCr - deployed));
  }, [deskState]);

  const activeInterruptDilemma = useMemo(
    () => ETHICAL_DILEMMAS.find((d) => d.id === interruptDilemmaId) ?? null,
    [interruptDilemmaId]
  );

  const cohortRanking = useMemo(
    () => (deskState ? computeCohortRanking(deskState, 100) : null),
    [deskState]
  );

  if (!deskState) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
        <NewCareerSetupModal
          onStartCareer={(state) => {
            setDeskState(state);
            setShowSetupModal(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Compact Sticky Top HUD */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Studio
                </button>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-editorial text-lg font-semibold leading-tight truncate">
                    FM Inter — Investor&rsquo;s Desk
                  </h1>
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-[11px] font-mono font-semibold text-orange-800 dark:text-orange-300 whitespace-nowrap shrink-0">
                    CA Inter · Paper 6A
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                  <strong className="text-slate-900 dark:text-slate-100">
                    L{deskState.careerState.level} · {deskState.careerState.currentTitle}
                  </strong>{' '}
                  · {deskState.careerState.firmName}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
              <span className="hidden lg:inline-block font-mono text-[11px] font-semibold px-2 py-1 rounded border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-300">
                {deskState.macroRegime.name.replace(/_/g, ' ')}
              </span>
              <button
                type="button"
                onClick={() => setShowRulesModal(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Rules &amp; Scoring</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  resetGuideCompleted('fm_inter');
                  setActiveTab('PIPELINE');
                  setGuideRunKey((k) => k + 1);
                  setShowGuide(true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer whitespace-nowrap"
                title="Replay interactive spotlight guide"
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Replay Guide</span>
              </button>
              <button
                type="button"
                data-guide-target="fm-advance-cycle"
                onClick={handleAdvanceCycle}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-amber-500 cursor-pointer whitespace-nowrap"
              >
                <FastForward className="w-3.5 h-3.5" /> Advance Cycle
              </button>
              <button
                type="button"
                onClick={() => {
                  markPriorCareerHistory(
                    deskState.finalCareerReport ? `L8_GRADE_${deskState.finalCareerReport.grade}` : 'USER_RESET'
                  );
                  setShowSetupModal(true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-amber-700 cursor-pointer whitespace-nowrap"
                title="Start New Career (unlocks start-anywhere mode)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">New Career</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums pt-1 border-t border-slate-100 dark:border-slate-900">
            <span>
              <span className="text-slate-500 dark:text-slate-400">Cycle </span>
              <strong className="font-mono">#{deskState.currentCycle}</strong>
            </span>
            <span>
              <span className="text-slate-500 dark:text-slate-400">Slots </span>
              <strong
                className={`font-mono ${
                  deskState.actionSlotsRemaining === 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : deskState.actionSlotsRemaining <= 1
                      ? 'text-amber-700 dark:text-amber-400'
                      : ''
                }`}
              >
                {deskState.actionSlotsRemaining} / {DEFAULT_ACTION_SLOTS_PER_CYCLE} remaining
              </strong>
            </span>
            <span>
              <span className="text-slate-500 dark:text-slate-400">Capital Pool </span>
              <strong className="font-mono">{fmtCr(deskState.capitalPoolCr)}</strong>
            </span>
            <span>
              <span className="text-slate-500 dark:text-slate-400">Debt </span>
              <strong className="font-mono">
                {fmtCr(deskState.borrowedAmountCr)} ({deskState.borrowingCostPct.toFixed(1)}%)
              </strong>
            </span>
            <span>
              <span className="text-slate-500 dark:text-slate-400">Rep </span>
              <strong className="font-mono">{Math.round(deskState.reputation)}/100</strong>
            </span>
            <span>
              <span className="text-slate-500 dark:text-slate-400">Clean Book </span>
              <strong className="font-mono">{Math.round(deskState.cleanBookScore)}%</strong>
            </span>
            {cohortRanking && (
              <span className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                Rank #{cohortRanking.rank} / {cohortRanking.total} (top {cohortRanking.percentile}%)
              </span>
            )}
            <span className="text-slate-500 dark:text-slate-400">
              Personal{' '}
              <strong
                className={`font-mono ${
                  deskState.personalNetWorthCr < 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {fmtCr(deskState.personalNetWorthCr, 2)}
              </strong>
              {(deskState.personalCoInvestPnlCr ?? 0) !== 0 && (
                <span
                  className={`ml-1 font-mono ${
                    (deskState.personalCoInvestPnlCr ?? 0) >= 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  ({(deskState.personalCoInvestPnlCr ?? 0) >= 0 ? '+' : ''}
                  {fmtCr(deskState.personalCoInvestPnlCr ?? 0, 2)})
                </span>
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-slate-500 dark:text-slate-400">Energy</span>
              <span className="inline-block w-14 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <span
                  className={`block h-full transition-all ${
                    deskState.energyLevel >= 60
                      ? 'bg-emerald-600'
                      : deskState.energyLevel >= 20
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                  }`}
                  style={{ width: `${clamp(deskState.energyLevel, 0, 100)}%` }}
                />
              </span>
              <strong className="font-mono text-[11px]">{Math.round(deskState.energyLevel)}</strong>
              {deskState.burnoutFlag && (
                <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 font-mono text-[10px] font-semibold">
                  BURNOUT
                </span>
              )}
              {(deskState.burnoutFlag || deskState.energyLevel < 30) && (
                <button
                  type="button"
                  onClick={() => {
                    updateAndSave((prev) => takeBurnoutLeave(prev));
                    setTookLeaveThisCycle(true);
                    setToast('Took burnout leave: energy restored to 100, remaining slots cleared, cycle PP forfeited.');
                  }}
                  className="px-2 py-0.5 rounded border border-rose-400 text-rose-700 dark:text-rose-300 text-[10px] font-semibold cursor-pointer"
                >
                  Take Leave
                </button>
              )}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="max-w-[1440px] mx-auto px-3 sm:px-5 flex items-center gap-0.5 overflow-x-auto border-t border-slate-200 dark:border-slate-800">
          <button type="button" onClick={() => setActiveTab('PIPELINE')} className={navTabClass(activeTab === 'PIPELINE')}>
            Pipeline (400)
          </button>
          <button type="button" onClick={() => setActiveTab('ANALYSIS')} className={navTabClass(activeTab === 'ANALYSIS')}>
            Analyze · {selectedCompany.ticker}
          </button>
          <button type="button" onClick={() => setActiveTab('ACTIONS')} className={navTabClass(activeTab === 'ACTIONS')}>
            Actions
          </button>
          <button type="button" onClick={() => setActiveTab('PORTFOLIO')} className={navTabClass(activeTab === 'PORTFOLIO')}>
            Portfolio ({deskState.portfolio.filter((p) => p.status === 'ACTIVE').length})
          </button>
          <button type="button" onClick={() => setActiveTab('DELIVERABLES')} className={navTabClass(activeTab === 'DELIVERABLES')}>
            Deliverables ({deskState.bookOfReports.length})
          </button>
          <button type="button" onClick={() => setActiveTab('EVENTS')} className={navTabClass(activeTab === 'EVENTS')}>
            <span className="inline-flex items-center gap-1">
              {!hasFullFmAccess && <Lock className="w-3 h-3 text-amber-600" aria-hidden={true} />}
              <span>Events &amp; Info</span>
            </span>
          </button>
          <button type="button" onClick={() => setActiveTab('FIRM_LP')} className={navTabClass(activeTab === 'FIRM_LP')}>
            <span className="inline-flex items-center gap-1">
              {!hasFullFmAccess && <Lock className="w-3 h-3 text-amber-600" aria-hidden={true} />}
              <span>Firm &amp; LPs</span>
            </span>
          </button>
          <button type="button" onClick={() => setActiveTab('CAREER')} className={navTabClass(activeTab === 'CAREER')}>
            <span className="inline-flex items-center gap-1">
              {!hasFullFmAccess && <Lock className="w-3 h-3 text-amber-600" aria-hidden={true} />}
              <span>Career &amp; Switch</span>
            </span>
          </button>
          <button type="button" onClick={() => setActiveTab('ETHICS')} className={navTabClass(activeTab === 'ETHICS')}>
            <span className="inline-flex items-center gap-1">
              {!hasFullFmAccess && <Lock className="w-3 h-3 text-amber-600" aria-hidden={true} />}
              <span>Post-Mortem</span>
            </span>
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-4">
        {!hasFullFmAccess && (
          <div className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-slate-600 dark:text-slate-300">
              <strong className="text-emerald-700 dark:text-emerald-400">Free flagship included:</strong>{' '}
              Full 5-tab Core Analyst Desk (Pipeline, Analyze, Actions, Portfolio &amp; Deliverables). Unlock Events, Firm &amp; LPs, Career &amp; Post-Mortem with Pro ({formatInr(99)}/mo).
            </p>
            <button
              type="button"
              onClick={() => openPaymentModal('monthly-all-access', 'plans')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F2942] hover:bg-[#173a5c] text-white font-semibold cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden={true} />
              <span>Unlock Pro · {formatInr(99)}/mo</span>
            </button>
          </div>
        )}
        {toast && (
          <div className="px-4 py-2.5 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>{toast}</span>
            <button type="button" onClick={() => setToast(null)} className="underline font-semibold cursor-pointer shrink-0">
              Dismiss
            </button>
          </div>
        )}

        {/* 1-Cycle Onboarding Tutorial Tooltip Sequence */}
        {deskState.currentCycle === 1 && !deskState.tutorialSeen && (
          <div className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="space-y-1 max-w-2xl">
              <div className="text-[10px] font-mono uppercase tracking-[0.12em] font-semibold text-amber-800 dark:text-amber-400">
                Quick Desk Tour · Step {tutorialStep + 1} of 3
              </div>
              {tutorialStep === 0 && (
                <p>
                  <strong>Capital Pool &amp; Debt:</strong> Your desk starts with{' '}
                  <span className="font-mono">{fmtCr(deskState.capitalPoolCr)}</span> and a{' '}
                  <span className="font-mono">{fmtCr(deskState.borrowingLineCr)}</span> credit line.
                  Positions draw from this pool; borrowing accrues quarterly interest when you advance a cycle.
                </p>
              )}
              {tutorialStep === 1 && (
                <p>
                  <strong>Action Slots ({deskState.actionSlotsRemaining}/{DEFAULT_ACTION_SLOTS_PER_CYCLE}):</strong>{' '}
                  Every research flag, deliverable filing, corporate action, and LP pitch consumes slots.
                  Slots reset each cycle — unfinished tasks are marked MISSED and deduct from Clean Book Score.
                </p>
              )}
              {tutorialStep === 2 && (
                <p>
                  <strong>Evidence Gate:</strong> Open any company in the Analysis Workbench, reconcile messy data
                  and chain calculations, then file key ratios to unlock clean trade execution on the Actions tab.
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {tutorialStep < 2 ? (
                <button
                  type="button"
                  onClick={() => setTutorialStep((s) => s + 1)}
                  className="px-3 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white font-semibold cursor-pointer"
                >
                  Next Tip
                </button>
              ) : null}
              <button
                type="button"
                onClick={() =>
                  updateAndSave((prev) => ({
                    ...prev,
                    tutorialSeen: true,
                  }))
                }
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
              >
                {tutorialStep < 2 ? 'Skip Tour' : 'Got It'}
              </button>
            </div>
          </div>
        )}

        {/* L8 Managing Partner / CIO Final Career Report Card */}
        {deskState.finalCareerReport && (
          <div className="p-5 rounded-xl border border-emerald-400 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/25 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-emerald-800 dark:text-emerald-300">
                  L8 Arc Complete · Cycle #{deskState.finalCareerReport.completedAtCycle}
                </p>
                <h3 className="font-editorial text-xl font-semibold mt-0.5">
                  Final Career Report Card
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-emerald-600 text-white font-mono text-lg font-bold">
                Grade {deskState.finalCareerReport.grade}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs font-mono tabular-nums">
              <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-emerald-200 dark:border-emerald-800">
                <span className="block font-sans text-[10px] text-slate-500">Final Reputation</span>
                <strong className="text-base">{deskState.finalCareerReport.finalReputation}/100</strong>
              </div>
              <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-emerald-200 dark:border-emerald-800">
                <span className="block font-sans text-[10px] text-slate-500">Clean Book Score</span>
                <strong className="text-base">{deskState.finalCareerReport.finalCleanBookScore}/100</strong>
              </div>
              <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-emerald-200 dark:border-emerald-800">
                <span className="block font-sans text-[10px] text-slate-500">Total PP Accumulated</span>
                <strong className="text-base">{deskState.finalCareerReport.totalPpAccumulated}</strong>
              </div>
              <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-emerald-200 dark:border-emerald-800">
                <span className="block font-sans text-[10px] text-slate-500">Book Size</span>
                <strong className="text-base">{deskState.finalCareerReport.bookSize} report(s)</strong>
              </div>
              <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-emerald-200 dark:border-emerald-800">
                <span className="block font-sans text-[10px] text-slate-500">Peer Percentile</span>
                <strong className="text-base">
                  {deskState.finalCareerReport.peerPercentile !== null
                    ? `${deskState.finalCareerReport.peerPercentile}th`
                    : 'N/A'}
                </strong>
              </div>
            </div>
          </div>
        )}

        {/* 7-Step Cycle Close & Post-Mortem Learning Summary */}
        {cycleSummary && (
          <div className="p-5 rounded-xl border border-amber-400 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/25 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-900 dark:text-amber-300">
                  Cycle #{cycleSummary.completedCycle} Closed → Entered Cycle #{cycleSummary.nextCycle} ({cycleSummary.macroRegimeLabel})
                </p>
                <h3 className="font-editorial text-lg font-semibold mt-0.5">
                  Cycle Advance Pipeline &amp; Post-Mortem Summary
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCycleSummary(null)}
                aria-label="Close cycle summary"
                className="p-1 rounded hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {[
                `1. Firm P&L & Interest: ${cycleSummary.firmNetPnlCr >= 0 ? '+' : ''}${fmtCr(cycleSummary.firmNetPnlCr)} (Interest ${fmtCr(cycleSummary.borrowingInterestCr)})`,
                `2. Outcomes Resolved: ${cycleSummary.outcomesResolvedCount} holding(s)${cycleSummary.fraudBlowupsCount > 0 ? ` · ${cycleSummary.fraudBlowupsCount} FRAUD blowup(s)!` : ''}`,
                `3. Events & Ethics: ${cycleSummary.eventsTriggeredNote}`,
                `4. LP Redemptions: ${cycleSummary.redemptionsCount} pending request(s)`,
                `5. Career Review: ${cycleSummary.careerOutcome} — ${cycleSummary.careerNarrative}`,
                `6. Firm Switches: ${cycleSummary.firmSwitchOfferNote}`,
              ].map((line) => (
                <div key={line} className="p-2.5 rounded-md bg-white/80 dark:bg-slate-950/70 border border-amber-200 dark:border-amber-800/70 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('ETHICS');
                  setCycleSummary(null);
                }}
                className="px-3.5 py-1.5 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
              >
                Open 4-Quadrant Post-Mortem Report
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('CAREER');
                  setCycleSummary(null);
                }}
                className="px-3.5 py-1.5 rounded-md border border-amber-700 text-xs font-semibold cursor-pointer"
              >
                View Career &amp; Firm Switch Offers
              </button>
              {cycleSummary.redemptionsCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('FIRM_LP');
                    setCycleSummary(null);
                  }}
                  className="px-3.5 py-1.5 rounded-md border border-rose-500 text-rose-800 dark:text-rose-300 text-xs font-semibold cursor-pointer"
                >
                  Respond to LP Redemptions
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'PIPELINE' && (
          <DealPipelineView
            selectedCompanyId={selectedCompany.id}
            heldCompanyIds={deskState.portfolio.filter((p) => p.status === 'ACTIVE').map((p) => p.companyId)}
            curatedPipelineIds={curatedPipeline.map((c) => c.id)}
            onSelectCompany={handleSelectCompany}
          />
        )}

        {activeTab === 'ANALYSIS' && (
          <CompanyAnalysisWorkbench
            company={selectedCompany}
            infoTier={LEVEL_CONFIG[deskState.careerState.level].infoQualityTier}
            macroRegime={deskState.macroRegime}
            initialFiledEvidence={filedEvidenceForSelected}
            actionSlotsRemaining={deskState.actionSlotsRemaining}
            onConsumeActionSlot={handleConsumeActionSlot}
            onEvidenceChange={(nextEv) =>
              setEvidenceByCompany((prev) => ({ ...prev, [selectedCompany.id]: nextEv }))
            }
            onProceedToActions={() => setActiveTab('ACTIONS')}
          />
        )}

        {activeTab === 'ACTIONS' && (
          <CorporateActionWorkbench
            company={selectedCompany}
            currentCycle={deskState.currentCycle}
            careerLevel={deskState.careerState.level}
            capitalPoolCr={deskState.capitalPoolCr}
            cashCr={activeCashCr}
            borrowingLineCr={deskState.borrowingLineCr}
            borrowedAmountCr={deskState.borrowedAmountCr}
            borrowingCostPct={deskState.borrowingCostPct}
            holding={selectedHolding}
            portfolio={deskState.portfolio}
            companiesMap={COMPANIES_MAP}
            filedEvidence={filedEvidenceForSelected}
            defaultAction={defaultAction}
            actionSlotsRemaining={deskState.actionSlotsRemaining}
            personalNetWorthCr={deskState.personalNetWorthCr}
            personalCoInvestPct={deskState.personalCoInvestPct}
            deskState={deskState}
            onExecuteAction={handleExecuteAction}
          />
        )}

        {activeTab === 'PORTFOLIO' && (
          <PortfolioRiskDashboard
            portfolio={deskState.portfolio}
            companiesMap={COMPANIES_MAP}
            currentCycle={deskState.currentCycle}
            capitalPoolCr={deskState.capitalPoolCr}
            cashCr={activeCashCr}
            macroRegime={deskState.macroRegime}
            onQuickAction={handleQuickAction}
          />
        )}

        {activeTab === 'DELIVERABLES' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <button
                type="button"
                onClick={() => setDeliverableSubTab('EQUITY_CREDIT')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  deliverableSubTab === 'EQUITY_CREDIT'
                    ? 'bg-slate-900 dark:bg-amber-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Equity Valuation &amp; Credit Note
              </button>
              <button
                type="button"
                onClick={() => setDeliverableSubTab('MACRO_MA_FILING')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  deliverableSubTab === 'MACRO_MA_FILING'
                    ? 'bg-slate-900 dark:bg-amber-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Macro Brief, M&amp;A Pitchbook &amp; Regulatory Filings
              </button>
            </div>

            {deliverableSubTab === 'EQUITY_CREDIT' ? (
              <DeliverableEquityCredit
                company={selectedCompany}
                currentCycle={deskState.currentCycle}
                macroRegime={deskState.macroRegime}
                actionSlotsRemaining={deskState.actionSlotsRemaining}
                onSubmitReport={(payload) => {
                  const burnoutPenalty = deskState.burnoutFlag ? 15 : 0;
                  const adjustedScore = clamp((payload.report.score ?? payload.grade.totalScore) - burnoutPenalty, 0, 100);
                  updateAndSave((prev) => {
                    const draft = { ...prev };
                    const slotRes = consumeActionSlots(draft, 'DELIVERABLE_SUBMIT');
                    if (!slotRes.ok) return prev;
                    return {
                      ...draft,
                      bookOfReports: [{ ...payload.report, score: adjustedScore }, ...prev.bookOfReports],
                      reputation: clamp(prev.reputation + payload.grade.reputationDelta, 0, 100),
                    };
                  });
                  setToast(`Filed ${payload.report.title} (${adjustedScore}/100${burnoutPenalty > 0 ? ' · −15 burnout' : ''} · −${ACTION_SLOT_COSTS.DELIVERABLE_SUBMIT} slots).`);
                }}
              />
            ) : (
              <DeliverableMacroMaFiling
                company={selectedCompany}
                candidateTargets={curatedPipeline.filter((c) => c.id !== selectedCompany.id)}
                macroRegime={deskState.macroRegime}
                currentCycle={deskState.currentCycle}
                portfolio={deskState.portfolio}
                companiesMap={COMPANIES_MAP}
                actionSlotsRemaining={deskState.actionSlotsRemaining}
                onSubmitReport={(payload) => {
                  const burnoutPenalty = deskState.burnoutFlag ? 15 : 0;
                  const adjustedScore = clamp((payload.report.score ?? payload.grade.totalScore) - burnoutPenalty, 0, 100);
                  updateAndSave((prev) => {
                    const draft = { ...prev };
                    const slotRes = consumeActionSlots(draft, 'DELIVERABLE_SUBMIT');
                    if (!slotRes.ok) return prev;
                    return {
                      ...draft,
                      bookOfReports: [{ ...payload.report, score: adjustedScore }, ...prev.bookOfReports],
                      reputation: clamp(prev.reputation + payload.grade.reputationDelta, 0, 100),
                      cleanBookScore: clamp(prev.cleanBookScore + payload.grade.cleanBookScoreDelta, 0, 100),
                      borrowingCostPct: round2(
                        Math.max(6, prev.borrowingCostPct + payload.grade.borrowingCostDeltaBps / 100)
                      ),
                    };
                  });
                  setToast(`Filed ${payload.report.title} (${adjustedScore}/100${burnoutPenalty > 0 ? ' · −15 burnout' : ''} · −${ACTION_SLOT_COSTS.DELIVERABLE_SUBMIT} slots).`);
                }}
              />
            )}
          </div>
        )}

        {!hasFullFmAccess &&
          (activeTab === 'EVENTS' ||
            activeTab === 'FIRM_LP' ||
            activeTab === 'CAREER' ||
            activeTab === 'ETHICS') && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center space-y-4 max-w-xl mx-auto my-8">
              <div className="w-11 h-11 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5 text-amber-700 dark:text-amber-400" aria-hidden={true} />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-400">
                  PRO MEMBERSHIP · {formatInr(99)}/MONTH
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F2942] dark:text-white">
                  Unlock the Executive Suite
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Events &amp; Info Desk, Firm P&amp;L &amp; LP Fundraising, Career &amp; Firm Switch (T1–T4 / L1–L8), and Ethics &amp; Post-Mortem are included in the Pro Monthly Pass ({formatInr(99)}/mo). Your 5-tab Core Analyst Desk stays free.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('PIPELINE')}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
                >
                  Back to Core Desk
                </button>
                <button
                  type="button"
                  onClick={() => openPaymentModal('monthly-all-access', 'plans')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer tabular-nums"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden={true} />
                  <span>Subscribe · {formatInr(99)}/mo</span>
                </button>
              </div>
            </div>
          )}

        {activeTab === 'EVENTS' && hasFullFmAccess && (
          <EventsAndInfoDesk
            companies={curatedPipeline.length > 0 ? curatedPipeline : ALL_400_COMPANIES.slice(0, 12)}
            holdings={deskState.portfolio}
            currentCycle={deskState.currentCycle}
            careerLevel={deskState.careerState.level}
            actionSlotsRemaining={deskState.actionSlotsRemaining}
            researchBudgetCr={Math.max(5, round2(deskState.capitalPoolCr * 0.02))}
            randomSeed={deskState.randomSeed}
            onResolveEvent={(evt) => {
              updateAndSave((prev) => ({
                ...prev,
                capitalPoolCr: Math.max(0, prev.capitalPoolCr + evt.cashImpactCr),
                reputation: clamp(prev.reputation + evt.reputationDelta, 0, 100),
                cleanBookScore: clamp(prev.cleanBookScore + evt.cleanBookDelta, 0, 100),
              }));
            }}
            onInfoAction={(info) => {
              updateAndSave((prev) => {
                const draft = { ...prev };
                if (info.slotCost > 0) {
                  const key =
                    info.kind === 'MGMT_CALL' ? 'MANAGEMENT_CALL' : 'CHANNEL_CHECK';
                  const slotRes = consumeActionSlots(draft, key);
                  if (!slotRes.ok) return prev;
                }
                return {
                  ...draft,
                  reputation: clamp(prev.reputation + info.reputationDelta, 0, 100),
                  cleanBookScore: clamp(prev.cleanBookScore + info.cleanBookDelta, 0, 100),
                };
              });
            }}
            onResolveRestatement={(r) => {
              updateAndSave((prev) => ({
                ...prev,
                reputation: clamp(prev.reputation + r.reputationDelta, 0, 100),
                cleanBookScore: clamp(prev.cleanBookScore + r.cleanBookDelta, 0, 100),
              }));
            }}
          />
        )}

        {activeTab === 'FIRM_LP' && hasFullFmAccess && (
          <FirmAndLpDashboard
            deskState={deskState}
            onConsumeActionSlot={handleConsumeActionSlot}
            onAdjustBorrowing={(deltaCr) => {
              updateAndSave((prev) => ({
                ...prev,
                borrowedAmountCr: round2(
                  clamp(prev.borrowedAmountCr + deltaCr, 0, prev.borrowingLineCr)
                ),
                capitalPoolCr: round2(Math.max(0, prev.capitalPoolCr + deltaCr)),
              }));
            }}
            onResolveRedemption={(res) => {
              updateAndSave((prev) => ({
                ...prev,
                capitalPoolCr: round2(Math.max(0, prev.capitalPoolCr - res.capitalOutflowCr)),
                reputation: clamp(prev.reputation + res.reputationDelta, 0, 100),
                lps: prev.lps.map((l) => (l.lpId === res.updatedLp.lpId ? res.updatedLp : l)),
              }));
            }}
            onAddNewLp={(res) => {
              if (!res.newLp) {
                if (res.feedback?.[0]) setToast(res.feedback[0]);
                return;
              }
              updateAndSave((prev) => {
                if (
                  typeof prev.lpFundraisingBlockedUntilCycle === 'number' &&
                  prev.currentCycle <= prev.lpFundraisingBlockedUntilCycle
                ) {
                  setToast(
                    `LP fundraising frozen through Cycle #${prev.lpFundraisingBlockedUntilCycle} following personal bankruptcy.`
                  );
                  return prev;
                }
                return {
                  ...prev,
                  lps: [res.newLp!, ...prev.lps],
                  capitalPoolCr: round2(prev.capitalPoolCr + res.offeredCommitmentCr),
                  reputation: clamp(prev.reputation + res.reputationDelta, 0, 100),
                };
              });
            }}
          />
        )}

        {activeTab === 'CAREER' && hasFullFmAccess && (
          <CareerAndFirmSwitchView
            deskState={deskState}
            onSwitchFirm={(nextState) => {
              saveCareerState(nextState);
              setDeskState(nextState);
              setToast(`Switched to ${nextState.careerState.firmName} at L${nextState.careerState.level}.`);
            }}
            onCultureChange={(nextCulture) => {
              updateAndSave((prev) => ({
                ...prev,
                firmCultureScore: nextCulture,
              }));
            }}
            onTeamChange={(nextTeam, nextCulture, slotCost) => {
              if (slotCost > 0 && deskState.actionSlotsRemaining < slotCost) {
                setToast(
                  `Insufficient action slots for team delegation (need ${slotCost}, have ${deskState.actionSlotsRemaining}).`
                );
                return false;
              }
              updateAndSave((prev) => ({
                ...prev,
                team: nextTeam,
                firmCultureScore: nextCulture,
                actionSlotsRemaining: Math.max(0, prev.actionSlotsRemaining - slotCost),
              }));
              return true;
            }}
          />
        )}

        {activeTab === 'ETHICS' && hasFullFmAccess && (
          <EthicsAndPostMortem
            currentCycle={deskState.currentCycle}
            portfolio={deskState.portfolio}
            reports={deskState.bookOfReports}
            biases={deskState.behaviouralBiases}
            ethicalLog={deskState.ethicalLog}
            missedOpportunities={deskState.missedOpportunities}
            cohortRanking={cohortRanking}
            playerReputation={deskState.reputation}
            playerCleanBook={deskState.cleanBookScore}
            onResolveDilemma={(res) => {
              updateAndSave((prev) => ({
                ...prev,
                reputation: clamp(prev.reputation + res.reputationDelta, 0, 100),
                cleanBookScore: clamp(prev.cleanBookScore + res.cleanBookDelta, 0, 100),
                ethicalLog: [res.logEntry, ...prev.ethicalLog],
              }));
            }}
          />
        )}
      </main>

      {showSetupModal && (
        <NewCareerSetupModal
          hasPriorCareer={deskState.history?.hasPriorCareer || readCareerHistoryMeta().hasPriorCareer}
          onStartCareer={(state) => {
            setDeskState(state);
            setShowSetupModal(false);
            setTutorialStep(0);
            setActiveTab('PIPELINE');
            resetGuideCompleted('fm_inter');
            setGuideRunKey((k) => k + 1);
            setShowGuide(true);
            setToast(`Started ${state.careerState.currentTitle} desk at ${state.careerState.firmName}.`);
          }}
          onCancel={() => setShowSetupModal(false)}
        />
      )}

      {activeInterruptDilemma && (
        <EthicalDilemmaModal
          dilemma={activeInterruptDilemma}
          currentCycle={deskState.currentCycle}
          onResolve={(res) => {
            updateAndSave((prev) => ({
              ...prev,
              reputation: clamp(prev.reputation + res.reputationDelta, 0, 100),
              cleanBookScore: clamp(prev.cleanBookScore + res.cleanBookDelta, 0, 100),
              ethicalLog: [res.logEntry, ...prev.ethicalLog],
            }));
          }}
          onClose={() => setInterruptDilemmaId(null)}
        />
      )}
      <footer className="mt-8 border-t border-slate-200/80 bg-slate-50 px-4 py-2.5 text-center text-[11px] leading-relaxed text-slate-600">
        Educational Simulation Only: All companies, market prices, ratios, and corporate actions shown here are fictional training data and do not constitute SEBI-registered investment advice or research recommendations.
      </footer>

      <RulesScoringModal
        open={showRulesModal}
        initialTab="fm"
        onClose={() => setShowRulesModal(false)}
      />

      <InteractiveGuideOverlay
        key={`fm-guide-${guideRunKey}`}
        trackId="fm_inter"
        trackLabel="FM Investor's Desk"
        open={showGuide && !showSetupModal}
        steps={fmGuideSteps}
        onFinish={() => setShowGuide(false)}
        onSkip={() => setShowGuide(false)}
      />
    </div>
  );
};

export default FmInterDeskShell;
