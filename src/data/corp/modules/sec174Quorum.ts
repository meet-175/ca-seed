import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec174VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.17 — Section 174: Quorum & Adjournment.
 */
export const SEC174_QUORUM_VERIFICATION: Sec174VerificationEntry[] = [
  {
    id: 'v-sec174-core',
    citation: 'Sec. 174(1)–(4)',
    ruleTitle: 'Board Quorum (1/3 or 2), Interested Directors & Holiday Adjournment',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Sec. 174(1): quorum is 1/3rd of total strength (any fraction rounded up to 1) or 2 directors, whichever is higher; VC participation counts per Rule 3 roll call. Sec. 174(3): where ≥ 2/3 of total strength are interested, quorum for that item = remaining disinterested directors present, not less than 2. Sec. 174(4): if a meeting cannot be held for want of quorum, it stands adjourned to the same day next week, same time & place, or if that day is a National Holiday, the next succeeding non-holiday day.',
    sourceVerification:
      'Companies Act, 2013 Sec. 174(1)–(4); Companies (Meetings of Board & its Powers) Rules, 2014 Rule 3(5).',
  },
  {
    id: 'v-sec174-adj-repeat',
    citation: 'Adjourned-meeting quorum if quorum again fails',
    ruleTitle: 'Consequence If Quorum Fails Again at Adjourned Board Meeting',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current position: Unlike Sec. 103(3) for General Meetings, the Companies Act, 2013 contains NO express provision allowing a single director (or members present) to constitute quorum if quorum again fails at an adjourned Board Meeting. Check ICSI Revised SS-1 (para 3.4 / 3.6) and Articles of Association.',
    sourceVerification:
      'Companies Act, 2013 Sec. 174(4) (silent on repeat failure); cross-check Revised SS-1 (eff. 01-04-2024).',
  },
];

/**
 * Module M5.17 — Section 174: Quorum & Adjournment (3 playable scenarios)
 * Ledger writes: meetings[] entry with quorumMet, quorumRequired, quorumActual,
 * interestedDirectorsCount, adjournedDate.
 * Compliance flags: 'no_quorum' | 'wrong_adjournment_date'.
 */
