# Unused Exports Audit Report

**Status:** Awaiting reviewer approval before removal (no exports were deleted automatically).

- **Method:** Repository-wide static identifier scan across all `.ts`/`.tsx` files in `src/` and `scripts/` (flags named exports whose identifier is not referenced outside its declaring file).
- **Tooling note:** `knip` / `ts-prune` are not installed in `package.json`; this scan is conservative (misses dynamic imports/re-export chains that share a name across files, so real dead-code count may be slightly higher).
- **Total named exports scanned:** 1593
- **Exports unused outside declaring file:** 440 (86 value exports, 354 type/interface exports)
- **High-confidence cleanup candidates (`clear*ExtendedAttemptForSlot` superseded by `src/app/extendedStorage.ts`):** 16

## Breakdown by Export Kind

| Kind | Count |
| :--- | ---: |
| `interface` | 196 |
| `type` | 158 |
| `function` | 56 |
| `const` | 30 |

## High-Confidence Cleanup Candidates (Superseded Extended-Panel Helpers)

These helpers were previously imported eagerly by `src/App.tsx` (defeating `React.lazy` code splitting) and are now superseded by `src/app/extendedStorage.ts`.

- [ ] `src/components/AuditDeskExtendedPanel.tsx:55` — `export function clearExtendedAttemptForSlot`
- [ ] `src/components/CaroExtendedPanel.tsx:47` — `export function clearCaroExtendedAttemptForSlot`
- [ ] `src/components/CompanyAuditExtendedPanel.tsx:47` — `export function clearCompanyAuditExtendedAttemptForSlot`
- [ ] `src/components/EthicsExtendedPanel.tsx:47` — `export function clearEthicsExtendedAttemptForSlot`
- [ ] `src/components/PlanningExtendedPanel.tsx:48` — `export function clearPlanningExtendedAttemptForSlot`
- [ ] `src/components/Sa210ExtendedPanel.tsx:60` — `export function clearSa210ExtendedAttemptForSlot`
- [ ] `src/components/Sa230ExtendedPanel.tsx:48` — `export function clearSa230ExtendedAttemptForSlot`
- [ ] `src/components/Sa450ExtendedPanel.tsx:48` — `export function clearSa450ExtendedAttemptForSlot`
- [ ] `src/components/Sa501ExtendedPanel.tsx:55` — `export function clearSa501ExtendedAttemptForSlot`
- [ ] `src/components/Sa505ExtendedPanel.tsx:55` — `export function clearSa505ExtendedAttemptForSlot`
- [ ] `src/components/Sa550ExtendedPanel.tsx:55` — `export function clearSa550ExtendedAttemptForSlot`
- [ ] `src/components/Sa560ExtendedPanel.tsx:48` — `export function clearSa560ExtendedAttemptForSlot`
- [ ] `src/components/Sa570ExtendedPanel.tsx:48` — `export function clearSa570ExtendedAttemptForSlot`
- [ ] `src/components/Sa580ExtendedPanel.tsx:48` — `export function clearSa580ExtendedAttemptForSlot`
- [ ] `src/components/Sa700ExtendedPanel.tsx:48` — `export function clearSa700ExtendedAttemptForSlot`
- [ ] `src/components/WarRoomExtendedPanel.tsx:48` — `export function clearWarRoomExtendedAttemptForSlot`

## Full List by File

### `src/types/corp/companyLedger.ts` (40)

- [ ] L2 `type CompanyType`
- [ ] L4 `type CompanyStatus`
- [ ] L49 `type FilingStatus`
- [ ] L51 `type ComplianceSeverity`
- [ ] L84 `interface CompanyIdentity`
- [ ] L99 `interface MoaObject`
- [ ] L112 `interface AoaObject`
- [ ] L124 `interface CompanyConstitution`
- [ ] L132 `interface ShareClass`
- [ ] L141 `interface ShareholdingRow`
- [ ] L150 `interface DebentureRecord`
- [ ] L164 `interface ChargeRecord`
- [ ] L178 `interface DepositRecord`
- [ ] L193 `interface CompanyCapital`
- [ ] L204 `interface InterestDisclosure`
- [ ] L211 `interface DirectorRecord`
- [ ] L222 `interface KmpRecord`
- [ ] L231 `interface RegisterEntry`
- [ ] L239 `interface CompanyRegisters`
- [ ] L249 `interface ResolutionRecord`
- [ ] L266 `type MeetingClass`
- [ ] L312 `interface MeetingObjection`
- [ ] L358 `interface MeetingAttendanceLog`
- [ ] L366 `interface ObjectionHandledLog`
- [ ] L376 `interface MeetingVotingLog`
- [ ] L401 `interface MeetingAgendaItem`
- [ ] L1017 `interface FilingRecord`
- [ ] L1030 `type ComplianceFlagType`
- [ ] L1074 `interface CompanyFinancials`
- [ ] L1119 `interface EventEntry`
- [ ] L1128 `interface TrademarkReference`
- [ ] L1200 `interface AssignmentExhibit`
- [ ] L1214 `interface CriticalQuestionPrompt`
- [ ] L1224 `interface LawDeterminationSpec`
- [ ] L1240 `interface DraftClauseSpec`
- [ ] L1257 `interface TemplateFieldSpec`
- [ ] L1269 `interface TemplateFillSpec`
- [ ] L1277 `interface ErrorItemSpec`
- [ ] L1287 `interface ErrorIdentificationSpec`
- [ ] L1357 `interface ReviewOutcomeSpec`

