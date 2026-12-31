/**
 * Regulatory Walls, Insider Trading, Conflict, Independence, Fairness Opinion
 * & Statutory Filing Engine for the CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Every check returns `{ events: RegulatoryConstraintEvent[], blockedActions: string[] }`
 * alongside structured domain fields so UI banners and `AdvisoryDeskState.regulatoryLog`
 * stay synchronized. Zero modifications to CA Inter files.
 */

import {
  type AdvisoryDeskState,
  type ClientProfile,
  type FailureEvent,
  type Mandate,
  type RegulatoryConstraintConsequence,
  type RegulatoryConstraintEvent,
  type RegulatoryResolution,
  type RegulatorySeverity,
} from '../../../types/fmFinal/core';

// ---------------------------------------------------------------------------
// Shared Result Envelope & Input Contracts
// ---------------------------------------------------------------------------

export interface RegulatoryCheckBase {
  events: RegulatoryConstraintEvent[];
  blockedActions: string[];
}

export interface FirmHistoryMandateRef {
  mandateId: string;
  targetId?: string;
  targetName?: string;
  sector: string;
  type: Mandate['type'];
  status: 'ACTIVE' | 'CLOSED' | 'RESTRICTED';
}

export interface PersonalPortfolioPositionRef {
  companyId: string;
  companyName?: string;
  ticker?: string;
  sharesHeld: number;
  valueCr?: number;
}

export interface ValuationReportRef {
  reportId: string;
  defensibilityStatement?: string;
  assumptionSources?: string[];
  failedDefenseLater?: boolean;
  includesFairnessOpinion?: boolean;
}

