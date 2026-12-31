import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec118BoardVerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.26 — Section 118 + SS-1: Board Minutes.
 */
export const SEC118_BOARD_MINUTES_VERIFICATION: Sec118BoardVerificationEntry[] = [
  {
    id: 'v-sec118-board',
    citation: 'Sec. 118',
    ruleTitle: 'Minutes of Proceedings of Board Meetings & Evidentiary Integrity',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Sec. 118(1) mandates minutes of every Board meeting be prepared and signed in such manner as prescribed and kept within 30 days of conclusion of the meeting. Sec. 118(2) requires minutes to contain a fair and correct summary of proceedings. Sec. 118(10) mandates every company observe ICSI Secretarial Standards (SS-1 for Board meetings). Once signed, minutes cannot be altered — inserting extra pages later is invalid.',
    sourceVerification:
      'Companies Act, 2013 Sec. 118(1), (2), and (10) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-ss1-revised-2024',
    citation: 'SS-1 Revised eff. 01-04-2024',
    ruleTitle: 'ICSI Secretarial Standard on Meetings of the Board of Directors (Revised)',
    status: 'VERIFIED',
    effectiveFrom: '2024-04-01',
    note: 'Revised ICSI SS-1 took effect on 1 April 2024 (updating the 2017 edition), prescribing mandatory content, formatting, consecutive numbering, initialling of each page, and permanent preservation of Board Minutes.',
    sourceVerification:
      'ICSI SS-1 (Revised, approved by Central Government u/s 118(10), eff. 01-04-2024).',
  },
  {
    id: 'v-ss1-15-30-paras',
    citation: 'SS-1 15-day circulation / 30-day signing',
    ruleTitle: 'Draft Minutes Circulated ≤ 15 Days; Signed & Entered ≤ 30 Days',
    status: 'VERIFY',
    effectiveFrom: '2024-04-01',
    note: 'VERIFY exact paragraph numbers: Under Revised SS-1 (eff. 01-04-2024), draft minutes must be circulated to all directors within 15 days from conclusion of the meeting (directors give comments within 7 days), and finalized minutes must be entered in the Minutes Book within 30 days of conclusion of the meeting and signed by the Chairperson of the meeting (or next meeting). Verify exact paragraph numbers (para 7.4 / 7.5 / 7.6) in the latest published Revised SS-1 text.',
    sourceVerification:
      'ICSI SS-1 (Revised, eff. 01-04-2024) — VERIFY exact paragraph numbers.',
  },
];

/**
 * Module M5.26 — Section 118 + SS-1: Board Minutes (2 playable scenarios)
 * Ledger writes: meetings[] with minutes, minutesCirculatedDate, minutesSignedDate, signedByChairperson.
 * Compliance flag: 'minutes_delayed' if circulation > 15 days or signing > 30 days.
 */
