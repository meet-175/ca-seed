import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec117VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.11 — Section 117: Filing of Resolutions (Form MGT-14).
 * Note: Under the Companies (Management & Administration) Rules, 2014 bare text, Rule 24 specifically
 * prescribes Form MGT-14 filing within 30 days (while Rule 22 covers Postal Ballot). Both are cited
 * clearly for exam & practice cross-reference.
 */
export const SEC117_FILINGS_VERIFICATION: Sec117VerificationEntry[] = [
  {
    id: 'v-sec117-30days',
    citation: 'Sec. 117 — 30 Days',
    ruleTitle: 'File Resolutions & Agreements Within 30 Days of Passing',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'A copy of every resolution specified under Sec. 117(3) (including all Special Resolutions) together with the Sec. 102 explanatory statement must be filed with the RoC in Form MGT-14 within 30 days of the passing or making thereof.',
    sourceVerification:
      'Companies Act, 2013 Sec. 117(1) & (3) (w.e.f. 01-04-2014).',
  },
  {
    id: 'v-rule22-mgt14',
    citation: 'Rule 22 (M&A Rules, 2014)',
    ruleTitle: 'Prescribed Manner & Form MGT-14 Filing Cross-Ref',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Form MGT-14 is the prescribed RoC e-form for filing Sec. 117 resolutions/agreements with Certified True Copy (CTC) of the resolution and explanatory statement. (Bare-Rules cross-check: Rule 22 governs Postal Ballot and Rule 24 governs Form MGT-14 filing mechanics.)',
    sourceVerification:
      'Companies (Management & Administration) Rules, 2014, Rule 22 & Rule 24 (G.S.R. 260(E)).',
  },
  {
    id: 'v-sec179-3-list',
    citation: 'Sec. 179(3) — Board Resolutions',
    ruleTitle: 'Which Board Resolutions Require MGT-14?',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current list: Sec. 117(3)(g) covers Board resolutions passed u/s 179(3) (borrowings, investments, loans/guarantees, calls, buy-back, issuing securities, approving financials/Board report, diversification, mergers/takeovers, etc.). Private companies received exemption from filing Sec. 179(3) resolutions u/s 117(3)(g) via MCA Notification G.S.R. 464(E) (05-06-2015) — verify current applicability & banking/NBFC carve-outs.',
    sourceVerification:
      'Companies Act, 2013 Sec. 117(3)(g), Sec. 179(3) & Notification G.S.R. 464(E) — verify latest MCA exemptions.',
  },
];

/**
 * Module M5.11 — Section 117: Filing of Resolutions (Form MGT-14) (2 playable scenarios)
 * Full bustling cast (8 silhouettes, 3 objecting per meeting, 4 discussion items each).
 * Interaction: Player attaches the resolution in the MGT-14 Filing Simulator and confirms the 30-day due date.
 * Ledger writes: filings[] entry with form: 'MGT-14', dueDate, filedDate.
 * Compliance flag 'mgt14_not_filed' is logged if a mandatory MGT-14 filing is missed.
 */
