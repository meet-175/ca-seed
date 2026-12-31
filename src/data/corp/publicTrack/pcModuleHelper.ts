import {
  VINDHYA_ANCHOR_FACTS,
  type HandoffArtifact,
  type PublicDecision,
  type PublicSectionModule,
} from './types';

type OptTuple = [label: string, citation: string, feedback: string];

export function makePublicDecision(params: {
  id: string;
  prompt: string;
  caseContext: string;
  requiredCitations: string[];
  correct: OptTuple;
  distractors: [OptTuple, OptTuple, OptTuple];
  isHandoffCheck?: boolean;
  verifyNote?: string;
}): PublicDecision {
  const options = [
    { id: 'a', label: params.distractors[0][0], isCorrect: false, citation: params.distractors[0][1], feedback: params.distractors[0][2] },
    { id: 'b', label: params.correct[0], isCorrect: true, citation: params.correct[1], feedback: params.correct[2] },
    { id: 'c', label: params.distractors[1][0], isCorrect: false, citation: params.distractors[1][1], feedback: params.distractors[1][2] },
    { id: 'd', label: params.distractors[2][0], isCorrect: false, citation: params.distractors[2][1], feedback: params.distractors[2][2] },
  ];

  return {
    id: params.id,
    prompt: params.prompt,
    caseContext: params.caseContext,
    requiredCitations: params.requiredCitations,
    isHandoffCheck: params.isHandoffCheck,
    hasVerify: Boolean(params.verifyNote),
    verifyNote: params.verifyNote,
    options,
  };
}

export function makePublicModule(params: {
  id: string;
  chapter: string;
  section: string;
  title: string;
  effectiveFrom: string;
  lawRefIds: string[];
  briefing: string;
  cmDecisions: PublicDecision[];
  handoffArtifact: HandoffArtifact;
  bmDecisions: PublicDecision[];
  standaloneDecision: PublicDecision;
  verifyFlags: string[];
}): PublicSectionModule {
  return {
    id: params.id,
    chapter: params.chapter,
    section: params.section,
    title: params.title,
    effectiveFrom: params.effectiveFrom,
    lawRefIds: params.lawRefIds,
    scenario: {
      briefing: params.briefing,
      vindhyaFacts: VINDHYA_ANCHOR_FACTS,
    },
    cmPath: {
      decisions: params.cmDecisions,
      handoffArtifact: params.handoffArtifact,
    },
    bmPath: {
      decisions: params.bmDecisions,
      standaloneDecision: params.standaloneDecision,
    },
    verifyFlags: params.verifyFlags,
    ledgerMutations: 'none',
  };
}