### `src/data/engagementData.ts` (21)

- [ ] L10 `interface PhaseMeta`
- [ ] L58 `interface Sa210PreconditionItem`
- [ ] L239 `interface Sa210ClauseLibraryItem`
- [ ] L482 `interface Sa315ControlItem`
- [ ] L537 `interface Sa300AreaItem`
- [ ] L824 `const SA550_REGISTRY`
- [ ] L842 `const SA570_RATIOS`
- [ ] L872 `interface Sa450MisstatementItem`
- [ ] L1084 `interface Sa560EventItem`
- [ ] L1345 `interface Sa580DraftItem`
- [ ] L1416 `interface Sa580LibraryItem`
- [ ] L1501 `const SA580_MISSING_ITEMS`
- [ ] L1509 `const SA700_REPORT_SLOTS`
- [ ] L3649 `interface Sa550RegistryRecord`
- [ ] L3718 `interface Sa550DisclosureItem`
- [ ] L3778 `interface Sa570CovenantItem`
- [ ] L3813 `interface Sa570RepMissingElement`
- [ ] L3844 `interface Sa700FindingItem`
- [ ] L3979 `interface Sa700ParagraphItem`
- [ ] L4159 `interface Sa230FlawSpec`
- [ ] L4259 `interface WarRoomQuestionSpec`

### `src/types/desk.ts` (21)

- [ ] L37 `type DocFileType`
- [ ] L39 `type DocAttachmentRule`
- [ ] L67 `type RedPenMarkType`
- [ ] L186 `interface CorrespondenceItem`
- [ ] L221 `interface Sa210State`
- [ ] L247 `interface Sa220State`
- [ ] L280 `interface Sa315State`
- [ ] L293 `interface Sa320State`
- [ ] L313 `interface Sa300State`
- [ ] L457 `interface Sa530State`
- [ ] L465 `interface Sa550State`
- [ ] L516 `interface Sa570State`
- [ ] L565 `interface Sa520State`
- [ ] L571 `interface Sa450State`
- [ ] L612 `interface Sa560State`
- [ ] L649 `interface Sa580State`
- [ ] L675 `interface Sa700State`
- [ ] L712 `interface Sa706State`
- [ ] L732 `interface Sa230State`
- [ ] L766 `interface WarRoomState`
- [ ] L803 `interface ConsequenceState`

### `src/types/audit.ts` (15)

- [ ] L1 `type Sa200Requirement`
- [ ] L9 `type ThemeId`
- [ ] L11 `type PressureLevel`
- [ ] L13 `type JudgmentRationale`
- [ ] L19 `type ActionQuality`
- [ ] L44 `interface ReflexStepOption`
- [ ] L50 `interface ActionOption`
- [ ] L66 `interface AuditScenario`
- [ ] L103 `interface ReflexSelection`
- [ ] L118 `interface ScenarioRecord`
- [ ] L150 `interface CompassKeyStatus`
- [ ] L161 `interface BadgeStatus`
- [ ] L170 `interface GameState`
- [ ] L186 `interface ScoreBreakdown`
- [ ] L201 `type ActiveTab`

### `src/data/workbenches/specializedAuditsData.ts` (11)

- [ ] L41 `const NGO_DONATION_POOL`
- [ ] L226 `interface HospitalPatientRecord`
- [ ] L237 `interface HospitalTpaClaim`
- [ ] L249 `interface HospitalDrugBatch`
- [ ] L459 `const HOSPITAL_DRUG_POOL`
- [ ] L554 `interface HotelAuditScenario`
- [ ] L571 `const HOTEL_SCENARIO_POOL`
- [ ] L686 `interface JointAuditBranch`
- [ ] L697 `const JOINT_BRANCH_POOL`
- [ ] L760 `function generateJointAuditSession`
- [ ] L777 `interface ForensicSupplierNode`

### `src/data/final/types.ts` (10)

- [ ] L28 `type DecisionStageId`
- [ ] L30 `type CalculationStageId`
- [ ] L58 `interface ExhibitBase`
- [ ] L82 `interface EmailMessage`
- [ ] L98 `type TableColumnType`
- [ ] L145 `interface DecisionOption`
- [ ] L209 `interface BriefingMetric`
- [ ] L215 `interface CaseBriefing`
- [ ] L227 `interface TestingSampleItem`
- [ ] L240 `interface TestingFindingSlot`

### `src/data/sa600Data.ts` (10)

- [ ] L9 `const SA600_WP_ORDER`
- [ ] L11 `interface GroupComponentEntity`
- [ ] L151 `interface ComponentAuditorProfile`
- [ ] L270 `interface IntercompanyTransaction`
- [ ] L283 `const INTERCOMPANY_TRANSACTIONS`
- [ ] L365 `const SA600_INITIAL_DOCUMENTS`
- [ ] L460 `const SA600_RULEBOOK`
- [ ] L531 `const SA600_WP_CONCLUSION_OPTIONS`
- [ ] L590 `interface CaFinalLevelCatalogEntry`
- [ ] L603 `const CA_FINAL_LEVEL_CATALOG`

### `src/types/sa600.ts` (10)

