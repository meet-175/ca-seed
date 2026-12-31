import type {
  MeetingResolutionResult,
  MeetingScenario,
  ShadowAttendee,
  VotingMode,
} from '../../types/corp/companyLedger';

export interface VoteTally {
  votesFor: number;
  votesAgainst: number;
  abstentions: number;
  recusedOrExcluded: number;
  isValueWeighted: boolean;
  unitLabel: string;
  majorityRatioPct: number;
  computedResult: MeetingResolutionResult;
}

export const VOTING_MODE_LABELS: Record<VotingMode, { label: string; cite: string }> = {
  show_of_hands: { label: 'Show of Hands', cite: 'Sec. 107 / Board default' },
  poll: { label: 'Poll', cite: 'Sec. 109 (≥1/10 voting power or ≥₹5L paid-up)' },
  postal_ballot: { label: 'Postal Ballot', cite: 'Sec. 110 & Rule 22' },
  e_voting: { label: 'E-Voting', cite: 'Sec. 108 (listed / ≥1,000 members)' },
};

export function tallyVotes(
  scenario: MeetingScenario,
  attendees: ShadowAttendee[],
  selectedMode: VotingMode
): VoteTally {
  if (scenario.voting.thresholdType === 'none') {
    return {
      votesFor: 0,
      votesAgainst: 0,
      abstentions: 0,
      recusedOrExcluded: attendees.length,
      isValueWeighted: false,
      unitLabel: 'N/A',
      majorityRatioPct: 0,
      computedResult: 'not_applicable',
    };
  }

  const isDebtWeighted =
    scenario.meetingTypeId === 'debenture_holders_meeting' ||
    scenario.meetingTypeId === 'creditors_sec230' ||
    scenario.meetingTypeId === 'coc_meeting';
  const isPollShareWeighted =
    !isDebtWeighted &&
    ((selectedMode === 'poll' &&
      (scenario.meetingTypeId === 'agm' ||
        scenario.meetingTypeId === 'class_meeting' ||
        scenario.meetingTypeId === 'buyback_meeting')) ||
      (selectedMode === 'postal_ballot' && scenario.meetingTypeId === 'postal_ballot'));
  const isValueWeighted = isDebtWeighted || isPollShareWeighted;

  let votesFor = 0;
  let votesAgainst = 0;
  let abstentions = 0;
  let recusedOrExcluded = 0;
  let headsFor = 0;
  let headsAgainst = 0;

  for (const att of attendees) {
    if (!att.canVote || att.stance === 'recuse' || att.stance === 'absent' || att.isInterested) {
      recusedOrExcluded += 1;
      continue;
    }
    const weight = isDebtWeighted
      ? Math.round((att.debentureValue ?? 0) / 100000) // ₹ Lakhs
      : isPollShareWeighted
        ? att.sharesHeld ?? 1
        : 1;

    if (att.stance === 'support') {
      votesFor += weight;
      headsFor += 1;
    } else if (att.stance === 'object') {
      votesAgainst += weight;
      headsAgainst += 1;
    } else {
      abstentions += weight;
    }
  }

  const cast = votesFor + votesAgainst;
  const majorityRatioPct = cast > 0 ? Math.round((votesFor / cast) * 100) : 0;

  let computedResult: MeetingResolutionResult = 'failed';
  if (scenario.voting.expectedResult === 'adjourned') {
    computedResult = 'adjourned';
  } else if (scenario.meetingTypeId === 'creditors_sec230') {
    // Sec. 230(6): majority in number AND >= 3/4th in value of creditors present and voting
    computedResult =
      cast > 0 && headsFor > headsAgainst && votesFor >= votesAgainst * 3 ? 'passed' : 'failed';
  } else if (scenario.meetingTypeId === 'coc_meeting') {
    // IBC Sec. 28 / Sec. 30(4): >= 66% voting share for specified matters / plan approval
    computedResult = cast > 0 && votesFor / cast >= 0.66 ? 'passed' : 'failed';
  } else if (scenario.voting.thresholdType === 'special') {
    computedResult = cast > 0 && votesFor >= votesAgainst * 3 ? 'passed' : 'failed';
  } else {
    computedResult = cast > 0 && votesFor > votesAgainst ? 'passed' : 'failed';
  }

  return {
    votesFor,
    votesAgainst,
    abstentions,
    recusedOrExcluded,
    isValueWeighted,
    unitLabel: isDebtWeighted ? '₹ Lakhs' : isPollShareWeighted ? 'Shares' : 'Hands / Votes',
    majorityRatioPct,
    computedResult,
  };
}

export function evaluateVotingRubric(params: {
  scenario: MeetingScenario;
  selectedMode: VotingMode;
  declaredResult: MeetingResolutionResult | null;
}): { score: number; note: string } {
  const { scenario, selectedMode, declaredResult } = params;
  let score = 0;
  const parts: string[] = [];

  if (scenario.voting.thresholdType === 'none') {
    // Trap scenario: voting mode matters less than refusing to declare passed/failed
    if (declaredResult === 'not_applicable') {
      score = 20;
      parts.push('Correctly refused to put an invalid Statutory Meeting to vote.');
    } else if (declaredResult === 'adjourned') {
      score = 8;
      parts.push('Adjourning is better than passing, but the correct outcome is Not Applicable / Refused.');
    } else {
      score = 0;
      parts.push('Critical error: cannot declare an inapplicable Statutory Meeting passed or failed.');
    }
    return { score, note: parts.join(' ') };
  }

  if (selectedMode === scenario.voting.expectedMode) {
    score += 10;
    parts.push(`Correct voting mode (${VOTING_MODE_LABELS[selectedMode].label}).`);
  } else {
    parts.push(
      `Wrong voting mode (${VOTING_MODE_LABELS[selectedMode].label}; expected ${VOTING_MODE_LABELS[scenario.voting.expectedMode].label}).`
    );
  }

  if (declaredResult === scenario.voting.expectedResult) {
    score += 10;
    parts.push(`Correct result declared (${declaredResult}).`);
  } else {
    parts.push(
      `Incorrect result declared (${declaredResult ?? 'none'}; expected ${scenario.voting.expectedResult}).`
    );
  }

  return { score: Math.max(0, Math.min(20, score)), note: parts.join(' ') };
}
