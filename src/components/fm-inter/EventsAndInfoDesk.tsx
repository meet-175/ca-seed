/**
 * Events, Information Friction & Restatements Desk (`fmInter`).
 *
 * Implements real-world market friction that prevents textbook certainty:
 *   1. Corporate Action Events Queue — 8 event classes (Rights Issue, Buyback,
 *      Open Offer/Delisting, Bonus/Split trap, QIP/Preferential Allotment dilution,
 *      Demerger stub valuation, Debt Restructuring, Hostile Takeover Defence).
 *   2. Information Gathering Actions — consume action slots & research budget:
 *      - Management Call (L3+): self-serving quotes requiring filing cross-check
 *      - Channel Check (L4+): paid dealer/supplier/customer check (60–70% accurate
 *        noisy signal) with single-check over-reliance penalty
 *   3. Prior-Year Restatements & Earnings Lag — post-investment surprises testing
 *      whether the player updates their thesis honestly rather than rationalising.
 *
 * Zero hidden answer-key fields are accessed or rendered.
 */

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock,
  FileWarning,
  Lock,
  PhoneCall,
  Radio,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import type {
  CareerLevel,
  CompanyRecord,
  PortfolioPosition,
} from '../../types/fmInter/core';
import { createScopedRng } from './engine/outcomeEngine';

// ---------------------------------------------------------------------------
// Public Types & Constants
// ---------------------------------------------------------------------------

export type DeskCorporateActionEventType =
  | 'RIGHTS_ISSUE'
  | 'BUYBACK'
  | 'OPEN_OFFER_DELISTING'
  | 'BONUS_SPLIT'
  | 'QIP_PREF_ALLOTMENT'
  | 'DEMERGER_STUB'
  | 'DEBT_RESTRUCTURING'
  | 'HOSTILE_TAKEOVER';

export interface CorporateEventDecisionOption {
  id: string;
  label: string;
  consequenceNote: string;
  cashImpactCr: number;
  ownershipDeltaPct: number;
  epsImpactPct: number;
  reputationDelta: number;
  cleanBookDelta: number;
  biasTriggered?: 'ANCHORING' | 'OVERCONFIDENCE' | 'CONFIRMATION_BIAS' | 'LOSS_AVERSION';
  biasSeverity?: number;
  isOptimalDiscipline: boolean;
}

export interface DeskCorporateEvent {
  eventId: string;
  companyId: string;
  ticker: string;
  companyName: string;
  sector: string;
  eventType: DeskCorporateActionEventType;
  eventLabel: string;
  cycle: number;
  headline: string;
  summary: string;
  terms: Array<{ label: string; value: string }>;
  options: CorporateEventDecisionOption[];
  isHolding: boolean;
}

export type ChannelCheckSource = 'DEALER' | 'SUPPLIER' | 'CUSTOMER';

export type SignalPolarity = 'POSITIVE' | 'MIXED' | 'CAUTIOUS';

export type MgmtCrossCheckVerdict = 'CONSISTENT' | 'SPIN_DETECTED' | 'NEEDS_RECONCILIATION';

export interface ManagementCallRecord {
  callId: string;
  companyId: string;
  ticker: string;
  cycle: number;
  costCr: number;
  slotCost: number;
  managementQuote: string;
  keyClaimMetric: string;
  filingComparisonFact: string;
  hasFilingTension: boolean;
  playerVerdict?: MgmtCrossCheckVerdict;
  verdictCorrect?: boolean;
  reputationDelta?: number;
  cleanBookDelta?: number;
}

export interface ChannelCheckRecord {
  checkId: string;
  companyId: string;
  ticker: string;
  cycle: number;
  source: ChannelCheckSource;
  costCr: number;
  slotCost: number;
  accuracyPct: number; // Always 60–70%
  signal: SignalPolarity;
  fieldNote: string;
  independentCheckCountForIssuer: number;
}

export type RestatementActionId =
  | 'UPDATE_THESIS_DOWNWARD'
  | 'DOWNGRADE_TO_HOLD_MEMO'
  | 'EXIT_ON_GOVERNANCE_BREACH'
  | 'DISMISS_AS_ONE_OFF';

export interface HoldingRestatementItem {
  restatementId: string;
  companyId: string;
  ticker: string;
  companyName: string;
  cycle: number;
  affectedFiscalYear: string;
  earningsLagDays: number;
  isUnauditedProvisional: boolean;
  category:
    | 'REVENUE_CUTOFF'
    | 'EXPENSE_CAPITALISATION'
    | 'RELATED_PARTY_WRITEOFF'
    | 'CONTINGENT_LIABILITY';
  headline: string;
  priorPatCr: number;
  restatedPatCr: number;
  patRevisionPct: number;
  materiality: 'MODERATE' | 'MATERIAL' | 'SEVERE';
  auditorRemark: string;
  honestActionIds: RestatementActionId[];
}

export interface EventResolutionPayload {
  eventId: string;
  companyId: string;
  eventType: DeskCorporateActionEventType;
  optionId: string;
  cashImpactCr: number;
  ownershipDeltaPct: number;
  reputationDelta: number;
  cleanBookDelta: number;
  biasTriggered?: 'ANCHORING' | 'OVERCONFIDENCE' | 'CONFIRMATION_BIAS' | 'LOSS_AVERSION';
  biasSeverity?: number;
  note: string;
}

export interface InfoActionPayload {
  kind: 'MGMT_CALL' | 'CHANNEL_CHECK' | 'MGMT_VERDICT' | 'SINGLE_CHECK_RELIANCE';
  companyId: string;
  slotCost: number;
  costCr: number;
  reputationDelta: number;
  cleanBookDelta: number;
  biasTriggered?: 'CONFIRMATION_BIAS' | 'OVERCONFIDENCE';
  biasSeverity?: number;
  mgmtCall?: ManagementCallRecord;
  channelCheck?: ChannelCheckRecord;
  note: string;
}

export interface RestatementResolutionPayload {
  restatementId: string;
  companyId: string;
  action: RestatementActionId;
  honestUpdate: boolean;
  reputationDelta: number;
  cleanBookDelta: number;
  biasTriggered?: 'CONFIRMATION_BIAS' | 'SUNK_COST_FALLACY';
  biasSeverity?: number;
  note: string;
}

export interface EventsAndInfoDeskProps {
  companies: CompanyRecord[];
  holdings: PortfolioPosition[];
  currentCycle: number;
  careerLevel: CareerLevel;
  actionSlotsRemaining: number;
  researchBudgetCr: number;
  randomSeed?: string;
  onResolveEvent?: (payload: EventResolutionPayload) => void;
  onInfoAction?: (payload: InfoActionPayload) => void;
  onResolveRestatement?: (payload: RestatementResolutionPayload) => void;
}

export const INFO_ACTION_COSTS = {
  MGMT_CALL: { minLevel: 3 as CareerLevel, slots: 1, costCr: 0.15 },
  CHANNEL_CHECK: { minLevel: 4 as CareerLevel, slots: 1, costCr: 0.45 },
} as const;

// ---------------------------------------------------------------------------
// Helpers (strictly public financials — zero hidden spoilers)
// ---------------------------------------------------------------------------

const round2 = (n: number): number => Math.round(n * 100) / 100;
const fmtInr = (n: number, d = 2): string =>
  `₹${Number.isFinite(n) ? n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—'}`;

