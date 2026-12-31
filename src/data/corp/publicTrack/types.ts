import type { VerificationStatus } from '../../../types/corp/companyLedger';

export type PublicTrackRole = 'CM' | 'BM';

export type PublicChapterGroupId =
  | 'ch1-2'
  | 'ch3-pub'
  | 'ch4'
  | 'ch5-8'
  | 'ch7'
  | 'ch9-10'
  | 'ch11-12';

export interface PublicTrackCatalogueEntry {
  id: string;
  chapterGroupId: PublicChapterGroupId;
  chapter: string;
  section: string;
  title: string;
  status: 'playable' | 'planned';
  plannedBatch?: string;
  effectiveFrom: string;
}

export interface PublicDecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface PublicDecision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  isHandoffCheck?: boolean;
  options: PublicDecisionOption[];
}

export interface HandoffArtifact {
  type: 'checklist' | 'draftResolution' | 'filing' | 'note';
  title: string;
  content: string;
}

export interface PublicSectionModule {
  id: string;
  chapter: string;
  section: string;
  title: string;
  effectiveFrom: string;
  lawRefIds: string[];
  scenario: {
    briefing: string;
    vindhyaFacts: string[];
  };
  cmPath: {
    decisions: PublicDecision[];
    handoffArtifact: HandoffArtifact;
  };
  bmPath: {
    decisions: PublicDecision[];
    standaloneDecision: PublicDecision;
  };
  verifyFlags: string[];
  ledgerMutations: 'none';
}

export interface PublicLawReference {
  id: string;
  moduleId: string;
  citation: string;
  actOrRules: string;
  title: string;
  summary: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
}

export interface PublicRoleAttempt {
  score: number;
  rubrics: number[];
  decisions: string[];
  completedAt: string;
}

export interface PublicModuleState {
  cm?: PublicRoleAttempt;
  bm?: PublicRoleAttempt;
  handoff?: {
    cmCompleted: boolean;
    cmDecisions: string[];
    artifact: HandoffArtifact;
    createdAt: string;
  };
}

export interface PublicTrackStorageState {
  currentRole: PublicTrackRole;
  modules: Record<string, PublicModuleState>;
}

export const PUBLIC_TRACK_STORAGE_KEY = 'publicTrack:v1';

export const PUBLIC_TRACK_TEACHING_BANNER =
  "Public Company Track — Vindhya Tech Limited is a listed public company used to teach what public companies must do. This is a teaching scenario. Aarav's ledger is not modified.";

export const PUBLIC_TRACK_NO_CM_BANNER =
  'This module has not been completed in the CM role yet. Playing as BM will skip the handoff check. Continue for exam prep only.';

export const VINDHYA_ANCHOR_FACTS: string[] = [
  'Listed public company (Vindhya Tech Limited)',
  'Paid-up capital: ₹8 Cr · Authorised capital: ₹12 Cr',
  'Members: 1,450 (exceeds Sec. 3(1)(a) min 7; triggers Sec. 108 e-voting & 15-member AGM quorum u/s 103)',
  'Directors: 3 (meets Sec. 149(1)(a) minimum of 3)',
  '1 wholly-owned private subsidiary: Alpha Tech Pvt Ltd (100% held, 3 directors, 2 members — deemed public)',
  'Resident director: None appointed (Sec. 149(3) non-compliance)',
  'Incorporated: 01-04-2027 · First FY ends: 31-03-2028',
  'First Board Meeting scheduled: 20-04-2027 · First AGM scheduled: 15-12-2028',
];

export const CM_RUBRIC_LABELS = [
  'Legal accuracy',
  'Compliance preparation',
  'Document quality',
  'Deadline awareness',
  'Handoff readiness',
] as const;

export const BM_RUBRIC_LABELS = [
  'Review thoroughness',
  'Legal accuracy',
  'Governance judgment',
  'Board resolution quality',
  'Escalation/dissent',
] as const;
