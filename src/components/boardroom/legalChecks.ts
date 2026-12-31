import type { BoardroomCharacter, VoteChoice } from '../../data/boardroom/types';

export type MeetingVoteRuleType =
  | 'simple_majority'
  | 'special_resolution'
  | 'creditors_value_and_number'
  | 'debenture_value_and_number'
  | 'coc_voting_share'
  | 'poll_weights';

export type VoteDenominatorBasis =
  | 'cast_excluding_abstain'
  | 'total_present'
  | 'total_entitled';

export interface VotingThresholdConfig {
  ruleType: MeetingVoteRuleType;
  /** Human-readable title of the governing voting rule. */
  ruleLabel: string;
  /** Statutory or rule citation; uncertain limits must include VERIFY. */
  statutoryReference: string;
  /** Which denominator applies when calculating pass percentages. */
  denominatorBasis?: VoteDenominatorBasis;
  /** Total entitled voting weight in the full class/CoC if different from attendees present. */
  totalEntitledWeight?: number;
  /** Total entitled headcount if denominatorBasis === 'total_entitled'. */
  totalEntitledCount?: number;
  /** Case-supplied percentage threshold for special resolutions (e.g., 75). */
  specialThresholdPct?: number;
  /** Case-supplied minimum headcount % for dual creditor/debenture tests (e.g., 50.01). */
  numberMajorityPct?: number;
  /** Case-supplied minimum value % for dual creditor/debenture tests (e.g., 75). */
  valueThresholdPct?: number;
  /** Case-supplied voting share % for Committee of Creditors decisions (e.g., 51 or 66). */
  cocThresholdPct?: number;
  /** For poll_weights, optionally enforce special-resolution threshold instead of >50%. */
  pollThresholdPct?: number;
  /** Require strictly greater than 50% rather than >= 50%. */
  strictMajority?: boolean;
}

export interface LegalValidityInput {
  quorumMet: boolean;
  quorumNote?: string;
  properNoticeGiven: boolean;
  noticeNote?: string;
  requiresExplanatoryStatement?: boolean;
  explanatoryStatementProvided: boolean;
  explanatoryNote?: string;
  pollProperlyConducted?: boolean;
  pollDefectNote?: string;
  conflictedRelatedPartyVoted?: boolean;
  conflictedRelatedPartyVoids?: boolean;
  relatedPartyConflictNote?: string;
}

export type LegalValidityVerdict = 'valid' | 'void' | 'challengeable';

export interface LegalValidityAssessment {
  verdict: LegalValidityVerdict;
  headline: string;
  reasons: string[];
  statutoryBasis: string[];
}

export interface CharacterVoteCardData {
  characterId: string;
  name: string;
  role: string;
  holdingLabel: string;
  vote: VoteChoice;
  /** Friendly UI vote label mapped to Yes / No / Abstain. */
  voteDisplay: 'Yes' | 'No' | 'Abstain';
  weightApplied: number;
  reason: string;
  variant?: BoardroomCharacter['variant'];
  tone?: BoardroomCharacter['tone'];
}

export interface RuleMetricCheck {
  id: string;
  criterionLabel: string;
  requiredLabel: string;
  actualLabel: string;
  passed: boolean;
}

export interface ComputedMeetingVoteResult {
  ruleType: MeetingVoteRuleType;
  ruleLabel: string;
  statutoryReference: string;
  passed: boolean;
  yesCount: number;
  noCount: number;
  abstainCount: number;
  totalAttendees: number;
  yesWeight: number;
  noWeight: number;
  abstainWeight: number;
  totalAttendeeWeight: number;
  denominatorCount: number;
  denominatorWeight: number;
  yesCountPct: number;
  noCountPct: number;
  yesWeightPct: number;
  noWeightPct: number;
  checks: RuleMetricCheck[];
  voteCards: CharacterVoteCardData[];
  legalValidity: LegalValidityAssessment;
}

export function mapVoteToDisplay(vote: VoteChoice): 'Yes' | 'No' | 'Abstain' {
  if (vote === 'for') return 'Yes';
  if (vote === 'against') return 'No';
  return 'Abstain';
}