- [ ] L18 `type ComponentRelianceChoice`
- [ ] L24 `type IntercompanyEliminationChoice`
- [ ] L30 `type PolicyAlignmentChoice`
- [ ] L32 `type GroupOpinionChoice`
- [ ] L39 `type Sa600QueryRecipient`
- [ ] L50 `type Sa600QueryTone`
- [ ] L67 `interface Sa600RedPen`
- [ ] L93 `interface Sa600Correspondence`
- [ ] L159 `interface Sa600ScoreBreakdown`
- [ ] L172 `interface Sa600Badge`

### `src/utils/saveManager.ts` (10)

- [ ] L16 `const SAVE_SCHEMA_VERSION`
- [ ] L19 `type ExamLevelFilter`
- [ ] L102 `function createInitialFirmCareerState`
- [ ] L191 `function resetFirmCareerState`
- [ ] L287 `function setSavedLevelPreference`
- [ ] L498 `function deleteSavedGame`
- [ ] L504 `function duplicateSavedGame`
- [ ] L1120 `function formatSavedTimestamp`
- [ ] L1148 `interface WorkspaceBackupPayload`
- [ ] L1173 `type WorkspaceImportResult`

### `src/components/boardroom/legalChecks.ts` (9)

- [ ] L2 `type MeetingVoteRuleType`
- [ ] L10 `type VoteDenominatorBasis`
- [ ] L15 `interface VotingThresholdConfig`
- [ ] L41 `interface LegalValidityInput`
- [ ] L58 `interface LegalValidityAssessment`
- [ ] L79 `interface RuleMetricCheck`
- [ ] L111 `function mapVoteToDisplay`
- [ ] L149 `function evaluateLegalValidity`
- [ ] L244 `function computeMeetingVoteResult`

### `src/components/boardroom/handoff.ts` (5)

- [ ] L6 `const FILING_DESK_HANDOFF_STORAGE_KEY`
- [ ] L9 `type FilingTriggerCondition`
- [ ] L75 `function computeDueDateIso`
- [ ] L107 `interface GenerateFilingsInput`
- [ ] L252 `function clearFilingDeskHandoff`

### `src/components/final-engine/types.ts` (5)

- [ ] L11 `interface ConfrontationQuestion`
- [ ] L16 `type WrittenRubric`
- [ ] L18 `type WrittenTask`
- [ ] L19 `interface CaseDebriefConfig`
- [ ] L24 `type ScoreCategoryKey`

### `src/components/Sa210ExtendedPanel.tsx` (5)

- [ ] L38 `type Sa210ExtendedStage`
- [ ] L45 `interface Sa210ExtendedPanelProps`
- [ ] L52 `function buildSa210AttemptStorageKey`
- [ ] L56 `function buildSa210DraftLetterStorageKey`
- [ ] L60 `function clearSa210ExtendedAttemptForSlot`

### `src/data/caGamesCatalog.ts` (5)

- [ ] L4 `type CaReleaseStatus`
- [ ] L6 `type CaGameTrack`
- [ ] L157 `interface CaGameEntry`
- [ ] L182 `const CA_TRACK_FILTERS`
- [ ] L190 `const CA_GAMES_CATALOG`

### `src/utils/fieldworkScoring.ts` (5)

- [ ] L19 `type FlagStatus`
- [ ] L25 `interface FlagOutcome`
- [ ] L39 `interface FalsePositive`
- [ ] L48 `interface ConclusionOutcome`
- [ ] L59 `interface DecisionOutcome`

### `src/components/AuditDeskExtendedPanel.tsx` (4)

- [ ] L33 `type ExtendedDeskStage`
- [ ] L40 `interface AuditDeskExtendedPanelProps`
- [ ] L48 `function buildExtendedAttemptStorageKey`
- [ ] L55 `function clearExtendedAttemptForSlot`

### `src/components/CaroExtendedPanel.tsx` (4)

- [ ] L30 `type CaroExtendedStage`
- [ ] L37 `interface CaroExtendedPanelProps`
- [ ] L43 `function buildCaroAttemptStorageKey`
- [ ] L47 `function clearCaroExtendedAttemptForSlot`

### `src/components/CompanyAuditExtendedPanel.tsx` (4)

- [ ] L30 `type CompanyAuditExtendedStage`
- [ ] L37 `interface CompanyAuditExtendedPanelProps`
- [ ] L43 `function buildCompanyAuditAttemptStorageKey`
- [ ] L47 `function clearCompanyAuditExtendedAttemptForSlot`

### `src/components/corp-engine/DeadlineEngine.ts` (4)

- [ ] L5 `function parseIsoDate`
- [ ] L18 `function formatIsoDate`
- [ ] L52 `interface DeadlineEvaluation`
- [ ] L295 `function calculateDepositInsuranceDueDate`

### `src/components/EthicsExtendedPanel.tsx` (4)

- [ ] L30 `type EthicsExtendedStage`
- [ ] L37 `interface EthicsExtendedPanelProps`
- [ ] L43 `function buildEthicsAttemptStorageKey`
- [ ] L47 `function clearEthicsExtendedAttemptForSlot`

### `src/components/PlanningExtendedPanel.tsx` (4)

- [ ] L30 `type PlanningExtendedStage`
- [ ] L37 `interface PlanningExtendedPanelProps`
- [ ] L44 `function buildPlanningAttemptStorageKey`
- [ ] L48 `function clearPlanningExtendedAttemptForSlot`

