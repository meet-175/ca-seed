import type { CommitteeTypeId } from '../../data/corp/committeeCatalogue';

export interface FrequencyValidationInput {
  committeeTypeId: CommitteeTypeId;
  entityType: 'private' | 'listed' | 'unlisted-public';
  lodrOverlayActive: boolean;
  meetingsThisYear: number;
  maxGapDaysObserved: number | null;
}

export interface FrequencyValidationResult {
  requiredPerYear: number | null;
  maxGapDaysAllowed: number | null;
  meetingsThisYear: number;
  maxGapDaysObserved: number | null;
  frequencyBreached: boolean;
  gapBreached: boolean;
  compliant: boolean;
  ruleSource: string;
  headline: string;
  detail: string;
}

/**
 * Validates annual meeting frequency and maximum inter-meeting gap.
 * - Listed entities (LODR overlay active): AC 4/yr ≤120d; NRC 1/yr; SRC 1/yr; RMC 2/yr ≤180d.
 * - Unlisted entities: Companies Act silent — governed by Board Terms of Reference (Schedule IV ID meeting: 1/yr).
 */
export function validateCommitteeFrequency(
  input: FrequencyValidationInput
): FrequencyValidationResult {
  const {
    committeeTypeId,
    entityType,
    lodrOverlayActive,
    meetingsThisYear,
    maxGapDaysObserved,
  } = input;

  const isListed = entityType === 'listed' && lodrOverlayActive;

  let requiredPerYear: number | null = null;
  let maxGapDaysAllowed: number | null = null;
  let ruleSource = 'No statutory requirement (Board Terms of Reference)';

  if (committeeTypeId === 'id_separate_meeting') {
    requiredPerYear = 1;
    ruleSource = 'Schedule IV, Clause VII';
  } else if (committeeTypeId === 'rmc_lodr') {
    requiredPerYear = 2;
    maxGapDaysAllowed = 180;
    ruleSource = 'SEBI (LODR) Reg. 21(3A) & (3C)';
  } else if (isListed && (committeeTypeId === 'audit_committee' || committeeTypeId === 'audit_committee_lodr')) {
    requiredPerYear = 4;
    maxGapDaysAllowed = 120;
    ruleSource = 'SEBI (LODR) Reg. 18(2)(a)';
  } else if (isListed && (committeeTypeId === 'nrc' || committeeTypeId === 'nrc_lodr')) {
    requiredPerYear = 1;
    ruleSource = 'SEBI (LODR) Reg. 19(3A)';
  } else if (isListed && (committeeTypeId === 'src' || committeeTypeId === 'src_lodr')) {
    requiredPerYear = 1;
    ruleSource = 'SEBI (LODR) Reg. 20(3A)';
  }

  const frequencyBreached =
    requiredPerYear !== null && meetingsThisYear < requiredPerYear;
  const gapBreached =
    maxGapDaysAllowed !== null &&
    maxGapDaysObserved !== null &&
    maxGapDaysObserved > maxGapDaysAllowed;

  const compliant = !frequencyBreached && !gapBreached;

  if (requiredPerYear === null) {
    return {
      requiredPerYear: null,
      maxGapDaysAllowed: null,
      meetingsThisYear,
      maxGapDaysObserved,
      frequencyBreached: false,
      gapBreached: false,
      compliant: true,
      ruleSource,
      headline: `Meetings this year: ${meetingsThisYear} (no statutory minimum — Board ToR applies)`,
      detail:
        'Companies Act, 2013 is silent on meeting frequency for this committee in unlisted companies. Frequency follows the Board Terms of Reference.',
    };
  }

  const gapText =
    maxGapDaysObserved !== null
      ? ` — gap since last: ${maxGapDaysObserved} days${maxGapDaysAllowed ? ` (max ${maxGapDaysAllowed}d)` : ''}`
      : '';

  const headline = `Meetings this year: ${meetingsThisYear} of ${requiredPerYear} required${gapText}`;
  const breachParts: string[] = [];
  if (frequencyBreached) {
    breachParts.push(
      `Frequency breach: held ${meetingsThisYear}, need at least ${requiredPerYear} per FY.`
    );
  }
  if (gapBreached) {
    breachParts.push(
      `Gap breach: ${maxGapDaysObserved} days exceeds the ${maxGapDaysAllowed}-day statutory maximum.`
    );
  }

  return {
    requiredPerYear,
    maxGapDaysAllowed,
    meetingsThisYear,
    maxGapDaysObserved,
    frequencyBreached,
    gapBreached,
    compliant,
    ruleSource,
    headline,
    detail: compliant
      ? `Frequency and inter-meeting gap satisfy ${ruleSource}.`
      : `${breachParts.join(' ')} (${ruleSource}).`,
  };
}