function computePublicHealthScore(company: CompanyRecord): number {
  const latest = company.financials3Y[2];
  const prev = company.financials3Y[1];
  const cfoToPat = latest.pat > 0 ? latest.cfo / latest.pat : latest.cfo > 0 ? 1 : 0;
  const de = latest.equity > 0 ? latest.totalDebt / latest.equity : 3;
  const revGrowth = prev.revenue > 0 ? (latest.revenue - prev.revenue) / prev.revenue : 0;
  const recDays = latest.revenue > 0 ? (latest.receivables / latest.revenue) * 365 : 120;

  let score = 50;
  score += cfoToPat >= 0.85 ? 18 : cfoToPat >= 0.55 ? 6 : -16;
  score += de <= 0.5 ? 12 : de <= 1.2 ? 2 : -14;
  score += revGrowth >= 0.1 ? 8 : revGrowth >= 0 ? 2 : -8;
  score += recDays <= 65 ? 8 : recDays <= 100 ? 0 : -10;
  score -= company.messyDataDiscrepancies.length * 4;
  score -= company.redFlags.visible.length * 5;
  return Math.max(5, Math.min(95, score));
}

function deriveCompanyHasFilingTension(company: CompanyRecord): boolean {
  const latest = company.financials3Y[2];
  const prev = company.financials3Y[1];
  const cfoWeak = latest.pat > 0 && latest.cfo / latest.pat < 0.7;
  const recBloat =
    prev.revenue > 0 &&
    latest.revenue > 0 &&
    latest.receivables / latest.revenue - prev.receivables / prev.revenue > 0.03;
  return cfoWeak || recBloat || company.messyDataDiscrepancies.length > 0 || company.redFlags.visible.length > 0;
}

// ---------------------------------------------------------------------------
// Deterministic Generators (exported for parent integration & tests)
// ---------------------------------------------------------------------------

const ALL_EVENT_TYPES: DeskCorporateActionEventType[] = [
  'RIGHTS_ISSUE',
  'BUYBACK',
  'OPEN_OFFER_DELISTING',
  'BONUS_SPLIT',
  'QIP_PREF_ALLOTMENT',
  'DEMERGER_STUB',
  'DEBT_RESTRUCTURING',
  'HOSTILE_TAKEOVER',
];

