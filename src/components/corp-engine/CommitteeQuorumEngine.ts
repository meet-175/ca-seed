import type { CommitteeTypeId } from '../../data/corp/committeeCatalogue';
import type { CommitteeMemberProfile } from './CompositionValidator';

export interface CommitteeQuorumInput {
  committeeTypeId: CommitteeTypeId;
  members: CommitteeMemberProfile[];
  entityType: 'private' | 'listed' | 'unlisted-public';
  lodrOverlayActive: boolean;
  /** Board Terms of Reference specified quorum (null/undefined → SS-1 all-members default). */
  quorumSpecifiedByBoard?: number | null;
}

export type QuorumSourceKind =
  | 'ss1_default_all'
  | 'board_specified'
  | 'lodr_reg_18'
  | 'lodr_reg_19'
  | 'lodr_reg_21'
  | 'lodr_src_verify'
  | 'schedule_iv';

export interface CommitteeQuorumResult {
  requiredCount: number;
  requiredIndependentCount: number;
  requiredBoardMemberCount: number;
  totalMembers: number;
  presentTotal: number;
  presentEligibleCount: number;
  presentEligibleIds: number;
  presentEligibleBoardMembers: number;
  excludedInterestedIds: string[];
  excludedInterestedNames: string[];
  isQuorumMet: boolean;
  sourceKind: QuorumSourceKind;
  sourceLabel: string;
  citation: string;
  verificationBadge: 'VERIFIED' | 'VERIFY';
  explanation: string;
}

/**
 * Computes committee quorum with strict separation between:
 * - Unlisted: Board Terms of Reference (if specified) else SS-1 default (ALL members)
 * - Listed: SEBI (LODR) Reg. 18(2)(b) / Reg. 19(2A) / Reg. 21(3B) overlays
 * - Interested members: May disclose and attend (private co. u/s 184 exception), NEVER counted for quorum or vote.
 */
