import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Rule3VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.25 — Rule 3 & Rule 4: Video Conferencing Board Meeting.
 */
export const RULE3_VC_VERIFICATION: Rule3VerificationEntry[] = [
  {
    id: 'v-sec173-2',
    citation: 'Sec. 173(2)',
    ruleTitle: 'Participation of Directors via Video Conferencing / OAVM',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Directors may participate in Board meetings either in person or through video conferencing or other audio visual means (OAVM) capable of recording and recognising participation and storing proceedings along with date and time. VC participants count toward quorum u/s 174(2).',
    sourceVerification:
      'Companies Act, 2013 Sec. 173(2) & Sec. 174(2) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-rule3',
    citation: 'Rule 3',
    ruleTitle: 'Rule 3 VC Procedure — Roll Call, Safeguards & Recording Storage',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Rule 3 of Companies (Meetings of Board & its Powers) Rules, 2014 requires: prior notice disclosing VC option & dial-in details; roll call by Chairperson recording each director’s name, location, receipt of agenda/material, and confirmation that no unauthorised person is attending/having access; safeguarding integrity; recording proceedings with date and time; and storing the recording safely before audit completion.',
    sourceVerification:
      'Companies (Meetings of Board & its Powers) Rules, 2014 Rule 3.',
  },
  {
    id: 'v-rule4-omitted',
    citation: 'Rule 4 omitted 15-06-2021',
    ruleTitle: 'Rule 4 Restricted Matters — OMITTED w.e.f. 15 June 2021',
    status: 'VERIFIED',
    effectiveFrom: '2021-06-15',
    note: 'Rule 4 previously restricted approving annual financial statements, Board’s report, prospectus, and M&A matters through VC. By the Companies (Meetings of Board and its Powers) Amendment Rules, 2021 (GSR 409(E), w.e.f. 15 June 2021), Rule 4 was OMITTED completely — ANY agenda item may now be transacted via VC (subject to SS-1 & Rule 3 safeguards).',
    sourceVerification:
      'MCA Notification GSR 409(E) dated 15-06-2021 omitting Rule 4.',
  },
  {
    id: 'v-rule3-6-register',
    citation: 'Rule 3(6) register requirement',
    ruleTitle: 'Attendance / Participation Register for VC Meetings',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY exact sub-rule: Rule 3 requires recording/attendance confirmation of VC directors (deemed signed in the attendance register kept at the scheduled venue) and maintaining a record of the meeting summary/register. Verify exact current sub-rule numbering (Rule 3(5)–(7) & Revised SS-1 para 4.1.3–4.1.6) before citing.',
    sourceVerification:
      'MBP Rules, 2014 Rule 3 & Revised SS-1 — VERIFY exact sub-rule citation.',
  },
];

/**
 * Module M5.25 — Rule 3 & Rule 4: Video Conferencing Board Meeting (3 playable scenarios)
 * Ledger writes: meetings[] with mode: 'VC', rollCall[], recordingDone, registerMaintained.
 * Compliance flag: 'vc_recording_missing' if recording or participation register is missing.
 */
