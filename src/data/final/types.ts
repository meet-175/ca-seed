import type { SpecializedClientId } from '../../types/careerHub';

export type FinalStageId =
  | 'briefing'
  | 'exhibit-room'
  | 'risk-materiality'
  | 'testing'
  | 'confrontation'
  | 'written-report'
  | 'debrief';

export const FINAL_STAGES: readonly {
  id: FinalStageId;
  label: string;
  shortLabel: string;
  order: number;
}[] = [
  { id: 'briefing', label: 'Briefing', shortLabel: 'Briefing', order: 1 },
  { id: 'exhibit-room', label: 'Exhibit Room', shortLabel: 'Exhibits', order: 2 },
  { id: 'risk-materiality', label: 'Risk & Materiality', shortLabel: 'Risk & Mat.', order: 3 },
  { id: 'testing', label: 'Testing', shortLabel: 'Testing', order: 4 },
  { id: 'confrontation', label: 'Confrontation', shortLabel: 'Confrontation', order: 5 },
  { id: 'written-report', label: 'Written Report', shortLabel: 'Written', order: 6 },
  { id: 'debrief', label: 'Debrief', shortLabel: 'Debrief', order: 7 },
];

export type CaseEngineMode = 'final' | 'inter';

export type DecisionStageId = 'risk-materiality' | 'testing' | 'confrontation';
export type CalculationStageId = 'risk-materiality' | 'testing' | 'confrontation';

export type HintLevel = 1 | 2 | 3;

export interface ThreeLevelHints {
  /** Level 1: Gentle directional nudge. */
  level1: string;
  /** Level 2: Formula, standard, or method clue. */
  level2: string;
  /** Level 3: Detailed walkthrough cue (still requires student input). */
  level3: string;
}

export interface ConceptRefresherConfig {
  title: string;
  summary: string;
  keyPoints: string[];
  references?: string[];
  /** One-time deduction applied when opened (default 3 points in inter mode). */
  penaltyPoints?: number;
}

export interface InterSupportConfig {
  conceptRefresher?: ConceptRefresherConfig;
  stageHints?: Partial<Record<FinalStageId, ThreeLevelHints>>;
  /** Deductions per hint tier [level1, level2, level3] (defaults to [1, 1, 2]). */
  hintLevelPenalties?: readonly [number, number, number];
}

export interface ExhibitBase {
  id: string;
  code: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  /** True if this exhibit contains material audit evidence the candidate should flag. */
  isKeyEvidence: boolean;
  /** Shown strictly during Debrief to explain why this exhibit is or isn't key evidence. */
  evidenceRationale: string;
}

export interface DocumentExhibit extends ExhibitBase {
  kind: 'document';
  issuer: string;
  referenceNo: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  footerNote?: string;
}

export interface EmailMessage {
  id: string;
  from: string;
  to: string;
  cc?: string;
  timestamp: string;
  body: string[];
  attachmentLabel?: string;
}

export interface EmailExhibit extends ExhibitBase {
  kind: 'email';
  subject: string;
  thread: EmailMessage[];
}

export type TableColumnType = 'text' | 'number' | 'currency' | 'percent' | 'date';

export interface TableColumn {
  key: string;
  label: string;
  type: TableColumnType;
  align?: 'left' | 'right';
  filterable?: boolean;
}

export type TableCellValue = string | number;

export interface TableExhibit extends ExhibitBase {
  kind: 'table';
  unitNote?: string;
  columns: TableColumn[];
  rows: Record<string, TableCellValue>[];
  footnote?: string;
}

export type CaseExhibit = DocumentExhibit | EmailExhibit | TableExhibit;

export interface CalculationQuestion {
  id: string;
  stage: CalculationStageId;
  title: string;
  prompt: string;
  /** Neutral formatting hint (e.g., "Enter figure in ₹ Crore up to 2 decimal places"). */
  formatHint: string;
  unitLabel: string;
  prefix?: string;
  suffix?: string;
  expectedValue: number;
  /** Absolute numeric tolerance (e.g., 0.05 means ±0.05 is accepted). */
  tolerance: number;
  /** Optional relative tolerance percentage (e.g., 1 means ±1% of expectedValue). */
  tolerancePercent?: number;
  /** Relative weight within the 20-point Calculations pool (defaults to 1). */
  weight?: number;
  /** Supporting exhibits referenced in the debrief solution. */
  referenceExhibitIds?: string[];
  /** Shown strictly in Debrief. */
  solutionSteps: string;
  /** Optional 3-level progressive hints (typically enabled in Inter mode). */
  hints?: ThreeLevelHints;
}

export interface DecisionOption {
  id: string;
  text: string;
}

export interface ConfrontationDialogue {
  speaker: string;
  role: string;
  statement: string;
}

export interface DecisionQuestion {
  id: string;
  stage: DecisionStageId;
  title: string;
  context: string;
  dialogue?: ConfrontationDialogue[];
  prompt: string;
  /** Strictly 4 plausible options of comparable length; shuffled per attempt by the engine. */
  options: [DecisionOption, DecisionOption, DecisionOption, DecisionOption];
  correctOptionId: string;
  /** Exhibits that validly substantiate the correct judgement. */
  relevantExhibitIds: string[];
  /** Relative weight within the 25-point Judgement pool (defaults to 1). */
  weight?: number;
  /** Shown strictly in Debrief. */
  debriefExplanation: string;
  standardReference: string;
  /** Optional 3-level progressive hints (typically enabled in Inter mode). */
  hints?: ThreeLevelHints;
}

export interface WrittenKeyTerm {
  term: string;
  /** Optional alternate phrasings/abbreviations accepted as a match. */
  aliases?: string[];
  /** ID of the rubric point this term verifies (empty/omitted rubric points stay checkbox-only). */
  rubricPointId?: string;
  /** Minimum times the term (or alias) must appear in the answer (default 1). */
  minOccurrences?: number;
}