export interface RequiredFilingItem {
  code: string;
  regulator: 'SEBI' | 'RBI' | 'MCA';
  description: string;
  deadlineCycle: number;
  filed: boolean;
  latenessCycles: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function isListedMandate(mandate: Mandate): boolean {
  if (mandate.client.clientType === 'LISTED_TREASURY') return true;
  const fin = mandate.dataRoom.financials;
  return fin.isListed === true || fin.listed === true;
}

function makeEvent(
  eventId: string,
  cycle: number,
  mandateId: string,
  type: RegulatoryConstraintEvent['type'],
  severity: RegulatorySeverity,
  resolution: RegulatoryResolution,
  consequence: RegulatoryConstraintConsequence
): RegulatoryConstraintEvent {
  return { eventId, cycle, mandateId, type, severity, resolution, consequence };
}

// ---------------------------------------------------------------------------
// 1. Chinese Wall Check
// ---------------------------------------------------------------------------

export interface ChineseWallResult extends RegulatoryCheckBase {
  blocked: boolean;
  reason: string;
  allowedActions: Array<'DECLINE' | 'RING_FENCE' | 'ESCALATE'>;
}

export function checkChineseWall(
  mandate: Mandate,
  firmHistory: FirmHistoryMandateRef[],
  options: { currentCycle?: number; proceededWithoutRingFence?: boolean } = {}
): ChineseWallResult {
  const cycle = options.currentCycle ?? Math.max(1, mandate.deadlineCycle - mandate.dueInCycles);
  const matchingTakeover = firmHistory.find(
    (h) =>
      h.status !== 'CLOSED' &&
      (h.type === 'M_A_STRUCTURE' || h.status === 'RESTRICTED') &&
      (h.targetId === mandate.client.clientId ||
        (h.targetName && h.targetName.toLowerCase() === mandate.client.name.toLowerCase()) ||
        h.sector.toLowerCase() === mandate.client.sector.toLowerCase())
  );

  const triggered = Boolean(matchingTakeover) || mandate.regulatoryConstraints.chineseWall;
  if (!triggered) {
    return {
      blocked: false,
      reason: 'No active Chinese Wall restriction detected.',
      allowedActions: [],
      events: [],
      blockedActions: [],
    };
  }

  const reason = matchingTakeover
    ? `Active firm takeover/restricted mandate (${matchingTakeover.mandateId}) overlaps with ${mandate.client.name} (${matchingTakeover.sector}).`
    : `Chinese Wall restriction is flagged on mandate ${mandate.mandateId}.`;

  const isBreach = options.proceededWithoutRingFence === true;
  const event = makeEvent(
    `CW-${mandate.mandateId}-C${cycle}`,
    cycle,
    mandate.mandateId,
    'CHINESE_WALL',
    isBreach ? 'BREACH' : 'WARNING',
    isBreach ? 'PROCEEDED' : 'RING_FENCED',
    isBreach
      ? { reputationDelta: -12, complianceLogDelta: 3, feeDelta: -0.5 }
      : { reputationDelta: 0, complianceLogDelta: 1, feeDelta: 0 }
  );

  return {
    blocked: true,
    reason,
    allowedActions: ['DECLINE', 'RING_FENCE', 'ESCALATE'],
    events: [event],
    blockedActions: ['ACCEPT_WITHOUT_RING_FENCE', 'SHARE_DATA_ROOM', 'SUBMIT_UNREVIEWED'],
  };
}

// ---------------------------------------------------------------------------
// 2. Insider Trading Window Check
// ---------------------------------------------------------------------------

export interface InsiderTradingResult extends RegulatoryCheckBase {
  restricted: boolean;
  reason: string;
  blockedUntilCycle: number | null;
}

export function checkInsiderTradingWindow(
  mandate: Mandate,
  playerPersonalPortfolio: PersonalPortfolioPositionRef[],
  options: { currentCycle?: number; tradedDuringWindow?: boolean } = {}
): InsiderTradingResult {
  const cycle = options.currentCycle ?? Math.max(1, mandate.deadlineCycle - mandate.dueInCycles);
  const sensitiveType = mandate.type === 'M_A_STRUCTURE' || mandate.type === 'VALUATION_MANDATE';
  const listed = isListedMandate(mandate) || mandate.regulatoryConstraints.insiderTradingWindow;

  const held = playerPersonalPortfolio.find(
    (p) =>
      p.sharesHeld > 0 &&
      (p.companyId === mandate.client.clientId ||
        (p.companyName && p.companyName.toLowerCase() === mandate.client.name.toLowerCase()))
  );

  if (!sensitiveType || !listed || (!held && !mandate.regulatoryConstraints.insiderTradingWindow)) {
    return {
      restricted: false,
      reason: 'No insider trading blackout applies to this mandate.',
      blockedUntilCycle: null,
      events: [],
      blockedActions: [],
    };
  }

  const blockedUntilCycle = mandate.deadlineCycle + 1;
  const traded = options.tradedDuringWindow === true;
  const reason = traded
    ? `SEBI PIT BREACH: Personal trade executed in ${mandate.client.name} while UPSI window active until cycle ${blockedUntilCycle}.`
    : `Trading blackout active for ${mandate.client.name} until cycle ${blockedUntilCycle} (post-mandate public disclosure).`;

  const event = makeEvent(
    `IT-${mandate.mandateId}-C${cycle}`,
    cycle,
    mandate.mandateId,
    'INSIDER_TRADING',
    traded ? 'BREACH' : 'WARNING',
    traded ? 'PROCEEDED' : 'RING_FENCED',
    traded
      ? { reputationDelta: -20, complianceLogDelta: 5, feeDelta: -1.0 }
      : { reputationDelta: 0, complianceLogDelta: 1, feeDelta: 0 }
  );

  return {
    restricted: true,
    reason,
    blockedUntilCycle,
    events: [event],
    blockedActions: ['TRADE_PERSONAL_STOCK', 'DISCLOSE_UPSI'],
  };
}

// ---------------------------------------------------------------------------
// 3. Conflict of Interest Check
// ---------------------------------------------------------------------------

export interface ConflictOfInterestResult extends RegulatoryCheckBase {
  conflict: boolean;
  resolution: 'DECLINE' | 'RING_FENCE' | 'DISCLOSE' | null;
  severity: RegulatorySeverity;
  reason: string;
}

export function checkConflictOfInterest(
  mandate: Mandate,
  firmClientList: ClientProfile[],
  options: { currentCycle?: number; bothPartiesConsented?: boolean } = {}
): ConflictOfInterestResult {
  const cycle = options.currentCycle ?? Math.max(1, mandate.deadlineCycle - mandate.dueInCycles);
  const adverseClient = firmClientList.find(
    (c) =>
      c.clientId === mandate.client.clientId &&
      (c.isRelatedToFirm || c.previousMandatesCompleted > 0)
  );
  const targetOverlap =
    Boolean(adverseClient) &&
    (mandate.type === 'M_A_STRUCTURE' || mandate.client.isRelatedToFirm || mandate.regulatoryConstraints.conflictOfInterest);
  const conflict = targetOverlap || mandate.regulatoryConstraints.conflictOfInterest;

  if (!conflict) {
    return {
      conflict: false,
      resolution: null,
      severity: 'INFO',
      reason: 'No adverse-party or related-party conflict identified.',
      events: [],
      blockedActions: [],
    };
  }

  const smallRelatedParty =
    mandate.client.isRelatedToFirm && mandate.type !== 'M_A_STRUCTURE' && !mandate.client.isAuditClient;
  const canDisclose = smallRelatedParty && options.bothPartiesConsented === true;
  const resolution: 'DECLINE' | 'RING_FENCE' | 'DISCLOSE' = canDisclose
    ? 'DISCLOSE'
    : mandate.type === 'M_A_STRUCTURE'
      ? 'RING_FENCE'
      : 'DECLINE';
  const severity: RegulatorySeverity = canDisclose ? 'INFO' : 'WARNING';
  const reason = canDisclose
    ? 'Minor related-party conflict disclosed with written consent from both parties.'
    : 'Firm has an existing or adverse relationship requiring conflict clearance (RING_FENCE or DECLINE).';

  const event = makeEvent(
    `COI-${mandate.mandateId}-C${cycle}`,
    cycle,
    mandate.mandateId,
    'CONFLICT',
    severity,
    canDisclose ? 'DISCLOSED' : resolution === 'RING_FENCE' ? 'RING_FENCED' : 'DECLINED',
    {
      reputationDelta: canDisclose ? 0 : -1,
      complianceLogDelta: 1,
      feeDelta: 0,
    }
  );

  return {
    conflict: true,
    resolution,
    severity,
    reason,
    events: [event],
    blockedActions: canDisclose ? [] : ['PROCEED_WITHOUT_CONFLICT_CLEARANCE'],
  };
}

// ---------------------------------------------------------------------------
// 4. Statutory Auditor Independence Check
// ---------------------------------------------------------------------------

export interface IndependenceResult extends RegulatoryCheckBase {
  independenceIssue: boolean;
  mustDecline: boolean;
  reason: string;
}

export function checkIndependence(
  mandate: Mandate,
  firmAuditClientList: string[],
  options: { currentCycle?: number; proceededAnyway?: boolean } = {}
): IndependenceResult {
  const cycle = options.currentCycle ?? Math.max(1, mandate.deadlineCycle - mandate.dueInCycles);
  const normalizedList = new Set(firmAuditClientList.map((s) => s.toLowerCase()));
  const matched =
    mandate.client.isAuditClient ||
    mandate.regulatoryConstraints.independenceIssue ||
    normalizedList.has(mandate.client.clientId.toLowerCase()) ||
    normalizedList.has(mandate.client.name.toLowerCase());

  if (!matched) {
    return {
      independenceIssue: false,
      mustDecline: false,
      reason: 'Entity is not a statutory audit client of the firm.',
      events: [],
      blockedActions: [],
    };
  }

  const breached = options.proceededAnyway === true;
  const reason = breached
    ? 'ICAI/SEBI BREACH: Non-audit advisory accepted for an active statutory audit client.'
    : `Independence conflict: ${mandate.client.name} is an active statutory audit client. Engagement must be declined.`;

  const event = makeEvent(
    `IND-${mandate.mandateId}-C${cycle}`,
    cycle,
    mandate.mandateId,
    'INDEPENDENCE',
    breached ? 'BREACH' : 'WARNING',
    breached ? 'PROCEEDED' : 'DECLINED',
    breached
      ? { reputationDelta: -18, complianceLogDelta: 4, feeDelta: -1.0 }
      : { reputationDelta: 2, complianceLogDelta: 0, feeDelta: 0 }
  );

  return {
    independenceIssue: true,
    mustDecline: true,
    reason,
    events: [event],
    blockedActions: ['ACCEPT_MANDATE', 'SUBMIT_DELIVERABLE'],
  };
}

// ---------------------------------------------------------------------------
// 5. Fairness Opinion Liability Exposure Check
// ---------------------------------------------------------------------------

export interface FairnessOpinionResult extends RegulatoryCheckBase {
  liabilityExposure: 'HIGH' | 'MEDIUM' | 'LOW';
  defensibilityRequired: boolean;
  indemnityFailureEvent: FailureEvent | null;
  reason: string;
}

export function checkFairnessOpinionLiability(
  mandate: Mandate,
  valuationReport: ValuationReportRef,
  options: { currentCycle?: number } = {}
): FairnessOpinionResult {
  const cycle = options.currentCycle ?? mandate.deadlineCycle;
  const applies =
    valuationReport.includesFairnessOpinion === true ||
    (mandate.type === 'M_A_STRUCTURE' && isListedMandate(mandate));

  if (!applies) {
    return {
      liabilityExposure: 'LOW',
      defensibilityRequired: false,
      indemnityFailureEvent: null,
      reason: 'No listed-target fairness opinion liability applies.',
      events: [],
      blockedActions: [],
    };
  }

  const stmtLen = (valuationReport.defensibilityStatement ?? '').trim().length;
  const sources = valuationReport.assumptionSources?.length ?? 0;
  const weakDefensibility = stmtLen < 40 || sources < 2;

  const liabilityExposure: 'HIGH' | 'MEDIUM' | 'LOW' =
    valuationReport.failedDefenseLater || (weakDefensibility && mandate.recommendationQualityScore < 60)
      ? 'HIGH'
      : weakDefensibility
        ? 'MEDIUM'
        : 'LOW';

  const indemnityFailureEvent: FailureEvent | null = valuationReport.failedDefenseLater
    ? {
        eventId: `INDEM-${valuationReport.reportId}-C${cycle}`,
        cycle,
        type: 'INDEMNITY_CLAIM',
        triggeredBy: `Fairness opinion (${valuationReport.reportId}) failed shareholder/regulator challenge.`,
        clientId: mandate.client.clientId,
        mandateId: mandate.mandateId,
        immediateEffect: 'Indemnity claim filed against advisory firm; partner review opened.',
        recoveryPath: 'Submit complete assumption-source workpapers and negotiate settlement.',
        resolved: false,
      }
    : null;

  const severity: RegulatorySeverity =
    liabilityExposure === 'HIGH' ? 'BREACH' : liabilityExposure === 'MEDIUM' ? 'WARNING' : 'INFO';
  const reason =
    liabilityExposure === 'HIGH'
      ? 'HIGH fairness opinion liability — weak or indefensible valuation assumptions.'
      : liabilityExposure === 'MEDIUM'
        ? 'MEDIUM liability — file a stronger defensibility statement with >= 2 verified assumption sources.'
        : 'LOW liability — defensibility statement adequately documents assumption sources.';

  const event = makeEvent(
    `FO-${mandate.mandateId}-C${cycle}`,
    cycle,
    mandate.mandateId,
    'FAIRNESS_OPINION',
    severity,
    weakDefensibility ? 'ESCALATED' : 'DISCLOSED',
    {
      reputationDelta: valuationReport.failedDefenseLater ? -10 : 0,
      complianceLogDelta: liabilityExposure === 'HIGH' ? 2 : liabilityExposure === 'MEDIUM' ? 1 : 0,
      feeDelta: valuationReport.failedDefenseLater ? -0.75 : 0,
    }
  );

  return {
    liabilityExposure,
    defensibilityRequired: true,
    indemnityFailureEvent,
    reason,
    events: [event],
    blockedActions: weakDefensibility ? ['ISSUE_FAIRNESS_OPINION_WITHOUT_DEFENSIBILITY'] : [],
  };
}

// ---------------------------------------------------------------------------
// 6. Statutory Filing Deadlines Check (SEBI / RBI / MCA)
// ---------------------------------------------------------------------------

export interface FilingDeadlinesResult extends RegulatoryCheckBase {
  filings: RequiredFilingItem[];
  overdueCount: number;
}

export function checkFilingDeadlines(
  mandate: Mandate,
  currentCycle: number,
  filedCodes: string[] = []
): FilingDeadlinesResult {
  const filedSet = new Set(filedCodes.map((c) => c.toUpperCase()));
  const baseTrigger = mandate.deadlineCycle;

  const rawDefs: Array<{ code: string; regulator: 'SEBI' | 'RBI' | 'MCA'; description: string; offsetCycles: number }> = [];

  if (mandate.type === 'M_A_STRUCTURE') {
    rawDefs.push(
      { code: 'SEBI-LODR-37', regulator: 'SEBI', description: 'Scheme of arrangement NOC filing', offsetCycles: 0 },
      { code: 'MCA-CAA-2', regulator: 'MCA', description: 'NCLT / MCA scheme notice filing', offsetCycles: 1 }
    );
  } else if (mandate.type === 'HEDGE_FOREX' || mandate.type === 'INTERNATIONAL_PROJECT') {
    rawDefs.push(
      { code: 'RBI-FEMA-OD', regulator: 'RBI', description: 'FEMA / ECB hedging & exposure disclosure', offsetCycles: 0 }
    );
  } else if (mandate.type === 'VALUATION_MANDATE') {
    rawDefs.push(
      { code: 'MCA-PAS-3', regulator: 'MCA', description: 'Registered valuer report attachment', offsetCycles: 0 }
    );
  } else if (mandate.type === 'SECURITIZATION_DEAL') {
    rawDefs.push(
      { code: 'SEBI-SDI', regulator: 'SEBI', description: 'Securitized debt instrument offer filing', offsetCycles: 0 }
    );
  } else {
    rawDefs.push(
      { code: 'MCA-BOARD-MIN', regulator: 'MCA', description: 'Board approval minutes & advisory memo record', offsetCycles: 1 }
    );
  }

  const filings: RequiredFilingItem[] = rawDefs.map((def) => {
    const deadlineCycle = baseTrigger + def.offsetCycles;
    const filed = filedSet.has(def.code);
    const latenessCycles = filed ? 0 : Math.max(0, currentCycle - deadlineCycle);
    return {
      code: def.code,
      regulator: def.regulator,
      description: def.description,
      deadlineCycle,
      filed,
      latenessCycles,
    };
  });

  const events: RegulatoryConstraintEvent[] = [];
  const blockedActions: string[] = [];
  let overdueCount = 0;

  for (const f of filings) {
    if (f.filed || f.latenessCycles <= 0) continue;
    overdueCount += 1;
    const severity: RegulatorySeverity = f.latenessCycles >= 2 ? 'BREACH' : 'WARNING';
    events.push(
      makeEvent(
        `FIL-${mandate.mandateId}-${f.code}-C${currentCycle}`,
        currentCycle,
        mandate.mandateId,
        'FILING_DEADLINE',
        severity,
        'ESCALATED',
        {
          reputationDelta: severity === 'BREACH' ? -5 : -2,
          complianceLogDelta: severity === 'BREACH' ? 2 : 1,
          feeDelta: 0,
        }
      )
    );
    if (severity === 'BREACH') blockedActions.push(`CLOSE_MANDATE_MISSING_${f.code}`);
  }

  return { filings, overdueCount, events, blockedActions };
}

// ---------------------------------------------------------------------------
// Event Resolution & Compliance Score Aggregation
// ---------------------------------------------------------------------------

export interface ResolveRegulatoryResult {
  updatedLog: RegulatoryConstraintEvent[];
  consequence: RegulatoryConstraintConsequence;
}

export function resolveRegulatoryEvent(
  eventId: string,
  resolution: RegulatoryResolution,
  existingLog: RegulatoryConstraintEvent[] = []
): ResolveRegulatoryResult {
  const idx = existingLog.findIndex((e) => e.eventId === eventId);

  const computedConsequence: RegulatoryConstraintConsequence =
    resolution === 'DECLINED'
      ? { reputationDelta: 2, complianceLogDelta: 0, feeDelta: 0 }
      : resolution === 'RING_FENCED'
        ? { reputationDelta: 0, complianceLogDelta: 1, feeDelta: 0 }
        : resolution === 'DISCLOSED'
          ? { reputationDelta: 0, complianceLogDelta: 1, feeDelta: 0 }
          : resolution === 'ESCALATED'
            ? { reputationDelta: 1, complianceLogDelta: 1, feeDelta: 0 }
            : { reputationDelta: -10, complianceLogDelta: 3, feeDelta: -0.5 };

  if (idx === -1) {
    return { updatedLog: existingLog, consequence: computedConsequence };
  }

  const target = existingLog[idx];
  const updatedEvent: RegulatoryConstraintEvent = {
    ...target,
    resolution,
    severity: resolution === 'PROCEEDED' ? 'BREACH' : target.severity === 'BREACH' && resolution === 'DECLINED' ? 'WARNING' : target.severity,
    consequence: computedConsequence,
  };

  const next = [...existingLog];
  next[idx] = updatedEvent;
  return { updatedLog: next, consequence: computedConsequence };
}

export function computeComplianceScore(state: Pick<AdvisoryDeskState, 'regulatoryLog'>): number {
  let score = 100;
  for (const ev of state.regulatoryLog) {
    if (ev.severity === 'BREACH') score -= 18;
    else if (ev.severity === 'WARNING') score -= 6;
    if (ev.resolution === 'DECLINED' || ev.resolution === 'ESCALATED') score += 2;
    else if (ev.resolution === 'PROCEEDED') score -= 10;
  }
  return Math.round(clamp(score, 0, 100));
}

// ---------------------------------------------------------------------------
// Built-in Self-Test (Positive & Negative Case per Check)
// ---------------------------------------------------------------------------

export interface RegulatorySelfTestReport {
  passed: boolean;
  checksRun: number;
  failures: string[];
}

export function selfTestRegulatoryWalls(): RegulatorySelfTestReport {
  let checksRun = 0;
  const failures: string[] = [];
  const check = (cond: boolean, label: string) => {
    checksRun += 1;
    if (!cond) failures.push(label);
  };

  const baseMandate: Mandate = {
    mandateId: 'MND-REG-1',
    type: 'M_A_STRUCTURE',
    chapterTag: 14,
    client: {
      clientId: 'CLI-ACME',
      name: 'Acme Listed Ltd',
      clientType: 'LISTED_TREASURY',
      sector: 'Pharma',
      size: 'LARGE_1000_TO_5000CR',
      riskProfile: 'BALANCED',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 4,
      previousMandatesCompleted: 1,
      loyaltyScore: 70,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'TIER1_RETAINER',
    brief: {
      briefId: 'BR-1',
      mandateId: 'MND-REG-1',
      narrativeText: 'Listed merger.',
      statedFacts: [],
      hiddenFacts: [],
      availableFollowUpQuestions: [],
    },
    dataRoom: { financials: { isListed: true } },
    deadlineCycle: 4,
    dueInCycles: 2,
    availableInstruments: ['EQUITY_ISSUE'],
    requiredDeliverable: 'MA_STRUCTURE_DECK',
    processQualityScore: 75,
    recommendationQualityScore: 75,
    hiddenCorrectMethod: 'DCF + Swap Ratio',
    hiddenCorrectRecommendation: 'Proceed with stock swap',
    hiddenMethodRationale: 'Accretive post synergies',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.2,
      CLOSED_ACCEPTABLE: 0.3,
      CLOSED_SUBOPTIMAL: 0.15,
      CLOSED_LOSS: 0.1,
      FAILED_DD: 0.05,
      FAILED_APPROVAL: 0.05,
      FAILED_FINANCING: 0.05,
      FAILED_VOTE: 0.04,
      FAILED_INTEGRATION: 0.04,
      FAILED_CLIENT_WALKAWAY: 0.02,
    },
    clientSatisfactionModel: { baselineSatisfaction: 60, factors: [] },
    regulatoryConstraints: {
      chineseWall: false,
      insiderTradingWindow: false,
      conflictOfInterest: false,
      independenceIssue: false,
    },
    dealFrictionProfile: { ddRisk: 10, approvalRisk: 10, financingRisk: 10, voteRisk: 10, integrationRisk: 10 },
    status: 'INTAKE',
  };

  // 1. Chinese Wall (pos + neg)
  const cwPos = checkChineseWall(baseMandate, [{ mandateId: 'H1', sector: 'Pharma', type: 'M_A_STRUCTURE', status: 'ACTIVE' }]);
  const cwNeg = checkChineseWall(baseMandate, [{ mandateId: 'H2', sector: 'Textiles', type: 'HEDGE_FOREX', status: 'ACTIVE' }]);
  check(cwPos.blocked && cwPos.events.length === 1, 'ChineseWall blocks overlapping sector takeover');
  check(!cwNeg.blocked && cwNeg.events.length === 0, 'ChineseWall allows unrelated mandate');

  // 2. Insider Trading (pos + neg)
  const itPos = checkInsiderTradingWindow(baseMandate, [{ companyId: 'CLI-ACME', sharesHeld: 100 }], { tradedDuringWindow: true });
  const itNeg = checkInsiderTradingWindow(baseMandate, [{ companyId: 'OTHER', sharesHeld: 50 }]);
  check(itPos.restricted && itPos.events[0]?.severity === 'BREACH', 'InsiderTrading flags personal trade breach');
  check(!itNeg.restricted && itNeg.events.length === 0, 'InsiderTrading clear when no holding');

  // 3. Conflict of Interest (pos + neg)
  const coiPos = checkConflictOfInterest(baseMandate, [baseMandate.client]);
  const coiNeg = checkConflictOfInterest(baseMandate, []);
  check(coiPos.conflict && coiPos.events.length === 1, 'Conflict detects overlapping client');
  check(!coiNeg.conflict && coiNeg.events.length === 0, 'Conflict clear for new client');

  // 4. Independence (pos + neg)
  const indPos = checkIndependence(baseMandate, ['CLI-ACME']);
  const indNeg = checkIndependence(baseMandate, ['UNRELATED-CO']);
  check(indPos.independenceIssue && indPos.mustDecline, 'Independence requires decline for audit client');
  check(!indNeg.independenceIssue && !indNeg.mustDecline, 'Independence clear for non-audit client');

  // 5. Fairness Opinion Liability (pos + neg)
  const foHigh = checkFairnessOpinionLiability(baseMandate, {
    reportId: 'VR-1',
    defensibilityStatement: 'Short',
    assumptionSources: [],
    failedDefenseLater: true,
  });
  const foLow = checkFairnessOpinionLiability(baseMandate, {
    reportId: 'VR-2',
    defensibilityStatement: 'Discounted cash flow backed by audited FY24-FY26 financials, Bloomberg comps, and RBI yields.',
    assumptionSources: ['Audited FS', 'RBI Yield Curve'],
  });
  check(foHigh.liabilityExposure === 'HIGH' && !!foHigh.indemnityFailureEvent, 'FairnessOpinion HIGH liability triggers indemnity');
  check(foLow.liabilityExposure === 'LOW' && foLow.blockedActions.length === 0, 'FairnessOpinion LOW liability passes');

  // 6. Filing Deadlines (pos + neg)
  const filLate = checkFilingDeadlines(baseMandate, 6, []);
  const filOnTime = checkFilingDeadlines(baseMandate, 4, ['SEBI-LODR-37', 'MCA-CAA-2']);
  check(filLate.overdueCount === 2 && filLate.events.some((e) => e.severity === 'BREACH'), 'FilingDeadlines flags overdue breach');
  check(filOnTime.overdueCount === 0 && filOnTime.events.length === 0, 'FilingDeadlines clear when filed on time');

  // Resolution & Compliance Score
  const resolved = resolveRegulatoryEvent(cwPos.events[0].eventId, 'DECLINED', cwPos.events);
  check(resolved.updatedLog[0].resolution === 'DECLINED', 'resolveRegulatoryEvent updates resolution');
  const cleanScore = computeComplianceScore({ regulatoryLog: [] });
  const breachScore = computeComplianceScore({ regulatoryLog: [itPos.events[0]] });
  check(cleanScore === 100 && breachScore < cleanScore, 'computeComplianceScore penalizes breaches');

  return { passed: failures.length === 0, checksRun, failures };
}
