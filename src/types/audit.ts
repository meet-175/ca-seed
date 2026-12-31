export type Sa200Requirement =
  | 'Objective'
  | 'Skepticism'
  | 'Judgment'
  | 'Compliance'
  | 'Assurance Limit'
  | 'Ethics'
  | 'Responsibility Split';

export type ThemeId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type PressureLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export type JudgmentRationale =
  | 'Evidence gap'
  | 'Estimate'
  | 'Related party'
  | 'Substance over form';

export type ActionQuality = 'optimal' | 'partial' | 'violation';

export type CharacterId =
  | 'meera-eqcr'
  | 'ravi-partner'
  | 'arjun-manager'
  | 'promoter-md'
  | 'corporate-cfo'
  | 'board-chair';

export interface AuditCharacter {
  id: CharacterId;
  name: string;
  title: string;
  group: 'firm' | 'client';
  location: string;
  portraitUrl?: string;
  objectPosition?: string;
  initials: string;
  signatureTrait: string;
  sa200Role: string;
  bio: string;
  openingLine: string;
}

export interface ReflexStepOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface ActionOption {
  id: string;
  label: string;
  quality: ActionQuality;
  pillarLabel: string;
  pillarDelta: number;
  complianceDelta: number;
  reviewerNote: string;
  speakerReaction: string;
  shadowPreview: string;
  fatigueTemptationTag?: string;
  isSaSkip?: boolean;
  isUnethicalOrGuarantee?: boolean;
  unlocksJustifiedDeparture?: boolean;
}

export interface AuditScenario {
  id: string;
  code: string;
  day: number;
  order: number;
  theme: ThemeId;
  themeTitle: string;
  themeSubtitle: string;
  clientName: string;
  industry: string;
  city: string;
  speakerName: string;
  speakerRole: string;
  speakerCharacterId: CharacterId;
  speakerStance: string;
  claimQuote: string;
  engagementContext: string;
  managerBriefing: string;
  partnerNudge?: string;
  pressureLevel: PressureLevel;
  pressureSource: string;
  isFatigueTrapActive: boolean;
  requiresJudgmentJournal: boolean;
  validJudgmentRationales?: JudgmentRationale[];
  judgmentPrompt?: string;
  judgmentExplanation?: string;
  reflex: {
    step1ClaimOptions: ReflexStepOption[];
    step2ExpectedRequirements: Sa200Requirement[];
    step2Explanation: string;
    step3PressureOptions: ReflexStepOption[];
    step4ConsequenceOptions: ReflexStepOption[];
  };
  actions: ActionOption[];
  recurringLesson: string;
}

export interface ReflexSelection {
  step1Id: string | null;
  step2Req: Sa200Requirement | null;
  step3Id: string | null;
  step4Id: string | null;
  locked: boolean;
  correctCount: number;
  details: {
    step1Correct: boolean;
    step2Correct: boolean;
    step3Correct: boolean;
    step4Correct: boolean;
  };
}

export interface ScenarioRecord {
  scenarioId: string;
  code: string;
  day: number;
  theme: ThemeId;
  clientName: string;
  industry: string;
  speakerName: string;
  speakerRole: string;
  speakerCharacterId: CharacterId;
  speakerReaction: string;
  reflexCorrectCount: number;
  selectedRequirement: Sa200Requirement;
  actionId: string;
  actionLabel: string;
  actionQuality: ActionQuality;
  firstAttemptQuality: ActionQuality;
  remediated: boolean;
  judgmentRationale?: JudgmentRationale;
  judgmentRationaleCorrect?: boolean;
  pressureLevel: PressureLevel;
  resistedCriticalPressure: boolean;
  inconsistencyWarning?: string;
  reviewerNote: string;
  pillarDeltaText: string;
  multiplierApplied: number;
  pointsEarned: number;
  isSaSkip: boolean;
  isUnethicalOrGuarantee: boolean;
  unlockedJustifiedDeparture: boolean;
}

export interface CompassKeyStatus {
  id: ThemeId;
  name: string;
  shortLabel: string;
  angleDeg: number;
  requiredCount: number;
  completedCount: number;
  earned: boolean;
  lesson: string;
}

export interface BadgeStatus {
  id: string;
  name: string;
  description: string;
  isSubBadge?: boolean;
  earned: boolean;
  statusText: string;
}

export interface GameState {
  phase: 'briefing' | 'playing' | 'won' | 'lost';
  loseReason?: string;
  currentScenarioIndex: number;
  compliance: number;
  consistency: number;
  streak: number;
  maxStreak: number;
  unethicalOrGuaranteeCount: number;
  saSkipCount: number;
  inconsistencyCount: number;
  pillarScores: Record<'Skepticism' | 'Judgment' | 'Compliance' | 'Assurance' | 'Ethics', number>;
  records: ScenarioRecord[];
  elapsedSeconds: number;
}

export interface ScoreBreakdown {
  reflexPoints: number;
  themeAPoints: number;
  themeBPoints: number;
  themeCPoints: number;
  themeDPoints: number;
  themeEPoints: number;
  finalGatePoints: number;
  timeBonus: number;
  baseSubtotal: number;
  consistencyBonus: number;
  totalScore: number;
  averageMultiplier: number;
}

export type ActiveTab = 'desk' | 'team' | 'keys' | 'journal' | 'map';