### `src/components/Sa230ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa230ExtendedStage`
- [ ] L37 `interface Sa230ExtendedPanelProps`
- [ ] L44 `function buildSa230AttemptStorageKey`
- [ ] L48 `function clearSa230ExtendedAttemptForSlot`

### `src/components/Sa450ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa450ExtendedStage`
- [ ] L37 `interface Sa450ExtendedPanelProps`
- [ ] L44 `function buildSa450AttemptStorageKey`
- [ ] L48 `function clearSa450ExtendedAttemptForSlot`

### `src/components/Sa501ExtendedPanel.tsx` (4)

- [ ] L33 `type Sa501ExtendedStage`
- [ ] L40 `interface Sa501ExtendedPanelProps`
- [ ] L48 `function buildSa501AttemptStorageKey`
- [ ] L55 `function clearSa501ExtendedAttemptForSlot`

### `src/components/Sa505ExtendedPanel.tsx` (4)

- [ ] L33 `type Sa505ExtendedStage`
- [ ] L40 `interface Sa505ExtendedPanelProps`
- [ ] L48 `function buildSa505AttemptStorageKey`
- [ ] L55 `function clearSa505ExtendedAttemptForSlot`

### `src/components/Sa550ExtendedPanel.tsx` (4)

- [ ] L33 `type Sa550ExtendedStage`
- [ ] L40 `interface Sa550ExtendedPanelProps`
- [ ] L48 `function buildSa550AttemptStorageKey`
- [ ] L55 `function clearSa550ExtendedAttemptForSlot`

### `src/components/Sa560ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa560ExtendedStage`
- [ ] L37 `interface Sa560ExtendedPanelProps`
- [ ] L44 `function buildSa560AttemptStorageKey`
- [ ] L48 `function clearSa560ExtendedAttemptForSlot`

### `src/components/Sa570ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa570ExtendedStage`
- [ ] L37 `interface Sa570ExtendedPanelProps`
- [ ] L44 `function buildSa570AttemptStorageKey`
- [ ] L48 `function clearSa570ExtendedAttemptForSlot`

### `src/components/Sa580ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa580ExtendedStage`
- [ ] L37 `interface Sa580ExtendedPanelProps`
- [ ] L44 `function buildSa580AttemptStorageKey`
- [ ] L48 `function clearSa580ExtendedAttemptForSlot`

### `src/components/Sa700ExtendedPanel.tsx` (4)

- [ ] L30 `type Sa700ExtendedStage`
- [ ] L37 `interface Sa700ExtendedPanelProps`
- [ ] L44 `function buildSa700AttemptStorageKey`
- [ ] L48 `function clearSa700ExtendedAttemptForSlot`

### `src/components/WarRoomExtendedPanel.tsx` (4)

- [ ] L30 `type WarRoomExtendedStage`
- [ ] L37 `interface WarRoomExtendedPanelProps`
- [ ] L44 `function buildWarRoomAttemptStorageKey`
- [ ] L48 `function clearWarRoomExtendedAttemptForSlot`

### `src/data/deskData.ts` (4)

- [ ] L20 `const DEBTORS_LEDGER_ROWS`
- [ ] L112 `const INITIAL_WAREHOUSE_BINS`
- [ ] L174 `const INITIAL_ENGAGEMENT_CLAUSES`
- [ ] L217 `const SIGN_OFF_BLOCKS`

### `src/data/fieldwork/types.ts` (4)

- [ ] L71 `interface FwItem`
- [ ] L91 `interface FwDecision`
- [ ] L98 `interface FwInspiredBy`
- [ ] L125 `interface FieldMark`

### `src/data/workbenches/riskControlData.ts` (4)

- [ ] L29 `type TimingRule`
- [ ] L31 `interface RiskControlControl`
- [ ] L79 `interface RiskControlEngagement`
- [ ] L221 `const RISK_CONTROL_POOL`

### `src/utils/badgeManager.ts` (4)

- [ ] L14 `const BADGES_KEY`
- [ ] L17 `interface BadgeState`
- [ ] L49 `interface BadgeEvalContext`
- [ ] L168 `const CORP_BADGE_IDS`

### `src/components/filing-desk/FilingDesk.tsx` (3)

- [ ] L18 `const DEFAULT_FILING_GUIDES`
- [ ] L746 `interface FilingDeskProps`
- [ ] L755 `const FilingDesk`

### `src/components/filing-desk/types.ts` (3)

- [ ] L7 `type PortalFieldType`
- [ ] L15 `type PortalValidationPattern`
- [ ] L51 `interface FilingRejectionCase`

### `src/data/boardroom/types.ts` (3)

- [ ] L19 `interface ProceduralReaction`
- [ ] L32 `interface VoteRule`
- [ ] L160 `interface ProceduralActionMeta`

### `src/utils/deskReviewer.ts` (3)

- [ ] L22 `interface ReviewResult`
- [ ] L122 `function requiresAdverseOpinion`
- [ ] L131 `function requiresQualifiedOpinion`

### `src/components/boardroom/Minutes.tsx` (2)

- [ ] L21 `interface MinutesRubricPoint`
- [ ] L28 `interface MinutesProps`

### `src/components/corp-engine/MinutesRecorder.ts` (2)

- [ ] L2 `interface MinutesElementCheck`
- [ ] L11 `interface MinutesEvaluationResult`