export const RULE3_VC_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.25-A: ROLL CALL & QUORUM (VC PARTICIPANTS COUNT)
  // ==========================================================
  {
    id: 'm525-vc-roll-call-quorum',
    moduleCode: 'M5.25',
    code: 'M5.25-A',
    title: 'VC Roll Call & Quorum — Name, Location & Sec. 174(2)',
    subtitle: 'Sec. 173(2), 174(2) & Rule 3 · 1 in-person + 2 via VC (VC rings) = quorum of 2 MET',
    meetingTypeId: 'board_vc_roll_call',
    meetingKindLabel: 'Board',
    eventDate: '2032-01-23',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office, Mumbai + Video Conference (Rule 3)',
    calledBy: 'Chairperson — Q3 Board Meeting (Hybrid / VC)',
    chairmanName: 'Ravi Mehta',
    vcAudit: {
      kind: 'roll_call_quorum',
      vcCount: 2,
      inPersonCount: 1,
      defaultRecordingDone: true,
      defaultRegisterMaintained: true,
      registerOmittedInScenario: false,
      expectedAction: 'confirm_vc_quorum',
      rollCall: [
        { directorName: 'Ravi Mehta (Chairperson)', location: 'Mumbai (Registered Office)', mode: 'In-Person', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Aarav Patel (MD)', location: 'Pune (Home Office)', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Neha Shah (Director)', location: 'Bengaluru (Branch Office)', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
      ],
      explanation:
        'All 3 directors completed the Rule 3 roll call (name, location, agenda received, no unauthorized person present). Under Sec. 173(2) & Sec. 174(2), VC participants count toward quorum — 1 in-person + 2 via VC = 3 present (quorum = 2 → MET!).',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'VC Roll Call & Quorum Check — 1 In-Person + 2 on Video Conference',
      date: '2032-01-23',
      body: [
        'Two directors (**Aarav Patel** in Pune and **Neha Shah** in Bengaluru — shown with **blue VC rings**) join this Board Meeting via **Video Conferencing** under **Sec. 173(2)** & **Rule 3**.',
        'At the start of the meeting, each director completes the **Roll Call** confirming name, location, receipt of agenda/papers, and no unauthorized person in the room.',
        'Review the **Roll Call Panel** in Stage 4, tick **Recording Done** and **Participation Register Maintained**, and confirm **VC participants count toward quorum (`Sec. 174(2)`)**.',
      ],
      keyObjective:
        'Complete **Rule 3 roll call**, verify **VC quorum (`1 + 2 = 3 ≥ 2`)**, and confirm recording + participation register.',
    },
    notice: {
      noticeDate: '2032-01-15',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm525a-n1',
          label: 'VC Option & Roll Call',
          text: 'Notice provides VC dial-in link, meeting ID, and confirms Rule 3 roll call (name, location, agenda received, no unauthorized person).',
          isDefective: false,
        },
        {
          id: 'm525a-n2',
          label: 'Quorum Footnote — DEFECT',
          text: 'Directors joining via Video Conferencing shall be treated as observers only and CANNOT count toward Board quorum.',
          isDefective: true,
          defectType: 'wrong_quorum',
          citation: 'Sec. 173(2) & Sec. 174(2)',
          defectExplanation:
            'Defect! Under Sec. 173(2) & Sec. 174(2), directors participating through VC/OAVM ARE counted for quorum!',
        },
        {
          id: 'm525a-n3',
          label: 'Recording & Register',
          text: 'Proceedings recorded with date/time and participation register maintained at the scheduled venue.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm525a-chair',
        role: 'Chairperson (In-Person)',
        name: 'Ravi Mehta (Mumbai)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525a-md',
        role: 'MD (VC · Pune)',
        name: 'Aarav Patel (VC)',
        silhouette: 'md',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525a-d2',
        role: 'Director (VC · Bengaluru)',
        name: 'Neha Shah (VC)',
        silhouette: 'md',
        stance: 'object',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Confirm my VC attendance from Bengaluru counts toward quorum u/s 174(2) — we have 3/3 directors present!',
          legalPoint: 'VC participants count toward Board quorum',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 173(2) & Sec. 174(2)',
          csAdvice:
            'Sustain Neha Shah! Roll call is valid and VC participation counts toward quorum (3/3 ≥ 2).',
        },
      },
      {
        id: 'm525a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Confirm Valid VC Roll Call & Board Quorum (Sec. 173(2) / Rule 3)',
      type: 'Board',
      text: 'RESOLVED that following completion of Rule 3 roll call (name, location, agenda receipt, confidentiality), all 3 directors (1 in-person, 2 via VC) are counted toward quorum u/s 174(2). Recording and participation register confirmed.',
    },
    discussionItems: [
      {
        id: 'm525a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Rule 3 Roll Call (Name & Location)',
        section: 'Rule 3',
        raisedBy: 'Chairperson',
        summary: 'Mumbai (in-person), Pune (VC), Bengaluru (VC) — all confirmed.',
      },
      {
        id: 'm525a-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Count VC Participants for Quorum',
        section: 'Sec. 174(2)',
        raisedBy: 'Neha Shah',
        summary: '1 + 2 = 3 present (quorum = 2 → MET).',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: '1 in-person + 2 via VC = 3 directors present (quorum = 2 → MET u/s 174(2)).',
      citation: 'Sec. 173(2), 174(2) & Rule 3 (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'vc_counts',
      adjournmentOptions: [
        {
          id: 'vc_counts',
          label: 'Count VC directors (1+2=3 ≥ 2); confirm roll call.',
          isCorrect: true,
          feedback: 'Correct — VC participation counts for quorum u/s 174(2)!',
        },
        {
          id: 'exclude_vc',
          label: 'Exclude all VC directors and adjourn for lack of quorum.',
          isCorrect: false,
          feedback: 'Wrong — violates Sec. 173(2) & Sec. 174(2)!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Valid VC Board Meeting with roll call, quorum (3/3), recording, and register.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm525a-min-1', label: 'Roll call (name & location) recorded', keywords: ['roll call', 'pune', 'bengaluru'], weight: 5, hint: 'Note each director’s name and location from roll call.' },
        { id: 'm525a-min-2', label: 'VC participants counted for quorum (174(2))', keywords: ['quorum', '174', 'vc'], weight: 5, hint: 'Confirm VC directors counted toward quorum u/s 174(2).' },
        { id: 'm525a-min-3', label: 'Recording & date/time stored', keywords: ['record', 'date', 'time'], weight: 5, hint: 'State meeting was recorded with date and time.' },
        { id: 'm525a-min-4', label: 'Participation register maintained', keywords: ['register', 'rule 3'], weight: 5, hint: 'Note participation register maintained (Rule 3).' },
      ],
      modelMinutes:
        'Board Meeting conducted via VC (mode: VC) per Sec. 173(2) & Rule 3. Roll call completed: Ravi Mehta (Mumbai, In-Person), Aarav Patel (Pune, VC), Neha Shah (Bengaluru, VC) — all confirmed receipt of agenda and no unauthorised person present. VC participants counted toward quorum u/s 174(2) (3/3 ≥ 2). Proceedings recorded with date/time and participation register maintained.',
    },
    citations: ['Sec. 173(2) (VERIFIED)', 'Rule 3 (VERIFIED)', 'Rule 3(6) register requirement (VERIFY)'],
    consequences: {
      passNote: 'Logged `mode: "VC"`, `rollCall[]`, `recordingDone: true`, `registerMaintained: true`.',
      failNote: 'Missing recording/register triggers compliance flag `vc_recording_missing`.',
    },
  },

  // ==========================================================
  // M5.25-B: RULE 4 OMITTED TRAP (15 JUNE 2021)
  // ==========================================================
  {
    id: 'm525-rule4-omitted-trap',
    moduleCode: 'M5.25',
    code: 'M5.25-B',
    title: 'Rule 4 Trap — Approve Financial Statements via VC',
    subtitle: 'Rule 4 OMITTED w.e.f. 15 June 2021 · Any agenda item may now be transacted by VC (SS-1)',
    meetingTypeId: 'board_vc_rule4_trap',
    meetingKindLabel: 'Board',
    eventDate: '2032-01-30',
    meetingTime: '02:00 PM IST',
    venue: 'Registered Office, Mumbai + Video Conference (All VC)',
    calledBy: 'CS — Dispute on Approving Financial Statements via VC',
    chairmanName: 'Ravi Mehta',
    vcAudit: {
      kind: 'rule4_omitted_trap',
      vcCount: 3,
      inPersonCount: 0,
      rule4TrapNote:
        'Rule 4 of the Companies (Meetings of Board & its Powers) Rules, 2014 was OMITTED w.e.f. 15 June 2021 (GSR 409(E)). Any agenda — including approval of financial statements, Board’s report, prospectus, and M&A — may NOW be transacted by VC (subject to SS-1 & Rule 3 safeguards)!',
      defaultRecordingDone: true,
      defaultRegisterMaintained: true,
      registerOmittedInScenario: false,
      expectedAction: 'confirm_rule4_omitted',
      rollCall: [
        { directorName: 'Ravi Mehta (Chairperson)', location: 'Mumbai', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Aarav Patel (MD)', location: 'Pune', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Neha Shah (Director)', location: 'Delhi', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
      ],
      explanation:
        'The Shadow CS cited outdated law! Rule 4 (which barred financial statements & Board’s report on VC) was OMITTED w.e.f. 15 June 2021 (GSR 409(E)). Any agenda item may now be validly transacted via VC, subject to Rule 3 & Revised SS-1 safeguards.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary (Outdated Rule 4 Citation)',
      subject: 'Can We Approve Financial Statements by Video Conference?',
      date: '2032-01-30',
      body: [
        'All 3 directors (**blue VC rings**) are attending via Video Conference to approve the **annual Financial Statements & Board’s Report**.',
        'The **Shadow CS** objects: *"Stop! **Rule 4** prohibits approving financial statements or the Board’s report via VC!"*',
        'Overrule the outdated objection: **Rule 4 was OMITTED w.e.f. 15 June 2021** (`GSR 409(E)`) — **any agenda may now be transacted by VC (subject to SS-1)**!',
      ],
      keyObjective:
        'Cite the **omission of Rule 4 w.e.f. 15 June 2021**, approve proceeding via VC, and confirm recording + register.',
    },
    notice: {
      noticeDate: '2032-01-22',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm525b-n1',
          label: 'Agenda Item — Financial Statements',
          text: 'Approval of Audited Financial Statements & Board’s Report via Video Conferencing (all 3 directors on VC).',
          isDefective: false,
        },
        {
          id: 'm525b-n2',
          label: 'CS Warning — DEFECT (Outdated Rule 4)',
          text: 'Under Rule 4, financial statements and the Board’s report are strictly prohibited from being approved by VC; physical presence is mandatory.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Rule 4 omitted 15-06-2021',
          defectExplanation:
            'Trap Defect! Rule 4 was OMITTED w.e.f. 15 June 2021 (GSR 409(E)). Any agenda item — including financial statements and Board’s report — may now be transacted via VC (subject to SS-1 & Rule 3)!',
        },
        {
          id: 'm525b-n3',
          label: 'Rule 3 Safeguards',
          text: 'Full roll call, recording with date/time, and participation register maintained.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm525b-chair',
        role: 'Chairperson (VC)',
        name: 'Ravi Mehta (VC)',
        silhouette: 'chairman',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525b-md',
        role: 'MD (VC)',
        name: 'Aarav Patel (VC)',
        silhouette: 'md',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525b-d2',
        role: 'Director (VC)',
        name: 'Neha Shah (VC)',
        silhouette: 'md',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Rule 4 bans approving Financial Statements & Board’s Report via VC — you must cancel this VC meeting and meet physically!',
          legalPoint: 'Rule 4 omitted w.e.f. 15 June 2021 (GSR 409(E))',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Rule 4 omitted 15-06-2021',
          csAdvice:
            'Overrule the CS! Rule 4 was OMITTED w.e.f. 15 June 2021 — ANY agenda may now be transacted by VC (subject to SS-1 & Rule 3).',
        },
      },
    ],
    resolution: {
      title: 'Approve Financial Statements via VC (Rule 4 Omitted 15-06-2021)',
      type: 'Board',
      text: 'RESOLVED via Video Conferencing (all 3 directors present; Rule 3 roll call, recording & register complete) that the Financial Statements & Board’s Report are approved, noting Rule 4 was omitted w.e.f. 15 June 2021.',
    },
    discussionItems: [
      {
        id: 'm525b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Refute Outdated Rule 4 Bar (Omitted 15-06-2021)',
        section: 'GSR 409(E) (15-06-2021)',
        raisedBy: 'Company Secretary',
        summary: 'Any agenda item may now be transacted via VC (subject to SS-1).',
      },
      {
        id: 'm525b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Confirm Rule 3 Safeguards & Recording',
        section: 'Rule 3',
        raisedBy: 'Chairperson',
        summary: 'Roll call, recording, and participation register active.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'All 3 directors on VC = quorum met. Rule 4 omitted w.e.f. 15 June 2021.',
      citation: 'Rule 4 omitted 15-06-2021 (VERIFIED)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'allow_vc_fs',
      adjournmentOptions: [
        {
          id: 'allow_vc_fs',
          label: 'Proceed via VC — Rule 4 omitted w.e.f. 15 Jun 2021.',
          isCorrect: true,
          feedback: 'Correct — financial statements may validly be approved via VC!',
        },
        {
          id: 'cancel_rule4',
          label: 'Cancel VC meeting citing the omitted Rule 4 restriction.',
          isCorrect: false,
          feedback: 'Wrong — Rule 4 was omitted on 15 June 2021!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Financial statements validly approved via VC after Rule 4 omission (15-06-2021).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm525b-min-1', label: 'Rule 4 omitted w.e.f. 15 June 2021', keywords: ['rule 4', 'omitted', '2021'], weight: 5, hint: 'State Rule 4 was omitted w.e.f. 15 June 2021.' },
        { id: 'm525b-min-2', label: 'Any agenda allowed via VC (subject to SS-1)', keywords: ['any agenda', 'ss-1', 'vc'], weight: 5, hint: 'Note any agenda item may be transacted via VC subject to SS-1.' },
        { id: 'm525b-min-3', label: 'Financial statements validly approved', keywords: ['financial', 'approved'], weight: 5, hint: 'Confirm financial statements approved via VC.' },
        { id: 'm525b-min-4', label: 'Recording & register noted', keywords: ['record', 'register'], weight: 5, hint: 'Confirm recording and participation register.' },
      ],
      modelMinutes:
        'VC Board Meeting (`mode: VC`, 3/3 directors on VC after Rule 3 roll call). Overruling the CS’s outdated Rule 4 objection, the Board recorded that Rule 4 was OMITTED w.e.f. 15 June 2021 (GSR 409(E)) so ANY agenda item — including Financial Statements & Board’s Report — may be transacted via VC (subject to SS-1). Recording stored and participation register maintained.',
    },
    citations: ['Rule 4 omitted 15-06-2021 (VERIFIED)', 'Sec. 173(2) (VERIFIED)', 'Rule 3 (VERIFIED)'],
    consequences: {
      passNote: 'Valid VC approval logged (`mode: "VC"`, `recordingDone: true`, `registerMaintained: true`).',
      failNote: 'Misapplying omitted Rule 4 needlessly blocks remote Board governance.',
    },
  },

  // ==========================================================
  // M5.25-C: RECORDING & PARTICIPATION REGISTER (OMITTED REGISTER)
  // ==========================================================
  {
    id: 'm525-vc-recording-register',
    moduleCode: 'M5.25',
    code: 'M5.25-C',
    title: 'VC Recording & Register — Omitted Participation Register',
    subtitle: 'Rule 3 & Rule 3(6) · Scenario omits register → flag vc_recording_missing',
    meetingTypeId: 'board_vc_register_check',
    meetingKindLabel: 'Board',
    eventDate: '2032-02-06',
    meetingTime: '03:30 PM IST',
    venue: 'Registered Office, Mumbai + Video Conference',
    calledBy: 'Internal Audit — Post-Meeting VC Compliance Review',
    chairmanName: 'Ravi Mehta',
    vcAudit: {
      kind: 'recording_register_missing',
      vcCount: 2,
      inPersonCount: 1,
      defaultRecordingDone: true,
      defaultRegisterMaintained: false,
      registerOmittedInScenario: true,
      expectedAction: 'flag_missing_register',
      rollCall: [
        { directorName: 'Ravi Mehta (Chairperson)', location: 'Mumbai (Office)', mode: 'In-Person', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Aarav Patel (MD)', location: 'Ahmedabad', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
        { directorName: 'Neha Shah (Director)', location: 'Hyderabad', mode: 'VC', agendaReceived: true, noUnauthorizedPerson: true },
      ],
      explanation:
        'Rule 3 requires recording proceedings with date and time AND maintaining a participation/attendance register. Because this scenario omits the participation register (`registerMaintained: false`), you MUST flag the defect (avoiding unlogged `vc_recording_missing`) and verify the exact sub-rule (`Rule 3(6)` — VERIFY).',
    },
    briefing: {
      fromName: 'Engagement Partner Meera Iyer',
      fromTitle: 'Statutory Auditor',
      subject: 'VC Compliance Audit — Recording Saved, Participation Register OMITTED!',
      date: '2032-02-06',
      body: [
        'After last week’s VC Board Meeting, the audio-video **recording** was saved with date/time — **HOWEVER, the participation/attendance register was OMITTED!**',
        'Under **Rule 3**, both **recording storage (with date & time)** AND the **participation register** (`Rule 3(6)` — **VERIFY exact sub-rule**) must be maintained.',
        'In Stage 4, observe that **Register Maintained** starts **unchecked**, flag the omission using **`Flag Missing Register / Recording`**, and note **`vc_recording_missing`** compliance risk!',
      ],
      keyObjective:
        'Flag the **omitted participation register**, note the **`vc_recording_missing`** compliance flag, and check the **VERIFY** note on `Rule 3(6)`.',
    },
    notice: {
      noticeDate: '2032-01-29',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm525c-n1',
          label: 'Recording Status',
          text: 'Audio-video recording of the VC meeting stored with date and timestamp.',
          isDefective: false,
        },
        {
          id: 'm525c-n2',
          label: 'Attendance Register — DEFECT (Omitted)',
          text: 'No participation/attendance register was prepared or maintained for the VC directors.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Rule 3 & Rule 3(6) (VERIFY)',
          defectExplanation:
            'Defect! Rule 3 requires maintaining the participation/attendance record (deemed signed at the scheduled venue) along with the timestamped recording. Omitting it triggers `vc_recording_missing`!',
        },
        {
          id: 'm525c-n3',
          label: 'Sub-Rule Cross-Check',
          text: 'Verify exact sub-rule numbering (Rule 3(6) vs 3(5)–(7) & Revised SS-1) for the VC attendance register requirement.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm525c-chair',
        role: 'Chairperson (In-Person)',
        name: 'Ravi Mehta (Mumbai)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525c-md',
        role: 'MD (VC)',
        name: 'Aarav Patel (VC)',
        silhouette: 'md',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525c-d2',
        role: 'Director (VC)',
        name: 'Neha Shah (VC)',
        silhouette: 'md',
        stance: 'support',
        isVC: true,
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm525c-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'The participation register is missing! Flag `vc_recording_missing` and remediate the VC attendance register immediately (note VERIFY on Rule 3(6) exact sub-rule).',
          legalPoint: 'Missing VC participation register',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Rule 3(6) (VERIFY)',
          csAdvice:
            'Sustain the Auditor! Flag the missing participation register and remediate.',
        },
      },
    ],
    resolution: {
      title: 'Flag Missing VC Participation Register & Remediate Recordkeeping',
      type: 'Board',
      text: 'RESOLVED to flag the omitted VC participation register (`vc_recording_missing`), confirm timestamped recording storage, and complete the attendance register for the scheduled venue (VERIFY exact Rule 3(6) sub-rule).',
    },
    discussionItems: [
      {
        id: 'm525c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Verify Recording Storage (Date & Time)',
        section: 'Rule 3',
        raisedBy: 'Statutory Auditor',
        summary: 'Recording saved with timestamp.',
      },
      {
        id: 'm525c-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Flag Omitted Participation Register',
        section: 'Rule 3(6) (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Register omitted → triggers `vc_recording_missing` until remediated.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met (1 in-person + 2 VC). Flag the omitted participation register.',
      citation: 'Rule 3 & Rule 3(6) (VERIFY)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'flag_reg',
      adjournmentOptions: [
        {
          id: 'flag_reg',
          label: 'Flag missing register & remediate (`vc_recording_missing`).',
          isCorrect: true,
          feedback: 'Correct — defect flagged and scheduled for immediate completion.',
        },
        {
          id: 'ignore_reg',
          label: 'Ignore the missing register because the video file exists.',
          isCorrect: false,
          feedback: 'Wrong — Rule 3 requires both recording storage AND the participation register!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation: 'Omitted participation register flagged for remediation; recording confirmed.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm525c-min-1', label: 'Recording stored with date & time', keywords: ['record', 'date', 'time'], weight: 5, hint: 'Confirm recording stored with date and time.' },
        { id: 'm525c-min-2', label: 'Missing participation register flagged', keywords: ['register', 'missing', 'omit'], weight: 5, hint: 'Flag the omitted participation/attendance register.' },
        { id: 'm525c-min-3', label: 'VERIFY note on Rule 3(6) sub-rule', keywords: ['3(6)', 'verify'], weight: 5, hint: 'Add VERIFY note on exact Rule 3(6) sub-rule numbering.' },
        { id: 'm525c-min-4', label: 'vc_recording_missing remediation', keywords: ['remediat', 'vc_recording_missing', 'venue'], weight: 5, hint: 'Note immediate remediation of the attendance register.' },
      ],
      modelMinutes:
        'Post-meeting VC audit (`mode: VC`): Timestamped recording of the proceedings was confirmed stored. However, the participation/attendance register was OMITTED (`registerMaintained: false`), triggering compliance flag `vc_recording_missing` for immediate remediation. VERIFY note recorded for exact Rule 3(6) sub-rule numbering under MBP Rules, 2014 & Revised SS-1.',
    },
    citations: ['Rule 3 (VERIFIED)', 'Rule 3(6) register requirement (VERIFY)', 'Sec. 173(2) (VERIFIED)'],
    consequences: {
      passNote: 'Flagged omitted register cleanly (`mode: "VC"`, `recordingDone: true`, `registerMaintained: false`, `vc_recording_missing`).',
      failNote: 'Skipping the participation register leaves an unresolved `vc_recording_missing` breach.',
    },
  },
];