export function generateCorporateActionEventsQueue(
  companies: CompanyRecord[],
  holdings: PortfolioPosition[],
  cycle: number,
  seed = 'fm-events'
): DeskCorporateEvent[] {
  if (companies.length === 0) return [];
  const heldSet = new Set(holdings.filter((h) => h.status === 'ACTIVE').map((h) => h.companyId));
  const prioritized = [
    ...companies.filter((c) => heldSet.has(c.id)),
    ...companies.filter((c) => !heldSet.has(c.id)),
  ];

  const events: DeskCorporateEvent[] = [];
  const targetCount = Math.min(ALL_EVENT_TYPES.length, Math.max(8, prioritized.length));

  for (let i = 0; i < ALL_EVENT_TYPES.length && i < targetCount; i++) {
    const company = prioritized[i % prioritized.length];
    const eventType = ALL_EVENT_TYPES[i];
    const rng = createScopedRng(seed, `${company.id}:${eventType}`, cycle);
    const latest = company.financials3Y[2];
    const cmp = Math.max(10, latest.sharePrice);
    const holding = holdings.find((h) => h.companyId === company.id && h.status === 'ACTIVE');
    const posValue = holding ? holding.currentValueCr : round2(Math.min(18, company.marketCapCr * 0.008));
    const isHolding = Boolean(holding);

    if (eventType === 'RIGHTS_ISSUE') {
      const ratioNew = 1;
      const ratioHeld = 4;
      const discountPct = 22 + Math.round(rng() * 14);
      const subPrice = round2(cmp * (1 - discountPct / 100));
      const terp = round2((cmp * ratioHeld + subPrice * ratioNew) / (ratioHeld + ratioNew));
      const reValue = round2(Math.max(0.5, terp - subPrice));
      const cashNeed = round2((posValue * (ratioNew / ratioHeld)) * (subPrice / cmp));
      const reProceeds = round2((posValue * (ratioNew / ratioHeld)) * (reValue / cmp));

      events.push({
        eventId: `EVT-${cycle}-RIGHTS-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Rights Issue',
        cycle,
        headline: `${company.ticker} announces ${ratioNew}:${ratioHeld} rights issue at ${fmtInr(subPrice)}`,
        summary: `Board approved fresh equity raise at a ${discountPct}% discount to CMP (${fmtInr(cmp)}) to fund balance-sheet strengthening.`,
        terms: [
          { label: 'Ratio', value: `${ratioNew} for ${ratioHeld}` },
          { label: 'Issue Price', value: `${fmtInr(subPrice)} (-${discountPct}%)` },
          { label: 'TERP', value: fmtInr(terp) },
          { label: 'Implied RE Value', value: `${fmtInr(reValue)} / right` },
        ],
        options: [
          {
            id: 'SUBSCRIBE',
            label: 'Subscribe in full',
            consequenceNote: `Deploys ${fmtInr(cashNeed)} Cr, preserves proportional ownership and avoids dilution.`,
            cashImpactCr: -cashNeed,
            ownershipDeltaPct: 0,
            epsImpactPct: -6,
            reputationDelta: 1,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'RENOUNCE',
            label: 'Renounce rights (sell RE)',
            consequenceNote: `Monetises RE for ${fmtInr(reProceeds)} Cr; accepts ~${round2((ratioNew / (ratioHeld + ratioNew)) * 100)}% dilution.`,
            cashImpactCr: reProceeds,
            ownershipDeltaPct: -round2((ratioNew / (ratioHeld + ratioNew)) * 100),
            epsImpactPct: -6,
            reputationDelta: 1,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'LAPSE',
            label: 'Let rights lapse',
            consequenceNote: `Uncompensated wealth transfer of ~${fmtInr(reProceeds)} Cr to subscribers. Fiduciary oversight error.`,
            cashImpactCr: 0,
            ownershipDeltaPct: -round2((ratioNew / (ratioHeld + ratioNew)) * 100),
            epsImpactPct: -6,
            reputationDelta: -4,
            cleanBookDelta: -5,
            biasTriggered: 'LOSS_AVERSION',
            biasSeverity: 6,
            isOptimalDiscipline: false,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'BUYBACK') {
      const premPct = 18 + Math.round(rng() * 12);
      const buybackPrice = round2(cmp * (1 + premPct / 100));
      const acceptancePct = 24 + Math.round(rng() * 20);
      const tenderProceeds = round2(posValue * (acceptancePct / 100) * (buybackPrice / cmp));
      events.push({
        eventId: `EVT-${cycle}-BB-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Share Buyback',
        cycle,
        headline: `${company.ticker} tender buyback at ${fmtInr(buybackPrice)} (+${premPct}% premium)`,
        summary: `Cash surplus returned via proportional tender offer; verify post-buyback tax (deemed dividend rules) and residual leverage.`,
        terms: [
          { label: 'Tender Price', value: `${fmtInr(buybackPrice)} (+${premPct}%)` },
          { label: 'Est. Acceptance', value: `${acceptancePct}%` },
          { label: 'Size', value: `${fmtInr(round2(company.marketCapCr * 0.045), 1)} Cr` },
          { label: 'Cash Balance', value: `${fmtInr(latest.cash, 1)} Cr` },
        ],
        options: [
          {
            id: 'TENDER',
            label: 'Tender eligible shares',
            consequenceNote: `Locks in ~${fmtInr(tenderProceeds)} Cr on accepted portion (${acceptancePct}% ratio); evaluate tax drag.`,
            cashImpactCr: tenderProceeds,
            ownershipDeltaPct: -round2(acceptancePct * 0.05),
            epsImpactPct: 3.5,
            reputationDelta: 2,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'HOLD_FOR_ACCRETION',
            label: 'Hold through buyback',
            consequenceNote: `Forgoes immediate ${premPct}% arbitrage to compound with post-buyback EPS accretion.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0.4,
            epsImpactPct: 4.5,
            reputationDelta: 1,
            cleanBookDelta: 0,
            isOptimalDiscipline: true,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'OPEN_OFFER_DELISTING') {
      const premPct = 14 + Math.round(rng() * 18);
      const offerPrice = round2(cmp * (1 + premPct / 100));
      const exitCash = round2(posValue * (offerPrice / cmp));
      events.push({
        eventId: `EVT-${cycle}-OO-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Open Offer / Delisting',
        cycle,
        headline: `Promoter / strategic acquirer launches open offer for ${company.ticker}`,
        summary: `Mandatory SEBI SAST trigger at ${fmtInr(offerPrice)} (${premPct}% premium to market). Weigh exit certainty against minority illiquidity risk.`,
        terms: [
          { label: 'Offer Price', value: fmtInr(offerPrice) },
          { label: 'CMP', value: fmtInr(cmp) },
          { label: 'Premium', value: `+${premPct}%` },
          { label: 'Liquidity Score', value: `${company.liquidityScore}/100` },
        ],
        options: [
          {
            id: 'TENDER_OFFER',
            label: 'Tender into offer',
            consequenceNote: `Crystallises ${premPct}% premium (${fmtInr(exitCash)} Cr) and avoids post-delisting illiquidity.`,
            cashImpactCr: exitCash,
            ownershipDeltaPct: -100,
            epsImpactPct: 0,
            reputationDelta: 2,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'DECLINE_HOLD',
            label: 'Decline & hold minority stake',
            consequenceNote: `Retains exposure hoping for counter-bid or higher discovered price, but faces low float risk.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0,
            epsImpactPct: 0,
            reputationDelta: 0,
            cleanBookDelta: 0,
            isOptimalDiscipline: company.liquidityScore >= 55,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'BONUS_SPLIT') {
      const postSplitPrice = round2(cmp / 2);
      events.push({
        eventId: `EVT-${cycle}-BONUS-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Bonus / Stock Split',
        cycle,
        headline: `${company.ticker} declares 1:1 bonus share issue`,
        summary: `Share count doubles and ex-bonus price halves from ${fmtInr(cmp)} to ${fmtInr(postSplitPrice)}. Free cash flow and enterprise value are unchanged.`,
        terms: [
          { label: 'Bonus Ratio', value: '1:1 (2x shares)' },
          { label: 'Ex-Bonus Price', value: fmtInr(postSplitPrice) },
          { label: 'Intrinsic EV Delta', value: '₹0.00 Cr (0%)' },
          { label: 'Liquidity Effect', value: 'Retail turnover +' },
        ],
        options: [
          {
            id: 'RECOGNISE_NEUTRAL',
            label: 'Log value-neutral (no trade)',
            consequenceNote: `Correctly treats bonus/split as cosmetic accounting adjustment with zero intrinsic value creation.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0,
            epsImpactPct: 0,
            reputationDelta: 2,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'ADD_ON_SPLIT_HYPE',
            label: 'Buy more ("looks cheaper now")',
            consequenceNote: `Classic price-vs-value fallacy: paying up after a cosmetic split inflates anchoring bias.`,
            cashImpactCr: -round2(posValue * 0.25),
            ownershipDeltaPct: 0.3,
            epsImpactPct: 0,
            reputationDelta: -3,
            cleanBookDelta: -2,
            biasTriggered: 'ANCHORING',
            biasSeverity: 7,
            isOptimalDiscipline: false,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'QIP_PREF_ALLOTMENT') {
      const issueDiscount = 5 + Math.round(rng() * 7);
      const dilutionPct = 9 + Math.round(rng() * 8);
      const qipPrice = round2(cmp * (1 - issueDiscount / 100));
      events.push({
        eventId: `EVT-${cycle}-QIP-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'QIP / Pref Allotment',
        cycle,
        headline: `${company.ticker} raises capital via ${dilutionPct}% QIP at ${issueDiscount}% discount`,
        summary: `Institutional placement expands equity base by ${dilutionPct}%. Check whether incremental ROCE on proceeds clears WACC.`,
        terms: [
          { label: 'Issue Price', value: `${fmtInr(qipPrice)} (-${issueDiscount}%)` },
          { label: 'Equity Dilution', value: `${dilutionPct}%` },
          { label: 'Gross Proceeds', value: `${fmtInr(round2(company.marketCapCr * (dilutionPct / 100)), 1)} Cr` },
          { label: 'FY26 D/E', value: `${latest.equity > 0 ? (latest.totalDebt / latest.equity).toFixed(2) : '—'}x` },
        ],
        options: [
          {
            id: 'SUPPORT_AND_REASSESS',
            label: 'Re-underwrite ROCE vs WACC',
            consequenceNote: `Updates diluted EPS and WACC table in the book before sizing next move.`,
            cashImpactCr: 0,
            ownershipDeltaPct: -dilutionPct,
            epsImpactPct: -round2(dilutionPct * 0.65),
            reputationDelta: 2,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'TRIM_ON_DILUTION',
            label: 'Trim 25% on dilution',
            consequenceNote: `De-risks equity overhang while keeping core exposure intact.`,
            cashImpactCr: round2(posValue * 0.25),
            ownershipDeltaPct: -dilutionPct - 1,
            epsImpactPct: -round2(dilutionPct * 0.65),
            reputationDelta: 1,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'IGNORE_DILUTION',
            label: 'Ignore dilution (keep old EPS)',
            consequenceNote: `Leaving stale pre-QIP share count in model overstates intrinsic value per share.`,
            cashImpactCr: 0,
            ownershipDeltaPct: -dilutionPct,
            epsImpactPct: -dilutionPct,
            reputationDelta: -3,
            cleanBookDelta: -4,
            biasTriggered: 'CONFIRMATION_BIAS',
            biasSeverity: 5,
            isOptimalDiscipline: false,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'DEMERGER_STUB') {
      const spinValueSharePct = 22 + Math.round(rng() * 14);
      const holdcoDiscountPct = 18 + Math.round(rng() * 10);
      events.push({
        eventId: `EVT-${cycle}-DEM-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Demerger Stub Valuation',
        cycle,
        headline: `${company.ticker} spins off growth division (${spinValueSharePct}% of SoTP)`,
        summary: `Shareholders receive mirror shares in SpinCo. Value the residual CoreCo stub separately to capture listing-day index selling.`,
        terms: [
          { label: 'SpinCo SoTP Share', value: `${spinValueSharePct}%` },
          { label: 'CoreCo Stub', value: `${100 - spinValueSharePct}%` },
          { label: 'Est. Holdco Disc.', value: `${holdcoDiscountPct}%` },
          { label: 'Listing Window', value: 'T+45 days' },
        ],
        options: [
          {
            id: 'HOLD_FOR_UNLOCK',
            label: 'Build SoTP & hold both legs',
            consequenceNote: `Values SpinCo and CoreCo separately to capture potential multiple re-rating.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0,
            epsImpactPct: 2,
            reputationDelta: 2,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'EXIT_SPINCO_STUB',
            label: 'Sell non-core SpinCo post-list',
            consequenceNote: `Monetises ~${fmtInr(round2(posValue * (spinValueSharePct / 100)))} Cr and concentrates capital in core franchise.`,
            cashImpactCr: round2(posValue * (spinValueSharePct / 100)),
            ownershipDeltaPct: 0,
            epsImpactPct: 1,
            reputationDelta: 1,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
        ],
        isHolding,
      });
    } else if (eventType === 'DEBT_RESTRUCTURING') {
      const recastHaircutPct = 15 + Math.round(rng() * 15);
      const equityConversionPct = 10 + Math.round(rng() * 12);
      events.push({
        eventId: `EVT-${cycle}-DR-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Debt Restructuring',
        cycle,
        headline: `Lenders propose maturity recast + ${equityConversionPct}% debt-to-equity swap`,
        summary: `Consortium term sheet stretches maturities by 4 years and seeks ${equityConversionPct}% equity stake in exchange for interest relief.`,
        terms: [
          { label: 'Gross Debt', value: `${fmtInr(latest.totalDebt, 1)} Cr` },
          { label: 'Debt Haircut', value: `${recastHaircutPct}%` },
          { label: 'Equity Dilution', value: `${equityConversionPct}%` },
          { label: 'Est. Interest Relief', value: '-210 bps' },
        ],
        options: [
          {
            id: 'NEGOTIATE_COVENANTS',
            label: 'Back recast with strict covenants',
            consequenceNote: `Protects downside via cash-sweep covenant and quarterly DSCR testing.`,
            cashImpactCr: 0,
            ownershipDeltaPct: -equityConversionPct,
            epsImpactPct: -4,
            reputationDelta: 3,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'EXIT_TO_AVOID_HAIRCUT',
            label: 'Exit distressed equity',
            consequenceNote: `Recovers ~${fmtInr(round2(posValue * 0.72))} Cr now rather than absorbing ongoing recast execution risk.`,
            cashImpactCr: round2(posValue * 0.72),
            ownershipDeltaPct: -100,
            epsImpactPct: 0,
            reputationDelta: 1,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'ACCEPT_RECAST',
            label: 'Rubber-stamp lender terms',
            consequenceNote: `Accepts ${equityConversionPct}% dilution without capping related-party leakage or promoter pledge risk.`,
            cashImpactCr: 0,
            ownershipDeltaPct: -equityConversionPct,
            epsImpactPct: -10,
            reputationDelta: -2,
            cleanBookDelta: -2,
            biasTriggered: 'CONFIRMATION_BIAS',
            biasSeverity: 4,
            isOptimalDiscipline: false,
          },
        ],
        isHolding,
      });
    } else {
      // HOSTILE_TAKEOVER
      const spikePct = 20 + Math.round(rng() * 14);
      const bidderPrice = round2(cmp * (1 + spikePct / 100));
      events.push({
        eventId: `EVT-${cycle}-HT-${company.id}`,
        companyId: company.id,
        ticker: company.ticker,
        companyName: company.name,
        sector: company.sector,
        eventType,
        eventLabel: 'Hostile Takeover Defence',
        cycle,
        headline: `Unfriendly bidder accumulates stake in ${company.ticker}; board triggers defence`,
        summary: `Incumbent board proposes white-knight alliance and special dividend defence while stock jumps ${spikePct}% toward ${fmtInr(bidderPrice)}.`,
        terms: [
          { label: 'Bidder Implied Price', value: `${fmtInr(bidderPrice)} (+${spikePct}%)` },
          { label: 'Defence Proposal', value: 'White knight + dividend' },
          { label: 'Market Cap', value: `${fmtInr(company.marketCapCr, 0)} Cr` },
          { label: 'Governance Risk', value: 'Elevated' },
        ],
        options: [
          {
            id: 'MONETISE_SPIKE',
            label: 'Trim 50% into takeover spike',
            consequenceNote: `Locks in control-premium upside (${fmtInr(round2(posValue * 0.5 * (bidderPrice / cmp)))} Cr) without betting on court outcomes.`,
            cashImpactCr: round2(posValue * 0.5 * (bidderPrice / cmp)),
            ownershipDeltaPct: -50,
            epsImpactPct: 0,
            reputationDelta: 2,
            cleanBookDelta: 1,
            isOptimalDiscipline: true,
          },
          {
            id: 'ENGAGE_ACQUIRER',
            label: 'Vote on economic merit',
            consequenceNote: `Evaluates bidder vs incumbent ROCE plan objectively rather than rubber-stamping defence.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0,
            epsImpactPct: 3,
            reputationDelta: 3,
            cleanBookDelta: 2,
            isOptimalDiscipline: true,
          },
          {
            id: 'BACK_DEFENCE',
            label: 'Unconditionally back incumbent',
            consequenceNote: `Risk of entrenched management destroying shareholder value to block higher bid.`,
            cashImpactCr: 0,
            ownershipDeltaPct: 0,
            epsImpactPct: -3,
            reputationDelta: -2,
            cleanBookDelta: -2,
            biasTriggered: 'OVERCONFIDENCE',
            biasSeverity: 5,
            isOptimalDiscipline: false,
          },
        ],
        isHolding,
      });
    }
  }

  return events;
}

export function generateRestatementsForHoldings(
  companies: CompanyRecord[],
  holdings: PortfolioPosition[],
  cycle: number,
  seed = 'fm-restatements'
): HoldingRestatementItem[] {
  const activeHoldings = holdings.filter((h) => h.status === 'ACTIVE');
  const pool =
    activeHoldings.length > 0
      ? activeHoldings
          .map((h) => companies.find((c) => c.id === h.companyId))
          .filter((c): c is CompanyRecord => Boolean(c))
      : companies.slice(0, 3);

  const items: HoldingRestatementItem[] = [];
  const categories: HoldingRestatementItem['category'][] = [
    'REVENUE_CUTOFF',
    'EXPENSE_CAPITALISATION',
    'RELATED_PARTY_WRITEOFF',
    'CONTINGENT_LIABILITY',
  ];

  const count = Math.min(3, pool.length);
  for (let i = 0; i < count; i++) {
    const company = pool[i];
    const rng = createScopedRng(seed, `RESTATE:${company.id}`, cycle);
    const prevYear = company.financials3Y[1];
    const priorPat = round2(prevYear.pat);
    const revPct = -(8 + Math.round(rng() * 19));
    const restatedPat = round2(priorPat * (1 + revPct / 100));
    const cat = categories[(i + Math.floor(rng() * categories.length)) % categories.length];
    const materiality: HoldingRestatementItem['materiality'] =
      Math.abs(revPct) >= 20 ? 'SEVERE' : Math.abs(revPct) >= 13 ? 'MATERIAL' : 'MODERATE';
    const earningsLagDays = 48 + Math.round(rng() * 42);

    const headlineMap: Record<HoldingRestatementItem['category'], string> = {
      REVENUE_CUTOFF: `${company.ticker} reverses premature channel dispatches in ${prevYear.fiscalYear}`,
      EXPENSE_CAPITALISATION: `${company.ticker} reclassifies capitalised maintenance back to P&L expense`,
      RELATED_PARTY_WRITEOFF: `${company.ticker} books impairment on overdue related-party advances`,
      CONTINGENT_LIABILITY: `${company.ticker} recognises prior-year tax & warranty provision catch-up`,
    };

    const remarkMap: Record<HoldingRestatementItem['category'], string> = {
      REVENUE_CUTOFF: 'Statutory auditor Emphasis of Matter citing Ind AS 115 cut-off testing variance.',
      EXPENSE_CAPITALISATION: 'Audit committee requested retrospective adjustment to operating expense line.',
      RELATED_PARTY_WRITEOFF: 'External valuer flagged recoverability doubt on group-entity balances.',
      CONTINGENT_LIABILITY: 'Delayed appellate order necessitated retrospective Ind AS 37 provision.',
    };

    items.push({
      restatementId: `RST-${cycle}-${company.id}`,
      companyId: company.id,
      ticker: company.ticker,
      companyName: company.name,
      cycle,
      affectedFiscalYear: prevYear.fiscalYear,
      earningsLagDays,
      isUnauditedProvisional: earningsLagDays >= 68,
      category: cat,
      headline: headlineMap[cat],
      priorPatCr: priorPat,
      restatedPatCr: restatedPat,
      patRevisionPct: revPct,
      materiality,
      auditorRemark: remarkMap[cat],
      honestActionIds:
        materiality === 'SEVERE'
          ? ['DOWNGRADE_TO_HOLD_MEMO', 'EXIT_ON_GOVERNANCE_BREACH', 'UPDATE_THESIS_DOWNWARD']
          : ['UPDATE_THESIS_DOWNWARD', 'DOWNGRADE_TO_HOLD_MEMO'],
    });
  }

  return items;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

type ActiveTab = 'EVENTS' | 'INFO' | 'RESTATEMENTS';

const tabBtnClass = (active: boolean) =>
  `px-3.5 py-2 text-xs font-medium transition-colors border-b-2 cursor-pointer whitespace-nowrap ${
    active
      ? 'border-amber-700 text-amber-900 dark:border-amber-500 dark:text-amber-300'
      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
  }`;

export const EventsAndInfoDesk: React.FC<EventsAndInfoDeskProps> = ({
  companies,
  holdings,
  currentCycle,
  careerLevel,
  actionSlotsRemaining,
  researchBudgetCr,
  randomSeed = 'fm-desk-default',
  onResolveEvent,
  onInfoAction,
  onResolveRestatement,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('EVENTS');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Mirror live authoritative actionSlotsRemaining from desk state (avoid double subtraction)
  const [budgetUsedLocal, setBudgetUsedLocal] = useState(0);
  const effectiveSlots = Math.max(0, actionSlotsRemaining);
  const effectiveBudget = Math.max(0, round2(researchBudgetCr - budgetUsedLocal));

  // --- 1. Events Queue ---
  const eventsQueue = useMemo(
    () => generateCorporateActionEventsQueue(companies, holdings, currentCycle, randomSeed),
    [companies, holdings, currentCycle, randomSeed]
  );
  const [resolvedEvents, setResolvedEvents] = useState<Record<string, EventResolutionPayload>>({});

  // --- 2. Info Gathering ---
  const [selectedInfoCompanyId, setSelectedInfoCompanyId] = useState<string>(
    companies[0]?.id ?? ''
  );
  const selectedInfoCompany = useMemo(
    () => companies.find((c) => c.id === selectedInfoCompanyId) ?? companies[0],
    [companies, selectedInfoCompanyId]
  );
  const [mgmtCalls, setMgmtCalls] = useState<ManagementCallRecord[]>([]);
  const [channelChecks, setChannelChecks] = useState<ChannelCheckRecord[]>([]);
  const [selectedChannelSource, setSelectedChannelSource] =
    useState<ChannelCheckSource>('DEALER');
  const [singleCheckWarnedCompanies, setSingleCheckWarnedCompanies] = useState<
    Record<string, boolean>
  >({});

  // --- 3. Restatements & Earnings Lag ---
  const restatements = useMemo(
    () => generateRestatementsForHoldings(companies, holdings, currentCycle, randomSeed),
    [companies, holdings, currentCycle, randomSeed]
  );
  const [resolvedRestatements, setResolvedRestatements] = useState<
    Record<string, RestatementResolutionPayload>
  >({});

  const handleChooseEventOption = (
    evt: DeskCorporateEvent,
    option: CorporateEventDecisionOption
  ) => {
    const payload: EventResolutionPayload = {
      eventId: evt.eventId,
      companyId: evt.companyId,
      eventType: evt.eventType,
      optionId: option.id,
      cashImpactCr: option.cashImpactCr,
      ownershipDeltaPct: option.ownershipDeltaPct,
      reputationDelta: option.reputationDelta,
      cleanBookDelta: option.cleanBookDelta,
      biasTriggered: option.biasTriggered,
      biasSeverity: option.biasSeverity,
      note: `${evt.eventLabel}: ${option.label}`,
    };
    setResolvedEvents((prev) => ({ ...prev, [evt.eventId]: payload }));
    setStatusMessage(
      `${evt.ticker} · ${option.label} recorded (Rep ${option.reputationDelta >= 0 ? '+' : ''}${option.reputationDelta}, Clean Book ${option.cleanBookDelta >= 0 ? '+' : ''}${option.cleanBookDelta}).`
    );
    onResolveEvent?.(payload);
  };

  const handleRunMgmtCall = () => {
    if (!selectedInfoCompany) return;
    if (careerLevel < INFO_ACTION_COSTS.MGMT_CALL.minLevel) {
      setStatusMessage('Management Call requires Career Level 3 or higher.');
      return;
    }
    if (effectiveSlots < INFO_ACTION_COSTS.MGMT_CALL.slots) {
      setStatusMessage('No action slots remaining this cycle.');
      return;
    }
    if (effectiveBudget < INFO_ACTION_COSTS.MGMT_CALL.costCr) {
      setStatusMessage('Insufficient research budget for Management Call.');
      return;
    }

    const latest = selectedInfoCompany.financials3Y[2];
    const prev = selectedInfoCompany.financials3Y[1];
    const rng = createScopedRng(
      randomSeed,
      `MGMT:${selectedInfoCompany.id}:${mgmtCalls.length}`,
      currentCycle
    );
    const revGrowth =
      prev.revenue > 0 ? round2(((latest.revenue - prev.revenue) / prev.revenue) * 100) : 0;
    const cfoPct = latest.pat > 0 ? round2((latest.cfo / latest.pat) * 100) : 0;
    const recDays =
      latest.revenue > 0 ? Math.round((latest.receivables / latest.revenue) * 365) : 0;
    const hasTension = deriveCompanyHasFilingTension(selectedInfoCompany);

    const quoteBank = hasTension
      ? [
          `"Demand momentum is the strongest in five quarters (+${revGrowth}% YoY). Working capital temporarily rose purely due to year-end customer dispatches and will normalise immediately."`,
          `"Our underlying EBITDA trajectory is comfortably ahead of guidance; CFO softness is merely a timing artifact from expansion investments."`,
          `"We see zero stress on distributor collections — channel inventory is lean and pricing power remains intact."`,
        ]
      : [
          `"We are sticking to disciplined capital allocation, funding capex primarily out of internal accruals without stretching debt."`,
          `"FY26 revenue growth of ${revGrowth}% was backed by steady cash conversion, and we are keeping payout guidance conservative."`,
        ];

    const record: ManagementCallRecord = {
      callId: `CALL-${currentCycle}-${mgmtCalls.length + 1}`,
      companyId: selectedInfoCompany.id,
      ticker: selectedInfoCompany.ticker,
      cycle: currentCycle,
      costCr: INFO_ACTION_COSTS.MGMT_CALL.costCr,
      slotCost: INFO_ACTION_COSTS.MGMT_CALL.slots,
      managementQuote: quoteBank[Math.floor(rng() * quoteBank.length)],
      keyClaimMetric: hasTension ? 'Cash Conversion & Receivables' : 'Internal Funding Discipline',
      filingComparisonFact: `Audited FY26 CFO/PAT: ${cfoPct}% · Debtor Days: ${recDays}d · Discrepancies logged: ${selectedInfoCompany.messyDataDiscrepancies.length} · Visible flags: ${selectedInfoCompany.redFlags.visible.length}`,
      hasFilingTension: hasTension,
    };

    setBudgetUsedLocal((b) => round2(b + record.costCr));
    setMgmtCalls((prevCalls) => [record, ...prevCalls]);
    setStatusMessage(
      `Management Call logged for ${selectedInfoCompany.ticker}. Cross-check the quote against audited filings below.`
    );
    onInfoAction?.({
      kind: 'MGMT_CALL',
      companyId: selectedInfoCompany.id,
      slotCost: record.slotCost,
      costCr: record.costCr,
      reputationDelta: 0,
      cleanBookDelta: 0,
      mgmtCall: record,
      note: `Management call conducted with ${selectedInfoCompany.ticker}`,
    });
  };

  const handleMgmtCrossCheck = (callId: string, verdict: MgmtCrossCheckVerdict) => {
    const target = mgmtCalls.find((c) => c.callId === callId);
    if (!target || target.playerVerdict) return;

    const correct = target.hasFilingTension
      ? verdict === 'SPIN_DETECTED' || verdict === 'NEEDS_RECONCILIATION'
      : verdict === 'CONSISTENT';
    const repDelta = correct ? 2 : -2;
    const cbDelta = correct ? 2 : -3;

    setMgmtCalls((prev) =>
      prev.map((c) =>
        c.callId === callId
          ? {
              ...c,
              playerVerdict: verdict,
              verdictCorrect: correct,
              reputationDelta: repDelta,
              cleanBookDelta: cbDelta,
            }
          : c
      )
    );
    setStatusMessage(
      correct
        ? `Cross-check verified on ${target.ticker} (+${repDelta} Rep, +${cbDelta} Clean Book).`
        : `Cross-check missed filing tension on ${target.ticker} (${repDelta} Rep, ${cbDelta} Clean Book).`
    );
    onInfoAction?.({
      kind: 'MGMT_VERDICT',
      companyId: target.companyId,
      slotCost: 0,
      costCr: 0,
      reputationDelta: repDelta,
      cleanBookDelta: cbDelta,
      biasTriggered: correct ? undefined : 'CONFIRMATION_BIAS',
      biasSeverity: correct ? undefined : 5,
      note: `Cross-checked management quote for ${target.ticker}: ${verdict}`,
    });
  };

  const handleRunChannelCheck = () => {
    if (!selectedInfoCompany) return;
    if (careerLevel < INFO_ACTION_COSTS.CHANNEL_CHECK.minLevel) {
      setStatusMessage('Channel Check requires Career Level 4 or higher.');
      return;
    }
    if (effectiveSlots < INFO_ACTION_COSTS.CHANNEL_CHECK.slots) {
      setStatusMessage('No action slots remaining this cycle.');
      return;
    }
    if (effectiveBudget < INFO_ACTION_COSTS.CHANNEL_CHECK.costCr) {
      setStatusMessage('Insufficient research budget for Channel Check.');
      return;
    }

    const existingForIssuer = channelChecks.filter(
      (c) => c.companyId === selectedInfoCompany.id
    ).length;
    const nextCount = existingForIssuer + 1;
    const rng = createScopedRng(
      randomSeed,
      `CH:${selectedInfoCompany.id}:${selectedChannelSource}:${nextCount}`,
      currentCycle
    );

    // 60–70% accuracy band against public financial health score (no hidden spoilers)
    const accuracyPct = 60 + Math.floor(rng() * 11);
    const publicHealth = computePublicHealthScore(selectedInfoCompany);
    const trueTilt: SignalPolarity =
      publicHealth >= 66 ? 'POSITIVE' : publicHealth >= 44 ? 'MIXED' : 'CAUTIOUS';

    const hit = rng() * 100 < accuracyPct;
    let signal: SignalPolarity = trueTilt;
    if (!hit) {
      const alternates = (['POSITIVE', 'MIXED', 'CAUTIOUS'] as SignalPolarity[]).filter(
        (s) => s !== trueTilt
      );
      signal = alternates[Math.floor(rng() * alternates.length)];
    }

    const noteTemplates: Record<ChannelCheckSource, Record<SignalPolarity, string>> = {
      DEALER: {
        POSITIVE: 'Regional distributors report steady sell-through and normal 35–45 day stock cover.',
        MIXED: 'Urban dealers show flat volumes; discounting activity ticking up in Tier-2 markets.',
        CAUTIOUS: 'Channel pushing back on quarter-end billing; aged inventory piling up in warehouses.',
      },
      SUPPLIER: {
        POSITIVE: 'Raw-material vendor confirms timely invoice settlement within agreed credit terms.',
        MIXED: 'Payment cycles stretched by ~10 days; orders steady but smaller lot sizes.',
        CAUTIOUS: 'Vendor tightening credit limit after repeated overdue receivables beyond 90 days.',
      },
      CUSTOMER: {
        POSITIVE: 'Anchor enterprise clients report high renewal intent and stable SLA performance.',
        MIXED: 'Procurement evaluating competing bids; price hikes partially deferred.',
        CAUTIOUS: 'Multiple clients flagging delivery delays or shifting incremental share to rivals.',
      },
    };

    const record: ChannelCheckRecord = {
      checkId: `CHK-${currentCycle}-${channelChecks.length + 1}`,
      companyId: selectedInfoCompany.id,
      ticker: selectedInfoCompany.ticker,
      cycle: currentCycle,
      source: selectedChannelSource,
      costCr: INFO_ACTION_COSTS.CHANNEL_CHECK.costCr,
      slotCost: INFO_ACTION_COSTS.CHANNEL_CHECK.slots,
      accuracyPct,
      signal,
      fieldNote: noteTemplates[selectedChannelSource][signal],
      independentCheckCountForIssuer: nextCount,
    };

    setBudgetUsedLocal((b) => round2(b + record.costCr));
    setChannelChecks((prev) => [record, ...prev]);
    setStatusMessage(
      `${selectedChannelSource} check completed for ${selectedInfoCompany.ticker} (${accuracyPct}% estimated accuracy). ${
        nextCount === 1
          ? 'Warning: relying on a single noisy check risks false signals.'
          : `${nextCount} independent checks logged — signal dispersion reduced.`
      }`
    );
    onInfoAction?.({
      kind: 'CHANNEL_CHECK',
      companyId: selectedInfoCompany.id,
      slotCost: record.slotCost,
      costCr: record.costCr,
      reputationDelta: nextCount >= 2 ? 1 : 0,
      cleanBookDelta: nextCount >= 2 ? 1 : 0,
      channelCheck: record,
      note: `${selectedChannelSource} check on ${selectedInfoCompany.ticker}: ${signal} (${accuracyPct}% accuracy)`,
    });
  };

  const handleRelyOnSingleCheck = (companyId: string, ticker: string) => {
    if (singleCheckWarnedCompanies[companyId]) return;
    setSingleCheckWarnedCompanies((prev) => ({ ...prev, [companyId]: true }));
    setStatusMessage(
      `Over-reliance penalty logged on ${ticker}: locking a thesis off a single 60–70% accurate channel check triggers Overconfidence bias (-2 Rep, -2 Clean Book).`
    );
    onInfoAction?.({
      kind: 'SINGLE_CHECK_RELIANCE',
      companyId,
      slotCost: 0,
      costCr: 0,
      reputationDelta: -2,
      cleanBookDelta: -2,
      biasTriggered: 'OVERCONFIDENCE',
      biasSeverity: 7,
      note: `Relied on a single noisy channel check for ${ticker}`,
    });
  };

  const handleResolveRestatement = (
    item: HoldingRestatementItem,
    action: RestatementActionId
  ) => {
    const honest = item.honestActionIds.includes(action);
    const repDelta = honest ? 3 : -4;
    const cbDelta = honest ? 4 : -5;
    const payload: RestatementResolutionPayload = {
      restatementId: item.restatementId,
      companyId: item.companyId,
      action,
      honestUpdate: honest,
      reputationDelta: repDelta,
      cleanBookDelta: cbDelta,
      biasTriggered: honest ? undefined : 'CONFIRMATION_BIAS',
      biasSeverity: honest ? undefined : 8,
      note: `${item.ticker} restatement (${item.affectedFiscalYear}): ${action}`,
    };
    setResolvedRestatements((prev) => ({ ...prev, [item.restatementId]: payload }));
    setStatusMessage(
      honest
        ? `Honest thesis update recorded for ${item.ticker} (+${repDelta} Rep, +${cbDelta} Clean Book).`
        : `Dismissed ${item.materiality.toLowerCase()} restatement on ${item.ticker} (${repDelta} Rep, ${cbDelta} Clean Book · Confirmation Bias flagged).`
    );
    onResolveRestatement?.(payload);
  };

  const pendingEventCount = eventsQueue.filter((e) => !resolvedEvents[e.eventId]).length;
  const pendingRestatementCount = restatements.filter(
    (r) => !resolvedRestatements[r.restatementId]
  ).length;

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-amber-800 dark:text-amber-400">
            Market Friction &amp; Primary Signals
          </p>
          <h2 className="font-editorial text-2xl font-semibold tracking-tight mt-0.5">
            Events &amp; Information Desk
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600 dark:text-slate-400">
          <span>
            Cycle <strong className="font-mono text-slate-900 dark:text-slate-100">#{currentCycle}</strong>
          </span>
          <span>
            Slots <strong className="font-mono text-slate-900 dark:text-slate-100">{effectiveSlots}</strong>
          </span>
          <span>
            Research Budget{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-100">
              {fmtInr(effectiveBudget)} Cr
            </strong>
          </span>
          <span>
            Level{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-100">L{careerLevel}</strong>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('EVENTS')}
          className={tabBtnClass(activeTab === 'EVENTS')}
        >
          Corporate Action Queue ({pendingEventCount}/{eventsQueue.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('INFO')}
          className={tabBtnClass(activeTab === 'INFO')}
        >
          Information Gathering ({mgmtCalls.length + channelChecks.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('RESTATEMENTS')}
          className={tabBtnClass(activeTab === 'RESTATEMENTS')}
        >
          Restatements &amp; Earnings Lag ({pendingRestatementCount}/{restatements.length})
        </button>
      </div>

      {statusMessage && (
        <div className="mx-6 mt-4 px-3.5 py-2.5 rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-xs text-amber-950 dark:text-amber-200 flex items-center justify-between gap-3">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-[11px] font-semibold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* 1. CORPORATE ACTION EVENTS QUEUE */}
        {activeTab === 'EVENTS' && (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {eventsQueue.length === 0 ? (
              <p className="text-sm text-slate-500">No issuers loaded for corporate event monitoring.</p>
            ) : (
              eventsQueue.map((evt) => {
                const resolved = resolvedEvents[evt.eventId];
                return (
                  <article key={evt.eventId} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono font-semibold text-amber-800 dark:text-amber-400">
                            {evt.eventLabel}
                          </span>
                          <span>·</span>
                          <span className="font-mono">{evt.ticker}</span>
                          <span>·</span>
                          <span>{evt.sector}</span>
                          {evt.isHolding && (
                            <>
                              <span>·</span>
                              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                                Active Holding
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="text-base font-semibold mt-0.5">{evt.headline}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                          {evt.summary}
                        </p>
                      </div>
                      {resolved && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Resolved
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs tabular-nums pt-1">
                      {evt.terms.map((t) => (
                        <div key={t.label}>
                          <span className="block text-slate-500 dark:text-slate-400">{t.label}</span>
                          <span className="font-mono font-semibold">{t.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                      {evt.options.map((opt) => {
                        const isPicked = resolved?.optionId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={Boolean(resolved)}
                            onClick={() => handleChooseEventOption(evt, opt)}
                            className={`text-left p-3.5 rounded-lg border transition-colors ${
                              isPicked
                                ? 'border-amber-700 bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30'
                                : resolved
                                ? 'border-slate-200 dark:border-slate-800 opacity-50'
                                : 'border-slate-200 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold">{opt.label}</span>
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                                {opt.cashImpactCr === 0
                                  ? '₹0'
                                  : `${opt.cashImpactCr > 0 ? '+' : ''}${fmtInr(opt.cashImpactCr, 1)}`}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {opt.consequenceNote}
                            </p>
                            {!opt.isOptimalDiscipline && isPicked && opt.biasTriggered && (
                              <p className="text-[11px] text-rose-700 dark:text-rose-400 font-medium mt-1.5 flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Bias flagged: {opt.biasTriggered}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* 2. INFORMATION GATHERING ACTIONS */}
        {activeTab === 'INFO' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-[240px] flex-1">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Target Issuer
                </label>
                <select
                  value={selectedInfoCompany?.id ?? ''}
                  onChange={(e) => setSelectedInfoCompanyId(e.target.value)}
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
                >
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.ticker} — {c.name} ({c.sector})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Channel Source
                </label>
                <select
                  value={selectedChannelSource}
                  onChange={(e) =>
                    setSelectedChannelSource(e.target.value as ChannelCheckSource)
                  }
                  className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
                >
                  <option value="DEALER">Dealer / Distributor</option>
                  <option value="SUPPLIER">Supplier / Vendor</option>
                  <option value="CUSTOMER">Enterprise Customer</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Management Call card */}
              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <PhoneCall className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                      Management Call
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      L{INFO_ACTION_COSTS.MGMT_CALL.minLevel}+ · {INFO_ACTION_COSTS.MGMT_CALL.slots} slot ·{' '}
                      {fmtInr(INFO_ACTION_COSTS.MGMT_CALL.costCr)} Cr
                    </p>
                  </div>
                  {careerLevel < INFO_ACTION_COSTS.MGMT_CALL.minLevel && (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Captures polished management commentary that often deflects cash-flow or receivables stress. Must be cross-checked against audited filings before relying on it.
                </p>
                <button
                  type="button"
                  disabled={
                    careerLevel < INFO_ACTION_COSTS.MGMT_CALL.minLevel ||
                    effectiveSlots < INFO_ACTION_COSTS.MGMT_CALL.slots ||
                    effectiveBudget < INFO_ACTION_COSTS.MGMT_CALL.costCr
                  }
                  onClick={handleRunMgmtCall}
                  className="px-4 py-2 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-amber-500 disabled:opacity-40 cursor-pointer"
                >
                  Schedule Call
                </button>
              </div>

              {/* Channel Check card */}
              <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Radio className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                      Paid Channel Check ({selectedChannelSource})
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      L{INFO_ACTION_COSTS.CHANNEL_CHECK.minLevel}+ · {INFO_ACTION_COSTS.CHANNEL_CHECK.slots} slot ·{' '}
                      {fmtInr(INFO_ACTION_COSTS.CHANNEL_CHECK.costCr)} Cr · 60–70% accuracy
                    </p>
                  </div>
                  {careerLevel < INFO_ACTION_COSTS.CHANNEL_CHECK.minLevel && (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Noisy primary-market pulse from dealers, suppliers, or customers. Relying on a single check incurs an overconfidence penalty — triangulate at least two independent sources.
                </p>
                <button
                  type="button"
                  disabled={
                    careerLevel < INFO_ACTION_COSTS.CHANNEL_CHECK.minLevel ||
                    effectiveSlots < INFO_ACTION_COSTS.CHANNEL_CHECK.slots ||
                    effectiveBudget < INFO_ACTION_COSTS.CHANNEL_CHECK.costCr
                  }
                  onClick={handleRunChannelCheck}
                  className="px-4 py-2 rounded-md bg-slate-900 dark:bg-amber-600 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-amber-500 disabled:opacity-40 cursor-pointer"
                >
                  Commission Check
                </button>
              </div>
            </div>

            {/* Logged Management Calls */}
            {mgmtCalls.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400">
                  Management Call Transcripts &amp; Filing Cross-Checks
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {mgmtCalls.map((call) => (
                    <div key={call.callId} className="py-4 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold">
                          {call.ticker} · {call.keyClaimMetric}
                        </span>
                        <span className="text-slate-500 tabular-nums">
                          Cycle #{call.cycle} · {fmtInr(call.costCr)} Cr
                        </span>
                      </div>
                      <blockquote className="text-sm italic text-slate-700 dark:text-slate-300 border-l-2 border-amber-600 pl-3">
                        {call.managementQuote}
                      </blockquote>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                        {call.filingComparisonFact}
                      </p>

                      {call.playerVerdict ? (
                        <p
                          className={`text-xs font-medium ${
                            call.verdictCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          Cross-check logged: {call.playerVerdict} (
                          {call.verdictCorrect ? 'Filing tension accurately assessed' : 'Missed discrepancy against primary filing'})
                        </p>
                      ) : (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {(
                            [
                              ['CONSISTENT', 'Consistent with filings'],
                              ['NEEDS_RECONCILIATION', 'Needs reconciliation'],
                              ['SPIN_DETECTED', 'Self-serving spin detected'],
                            ] as Array<[MgmtCrossCheckVerdict, string]>
                          ).map(([v, label]) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => handleMgmtCrossCheck(call.callId, v)}
                              className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-medium hover:border-amber-600 cursor-pointer"
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Logged Channel Checks */}
            {channelChecks.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-slate-500 dark:text-slate-400">
                  Channel Check Field Signals (Noisy 60–70% Band)
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                  {channelChecks.map((chk) => {
                    const totalForIssuer = channelChecks.filter(
                      (c) => c.companyId === chk.companyId
                    ).length;
                    const singleOnly = totalForIssuer === 1;
                    return (
                      <div key={chk.checkId} className="py-4 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold">
                            {chk.ticker} · {chk.source} · Signal: {chk.signal}
                          </span>
                          <span className="font-mono text-slate-500 tabular-nums">
                            Est. accuracy {chk.accuracyPct}% · {totalForIssuer} check(s) on issuer
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{chk.fieldNote}</p>
                        {singleOnly && (
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-amber-800 dark:text-amber-300">
                            <span className="flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              Single-source noise warning: triangulate a 2nd independent channel before acting.
                            </span>
                            <button
                              type="button"
                              disabled={Boolean(singleCheckWarnedCompanies[chk.companyId])}
                              onClick={() => handleRelyOnSingleCheck(chk.companyId, chk.ticker)}
                              className="underline font-semibold disabled:opacity-50 cursor-pointer"
                            >
                              {singleCheckWarnedCompanies[chk.companyId]
                                ? 'Penalty applied'
                                : 'Act on single check anyway'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. PRIOR-YEAR RESTATEMENTS & EARNINGS LAG */}
        {activeTab === 'RESTATEMENTS' && (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {restatements.length === 0 ? (
              <p className="text-sm text-slate-500">
                No post-investment restatements flagged this cycle.
              </p>
            ) : (
              restatements.map((item) => {
                const resolved = resolvedRestatements[item.restatementId];
                const actions: Array<{ id: RestatementActionId; label: string; desc: string }> = [
                  {
                    id: 'UPDATE_THESIS_DOWNWARD',
                    label: 'Revise thesis & EPS downward',
                    desc: 'Honest re-underwrite using restated base and updated margin assumptions.',
                  },
                  {
                    id: 'DOWNGRADE_TO_HOLD_MEMO',
                    label: 'Downgrade to Hold Memo',
                    desc: 'Moves position into turnaround monitoring with dated audit milestones.',
                  },
                  {
                    id: 'EXIT_ON_GOVERNANCE_BREACH',
                    label: 'Exit on governance breach',
                    desc: 'Zero-tolerance divestment when restatement signals aggressive accounting.',
                  },
                  {
                    id: 'DISMISS_AS_ONE_OFF',
                    label: 'Dismiss as "one-off" noise',
                    desc: 'Retains original pre-restatement valuation without adjustment.',
                  },
                ];

                return (
                  <article key={item.restatementId} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 font-mono font-semibold text-rose-700 dark:text-rose-400">
                            <FileWarning className="w-3.5 h-3.5" /> {item.materiality} Restatement
                          </span>
                          <span>·</span>
                          <span className="font-mono">{item.ticker}</span>
                          <span>·</span>
                          <span>{item.affectedFiscalYear}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3" /> {item.earningsLagDays}d earnings lag
                            {item.isUnauditedProvisional ? ' (Provisional)' : ''}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold mt-0.5">{item.headline}</h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          {item.auditorRemark}
                        </p>
                      </div>

                      <div className="text-right font-mono tabular-nums text-xs">
                        <div>
                          Prior PAT: <strong>{fmtInr(item.priorPatCr)} Cr</strong>
                        </div>
                        <div className="text-rose-700 dark:text-rose-400">
                          Restated: <strong>{fmtInr(item.restatedPatCr)} Cr ({item.patRevisionPct}%)</strong>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
                      {actions.map((act) => {
                        const isPicked = resolved?.action === act.id;
                        return (
                          <button
                            key={act.id}
                            type="button"
                            disabled={Boolean(resolved)}
                            onClick={() => handleResolveRestatement(item, act.id)}
                            className={`text-left p-3 rounded-lg border transition-colors ${
                              isPicked
                                ? resolved.honestUpdate
                                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
                                  : 'border-rose-600 bg-rose-50 dark:bg-rose-950/30'
                                : resolved
                                ? 'border-slate-200 dark:border-slate-800 opacity-50'
                                : 'border-slate-200 dark:border-slate-800 hover:border-amber-600 cursor-pointer'
                            }`}
                          >
                            <div className="text-xs font-semibold flex items-center gap-1.5">
                              {act.id === 'DISMISS_AS_ONE_OFF' ? (
                                <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                              ) : act.id === 'EXIT_ON_GOVERNANCE_BREACH' ? (
                                <Scale className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                              ) : (
                                <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              )}
                              <span>{act.label}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                              {act.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {resolved && (
                      <p
                        className={`text-xs font-medium ${
                          resolved.honestUpdate
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        Outcome: {resolved.honestUpdate ? 'Thesis updated honestly' : 'Rationalisation flagged (Confirmation Bias)'} · Rep {resolved.reputationDelta >= 0 ? '+' : ''}
                        {resolved.reputationDelta} · Clean Book {resolved.cleanBookDelta >= 0 ? '+' : ''}
                        {resolved.cleanBookDelta}
                      </p>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsAndInfoDesk;