### `src/components/filing-desk/MockPortal.tsx` (2)

- [ ] L31 `type MockPortalStep`
- [ ] L39 `interface MockPortalProps`

### `src/components/filing-desk/validators.ts` (2)

- [ ] L121 `function validatePortalField`
- [ ] L233 `function validateAttachmentState`

### `src/components/Sa210GateWorkbench.tsx` (2)

- [ ] L42 `function evaluateSa210FsRedraft`
- [ ] L51 `function evaluateSa210IcRedraft`

### `src/data/corp/modules/sec96AGM.ts` (2)

- [ ] L5 `interface Sec96VerificationEntry`
- [ ] L57 `const AGM_ORDINARY_BUSINESS_ITEMS`

### `src/app/routes.ts` (1)

- [ ] L23 `const FIELDWORK_CLIENT_IDS`

### `src/app/screens/AuditDeskScreen.tsx` (1)

- [ ] L167 `interface AuditDeskScreenProps`

### `src/components/AuditCampaignDashboard.tsx` (1)

- [ ] L62 `interface AuditCampaignDashboardProps`

### `src/components/boardroom/MeetingRoom.tsx` (1)

- [ ] L23 `interface MeetingRoomProps`

### `src/components/boardroom/Silhouette.tsx` (1)

- [ ] L11 `interface SilhouetteProps`

### `src/components/boardroom/useMeeting.ts` (1)

- [ ] L185 `function useMeeting`

### `src/components/boardroom/Voting.tsx` (1)

- [ ] L17 `interface VotingProps`

### `src/components/CaFinalCommandCenter.tsx` (1)

- [ ] L99 `interface CaFinalCommandCenterProps`

### `src/components/CaPracticeStudio.tsx` (1)

- [ ] L30 `interface CaPracticeStudioProps`

### `src/components/corp-engine/CorporateAffairsHome.tsx` (1)

- [ ] L62 `interface CorporateAffairsHomeProps`

### `src/components/corp-engine/ledgerDiff.ts` (1)

- [ ] L2 `interface LedgerDiffItem`

### `src/components/corp-engine/ledgerStorage.ts` (1)

- [ ] L34 `function migrateLedgerIfNeeded`

### `src/components/corp-engine/NoticeValidator.ts` (1)

- [ ] L2 `interface NoticeValidationResult`

### `src/components/corp-engine/QuorumEngine.ts` (1)

- [ ] L6 `interface QuorumComputation`

### `src/components/corp-engine/ScoringEngine.ts` (1)

- [ ] L14 `interface EvaluationInput`

### `src/components/corp-engine/VotingTabulator.ts` (1)

- [ ] L7 `interface VoteTally`

### `src/components/filing-desk/FilingGuide.tsx` (1)

- [ ] L17 `interface FilingGuideProps`

### `src/components/HowToPlayTutorial.tsx` (1)

- [ ] L16 `interface HowToPlayTutorialProps`

### `src/components/TrophyRoom.tsx` (1)

- [ ] L8 `interface TrophyRoomProps`

### `src/components/workbenches/BankComprehensiveWorkbench.tsx` (1)

- [ ] L5 `type BankComprehensiveWorkbenchProps`

### `src/components/workbenches/BankNpaWorkbench.tsx` (1)

- [ ] L47 `type BankNpaWorkbenchProps`

### `src/components/workbenches/CorporateAffairsWorkbench.tsx` (1)

- [ ] L5 `type CorporateAffairsWorkbenchProps`

### `src/components/workbenches/DigitalAuditWorkbench.tsx` (1)

- [ ] L5 `type DigitalAuditWorkbenchProps`

### `src/components/workbenches/EngagementClassifierWorkbench.tsx` (1)

- [ ] L5 `type EngagementClassifierWorkbenchProps`

### `src/components/workbenches/EntBankWorkbench.tsx` (1)

- [ ] L8 `type EntBankWorkbenchProps`

### `src/components/workbenches/EntCinemaWorkbench.tsx` (1)

- [ ] L8 `type EntCinemaWorkbenchProps`

### `src/components/workbenches/EntClubWorkbench.tsx` (1)

- [ ] L8 `type EntClubWorkbenchProps`

### `src/components/workbenches/EntCoopWorkbench.tsx` (1)

- [ ] L8 `type EntCoopWorkbenchProps`

### `src/components/workbenches/EntFirmWorkbench.tsx` (1)

- [ ] L8 `type EntFirmWorkbenchProps`

### `src/components/workbenches/EntGovtWorkbench.tsx` (1)

- [ ] L8 `type EntGovtWorkbenchProps`

### `src/components/workbenches/EntHospitalWorkbench.tsx` (1)

- [ ] L8 `type EntHospitalWorkbenchProps`

### `src/components/workbenches/EntHotelWorkbench.tsx` (1)

- [ ] L8 `type EntHotelWorkbenchProps`

### `src/components/workbenches/EntHpWorkbench.tsx` (1)

- [ ] L8 `type EntHpWorkbenchProps`

### `src/components/workbenches/EntLlpWorkbench.tsx` (1)

- [ ] L8 `type EntLlpWorkbenchProps`

### `src/components/workbenches/EntLocalWorkbench.tsx` (1)

- [ ] L8 `type EntLocalWorkbenchProps`

