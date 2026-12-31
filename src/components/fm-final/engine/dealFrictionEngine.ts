/**
 * Execution & Deal Friction Engine for CA Final AFM Advisory Desk (`fmFinal`).
 *
 * Applies to multi-stage execution mandates:
 *   - M_A_STRUCTURE
 *   - INTERNATIONAL_PROJECT
 *   - STARTUP_FINANCE
 *
 * All timing windows and extensions follow the canonical quarterly cycle model
 * (1 cycle = 1 quarter). Zero modifications to CA Inter files.
 */

import {
  type DealFrictionEvent,
  type DealFrictionImpact,
  type DealFrictionType,
  type Mandate,
  type MandateOutcomeState,
  type MandateType,
} from '../../../types/fmFinal/core';
import { createMandateRng, hashString } from './mandateOutcomeEngine';

// ---------------------------------------------------------------------------
// Constants & Extended Event Contract
// ---------------------------------------------------------------------------

export const DEAL_FRICTION_MANDATE_TYPES: ReadonlySet<MandateType> = new Set([
  'M_A_STRUCTURE',
  'INTERNATIONAL_PROJECT',
  'STARTUP_FINANCE',
]);

export interface DealFrictionEventWithWindow extends DealFrictionEvent {
  /** Cycle by which the advisor must respond before auto-KILL triggers. */
  responseDeadlineCycle: number;
  /** Keywords from the finding expected in a thoughtful advisor response. */
  findingKeywords: string[];
}

export interface RollFrictionOptions {
  intakeCycle?: number;
  closingCycle?: number;
  alreadyClosed?: boolean;
  /** Optional override probability multiplier (e.g. for testing). */
  forceRollChance?: number;
}

export interface RespondToFrictionResult {
  updatedEvent: DealFrictionEventWithWindow;
  updatedMandate: Mandate;
  resolutionScore: number;
  dealKilled: boolean;
  deadlineExtendedByCycles: number;
  reputationDelta: number;
  clientSatisfactionDelta: number;
  feedback: string;
}

// ---------------------------------------------------------------------------
// Sector-Appropriate Narrative Catalog
// ---------------------------------------------------------------------------

interface NarrativeTemplate {
  found: string;
  keywords: string[];
  impactOnDeal: DealFrictionImpact;
}

function normalizeRiskProb(raw: number): number {
  if (!Number.isFinite(raw) || raw <= 0) return 0;
  return raw > 1 ? Math.min(0.95, raw / 100) : Math.min(0.95, raw);
}