export interface WrittenRubricPoint {
  id: string;
  criterion: string;
  detail: string;
  maxPoints: number;
}

export interface WrittenQuestion {
  id: string;
  title: string;
  prompt: string;
  guidanceNote: string;
  recommendedWords?: string;
  /** Minimum word count required to unlock rubric checkboxes and avoid short-answer cap. */
  minWordCount?: number;
  modelAnswer: string[];
  keyTerms: WrittenKeyTerm[];
  rubric: WrittenRubricPoint[];
  /** Optional 3-level progressive hints (typically enabled in Inter mode). */
  hints?: ThreeLevelHints;
}

export interface BriefingMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface CaseBriefing {
  clientName: string;
  entityProfile: string;
  roleTitle: string;
  reportingPeriod: string;
  applicableStandards: string[];
  background: string[];
  objectives: string[];
  financialSnapshot: BriefingMetric[];
  partnerMemo: string;
}

export interface TestingSampleItem {
  id: string;
  referenceCode: string;
  area: string;
  description: string;
  recordedAmountLabel: string;
  /** Neutral raw vouching output revealed once the student selects this sample item for testing. */
  vouchingResult: string;
  linkedExhibitId: string;
  /** Used only during Debrief to indicate whether selecting this sample uncovered an exception. */
  hasException: boolean;
}

export interface TestingFindingSlot {
  id: string;
  title: string;
  prompt: string;
  conditionPlaceholder?: string;
  criteriaPlaceholder?: string;
  effectPlaceholder?: string;
  /** Model Condition/Criteria/Effect shown strictly in Debrief. */
  modelCondition: string;
  modelCriteria: string;
  modelEffect: string;
}

export interface TestingWorkbookConfig {
  samplePrompt: string;
  minSamplesRecommended?: number;
  sampleItems: TestingSampleItem[];
  findingSlots: TestingFindingSlot[];
}

export interface DebriefIssueRecord {
  id: string;
  title: string;
  summary: string;
  provingExhibitIds: string[];
  standardReference: string;
  /** Decision IDs whose correct answer indicates the student addressed this issue. */
  detectionDecisionIds?: string[];
  /** Calculation IDs whose within-tolerance answer indicates the student quantified this issue. */
  detectionCalculationIds?: string[];
  /** Exhibit IDs that must ALL be flagged for exhibit-based detection (useful for cross-exhibit twists). */
  detectionRequiredExhibitIds?: string[];
  /** Testing sample IDs that reveal this issue when tested. */
  detectionSampleIds?: string[];
}

export interface DebriefFollowUpQuestion {
  id: string;
  question: string;
  standardReference: string;
  suggestedAnswer: string;
}

export interface FinalCaseDefinition {
  /** Unique slug for localStorage persistence and attempt identity. */
  id: string;
  /** ClientId emitted in SpecializedAuditResult. */
  clientId: SpecializedClientId;
  caseCode: string;
  title: string;
  subtitle: string;
  auditType: string;
  /** Optional mode selector ('final' default or 'inter' with plain copy, refresher & 3-level hints). */
  mode?: CaseEngineMode;
  /** Optional Inter study support config (concept refresher & progressive hints). */
  interSupport?: InterSupportConfig;
  /** Optional pacing guide in minutes per stage (no hard time limit is enforced). */
  stageTimePlanMinutes?: Partial<Record<FinalStageId, number>>;
  briefing: CaseBriefing;
  exhibits: CaseExhibit[];
  calculations: CalculationQuestion[];
  decisions: DecisionQuestion[];
  /** Optional minimum calculation score (out of 20) required to pass when calculations exist. Defaults to > 0. */
  minCalcScore?: number;
  writtenQuestions: WrittenQuestion[];
  /** Optional Testing stage sample selector and Condition/Criteria/Effect finding recorder. */
  testingWorkbook?: TestingWorkbookConfig;
  /** Optional master issue audit trail displayed in Debrief. */
  debriefIssues?: DebriefIssueRecord[];
  /** Optional exam-style follow-up questions shown in Debrief. */
  followUpQuestions?: DebriefFollowUpQuestion[];
}

export interface DecisionResponse {
  selectedOptionId: string | null;
  citedExhibitIds: string[];
}

export interface WrittenResponseState {
  answerText: string;
  submitted: boolean;
  checkedRubricIds: string[];
  selfAssessmentConfirmed: boolean;
}

export interface FindingRecordInput {
  condition: string;
  criteria: string;
  effect: string;
}

export interface PersistedFinalAttempt {
  version: 1;
  caseId: string;
  attemptId: string;
  currentStage: FinalStageId;
  maxUnlockedStageIndex: number;
  flaggedExhibitIds: string[];
  exhibitNotes: Record<string, string>;
  calculationInputs: Record<string, string>;
  decisionResponses: Record<string, DecisionResponse>;
  /** Shuffled option IDs per decision question, generated once per attempt. */
  optionOrderMap: Record<string, string[]>;
  writtenResponses: Record<string, WrittenResponseState>;
  /** Sample item IDs selected for testing in the Testing stage. */
  selectedSampleIds: string[];
  /** Structured Condition / Criteria / Effect findings recorded in the Testing stage. */
  testingFindings: Record<string, FindingRecordInput>;
  /** Tracks whether the student opened the optional Concept Refresher in this attempt. */
  conceptRefresherOpened?: boolean;
  /** Highest unlocked hint tier (1..3) keyed by questionId or stage key. */
  unlockedHintLevels?: Record<string, HintLevel>;
  elapsedSeconds: number;
  submittedToDebrief: boolean;
  startedAt: string;
  lastSavedAt: string;
}
