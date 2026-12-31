import type {
  CompanyLedger,
  MeetingScenario,
  ShadowAttendee,
} from '../../types/corp/companyLedger';

export interface QuorumComputation {
  requiredCount: number;
  eligiblePresentCount: number;
  interestedExcludedCount: number;
  absentOrNonCountingCount: number;
  quorumMet: boolean;
  ruleLabel: string;
  citation: string;
  adjournmentRule: string;
}

export function computeMeetingQuorum(
  scenario: MeetingScenario,
  attendees: ShadowAttendee[],
  ledger: CompanyLedger
): QuorumComputation {
  const kind = scenario.quorumRule.kind;
  const activeDirectorsCount = Math.max(
    ledger.directors.filter((d) => d.status === 'Active').length,
    3
  );
  const memberCount = ledger.identity.type === 'Pvt' ? 15 : Math.max(15, ledger.capital.capTable.length);

  const eligiblePresentCount = attendees
    .filter((a) => a.countsForQuorum && a.stance !== 'absent' && a.stance !== 'recuse')
    .reduce((sum, a) => sum + (a.representedCount ?? 1), 0);
  const interestedExcludedCount = attendees.filter(
    (a) => a.isInterested && (a.stance === 'recuse' || !a.countsForQuorum)
  ).length;
  const absentOrNonCountingCount = attendees.length - eligiblePresentCount;

  if (scenario.requiredQuorumOverride !== undefined) {
    const requiredCount = scenario.requiredQuorumOverride;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount: Math.max(0, absentOrNonCountingCount),
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: `${requiredCount} members personally / validly represented (30-person statutory quorum benchmark)`,
      citation: scenario.quorumRule.citation,
      adjournmentRule:
        'If quorum falls below 30 members, adjourn to the same day next week, same time and place (Sec. 103(2)); note postal ballot runs a 30-day dispatch window u/s 110 & Rule 22.',
    };
  }

  if (kind === 'board') {
    const oneThird = Math.ceil(activeDirectorsCount / 3);
    const requiredCount = Math.max(2, oneThird);
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: `max(2, ⌈${activeDirectorsCount} / 3⌉) = ${requiredCount} disinterested directors`,
      citation: 'Sec. 174(1) & (3)',
      adjournmentRule:
        'Same day next week, at the same time and place (or next succeeding non-holiday day) — Sec. 174(4).',
    };
  }

  if (kind === 'gm') {
    if (scenario.tribunalOrder?.oneMemberQuorumDirected) {
      return {
        requiredCount: 1,
        eligiblePresentCount,
        interestedExcludedCount,
        absentOrNonCountingCount,
        quorumMet: eligiblePresentCount >= 1,
        ruleLabel: '1 member present in person or by proxy (NCLT Tribunal Order direction)',
        citation: `${scenario.tribunalOrder.section}(1) Proviso`,
        adjournmentRule:
          'Meeting proceeds pursuant to NCLT directions; any modification requires approaching the same Tribunal Bench.',
      };
    }

    const requiredCount =
      ledger.identity.type === 'Pvt'
        ? 2
        : memberCount <= 1000
          ? 5
          : memberCount <= 5000
            ? 15
            : 30;
    const isReqEgm = scenario.meetingTypeId === 'egm_requisitionists';
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel:
        ledger.identity.type === 'Pvt'
          ? '2 members personally present (Private Ltd)'
          : `${requiredCount} members personally present (Public Ltd)`,
      citation: isReqEgm ? 'Sec. 103(1)(b) & 103(2) Proviso' : 'Sec. 103(1)(b)',
      adjournmentRule: isReqEgm
        ? 'If quorum is not met within 30 minutes, a Requisitionists’ EGM stands CANCELLED (Sec. 103(2) proviso).'
        : 'Same day next week, at the same time and place (Sec. 103(2)).',
    };
  }

  if (kind === 'audit_committee') {
    const requiredCount = 2;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: 'Listed: higher of 2 or 1/3rd (≥2 IDs, LODR Reg. 18(2)(b)) · Unlisted: Board ToR / SS-1 (all members if unspecified)',
      citation: 'SEBI LODR Reg. 18(2)(b) (listed) · SS-1 / Board ToR (unlisted)',
      adjournmentRule: 'Adjourn to same day next week until at least 2 disinterested members attend.',
    };
  }

  if (kind === 'id_meeting') {
    const requiredCount = 2;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: 'Independent Directors only (no non-IDs or management allowed)',
      citation: 'Schedule IV, Clause VII',
      adjournmentRule: 'Reschedule within the same FY so all Independent Directors can attend.',
    };
  }

  if (kind === 'debenture') {
    const requiredCount = 2;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: 'Debenture Trustee + required holder value present (Trust Deed)',
      citation: 'Sec. 71 & Rule 18(4) SCD Rules',
      adjournmentRule: 'Adjourn per Debenture Trust Deed (same day next week, same time and place).',
    };
  }

  if (kind === 'class_meeting') {
    const requiredCount = 2;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: 'Affected class holders only (per AOA / Sec. 48; ≥ 3/4th SR or written consent)',
      citation: 'Sec. 48(1) & Sec. 103 (mutatis mutandis)',
      adjournmentRule:
        'Same day next week, same time and place per AOA / SS-2; dissenting ≥ 10% may apply to NCLT within 21 days (Sec. 48(2)).',
    };
  }

  if (kind === 'creditors_sec230') {
    const requiredCount = 2;
    return {
      requiredCount,
      eligiblePresentCount,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: eligiblePresentCount >= requiredCount,
      ruleLabel: 'As directed by NCLT order (secured/unsecured creditors class; majority in number & ≥ 3/4th in value)',
      citation: 'Sec. 230(1)/(6) & Rule 6, CAA Rules, 2016',
      adjournmentRule:
        'Adjourn only as directed by the NCLT-appointed Chairperson / Tribunal order; defects in Rule 6 / Sec. 230(5) notices must be cured.',
    };
  }

  if (kind === 'postal_ballot') {
    return {
      requiredCount: 0,
      eligiblePresentCount: 0,
      interestedExcludedCount: 0,
      absentOrNonCountingCount: attendees.length,
      quorumMet: false,
      ruleLabel: 'No physical quorum — deemed passed if requisite majority assents within 30-day dispatch window',
      citation: 'Sec. 110 & Rule 22, MGT Rules, 2014',
      adjournmentRule:
        'Postal ballots do not adjourn physically; re-dispatch fresh 30-day notice with Scrutinizer appointment if procedurally defective.',
    };
  }

  if (kind === 'coc') {
    const totalVotingDebt = attendees
      .filter((a) => a.canVote && !a.isInterested)
      .reduce((sum, a) => sum + (a.debentureValue ?? 0), 0);
    const presentVotingDebt = attendees
      .filter((a) => a.canVote && !a.isInterested && a.countsForQuorum && a.stance !== 'absent' && a.stance !== 'recuse')
      .reduce((sum, a) => sum + (a.debentureValue ?? 0), 0);
    const presentPct = totalVotingDebt > 0 ? Math.round((presentVotingDebt / totalVotingDebt) * 100) : 0;
    const requiredPct = 33;
    return {
      requiredCount: requiredPct,
      eligiblePresentCount: presentPct,
      interestedExcludedCount,
      absentOrNonCountingCount,
      quorumMet: presentPct >= requiredPct,
      ruleLabel: `≥ 33% of admitted voting share present (${presentPct}% non-related FC share represented)`,
      citation: 'IBC 2016 Sec. 21(2), Sec. 24 & CIRP Reg. 22(1)',
      adjournmentRule:
        'Auto-adjourned to the same time and place on the next day (or next business day) per CIRP Reg. 22(2); present members then form quorum.',
    };
  }

  return {
    requiredCount: 0,
    eligiblePresentCount: 0,
    interestedExcludedCount: 0,
    absentOrNonCountingCount: attendees.length,
    quorumMet: false,
    ruleLabel: 'Not applicable — Statutory Meeting does not apply to Pvt Ltd / omitted in 2013 Act',
    citation: 'Legacy Sec. 165(10) (1956 Act) · Omitted (2013 Act)',
    adjournmentRule: 'Do not adjourn — formally refuse and withdraw the invalid notice.',
  };
}