function buildNarrative(
  mandate: Mandate,
  type: DealFrictionType,
  pick: number
): NarrativeTemplate {
  const sector = mandate.client.sector.toLowerCase();
  const name = mandate.client.name;
  const isCrossBorder = mandate.type === 'INTERNATIONAL_PROJECT' || sector.includes('global') || sector.includes('export');
  const isCementOrMfg = sector.includes('cement') || sector.includes('steel') || sector.includes('manufactur');
  const isStartupOrTech = mandate.type === 'STARTUP_FINANCE' || sector.includes('tech') || sector.includes('saas') || sector.includes('consumer');
  const isPharma = sector.includes('pharma') || sector.includes('health');
  const isInfra = sector.includes('infra') || sector.includes('power') || sector.includes('energy');

  switch (type) {
    case 'DD':
      if (isStartupOrTech) {
        return pick % 2 === 0
          ? {
              found: `IP due diligence flagged unresolved founder code assignment and open-source licensing risk at ${name}.`,
              keywords: ['ip', 'assignment', 'license', 'escrow', 'indemnity', 'founder'],
              impactOnDeal: 'RENEGOTIATE',
            }
          : {
              found: `Commercial DD revealed top-3 customer concentration exceeding 62% of ARR with no multi-year lock-in at ${name}.`,
              keywords: ['customer', 'concentration', 'arr', 'retention', 'earnout', 'valuation'],
              impactOnDeal: 'RENEGOTIATE',
            };
      }
      if (isPharma) {
        return {
          found: `Regulatory DD surfaced pending USFDA Form 483 observations and patent litigation exposure on a key export molecule at ${name}.`,
          keywords: ['fda', 'litigation', 'patent', 'escrow', 'contingency', 'indemnity'],
          impactOnDeal: 'RENEGOTIATE',
        };
      }
      return {
        found: `Tax & legal DD uncovered contingent indirect tax exposure and undisclosed environmental liability at ${name}.`,
        keywords: ['tax', 'liability', 'indemnity', 'escrow', 'price', 'contingency'],
        impactOnDeal: 'RENEGOTIATE',
      };

    case 'APPROVAL':
      if (isCrossBorder) {
        return {
          found: `RBI raised concerns regarding beneficial ownership disclosure and FEMA pricing compliance on ${name}'s cross-border structure.`,
          keywords: ['rbi', 'fema', 'beneficial', 'ownership', 'disclosure', 'delay'],
          impactOnDeal: 'DELAY',
        };
      }
      if (isCementOrMfg) {
        return {
          found: `CCI Phase II review opened on regional market-share concentration grounds for ${name}'s proposed consolidation.`,
          keywords: ['cci', 'market-share', 'divest', 'remedy', 'timeline', 'delay'],
          impactOnDeal: 'DELAY',
        };
      }
      if (isInfra) {
        return {
          found: `Sectoral regulator withheld tariff reset approval pending updated environmental clearance for ${name}.`,
          keywords: ['tariff', 'clearance', 'regulator', 'extension', 'condition', 'delay'],
          impactOnDeal: 'DELAY',
        };
      }
      return {
        found: `SEBI requested supplementary disclosures on promoter voting rights and valuation assumptions for ${name}.`,
        keywords: ['sebi', 'disclosure', 'valuation', 'filing', 'delay', 'extension'],
        impactOnDeal: 'DELAY',
      };

    case 'FINANCING':
      return isInfra
        ? {
            found: `Lead consortium bank pulled back ₹350 Cr debt commitment due to tighter RBI infrastructure provisioning norms.`,
            keywords: ['debt', 'consortium', 'bridge', 'equity', 'refinance', 'syndicate'],
            impactOnDeal: 'KILL',
          }
        : {
            found: `Acquisition financing syndicate widened spreads by 220 bps and cut leverage covenant ceiling below deal requirement.`,
            keywords: ['spread', 'covenant', 'bridge', 'equity', 'financing', 'structure'],
            impactOnDeal: pick % 2 === 0 ? 'RENEGOTIATE' : 'KILL',
          };

    case 'VOTE':
      return {
        found:
          pick % 2 === 0
            ? `Minority institutional shareholders voted against the proposed swap ratio citing excess dilution at ${name}.`
            : `Independent board committee deadlocked over governance protections and related-party pricing terms.`,
        keywords: ['shareholder', 'swap', 'dilution', 'board', 'governance', 'renegotiate'],
        impactOnDeal: 'KILL',
      };

    case 'INTEGRATION':
      return isStartupOrTech
        ? {
            found: `Post-close integration suffered 28% key-engineer attrition and CRM migration downtime eroding synergy targets.`,
            keywords: ['retention', 'attrition', 'synergy', 'integration', 'culture', 'milestone'],
            impactOnDeal: 'RENEGOTIATE',
          }
        : {
            found: `Post-close ERP consolidation stalled across two plants, inflating working capital and destroying Year-1 cost synergies.`,
            keywords: ['erp', 'synergy', 'working capital', 'cost', 'integration', 'plant'],
            impactOnDeal: 'RENEGOTIATE',
          };
  }
}

// ---------------------------------------------------------------------------
// 1. Roll Deal Friction Events
// ---------------------------------------------------------------------------

