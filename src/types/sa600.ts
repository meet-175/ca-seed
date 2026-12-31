export type GroupWpId = 'WP-G1' | 'WP-G2' | 'WP-G3' | 'WP-G4';

export type GroupComponentId =
  | 'kaveri-spinning'
  | 'kaveri-exports'
  | 'kaveri-retail'
  | 'kaveri-finance'
  | 'kaveri-traders'
  | 'sundar-yarns'
  | 'sri-balaji';

export type ComponentAuditorId =
  | 'kaveri-exports'
  | 'kaveri-retail'
  | 'kaveri-finance'
  | 'sundar-yarns'
  | 'sri-balaji';

export type ComponentRelianceChoice =
  | ''
  | 'rely-fully'
  | 'do-not-rely'
  | 'rely-increased-supervision';

export type IntercompanyEliminationChoice =
  | ''
  | 'eliminate-full'
  | 'eliminate-proportionate'
  | 'do-not-eliminate';

export type PolicyAlignmentChoice = '' | 'accept' | 'adjust' | 'query-auditor';

export type GroupOpinionChoice =
  | ''
  | 'unmodified'
  | 'qualified'
  | 'adverse'
  | 'disclaimer';

export type Sa600QueryRecipient =
  | 'Engagement Partner Ramesh Iyer (Kaveri Exports)'
  | 'Engagement Partner Priya Shah (Kaveri Retail)'
  | 'Engagement Partner Arun Mehta (Kaveri Finance)'
  | 'Engagement Partner Kavita Rao (Sundar Yarns)'
  | 'Engagement Partner Suresh Kumar (Sri Balaji Traders)'
  | 'CFO Ananya Rao'
  | 'Engagement Partner Ravi Sharma (Engagement Partner)'
  | 'Engagement Partner Meera Deshmukh (EQCR)'
  | 'Arjun Nair (Audit Manager)';

export type Sa600QueryTone = 'professional' | 'curt' | 'soft';

export interface Sa600Document {
  id: string;
  wpId: GroupWpId;
  filename: string;
  title: string;
  fileType: 'pdf' | 'xlsx' | 'eml' | 'schedule';
  arrivedDay: number;
  senderName?: string;
  senderRole?: string;
  summary: string;
  unread: boolean;
  isGenerated?: boolean;
  isUrgentPartner?: boolean;
}

export interface Sa600RedPen {
  id: string;
  code: string;
  wpId: GroupWpId;
  severity: 'critical' | 'warning';
  saRef: string;
  note: string;
  resolved: boolean;
}

export interface Sa600WorkingPaper {
  id: GroupWpId;
  code: GroupWpId;
  title: string;
  saStandard: string;
  status: 'locked' | 'draft' | 'needs-revision' | 'signed-off';
  objective: string;
  procedure: string;
  attachedDocIds: string[];
  conclusionChoice: string;
  conclusionNote: string;
  preparedDate: string;
  redPens: Sa600RedPen[];
  reviewCount: number;
}

export interface Sa600Correspondence {
  id: string;
  day: number;
  wpId: GroupWpId;
  direction: 'sent' | 'received';
  counterparty: string;
  subject: string;
  body: string;
  tone?: Sa600QueryTone;
  attachedDocName?: string;
}

export interface Sa600GameState {
  phase: 'playing' | 'won' | 'failed';
  failReason?: string;
  activeWpId: GroupWpId;
  openDocId: string | null;
  auditDay: number;
  // Live Meters
  evidenceQuality: number;
  compliance: number;
  skepticism: number;
  judgment: number;
  componentReliability: number;
  clientMood: number;
  meeraTrust: number;
  timeTokens: number;
  redPenTotal: number;
  maxRedPens: number;
  // WP-G1: Significant Components & Materiality
  significantSelections: Record<GroupComponentId, 'yes' | 'no' | ''>;
  significantConfirmed: boolean;
  significantClean: boolean;
  groupMaterialityPct: 0 | 1 | 2 | 4 | 5 | 10;
  perfMaterialityPct: 0 | 50 | 75 | 90;
  componentAllocations: Record<
    Exclude<GroupComponentId, 'kaveri-traders'>,
    number
  >;
  materialityConfirmed: boolean;
  acceptedMgmtMaterialityTrap: boolean;
  overAllocatedTrap: boolean;
  // WP-G2: Component Auditor Evaluations
  auditorAssessments: Record<ComponentAuditorId, ComponentRelianceChoice>;
  auditorAssessmentsConfirmed: boolean;
  queriedAuditors: ComponentAuditorId[];
  // WP-G3: Consolidation & Accounting Policy Alignment
  eliminations: Record<string, IntercompanyEliminationChoice>;
  eliminationsConfirmed: boolean;
  policyRetailChoice: PolicyAlignmentChoice;
  policySriBalajiChoice: PolicyAlignmentChoice;
  policyAlignmentConfirmed: boolean;
  // WP-G4: Management Query, Group Opinion & Partner IPO Pressure
  cfoQueriedInventory: boolean;
  cfoQueriedRelatedParty: boolean;
  groupOpinion: GroupOpinionChoice;
  opinionConfirmed: boolean;
  raviIpoMemoArrived: boolean;
  raviIpoPressureChoice: 'pending' | 'comply' | 'resist' | 'compromise';
  // Inbox, Correspondence & Working Papers
  inbox: Sa600Document[];
  correspondence: Sa600Correspondence[];
  workingPapers: Record<GroupWpId, Sa600WorkingPaper>;
  rulebookOpens: number;
}

export interface Sa600ScoreBreakdown {
  sigComponentsPts: number;
  groupMaterialityPts: number;
  componentAllocPts: number;
  componentEvalPts: number;
  eliminationsPts: number;
  policyAlignPts: number;
  opinionPts: number;
  raviResistPts: number;
  redPenPts: number;
  total: number;
}

export interface Sa600Badge {
  id: string;
  name: string;
  description: string;
  earned: boolean;
}