export function evaluateQuorumRubric(params: {
  scenario: MeetingScenario;
  computed: QuorumComputation;
  playerQuorumMetChoice: boolean | null;
  playerAdjournmentOptionId: string;
}): { score: number; note: string } {
  const { scenario, computed, playerQuorumMetChoice, playerAdjournmentOptionId } = params;
  let score = 0;
  const notes: string[] = [];

  if (playerQuorumMetChoice === computed.quorumMet) {
    score += 12;
    notes.push(
      computed.quorumMet
        ? `Quorum correctly verified (${computed.eligiblePresentCount}/${computed.requiredCount} required).`
        : 'Correctly identified that valid quorum is NOT applicable / not met.'
    );
  } else {
    notes.push(
      `Misstated quorum status (expected ${computed.quorumMet ? 'Met' : 'Not Met / N/A'}).`
    );
  }

  const chosenAdj = scenario.quorumRule.adjournmentOptions.find(
    (o) => o.id === playerAdjournmentOptionId
  );
  if (chosenAdj?.isCorrect) {
    score += 8;
    notes.push('Correct adjournment / non-quorum rule selected.');
  } else {
    notes.push('Incorrect adjournment rule selected for this meeting type.');
  }

  return { score: Math.max(0, Math.min(20, score)), note: notes.join(' ') };
}