export function rollDealFrictionEvents(
  mandate: Mandate,
  seed: number | string,
  currentCycle: number,
  options: RollFrictionOptions = {}
): DealFrictionEventWithWindow[] {
  if (!DEAL_FRICTION_MANDATE_TYPES.has(mandate.type)) return [];

  const intakeCycle = options.intakeCycle ?? Math.max(1, mandate.deadlineCycle - Math.max(2, mandate.dueInCycles));
  const closingCycle = options.closingCycle ?? mandate.deadlineCycle;
  const elapsed = Math.max(0, currentCycle - intakeCycle);
  const cyclesToClose = closingCycle - currentCycle;
  const alreadyClosed = options.alreadyClosed === true || mandate.status === 'RESOLVED';

  const rng = createMandateRng(seed, `${mandate.mandateId}:FRICTION`, currentCycle);
  const profile = mandate.dealFrictionProfile;
  const events: DealFrictionEventWithWindow[] = [];

  const maybeTrigger = (
    type: DealFrictionType,
    rawRisk: number,
    inWindow: boolean,
    windowCycles: number
  ) => {
    if (!inWindow) return;
    const prob = options.forceRollChance !== undefined ? options.forceRollChance : normalizeRiskProb(rawRisk);
    const roll = rng();
    if (roll < prob) {
      const pick = hashString(`${mandate.mandateId}:${type}:${currentCycle}`);
      const tpl = buildNarrative(mandate, type, pick);
      events.push({
        eventId: `DF-${mandate.mandateId}-${type}-C${currentCycle}`,
        cycle: currentCycle,
        mandateId: mandate.mandateId,
        type,
        found: tpl.found,
        impactOnDeal: tpl.impactOnDeal,
        responseDeadlineCycle: currentCycle + windowCycles,
        findingKeywords: tpl.keywords,
      });
    }
  };

  // DD risk: every 2–4 cycles from mandate intake while open
  maybeTrigger('DD', profile.ddRisk, !alreadyClosed && elapsed >= 2 && elapsed % 2 === 0, 1);

  // APPROVAL risk: intake + 3–6 depending on deal complexity/size
  const complexityOffset =
    mandate.client.size === 'MEGA_OVER_5000CR' || mandate.type === 'INTERNATIONAL_PROJECT' ? 4 : 3;
  maybeTrigger(
    'APPROVAL',
    profile.approvalRisk,
    !alreadyClosed && elapsed >= complexityOffset && elapsed <= 6,
    2
  );

  // FINANCING risk: 1–2 cycles before closing date
  maybeTrigger('FINANCING', profile.financingRisk, !alreadyClosed && cyclesToClose >= 1 && cyclesToClose <= 2, 1);

  // VOTE risk: at the board/closing cycle
  maybeTrigger('VOTE', profile.voteRisk, !alreadyClosed && cyclesToClose >= 0 && cyclesToClose <= 1, 1);

  // INTEGRATION risk: 2–4 cycles after closing
  const cyclesPostClose = currentCycle - closingCycle;
  maybeTrigger(
    'INTEGRATION',
    profile.integrationRisk,
    alreadyClosed && cyclesPostClose >= 2 && cyclesPostClose <= 4,
    2
  );

  return events;
}

// ---------------------------------------------------------------------------
// 2. Respond to Friction Event & Update Mandate Timeline
// ---------------------------------------------------------------------------

const GENERIC_PHRASES = [
  "let's move on",
  'lets move on',
  'move on',
  'ignore it',
  'no issue',
  'it is fine',
  'looks fine',
  'proceed anyway',
  'nothing to do',
];

function isGenericResponse(text: string): boolean {
  const lower = text.trim().toLowerCase();
  if (lower.length < 20) return true;
  return GENERIC_PHRASES.some((p) => lower.includes(p)) && lower.length < 80;
}