export const SEC117_FILINGS_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.11-A: MANDATORY MGT-14 FILING (SR + SEC. 179(3))
  // ==========================================================
  {
    id: 'm511-mgt14-filing',
    moduleCode: 'M5.11',
    code: 'M5.11-A',
    title: 'MGT-14 Filing — Special Resolution Not Filed',
    subtitle: 'Sec. 117 · Form MGT-14 · Attach SR + Sec. 102 statement & confirm 30-day RoC due date',
    meetingTypeId: 'egm',
    meetingKindLabel: 'EGM',
    eventDate: '2030-10-01',
    meetingTime: '11:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Board of Directors (Post-EGM Secretarial Compliance)',
    chairmanName: 'Ravi Mehta',
    mgt14Filing: {
      required: true,
      resolutionSummary:
        'Special Resolution u/s 13(1) altering the Objects Clause + related Sec. 179(3) Board authorization note (Public-benchmark MGT-14 checklist)',
      resolutionPassedDate: '2030-10-01',
      dueDate: '2030-10-31',
      attachmentsRequired: [
        'Certified True Copy (CTC) of Special Resolution',
        'Explanatory Statement under Sec. 102',
      ],
      purpose: 'Sec. 117 Filing — Special Resolution (Objects Alteration u/s 13(1))',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Urgent RoC Compliance — Special Resolution Passed, MGT-14 NOT Filed!',
      date: '2030-10-01',
      body: [
        'On **01 October 2030**, Aarav Technologies passed a **Special Resolution under Sec. 13(1)** altering its Objects Clause (plus noted related **Sec. 179(3)** Board borrowing/investment resolutions for reference).',
        'However, the compliance tracker shows **Form MGT-14 has NOT been prepared or filed**, and a draft memo falsely states that *"MGT-14 can wait 90 days or be bundled into next year’s MGT-7."*',
        'Flag the defective notice/memo, rule on all **3 objections**, open the **Form MGT-14 Filing Simulator** in Stage 5, **attach the CTC & Sec. 102 Explanatory Statement**, choose **File Form MGT-14**, and confirm the exact **30-day due date (`2030-10-31`)**.',
      ],
      keyObjective:
        'Flag the unfiled MGT-14 defect, attach the resolution in the **MGT-14 Filing Simulator**, confirm the **30-day due date (`2030-10-31`)**, and write `form: MGT-14` cleanly to `filings[]` (avoiding `mgt14_not_filed`).',
    },
    notice: {
      noticeDate: '2030-09-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm511a-l1',
          label: 'Special Resolution Passed',
          text: 'EGM Resolution (01 October 2030): Special Resolution under Section 13(1) for Alteration of Objects Clause of MOA (passed with >75% majority).',
          isDefective: false,
        },
        {
          id: 'm511a-l2',
          label: 'RoC Filing Schedule (Trap)',
          text: '“Form MGT-14 need NOT be filed separately within 30 days; the Special Resolution may simply be disclosed in the annual return (Form MGT-7) after 90+ days.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Under Sec. 117(1) & (3)(a), EVERY Special Resolution MUST be filed with the RoC in Form MGT-14 within 30 days of passing (here by 31 October 2030), together with the Sec. 102 explanatory statement.',
          citation: 'Sec. 117(1)–(3) · Rule 22/24',
        },
        {
          id: 'm511a-l3',
          label: 'Explanatory Statement Attachment',
          text: 'Copy of Sec. 102 Explanatory Statement prepared for RoC upload alongside CTC of the Special Resolution.',
          isDefective: false,
        },
        {
          id: 'm511a-l4',
          label: 'Sec. 179(3) Reference Note',
          text: 'Board resolutions u/s 179(3) reviewed for Sec. 117(3)(g) applicability (verify private company G.S.R. 464(E) exemption status).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm511a-chair',
        role: 'Chairman & MD',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 30000,
        ledgerSource: 'member',
      },
      {
        id: 'm511a-id',
        role: 'Independent Director',
        name: 'Meera Nair',
        silhouette: 'independent_director',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
        objection: {
          text: 'I object to deferring Form MGT-14 to the annual return! Sec. 117(1) gives strictly 30 days from passing (01 Oct → 31 Oct 2030) to file every Special Resolution.',
          legalPoint: 'Mandatory 30-day RoC filing in Form MGT-14',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 117(1)–(2)',
          csAdvice:
            'Sustain Meera Nair’s objection. Delay triggers continuing daily penalties u/s 117(2) on both the company and every officer in default.',
        },
      },
      {
        id: 'm511a-cfo',
        role: 'Chief Financial Officer',
        name: 'Vikram Deshmukh',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Can’t we file just a one-line summary in MGT-14 without attaching the Sec. 102 Explanatory Statement to save upload time?',
          legalPoint: 'Mandatory attachment of Sec. 102 Explanatory Statement',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 117(1) · Rule 22/24',
          csAdvice:
            'Overrule the CFO. Sec. 117(1) expressly requires filing the resolution TOGETHER WITH the explanatory statement under Sec. 102 annexed to the notice.',
        },
      },
      {
        id: 'm511a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao',
        silhouette: 'cs',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
      {
        id: 'm511a-auditor',
        role: 'Statutory Auditor',
        name: 'S. Krishnan, FCA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Please also note on record which Sec. 179(3) Board resolutions attract MGT-14 for public vs. private companies (G.S.R. 464(E) exemption — VERIFY).',
          legalPoint: 'Sec. 117(3)(g) & Sec. 179(3) filing checklist',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 117(3)(g) · Sec. 179(3)',
          csAdvice:
            'Sustain the Auditor’s point. Every Special Resolution requires MGT-14 across all companies, while Sec. 179(3) Board resolutions have a private company exemption under G.S.R. 464(E) (marked VERIFY).',
        },
      },
      {
        id: 'm511a-m1',
        role: 'Majority Promoter Bloc',
        name: 'Patel Holdings',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 25000,
        ledgerSource: 'member',
      },
      {
        id: 'm511a-m2',
        role: 'Angel Investor',
        name: 'Rohan Desai',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
      },
      {
        id: 'm511a-m3',
        role: 'Employee Shareholder',
        name: 'Karan Joshi',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 10000,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Authorization to File Special Resolution in Form MGT-14 (Sec. 117)',
      type: 'Special',
      text: 'RESOLVED THAT pursuant to Section 117 of the Companies Act, 2013 read with the Companies (Management & Administration) Rules, 2014, the Company Secretary be and is hereby directed to file Form MGT-14 with the Registrar of Companies within 30 days of passing (on or before 31 October 2030), attaching the Certified True Copy of the Special Resolution u/s 13(1) and the Explanatory Statement u/s 102.',
    },
    discussionItems: [
      {
        id: 'm511a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Special Resolution Trigger (Sec. 117(3)(a))',
        summary: 'Confirm Special Resolution altering Objects Clause requires Form MGT-14 within 30 days.',
        section: 'Sec. 117(1), (3)(a)',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm511a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Mandatory MGT-14 Attachments Check',
        summary: 'Attach CTC of Special Resolution + Explanatory Statement u/s 102.',
        section: 'Sec. 117(1) · Rule 22/24',
        raisedBy: 'Vikram Deshmukh (CFO)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm511a-d3',
        itemNumber: 'Item 3',
        kind: 'Special',
        title: 'File Form MGT-14 by 31 October 2030',
        summary: 'Confirm exact 30-day statutory deadline from 01 October 2030 passing date.',
        section: 'Sec. 117(1)',
        raisedBy: 'Meera Nair (ID)',
        resolutionType: 'Special',
      },
      {
        id: 'm511a-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Sec. 179(3) Board Resolution Matrix (VERIFY)',
        summary: 'Verify current private vs. public company filing rules for Sec. 179(3) resolutions u/s 117(3)(g).',
        section: 'Sec. 117(3)(g) · Sec. 179(3)',
        raisedBy: 'S. Krishnan, FCA',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. 4 members present.',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m511a-file',
      adjournmentOptions: [
        {
          id: 'adj-m511a-file',
          label: 'Attach to MGT-14; due 31 Oct 2030 (30 days).',
          isCorrect: true,
          feedback: 'Correct — Sec. 117 gives 30 days from passing (01 Oct → 31 Oct 2030).',
        },
        {
          id: 'adj-m511a-mgt7',
          label: 'Skip MGT-14 and disclose the Special Resolution later in annual return Form MGT-7.',
          isCorrect: false,
          feedback: 'Incorrect — Form MGT-7 does not substitute for mandatory Form MGT-14 within 30 days.',
        },
        {
          id: 'adj-m511a-90d',
          label: 'Wait 90 days with no extra fee.',
          isCorrect: false,
          feedback: 'Incorrect — filing beyond 30 days attracts penalties u/s 117(2).',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation:
        'Unanimous support among voting members confirms the Special Resolution & triggers mandatory Form MGT-14 filing by 31 October 2030 (30 days from 01 Oct 2030).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm511a-min-mgt14',
          label: 'Form MGT-14 required u/s 117',
          keywords: ['mgt-14', '117', 'roc'],
          weight: 5,
          hint: 'Record that Form MGT-14 must be filed with the RoC under Sec. 117.',
        },
        {
          id: 'm511a-min-30d',
          label: '30-day deadline (31 October 2030)',
          keywords: ['30', 'oct', '2030', '31'],
          weight: 5,
          hint: 'Specify the 30-day due date: 31 October 2030.',
        },
        {
          id: 'm511a-min-att',
          label: 'CTC & Sec. 102 Explanatory Statement attached',
          keywords: ['ctc', 'explanatory', '102', 'attach'],
          weight: 5,
          hint: 'Mention attaching the Certified True Copy and Sec. 102 Explanatory Statement.',
        },
        {
          id: 'm511a-min-179',
          label: 'Sec. 179(3) reference noted',
          keywords: ['179', 'board', 'passed'],
          weight: 5,
          hint: 'Note the Sec. 179(3) Board resolution review and passed status.',
        },
      ],
      modelMinutes:
        'Minutes recording post-EGM filing authorization on 01 October 2030. Pursuant to Sec. 117 of the Companies Act, 2013 read with Rules 22/24 of the M&A Rules, 2014, the Company Secretary shall file Form MGT-14 with the RoC within 30 days of passing (due date: 31 October 2030), attaching the Certified True Copy (CTC) of the Special Resolution u/s 13(1) and the Explanatory Statement u/s 102. Objections regarding deferral to MGT-7 and omitting the explanatory statement were resolved; Sec. 179(3) Board resolution applicability was noted for verification.',
    },
    citations: ['Sec. 117(1)–(3)', 'Sec. 179(3)', 'Rule 22/24', 'Form MGT-14'],
    consequences: {
      passNote: 'Form MGT-14 recorded in `filings[]` (`form: MGT-14`, `dueDate: 2030-10-31`, `filedDate` logged).',
      failNote: 'Missed or incomplete MGT-14 filing logs `mgt14_not_filed` compliance flag and penalty exposure u/s 117(2).',
    },
  },

  // ==========================================================
  // M5.11-B: EXEMPT RESOLUTIONS — NO MGT-14 REQUIRED
  // ==========================================================
  {
    id: 'm511-mgt14-exempt',
    moduleCode: 'M5.11',
    code: 'M5.11-B',
    title: 'Exempt Resolutions — Adjourned Meeting (No MGT-14)',
    subtitle: 'Sec. 117(3) · Distinguish routine Ordinary Business at adjourned meeting with no new business',
    meetingTypeId: 'agm',
    meetingKindLabel: 'AGM',
    eventDate: '2030-11-10',
    meetingTime: '10:30 AM IST',
    venue: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad 380009',
    calledBy: 'Adjourned Session Continuation (No New Business)',
    chairmanName: 'Ravi Mehta',
    mgt14Filing: {
      required: false,
      resolutionSummary:
        'Routine Ordinary Resolution passed at an adjourned meeting continuing pending ordinary business (no new business, not a Special Resolution)',
      resolutionPassedDate: '2030-11-10',
      dueDate: '2030-12-10',
      attachmentsRequired: [],
      exemptionReason:
        'Not listed under Sec. 117(3): an ordinary resolution passed at an adjourned meeting with no new business (and routine ordinary business such as adopting accounts) does NOT require Form MGT-14.',
      purpose: 'MGT-14 Applicability Check — Exempt Ordinary Resolution (Adjourned Meeting)',
    },
    briefing: {
      fromName: 'Vikram Deshmukh',
      fromTitle: 'Chief Financial Officer',
      subject: 'Do We Need Form MGT-14 for an Ordinary Resolution at an Adjourned Meeting?',
      date: '2030-11-10',
      body: [
        'At the **adjourned continuation** of Aarav Technologies’ meeting (same agenda, **NO new business taken up**), members passed a routine **Ordinary Resolution** adopting the already-circulated financial statements.',
        'An external consultant inserted a compliance note demanding that **“EVERY resolution passed at an adjourned meeting must be filed in Form MGT-14 within 15 days.”**',
        'Flag that false trap, rule on all **3 objections**, and mark the resolution **Exempt — MGT-14 Not Required** in the Filing Simulator.',
      ],
      keyObjective:
        'Distinguish Sec. 117(3) mandatory filings from **exempt ordinary resolutions** passed at an adjourned meeting with no new business, select **Exempt — No MGT-14 Required**, and write `status: not_applicable` to `filings[]`.',
    },
    notice: {
      noticeDate: '2030-10-15',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm511b-l1',
          label: 'Adjourned Meeting Details',
          text: 'ADJOURNED AGM CONTINUATION (No New Business) — Adoption of audited financial statements for FY 2029–30 (Ordinary Resolution u/s 129).',
          isDefective: false,
        },
        {
          id: 'm511b-l2',
          label: 'Mandatory MGT-14 Claim (Trap)',
          text: '“Under Sec. 117, EVERY ordinary resolution passed at an adjourned meeting MUST be filed in Form MGT-14 within 15 days regardless of whether new business is taken up.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Two errors: (1) Routine ordinary resolutions NOT falling under Sec. 117(3) — such as adopting accounts at an adjourned meeting with no new business — do NOT require Form MGT-14; (2) the filing period for covered items is 30 days, NOT 15 days.',
          citation: 'Sec. 117(1) & (3)',
        },
        {
          id: 'm511b-l3',
          label: 'Financial Statements Reference',
          text: 'Adoption of financial statements is filed in Form AOC-4 (Sec. 137), NOT Form MGT-14.',
          isDefective: false,
        },
        {
          id: 'm511b-l4',
          label: 'No New Business Confirmation',
          text: 'Minutes confirm zero new special business was introduced at the adjourned session.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm511b-chair',
        role: 'Chairman & MD',
        name: 'Ravi Mehta',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 30000,
        ledgerSource: 'member',
      },
      {
        id: 'm511b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'I object to the consultant’s note! Ordinary resolutions adopting accounts at an adjourned meeting with NO new business are NOT covered by Sec. 117(3) — no Form MGT-14 is required!',
          legalPoint: 'Exempt ordinary resolution outside Sec. 117(3)',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 117(3) · Sec. 137',
          csAdvice:
            'Sustain the CS! Distinguish clearly: Special Resolutions always need MGT-14 (within 30 days); routine Ordinary Business (adoption of accounts → AOC-4) at an adjourned meeting with no new business is exempt from MGT-14.',
        },
      },
      {
        id: 'm511b-cfo',
        role: 'Chief Financial Officer',
        name: 'Vikram Deshmukh',
        silhouette: 'cfo',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Shouldn’t we file MGT-14 anyway within 15 days just in case, since this meeting was adjourned?',
          legalPoint: '15-day claim & unnecessary MGT-14 filing',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 117(1) & (3)',
          csAdvice:
            'Overrule. First, the statutory period u/s 117(1) is 30 days (not 15); second, ordinary resolutions outside Sec. 117(3) passed at an adjourned meeting with no new business do not require MGT-14.',
        },
      },
      {
        id: 'm511b-id',
        role: 'Independent Director',
        name: 'Meera Nair',
        silhouette: 'independent_director',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'director',
      },
      {
        id: 'm511b-auditor',
        role: 'Statutory Auditor',
        name: 'S. Krishnan, FCA',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Financial statements approved here are filed via Form AOC-4 under Sec. 137 — remember not to confuse AOC-4 with MGT-14!',
          legalPoint: 'Correct form mapping: AOC-4 vs MGT-14',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 137 · Sec. 117(3)',
          csAdvice:
            'Sustain the Auditor. Adopted financial statements go in Form AOC-4 within 30 days of the AGM, not Form MGT-14.',
        },
      },
      {
        id: 'm511b-m1',
        role: 'Majority Promoter Bloc',
        name: 'Patel Holdings',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 25000,
        ledgerSource: 'member',
      },
      {
        id: 'm511b-m2',
        role: 'Angel Investor',
        name: 'Rohan Desai',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 15000,
        ledgerSource: 'member',
      },
      {
        id: 'm511b-m3',
        role: 'Employee Shareholder',
        name: 'Karan Joshi',
        silhouette: 'shareholder',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        sharesHeld: 10000,
        ledgerSource: 'member',
      },
    ],
    resolution: {
      title: 'Adoption of Financial Statements — Adjourned AGM (MGT-14 Exempt)',
      type: 'Ordinary',
      text: 'RESOLVED THAT the audited financial statements for FY 2029–30 placed before the adjourned AGM (with no new business) be and are hereby adopted as an Ordinary Resolution. (Exempt from Form MGT-14 u/s 117(3); file Form AOC-4 u/s 137.)',
    },
    discussionItems: [
      {
        id: 'm511b-d1',
        itemNumber: 'Item 1',
        kind: 'Procedural',
        title: 'Confirm No New Business at Adjourned Meeting',
        summary: 'Verify adjourned AGM deals exclusively with leftover Ordinary Business.',
        section: 'Sec. 103(2) · SS-2',
        raisedBy: 'Ravi Mehta (Chairman)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm511b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Distinguish Exempt vs. Mandatory Sec. 117(3) Items',
        summary: 'Ordinary resolution adopting accounts is exempt from MGT-14 (unlike Special Resolutions).',
        section: 'Sec. 117(3)',
        raisedBy: 'Kavita Rao (CS)',
        resolutionType: 'Compliance Note',
      },
      {
        id: 'm511b-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Adoption of Financial Statements (AOC-4 Filing)',
        summary: 'Routine Ordinary Resolution passed; file Form AOC-4 u/s 137 (NOT MGT-14).',
        section: 'Sec. 129 · Sec. 137',
        raisedBy: 'S. Krishnan, FCA',
        resolutionType: 'Ordinary',
      },
      {
        id: 'm511b-d4',
        itemNumber: 'Item 4',
        kind: 'Procedural',
        title: 'Refute 15-Day Filing Claim',
        summary: 'Confirm statutory filing period u/s 117(1) (when applicable) is 30 days, not 15 days.',
        section: 'Sec. 117(1)',
        raisedBy: 'Vikram Deshmukh (CFO)',
        resolutionType: 'Compliance Note',
      },
    ],
    quorumRule: {
      kind: 'gm',
      description: 'Private company quorum = 2 members personally present. 4 members present.',
      citation: 'Sec. 103(1)(b)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'adj-m511b-exempt',
      adjournmentOptions: [
        {
          id: 'adj-m511b-exempt',
          label: 'Ordinary Resolution EXEMPT from MGT-14 (use AOC-4).',
          isCorrect: true,
          feedback: 'Correct — no new business and outside Sec. 117(3), so MGT-14 is not required.',
        },
        {
          id: 'adj-m511b-15d',
          label: 'File MGT-14 within 15 days.',
          isCorrect: false,
          feedback: 'Incorrect — both the form and the 15-day period are wrong.',
        },
        {
          id: 'adj-m511b-all',
          label: 'Treat every adjourned-meeting resolution as a mandatory Special Resolution.',
          isCorrect: false,
          feedback: 'Incorrect — an adjourned meeting retains the original ordinary/special classification.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Routine Ordinary Resolution passed at the adjourned meeting with no new business — EXEMPT from Form MGT-14 u/s 117(3) (record `not_applicable` in `filings[]`).',
    },
    minutesExpectations: {
      requiredElements: [
        {
          id: 'm511b-min-ex',
          label: 'Exempt from Form MGT-14 (outside Sec. 117(3))',
          keywords: ['exempt', 'mgt-14', '117'],
          weight: 5,
          hint: 'State clearly that this resolution is exempt from Form MGT-14 under Sec. 117(3).',
        },
        {
          id: 'm511b-min-adj',
          label: 'Adjourned meeting with no new business',
          keywords: ['adjourn', 'no new', 'ordinary'],
          weight: 5,
          hint: 'Confirm it was an adjourned meeting with no new business.',
        },
        {
          id: 'm511b-min-aoc',
          label: 'Form AOC-4 applies u/s 137',
          keywords: ['aoc-4', '137', 'financial'],
          weight: 5,
          hint: 'Note that financial statements are filed via Form AOC-4, not MGT-14.',
        },
        {
          id: 'm511b-min-30',
          label: '30-day rule (not 15 days) noted & passed',
          keywords: ['30', 'passed'],
          weight: 5,
          hint: 'Correct the 15-day claim (30 days applies when MGT-14 is triggered) and mark passed.',
        },
      ],
      modelMinutes:
        'Minutes of the Adjourned AGM Continuation held on 10 November 2030 at 10:30 AM IST with no new business introduced. The Ordinary Resolution adopting FY 2029–30 audited financial statements was PASSED. Sustaining the CS and Auditor objections, it was confirmed that ordinary resolutions outside Sec. 117(3) passed at an adjourned meeting with no new business are EXEMPT from Form MGT-14 (`not_applicable`). Financial statements shall be filed in Form AOC-4 u/s 137 (and the consultant’s 15-day claim was refuted; Sec. 117(1) provides 30 days when triggered).',
    },
    citations: ['Sec. 117(1) & (3)', 'Sec. 137 (AOC-4)', 'Rule 22/24'],
    consequences: {
      passNote: 'Exempt determination logged on `filings[]` (`form: MGT-14`, `status: not_applicable`, no `mgt14_not_filed` flag).',
      failNote: 'Confusing exempt ordinary resolutions with mandatory MGT-14 filings misstates Sec. 117 compliance.',
    },
  },
];
