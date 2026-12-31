export * from '../../data/final/types';

import type {
  DecisionQuestion,
  ConfrontationDialogue,
  DebriefIssueRecord,
  DebriefFollowUpQuestion,
  WrittenRubricPoint,
  WrittenQuestion,
} from '../../data/final/types';

export interface ConfrontationQuestion extends DecisionQuestion {
  stage: 'confrontation';
  dialogue: ConfrontationDialogue[];
}

export type WrittenRubric = WrittenRubricPoint[];
export type WrittenTask = WrittenQuestion;

export interface CaseDebriefConfig {
  issues: DebriefIssueRecord[];
  followUpQuestions?: DebriefFollowUpQuestion[];
}

export type ScoreCategoryKey = 'evidence' | 'calculations' | 'judgement' | 'written';