export function respondToFriction(
  event: DealFrictionEventWithWindow,
  playerResponse: string,
  currentMandate: Mandate,
  actionType?: DealFrictionImpact,
  extensionCyclesRequested?: number
): RespondToFrictionResult {
  const cleanText = (playerResponse ?? '').trim();
  const lower = cleanText.toLowerCase();
  const chosenAction: DealFrictionImpact = actionType ?? event.impactOnDeal;

  let score = 35;
  const kwHits = event.findingKeywords.filter((k) => lower.includes(k.toLowerCase())).length;
  score += Math.min(35, kwHits * 12);

  const numericHits = (cleanText.match(/\d+(\.\d+)?(%|cr|bps|x|q|m|y|cycle|quarter|month)?/gi) ?? []).length;
  score += Math.min(20, numericHits * 5);

  if (isGenericResponse(cleanText)) {
    score = Math.min(score, 18);
  }

  let dealKilled = false;
  let deadlineExtendedByCycles = 0;
  let reputationDelta = 0;
  let clientSatisfactionDelta = 0;
  let feedback = '';
  let nextStatus = currentMandate.status;
  let nextDeadline = currentMandate.deadlineCycle;
  let nextDue = currentMandate.dueInCycles;

  const addressedWell = score >= 55;

  if (chosenAction === 'RENEGOTIATE') {
    const mentionsTerms =
      lower.includes('valuation') ||
      lower.includes('escrow') ||
      lower.includes('price') ||
      lower.includes('indemnity') ||
      lower.includes('earnout') ||
      lower.includes('swap') ||
      lower.includes('terms') ||
      lower.includes('bridge') ||
      lower.includes('covenant');

    if (mentionsTerms) score = Math.min(100, score + 10);
    else score = Math.max(0, score - 20);

    if (score >= 55) {
      deadlineExtendedByCycles = 1;
      nextDeadline += 1;
      nextDue += 1;
      reputationDelta = 2;
      clientSatisfactionDelta = 2;
      feedback = 'Renegotiated terms directly addressed the finding. Deal proceeds with +1 cycle revision window.';
    } else {
      dealKilled = true;
      nextStatus = 'DROPPED';
      reputationDelta = -5;
      clientSatisfactionDelta = -8;
      feedback = 'Proposed renegotiation failed to address the core friction finding. Counterparty walked away.';
    }
  } else if (chosenAction === 'DELAY') {
    const ext = extensionCyclesRequested ?? 1;
    const realistic = ext >= 1 && ext <= 3;
    if (realistic) score = Math.min(100, score + 10);
    else score = Math.max(0, score - 18);

    if (score >= 50) {
      deadlineExtendedByCycles = Math.max(1, Math.min(3, ext));
      nextDeadline += deadlineExtendedByCycles;
      nextDue += deadlineExtendedByCycles;
      reputationDelta = 0;
      clientSatisfactionDelta = -1;
      feedback = `Timeline extended by ${deadlineExtendedByCycles} cycle(s) with documented regulatory milestone tracking.`;
    } else {
      dealKilled = true;
      nextStatus = 'DROPPED';
      reputationDelta = -4;
      clientSatisfactionDelta = -7;
      feedback = 'Unrealistic or generic extension request rejected; deal timeline collapsed.';
    }
  } else {
    // KILL acknowledgment
    dealKilled = true;
    nextStatus = 'DROPPED';
    if (addressedWell || kwHits >= 1) {
      score = Math.max(score, 68);
      reputationDelta = 0; // Proper acknowledgment protects advisor reputation
      clientSatisfactionDelta = -2;
      feedback = 'Deal cleanly terminated with clear documentation of the fatal finding. Reputation protected.';
    } else {
      reputationDelta = -4;
      clientSatisfactionDelta = -6;
      feedback = 'Deal ended without clearly tying exit rationale to the specific finding.';
    }
  }

  // Critical approvals/financing/vote failure without adequate response kills deal
  if (
    !dealKilled &&
    (event.type === 'APPROVAL' || event.type === 'FINANCING' || event.type === 'VOTE') &&
    score < 50
  ) {
    dealKilled = true;
    nextStatus = 'DROPPED';
    reputationDelta = -5;
    clientSatisfactionDelta = -8;
    feedback = `${event.type} objection was not adequately mitigated. Deal failed to close.`;
  }

  const finalScore = Math.max(0, Math.min(100, Math.round(score)));
  const updatedEvent: DealFrictionEventWithWindow = {
    ...event,
    playerResponse: cleanText,
    resolutionScore: finalScore,
  };
  const updatedMandate: Mandate = {
    ...currentMandate,
    status: nextStatus,
    deadlineCycle: nextDeadline,
    dueInCycles: nextDue,
  };

  return {
    updatedEvent,
    updatedMandate,
    resolutionScore: finalScore,
    dealKilled,
    deadlineExtendedByCycles,
    reputationDelta,
    clientSatisfactionDelta,
    feedback,
  };
}

