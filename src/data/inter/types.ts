export * from '../final/types';

import type {
  CaseEngineMode,
  ConceptRefresherConfig,
  FinalCaseDefinition,
  InterSupportConfig,
  ThreeLevelHints,
} from '../final/types';

export type {
  CaseEngineMode,
  ConceptRefresherConfig,
  InterSupportConfig,
  ThreeLevelHints,
};

/**
 * Plain data definition for CA Intermediate case studies rendered by the shared
 * FinalCaseEngine in `mode: 'inter'`.
 *
 * Scoring breakdown (100 marks, zero score floor, pass >= 50):
 *   Evidence 30 · Calculations 20 · Judgement 25 · Written 25
 * Minus recorded deductions if Concept Refresher or 3-level Hints are opened.
 */
export interface InterCaseDefinition extends FinalCaseDefinition {
  mode: 'inter';
  interSupport?: InterSupportConfig;
}
