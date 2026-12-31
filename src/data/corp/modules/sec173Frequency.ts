import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec173VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.15 — Section 173: Board Meeting Frequency, First Meeting & 120-Day Gap.
 */
export const SEC173_FREQUENCY_VERIFICATION: Sec173VerificationEntry[] = [
  {
    id: 'v-sec173-1',
    citation: 'Sec. 173(1)',
    ruleTitle: 'First Board Meeting (30 Days) & Four Meetings / 120-Day Gap',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Every company must hold the First Meeting of its Board of Directors within 30 days of incorporation. Thereafter, it must hold a minimum of 4 Board Meetings every year such that not more than 120 days intervene between two consecutive meetings.',
    sourceVerification:
      'Companies Act, 2013 Sec. 173(1) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-sec173-5',
    citation: 'Sec. 173(5)',
    ruleTitle: 'OPC, Small Company & Dormant Company Relaxation (2 Meetings / 90-Day Gap)',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'A One Person Company (OPC), Small Company, or Dormant Company is deemed to have complied with Sec. 173 if at least 1 Board Meeting has been conducted in each half of a calendar year and the gap between the two meetings is not less than 90 days.',
    sourceVerification:
      'Companies Act, 2013 Sec. 173(5) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-sec173-startup',
    citation: 'Start-up 2-meeting exemption source',
    ruleTitle: 'Private Company Start-up Exemption Extension',
    status: 'VERIFY',
    effectiveFrom: '2017-06-13',
    note: 'VERIFY current notification source: Private companies recognised as DPIIT Start-ups received a Sec. 173(5)-style relaxation (1 meeting per half calendar year, gap ≥ 90 days) via MCA Exemption Notification G.S.R. 583(E) dated 13 June 2017 (subject to no default u/s 137 / 92). Verify current consolidated MCA exemption notification text and DPIIT recognition conditions.',
    sourceVerification:
      'MCA Notification G.S.R. 583(E) (13-06-2017) amending Sec. 462 exemptions — verify current wording.',
  },
];

/**
 * Module M5.15 — Section 173: Frequency, First Meeting & 120-Day Gap (3 playable scenarios)
 * Ledger writes: meetings[] entry with type: 'Board', withinFirst30Days, gapDays, meetingsThisYear.
 * Compliance flags: 'first_board_meeting_late' | 'board_gap_exceeds_120' if missed.
 */