// ---------------------------------------------------------------------------
// 3. Post-Close Integration Failure Upgrade
// ---------------------------------------------------------------------------

export interface PostCloseIntegrationResult {
  finalOutcome: MandateOutcomeState;
  triggered: boolean;
  successFeePaid: boolean;
  reputationDelta: number;
  event: DealFrictionEventWithWindow | null;
}

export function evaluatePostCloseIntegrationFriction(
  mandate: Mandate,
  currentOutcome: MandateOutcomeState,
  seed: number | string,
  currentCycle: number,
  forceTrigger?: boolean
): PostCloseIntegrationResult {
  if (currentOutcome !== 'CLOSED_OPTIMAL' || !DEAL_FRICTION_MANDATE_TYPES.has(mandate.type)) {
    return {
      finalOutcome: currentOutcome,
      triggered: false,
      successFeePaid: currentOutcome === 'CLOSED_OPTIMAL' || currentOutcome === 'CLOSED_ACCEPTABLE',
      reputationDelta: 0,
      event: null,
    };
  }

  const rng = createMandateRng(seed, `${mandate.mandateId}:POSTCLOSE_INT`, currentCycle);
  const prob = normalizeRiskProb(mandate.dealFrictionProfile.integrationRisk);
  const triggered = forceTrigger ?? rng() < prob;

  if (!triggered) {
    return {
      finalOutcome: currentOutcome,
      triggered: false,
      successFeePaid: true,
      reputationDelta: 0,
      event: null,
    };
  }

  const tpl = buildNarrative(mandate, 'INTEGRATION', hashString(`${mandate.mandateId}:INT:${currentCycle}`));
  return {
    finalOutcome: 'FAILED_INTEGRATION',
    triggered: true,
    successFeePaid: true, // deal closed, fee earned
    reputationDelta: -6,  // advisor owns integration forecast
    event: {
      eventId: `DF-${mandate.mandateId}-INTEGRATION-C${currentCycle}`,
      cycle: currentCycle,
      mandateId: mandate.mandateId,
      type: 'INTEGRATION',
      found: tpl.found,
      impactOnDeal: 'RENEGOTIATE',
      responseDeadlineCycle: currentCycle + 2,
      findingKeywords: tpl.keywords,
    },
  };
}

// ---------------------------------------------------------------------------
// 4. Auto-Resolve Expired Friction Events
// ---------------------------------------------------------------------------

export interface AutoResolveResult {
  events: DealFrictionEventWithWindow[];
  updatedMandate: Mandate;
  expiredCount: number;
  clientSatisfactionDelta: number;
}

export function autoResolveExpiredFrictionEvents(
  events: DealFrictionEventWithWindow[],
  currentMandate: Mandate,
  currentCycle: number
): AutoResolveResult {
  let expiredCount = 0;
  let clientSatisfactionDelta = 0;
  let nextStatus = currentMandate.status;

  const updatedEvents = events.map((ev) => {
    const expired =
      !ev.playerResponse &&
      (currentCycle > ev.responseDeadlineCycle || currentCycle > currentMandate.deadlineCycle);
    if (!expired) return ev;

    expiredCount += 1;
    clientSatisfactionDelta -= 12;
    nextStatus = 'DROPPED';
    return {
      ...ev,
      impactOnDeal: 'KILL' as const,
      playerResponse: 'AUTO_EXPIRED_NO_RESPONSE',
      resolutionScore: 0,
    };
  });

  return {
    events: updatedEvents,
    updatedMandate: { ...currentMandate, status: nextStatus },
    expiredCount,
    clientSatisfactionDelta,
  };
}