### `src/components/workbenches/EntMscsWorkbench.tsx` (1)

- [ ] L8 `type EntMscsWorkbenchProps`

### `src/components/workbenches/EntNgoWorkbench.tsx` (1)

- [ ] L8 `type EntNgoWorkbenchProps`

### `src/components/workbenches/EntSchoolWorkbench.tsx` (1)

- [ ] L8 `type EntSchoolWorkbenchProps`

### `src/components/workbenches/EntSocietyWorkbench.tsx` (1)

- [ ] L8 `type EntSocietyWorkbenchProps`

### `src/components/workbenches/EntSoleWorkbench.tsx` (1)

- [ ] L8 `type EntSoleWorkbenchProps`

### `src/components/workbenches/EntTrustWorkbench.tsx` (1)

- [ ] L8 `type EntTrustWorkbenchProps`

### `src/components/workbenches/EsgAssuranceWorkbench.tsx` (1)

- [ ] L5 `type EsgAssuranceWorkbenchProps`

### `src/components/workbenches/EsgAuditWorkbench.tsx` (1)

- [ ] L114 `const EsgAuditWorkbench`

### `src/components/workbenches/EthicsTribunalWorkbench.tsx` (1)

- [ ] L5 `type EthicsTribunalWorkbenchProps`

### `src/components/workbenches/ForensicAuditWorkbench.tsx` (1)

- [ ] L45 `type ForensicAuditWorkbenchProps`

### `src/components/workbenches/ForensicDueDiligenceWorkbench.tsx` (1)

- [ ] L5 `type ForensicDueDiligenceWorkbenchProps`

### `src/components/workbenches/GapBankBranchWorkbench.tsx` (1)

- [ ] L5 `type GapBankBranchWorkbenchProps`

### `src/components/workbenches/GapCompaniesActWorkbench.tsx` (1)

- [ ] L5 `type GapCompaniesActWorkbenchProps`

### `src/components/workbenches/GapEthicsWorkbench.tsx` (1)

- [ ] L5 `type GapEthicsWorkbenchProps`

### `src/components/workbenches/GapIfcWorkbench.tsx` (1)

- [ ] L5 `type GapIfcWorkbenchProps`

### `src/components/workbenches/GapSa240Workbench.tsx` (1)

- [ ] L5 `type GapSa240WorkbenchProps`

### `src/components/workbenches/GapSa250Workbench.tsx` (1)

- [ ] L5 `type GapSa250WorkbenchProps`

### `src/components/workbenches/GapSa260Workbench.tsx` (1)

- [ ] L5 `type GapSa260WorkbenchProps`

### `src/components/workbenches/GapSa315Workbench.tsx` (1)

- [ ] L5 `type GapSa315WorkbenchProps`

### `src/components/workbenches/GapSa540Workbench.tsx` (1)

- [ ] L5 `type GapSa540WorkbenchProps`

### `src/components/workbenches/GapSa620Workbench.tsx` (1)

- [ ] L5 `type GapSa620WorkbenchProps`

### `src/components/workbenches/GapSa705Workbench.tsx` (1)

- [ ] L5 `type GapSa705WorkbenchProps`

### `src/components/workbenches/GapSa706Workbench.tsx` (1)

- [ ] L5 `type GapSa706WorkbenchProps`

### `src/components/workbenches/GapSa710Workbench.tsx` (1)

- [ ] L5 `type GapSa710WorkbenchProps`

### `src/components/workbenches/GapSa720Workbench.tsx` (1)

- [ ] L5 `type GapSa720WorkbenchProps`

### `src/components/workbenches/GapVerificationWorkbench.tsx` (1)

- [ ] L5 `type GapVerificationWorkbenchProps`

### `src/components/workbenches/GroupAuditConsolidationWorkbench.tsx` (1)

- [ ] L5 `type GroupAuditConsolidationWorkbenchProps`

### `src/components/workbenches/InternalAuditWorkbench.tsx` (1)

- [ ] L5 `type InternalAuditWorkbenchProps`

### `src/components/workbenches/MinistryInfrastructureWorkbench.tsx` (1)

- [ ] L5 `type MinistryInfrastructureWorkbenchProps`

### `src/components/workbenches/ModifiedReportingWorkbench.tsx` (1)

- [ ] L5 `type ModifiedReportingWorkbenchProps`

### `src/components/workbenches/PfiAssuranceWorkbench.tsx` (1)

- [ ] L5 `type PfiAssuranceWorkbenchProps`

### `src/components/workbenches/PsuAuditWorkbench.tsx` (1)

- [ ] L5 `type PsuAuditWorkbenchProps`

### `src/components/workbenches/RiskBasedAuditWorkbench.tsx` (1)

- [ ] L5 `type RiskBasedAuditWorkbenchProps`

### `src/components/workbenches/Sa200CompassWorkbench.tsx` (1)

- [ ] L5 `type Sa200CompassWorkbenchProps`

### `src/components/workbenches/Sa200FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa200FinalWorkbenchProps`

### `src/components/workbenches/Sa210FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa210FinalWorkbenchProps`

### `src/components/workbenches/Sa220EqcrWorkbench.tsx` (1)

- [ ] L5 `type Sa220EqcrWorkbenchProps`

### `src/components/workbenches/Sa220QualityControlWorkbench.tsx` (1)

- [ ] L5 `type Sa220QualityControlWorkbenchProps`