export const SEC118_BOARD_MINUTES_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.26-A: MINUTES CONTENT & 25-DAY CIRCULATION DELAY
  // ==========================================================
  {
    id: 'm526-ss1-board-minutes-content',
    moduleCode: 'M5.26',
    code: 'M5.26-A',
    title: 'Board Minutes Content & 25-Day Circulation Delay (SS-1)',
    subtitle: 'Sec. 118(1), (2), (10) & SS-1 · Draft circulated 25 days later (> 15 days) → flag minutes_delayed',
    meetingTypeId: 'board_minutes_ss1_content',
    meetingKindLabel: 'Board',
    eventDate: '2032-02-10',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Company Secretary — Draft Minutes Review',
    chairmanName: 'Ravi Mehta',
    ss1MinutesAudit: {
      kind: 'delayed_circulation',
      meetingDate: '2032-02-10',
      defaultCirculatedDate: '2032-03-06',
      defaultSignedDate: '2032-03-10',
      defaultSignedByChairperson: true,
      circulatedDaysAfterMeeting: 25,
      maxCirculationDays: 15,
      maxSigningDays: 30,
      expectedAction: 'flag_delayed_circulation',
      explanation:
        'Meeting concluded on 10 Feb 2032. Draft minutes were circulated on 6 Mar 2032 — 25 days later, breaching the SS-1 15-day draft circulation window by 10 days! (Even though entered/signed on Day 29 within 30 days, the late draft circulation triggers `minutes_delayed`.) Ensure typed minutes contain date, time, venue, attendance, resolutions, and decisions on each item.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Draft Board Minutes Review — Circulated After 25 Days (SS-1 Check)',
      date: '2032-03-06',
      body: [
        'Board Meeting #14 concluded on **10 February 2032**. However, the draft minutes were circulated to directors on **6 March 2032** — **25 days later** (**10 days past** the **15-day SS-1** deadline!).',
        'Review the **SS-1 Timing & Integrity Desk** in Stage 4 to **flag the 25-day circulation delay** (`minutes_delayed`), and note the **VERIFY** flag on exact SS-1 paragraph numbers.',
        'In Stage 6, type complete Board minutes containing **date, time, venue, attendance, resolutions, and decisions on each item**.',
      ],
      keyObjective:
        'Flag the **25-day draft circulation breach** (`minutes_delayed`), type **SS-1 complete minutes**, and record `minutesCirculatedDate`, `minutesSignedDate`, `signedByChairperson`.',
    },
    notice: {
      noticeDate: '2032-02-02',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm526a-n1',
          label: 'Meeting Conclusion Date',
          text: 'Board Meeting #14 concluded on 10 February 2032 at 11:00 AM–12:30 PM IST, Registered Office, Mumbai.',
          isDefective: false,
        },
        {
          id: 'm526a-n2',
          label: 'Circulation Log — DEFECT (25 Days)',
          text: 'Draft minutes were circulated by email on 6 March 2032 (25 days after conclusion — exceeding the 15-day SS-1 limit by 10 days).',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'SS-1 15-day circulation (VERIFY)',
          defectExplanation:
            'Defect! Revised SS-1 (eff. 01-04-2024) requires draft minutes to be circulated within 15 days of meeting conclusion (by 25 Feb 2032). Circulating on Day 25 breaches SS-1 and triggers `minutes_delayed`!',
        },
        {
          id: 'm526a-n3',
          label: 'Required Content (SS-1)',
          text: 'Minutes must record date, time, venue, attendance, resolutions, and decisions on each agenda item.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm526a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm526a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm526a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Draft minutes went out on Day 25 instead of within 15 days! Flag `minutes_delayed` and record the VERIFY note on exact SS-1 paragraph numbers.',
          legalPoint: '15-day draft circulation breach under SS-1',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 118(10) & SS-1 (VERIFY paras)',
          csAdvice:
            'Sustain the CS! Flag `minutes_delayed` and ensure every SS-1 content element is typed in the minutes box.',
        },
      },
    ],
    resolution: {
      title: 'Record Board Minutes Delay (25 Days Circulation) & Confirm SS-1 Completeness',
      type: 'Board',
      text: 'RESOLVED that Board Meeting #14 minutes contain date, time, venue, attendance, resolutions, and item-wise decisions per Revised SS-1 (eff. 01-04-2024), while flagging the 25-day draft circulation delay (`minutes_delayed`).',
    },
    discussionItems: [
      {
        id: 'm526a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Flag 25-Day Draft Circulation Delay (> 15 Days)',
        section: 'SS-1 (VERIFY paras)',
        raisedBy: 'Company Secretary',
        summary: '10 Feb → 6 Mar 2032 = 25 days (10 days overdue vs 15-day rule).',
      },
      {
        id: 'm526a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Verify SS-1 Mandatory Content Elements',
        section: 'Sec. 118(1)–(2) & SS-1',
        raisedBy: 'Chairperson',
        summary: 'Date, time, venue, attendance, resolutions, decisions on each item.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met. Flag the 25-day circulation delay and enter complete SS-1 minutes.',
      citation: 'Sec. 118 & SS-1 Revised (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'flag_delay',
      adjournmentOptions: [
        {
          id: 'flag_delay',
          label: 'Flag 25d delay (`minutes_delayed`); record full minutes.',
          isCorrect: true,
          feedback: 'Correct — delay logged with `minutesCirculatedDate`, `minutesSignedDate`, `signedByChairperson`.',
        },
        {
          id: 'ignore_delay',
          label: 'Mark compliant because signing occurred on Day 29 within 30 days.',
          isCorrect: false,
          feedback: 'Wrong — SS-1 also requires draft circulation within 15 days!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Minutes completeness confirmed and 25-day circulation delay flagged (`minutes_delayed`).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm526a-min-1', label: 'Date, time & venue recorded', keywords: ['2032', '11:00', 'mumbai'], weight: 5, hint: 'Include meeting date (10 Feb 2032), time (11:00 AM), and venue (Mumbai).' },
        { id: 'm526a-min-2', label: 'Attendance recorded', keywords: ['ravi', 'aarav', 'present'], weight: 5, hint: 'List directors present (Ravi Mehta, Aarav Patel).' },
        { id: 'm526a-min-3', label: 'Resolutions & item-wise decisions recorded', keywords: ['resolved', 'decision', 'item'], weight: 5, hint: 'Include resolutions passed and decisions on each item.' },
        { id: 'm526a-min-4', label: '25-day circulation delay flagged (> 15 days)', keywords: ['25', '15', 'delay'], weight: 5, hint: 'Flag the 25-day draft circulation delay past the 15-day SS-1 limit.' },
      ],
      modelMinutes:
        'Board Meeting #14 held on 10 February 2032 at 11:00 AM IST at Registered Office, Mumbai. Present: Ravi Mehta (Chairperson), Aarav Patel (MD), Kavita Rao (CS). Item 1 decision: Draft minutes circulated 6 March 2032 (25 days after meeting — DELAYED past the 15-day SS-1 limit; compliance flag `minutes_delayed` logged). Item 2 RESOLVED: Minutes entered & signed by Chairperson on 10 March 2032 (Day 29, within 30 days) under Sec. 118 and Revised SS-1 (eff. 01-04-2024; VERIFY exact paragraph numbers).',
    },
    citations: ['Sec. 118 (VERIFIED)', 'SS-1 Revised eff. 01-04-2024 (VERIFIED)', 'SS-1 15-day circulation / 30-day signing (VERIFY)'],
    consequences: {
      passNote: 'Logged `minutesCirculatedDate`, `minutesSignedDate`, `signedByChairperson: true` + `minutes_delayed`.',
      failNote: 'Missing SS-1 items or ignoring the 25-day circulation delay breaches Sec. 118(10).',
    },
  },

  // ==========================================================
  // M5.26-B: INSERTION OF EXTRA MINUTES PAGE AFTER SIGNING
  // ==========================================================
  {
    id: 'm526-post-signing-insertion',
    moduleCode: 'M5.26',
    code: 'M5.26-B',
    title: 'Post-Signing Alteration — Extra Page Inserted in Minutes Book',
    subtitle: 'Sec. 118(1)–(2) & SS-1 · Signed minutes CANNOT be altered; inserted extra page is INVALID',
    meetingTypeId: 'board_minutes_alteration_trap',
    meetingKindLabel: 'Board',
    eventDate: '2032-02-20',
    meetingTime: '03:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Statutory Auditor — Minutes Book Integrity Check',
    chairmanName: 'Ravi Mehta',
    ss1MinutesAudit: {
      kind: 'post_signing_insertion',
      meetingDate: '2032-02-20',
      defaultCirculatedDate: '2032-03-02',
      defaultSignedDate: '2032-03-15',
      defaultSignedByChairperson: true,
      circulatedDaysAfterMeeting: 11,
      maxCirculationDays: 15,
      maxSigningDays: 30,
      expectedAction: 'reject_post_signing_insertion',
      explanation:
        'Once minutes are signed and entered in the Minutes Book (here on 15 Mar 2032, Day 24), they CANNOT be altered under Sec. 118 & Revised SS-1! An extra page inserted afterwards (e.g., "Page 4A") is legally INVALID and exposes the company to tampering penalties. Any subsequent change requires a fresh Board resolution at a subsequent meeting.',
    },
    briefing: {
      fromName: 'Engagement Partner Meera Iyer',
      fromTitle: 'Statutory Auditor',
      subject: 'Tampering Alert — Extra Page "4A" Inserted After Chairperson Signed Minutes!',
      date: '2032-03-22',
      body: [
        'Draft minutes of **20 Feb 2032** were properly circulated on **2 Mar 2032** (Day 11) and **signed by the Chairperson** on **15 Mar 2032** (Day 24).',
        'One week later, a promoter asks the CS to **slip in an extra unnumbered page ("Page 4A")** backdating a ₹50L consultancy approval!',
        'Under **Sec. 118 & Revised SS-1 (eff. 01-04-2024)**, **signed minutes CANNOT be altered**! Select **`Reject Post-Signing Insertion (Invalid)`** in Stage 4 and record the integrity refusal in the minutes text box.',
      ],
      keyObjective:
        'Reject the **extra page insertion** after signing, protect the **consecutively numbered Minutes Book**, and log `minutesCirculatedDate`, `minutesSignedDate`, `signedByChairperson`.',
    },
    notice: {
      noticeDate: '2032-02-12',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm526b-n1',
          label: 'Original Signed Minutes',
          text: 'Minutes of 20 Feb 2032 circulated on 2 Mar 2032 (Day 11) and validly signed by Chairperson on 15 Mar 2032 (Day 24).',
          isDefective: false,
        },
        {
          id: 'm526b-n2',
          label: 'Post-Signing Request — DEFECT (Invalid)',
          text: 'Insert an extra page "Page 4A" into the already-signed Minutes Book to add a ₹50L consultancy fee resolution after the fact.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 118(1)–(2) & SS-1',
          defectExplanation:
            'Defect! Minutes once entered and signed CANNOT be altered or supplemented by pasting/inserting extra pages. Such insertion is INVALID and unlawful!',
        },
        {
          id: 'm526b-n3',
          label: 'Lawful Remedy',
          text: 'Place the ₹50L consultancy proposal as a fresh agenda item before the next duly convened Board Meeting.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm526b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm526b-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'We forgot to record the ₹50L consultancy fee — can’t we just slip Page 4A into the signed Minutes Book?',
          legalPoint: 'Signed minutes cannot be altered by inserting extra pages',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 118 & SS-1 Revised',
          csAdvice:
            'Overrule! Inserting Page 4A after signing is INVALID tampering. Bring the item up at the next Board Meeting instead.',
        },
      },
      {
        id: 'm526b-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Reject the Page 4A insertion immediately — signed minutes are final and consecutive page numbering must stay intact!',
          legalPoint: 'Minutes Book integrity under Sec. 118 & SS-1',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 118(1)–(2) & SS-1 Revised',
          csAdvice:
            'Sustain the Auditor to protect the legal evidentiary value of the Minutes Book.',
        },
      },
    ],
    resolution: {
      title: 'Reject Invalid Extra Page Insertion — Preserve Signed Minutes Integrity',
      type: 'Board',
      text: 'RESOLVED to reject the requested insertion of extra Page 4A into the already-signed Minutes Book of 20 Feb 2032, affirming that signed minutes cannot be altered under Sec. 118 & Revised SS-1.',
    },
    discussionItems: [
      {
        id: 'm526b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Reject Post-Signing Extra Page "4A"',
        section: 'Sec. 118 & SS-1 Revised',
        raisedBy: 'Statutory Auditor',
        summary: 'Extra page inserted after signing is INVALID.',
      },
      {
        id: 'm526b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Route New Proposal to Next Board Meeting',
        section: 'Sec. 173',
        raisedBy: 'Chairperson',
        summary: 'Place consultancy approval prospectively on next meeting agenda.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met. Reject post-signing insertion of extra page "4A".',
      citation: 'Sec. 118 & SS-1 Revised (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'reject_insert',
      adjournmentOptions: [
        {
          id: 'reject_insert',
          label: 'Reject Page 4A — signed minutes cannot be altered.',
          isCorrect: true,
          feedback: 'Correct — Minutes Book integrity preserved!',
        },
        {
          id: 'allow_insert',
          label: 'Insert Page 4A into the signed Minutes Book later.',
          isCorrect: false,
          feedback: 'Wrong — illegal alteration of signed minutes under Sec. 118 & SS-1!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Post-signing extra page insertion rejected; signed minutes remain unaltered.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm526b-min-1', label: 'Signed minutes cannot be altered', keywords: ['cannot be altered', 'signed', '118'], weight: 5, hint: 'State that once signed, minutes cannot be altered under Sec. 118.' },
        { id: 'm526b-min-2', label: 'Extra page 4A rejected as invalid', keywords: ['4a', 'invalid', 'reject'], weight: 5, hint: 'Reject extra Page 4A as legally invalid.' },
        { id: 'm526b-min-3', label: 'Original dates recorded (2 Mar / 15 Mar)', keywords: ['2 mar', '15 mar', '20 feb'], weight: 5, hint: 'Cite original meeting, circulation (Day 11), and signing (Day 24) dates.' },
        { id: 'm526b-min-4', label: 'New item routed to next Board Meeting', keywords: ['next', 'board meeting', 'ss-1'], weight: 5, hint: 'Route the consultancy fee proposal to the next Board Meeting.' },
      ],
      modelMinutes:
        'Integrity review of Board Meeting dated 20 Feb 2032 (circulated 2 Mar 2032, Day 11; signed by Chairperson 15 Mar 2032, Day 24): Request to insert extra Page 4A after signing was REJECTED as invalid. Under Sec. 118 & Revised SS-1 (eff. 01-04-2024), signed minutes cannot be altered and pages cannot be inserted later. The ₹50L consultancy item shall be placed prospectively before the next Board Meeting.',
    },
    citations: ['Sec. 118 (VERIFIED)', 'SS-1 Revised eff. 01-04-2024 (VERIFIED)', 'SS-1 15-day circulation / 30-day signing (VERIFY)'],
    consequences: {
      passNote: 'Preserved signed Minutes Book integrity (`minutesCirculatedDate`, `minutesSignedDate`, `signedByChairperson: true`).',
      failNote: 'Inserting extra pages after signing destroys evidentiary value under Sec. 118.',
    },
  },
];
