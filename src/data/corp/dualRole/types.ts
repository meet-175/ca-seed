import type {
  SecWiseDecision,
  SecWiseHandoffArtifact,
  SecWiseModuleState,
  SecWiseRole,
  SecWiseRoleAttempt,
} from '../secwise/types';

export interface LabDualRoleSpec {
  scenarioId: string;
  code: string;
  title: string;
  handoffArtifact: SecWiseHandoffArtifact;
  bmBriefing: string;
  bmDecisions: SecWiseDecision[];
  standaloneDecision: SecWiseDecision;
}

export interface LabDualRoleStorageState {
  currentRole?: SecWiseRole;
  scenarios: Record<string, SecWiseModuleState>;
}

type OptTuple = [label: string, citation: string, feedback: string];

export function makeDualRoleDecision(params: {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  correct: OptTuple;
  distractors: [OptTuple, OptTuple, OptTuple];
  isHandoffCheck?: boolean;
  verifyNote?: string;
}): SecWiseDecision {
  return {
    id: params.id,
    prompt: params.prompt,
    caseContext: params.caseContext,
    requiredCitations: params.requiredCitations,
    isHandoffCheck: params.isHandoffCheck,
    hasVerify: Boolean(params.verifyNote),
    verifyNote: params.verifyNote,
    options: [
      { id: 'a', label: params.correct[0], isCorrect: true, citation: params.correct[1], feedback: params.correct[2] },
      { id: 'b', label: params.distractors[0][0], isCorrect: false, citation: params.distractors[0][1], feedback: params.distractors[0][2] },
      { id: 'c', label: params.distractors[1][0], isCorrect: false, citation: params.distractors[1][1], feedback: params.distractors[1][2] },
      { id: 'd', label: params.distractors[2][0], isCorrect: false, citation: params.distractors[2][1], feedback: params.distractors[2][2] },
    ],
  };
}

export function loadLabDualRoleState(storageKey: string): LabDualRoleStorageState {
  if (typeof window === 'undefined') return { scenarios: {} };
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return { scenarios: {} };
    const parsed = JSON.parse(raw) as Partial<LabDualRoleStorageState>;
    return {
      currentRole: parsed.currentRole === 'BM' ? 'BM' : parsed.currentRole === 'CM' ? 'CM' : undefined,
      scenarios: parsed.scenarios && typeof parsed.scenarios === 'object' ? parsed.scenarios : {},
    };
  } catch {
    return { scenarios: {} };
  }
}

export function persistLabDualRoleState(storageKey: string, state: LabDualRoleStorageState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted iframe sandboxes
  }
}

export function recordLabCmCompletion(
  prev: LabDualRoleStorageState,
  scenarioId: string,
  attempt: SecWiseRoleAttempt,
  artifact: SecWiseHandoffArtifact
): LabDualRoleStorageState {
  const existing = prev.scenarios[scenarioId] ?? {};
  return {
    ...prev,
    scenarios: {
      ...prev.scenarios,
      [scenarioId]: {
        ...existing,
        cm: attempt,
        handoff: {
          cmCompleted: true,
          cmDecisions: attempt.decisions,
          artifact,
          createdAt: attempt.completedAt,
        },
      },
    },
  };
}

export function recordLabBmCompletion(
  prev: LabDualRoleStorageState,
  scenarioId: string,
  attempt: SecWiseRoleAttempt
): LabDualRoleStorageState {
  const existing = prev.scenarios[scenarioId] ?? {};
  return {
    ...prev,
    scenarios: {
      ...prev.scenarios,
      [scenarioId]: {
        ...existing,
        bm: attempt,
      },
    },
  };
}

export function countDualRoleProgress(
  state: LabDualRoleStorageState,
  scenarioIds: string[]
): { cmDone: number; bmDone: number; total: number } {
  let cmDone = 0;
  let bmDone = 0;
  for (const id of scenarioIds) {
    if (state.scenarios[id]?.cm) cmDone += 1;
    if (state.scenarios[id]?.bm) bmDone += 1;
  }
  return { cmDone, bmDone, total: scenarioIds.length };
}