### `src/components/workbenches/Sa230FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa230FinalWorkbenchProps`

### `src/components/workbenches/Sa240FraudWorkbench.tsx` (1)

- [ ] L5 `type Sa240FraudWorkbenchProps`

### `src/components/workbenches/Sa250LawsWorkbench.tsx` (1)

- [ ] L5 `type Sa250LawsWorkbenchProps`

### `src/components/workbenches/Sa265DeficienciesWorkbench.tsx` (1)

- [ ] L5 `type Sa265DeficienciesWorkbenchProps`

### `src/components/workbenches/Sa265ManagementLetter.tsx` (1)

- [ ] L5 `type Sa265ManagementLetterProps`

### `src/components/workbenches/Sa299JointAuditWorkbench.tsx` (1)

- [ ] L5 `type Sa299JointAuditWorkbenchProps`

### `src/components/workbenches/Sa300FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa300FinalWorkbenchProps`

### `src/components/workbenches/Sa300StrategyWorkbench.tsx` (1)

- [ ] L5 `type Sa300StrategyWorkbenchProps`

### `src/components/workbenches/Sa315FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa315FinalWorkbenchProps`

### `src/components/workbenches/Sa320FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa320FinalWorkbenchProps`

### `src/components/workbenches/Sa330ResponseEngineWorkbench.tsx` (1)

- [ ] L5 `type Sa330ResponseEngineWorkbenchProps`

### `src/components/workbenches/Sa402AdvancedWorkbench.tsx` (1)

- [ ] L5 `type Sa402AdvancedWorkbenchProps`

### `src/components/workbenches/Sa402ServiceOrgWorkbench.tsx` (1)

- [ ] L5 `type Sa402ServiceOrgWorkbenchProps`

### `src/components/workbenches/Sa450FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa450FinalWorkbenchProps`

### `src/components/workbenches/Sa500EvidenceLockerWorkbench.tsx` (1)

- [ ] L5 `type Sa500EvidenceLockerWorkbenchProps`

### `src/components/workbenches/Sa500EvidenceWorkbench.tsx` (1)

- [ ] L5 `type Sa500EvidenceWorkbenchProps`

### `src/components/workbenches/Sa501LitigationWorkbench.tsx` (1)

- [ ] L5 `type Sa501LitigationWorkbenchProps`

### `src/components/workbenches/Sa505FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa505FinalWorkbenchProps`

### `src/components/workbenches/Sa510FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa510FinalWorkbenchProps`

### `src/components/workbenches/Sa510OpeningBalances.tsx` (1)

- [ ] L5 `type Sa510OpeningBalancesProps`

### `src/components/workbenches/Sa520AnalyticsWorkbench.tsx` (1)

- [ ] L5 `type Sa520AnalyticsWorkbenchProps`

### `src/components/workbenches/Sa520FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa520FinalWorkbenchProps`

### `src/components/workbenches/Sa530FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa530FinalWorkbenchProps`

### `src/components/workbenches/Sa530SamplingWorkbench.tsx` (1)

- [ ] L5 `type Sa530SamplingWorkbenchProps`

### `src/components/workbenches/Sa540EstimatesWorkbench.tsx` (1)

- [ ] L5 `type Sa540EstimatesWorkbenchProps`

### `src/components/workbenches/Sa550FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa550FinalWorkbenchProps`

### `src/components/workbenches/Sa560FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa560FinalWorkbenchProps`

### `src/components/workbenches/Sa570FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa570FinalWorkbenchProps`

### `src/components/workbenches/Sa580FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa580FinalWorkbenchProps`

### `src/components/workbenches/Sa600GroupAuditWorkbench.tsx` (1)

- [ ] L5 `type Sa600GroupAuditWorkbenchProps`

### `src/components/workbenches/Sa600PuppetMasterWorkbench.tsx` (1)

- [ ] L5 `type Sa600PuppetMasterWorkbenchProps`

### `src/components/workbenches/Sa610FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa610FinalWorkbenchProps`

### `src/components/workbenches/Sa610InternalAudit.tsx` (1)

- [ ] L5 `type Sa610InternalAuditProps`

### `src/components/workbenches/Sa620ExpertClashWorkbench.tsx` (1)

- [ ] L5 `type Sa620ExpertClashWorkbenchProps`

### `src/components/workbenches/Sa700FinalWorkbench.tsx` (1)

- [ ] L5 `type Sa700FinalWorkbenchProps`

### `src/components/workbenches/Sa701KamArchitectWorkbench.tsx` (1)

- [ ] L5 `type Sa701KamArchitectWorkbenchProps`

### `src/components/workbenches/Sa701KamWorkbench.tsx` (1)

- [ ] L5 `type Sa701KamWorkbenchProps`

### `src/components/workbenches/Sa705ModificationWorkbench.tsx` (1)

- [ ] L5 `type Sa705ModificationWorkbenchProps`

### `src/components/workbenches/Sa706EomWorkbench.tsx` (1)

- [ ] L5 `type Sa706EomWorkbenchProps`

### `src/components/workbenches/Sa710ComparativesWorkbench.tsx` (1)

- [ ] L5 `type Sa710ComparativesWorkbenchProps`

### `src/components/workbenches/Sa720OtherInfoWorkbench.tsx` (1)

- [ ] L5 `type Sa720OtherInfoWorkbenchProps`

