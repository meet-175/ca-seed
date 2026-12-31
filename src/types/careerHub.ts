export type SpecializedClientId =
  | 'ngo'
  | 'hospital'
  | 'hotel'
  | 'joint'
  | 'forensic'
  | 'lead'
  | 'sa510'
  | 'sa610'
  | 'sa265'
  | 'sa200'
  | 'sa220'
  | 'sa300'
  | 'sa500'
  | 'sa520'
  | 'sa530'
  | 'sa701'
  | 'busy-season'
  | 'bank-npa'
  | 'ethics-tribunal'
  | 'schedule-iii'
  | 'schedule-iii-part2'
  | 'modified-reporting'
  | 'ca-final-sa600'
  | 'ca-final-digital-audit'
  | 'ca-final-sqc1'
  | 'ca-final-sqc1-crisis'
  | 'ca-final-sre-review'
  | 'ca-final-sae-assurance'
  | 'ca-final-srs-no-assurance'
  | 'ca-final-sa200'
  | 'ca-final-sa210'
  | 'ca-final-sa220-eqcr'
  | 'ca-final-sa230'
  | 'ca-final-sa240'
  | 'ca-final-sa250'
  | 'ca-final-sa402'
  | 'ca-final-sa402-advanced'
  | 'ca-final-sa450'
  | 'ca-final-sa500'
  | 'ca-final-sa501'
  | 'ca-final-sa505'
  | 'ca-final-sa510'
  | 'ca-final-sa520'
  | 'ca-final-sa530'
  | 'ca-final-sa540'
  | 'ca-final-sa550'
  | 'ca-final-sa560'
  | 'ca-final-sa570'
  | 'ca-final-sa580'
  | 'ca-final-sa600-puppet-master'
  | 'ca-final-sa610'
  | 'ca-final-sa620'
  | 'ca-final-sa700'
  | 'ca-final-sa701'
  | 'ca-final-sa705'
  | 'ca-final-sa706'
  | 'ca-final-sa710'
  | 'ca-final-sa720'
  | 'ca-final-sa800'
  | 'ca-final-sa805'
  | 'ca-final-sa810'
  | 'ca-final-risk-command'
  | 'ca-final-bank-gauntlet'
  | 'ca-final-group-consolidation'
  | 'ca-final-psu-audit'
  | 'ca-final-ministry-infrastructure'
  | 'ca-final-internal-audit'
  | 'ca-final-forensic-dd'
  | 'ca-final-pfi-startup'
  | 'ca-final-sa265'
  | 'ca-final-sa299'
  | 'ca-final-sa300'
  | 'ca-final-sa315'
  | 'ca-final-sa320'
  | 'ca-final-sa330'
  | 'ca-final-classifier'
  | 'ca-final-esg'
  | 'fw-vouching'
  | 'fw-stock'
  | 'fw-bank'
  | 'fw-payroll'
  | 'case-phantom-balance'
  | 'case-escrow'
  | 'audit-desk'
  | 'sa210-gate'
  | 'sa230-paper-trail'
  | 'planning-desk'
  | 'sa505-mailroom'
  | 'sa501-warehouse'
  | 'sa550-hidden-web'
  | 'sa570-distress'
  | 'sa450-ledger'
  | 'sa560-calendar'
  | 'sa580-signature'
  | 'sa700-report'
  | 'warroom-multitask'
  | 'caro-clause-pack'
  | 'company-audit-pack'
  | 'ethics-misconduct-pack'
  | 'gap-sa240'
  | 'gap-sa250'
  | 'gap-sa260'
  | 'gap-sa315'
  | 'gap-ifc'
  | 'gap-sa540'
  | 'gap-sa620'
  | 'gap-sa705'
  | 'gap-sa706'
  | 'gap-sa710'
  | 'gap-sa720'
  | 'gap-ethics'
  | 'gap-companies-act'
  | 'gap-bank-branch'
  | 'gap-verification'
  | 'ent-firm'
  | 'ent-llp'
  | 'ent-sole'
  | 'ent-school'
  | 'ent-club'
  | 'ent-cinema'
  | 'ent-trust'
  | 'ent-society'
  | 'ent-ngo'
  | 'ent-coop'
  | 'ent-mscs'
  | 'ent-local'
  | 'ent-govt'
  | 'ent-hp'
  | 'ent-hospital'
  | 'ent-hotel'
  | 'ent-bank'
  | 'corp-affairs'
  | 'audit-evidence-lab'
  | 'ca-final-audit-evidence-lab';

