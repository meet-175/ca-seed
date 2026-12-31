import type { CommitteeTypeId } from '../../data/corp/committeeCatalogue';

export interface CommitteeMemberProfile {
  id: string;
  name: string;
  designation: string;
  isBoardMember: boolean;
  isNonExecutive: boolean;
  isIndependent: boolean;
  isFinancialLiterate: boolean;
  hasAccountingExpertise?: boolean;
  isCompanyChairperson?: boolean;
  isCommitteeChairperson?: boolean;
  isInterested?: boolean;
  present: boolean;
  stance?: 'support' | 'object' | 'abstain' | 'recuse' | 'absent';
  disclosureNote?: string;
}

export interface CompositionCriterionResult {
  id: string;
  label: string;
  passed: boolean;
  required: string;
  actual: string;
  citation: string;
  severity: 'error' | 'warning' | 'ok';
}

export interface CompositionValidationResult {
  committeeTypeId: CommitteeTypeId;
  isValid: boolean;
  criteria: CompositionCriterionResult[];
  defects: CompositionCriterionResult[];
  summary: string;
}

export interface CompositionValidationInput {
  committeeTypeId: CommitteeTypeId;
  members: CommitteeMemberProfile[];
  entityType: 'private' | 'listed' | 'unlisted-public';
  lodrOverlayActive: boolean;
  /** True when a private/unlisted company is exempt from appointing IDs u/s 149(4). */
  notRequiredToAppointId?: boolean;
  /** True when private company only has 2 directors total (Sec. 135(1) proviso). */
  onlyTwoDirectorsInCompany?: boolean;
}

/**
 * Validates committee composition against Companies Act, 2013 and (when active) SEBI (LODR) Reg. 18–21.
 */
