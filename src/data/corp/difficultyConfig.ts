export interface CorpDifficultyProfile {
  /** Global difficulty rating on a 1–10 scale for current and all future departments */
  rating: number;
  outOf: 10;
  label: string;
  /** Minimum combined score out of 100 required to pass an assignment */
  passTotalThreshold: number;
  /** Minimum score out of 20 required in EACH of the 5 independent rubrics */
  passRubricMin: number;
  /** Penalty per wrong or decoy legal section selected */
  wrongLawPenalty: number;
  /** Cap on Final Compliance when any required section is missed */
  missingLawComplianceCap: number;
  /** Cap on Final Compliance when a statutory deadline is missed */
  missedDeadlineComplianceCap: number;
  /** Minimum fraction of suggested drafting word count before penalty applies */
  minDraftWordRatio: number;
  /** Multiplier applied when draft is shorter than minDraftWordRatio */
  shortDraftMultiplier: number;
  /** Whether live keyword hit checkmarks appear while editing (false at 7/10) */
  showLiveKeywordHints: boolean;
  /** Whether critical Q&A feedback reveals correctness immediately (false at 7/10) */
  revealCriticalQaImmediately: boolean;
  /** Minimum plausible decoy sections expected in future department law pools */
  minDecoysPerAssignment: number;
  /** Enforces exact calendar due date without ±1 day partial grace */
  strictExactDeadline: boolean;
}

/**
 * Shared 7/10 difficulty profile enforced across Department 1 (Incorporation)
 * and automatically inherited by all future departments (Share Capital,
 * Management, Charges, Meetings, Accounts & Audit Crossover).
 */
export const CORP_DIFFICULTY_PROFILE: CorpDifficultyProfile = {
  rating: 7,
  outOf: 10,
  label: 'CA Inter Honours · 7/10',
  passTotalThreshold: 65,
  passRubricMin: 11,
  wrongLawPenalty: 4,
  missingLawComplianceCap: 13,
  missedDeadlineComplianceCap: 10,
  minDraftWordRatio: 0.7,
  shortDraftMultiplier: 0.6,
  showLiveKeywordHints: false,
  revealCriticalQaImmediately: false,
  minDecoysPerAssignment: 3,
  strictExactDeadline: true,
};