### `src/components/workbenches/Sa800SpecialPurposeWorkbench.tsx` (1)

- [ ] L5 `type Sa800SpecialPurposeWorkbenchProps`

### `src/components/workbenches/Sa805ElementWorkbench.tsx` (1)

- [ ] L5 `type Sa805ElementWorkbenchProps`

### `src/components/workbenches/Sa810SummaryWorkbench.tsx` (1)

- [ ] L5 `type Sa810SummaryWorkbenchProps`

### `src/components/workbenches/SaeAssuranceWorkbench.tsx` (1)

- [ ] L5 `type SaeAssuranceWorkbenchProps`

### `src/components/workbenches/Sqc1PeerReviewWorkbench.tsx` (1)

- [ ] L5 `type Sqc1PeerReviewWorkbenchProps`

### `src/components/workbenches/Sqc1QualityControlWorkbench.tsx` (1)

- [ ] L5 `type Sqc1QualityControlWorkbenchProps`

### `src/components/workbenches/SreReviewWorkbench.tsx` (1)

- [ ] L5 `type SreReviewWorkbenchProps`

### `src/components/workbenches/SrsAupCompilationWorkbench.tsx` (1)

- [ ] L5 `type SrsAupCompilationWorkbenchProps`

### `src/components/workbenches/VerificationDeskWorkbench.tsx` (1)

- [ ] L277 `interface VerificationDeskWorkbenchProps`

### `src/data/corp/difficultyConfig.ts` (1)

- [ ] L1 `interface CorpDifficultyProfile`

### `src/data/corp/meetingCatalogue.ts` (1)

- [ ] L2 `interface SecretarialStandardRef`

### `src/data/corp/modules/rule3VideoConferencing.ts` (1)

- [ ] L5 `interface Rule3VerificationEntry`

### `src/data/corp/modules/sec100EGM.ts` (1)

- [ ] L5 `interface Sec100VerificationEntry`

### `src/data/corp/modules/sec101Notice.ts` (1)

- [ ] L5 `interface Sec101VerificationEntry`

### `src/data/corp/modules/sec103Quorum.ts` (1)

- [ ] L5 `interface Sec103VerificationEntry`

### `src/data/corp/modules/sec105Proxies.ts` (1)

- [ ] L5 `interface Sec105VerificationEntry`

### `src/data/corp/modules/sec106VotingRights.ts` (1)

- [ ] L5 `interface Sec106VerificationEntry`

### `src/data/corp/modules/sec107Voting.ts` (1)

- [ ] L5 `interface Sec107VerificationEntry`

### `src/data/corp/modules/sec110PostalBallot.ts` (1)

- [ ] L5 `interface Sec110VerificationEntry`

### `src/data/corp/modules/sec111Representation.ts` (1)

- [ ] L5 `interface Sec111VerificationEntry`

### `src/data/corp/modules/sec114Resolutions.ts` (1)

- [ ] L5 `interface Sec114VerificationEntry`

### `src/data/corp/modules/sec117Filings.ts` (1)

- [ ] L5 `interface Sec117VerificationEntry`

### `src/data/corp/modules/sec118BoardMinutes.ts` (1)

- [ ] L5 `interface Sec118BoardVerificationEntry`

### `src/data/corp/modules/sec118Minutes.ts` (1)

- [ ] L5 `interface Sec118VerificationEntry`

### `src/data/corp/modules/sec135CsrCommittee.ts` (1)

- [ ] L5 `interface Sec135VerificationEntry`

### `src/data/corp/modules/sec173Frequency.ts` (1)

- [ ] L5 `interface Sec173VerificationEntry`

### `src/data/corp/modules/sec173Notice.ts` (1)

- [ ] L5 `interface Sec173NoticeVerificationEntry`

### `src/data/corp/modules/sec174Quorum.ts` (1)

- [ ] L5 `interface Sec174VerificationEntry`

### `src/data/corp/modules/sec175Circulation.ts` (1)

- [ ] L5 `interface Sec175VerificationEntry`

### `src/data/corp/modules/sec177AuditCommittee.ts` (1)

- [ ] L5 `interface Sec177VerificationEntry`

### `src/data/corp/modules/sec178NrcSrc.ts` (1)

- [ ] L5 `interface Sec178VerificationEntry`

### `src/data/corp/modules/sec179Powers.ts` (1)

- [ ] L5 `interface Sec179VerificationEntry`

### `src/data/corp/modules/sec180Restrictions.ts` (1)

- [ ] L5 `interface Sec180VerificationEntry`

### `src/data/corp/modules/sec184Interest.ts` (1)

- [ ] L5 `interface Sec184VerificationEntry`

### `src/data/corp/modules/sec48ClassMeetings.ts` (1)

- [ ] L5 `interface Sec48VerificationEntry`

### `src/data/corp/modules/sec97TribunalCall.ts` (1)

- [ ] L5 `interface Sec97VerificationEntry`

### `src/data/specializedRegistry.ts` (1)

- [ ] L12 `interface SpecializedWorkbenchEntry`

### `src/types/careerHub.ts` (1)

- [ ] L134 `type FirmStanding`

### `src/types/clauseChecker.ts` (1)

- [ ] L4 `interface EvidenceSnippet`

### `src/utils/seniorGuide.ts` (1)

- [ ] L13 `interface SeniorStepItem`
