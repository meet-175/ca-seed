import type {
  MeetingLayoutMode,
  MeetingParticipant,
} from '../../components/boardroom/MeetingRoom';
import type {
  SilhouetteTone,
  SilhouetteVariant,
} from '../../components/boardroom/Silhouette';

export type BoardroomStance = 'supportive' | 'neutral' | 'skeptical' | 'hostile';

export type ProceduralActionType =
  | 'point_of_order'
  | 'demand_poll'
  | 'explanatory_statement'
  | 'adjourn';

export type VoteChoice = 'for' | 'against' | 'abstain';

export interface ProceduralReaction {
  /** Relative step shift in stance (-1 more opposed, +1 more supportive). */
  stanceShift?: number;
  /** Optional explicit override stance after this interruption. */
  newStance?: BoardroomStance;
  /** Trust change applied to the character's trust meter (clamped 0..100). */
  trustDelta: number;
  /** In-character spoken response shown in the seat speech bubble. */
  speechLine: string;
  /** Whether this interruption exposes the character's hidden agenda to the player. */
  revealsHiddenAgenda?: boolean;
}

export interface VoteRule {
  mode: 'fixed' | 'trust_threshold' | 'procedural_dependent' | 'stance_driven';
  /** Used when mode === 'fixed'. */
  fixedChoice?: VoteChoice;
  /** Minimum trust (0..100) to vote 'for' when mode === 'trust_threshold'. */
  supportTrustMin?: number;
  /** Trust strictly below this triggers 'against'; between opposeTrustMax and supportTrustMin -> 'abstain'. */
  opposeTrustMax?: number;
  /** Procedural action that changes this character's vote on the current item. */
  triggerAction?: ProceduralActionType;
  /** Choice cast if triggerAction was raised during the current agenda item. */
  actionVoteChoice?: VoteChoice;
  /** Fallback vote if triggerAction was not raised (or baseline default). */
  defaultChoice?: VoteChoice;
  /** Short explanation displayed when vote tally is resolved. */
  rationale: string;
}

export interface BoardroomCharacter {
  id: string;
  name: string;
  role: string;
  variant?: SilhouetteVariant;
  tone?: SilhouetteTone;
  agmSection?: 'dais' | 'floor';
  agmRow?: number;
  /** Distinguishes equity holders (AGM/Board) from creditors/lenders (CoC/debt meetings). */
  holdingKind: 'shareholding' | 'debt';
  /** Numeric shareholding (% or shares) or debt exposure amount. */
  holdingValue: number;
  /** Formatted display value (e.g., "18.5% equity" or "Rs 145.00 Cr debt"). */
  holdingLabel: string;
  /** Voting weight used when a poll or weighted vote is demanded. */
  voteWeight: number;
  initialStance: BoardroomStance;
  hiddenAgenda: string;
  /** Trust score in the player (0..100). */
  initialTrust: number;
  /** Exactly one prepared line per agenda item ID. */
  speakingLines: Record<string, string>;
  /** Optional fallback if an agenda item ID is missing from speakingLines. */
  fallbackLine?: string;
  /** Deterministic character reactions keyed by procedural action. */
  proceduralReactions?: Partial<Record<ProceduralActionType, ProceduralReaction>>;
  /** Rule determining how the character votes at the end of an agenda item. */
  voteRule: VoteRule;
}

export interface AgendaItem {
  id: string;
  order: number;
  title: string;
  resolutionType: 'ordinary' | 'special' | 'procedural' | 'discussion';
  /** Required % of valid votes cast ('for' vs 'for + against'); defaults to >50 ordinary, >=75 special. */
  passThresholdPct?: number;
  summary: string;
  statutoryReference?: string;
  /** Optional explicit order of character IDs to speak on this agenda item. */
  speakerOrder?: string[];
  /** Optional subset of procedural actions permitted on this item (defaults to all 4). */
  allowedActions?: ProceduralActionType[];
}

export interface BoardroomScenario {
  id: string;
  title: string;
  subtitle?: string;
  layout: MeetingLayoutMode;
  entityName: string;
  chairId?: string;
  characters: BoardroomCharacter[];
  agendaItems: AgendaItem[];
}

export interface CharacterRuntimeState {
  id: string;
  stance: BoardroomStance;
  trust: number;
  hiddenAgendaRevealed: boolean;
}

export interface QueuedReaction {
  characterId: string;
  characterName: string;
  action: ProceduralActionType;
  speechLine: string;
}

export interface TranscriptEntry {
  id: string;
  agendaItemId: string;
  agendaTitle: string;
  kind: 'speaker' | 'player_action' | 'reaction' | 'vote' | 'system';
  speakerId?: string;
  speakerName?: string;
  action?: ProceduralActionType;
  text: string;
}

export interface CharacterVoteBreakdown {
  characterId: string;
  name: string;
  role: string;
  choice: VoteChoice;
  weightApplied: number;
  rationale: string;
}

export interface AgendaVoteResult {
  agendaItemId: string;
  usedPollWeight: boolean;
  forWeight: number;
  againstWeight: number;
  abstainWeight: number;
  forPercentageOfCast: number;
  passed: boolean;
  breakdown: CharacterVoteBreakdown[];
}

export type MeetingPhase =
  | 'ready'
  | 'speaking'
  | 'reacting'
  | 'item_complete'
  | 'voted'
  | 'adjourned'
  | 'finished';

export interface ProceduralActionMeta {
  type: ProceduralActionType;
  label: string;
  shortLabel: string;
  description: string;
}

export const PROCEDURAL_ACTIONS_META: Record<
  ProceduralActionType,
  ProceduralActionMeta
> = {
  point_of_order: {
    type: 'point_of_order',
    label: 'Raise Point of Order',
    shortLabel: 'Point of Order',
    description:
      'Challenge procedural irregularity, lack of quorum/notice, or breach of meeting rules.',
  },
  demand_poll: {
    type: 'demand_poll',
    label: 'Demand a Poll',
    shortLabel: 'Demand Poll',
    description:
      'Switch resolution voting from show of hands (1 per person) to weighted shareholding/debt poll.',
  },
  explanatory_statement: {
    type: 'explanatory_statement',
    label: 'Ask for Explanatory Statement',
    shortLabel: 'Explanatory Statement',
    description:
      'Require disclosure of material facts, director/promoter interest, and rationale behind special business.',
  },
  adjourn: {
    type: 'adjourn',
    label: 'Move to Adjourn',
    shortLabel: 'Adjourn',
    description:
      'Suspend deliberation on the remaining agenda pending statutory compliance or absent records.',
  },
};

export interface UseMeetingReturn {
  scenario: BoardroomScenario;
  currentAgendaIndex: number;
  currentAgenda: AgendaItem | null;
  phase: MeetingPhase;
  activeSpeakerId: string | null;
  speechText: string | null;
  characterStates: Record<string, CharacterRuntimeState>;
  meetingParticipants: MeetingParticipant[];
  speakersRemainingCount: number;
  speakersTotalCount: number;
  pollDemandedOnItem: boolean;
  actionsTakenOnItem: ProceduralActionType[];
  transcript: TranscriptEntry[];
  voteResults: Record<string, AgendaVoteResult>;
  currentVoteResult: AgendaVoteResult | null;
  availableActions: ProceduralActionMeta[];
  canAdvance: boolean;
  canCallVote: boolean;
  canMoveNextAgenda: boolean;
  advance: () => void;
  interruptWithAction: (action: ProceduralActionType) => void;
  callVote: () => void;
  nextAgendaItem: () => void;
  resetMeeting: () => void;
}
