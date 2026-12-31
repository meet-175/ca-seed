import { useCallback, useMemo, useState } from 'react';
import type { MeetingParticipant } from './MeetingRoom';
import {
  type AgendaVoteResult,
  type BoardroomCharacter,
  type BoardroomScenario,
  type BoardroomStance,
  type CharacterRuntimeState,
  type CharacterVoteBreakdown,
  type MeetingPhase,
  PROCEDURAL_ACTIONS_META,
  type ProceduralActionType,
  type QueuedReaction,
  type TranscriptEntry,
  type UseMeetingReturn,
  type VoteChoice,
} from '../../data/boardroom/types';

const STANCE_LADDER: BoardroomStance[] = [
  'hostile',
  'skeptical',
  'neutral',
  'supportive',
];

function clampTrust(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function shiftStance(
  current: BoardroomStance,
  delta: number
): BoardroomStance {
  const idx = STANCE_LADDER.indexOf(current);
  const nextIdx = Math.max(0, Math.min(STANCE_LADDER.length - 1, idx + delta));
  return STANCE_LADDER[nextIdx];
}

function buildInitialCharacterStates(
  characters: BoardroomCharacter[]
): Record<string, CharacterRuntimeState> {
  const states: Record<string, CharacterRuntimeState> = {};
  for (const ch of characters) {
    states[ch.id] = {
      id: ch.id,
      stance: ch.initialStance,
      trust: clampTrust(ch.initialTrust),
      hiddenAgendaRevealed: false,
    };
  }
  return states;
}

function resolveDefaultActionReaction(
  character: BoardroomCharacter,
  action: ProceduralActionType,
  runtime: CharacterRuntimeState
): {
  trustDelta: number;
  stanceShift: number;
  newStance?: BoardroomStance;
  revealsHiddenAgenda: boolean;
  speechLine: string;
} {
  const explicit = character.proceduralReactions?.[action];
  if (explicit) {
    return {
      trustDelta: explicit.trustDelta,
      stanceShift: explicit.stanceShift ?? 0,
      newStance: explicit.newStance,
      revealsHiddenAgenda: Boolean(explicit.revealsHiddenAgenda),
      speechLine: explicit.speechLine,
    };
  }

  if (action === 'adjourn') {
    const cautious =
      runtime.stance === 'supportive' || runtime.stance === 'neutral';
    return {
      trustDelta: cautious ? 2 : -4,
      stanceShift: 0,
      revealsHiddenAgenda: false,
      speechLine: cautious
        ? 'Noted. If statutory records remain incomplete, pausing this meeting avoids an invalid resolution.'
        : 'An adjournment delays commercial timelines, though the motion is recorded on the minutes.',
    };
  }

  if (action === 'demand_poll') {
    return {
      trustDelta: character.voteWeight >= 15 ? 4 : -2,
      stanceShift: 0,
      revealsHiddenAgenda: false,
      speechLine: `Poll noted—our ${character.holdingLabel} holding weight will be recorded formally.`,
    };
  }

  if (action === 'explanatory_statement') {
    const reveal = runtime.stance !== 'supportive';
    return {
      trustDelta: runtime.stance === 'hostile' ? -5 : 3,
      stanceShift: runtime.stance === 'skeptical' ? 1 : 0,
      revealsHiddenAgenda: reveal,
      speechLine: reveal
        ? `Since you pressed for full particulars, let the record reflect our position: ${character.hiddenAgenda}`
        : 'We have no undisclosed interest; our facts match the circulated notice.',
    };
  }

  // point_of_order fallback
  return {
    trustDelta: runtime.stance === 'hostile' ? -4 : 4,
    stanceShift: 0,
    revealsHiddenAgenda: false,
    speechLine:
      runtime.stance === 'hostile'
        ? 'Let the Chair note the point of order briefly and keep us focused on the resolution.'
        : 'Valid procedural point—the Chair should log this check before any vote.',
  };
}

function evaluateCharacterVote(
  character: BoardroomCharacter,
  runtime: CharacterRuntimeState,
  actionsTakenOnItem: ProceduralActionType[]
): VoteChoice {
  const rule = character.voteRule;

  if (rule.mode === 'fixed') {
    return rule.fixedChoice ?? 'abstain';
  }

  if (rule.mode === 'procedural_dependent') {
    if (rule.triggerAction && actionsTakenOnItem.includes(rule.triggerAction)) {
      return rule.actionVoteChoice ?? 'for';
    }
    return rule.defaultChoice ?? 'against';
  }

  if (rule.mode === 'trust_threshold') {
    const supportMin = rule.supportTrustMin ?? 60;
    const opposeMax = rule.opposeTrustMax ?? 35;
    if (runtime.trust >= supportMin) return 'for';
    if (runtime.trust < opposeMax) return 'against';
    return 'abstain';
  }

  // stance_driven
  if (runtime.stance === 'supportive') return 'for';
  if (runtime.stance === 'hostile') return 'against';
  if (runtime.stance === 'neutral' && runtime.trust >= 65) return 'for';
  return rule.defaultChoice ?? 'abstain';
}

function getOrderedSpeakerIds(
  characters: BoardroomCharacter[],
  speakerOrder?: string[]
): string[] {
  if (!speakerOrder || speakerOrder.length === 0) {
    return characters.map((c) => c.id);
  }
  const existing = new Set(characters.map((c) => c.id));
  const seen = new Set<string>();
  const ordered: string[] = [];

  for (const id of speakerOrder) {
    if (existing.has(id) && !seen.has(id)) {
      seen.add(id);
      ordered.push(id);
    }
  }
  for (const ch of characters) {
    if (!seen.has(ch.id)) {
      ordered.push(ch.id);
    }
  }
  return ordered;
}

let entrySeq = 0;
function makeTranscriptId(prefix: string): string {
  entrySeq += 1;
  return `${prefix}-${entrySeq}`;
}

export function useMeeting(scenario: BoardroomScenario): UseMeetingReturn {
  const [currentAgendaIndex, setCurrentAgendaIndex] = useState(0);
  const [phase, setPhase] = useState<MeetingPhase>('ready');
  const [characterStates, setCharacterStates] = useState<
    Record<string, CharacterRuntimeState>
  >(() => buildInitialCharacterStates(scenario.characters));
  const [spokenIds, setSpokenIds] = useState<string[]>([]);
  const [activeSpeakerId, setActiveSpeakerId] = useState<string | null>(null);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const [reactionQueue, setReactionQueue] = useState<QueuedReaction[]>([]);
  const [actionsTakenOnItem, setActionsTakenOnItem] = useState<
    ProceduralActionType[]
  >([]);
  const [pollDemandedOnItem, setPollDemandedOnItem] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [voteResults, setVoteResults] = useState<
    Record<string, AgendaVoteResult>
  >({});

  const currentAgenda = scenario.agendaItems[currentAgendaIndex] ?? null;

  const characterMap = useMemo(() => {
    const map = new Map<string, BoardroomCharacter>();
    for (const ch of scenario.characters) {
      map.set(ch.id, ch);
    }
    return map;
  }, [scenario.characters]);

  const orderedSpeakersForItem = useMemo(() => {
    if (!currentAgenda) return [];
    return getOrderedSpeakerIds(
      scenario.characters,
      currentAgenda.speakerOrder
    );
  }, [scenario.characters, currentAgenda]);

  const remainingSpeakers = useMemo(
    () => orderedSpeakersForItem.filter((id) => !spokenIds.includes(id)),
    [orderedSpeakersForItem, spokenIds]
  );

  const advance = useCallback(() => {
    if (!currentAgenda) return;
    if (
      phase === 'adjourned' ||
      phase === 'finished' ||
      phase === 'voted' ||
      phase === 'item_complete'
    ) {
      return;
    }

    // Step 1: Drain any queued procedural reactions before resuming speaker turns
    if (reactionQueue.length > 0) {
      const [nextReaction, ...rest] = reactionQueue;
      setReactionQueue(rest);
      setActiveSpeakerId(nextReaction.characterId);
      setSpeechText(nextReaction.speechLine);
      setPhase('reacting');
      return;
    }

    // Step 2: Move to next character who hasn't spoken once on this agenda item
    if (remainingSpeakers.length > 0) {
      const nextId = remainingSpeakers[0];
      const speaker = characterMap.get(nextId);
      if (!speaker) return;

      const line =
        speaker.speakingLines[currentAgenda.id] ??
        speaker.fallbackLine ??
        `We note item "${currentAgenda.title}" for the record.`;

      const updatedSpoken = [...spokenIds, nextId];
      setSpokenIds(updatedSpoken);
      setActiveSpeakerId(speaker.id);
      setSpeechText(line);
      setPhase('speaking');
      setTranscript((prev) => [
        ...prev,
        {
          id: makeTranscriptId('spk'),
          agendaItemId: currentAgenda.id,
          agendaTitle: currentAgenda.title,
          kind: 'speaker',
          speakerId: speaker.id,
          speakerName: speaker.name,
          text: line,
        },
      ]);
      return;
    }

    // Step 3: Everyone on the agenda item has spoken once -> ready for vote
    setPhase('item_complete');
  }, [
    currentAgenda,
    phase,
    reactionQueue,
    remainingSpeakers,
    characterMap,
    spokenIds,
  ]);

  const interruptWithAction = useCallback(
    (action: ProceduralActionType) => {
      if (!currentAgenda) return;
      if (phase === 'adjourned' || phase === 'finished' || phase === 'voted') {
        return;
      }

      const meta = PROCEDURAL_ACTIONS_META[action];
      const updatedActions = actionsTakenOnItem.includes(action)
        ? actionsTakenOnItem
        : [...actionsTakenOnItem, action];
      setActionsTakenOnItem(updatedActions);

      if (action === 'demand_poll') {
        setPollDemandedOnItem(true);
      }

      const nextStates: Record<string, CharacterRuntimeState> = {
        ...characterStates,
      };
      const generatedReactions: QueuedReaction[] = [];
      const newEntries: TranscriptEntry[] = [
        {
          id: makeTranscriptId('act'),
          agendaItemId: currentAgenda.id,
          agendaTitle: currentAgenda.title,
          kind: 'player_action',
          action,
          speakerName: 'Auditor / Member',
          text: `${meta.label}: ${meta.description}`,
        },
      ];

      for (const ch of scenario.characters) {
        const prevCharState = nextStates[ch.id] ?? {
          id: ch.id,
          stance: ch.initialStance,
          trust: clampTrust(ch.initialTrust),
          hiddenAgendaRevealed: false,
        };
        const reaction = resolveDefaultActionReaction(ch, action, prevCharState);

        nextStates[ch.id] = {
          id: ch.id,
          trust: clampTrust(prevCharState.trust + reaction.trustDelta),
          stance:
            reaction.newStance ??
            shiftStance(prevCharState.stance, reaction.stanceShift),
          hiddenAgendaRevealed:
            prevCharState.hiddenAgendaRevealed || reaction.revealsHiddenAgenda,
        };

        generatedReactions.push({
          characterId: ch.id,
          characterName: ch.name,
          action,
          speechLine: reaction.speechLine,
        });

        newEntries.push({
          id: makeTranscriptId('rct'),
          agendaItemId: currentAgenda.id,
          agendaTitle: currentAgenda.title,
          kind: 'reaction',
          speakerId: ch.id,
          speakerName: ch.name,
          action,
          text: reaction.speechLine,
        });
      }

      setCharacterStates(nextStates);
      setTranscript((prev) => [...prev, ...newEntries]);

      if (action === 'adjourn') {
        const primary = generatedReactions[0] ?? null;
        setActiveSpeakerId(primary?.characterId ?? null);
        setSpeechText(
          primary?.speechLine ??
            'Motion to adjourn carried; meeting suspended pending compliance records.'
        );
        setReactionQueue([]);
        setPhase('adjourned');
        return;
      }

      if (generatedReactions.length > 0) {
        const [first, ...rest] = generatedReactions;
        setActiveSpeakerId(first.characterId);
        setSpeechText(first.speechLine);
        setReactionQueue(rest);
        setPhase('reacting');
      }
    },
    [
      currentAgenda,
      phase,
      actionsTakenOnItem,
      characterStates,
      scenario.characters,
    ]
  );

  const callVote = useCallback(() => {
    if (!currentAgenda) return;
    if (phase === 'adjourned' || phase === 'finished' || phase === 'voted') {
      return;
    }

    const breakdown: CharacterVoteBreakdown[] = [];
    let forWeight = 0;
    let againstWeight = 0;
    let abstainWeight = 0;

    for (const ch of scenario.characters) {
      const runtime = characterStates[ch.id] ?? {
        id: ch.id,
        stance: ch.initialStance,
        trust: clampTrust(ch.initialTrust),
        hiddenAgendaRevealed: false,
      };
      const choice = evaluateCharacterVote(ch, runtime, actionsTakenOnItem);
      const weightApplied = pollDemandedOnItem ? ch.voteWeight : 1;

      if (choice === 'for') forWeight += weightApplied;
      else if (choice === 'against') againstWeight += weightApplied;
      else abstainWeight += weightApplied;

      breakdown.push({
        characterId: ch.id,
        name: ch.name,
        role: ch.role,
        choice,
        weightApplied,
        rationale: ch.voteRule.rationale,
      });
    }

    const castTotal = forWeight + againstWeight;
    const forPercentageOfCast =
      castTotal > 0 ? Number(((forWeight / castTotal) * 100).toFixed(2)) : 0;

    const requiredPct =
      currentAgenda.passThresholdPct ??
      (currentAgenda.resolutionType === 'special' ? 75 : 50.01);
    const passed = castTotal > 0 && forPercentageOfCast >= requiredPct;

    const result: AgendaVoteResult = {
      agendaItemId: currentAgenda.id,
      usedPollWeight: pollDemandedOnItem,
      forWeight: Number(forWeight.toFixed(2)),
      againstWeight: Number(againstWeight.toFixed(2)),
      abstainWeight: Number(abstainWeight.toFixed(2)),
      forPercentageOfCast,
      passed,
      breakdown,
    };

    setVoteResults((prev) => ({ ...prev, [currentAgenda.id]: result }));
    setReactionQueue([]);
    setActiveSpeakerId(scenario.chairId ?? scenario.characters[0]?.id ?? null);
    setSpeechText(
      `Resolution ${passed ? 'CARRIED' : 'DEFEATED'} (${
        pollDemandedOnItem ? 'Poll Weight' : 'Show of Hands'
      }: ${forWeight.toFixed(1)} For vs ${againstWeight.toFixed(1)} Against; ${forPercentageOfCast}% of valid votes cast).`
    );
    setPhase('voted');
    setTranscript((prev) => [
      ...prev,
      {
        id: makeTranscriptId('vote'),
        agendaItemId: currentAgenda.id,
        agendaTitle: currentAgenda.title,
        kind: 'vote',
        text: `Vote recorded (${
          pollDemandedOnItem ? 'Poll' : 'Show of Hands'
        }): ${result.passed ? 'Passed' : 'Not Passed'} (${forPercentageOfCast}% For).`,
      },
    ]);
  }, [
    currentAgenda,
    phase,
    scenario.characters,
    scenario.chairId,
    characterStates,
    actionsTakenOnItem,
    pollDemandedOnItem,
  ]);

  const nextAgendaItem = useCallback(() => {
    if (phase === 'adjourned' || phase === 'finished') return;

    const nextIdx = currentAgendaIndex + 1;
    if (nextIdx >= scenario.agendaItems.length) {
      setPhase('finished');
      setReactionQueue([]);
      setSpeechText('All agenda items concluded.');
      return;
    }

    setCurrentAgendaIndex(nextIdx);
    setSpokenIds([]);
    setReactionQueue([]);
    setActionsTakenOnItem([]);
    setPollDemandedOnItem(false);
    setActiveSpeakerId(null);
    setSpeechText(null);
    setPhase('ready');
  }, [phase, currentAgendaIndex, scenario.agendaItems.length]);

  const resetMeeting = useCallback(() => {
    setCurrentAgendaIndex(0);
    setPhase('ready');
    setCharacterStates(buildInitialCharacterStates(scenario.characters));
    setSpokenIds([]);
    setActiveSpeakerId(null);
    setSpeechText(null);
    setReactionQueue([]);
    setActionsTakenOnItem([]);
    setPollDemandedOnItem(false);
    setTranscript([]);
    setVoteResults({});
  }, [scenario.characters]);

  const meetingParticipants: MeetingParticipant[] = useMemo(
    () =>
      scenario.characters.map((ch) => {
        const runtime = characterStates[ch.id];
        return {
          id: ch.id,
          name: ch.name,
          role: `${ch.role} · ${ch.holdingLabel}`,
          variant: ch.variant,
          tone:
            runtime?.stance === 'hostile'
              ? 'rose'
              : runtime?.stance === 'skeptical'
                ? 'amber'
                : ch.tone ?? 'navy',
          agmSection: ch.agmSection,
          agmRow: ch.agmRow,
          statement: currentAgenda
            ? ch.speakingLines[currentAgenda.id] ?? ch.fallbackLine
            : undefined,
        };
      }),
    [scenario.characters, characterStates, currentAgenda]
  );

  const availableActions = useMemo(() => {
    const allowed =
      currentAgenda?.allowedActions ??
      ([
        'point_of_order',
        'demand_poll',
        'explanatory_statement',
        'adjourn',
      ] as ProceduralActionType[]);
    return allowed.map((t) => PROCEDURAL_ACTIONS_META[t]);
  }, [currentAgenda]);

  const canAdvance =
    Boolean(currentAgenda) &&
    phase !== 'adjourned' &&
    phase !== 'finished' &&
    phase !== 'voted' &&
    phase !== 'item_complete' &&
    (reactionQueue.length > 0 || remainingSpeakers.length > 0);

  const canCallVote =
    Boolean(currentAgenda) &&
    phase !== 'adjourned' &&
    phase !== 'finished' &&
    phase !== 'voted' &&
    (phase === 'item_complete' || remainingSpeakers.length === 0);

  const canMoveNextAgenda =
    phase === 'voted' ||
    (Boolean(currentAgenda) &&
      currentAgenda?.resolutionType === 'discussion' &&
      remainingSpeakers.length === 0 &&
      reactionQueue.length === 0 &&
      phase !== 'adjourned' &&
      phase !== 'finished');

  return {
    scenario,
    currentAgendaIndex,
    currentAgenda,
    phase,
    activeSpeakerId,
    speechText,
    characterStates,
    meetingParticipants,
    speakersRemainingCount: remainingSpeakers.length,
    speakersTotalCount: orderedSpeakersForItem.length,
    pollDemandedOnItem,
    actionsTakenOnItem,
    transcript,
    voteResults,
    currentVoteResult: currentAgenda ? voteResults[currentAgenda.id] ?? null : null,
    availableActions,
    canAdvance,
    canCallVote,
    canMoveNextAgenda,
    advance,
    interruptWithAction,
    callVote,
    nextAgendaItem,
    resetMeeting,
  };
}

export default useMeeting;