export const SEC173_FREQUENCY_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.15-A: FIRST BOARD MEETING (30-DAY DEADLINE)
  // ==========================================================
  {
    id: 'm515-first-board-meeting',
    moduleCode: 'M5.15',
    code: 'M5.15-A',
    title: 'First Board Meeting — 30-Day Incorporation Deadline',
    subtitle: 'Sec. 173(1) · Incorporated 1 April → proposed 5 May (Day 34 breach vs. 30 April limit)',
    meetingTypeId: 'first_board',
    meetingKindLabel: 'Board',
    eventDate: '2031-05-05',
    meetingTime: '10:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — First Board Meeting Calendar Review',
    chairmanName: 'Ravi Mehta',
    boardFrequencyAudit: {
      kind: 'first_meeting',
      incorporationDate: '2031-04-01',
      lastValidDate: '2031-04-30',
      proposedDate: '2031-05-05',
      calendarReadoutBy: 'Kavita Rao (Company Secretary)',
      calendarReadoutQuote:
        '“Aarav was incorporated on 1 April 2031. Under Sec. 173(1), Day 30 falls on 30 April 2031 — the proposed 5 May 2031 slot is 34 days post-incorporation and breaches the statute! Drag BM-1 onto a compliant April slot.”',
      expectedMinMeetings: 1,
      initialMeetings: [
        {
          id: 'bm-first',
          label: 'BM-1 (First Board Meeting)',
          proposedDate: '2031-05-05',
          note: 'Currently proposed on Day 34 (5 days LATE vs. 30 Apr 2031).',
        },
      ],
      timelineSlots: [
        {
          id: 'slot-apr-18',
          label: '18 Apr 2031 (Day 18)',
          date: '2031-04-18',
          half: 'H1',
          compliant: true,
          hint: 'Within 30 days of 1 April 2031.',
        },
        {
          id: 'slot-apr-28',
          label: '28 Apr 2031 (Day 28)',
          date: '2031-04-28',
          half: 'H1',
          compliant: true,
          hint: 'Safe buffer before 30 April statutory deadline.',
        },
        {
          id: 'slot-apr-30',
          label: '30 Apr 2031 (Day 30)',
          date: '2031-04-30',
          half: 'H1',
          compliant: true,
          hint: 'Last permissible statutory date under Sec. 173(1).',
        },
        {
          id: 'slot-may-05',
          label: '05 May 2031 (Day 34 · LATE)',
          date: '2031-05-05',
          half: 'H1',
          compliant: false,
          hint: 'Breaches Sec. 173(1) — triggers first_board_meeting_late!',
        },
      ],
      expectedSlotIds: ['slot-apr-18', 'slot-apr-28', 'slot-apr-30'],
      explanation:
        'Incorporated 1 April 2031 → last valid date is 30 April 2031 (30 days inclusive). Holding BM-1 on 5 May 2031 breaches Sec. 173(1) and flags `first_board_meeting_late`.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Calendar Alert: Draft First Board Meeting Set for 5 May (Day 34!)',
      date: '2031-04-12',
      body: [
        'Aarav Technologies was incorporated on **1 April 2031**. Under **Sec. 173(1)**, the **First Board Meeting** must be held **within 30 days of incorporation** — meaning on or before **30 April 2031**.',
        'The promoter’s draft notice proposes **5 May 2031** (34 days post-incorporation — **5 days late**!).',
        'Flag the date defect in the notice, **compute the last valid date (`2031-04-30`)**, drag **BM-1** onto a compliant April slot on the **Timeline Desk** in Stage 4, and rule on objections from the **Chairperson** and **Company Secretary**.',
      ],
      keyObjective:
        'Catch the **5 May** breach, compute the **30 April 2031** deadline under **Sec. 173(1)**, and drag **BM-1** inside the 30-day window (`withinFirst30Days: true`).',
    },
    notice: {
      noticeDate: '2031-04-10',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm515a-l1',
          label: 'Incorporation Reference',
          text: 'Certificate of Incorporation issued on 01 April 2031 (CIN: U72900MH2021PTC0DEMO).',
          isDefective: false,
        },
        {
          id: 'm515a-l2',
          label: 'Proposed First Board Meeting Date (Trap)',
          text: '“The First Meeting of the Board of Directors shall be convened on Monday, 05 May 2031 at 10:30 AM IST at the Registered Office.”',
          isDefective: true,
          defectType: 'wrong_day_time',
          defectExplanation:
            'Defect! Sec. 173(1) mandates holding the First Board Meeting within 30 days of incorporation (01 Apr 2031 → last valid date 30 Apr 2031). 05 May 2031 is Day 34 — 5 days late!',
          citation: 'Sec. 173(1)',
        },
        {
          id: 'm515a-l3',
          label: 'Notice & VC Option (Sec. 173(3)–(4))',
          text: 'At least 7 days’ written notice given to all directors with video-conferencing participation option available.',
          isDefective: false,
        },
        {
          id: 'm515a-l4',
          label: 'First Board Agenda Items',
          text: 'Appointment of Chairperson, taking note of COI/MOA/AOA, bank account opening, and first statutory auditor appointment u/s 139(6).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm515a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Let’s push the First Board Meeting to 5 May 2031 — 30 days probably means “next month”, right?',
          legalPoint: 'Confusion between 30 days and calendar month end',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(1)',
          csAdvice:
            'Overrule the Chairperson! Sec. 173(1) strictly specifies 30 days from incorporation: 1 April → on or before 30 April 2031.',
        },
      },
      {
        id: 'm515a-cs',
        role: 'Company Secretary (Calendar Readout)',
        name: 'Kavita Rao (Company Secretary)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Reading the calendar: COI is 1 April 2031. Adding 30 days gives a hard cutoff of 30 April 2031! Please drag BM-1 onto 18, 28, or 30 April on the timeline below.',
          legalPoint: 'Enforce 30-day statutory First Board Meeting window',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(1)',
          csAdvice:
            'Sustain the Company Secretary and reschedule BM-1 on or before 30 April 2031.',
        },
      },
      {
        id: 'm515a-d1',
        role: 'Director',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515a-d2',
        role: 'Director',
        name: 'Aarav Patel (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515a-d3',
        role: 'Independent Director (Observer)',
        name: 'Meera Nair (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515a-aud',
        role: 'Statutory Auditor (First Audit Invite)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Log `withinFirst30Days` accurately in the Board register! Any First Board Meeting held after 30 April triggers penalty exposure u/s 173(4) and flag `first_board_meeting_late`.',
          legalPoint: 'Log statutory penalty & compliance flag if overdue',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(1) & 173(4)',
          csAdvice:
            'Sustain the auditor’s reminder to preserve accurate compliance audit logs.',
        },
      },
    ],
    resolution: {
      title: 'Reschedule & Convene First Board Meeting Within 30 Days of Incorporation',
      type: 'Board',
      text: 'RESOLVED THAT the proposed date of 05 May 2031 be rescinded and the First Meeting of the Board of Directors of Aarav Technologies be convened on or before 30 April 2031 in strict compliance with Section 173(1) of the Companies Act, 2013.',
    },
    discussionItems: [
      {
        id: 'm515a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute 30-Day Incorporation Deadline',
        section: 'Sec. 173(1)',
        raisedBy: 'Company Secretary',
        summary: 'COI date 01 April 2031 → last valid date 30 April 2031 (proposed 05 May is Day 34).',
      },
      {
        id: 'm515a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Reschedule BM-1 on the Timeline',
        section: 'Sec. 173(1)',
        raisedBy: 'Chairperson',
        summary: 'Drag BM-1 onto a compliant April slot (18, 28, or 30 April 2031).',
      },
      {
        id: 'm515a-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Penalty Notice u/s 173(4)',
        section: 'Sec. 173(4)',
        raisedBy: 'Statutory Auditor',
        summary: 'Note officer-in-default liability and compliance flag if first meeting notice defaults.',
      },
      {
        id: 'm515a-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'First Board Organisational Business',
        section: 'Sec. 139(6) / Sec. 173',
        raisedBy: 'Board',
        summary: 'Approve taking note of COI, bank account mandate, and first auditor appointment.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board Meeting quorum: 1/3rd of total strength (4 directors) or 2 directors, whichever is higher → 2 directors required (Sec. 174(1)). 4 directors present.',
      citation: 'Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'Quorum met (4≥2); hold BM-1 within 30d.',
          isCorrect: true,
          feedback: 'Correct — Board quorum of 2 directors is met.',
        },
        {
          id: 'adj_may',
          label: 'Keep 5 May 2031 date and adjourn to June.',
          isCorrect: false,
          feedback: 'Wrong — that breaches the 30-day deadline under Sec. 173(1).',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Board resolution passed (3 support vs 1 object). BM-1 rescheduled inside the 30-day window (by 30 April 2031).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm515a-min-1', label: 'COI date (1 April 2031) & 30-day rule (Sec. 173(1))', keywords: ['1 april', '01 apr', '30 day', '173'], weight: 5, hint: 'Cite incorporation date 1 April 2031 and the 30-day rule under Sec. 173(1).' },
        { id: 'm515a-min-2', label: 'Last valid date computed as 30 April 2031', keywords: ['30 april', '30 apr', '2031-04-30'], weight: 5, hint: 'State the last valid date clearly: 30 April 2031.' },
        { id: 'm515a-min-3', label: '5 May 2031 flagged as defective / late', keywords: ['5 may', '05 may', 'late', 'defect', '34'], weight: 5, hint: 'Flag that 5 May 2031 was Day 34 and therefore late.' },
        { id: 'm515a-min-4', label: 'Board resolution passed & rescheduled', keywords: ['reschedule', 'passed', 'board', 'within 30'], weight: 5, hint: 'Confirm the Board rescheduled BM-1 within the 30-day window.' },
      ],
      modelMinutes:
        'Board review held pursuant to Sec. 173(1). Company incorporated on 1 April 2031; statutory last valid date for First Board Meeting computed as 30 April 2031 (30 days inclusive). Proposed date of 5 May 2031 (Day 34) was flagged as defective and late. Board resolution passed rescheduling BM-1 within 30 days (on or before 30 April 2031) in compliance with Sec. 173(1), avoiding Sec. 173(4) officer penalties.',
    },
    citations: ['Sec. 173(1) (VERIFIED)', 'Sec. 173(4)', 'Sec. 174(1)'],
    consequences: {
      passNote: 'First Board Meeting rescheduled inside the 30-day deadline (by 30 April 2031) and recorded with type: Board, withinFirst30Days: true.',
      failNote: 'Missing the 30-day First Board Meeting deadline logs compliance flag `first_board_meeting_late` and exposes officers to Sec. 173(4) default penalties.',
    },
  },

  // ==========================================================
  // M5.15-B: FOUR MEETINGS / 120-DAY GAP BREACH
  // ==========================================================
  {
    id: 'm515-four-meetings-120-gap',
    moduleCode: 'M5.15',
    code: 'M5.15-B',
    title: 'Four Meetings & 120-Day Maximum Gap',
    subtitle: 'Sec. 173(1) · Only 3 meetings scheduled with a 140-day gap (Jan 15 → Jun 4)',
    meetingTypeId: 'board_frequency',
    meetingKindLabel: 'Board',
    eventDate: '2031-06-04',
    meetingTime: '11:00 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Company Secretary — Annual Board Calendar Audit',
    chairmanName: 'Ravi Mehta',
    boardFrequencyAudit: {
      kind: 'gap_120',
      calendarReadoutBy: 'Kavita Rao (Company Secretary)',
      calendarReadoutQuote:
        '“Aarav’s draft calendar has only 3 Board Meetings — 15 Jan, 4 Jun (140-day gap!), and 25 Sep! Under Sec. 173(1), non-exempt companies need at least 4 meetings/year with NO gap exceeding 120 days. Drag all 4 meetings onto compliant slots!”',
      expectedMinMeetings: 4,
      maxGapDays: 120,
      initialMeetings: [
        { id: 'bm-1', label: 'BM-1 (Q1)', proposedDate: '2031-01-15', note: 'Baseline Q1 meeting.' },
        { id: 'bm-2', label: 'BM-2 (Q2)', proposedDate: '2031-06-04', note: '140-day gap after BM-1 (BREACH > 120 days!).' },
        { id: 'bm-3', label: 'BM-3 (Q3)', proposedDate: '2031-09-25', note: '113 days after BM-2.' },
        { id: 'bm-4', label: 'BM-4 (Q4 · Missing)', proposedDate: '2031-12-10', note: 'Add 4th annual meeting to meet minimum 4/year.' },
      ],
      timelineSlots: [
        { id: 'slot-jan-15', label: '15 Jan 2031', date: '2031-01-15', half: 'H1', compliant: true, hint: 'Q1 slot (Day 0).' },
        { id: 'slot-apr-20', label: '20 Apr 2031', date: '2031-04-20', half: 'H1', compliant: true, hint: '95 days after 15 Jan (≤ 120d).' },
        { id: 'slot-aug-05', label: '05 Aug 2031', date: '2031-08-05', half: 'H2', compliant: true, hint: '107 days after 20 Apr (≤ 120d).' },
        { id: 'slot-nov-20', label: '20 Nov 2031', date: '2031-11-20', half: 'H2', compliant: true, hint: '107 days after 05 Aug (≤ 120d).' },
      ],
      expectedSlotIds: ['slot-jan-15', 'slot-apr-20', 'slot-aug-05', 'slot-nov-20'],
      explanation:
        'Non-exempt companies require at least 4 Board Meetings per year with ≤ 120 days between consecutive meetings. Replacing 4 Jun (140d gap) with 20 Apr (95d), 5 Aug (107d), and 20 Nov (107d) cures both breaches!',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Annual Calendar Breach: Only 3 Meetings & 140-Day Gap (Jan 15 → Jun 4)',
      date: '2031-06-04',
      body: [
        'Audit of Aarav’s 2031 Board calendar reveals two **Sec. 173(1)** defects: **(1)** only **3 Board Meetings** scheduled (vs. minimum **4/year**), and **(2)** a **140-day gap** between **15 January 2031** and **4 June 2031** (`> 120 days`).',
        'Flag the gap breach in the notice, **drag all 4 Board Meetings (BM-1 to BM-4)** onto compliant timeline slots in Stage 4 (`15 Jan`, `20 Apr`, `5 Aug`, `20 Nov`) so **every consecutive gap is ≤ 120 days**, and log `meetingsThisYear: 4` and exact `gapDays`.',
      ],
      keyObjective:
        'Flag the **140-day gap (>120d)**, identify the **minimum 4 Board Meetings/year**, and schedule all 4 meetings on the timeline with **consecutive gaps ≤ 120 days**.',
    },
    notice: {
      noticeDate: '2031-05-24',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm515b-l1',
          label: 'Previous Meeting Date',
          text: 'BM-1 of FY 2031 was held on Wednesday, 15 January 2031.',
          isDefective: false,
        },
        {
          id: 'm515b-l2',
          label: '3-Meeting / 140-Day Gap Calendar (Trap)',
          text: '“Board resolved to hold only 3 meetings in calendar year 2031, with BM-2 convened on 04 June 2031 (140 days after BM-1) to save administrative effort.”',
          isDefective: true,
          defectType: 'wrong_day_time',
          defectExplanation:
            'Defect! Sec. 173(1) requires at least 4 Board Meetings per year and NOT MORE than 120 days between two consecutive meetings. 15 Jan → 04 Jun = 140 days (20-day breach!).',
          citation: 'Sec. 173(1)',
        },
        {
          id: 'm515b-l3',
          label: '7-Day Notice Check (Sec. 173(3))',
          text: 'Minimum 7 days’ notice circulated to every director at their registered address / email.',
          isDefective: false,
        },
        {
          id: 'm515b-l4',
          label: 'Compliance Audit Note',
          text: 'Non-compliance with notice / scheduling attracts Sec. 173(4) officer penalties and annual secretarial audit observations.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm515b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Three long meetings a year cover everything — can’t we just skip the fourth meeting and accept a 140-day gap between BM-1 and BM-2?',
          legalPoint: 'Skipping 4th meeting and exceeding 120-day gap',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(1)',
          csAdvice:
            'Overrule! Non-exempt companies cannot drop below 4 meetings per year or exceed the 120-day gap ceiling.',
        },
      },
      {
        id: 'm515b-cs',
        role: 'Company Secretary (Calendar Readout)',
        name: 'Kavita Rao (Company Secretary)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Day count check: Jan 15 → Jun 4 = 16 + 28 + 31 + 30 + 31 + 4 = 140 days! That breaks the 120-day cap by 20 days. Drag all 4 meetings onto the compliant timeline slots.',
          legalPoint: '140-day gap breach & 4-meeting minimum',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(1)',
          csAdvice:
            'Sustain the Company Secretary and rebuild the 4-meeting annual schedule with gaps ≤ 120 days.',
        },
      },
      {
        id: 'm515b-d1',
        role: 'Director',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515b-d2',
        role: 'Director',
        name: 'Aarav Patel (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515b-d3',
        role: 'Independent Director',
        name: 'Meera Nair (ID)',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515b-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Record exact `gapDays` and `meetingsThisYear` in the ledger and trigger `board_gap_exceeds_120` whenever the 120-day breach is left uncured.',
          legalPoint: 'Accurate Board frequency logging for MGT-7 disclosure',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(1) & MGT-7',
          csAdvice:
            'Sustain — Board meeting dates and count must be accurately disclosed in Annual Return (MGT-7).',
        },
      },
    ],
    resolution: {
      title: 'Regularise Annual Board Calendar — 4 Meetings & Max 120-Day Gap',
      type: 'Board',
      text: 'RESOLVED THAT the annual Board Meeting calendar for 2031 be revised to convene a minimum of four (4) meetings on 15 January, 20 April, 05 August, and 20 November 2031, ensuring no interval exceeds 120 days under Section 173(1).',
    },
    discussionItems: [
      {
        id: 'm515b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Calculate Exact Gap (15 Jan → 4 Jun)',
        section: 'Sec. 173(1)',
        raisedBy: 'Company Secretary',
        summary: 'Confirm exact day count equals 140 days, exceeding the 120-day statutory ceiling by 20 days.',
      },
      {
        id: 'm515b-d2',
        itemNumber: 'Item 2',
        kind: 'Ordinary',
        title: 'Confirm Minimum 4 Meetings / Year',
        section: 'Sec. 173(1)',
        raisedBy: 'Chairperson',
        summary: 'Reject the 3-meeting proposal; non-exempt companies require ≥ 4 Board Meetings annually.',
      },
      {
        id: 'm515b-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Drag 4 Meetings onto Compliant Timeline',
        section: 'Sec. 173(1)',
        raisedBy: 'Company Secretary',
        summary: '15 Jan → 20 Apr (95d) → 5 Aug (107d) → 20 Nov (107d). Every gap ≤ 120 days.',
      },
      {
        id: 'm515b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Annual Return & Board Report Disclosure',
        section: 'Sec. 134 / MGT-7',
        raisedBy: 'Statutory Auditor',
        summary: 'Record `gapDays`, `meetingsThisYear: 4`, and log any breach truthfully.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board quorum met (4 directors present ≥ 2 required u/s 174(1)).',
      citation: 'Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'Quorum met (4≥2); set 4-meeting calendar (gaps ≤120d).',
          isCorrect: true,
          feedback: 'Correct — Board quorum met and calendar cured.',
        },
        {
          id: 'adj_skip',
          label: 'Cancel BM-2 and combine into a single annual Board meeting.',
          isCorrect: false,
          feedback: 'Wrong — directly breaches Sec. 173(1).',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Board passed the revised 4-meeting calendar (3 support vs 1 object), curing the 140-day gap down to max 107 days.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm515b-min-1', label: '140-day gap breach flagged (vs. 120-day limit)', keywords: ['140', '120', 'gap', 'breach'], weight: 5, hint: 'Explicitly flag the 140-day gap exceeding the 120-day cap.' },
        { id: 'm515b-min-2', label: 'Minimum 4 meetings per year stated (Sec. 173(1))', keywords: ['4', 'four', 'minimum', '173'], weight: 5, hint: 'State that at least 4 Board Meetings per year are mandatory under Sec. 173(1).' },
        { id: 'm515b-min-3', label: 'Revised compliant schedule (95d / 107d gaps)', keywords: ['20 apr', '5 aug', '20 nov', '95', '107'], weight: 5, hint: 'Record the revised dates keeping every gap ≤ 120 days.' },
        { id: 'm515b-min-4', label: 'Board resolution passed', keywords: ['passed', 'board', 'approved', 'resolved'], weight: 5, hint: 'Note the Board passed the revised annual calendar.' },
      ],
      modelMinutes:
        'Board calendar audit noted only 3 meetings scheduled in 2031 with a 140-day gap between 15 Jan 2031 and 4 Jun 2031, breaching the 120-day maximum under Sec. 173(1). Minimum of 4 Board Meetings per year confirmed. Board passed resolution adopting revised compliant schedule: 15 Jan, 20 Apr (95d gap), 5 Aug (107d gap), and 20 Nov 2031 (107d gap). All consecutive gaps ≤ 120 days.',
    },
    citations: ['Sec. 173(1) (VERIFIED)', 'Sec. 173(4)', 'Sec. 174(1)'],
    consequences: {
      passNote: '140-day gap breach caught, minimum 4 meetings confirmed, and compliant schedule (max 107-day gap) recorded on ledger.',
      failNote: 'Uncured >120-day gap triggers compliance flag `board_gap_exceeds_120` and Sec. 173(1)/(4) default exposure.',
    },
  },

  // ==========================================================
  // M5.15-C: SEC. 173(5) SMALL COMPANY EXEMPTION TRAP
  // ==========================================================
  {
    id: 'm515-sec173-5-small-company',
    moduleCode: 'M5.15',
    code: 'M5.15-C',
    title: 'Sec. 173(5) Small Company Exemption Trap',
    subtitle: 'Sec. 173(5) · Client demands 4 meetings for a Small Company — only 1 per half-year (gap ≥ 90 days) required',
    meetingTypeId: 'board_small_company',
    meetingKindLabel: 'Board',
    eventDate: '2031-09-15',
    meetingTime: '02:00 PM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Chairperson — Small Company Compliance Review (Sec. 173(5))',
    chairmanName: 'Ravi Mehta',
    boardFrequencyAudit: {
      kind: 'sec173_5_exemption',
      calendarReadoutBy: 'Kavita Rao (Company Secretary)',
      calendarReadoutQuote:
        '“This client qualifies as a Small Company (paid-up ₹2 Cr, turnover ₹18 Cr). Under Sec. 173(5), only 1 Board Meeting in each half of the calendar year is required with a gap of AT LEAST 90 days — four meetings are NOT required! Drag BM-1 (H1) and BM-2 (H2) onto compliant slots ≥ 90 days apart.”',
      expectedMinMeetings: 2,
      minGapDays: 90,
      initialMeetings: [
        { id: 'bm-h1', label: 'BM-1 (First Half H1)', proposedDate: '2031-03-10', note: 'Place in Jan–Jun half-year.' },
        { id: 'bm-h2', label: 'BM-2 (Second Half H2)', proposedDate: '2031-09-15', note: 'Place in Jul–Dec half-year (≥ 90d after BM-1).' },
      ],
      timelineSlots: [
        { id: 'slot-mar-10', label: '10 Mar 2031 (H1)', date: '2031-03-10', half: 'H1', compliant: true, hint: 'Valid H1 slot.' },
        { id: 'slot-jun-20', label: '20 Jun 2031 (H1 · too close to Jul)', date: '2031-06-20', half: 'H1', compliant: false, hint: 'Risky if paired with early July (< 90 days gap!).' },
        { id: 'slot-sep-15', label: '15 Sep 2031 (H2 · 189d gap)', date: '2031-09-15', half: 'H2', compliant: true, hint: 'Valid H2 slot — 189 days after 10 Mar (≥ 90d!).' },
        { id: 'slot-jul-15', label: '15 Jul 2031 (H2 · 25d from Jun 20)', date: '2031-07-15', half: 'H2', compliant: false, hint: 'If paired with 20 Jun, gap is only 25 days (< 90d breach!).' },
      ],
      expectedSlotIds: ['slot-mar-10', 'slot-sep-15'],
      explanation:
        'Under Sec. 173(5), a Small Company / OPC / Dormant Company needs only 1 meeting per half of the calendar year with a gap ≥ 90 days (e.g., 10 Mar & 15 Sep = 189 days). Demanding 4 meetings is a classic exemption trap. (Start-up 2-meeting notification source marked VERIFY.)',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Exemption Trap: Client Insists Small Company Must Hold 4 Board Meetings',
      date: '2031-09-15',
      body: [
        'A client’s external advisor is demanding a **penalty provision** because a qualifying **Small Company** (OPC / Small / Dormant category) held only **2 Board Meetings** instead of 4!',
        'Apply **Sec. 173(5)**: only **1 meeting in each half of the calendar year** is required, provided the gap between the two meetings is **NOT less than 90 days**. *(Note: Check **Start-up 2-meeting exemption source — VERIFY** G.S.R. 583(E) for private start-ups.)*',
        'Flag the over-compliance trap in the notice, **drag BM-1 (H1) and BM-2 (H2)** onto `10 Mar` and `15 Sep` (**189-day gap ≥ 90d**), and confirm 4 meetings are NOT required.',
      ],
      keyObjective:
        'Overrule the demand for **4 meetings**, apply **Sec. 173(5)** (**1 per half-year, gap ≥ 90 days**), note the **VERIFY** flag on the Start-up exemption source, and schedule `10 Mar` + `15 Sep`.',
    },
    notice: {
      noticeDate: '2031-09-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm515c-l1',
          label: 'Small Company Eligibility',
          text: 'Test entity qualifies as a Small Company (paid-up capital ₹2 Cr, turnover ₹18 Cr — not a holding/subsidiary/Sec. 8 company).',
          isDefective: false,
        },
        {
          id: 'm515c-l2',
          label: 'False 4-Meeting Demand (Trap)',
          text: '“Regardless of Small Company status, Sec. 173(1) strictly requires 4 Board Meetings per year with max 120-day gap; holding 2 meetings (10 Mar & 15 Sep) is a default.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Under Sec. 173(5), an OPC, Small Company, or Dormant Company complies by holding just 1 meeting in each half of the calendar year with a gap ≥ 90 days. Holding 4 meetings is NOT required!',
          citation: 'Sec. 173(5)',
        },
        {
          id: 'm515c-l3',
          label: '90-Day Minimum Gap Rule',
          text: 'Gap between the H1 meeting and H2 meeting must be not less than 90 days (e.g., 10 Mar → 15 Sep = 189 days).',
          isDefective: false,
        },
        {
          id: 'm515c-l4',
          label: 'Start-up Extension Note (VERIFY)',
          text: 'DPIIT-recognised private Start-ups enjoy a parallel 2-meeting relaxation subject to MCA Exemption Notification wording.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm515c-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'The client’s advisor says EVERY private company must hold 4 Board Meetings! Should we self-report a Sec. 173(1) default?',
          legalPoint: 'Applying Sec. 173(1) to a Small Company exempt u/s 173(5)',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 173(5)',
          csAdvice:
            'Overrule! Do NOT self-report a non-existent default — Small Companies are explicitly covered by Sec. 173(5) (2 meetings/year, ≥90-day gap).',
        },
      },
      {
        id: 'm515c-cs',
        role: 'Company Secretary (Calendar Readout)',
        name: 'Kavita Rao (Company Secretary)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Watch the calendar trap: 20 Jun + 15 Jul gives 1 meeting per half-year BUT only a 25-day gap (< 90d)! Drag BM-1 to 10 Mar (H1) and BM-2 to 15 Sep (H2) for a 189-day gap.',
          legalPoint: 'Enforce ≥ 90-day minimum gap between H1 and H2',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(5)',
          csAdvice:
            'Sustain the CS! Both halves of the calendar year AND the ≥ 90-day minimum gap must be satisfied.',
        },
      },
      {
        id: 'm515c-d1',
        role: 'Director',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515c-d2',
        role: 'Director',
        name: 'Aarav Patel (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm515c-d3',
        role: 'Advisor Observer',
        name: 'Rohan Desai (Advisor)',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'member',
      },
      {
        id: 'm515c-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Include a VERIFY flag in the memo before extending Sec. 173(5) analogy to DPIIT Start-ups — check current MCA Exemption Notification wording (G.S.R. 583(E)).',
          legalPoint: 'VERIFY start-up 2-meeting exemption source',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'G.S.R. 583(E) (VERIFY)',
          csAdvice:
            'Sustain — Sec. 173(5) is VERIFIED for OPC/Small/Dormant, while the Start-up notification source carries a VERIFY flag.',
        },
      },
    ],
    resolution: {
      title: 'Confirm Sec. 173(5) Compliance — Two Half-Yearly Meetings (≥ 90-Day Gap)',
      type: 'Board',
      text: 'RESOLVED THAT pursuant to Section 173(5) of the Companies Act, 2013, the Board records that four (4) meetings are NOT required for a qualifying Small Company, and confirms compliance via BM-1 (10 March 2031, H1) and BM-2 (15 September 2031, H2 — 189-day gap ≥ 90 days).',
    },
    discussionItems: [
      {
        id: 'm515c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Confirm Small Company Qualification',
        section: 'Sec. 2(85) & Sec. 173(5)',
        raisedBy: 'Company Secretary',
        summary: 'Confirm paid-up capital and turnover qualify under Small Company definition (no exclusions).',
      },
      {
        id: 'm515c-d2',
        itemNumber: 'Item 2',
        kind: 'Ordinary',
        title: 'Apply Sec. 173(5) (Not 4-Meeting Rule)',
        section: 'Sec. 173(5)',
        raisedBy: 'Chairperson',
        summary: 'One meeting in H1 + one in H2 suffices; reject unnecessary default self-reporting.',
      },
      {
        id: 'm515c-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Verify ≥ 90-Day Minimum Gap',
        section: 'Sec. 173(5)',
        raisedBy: 'Company Secretary',
        summary: 'Drag BM-1 to 10 Mar (H1) and BM-2 to 15 Sep (H2) → 189-day gap (≥ 90 days).',
      },
      {
        id: 'm515c-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Note Start-up Exemption Source',
        section: 'G.S.R. 583(E) (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Flag start-up 2-meeting exemption notification source for live verification.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Board quorum met (3 directors present ≥ 2 required u/s 174(1)).',
      citation: 'Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'Quorum met (3≥2); Sec. 173(5) 2-meeting rule met.',
          isCorrect: true,
          feedback: 'Correct — Small Company complies with 2 meetings ≥ 90 days apart.',
        },
        {
          id: 'adj_4',
          label: 'Force 4 meetings now; report Sec. 173(1) default.',
          isCorrect: false,
          feedback: 'Wrong — falls straight into the Sec. 173(5) exemption trap!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Board confirmed Sec. 173(5) exemption applies (3 support vs 1 object): 1 meeting in H1 + 1 in H2 with 189-day gap (≥ 90 days).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm515c-min-1', label: 'Sec. 173(5) cited for Small Company', keywords: ['173(5)', 'small company', 'exempt'], weight: 5, hint: 'Cite Sec. 173(5) applying to a qualifying Small Company.' },
        { id: 'm515c-min-2', label: '1 meeting per half-year / 4 meetings not required', keywords: ['half', 'two', '2', 'not required'], weight: 5, hint: 'State 1 meeting in each half of the calendar year suffices; 4 are not required.' },
        { id: 'm515c-min-3', label: '≥ 90-day gap confirmed (189 days: Mar 10 → Sep 15)', keywords: ['90', '189', '10 mar', '15 sep'], weight: 5, hint: 'Confirm the gap is not less than 90 days (189 days between 10 Mar and 15 Sep).' },
        { id: 'm515c-min-4', label: 'Start-up notification source VERIFY note', keywords: ['start-up', 'startup', 'verify', '583'], weight: 5, hint: 'Note the VERIFY flag on the Start-up 2-meeting exemption source.' },
      ],
      modelMinutes:
        'Board confirmed under Sec. 173(5) that the qualifying Small Company is NOT required to hold 4 Board Meetings annually. One meeting in each half of the calendar year with a gap of not less than 90 days satisfies compliance: BM-1 on 10 March 2031 (H1) and BM-2 on 15 September 2031 (H2), yielding a 189-day gap (≥ 90 days). VERIFY disclaimer recorded regarding the Start-up 2-meeting exemption notification source (G.S.R. 583(E)).',
    },
    citations: ['Sec. 173(5) (VERIFIED)', 'Sec. 173(1) (Contrast)', 'G.S.R. 583(E) (VERIFY)'],
    consequences: {
      passNote: 'Sec. 173(5) Small Company exemption applied correctly (2 meetings/year, 189-day gap ≥ 90 days); 4-meeting trap avoided.',
      failNote: 'Misapplying Sec. 173(1) forces unnecessary filings and misleads the client on statutory compliance.',
    },
  },
];