function round2(n: number): number {
  return Number(n.toFixed(2));
}

function getDenominatorValues(
  basis: VoteDenominatorBasis,
  yesCount: number,
  noCount: number,
  totalAttendees: number,
  yesWeight: number,
  noWeight: number,
  totalAttendeeWeight: number,
  config: VotingThresholdConfig
): { countDenom: number; weightDenom: number } {
  if (basis === 'total_entitled') {
    return {
      countDenom: config.totalEntitledCount ?? totalAttendees,
      weightDenom: config.totalEntitledWeight ?? totalAttendeeWeight,
    };
  }
  if (basis === 'total_present') {
    return {
      countDenom: totalAttendees,
      weightDenom: totalAttendeeWeight,
    };
  }
  return {
    countDenom: yesCount + noCount,
    weightDenom: yesWeight + noWeight,
  };
}

export function evaluateLegalValidity(
  thresholdPassed: boolean,
  legalInput: LegalValidityInput,
  thresholdConfig: VotingThresholdConfig
): LegalValidityAssessment {
  const voidReasons: string[] = [];
  const challengeReasons: string[] = [];
  const complianceNotes: string[] = [];
  const statutoryBasis: string[] = [thresholdConfig.statutoryReference];

  if (!legalInput.quorumMet) {
    voidReasons.push(
      legalInput.quorumNote ??
        'Required statutory quorum was not present at the commencement/voting of the meeting; proceedings lack legal authority.'
    );
  } else if (legalInput.quorumNote) {
    complianceNotes.push(legalInput.quorumNote);
  }

  if (!thresholdPassed) {
    voidReasons.push(
      `Resolution failed to meet the required voting threshold under ${thresholdConfig.ruleLabel} (VERIFY statutory percentage in case file).`
    );
  }

  if (
    legalInput.conflictedRelatedPartyVoted &&
    legalInput.conflictedRelatedPartyVoids
  ) {
    voidReasons.push(
      legalInput.relatedPartyConflictNote ??
        'A statutorily interested/disqualified party participated and voted where barred, rendering the resolution void.'
    );
  } else if (legalInput.conflictedRelatedPartyVoted) {
    challengeReasons.push(
      legalInput.relatedPartyConflictNote ??
        'A conflicted or related party voted on this resolution, exposing the outcome to statutory challenge or Tribunal scrutiny.'
    );
  }

  if (!legalInput.properNoticeGiven) {
    challengeReasons.push(
      legalInput.noticeNote ??
        'Notice period or circulation defect exists (VERIFY mandatory clear days); resolution is challengeable by non-consenting members.'
    );
  }

  if (
    legalInput.requiresExplanatoryStatement &&
    !legalInput.explanatoryStatementProvided
  ) {
    challengeReasons.push(
      legalInput.explanatoryNote ??
        'Mandatory explanatory statement disclosing material facts and director/promoter interest was omitted or incomplete (VERIFY Sec. 102).'
    );
  }

  if (legalInput.pollProperlyConducted === false) {
    challengeReasons.push(
      legalInput.pollDefectNote ??
        'A valid demand for poll was refused or miscounted by the Chair (VERIFY Sec. 109), making the declared show-of-hands result challengeable.'
    );
  }

  if (voidReasons.length > 0) {
    return {
      verdict: 'void',
      headline: 'Legally Void — Resolution Cannot Take Effect',
      reasons: [...voidReasons, ...challengeReasons],
      statutoryBasis,
    };
  }

  if (challengeReasons.length > 0) {
    return {
      verdict: 'challengeable',
      headline: 'Passed on Numbers, but Legally Challengeable',
      reasons: challengeReasons,
      statutoryBasis,
    };
  }

  return {
    verdict: 'valid',
    headline: 'Legally Valid & Duly Carried',
    reasons:
      complianceNotes.length > 0
        ? complianceNotes
        : [
            'Quorum, notice, disclosure requirements, and voting thresholds are satisfied based on case records.',
          ],
    statutoryBasis,
  };
}