export type FirmStanding =
  | 'Clear Standing'
  | 'Partner Watch'
  | 'Peer Review Alert'
  | 'Final Warning';

export interface SpecializedAuditResult {
  clientId: SpecializedClientId;
  clientName: string;
  auditType: string;
  score: number;
  maxScore: number;
  passed: boolean;
  riskDelta: number;
  localAuditRisk: number;
  redPenTriggered: boolean;
  rippleHeadline: string;
  rippleDetail: string;
  completedAt: string;
}

export interface ClientAttemptStats {
  attempts: number;
  passes: number;
  bestScore: number;
  maxScore: number;
  bestPassed: boolean;
  lastPlayedAt: string;
}

export interface CareerRippleEvent {
  id: string;
  clientId: SpecializedClientId;
  clientName: string;
  riskDelta: number;
  summary: string;
  timestamp: string;
}

export interface FirmCareerState {
  schemaVersion: number;
  globalAuditRisk: number; // 0 - 100
  standing: FirmStanding;
  completedClients: Partial<Record<SpecializedClientId, SpecializedAuditResult>>;
  stats?: Partial<Record<SpecializedClientId, ClientAttemptStats>>;
  rippleHistory: CareerRippleEvent[];
}

export function getClientBest(
  career: FirmCareerState,
  clientId: SpecializedClientId
): ClientAttemptStats | null {
  const s = career.stats?.[clientId];
  if (s) return s;
  const r = career.completedClients[clientId];
  if (!r) return null;
  return {
    attempts: 1,
    passes: r.passed ? 1 : 0,
    bestScore: r.score,
    maxScore: r.maxScore,
    bestPassed: r.passed,
    lastPlayedAt: r.completedAt,
  };
}

export function deriveFirmStanding(risk: number): FirmStanding {
  if (risk >= 75) return 'Final Warning';
  if (risk >= 50) return 'Peer Review Alert';
  if (risk >= 25) return 'Partner Watch';
  return 'Clear Standing';
}

export function getPartnerScrutinyBanner(
  career: FirmCareerState,
  currentClientId: SpecializedClientId
): { level: 'clear' | 'watch' | 'critical'; headline: string; body: string } | null {
  const priorRipples = career.rippleHistory.filter(
    (r) => r.clientId !== currentClientId && r.riskDelta > 0
  );
  if (career.globalAuditRisk >= 50) {
    const latestBad = priorRipples[0];
    return {
      level: 'critical',
      headline: `EQCR Peer Review Alert · Global Firm Risk ${career.globalAuditRisk}/100`,
      body: latestBad
        ? `Because of your shortcut at ${latestBad.clientName} (${latestBad.summary}), Engagement Partner Meera and Partner Ravi are scrutinizing every working paper on this assignment. Another lapse will trigger a firm disciplinary review.`
        : 'Your accumulated audit risk across Deshmukh & Associates engagements has crossed 50. Engagement Partner Meera has placed this file under mandatory EQCR oversight.',
    };
  }
  if (career.globalAuditRisk >= 25) {
    const latestBad = priorRipples[0];
    return {
      level: 'watch',
      headline: `Partner Watch Active · Global Firm Risk ${career.globalAuditRisk}/100`,
      body: latestBad
        ? `Partner Ravi flagged your earlier file at ${latestBad.clientName} (${latestBad.summary}). Document your skepticism carefully here to restore clear standing.`
        : 'Partner Ravi is monitoring your documentation quality closely on this engagement. Clean execution will bring your firm risk down.',
    };
  }
  return null;
}