export function validateCommitteeComposition(
  input: CompositionValidationInput
): CompositionValidationResult {
  const {
    committeeTypeId,
    members,
    entityType,
    lodrOverlayActive,
    notRequiredToAppointId = entityType === 'private',
    onlyTwoDirectorsInCompany = false,
  } = input;

  const isListed = entityType === 'listed' && lodrOverlayActive;
  const total = members.length;
  const idCount = members.filter((m) => m.isIndependent).length;
  const nedCount = members.filter((m) => m.isNonExecutive).length;
  const boardMemberCount = members.filter((m) => m.isBoardMember).length;
  const finLitCount = members.filter((m) => m.isFinancialLiterate).length;
  const chair = members.find((m) => m.isCommitteeChairperson) ?? members[0];
  const criteria: CompositionCriterionResult[] = [];

  const push = (c: Omit<CompositionCriterionResult, 'severity'>) => {
    criteria.push({
      ...c,
      severity: c.passed ? 'ok' : 'error',
    });
  };

  // Helper for AC / AC LODR
  if (committeeTypeId === 'audit_committee' || committeeTypeId === 'audit_committee_lodr') {
    const useLodr = isListed || committeeTypeId === 'audit_committee_lodr';
    push({
      id: 'ac-min-members',
      label: 'Minimum members',
      passed: total >= 3,
      required: '≥ 3 directors',
      actual: `${total} member(s)`,
      citation: useLodr ? 'Sec. 177(2) & LODR Reg. 18(1)(a)' : 'Sec. 177(2)',
    });

    if (useLodr) {
      const reqId = Math.ceil((total * 2) / 3);
      push({
        id: 'ac-lodr-two-thirds-id',
        label: 'Independent Directors (2/3rds)',
        passed: total > 0 && idCount >= reqId,
        required: `≥ ${reqId} IDs (2/3 of ${total})`,
        actual: `${idCount} ID(s) of ${total}`,
        citation: 'SEBI (LODR) Reg. 18(1)(b)',
      });
      push({
        id: 'ac-lodr-fin-lit-all',
        label: 'Financial literacy (all members)',
        passed: total > 0 && finLitCount === total,
        required: `All ${total} members financially literate`,
        actual: `${finLitCount}/${total} financially literate`,
        citation: 'SEBI (LODR) Reg. 18(1)(c)',
      });
      push({
        id: 'ac-chair-id',
        label: 'Chairperson is Independent Director',
        passed: Boolean(chair?.isIndependent),
        required: 'Independent Director',
        actual: chair ? `${chair.name} (${chair.isIndependent ? 'ID' : 'Non-ID'})` : 'Not designated',
        citation: 'SEBI (LODR) Reg. 18(1)(d)',
      });
    } else {
      const majorityNeeded = Math.floor(total / 2) + 1;
      push({
        id: 'ac-majority-id',
        label: 'Independent Directors form majority',
        passed: total > 0 && idCount > total / 2,
        required: `≥ ${majorityNeeded} IDs (> 50% of ${total})`,
        actual: `${idCount} ID(s) of ${total}`,
        citation: 'Sec. 177(2)',
      });
      push({
        id: 'ac-majority-fin-lit',
        label: 'Financial literacy (majority incl. Chair)',
        passed: total > 0 && finLitCount > total / 2 && Boolean(chair?.isFinancialLiterate),
        required: `≥ ${majorityNeeded} financially literate incl. Chairperson`,
        actual: `${finLitCount}/${total} literate; Chair: ${chair?.isFinancialLiterate ? 'Yes' : 'No'}`,
        citation: 'Sec. 177(2) proviso',
      });
    }
  } else if (committeeTypeId === 'nrc' || committeeTypeId === 'nrc_lodr') {
    const useLodr = isListed || committeeTypeId === 'nrc_lodr';
    push({
      id: 'nrc-min-members',
      label: 'Minimum non-executive directors',
      passed: nedCount >= 3 && total === nedCount,
      required: '≥ 3 directors, ALL non-executive',
      actual: `${nedCount} NED(s) of ${total} member(s)`,
      citation: useLodr ? 'Sec. 178(1) & LODR Reg. 19(1)(a)–(b)' : 'Sec. 178(1)',
    });
    if (useLodr) {
      const reqId = Math.ceil((total * 2) / 3);
      push({
        id: 'nrc-lodr-two-thirds-id',
        label: 'Independent Directors (2/3rds)',
        passed: total > 0 && idCount >= reqId,
        required: `≥ ${reqId} IDs (2/3 of ${total})`,
        actual: `${idCount} ID(s) of ${total}`,
        citation: 'SEBI (LODR) Reg. 19(1)(c)',
      });
    } else {
      const reqId = Math.ceil(total / 2);
      push({
        id: 'nrc-half-id',
        label: 'Independent Directors (≥ 1/2)',
        passed: total > 0 && idCount >= reqId,
        required: `≥ ${reqId} IDs (≥ 50% of ${total})`,
        actual: `${idCount} ID(s) of ${total}`,
        citation: 'Sec. 178(1)',
      });
    }
    push({
      id: 'nrc-chair-conflict',
      label: 'Company Chairperson cannot chair NRC',
      passed: Boolean(chair) && !chair.isCompanyChairperson,
      required: 'Chairperson ≠ Company Chairperson',
      actual: chair
        ? chair.isCompanyChairperson
          ? `${chair.name} IS the Company Chairperson (prohibited!)`
          : `${chair.name} (not Company Chairperson)`
        : 'Not designated',
      citation: 'Sec. 178(2) proviso',
    });
    if (useLodr) {
      push({
        id: 'nrc-lodr-chair-id',
        label: 'NRC Chairperson is Independent Director',
        passed: Boolean(chair?.isIndependent),
        required: 'Independent Director',
        actual: chair ? `${chair.name} (${chair.isIndependent ? 'ID' : 'Non-ID'})` : 'Not designated',
        citation: 'SEBI (LODR) Reg. 19(2)',
      });
    }
  } else if (committeeTypeId === 'src' || committeeTypeId === 'src_lodr') {
    const useLodr = isListed || committeeTypeId === 'src_lodr';
    push({
      id: 'src-min-members',
      label: 'Minimum members',
      passed: useLodr ? total >= 3 : total >= 2,
      required: useLodr ? '≥ 3 directors' : '≥ 2 directors (Act silent on min)',
      actual: `${total} member(s)`,
      citation: useLodr ? 'SEBI (LODR) Reg. 20(2A)' : 'Sec. 178(5)',
    });
    push({
      id: 'src-chair-ned',
      label: 'Chairperson is Non-Executive Director',
      passed: Boolean(chair?.isNonExecutive),
      required: 'Non-Executive Director',
      actual: chair ? `${chair.name} (${chair.isNonExecutive ? 'NED' : 'Executive'})` : 'Not designated',
      citation: useLodr ? 'Sec. 178(5) & LODR Reg. 20(2)' : 'Sec. 178(5)',
    });
    if (useLodr) {
      push({
        id: 'src-lodr-id',
        label: 'At least 1 Independent Director',
        passed: idCount >= 1,
        required: '≥ 1 ID',
        actual: `${idCount} ID(s)`,
        citation: 'SEBI (LODR) Reg. 20(2A)',
      });
    }
  } else if (committeeTypeId === 'csr_committee') {
    const twoDirAllowed = notRequiredToAppointId || onlyTwoDirectorsInCompany;
    const minReq = twoDirAllowed ? 2 : 3;
    push({
      id: 'csr-min-members',
      label: twoDirAllowed ? 'Minimum directors (2-director proviso)' : 'Minimum directors',
      passed: total >= minReq,
      required: twoDirAllowed ? '≥ 2 directors (Sec. 135(1) proviso)' : '≥ 3 directors',
      actual: `${total} director(s)`,
      citation: 'Sec. 135(1)',
    });
    if (!notRequiredToAppointId) {
      push({
        id: 'csr-id-req',
        label: 'At least 1 Independent Director',
        passed: idCount >= 1,
        required: '≥ 1 ID (unless exempt u/s 149(4))',
        actual: `${idCount} ID(s)`,
        citation: 'Sec. 135(1)',
      });
    } else {
      push({
        id: 'csr-id-proviso',
        label: 'ID requirement waived u/s 149(4) proviso',
        passed: true,
        required: 'Exempt (no ID mandatory)',
        actual: `${idCount} ID(s) on committee`,
        citation: 'Sec. 135(1) first proviso',
      });
    }
  } else if (committeeTypeId === 'rmc_lodr') {
    push({
      id: 'rmc-min-members',
      label: 'Minimum members',
      passed: total >= 3,
      required: '≥ 3 members (Board + senior executives permitted)',
      actual: `${total} member(s)`,
      citation: 'SEBI (LODR) Reg. 21(2)',
    });
    push({
      id: 'rmc-board-majority',
      label: 'Majority of members are Board members',
      passed: total > 0 && boardMemberCount > total / 2,
      required: `≥ ${Math.floor(total / 2) + 1} Board members`,
      actual: `${boardMemberCount}/${total} Board members`,
      citation: 'SEBI (LODR) Reg. 21(2)',
    });
    push({
      id: 'rmc-one-id',
      label: 'At least 1 Independent Director',
      passed: idCount >= 1,
      required: '≥ 1 ID',
      actual: `${idCount} ID(s)`,
      citation: 'SEBI (LODR) Reg. 21(2)',
    });
    push({
      id: 'rmc-chair-board',
      label: 'Chairperson is a Board member',
      passed: Boolean(chair?.isBoardMember),
      required: 'Board member',
      actual: chair ? `${chair.name} (${chair.isBoardMember ? 'Board' : 'Non-Board'})` : 'Not designated',
      citation: 'SEBI (LODR) Reg. 21(3)',
    });
  } else if (committeeTypeId === 'id_separate_meeting') {
    const nonIdPresent = members.filter((m) => m.present && !m.isIndependent).length;
    push({
      id: 'id-only-meeting',
      label: 'No non-IDs or management present',
      passed: nonIdPresent === 0,
      required: '0 non-independent directors / management',
      actual: `${nonIdPresent} non-ID(s) present`,
      citation: 'Schedule IV, Clause VII',
    });
  }

  const defects = criteria.filter((c) => !c.passed);
  const isValid = defects.length === 0;
  const summary = isValid
    ? `Composition valid across all ${criteria.length} statutory check(s).`
    : `${defects.length} composition defect(s): ${defects.map((d) => d.label).join('; ')}.`;

  return {
    committeeTypeId,
    isValid,
    criteria,
    defects,
    summary,
  };
}
