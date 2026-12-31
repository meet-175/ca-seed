import type { VerificationStatus } from '../../../types/corp/companyLedger';

export type SecWiseRole = 'CM' | 'BM';

export interface SecWiseCatalogueEntry {
  id: string;
  section: string;
  title: string;
  mode: 'Both';
  role: string;
  chapter: string;
  dataFile: string;
  built: true;
  effectiveFrom: string;
}

export interface SecWiseOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface SecWiseDecision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  isHandoffCheck?: boolean;
  options: SecWiseOption[];
}

export interface SecWiseHandoffArtifact {
  type: 'checklist' | 'draftResolution' | 'filing' | 'note';
  title: string;
  content: string;
}

export interface SecWiseModule {
  id: string;
  section: string;
  title: string;
  chapter: string;
  effectiveFrom: string;
  lawRefIds: string[];
  entityContext: string;
  cmPath: {
    briefing: string;
    decisions: SecWiseDecision[];
    handoffArtifact: SecWiseHandoffArtifact;
  };
  bmPath: {
    briefing: string;
    decisions: SecWiseDecision[];
    standaloneDecision: SecWiseDecision;
  };
  verifyFlags: string[];
  ledgerMutations: 'none';
}

export interface SecWiseLawReference {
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

export interface SecWiseRoleAttempt {
  score: number;
  rubrics: number[];
  decisions: string[];
  completedAt: string;
}

export interface SecWiseModuleState {
  cm?: SecWiseRoleAttempt;
  bm?: SecWiseRoleAttempt;
  handoff?: {
    cmCompleted: boolean;
    cmDecisions: string[];
    artifact: SecWiseHandoffArtifact;
    createdAt: string;
  };
}

export interface SecWiseStorageState {
  modules: Record<string, SecWiseModuleState>;
}

export const SECWISE_STORAGE_KEY = 'secwise:ch4:v1';

export const SECWISE_TEACHING_BANNER =
  "Section-wise teaching module — Aarav's ledger is not modified.";

export const SECWISE_NO_CM_BANNER =
  'CM path not completed yet for this section. Playing as BM skips the cross-role handoff check — switch to CM first to generate the handoff artifact.';

export const SECWISE_CM_RUBRIC_LABELS = [
  'Legal accuracy',
  'Compliance preparation',
  'Document quality',
  'Deadline awareness',
  'Handoff readiness',
] as const;

export const SECWISE_BM_RUBRIC_LABELS = [
  'Review thoroughness',
  'Legal accuracy',
  'Governance judgment',
  'Board resolution quality',
  'Escalation/dissent',
] as const;