// ---------------------------------------------------------------------------
// Built-in Self-Test (10 Deal Scenarios)
// ---------------------------------------------------------------------------

export interface DealFrictionSelfTestReport {
  passed: boolean;
  scenariosRun: number;
  failures: string[];
}

function makeDealMandate(idx: number, sector: string, type: MandateType): Mandate {
  return {
    mandateId: `MND-DEAL-${idx}`,
    type,
    chapterTag: type === 'STARTUP_FINANCE' ? 15 : type === 'INTERNATIONAL_PROJECT' ? 11 : 14,
    client: {
      clientId: `CLI-D-${idx}`,
      name: `DealCorp ${idx}`,
      clientType: type === 'STARTUP_FINANCE' ? 'STARTUP_FOUNDER' : 'LISTED_TREASURY',
      sector,
      size: idx % 2 === 0 ? 'MEGA_OVER_5000CR' : 'LARGE_1000_TO_5000CR',
      riskProfile: 'BALANCED',
      decisionCycleCycles: 2,
      relationshipAgeCycles: 3,
      previousMandatesCompleted: 1,
      loyaltyScore: 65,
      hedgingPolicy: null,
      isRelatedToFirm: false,
      isAuditClient: false,
    },
    engagementChannel: 'TIER1_RETAINER',
    brief: {
      briefId: `BR-D-${idx}`,
      mandateId: `MND-DEAL-${idx}`,
      narrativeText: 'Deal execution mandate.',
      statedFacts: [],
      hiddenFacts: [],
      availableFollowUpQuestions: [],
    },
    dataRoom: { financials: { evCr: 1500 } },
    deadlineCycle: 6,
    dueInCycles: 4,
    availableInstruments: ['EQUITY_ISSUE', 'TERM_DEBT'],
    requiredDeliverable: 'MA_STRUCTURE_DECK',
    processQualityScore: 72,
    recommendationQualityScore: 74,
    hiddenCorrectMethod: 'APV + Swap Ratio',
    hiddenCorrectRecommendation: 'Structured stock + escrow deal',
    hiddenMethodRationale: 'Protects against execution contingencies.',
    outcomeDistribution: {
      CLOSED_OPTIMAL: 0.25,
      CLOSED_ACCEPTABLE: 0.25,
      CLOSED_SUBOPTIMAL: 0.15,
      CLOSED_LOSS: 0.05,
      FAILED_DD: 0.08,
      FAILED_APPROVAL: 0.07,
      FAILED_FINANCING: 0.05,
      FAILED_VOTE: 0.05,
      FAILED_INTEGRATION: 0.03,
      FAILED_CLIENT_WALKAWAY: 0.02,
    },
    clientSatisfactionModel: { baselineSatisfaction: 65, factors: [] },
    regulatoryConstraints: {
      chineseWall: false,
      insiderTradingWindow: false,
      conflictOfInterest: false,
      independenceIssue: false,
    },
    dealFrictionProfile: {
      ddRisk: 60,
      approvalRisk: 60,
      financingRisk: 60,
      voteRisk: 60,
      integrationRisk: 60,
    },
    status: 'EXECUTING',
  };
}

