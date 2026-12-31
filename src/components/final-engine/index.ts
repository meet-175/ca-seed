export {
  FinalCaseEngine,
  createFinalCaseWorkbench,
  createInterCaseWorkbench,
} from './FinalCaseEngine';
export type { FinalCaseEngineProps } from './FinalCaseEngine';
export {
  CampaignRunner,
  computeCampaignCombinedScore,
} from './CampaignRunner';
export type {
  CampaignRunnerProps,
  CampaignCarryOverFinding,
  CampaignStageRecord,
  CampaignSummaryResult,
  PersistedCampaignState,
} from './CampaignRunner';
export { ExhibitViewer } from './ExhibitViewer';
export type { ExhibitViewerProps } from './ExhibitViewer';
export { CalculationPanel } from './CalculationPanel';
export type { CalculationPanelProps } from './CalculationPanel';
export { DecisionPanel } from './DecisionPanel';
export type { DecisionPanelProps } from './DecisionPanel';
export { WrittenReportPanel } from './WrittenReportPanel';
export type { WrittenReportPanelProps } from './WrittenReportPanel';
export { TestingWorkbookPanel } from './TestingWorkbookPanel';
export type { TestingWorkbookPanelProps } from './TestingWorkbookPanel';
export { DebriefPanel } from './DebriefPanel';
export type { DebriefPanelProps } from './DebriefPanel';
export { HintLadder } from './HintLadder';
export type { HintLadderProps } from './HintLadder';
export { ConceptRefresherCard } from './ConceptRefresherDrawer';
export type { ConceptRefresherDrawerProps } from './ConceptRefresherDrawer';
export {
  SCORE_WEIGHTS,
  SCORE_WEIGHTS_BY_MODE,
  getScoreWeights,
  evaluateCaseAttempt,
  parseNumericInput,
  getEffectiveTolerance,
  WRITTEN_SHORT_ANSWER_CAP_RATIO,
  countWords,
  countTermOccurrences,
  checkKeyTerms,
  evaluateWrittenQuestionLock,
  computeHintPenaltyForLevel,
} from './scoring';
export type {
  FinalScoreReport,
  EvidenceBreakdown,
  CalculationBreakdown,
  CalculationItemResult,
  JudgementBreakdown,
  DecisionItemResult,
  WrittenBreakdown,
  WrittenItemResult,
  KeyTermCheckResult,
  RubricPointLockStatus,
  WrittenQuestionLockResult,
  SupportDeductionSummary,
} from './scoring';
export {
  getCaseStorageKey,
  readLocalStorageJson,
  writeLocalStorageJson,
  removeLocalStorageKey,
  shuffleIds,
  buildShuffledOptionOrderMap,
  createFreshAttempt,
  loadSavedAttempt,
  saveAttempt,
  clearSavedAttempt,
  formatElapsedTime,
} from './storage';
export type { LoadAttemptResult } from './storage';