export function computeCommitteeQuorum(
  input: CommitteeQuorumInput
): CommitteeQuorumResult {
  const {
    committeeTypeId,
    members,
    entityType,
    lodrOverlayActive,
    quorumSpecifiedByBoard,
  } = input;

  const isListed = entityType === 'listed' && lodrOverlayActive;
  const totalMembers = members.length;
  const presentMembers = members.filter((m) => m.present);
  const excludedInterested = presentMembers.filter((m) => Boolean(m.isInterested));
  const eligiblePresent = presentMembers.filter((m) => !m.isInterested);

  const presentEligibleCount = eligiblePresent.length;
  const presentEligibleIds = eligiblePresent.filter((m) => m.isIndependent).length;
  const presentEligibleBoardMembers = eligiblePresent.filter((m) => m.isBoardMember).length;

  let requiredCount = totalMembers;
  let requiredIndependentCount = 0;
  let requiredBoardMemberCount = 0;
  let sourceKind: QuorumSourceKind = 'ss1_default_all';
  let sourceLabel = 'SS-1 default (all members)';
  let citation = 'ICSI SS-1 (VERIFY exact paragraph)';
  let verificationBadge: 'VERIFIED' | 'VERIFY' = 'VERIFY';

  if (committeeTypeId === 'id_separate_meeting') {
    requiredCount = 1;
    requiredIndependentCount = 1;
    sourceKind = 'schedule_iv';
    sourceLabel = 'Schedule IV (all IDs strive to attend)';
    citation = 'Schedule IV, Clause VII';
    verificationBadge = 'VERIFIED';
  } else if (isListed && (committeeTypeId === 'audit_committee' || committeeTypeId === 'audit_committee_lodr')) {
    requiredCount = Math.max(2, Math.ceil(totalMembers / 3));
    requiredIndependentCount = 2;
    sourceKind = 'lodr_reg_18';
    sourceLabel = `LODR Reg. 18(2)(b) (higher of 2 or 1/3, ≥ 2 IDs)`;
    citation = 'SEBI (LODR) Reg. 18(2)(b)';
    verificationBadge = 'VERIFIED';
  } else if (isListed && (committeeTypeId === 'nrc' || committeeTypeId === 'nrc_lodr')) {
    requiredCount = Math.max(2, Math.ceil(totalMembers / 3));
    requiredIndependentCount = 1;
    sourceKind = 'lodr_reg_19';
    sourceLabel = 'LODR Reg. 19(2A) (higher of 2 or 1/3, ≥ 1 ID)';
    citation = 'SEBI (LODR) Reg. 19(2A)';
    verificationBadge = 'VERIFIED';
  } else if (committeeTypeId === 'rmc_lodr') {
    requiredCount = Math.max(2, Math.ceil(totalMembers / 3));
    requiredBoardMemberCount = 1;
    sourceKind = 'lodr_reg_21';
    sourceLabel = 'LODR Reg. 21(3B) (higher of 2 or 1/3, ≥ 1 Board member)';
    citation = 'SEBI (LODR) Reg. 21(3B)';
    verificationBadge = 'VERIFIED';
  } else if (isListed && (committeeTypeId === 'src' || committeeTypeId === 'src_lodr')) {
    requiredCount = quorumSpecifiedByBoard && quorumSpecifiedByBoard > 0 ? quorumSpecifiedByBoard : totalMembers;
    sourceKind = 'lodr_src_verify';
    sourceLabel = quorumSpecifiedByBoard
      ? `Board-specified (${quorumSpecifiedByBoard}) — LODR Reg. 20 silent`
      : 'LODR Reg. 20 silent → SS-1 default (all members)';
    citation = 'SEBI (LODR) Reg. 20 / ICSI SS-1';
    verificationBadge = 'VERIFY';
  } else if (quorumSpecifiedByBoard && quorumSpecifiedByBoard > 0) {
    requiredCount = quorumSpecifiedByBoard;
    sourceKind = 'board_specified';
    sourceLabel = `Board-specified (${quorumSpecifiedByBoard} members)`;
    citation = 'Board Terms of Reference (Companies Act silent)';
    verificationBadge = 'VERIFIED';
  } else {
    requiredCount = totalMembers;
    sourceKind = 'ss1_default_all';
    sourceLabel = 'SS-1 default (all members)';
    citation = 'ICSI SS-1 (VERIFY exact paragraph)';
    verificationBadge = 'VERIFY';
  }

  const meetsTotal = presentEligibleCount >= requiredCount;
  const meetsIds = presentEligibleIds >= requiredIndependentCount;
  const meetsBoard = presentEligibleBoardMembers >= requiredBoardMemberCount;
  const isQuorumMet = meetsTotal && meetsIds && meetsBoard;

  const parts: string[] = [];
  parts.push(
    `Eligible present: ${presentEligibleCount}/${requiredCount} required (${sourceLabel}).`
  );
  if (requiredIndependentCount > 0) {
    parts.push(`Independent Directors: ${presentEligibleIds}/${requiredIndependentCount} required.`);
  }
  if (requiredBoardMemberCount > 0) {
    parts.push(`Board members: ${presentEligibleBoardMembers}/${requiredBoardMemberCount} required.`);
  }
  if (excludedInterested.length > 0) {
    parts.push(
      `Excluded interested member(s) (do NOT count for quorum/vote): ${excludedInterested
        .map((m) => m.name)
        .join(', ')}.`
    );
  }
  if (!isQuorumMet) {
    parts.push('QUORUM NOT MET — business cannot be transacted unless valid quorum is restored.');
  }

  return {
    requiredCount,
    requiredIndependentCount,
    requiredBoardMemberCount,
    totalMembers,
    presentTotal: presentMembers.length,
    presentEligibleCount,
    presentEligibleIds,
    presentEligibleBoardMembers,
    excludedInterestedIds: excludedInterested.map((m) => m.id),
    excludedInterestedNames: excludedInterested.map((m) => m.name),
    isQuorumMet,
    sourceKind,
    sourceLabel,
    citation,
    verificationBadge,
    explanation: parts.join(' '),
  };
}