export function selfTestDealFriction(): DealFrictionSelfTestReport {
  const failures: string[] = [];
  const check = (cond: boolean, label: string) => {
    if (!cond) failures.push(label);
  };

  // Scenario 1: Non-execution mandate produces no deal friction
  const fxMandate = makeDealMandate(1, 'Auto', 'HEDGE_FOREX');
  check(rollDealFrictionEvents(fxMandate, 's1', 4, { forceRollChance: 1 }).length === 0, 'Scenario 1: FX mandate skipped');

  // Scenario 2: DD event fires at intake + 2
  const m2 = makeDealMandate(2, 'Pharma', 'M_A_STRUCTURE');
  const s2Events = rollDealFrictionEvents(m2, 's2', 4, { intakeCycle: 2, closingCycle: 8, forceRollChance: 1 });
  check(s2Events.some((e) => e.type === 'DD'), 'Scenario 2: DD fires at intake + 2');

  // Scenario 3: Cement consolidation triggers CCI Phase II approval narrative
  const m3 = makeDealMandate(3, 'Cement', 'M_A_STRUCTURE');
  const s3Events = rollDealFrictionEvents(m3, 's3', 6, { intakeCycle: 2, closingCycle: 8, forceRollChance: 1 });
  const appEv = s3Events.find((e) => e.type === 'APPROVAL');
  check(Boolean(appEv && appEv.found.includes('CCI Phase II')), 'Scenario 3: Cement triggers CCI narrative');

  // Scenario 4: Cross-border triggers RBI beneficial ownership narrative
  const m4 = makeDealMandate(4, 'Global Manufacturing', 'INTERNATIONAL_PROJECT');
  const s4Events = rollDealFrictionEvents(m4, 's4', 6, { intakeCycle: 2, closingCycle: 9, forceRollChance: 1 });
  const rbiEv = s4Events.find((e) => e.type === 'APPROVAL');
  check(Boolean(rbiEv && rbiEv.found.includes('RBI')), 'Scenario 4: Cross-border triggers RBI narrative');

  // Scenario 5: Generic response scores badly and kills deal
  const ddEv = s2Events.find((e) => e.type === 'DD')!;
  const badResp = respondToFriction(ddEv, "let's move on", m2, 'RENEGOTIATE');
  check(badResp.dealKilled && badResp.resolutionScore < 30, 'Scenario 5: Generic response rejected & killed');

  // Scenario 6: Data-backed RENEGOTIATE extends deadline by 1 cycle
  const goodResp = respondToFriction(
    ddEv,
    'Place ₹120 Cr in escrow pending FDA litigation indemnity and adjust valuation price by 8%.',
    m2,
    'RENEGOTIATE'
  );
  check(!goodResp.dealKilled && goodResp.deadlineExtendedByCycles === 1, 'Scenario 6: Thoughtful renegotiate extends deadline');

  // Scenario 7: Proper KILL acknowledgment protects reputation (delta >= 0)
  const killResp = respondToFriction(
    ddEv,
    'Acknowledge unresolved FDA litigation exposure exceeds indemnity cap; formally exit deal.',
    m2,
    'KILL'
  );
  check(killResp.dealKilled && killResp.reputationDelta === 0, 'Scenario 7: Proper KILL protects reputation');

  // Scenario 8: Realistic DELAY extends mandate deadline
  const delayResp = appEv
    ? respondToFriction(appEv, 'File CCI market-share remedy proposal and request 2 cycle extension.', m3, 'DELAY', 2)
    : null;
  check(Boolean(delayResp && delayResp.updatedMandate.deadlineCycle === m3.deadlineCycle + 2), 'Scenario 8: Delay extends timeline');

  // Scenario 9: Post-close integration upgrade from CLOSED_OPTIMAL -> FAILED_INTEGRATION
  const m9 = makeDealMandate(9, 'SaaS Tech', 'STARTUP_FINANCE');
  const postClose = evaluatePostCloseIntegrationFriction(m9, 'CLOSED_OPTIMAL', 's9', 8, true);
  check(
    postClose.triggered && postClose.finalOutcome === 'FAILED_INTEGRATION' && postClose.successFeePaid && postClose.reputationDelta < 0,
    'Scenario 9: Integration upgrade sets FAILED_INTEGRATION, pays fee, penalizes reputation'
  );

  // Scenario 10: Expired unanswered friction event auto-resolves as KILL
  const expiredRes = autoResolveExpiredFrictionEvents([ddEv], m2, ddEv.responseDeadlineCycle + 1);
  check(
    expiredRes.expiredCount === 1 && expiredRes.updatedMandate.status === 'DROPPED' && expiredRes.clientSatisfactionDelta < 0,
    'Scenario 10: Expired event auto-kills mandate'
  );

  return { passed: failures.length === 0, scenariosRun: 10, failures };
}