export const SEC174_QUORUM_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.17-A: QUORUM COMPUTATION (1 OF 3 PRESENT → NO QUORUM)
  // ==========================================================
  {
    id: 'm517-quorum-computation',
    moduleCode: 'M5.17',
    code: 'M5.17-A',
    title: 'Board Quorum Computation — 1 of 3 Directors Present',
    subtitle: 'Sec. 174(1) & Rule 3 · max(2, ⌈3/3⌉) = 2 required; only 1 present (0 on VC) → NO QUORUM',
    meetingTypeId: 'board_quorum_basic',
    meetingKindLabel: 'Board',
    eventDate: '2031-08-01',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Regular Q2 Board Meeting',
    chairmanName: 'Ravi Mehta',
    adjournedDate: '2031-08-08',
    boardQuorumAudit: {
      kind: 'quorum_basic',
      totalDirectors: 3,
      interestedDirectorsCount: 0,
      vcCount: 0,
      rule3Note: 'Rule 3 roll call conducted: 0 directors joined by video conferencing; only 1 director is present in person.',
      expectedAdjournedDate: '2031-08-08',
      dateOptions: [
        { date: '2031-08-08', label: 'Fri, 08 Aug 2031 (Next week)', isCorrect: true, reason: 'Correct — Sec. 174(4): same day next week, same time & place.' },
        { date: '2031-08-04', label: 'Mon, 04 Aug (Mon)', isCorrect: false, reason: 'Incorrect — must be the same day of the next week.' },
        { date: '2031-08-15', label: 'Fri, 15 Aug 2031 (Two weeks later)', isCorrect: false, reason: 'Incorrect — two weeks later AND 15 Aug is Independence Day.' },
      ],
      explanation:
        'Aarav has 3 directors: 1/3rd of 3 = 1, compared with minimum 2 → whichever is higher = 2. Only 1 director is present (0 VC) → NO QUORUM. Stand adjourned to Friday, 08 Aug 2031.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Quorum Alert: Only 1 of 3 Directors Present (0 on VC Roll Call)!',
      date: '2031-08-01',
      body: [
        'Aarav has **3 active directors**. Under **Sec. 174(1)**, quorum is **1/3rd of total strength (1)** OR **2 directors**, **whichever is higher → 2 directors**.',
        'At the **Rule 3 roll call** (remember: valid VC participation DOES count toward quorum!), **only 1 director** is present (`Ravi Mehta`); both `Aarav Patel` and `Neha Shah` are **ABSENT**.',
        'Call the roll, declare **Quorum NOT Met (1/2)**, drag **“Adjourn Meeting”** onto **Friday, 08 August 2031**, and declare the meeting **`adjourned`**.',
      ],
      keyObjective:
        'Compute Board quorum **`max(2, ⌈3/3⌉) = 2`**, declare **NO QUORUM (1/2)**, and adjourn to **08 Aug 2031** u/s **174(4)**.',
    },
    notice: {
      noticeDate: '2031-07-22',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm517a-l1',
          label: 'Total Strength & Roll Call Note',
          text: 'Total Board strength: 3 directors. Rule 3 VC roll call facility provided to all directors.',
          isDefective: false,
        },
        {
          id: 'm517a-l2',
          label: 'Wrong Quorum Formula (Trap)',
          text: '“Because 1/3rd of 3 directors equals 1, a single director present alone constitutes valid quorum under Sec. 174(1) to transact Board business.”',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'Defect! Sec. 174(1) requires 1/3rd of total strength OR 2 directors, WHICHEVER IS HIGHER. With 3 directors, quorum is 2 (never 1).',
          citation: 'Sec. 174(1)',
        },
        {
          id: 'm517a-l3',
          label: 'SS-1 Quorum Throughout Meeting',
          text: 'Quorum must be present not only at the start of the meeting, but throughout the meeting and for each item of business.',
          isDefective: false,
        },
        {
          id: 'm517a-l4',
          label: 'Venue & Time',
          text: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009 at 11:00 AM IST.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm517a-chair',
        role: 'Chairperson (Only Director Present)',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'One-third of 3 directors is 1 — I am sitting right here, so let’s declare quorum met and pass all resolutions myself!',
          legalPoint: '1/3rd vs. minimum 2 directors rule',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 174(1)',
          csAdvice:
            'Overrule! Quorum is max(2, ⌈3/3⌉) = 2 directors. One director alone can NEVER constitute Board quorum.',
        },
      },
      {
        id: 'm517a-d2',
        role: 'Director (Absent — No VC)',
        name: 'Aarav Patel (MD · Absent)',
        silhouette: 'md',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm517a-d3',
        role: 'Director (Absent — No VC)',
        name: 'Neha Shah (Absent)',
        silhouette: 'md',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm517a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Rule 3 roll call confirms 0 VC participants and only 1/2 directors present! Under Sec. 174(4), adjourn automatically to Friday, 08 August 2031 at the same time and place.',
          legalPoint: 'Mandatory adjournment for want of quorum',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(4)',
          csAdvice:
            'Sustain the CS! Declare NO QUORUM and record adjournment to 08 August 2031.',
        },
      },
      {
        id: 'm517a-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
    ],
    resolution: {
      title: 'No Business Transacted — Adjourn for Want of Quorum (Sec. 174(4))',
      type: 'None',
      text: 'No resolution may be passed because only 1 of 3 directors (0 VC) was present against required quorum of 2 under Sec. 174(1). Meeting stands adjourned to Friday, 08 August 2031 at 11:00 AM IST at the same venue.',
    },
    discussionItems: [
      {
        id: 'm517a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute Quorum: max(2, ⌈3/3⌉) = 2',
        section: 'Sec. 174(1)',
        raisedBy: 'Company Secretary',
        summary: '1/3rd of 3 = 1; minimum 2 is higher → 2 required.',
      },
      {
        id: 'm517a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Rule 3 VC Roll Call',
        section: 'Rule 3(5)',
        raisedBy: 'Company Secretary',
        summary: '0 directors joined electronically; total present = 1.',
      },
      {
        id: 'm517a-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Trigger Automatic Adjournment u/s 174(4)',
        section: 'Sec. 174(4)',
        raisedBy: 'Chairperson',
        summary: 'Drag Adjourn to Friday, 08 August 2031 (same time & place).',
      },
      {
        id: 'm517a-d4',
        itemNumber: 'Item 4',
        kind: 'Procedural',
        title: 'Note Repeat-Failure Gap',
        section: 'SS-1 (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Act is silent if quorum fails again at adjourned Board meeting — check SS-1.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Total strength 3 directors: required quorum = 2. Present = 1 (0 VC) → NO QUORUM.',
      citation: 'Sec. 174(1)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adj_next_week',
      adjournmentOptions: [
        {
          id: 'adj_next_week',
          label: 'Adjourn to Fri 08 Aug 2031 (next week, same time/place).',
          isCorrect: true,
          feedback: 'Correct — exact Sec. 174(4) adjournment rule.',
        },
        {
          id: 'adj_proceed',
          label: 'Proceed with 1 director (1/3rd of 3; ignores min 2 rule).',
          isCorrect: false,
          feedback: 'Wrong — minimum 2 directors applies under Sec. 174(1).',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation:
        'Meeting adjourned for want of quorum (1/2 directors present). No voting may occur.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm517a-min-1', label: 'Quorum required = 2 (max of 1/3 or 2)', keywords: ['2', '1/3', '174'], weight: 5, hint: 'State quorum required is 2 (higher of 1/3rd of 3 or 2).' },
        { id: 'm517a-min-2', label: 'Only 1 present (0 VC) — no quorum', keywords: ['1', 'no quorum', 'absent', 'vc'], weight: 5, hint: 'Record only 1 director present and 0 via VC.' },
        { id: 'm517a-min-3', label: 'Adjourned to 08 Aug 2031', keywords: ['adjourn', '8 aug', '08 aug', 'next week'], weight: 5, hint: 'Record adjournment to Friday, 08 Aug 2031.' },
        { id: 'm517a-min-4', label: 'No business transacted', keywords: ['no business', 'not transacted', 'same time'], weight: 5, hint: 'Confirm no resolutions were passed.' },
      ],
      modelMinutes:
        'Board Meeting of 01 Aug 2031 could not be held for want of quorum under Sec. 174(1): total strength 3 directors → required quorum 2 (higher of 1/3rd or 2). Rule 3 roll call showed 0 VC participants and only 1 director present. No business transacted; pursuant to Sec. 174(4), meeting stands adjourned to Friday, 08 August 2031 at 11:00 AM IST at the same place.',
    },
    citations: ['Sec. 174(1) & (4) (VERIFIED)', 'Rule 3(5)', 'Revised SS-1'],
    consequences: {
      passNote: 'Quorum shortfall (1/2) detected and adjourned cleanly to 08 Aug 2031 (`quorumMet: false`, `adjournedDate: 2031-08-08`).',
      failNote: 'Transacting Board business with only 1 director violates Sec. 174(1) and logs `no_quorum`.',
    },
  },

  // ==========================================================
  // M5.17-B: INTERESTED-DIRECTOR QUORUM (SEC. 174(3))
  // ==========================================================
  {
    id: 'm517-interested-director-quorum',
    moduleCode: 'M5.17',
    code: 'M5.17-B',
    title: 'Interested Directors ≥ 2/3 — Item Cannot Be Transacted',
    subtitle: 'Sec. 174(3) · 2 of 3 directors interested (red ring, excluded) → only 1 disinterested (< 2 min)',
    meetingTypeId: 'board_quorum_interested',
    meetingKindLabel: 'Board',
    eventDate: '2031-08-04',
    meetingTime: '02:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Related-Party Lease Contract Approval',
    chairmanName: 'Ravi Mehta',
    adjournedDate: '2031-08-11',
    boardQuorumAudit: {
      kind: 'interested_directors',
      totalDirectors: 3,
      interestedDirectorsCount: 2,
      vcCount: 0,
      rule3Note: 'All 3 directors are physically in the room, BUT 2 hold direct financial interest in the lessor LLP (red ring — excluded from quorum u/s 174(3)).',
      expectedAdjournedDate: '2031-08-11',
      dateOptions: [
        { date: '2031-08-11', label: 'Mon, 11 Aug 2031 (Adjourn / Defer item)', isCorrect: true, reason: 'Correct — only 1 disinterested director exists (< 2 min u/s 174(3)), so the item cannot be transacted by the Board.' },
        { date: '2031-08-04', label: 'Transact today with interested directors', isCorrect: false, reason: 'Wrong — directly breaches Sec. 174(3) & Sec. 184(2).' },
      ],
      explanation:
        'Under Sec. 174(3), when interested directors ≥ 2/3 of total strength (2 of 3 = 66.7%), quorum for that item = remaining disinterested directors present, NOT LESS THAN 2. Because only 1 disinterested director (Meera Nair) exists, the RPT lease item CANNOT be transacted at this Board meeting!',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Sec. 174(3) Deadlock: 2 of 3 Directors Interested in Lease Contract!',
      date: '2031-08-04',
      body: [
        'All **3 directors** attended today’s meeting to approve a warehouse lease with **Mehta-Patel Realty LLP**. Both **`Ravi Mehta`** and **`Aarav Patel`** are partners in that LLP (`isInterested: true` — **red rings** in the room!).',
        'That means **2 of 3 directors (≥ 2/3)** are interested! Under **Sec. 174(3)**, quorum for THAT item = **non-interested directors present, NOT LESS THAN 2**.',
        'Since only **1 disinterested director (`Meera Nair`)** remains, the item **CANNOT be transacted** (`quorumMet: false`, `interestedDirectorsCount: 2`)! Sustain recusal of the two red-ring shadows and adjourn the item.',
      ],
      keyObjective:
        'Exclude the **2 red-ring interested directors**, apply **Sec. 174(3)** (need **≥ 2 disinterested directors**), confirm **1 < 2**, and adjourn/block the RPT item.',
    },
    notice: {
      noticeDate: '2031-07-25',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm517b-l1',
          label: 'Related-Party Interest Disclosure (Sec. 184)',
          text: 'Directors Ravi Mehta and Aarav Patel disclosed partnership interest in Mehta-Patel Realty LLP (counterparty to proposed warehouse lease).',
          isDefective: false,
        },
        {
          id: 'm517b-l2',
          label: 'Illegal Quorum Inclusion of Interested Directors (Trap)',
          text: '“Because all 3 directors are physically seated, interested directors shall count toward quorum and the sole non-interested director alone passes the lease u/s 174(3).”',
          isDefective: true,
          defectType: 'wrong_quorum',
          defectExplanation:
            'Defect! Sec. 174(3) requires at least TWO (2) disinterested directors present when ≥ 2/3 of total strength are interested. One disinterested director CANNOT transact the item alone!',
          citation: 'Sec. 174(3)',
        },
        {
          id: 'm517b-l3',
          label: 'Recusal Obligation (Sec. 184(2))',
          text: 'Interested directors must not participate in discussion or voting on the related-party item.',
          isDefective: false,
        },
        {
          id: 'm517b-l4',
          label: 'Remedial Governance Option',
          text: 'Where disinterested quorum cannot be formed (< 2), defer item, appoint additional disinterested director(s), or seek General Meeting approval where applicable.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm517b-chair',
        role: 'Chairperson (INTERESTED — Red Ring)',
        name: 'Ravi Mehta (Interested)',
        silhouette: 'chairman',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I am interested in the LLP, yes, but I promise to vote fairly — count me toward quorum so we can approve this warehouse lease today!',
          legalPoint: 'Interested director seeking quorum inclusion',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(3) & Sec. 184(2)',
          csAdvice:
            'Sustain recusal! Interested directors MUST be excluded from quorum and voting on that item.',
        },
      },
      {
        id: 'm517b-md',
        role: 'MD (INTERESTED — Red Ring)',
        name: 'Aarav Patel (Interested)',
        silhouette: 'md',
        stance: 'object',
        isInterested: true,
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I also hold a stake in Mehta-Patel Realty LLP — exclude me from quorum for this lease item under Sec. 174(3).',
          legalPoint: 'Sec. 174(3) interested director exclusion',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(3)',
          csAdvice:
            'Sustain recusal! With 2 of 3 interested, only 1 disinterested director remains (< 2 required).',
        },
      },
      {
        id: 'm517b-id',
        role: 'Independent Director (Only Disinterested)',
        name: 'Meera Nair (Disinterested)',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'I am the ONLY non-interested director left! Sec. 174(3) strictly requires NOT LESS THAN 2 disinterested directors — this item CANNOT be transacted today!',
          legalPoint: 'Minimum 2 disinterested directors under Sec. 174(3)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(3)',
          csAdvice:
            'Sustain Meera Nair! Item must be adjourned/deferred because 1 < 2 disinterested directors.',
        },
      },
      {
        id: 'm517b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'm517b-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
      },
    ],
    resolution: {
      title: 'RPT Lease Item Deferred — Insufficient Disinterested Quorum (Sec. 174(3))',
      type: 'None',
      text: 'Because 2 of 3 directors (≥ 2/3) are interested in Mehta-Patel Realty LLP and only 1 disinterested director remains (< 2 minimum u/s 174(3)), the warehouse lease item cannot be transacted and stands deferred.',
    },
    discussionItems: [
      {
        id: 'm517b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Log Sec. 184 Interest Disclosures (2 of 3)',
        section: 'Sec. 184(2)',
        raisedBy: 'Company Secretary',
        summary: 'Ravi Mehta and Aarav Patel both interested (red ring, excluded).',
      },
      {
        id: 'm517b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Apply Sec. 174(3) ≥ 2/3 Trigger',
        section: 'Sec. 174(3)',
        raisedBy: 'Meera Nair (ID)',
        summary: 'Quorum = disinterested directors present, not less than 2 (1 < 2 → NO QUORUM).',
      },
      {
        id: 'm517b-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Bar Transaction of Lease Item',
        section: 'Sec. 174(3)',
        raisedBy: 'Company Secretary',
        summary: 'Drag Adjourn / Defer item to 11 Aug 2031 (or escalate to GM / appoint disinterested director).',
      },
      {
        id: 'm517b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Record interestedDirectorsCount: 2',
        section: 'Sec. 118 / SS-1',
        raisedBy: 'Statutory Auditor',
        summary: 'Preserve complete recusal record in minutes and ledger.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Sec. 174(3): 2 of 3 directors interested (excluded). Disinterested present = 1 vs. minimum 2 required → NO QUORUM for this item.',
      citation: 'Sec. 174(3)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adj_item',
      adjournmentOptions: [
        {
          id: 'adj_item',
          label: 'Defer lease to 11 Aug 2031 (disinterested 1 < 2).',
          isCorrect: true,
          feedback: 'Correct — Sec. 174(3) blocks voting when disinterested directors < 2.',
        },
        {
          id: 'adj_vote_alone',
          label: 'Let the lone disinterested director pass the item.',
          isCorrect: false,
          feedback: 'Wrong — minimum 2 disinterested directors strictly required.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation:
        'RPT lease item could not be transacted (interestedDirectorsCount: 2; disinterested: 1 < 2 minimum).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm517b-min-1', label: '2 of 3 directors interested (≥ 2/3 trigger)', keywords: ['2 of 3', 'interested', '2/3', '174(3)'], weight: 5, hint: 'Note that 2 of 3 directors (≥ 2/3) disclosed interest.' },
        { id: 'm517b-min-2', label: 'Red-ring interested directors excluded (recusal)', keywords: ['exclude', 'recus', 'not participate'], weight: 5, hint: 'Record both interested directors were excluded from quorum.' },
        { id: 'm517b-min-3', label: 'Only 1 disinterested (< 2 minimum)', keywords: ['1', 'less than 2', 'disinterested', 'no quorum'], weight: 5, hint: 'State only 1 disinterested director remained vs. minimum 2 required.' },
        { id: 'm517b-min-4', label: 'Item could not be transacted / deferred', keywords: ['cannot', 'defer', 'adjourn', 'not transacted'], weight: 5, hint: 'Confirm the RPT lease item was deferred/adjourned.' },
      ],
      modelMinutes:
        'On the proposed warehouse lease with Mehta-Patel Realty LLP, directors Ravi Mehta and Aarav Patel disclosed interest u/s 184(2) and were excluded from quorum (interestedDirectorsCount: 2, i.e., ≥ 2/3 of total strength). Under Sec. 174(3), quorum requires not less than 2 disinterested directors; since only 1 disinterested director (Meera Nair) remained, the item could not be transacted and was adjourned/deferred.',
    },
    citations: ['Sec. 174(3) (VERIFIED)', 'Sec. 184(2)', 'Revised SS-1'],
    consequences: {
      passNote: 'Both interested directors excluded (`interestedDirectorsCount: 2`, `quorumActual: 1`, `quorumMet: false`) and RPT item blocked.',
      failNote: 'Transacting an RPT item without ≥ 2 disinterested directors violates Sec. 174(3) and logs `no_quorum`.',
    },
  },

  // ==========================================================
  // M5.17-C: ADJOURNMENT LANDS ON NATIONAL HOLIDAY (15 AUG 2031!)
  // ==========================================================
  {
    id: 'm517-adjournment-holiday',
    moduleCode: 'M5.17',
    code: 'M5.17-C',
    title: 'Adjournment Holiday Shift — 15 August Independence Day!',
    subtitle: 'Sec. 174(4) · Fri 8 Aug has no quorum → next week Fri 15 Aug is National Holiday → Sat 16 Aug!',
    meetingTypeId: 'board_adjournment_holiday',
    meetingKindLabel: 'Board',
    eventDate: '2031-08-08',
    meetingTime: '10:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Deferred Q2 Board Meeting',
    chairmanName: 'Ravi Mehta',
    adjournedDate: '2031-08-16',
    boardQuorumAudit: {
      kind: 'adjournment_holiday',
      totalDirectors: 3,
      interestedDirectorsCount: 0,
      vcCount: 0,
      rule3Note: 'Rule 3 roll call: 0 VC participants, only 1/3 directors present → NO QUORUM.',
      expectedAdjournedDate: '2031-08-16',
      holidayDate: '2031-08-15',
      holidayLabel: 'Independence Day (National Holiday — Friday, 15 August 2031)',
      dateOptions: [
        { date: '2031-08-15', label: 'Fri, 15 Aug 2031 (Independence Day — HOLIDAY!)', isCorrect: false, reason: 'Trap! 15 August is a National Holiday — Sec. 174(4) shifts to the next succeeding non-holiday day.' },
        { date: '2031-08-16', label: 'Sat, 16 Aug 2031 (Next non-holiday)', isCorrect: true, reason: 'Exact! Sec. 174(4): next succeeding day which is NOT a National Holiday (Saturday, 16 August 2031, same time & place).' },
        { date: '2031-08-22', label: 'Fri, 22 Aug (+2 wks)', isCorrect: false, reason: 'Incorrect — Sec. 174(4) moves to the next succeeding non-holiday day, NOT two weeks later.' },
      ],
      explanation:
        'Meeting on Friday, 08 Aug 2031 lacks quorum (1/2). Same day next week is Friday, 15 Aug 2031 — Independence Day (National Holiday)! Under Sec. 174(4), it stands adjourned to the next succeeding non-holiday day: Saturday, 16 August 2031, at 10:30 AM IST at the same place.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Holiday Trap: Next-Week Adjournment Hits Independence Day (15 August)!',
      date: '2031-08-08',
      body: [
        'Today’s Board Meeting (**Friday, 08 August 2031**, 10:30 AM) lacks quorum (**1/2** present; `0` on VC).',
        'Under **Sec. 174(4)**, same day next week is **Friday, 15 August 2031** — **Independence Day (National Holiday!)**. Therefore, the meeting automatically shifts to the **next succeeding day that is NOT a National Holiday** → **Saturday, 16 August 2031** at the **same time & place**!',
        'Drag **“Adjourn Meeting”** onto **`Sat, 16 Aug 2031`**, avoid the **`15 Aug` trap** (which logs **`wrong_adjournment_date`**!), and note the **VERIFY** flag on what happens if quorum fails AGAIN at the adjourned meeting.',
      ],
      keyObjective:
        'Detect **NO QUORUM (1/2)**, dodge the **15 Aug Independence Day** trap, and drag **Adjourn** onto **Saturday, 16 August 2031** (`adjournedDate: 2031-08-16`).',
    },
    notice: {
      noticeDate: '2031-07-29',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm517c-l1',
          label: 'Original Meeting Date',
          text: 'Board Meeting convened on Friday, 08 August 2031 at 10:30 AM IST at the Registered Office.',
          isDefective: false,
        },
        {
          id: 'm517c-l2',
          label: 'Holiday Adjournment Trap (15 August)',
          text: '“If quorum fails on 08 August 2031, the meeting shall stand adjourned directly to Friday, 15 August 2031 (Independence Day) regardless of National Holiday.”',
          isDefective: true,
          defectType: 'wrong_day_time',
          defectExplanation:
            'Defect! Friday, 15 August 2031 is a National Holiday (Independence Day). Under Sec. 174(4), it must shift to the NEXT succeeding day that is NOT a National Holiday — Saturday, 16 August 2031!',
          citation: 'Sec. 174(4)',
        },
        {
          id: 'm517c-l3',
          label: 'Same Time & Place Rule',
          text: 'Adjourned meeting retains the original time (10:30 AM IST) and venue (402, Riverfront Commerce Tower).',
          isDefective: false,
        },
        {
          id: 'm517c-l4',
          label: 'Repeat-Failure Caveat (VERIFY)',
          text: 'If quorum fails again at the adjourned meeting, note there is no express provision in the 2013 Act.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm517c-chair',
        role: 'Chairperson (Only Director Present)',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Just put Friday, 15 August 2031 on the adjournment notice — Independence Day counts as a normal Friday for Board meetings!',
          legalPoint: 'National Holiday exception u/s 174(4)',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 174(4)',
          csAdvice:
            'Overrule! Sec. 174(4) explicitly excludes National Holidays and shifts adjournment to Saturday, 16 August 2031.',
        },
      },
      {
        id: 'm517c-d2',
        role: 'Director (Absent)',
        name: 'Aarav Patel (Absent)',
        silhouette: 'md',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm517c-d3',
        role: 'Director (Absent)',
        name: 'Neha Shah (Absent)',
        silhouette: 'md',
        stance: 'absent',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm517c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: '15 August is Independence Day (National Holiday)! Shift the adjourned date under Sec. 174(4) to Saturday, 16 August 2031, same time and place.',
          legalPoint: 'Compute exact non-holiday adjourned date',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(4)',
          csAdvice:
            'Sustain the CS and drag Adjourn onto Saturday, 16 August 2031.',
        },
      },
      {
        id: 'm517c-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Also record the VERIFY note that the Companies Act, 2013 has no express provision if quorum fails again at the adjourned Board meeting — cross-check Revised SS-1.',
          legalPoint: 'VERIFY repeat-failure quorum rule',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 174(4) / SS-1 (VERIFY)',
          csAdvice:
            'Sustain the auditor’s note so compliance documentation stays honest and accurate.',
        },
      },
    ],
    resolution: {
      title: 'Meeting Adjourned to Next Non-Holiday — Saturday, 16 August 2031',
      type: 'None',
      text: 'Because quorum failed on Friday, 08 August 2031 (1/2 present) and Friday, 15 August 2031 is Independence Day (National Holiday), the meeting stands adjourned to Saturday, 16 August 2031 at 10:30 AM IST at the same place under Sec. 174(4).',
    },
    discussionItems: [
      {
        id: 'm517c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Confirm Quorum Shortfall (1/2)',
        section: 'Sec. 174(1)',
        raisedBy: 'Company Secretary',
        summary: 'Only Ravi Mehta present (0 VC) vs. required 2 directors.',
      },
      {
        id: 'm517c-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Detect National Holiday (15 Aug 2031)',
        section: 'Sec. 174(4)',
        raisedBy: 'Company Secretary',
        summary: 'Next-week Friday is Independence Day (National Holiday).',
      },
      {
        id: 'm517c-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Drag Adjourn to Saturday, 16 Aug 2031',
        section: 'Sec. 174(4)',
        raisedBy: 'Chairperson',
        summary: 'Next succeeding non-holiday day, same time (10:30 AM) and place.',
      },
      {
        id: 'm517c-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Log Repeat-Failure Gap',
        section: 'SS-1 (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Note absence of express 2013 Act rule if quorum fails again.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Total strength 3 directors: required quorum = 2. Present = 1 → NO QUORUM. Next week (15 Aug) is Independence Day!',
      citation: 'Sec. 174(4)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adj_sat_16',
      adjournmentOptions: [
        {
          id: 'adj_sat_16',
          label: 'Adjourn to Sat 16 Aug 2031 (next non-holiday day).',
          isCorrect: true,
          feedback: 'Correct — avoids the 15 Aug Independence Day National Holiday!',
        },
        {
          id: 'adj_fri_15',
          label: 'Adjourn to Fri 15 Aug 2031 (public holiday date).',
          isCorrect: false,
          feedback: 'Wrong — National Holiday exception u/s 174(4) triggers wrong_adjournment_date!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation:
        'Adjourned to Saturday, 16 August 2031 (skipping 15 August Independence Day National Holiday).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm517c-min-1', label: 'No quorum on 08 Aug 2031 (1/2 present)', keywords: ['no quorum', '1', '08 aug', '8 aug'], weight: 5, hint: 'Record 1/2 directors present on 08 Aug 2031 (no quorum).' },
        { id: 'm517c-min-2', label: '15 Aug identified as National Holiday (Independence Day)', keywords: ['15 aug', 'independence', 'national holiday'], weight: 5, hint: 'State Friday, 15 Aug 2031 is Independence Day (National Holiday).' },
        { id: 'm517c-min-3', label: 'Adjourned to Saturday, 16 Aug 2031 (Sec. 174(4))', keywords: ['16 aug', 'saturday', '174(4)'], weight: 5, hint: 'Specify the adjourned date: Saturday, 16 August 2031.' },
        { id: 'm517c-min-4', label: 'Same time & place + repeat-failure VERIFY note', keywords: ['same time', 'verify', 'ss-1'], weight: 5, hint: 'Confirm same time/place and note the VERIFY caveat on repeat failure.' },
      ],
      modelMinutes:
        'Board Meeting of Friday, 08 August 2031 lacked quorum (1/2 directors present; 0 VC). Same day next week, Friday, 15 August 2031, being Independence Day (National Holiday), the meeting stands adjourned under Sec. 174(4) to the next succeeding non-holiday day — Saturday, 16 August 2031 at 10:30 AM IST at the same venue. VERIFY note logged: no express 2013 Act provision if quorum fails again at adjourned Board meeting; check Revised SS-1.',
    },
    citations: ['Sec. 174(4) (VERIFIED)', 'Sec. 174(1)', 'SS-1 Repeat Failure (VERIFY)'],
    consequences: {
      passNote: 'Holiday adjournment computed accurately (`adjournedDate: 2031-08-16`, dodging Independence Day 15 Aug).',
      failNote: 'Scheduling adjournment on a National Holiday logs compliance flag `wrong_adjournment_date`.',
    },
  },
];