export function computeMeetingVoteResult(
  characters: BoardroomCharacter[],
  votesByCharacterId: Record<string, VoteChoice>,
  reasonsByCharacterId: Record<string, string>,
  thresholdConfig: VotingThresholdConfig,
  legalInput: LegalValidityInput
): ComputedMeetingVoteResult {
  const usesWeight =
    thresholdConfig.ruleType === 'poll_weights' ||
    thresholdConfig.ruleType === 'coc_voting_share' ||
    thresholdConfig.ruleType === 'creditors_value_and_number' ||
    thresholdConfig.ruleType === 'debenture_value_and_number';

  let yesCount = 0;
  let noCount = 0;
  let abstainCount = 0;
  let yesWeight = 0;
  let noWeight = 0;
  let abstainWeight = 0;

  const voteCards: CharacterVoteCardData[] = characters.map((ch) => {
    const vote = votesByCharacterId[ch.id] ?? 'abstain';
    const rawWeight =
      thresholdConfig.ruleType === 'creditors_value_and_number' ||
      thresholdConfig.ruleType === 'debenture_value_and_number'
        ? ch.holdingValue || ch.voteWeight
        : usesWeight
          ? ch.voteWeight
          : 1;

    if (vote === 'for') {
      yesCount += 1;
      yesWeight += rawWeight;
    } else if (vote === 'against') {
      noCount += 1;
      noWeight += rawWeight;
    } else {
      abstainCount += 1;
      abstainWeight += rawWeight;
    }

    return {
      characterId: ch.id,
      name: ch.name,
      role: ch.role,
      holdingLabel: ch.holdingLabel,
      vote,
      voteDisplay: mapVoteToDisplay(vote),
      weightApplied: round2(rawWeight),
      reason: reasonsByCharacterId[ch.id] ?? ch.voteRule.rationale,
      variant: ch.variant,
      tone: ch.tone,
    };
  });

  const totalAttendees = characters.length;
  const totalAttendeeWeight = round2(yesWeight + noWeight + abstainWeight);
  const basis: VoteDenominatorBasis =
    thresholdConfig.denominatorBasis ??
    (thresholdConfig.ruleType === 'coc_voting_share'
      ? 'total_entitled'
      : 'cast_excluding_abstain');

  const { countDenom, weightDenom } = getDenominatorValues(
    basis,
    yesCount,
    noCount,
    totalAttendees,
    yesWeight,
    noWeight,
    totalAttendeeWeight,
    thresholdConfig
  );

  const yesCountPct = countDenom > 0 ? round2((yesCount / countDenom) * 100) : 0;
  const noCountPct = countDenom > 0 ? round2((noCount / countDenom) * 100) : 0;
  const yesWeightPct =
    weightDenom > 0 ? round2((yesWeight / weightDenom) * 100) : 0;
  const noWeightPct =
    weightDenom > 0 ? round2((noWeight / weightDenom) * 100) : 0;

  const checks: RuleMetricCheck[] = [];
  let passed = false;

  if (thresholdConfig.ruleType === 'simple_majority') {
    const strict = thresholdConfig.strictMajority ?? true;
    const minPct = strict ? 50 : 50;
    const countPassed = strict
      ? countDenom > 0 && yesCount > noCount && yesCountPct > minPct
      : countDenom > 0 && yesCountPct >= minPct;

    checks.push({
      id: 'chk-simple-majority',
      criterionLabel: 'Simple Majority (Headcount VERIFY)',
      requiredLabel: strict ? '> 50.00% of valid votes (Yes > No)' : '>= 50.00% VERIFY',
      actualLabel: `${yesCountPct.toFixed(2)}% (${yesCount} Yes vs ${noCount} No)`,
      passed: countPassed,
    });
    passed = countPassed;
  } else if (thresholdConfig.ruleType === 'special_resolution') {
    const reqPct = thresholdConfig.specialThresholdPct ?? 75;
    const srPassed = countDenom > 0 && yesCountPct >= reqPct;
    checks.push({
      id: 'chk-special-resolution',
      criterionLabel: 'Special Resolution Threshold (VERIFY)',
      requiredLabel: `>= ${reqPct.toFixed(2)}% of valid votes cast (VERIFY)`,
      actualLabel: `${yesCountPct.toFixed(2)}% (${yesCount} Yes / ${countDenom} valid)`,
      passed: srPassed,
    });
    passed = srPassed;
  } else if (thresholdConfig.ruleType === 'poll_weights') {
    const reqPct = thresholdConfig.pollThresholdPct ?? 50.01;
    const isStrictHalf = thresholdConfig.pollThresholdPct === undefined;
    const pollPassed = isStrictHalf
      ? weightDenom > 0 && yesWeight > noWeight
      : weightDenom > 0 && yesWeightPct >= reqPct;
    checks.push({
      id: 'chk-poll-weights',
      criterionLabel: 'Poll Weighted Vote Test (VERIFY)',
      requiredLabel: isStrictHalf
        ? '> 50.00% of valid poll weight (VERIFY)'
        : `>= ${reqPct.toFixed(2)}% of valid poll weight (VERIFY)`,
      actualLabel: `${yesWeightPct.toFixed(2)}% (${round2(yesWeight)} vs ${round2(noWeight)})`,
      passed: pollPassed,
    });
    passed = pollPassed;
  } else if (thresholdConfig.ruleType === 'coc_voting_share') {
    const reqPct = thresholdConfig.cocThresholdPct ?? 66;
    const cocPassed = weightDenom > 0 && yesWeightPct >= reqPct;
    checks.push({
      id: 'chk-coc-share',
      criterionLabel: 'Committee of Creditors Voting Share (VERIFY)',
      requiredLabel: `>= ${reqPct.toFixed(2)}% of financial creditor voting share (VERIFY)`,
      actualLabel: `${yesWeightPct.toFixed(2)}% (${round2(yesWeight)} / ${round2(weightDenom)})`,
      passed: cocPassed,
    });
    passed = cocPassed;
  } else {
    // Dual test: creditors_value_and_number or debenture_value_and_number
    const numberReq = thresholdConfig.numberMajorityPct ?? 50.01;
    const valueReq = thresholdConfig.valueThresholdPct ?? 75;
    const isStrictNumHalf = thresholdConfig.numberMajorityPct === undefined;
    const numPassed = isStrictNumHalf
      ? countDenom > 0 && yesCount > noCount
      : countDenom > 0 && yesCountPct >= numberReq;
    const valPassed = weightDenom > 0 && yesWeightPct >= valueReq;
    const labelPrefix =
      thresholdConfig.ruleType === 'debenture_value_and_number'
        ? 'Debenture Holders'
        : 'Creditors';

    checks.push(
      {
        id: 'chk-dual-number',
        criterionLabel: `${labelPrefix} — Majority in Number (VERIFY)`,
        requiredLabel: isStrictNumHalf
          ? '> 50.00% headcount (VERIFY)'
          : `>= ${numberReq.toFixed(2)}% headcount (VERIFY)`,
        actualLabel: `${yesCountPct.toFixed(2)}% (${yesCount} of ${countDenom})`,
        passed: numPassed,
      },
      {
        id: 'chk-dual-value',
        criterionLabel: `${labelPrefix} — Threshold in Value (VERIFY)`,
        requiredLabel: `>= ${valueReq.toFixed(2)}% of value (VERIFY)`,
        actualLabel: `${yesWeightPct.toFixed(2)}% (${round2(yesWeight)} / ${round2(weightDenom)})`,
        passed: valPassed,
      }
    );
    passed = numPassed && valPassed;
  }

  const legalValidity = evaluateLegalValidity(
    passed,
    legalInput,
    thresholdConfig
  );

  return {
    ruleType: thresholdConfig.ruleType,
    ruleLabel: thresholdConfig.ruleLabel,
    statutoryReference: thresholdConfig.statutoryReference,
    passed,
    yesCount,
    noCount,
    abstainCount,
    totalAttendees,
    yesWeight: round2(yesWeight),
    noWeight: round2(noWeight),
    abstainWeight: round2(abstainWeight),
    totalAttendeeWeight,
    denominatorCount: round2(countDenom),
    denominatorWeight: round2(weightDenom),
    yesCountPct,
    noCountPct,
    yesWeightPct,
    noWeightPct,
    checks,
    voteCards,
    legalValidity,
  };
}
