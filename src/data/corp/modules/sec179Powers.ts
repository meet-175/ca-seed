import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec179VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.19 — Section 179(3) + Rule 8: Powers Exercisable Only at a Meeting.
 */
export const SEC179_POWERS_VERIFICATION: Sec179VerificationEntry[] = [
  {
    id: 'v-sec179-3-ag',
    citation: 'Sec. 179(3)(a)–(g)',
    ruleTitle: 'Core Powers Exercisable Only by Resolution at a Board Meeting',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'The Board of Directors shall exercise the following powers ONLY by means of resolutions passed at meetings of the Board (never by circulation): (a) make calls on shareholders; (b) authorise buy-back u/s 68; (c) issue securities (including debentures); (d) borrow monies; (e) invest funds of the company; (f) grant loans/give guarantee/provide security; (g) approve financial statement and the Board’s report. Note: (d)–(f) may be delegated by a Board Meeting resolution to a committee, MD, manager, or principal officer.',
    sourceVerification:
      'Companies Act, 2013 Sec. 179(3)(a)–(g) (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-rule8-list',
    citation: 'Rule 8 current list',
    ruleTitle: 'Rule 8 Additional Powers — Check Current Consolidated Text',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current consolidated list: Rule 8 of the Companies (Meetings of Board & its Powers) Rules, 2014 prescribes additional meeting-only powers (e.g., KMP appointment/removal, internal/secretarial auditor appointment). The political contributions item is reported omitted in 2015, while the 2025 amendment added items such as review of public deposit terms and approval of quarterly/half-yearly results. Always verify the live Gazette text before advising.',
    sourceVerification:
      'MBP Rules, 2014 Rule 8 (reported 2015 omission + 2025 amendment items) — VERIFY latest consolidated Gazette.',
  },
  {
    id: 'v-sec117-3g-pvt',
    citation: 'Sec. 117(3)(g) private company exemption',
    ruleTitle: 'Private Company Exempt from Filing MGT-14 for Board Resolutions',
    status: 'VERIFIED',
    effectiveFrom: '2015-06-05',
    note: 'Under MCA Exemption Notification GSR 464(E) dated 5 June 2015, Sec. 117(3)(g) (filing MGT-14 for Sec. 179(3) Board resolutions) DOES NOT apply to a private company. No Form MGT-14 is required for a private company’s Sec. 179(3) Board resolutions. However, clauses (a)–(f) of Sec. 117(3) (such as special resolutions, agreements altering MD terms, etc.) STILL apply to private companies.',
    sourceVerification:
      'MCA Notification GSR 464(E) dated 05-06-2015; Companies Act, 2013 Sec. 117(3)(g).',
  },
];

/**
 * Module M5.19 — Section 179(3) + Rule 8: Powers Exercisable Only at a Meeting (3 scenarios)
 * Ledger writes: meetings[] with resolutions[] (type: 'board', under179_3: true); filings[] only where required.
 * Compliance flag: '179_3_by_circulation' if a Sec. 179(3) power is passed by circulation / missed.
 */
export const SEC179_POWERS_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.19-A: ISSUE OF SECURITIES / BORROWING / INVESTMENT
  // ==========================================================
  {
    id: 'm519-securities-borrowing-investment',
    moduleCode: 'M5.19',
    code: 'M5.19-A',
    title: 'Issue of Securities, Borrowing & Investment — Meeting Only',
    subtitle: 'Sec. 179(3)(c)–(e) · Cannot be passed by circulation; pass by resolution at a Board Meeting',
    meetingTypeId: 'board_sec179_c_e',
    meetingKindLabel: 'Board',
    eventDate: '2031-09-12',
    meetingTime: '11:00 AM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Managing Director — Capital & Treasury Package',
    chairmanName: 'Ravi Mehta',
    boardPowersAudit: {
      kind: 'securities_borrowing_investment',
      sectionRef: 'Sec. 179(3)(c)–(e)',
      isPrivateCompany: true,
      mgt14Required: false,
      expectedMgt14Action: 'not_required_private',
      attemptedByCirculation: true,
      itemsToClassify: [
        {
          id: 'p-c-sec',
          label: 'Issue ₹2 Cr Unsecured Non-Convertible Debentures',
          citation: 'Sec. 179(3)(c)',
          expectedBucket: 'meeting_only',
          reason: 'Issuing securities (including debentures) MUST be approved at a Board Meeting.',
        },
        {
          id: 'p-d-borrow',
          label: 'Borrow ₹5 Cr Term Loan from Sahyadri Commercial Bank',
          citation: 'Sec. 179(3)(d)',
          expectedBucket: 'meeting_only',
          reason: 'Borrowing monies cannot be done by circular resolution under Sec. 179(3)(d).',
        },
        {
          id: 'p-e-invest',
          label: 'Invest ₹1.5 Cr Surplus Funds in Liquid Mutual Funds',
          citation: 'Sec. 179(3)(e)',
          expectedBucket: 'meeting_only',
          reason: 'Investing company funds falls under Sec. 179(3)(e) — Board Meeting only.',
        },
        {
          id: 'p-ok-policy',
          label: 'Update Internal Office Stationery Vendor List',
          citation: 'Sec. 175(1)',
          expectedBucket: 'circulation_permitted',
          reason: 'Routine administrative item outside Sec. 179(3) / Rule 8 — circulation permitted.',
        },
      ],
      explanation:
        'Sec. 179(3)(c) (issue of securities), (d) (borrow monies), and (e) (invest funds) MUST be passed at a duly convened Board Meeting — never by circulation. Only routine non-listed items may use Sec. 175 circulation. Passing any Sec. 179(3) item by email triggers `179_3_by_circulation`.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Urgent Board Package — Debentures, Bank Loan & Surplus Investment',
      date: '2031-09-12',
      body: [
        'To save time before quarter-end, management drafted **three resolutions by circulation** covering: (1) issuing **₹2 Cr debentures** (`Sec. 179(3)(c)`), (2) borrowing a **₹5 Cr Sahyadri Commercial Bank term loan** (`Sec. 179(3)(d)`), and (3) investing **₹1.5 Cr** in mutual funds (`Sec. 179(3)(e)`).',
        'A fourth routine item updates the **office stationery vendor list**.',
        'In Stage 4, drag each item into **"Meeting only"** vs **"Circulation permitted"** (or click to classify), flag the defective circulation proposal in the notice, and ensure the final resolution is logged at a **duly convened Board Meeting** (`type: "board"`, `under179_3: true`).',
      ],
      keyObjective:
        'Block circulation of **Sec. 179(3)(c)–(e)** items, sort all 4 agenda items accurately, and avoid compliance flag **`179_3_by_circulation`**.',
    },
    notice: {
      noticeDate: '2031-09-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm519a-n1',
          label: 'Notice & Timing',
          text: '7 clear days’ notice issued on 5 September 2031 for Board Meeting on 12 September 2031 at Registered Office.',
          isDefective: false,
        },
        {
          id: 'm519a-n2',
          label: 'Proposed Shortcut — DEFECT',
          text: 'Note: Should any director be travelling, the debenture issue, ₹5 Cr loan, and mutual fund investment will be passed by email circulation under Sec. 175.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 179(3)(c)–(e)',
          defectExplanation:
            'Defect! Sec. 179(3)(c) (issue securities), (d) (borrow monies), and (e) (invest funds) CANNOT be passed by circulation — they must be decided at a Board Meeting (triggers `179_3_by_circulation`).',
        },
        {
          id: 'm519a-n3',
          label: 'Delegation Note',
          text: 'Following approval at the Board Meeting, operational execution under (d)–(e) may be delegated by resolution to a committee, MD, or CFO per Sec. 179(3) first proviso.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm519a-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519a-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Passing the ₹5 Cr loan and ₹2 Cr debentures by email saves a week — why can’t we circulate them if all 3 directors agree?',
          legalPoint: 'Sec. 179(3)(c)–(e) bars circulation even unanimously',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 179(3)(c)–(e)',
          csAdvice:
            'Overrule the MD! Even unanimous email assent CANNOT replace a Board Meeting for Sec. 179(3)(c)–(e) powers.',
        },
      },
      {
        id: 'm519a-d2',
        role: 'Director',
        name: 'Neha Shah',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Record all three capital/treasury powers as Board Meeting resolutions (`type: board`, `under179_3: true`) and confirm only routine admin items may circulate.',
          legalPoint: 'Proper Board Meeting exercise & ledger tagging',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 179(3)(c)–(e)',
          csAdvice:
            'Sustain the CS so the bank and debenture holders receive valid Board Meeting resolutions.',
        },
      },
      {
        id: 'm519a-cfo',
        role: 'CFO (Invitee)',
        name: 'Vikram Joshi',
        silhouette: 'cfo',
        stance: 'support',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
      },
    ],
    resolution: {
      title: 'Authorise Debenture Issue, Term Loan Borrowing & Surplus Fund Investment',
      type: 'Board',
      text: 'RESOLVED at a duly convened Board Meeting u/s 179(3)(c)–(e) that the Company approves (i) issue of ₹2 Cr NCDs, (ii) ₹5 Cr Sahyadri Commercial Bank term loan borrowing, and (iii) ₹1.5 Cr liquid mutual fund investment, rejecting any passage by circulation.',
    },
    discussionItems: [
      {
        id: 'm519a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Issue of ₹2 Cr NCDs — Sec. 179(3)(c)',
        section: 'Sec. 179(3)(c)',
        raisedBy: 'CFO',
        summary: 'Requires resolution at a duly convened Board Meeting.',
      },
      {
        id: 'm519a-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Borrowing ₹5 Cr Term Loan — Sec. 179(3)(d)',
        section: 'Sec. 179(3)(d)',
        raisedBy: 'Managing Director',
        summary: 'Meeting only; execution may be delegated per first proviso.',
      },
      {
        id: 'm519a-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Investment of ₹1.5 Cr Surplus — Sec. 179(3)(e)',
        section: 'Sec. 179(3)(e)',
        raisedBy: 'CFO',
        summary: 'Meeting only; cannot be approved by email circulation.',
      },
      {
        id: 'm519a-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'Office Stationery Vendor List Update',
        section: 'Sec. 175(1)',
        raisedBy: 'Company Secretary',
        summary: 'Routine operational item — circulation IS permitted.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: '3/3 directors present (quorum = 2 u/s 174(1)). All Sec. 179(3)(c)–(e) items must be passed at this meeting.',
      citation: 'Sec. 179(3)(c)–(e) & Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'pass_at_meeting',
      adjournmentOptions: [
        {
          id: 'pass_at_meeting',
          label: 'Pass Sec. 179(3)(c)–(e) at a Board Meeting.',
          isCorrect: true,
          feedback: 'Correct — logged as `type: "board"`, `under179_3: true`.',
        },
        {
          id: 'pass_by_email',
          label: 'Circulate loan & investment items by email.',
          isCorrect: false,
          feedback: 'Wrong — triggers `179_3_by_circulation` and voids the resolutions!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation:
        'Unanimous Board resolution passed at a duly convened meeting u/s 179(3)(c)–(e) — never by circulation.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm519a-min-1', label: 'Sec. 179(3)(c)–(e) cited', keywords: ['179', 'issue', 'borrow', 'invest'], weight: 5, hint: 'Cite Sec. 179(3)(c), (d), and (e).' },
        { id: 'm519a-min-2', label: 'Passed at Board Meeting (not circulation)', keywords: ['board meeting', 'not circulation', 'meeting only'], weight: 5, hint: 'State these powers were exercised at a Board Meeting, not by circulation.' },
        { id: 'm519a-min-3', label: 'Routine vendor item separated', keywords: ['vendor', 'stationery', 'circulation permitted'], weight: 5, hint: 'Note that the routine vendor update may be circulated u/s 175.' },
        { id: 'm519a-min-4', label: 'Delegation proviso noted', keywords: ['delegate', 'proviso', 'committee'], weight: 5, hint: 'Note first proviso allowing delegation of (d)–(e) execution post-approval.' },
      ],
      modelMinutes:
        'At a duly convened Board Meeting (3/3 directors present; quorum met), the Board rejected the proposed email circulation and passed resolutions u/s 179(3)(c)–(e) (meeting only) approving: (i) ₹2 Cr NCD issue, (ii) ₹5 Cr Sahyadri Commercial Bank term loan borrowing, and (iii) ₹1.5 Cr liquid mutual fund investment. Operational execution under (d)–(e) may be delegated per the first proviso to Sec. 179(3). The routine stationery vendor list update was confirmed outside Sec. 179(3)/Rule 8 (circulation permitted u/s 175).',
    },
    citations: ['Sec. 179(3)(c)–(e) (VERIFIED)', 'Sec. 175(1)', 'Rule 8 (VERIFY)'],
    consequences: {
      passNote: 'Valid Board Meeting resolutions logged with `type: "board"`, `under179_3: true`.',
      failNote: 'Passing Sec. 179(3)(c)–(e) items by circulation triggers compliance flag `179_3_by_circulation`.',
    },
  },

  // ==========================================================
  // M5.19-B: APPROVAL OF FINANCIAL STATEMENTS & BOARD'S REPORT
  // ==========================================================
  {
    id: 'm519-financials-board-report',
    moduleCode: 'M5.19',
    code: 'M5.19-B',
    title: 'Financial Statements & Board’s Report — Sec. 179(3)(g)',
    subtitle: 'Sec. 179(3)(g) & Rule 8 · Annual accounts & Board Report require a Board Meeting',
    meetingTypeId: 'board_sec179_g',
    meetingKindLabel: 'Board',
    eventDate: '2031-09-26',
    meetingTime: '02:30 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'CFO & Statutory Auditor — FY 2030–31 Accounts',
    chairmanName: 'Ravi Mehta',
    boardPowersAudit: {
      kind: 'financials_board_report',
      sectionRef: 'Sec. 179(3)(g) & Rule 8 (VERIFY)',
      isPrivateCompany: true,
      mgt14Required: false,
      expectedMgt14Action: 'not_required_private',
      attemptedByCirculation: true,
      itemsToClassify: [
        {
          id: 'p-g-fs',
          label: 'Approve Audited Financial Statements & Board’s Report (FY 2030–31)',
          citation: 'Sec. 179(3)(g)',
          expectedBucket: 'meeting_only',
          reason: 'Mandatory Board Meeting item under Sec. 179(3)(g) — circulation strictly prohibited.',
        },
        {
          id: 'p-r8-kmp',
          label: 'Appointment of Company Secretary / KMP',
          citation: 'Rule 8 (VERIFY)',
          expectedBucket: 'meeting_only',
          reason: 'Additional meeting-only power under Rule 8 of MBP Rules, 2014 (VERIFY current consolidated list).',
        },
        {
          id: 'p-r8-2025',
          label: 'Approve Quarterly / Half-Yearly Financial Results (per 2025 amend.)',
          citation: 'Rule 8 (VERIFY)',
          expectedBucket: 'meeting_only',
          reason: 'Reported added by 2025 Rule 8 amendment alongside review of public deposit terms — VERIFY current Gazette.',
        },
        {
          id: 'p-ok-leave',
          label: 'Approve Routine Annual Office Holiday Calendar',
          citation: 'Sec. 175(1)',
          expectedBucket: 'circulation_permitted',
          reason: 'Administrative notice outside Sec. 179(3) and Rule 8 — circulation permitted.',
        },
      ],
      explanation:
        'Under Sec. 179(3)(g), approval of financial statements and the Board’s report MUST occur at a duly convened Board Meeting (also required before signing u/s 134(1)). Rule 8 items (VERIFY current list — political contributions reported omitted in 2015; 2025 amendment reported adding review of public deposit terms & quarterly/half-yearly results) likewise cannot be circulated.',
    },
    briefing: {
      fromName: 'Engagement Partner Meera Iyer',
      fromTitle: 'Statutory Auditor',
      subject: 'FY 2030–31 Financial Statements & Board’s Report — Circulation Trap',
      date: '2031-09-26',
      body: [
        'With the AGM deadline approaching, a director suggests approving the **FY 2030–31 Financial Statements & Board’s Report** by email to save travel.',
        'You must classify **4 items** into **"Meeting only"** vs **"Circulation permitted"** — including **Sec. 179(3)(g)**, **Rule 8 KMP appointment**, the **2025 Rule 8 item (VERIFY)** on quarterly/half-yearly results, and a routine **holiday calendar**.',
        'Note the **VERIFY** flag on Rule 8’s current consolidated text (2015 omission of political contributions & 2025 amendment additions).',
      ],
      keyObjective:
        'Ensure **Financial Statements & Board’s Report** (`Sec. 179(3)(g)`) are approved ONLY at a Board Meeting and flag the **Rule 8 current list** note.',
    },
    notice: {
      noticeDate: '2031-09-18',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm519b-n1',
          label: 'Agenda Item 1',
          text: 'Consideration and approval of Audited Financial Statements and Board’s Report for FY 2030–31 under Sec. 179(3)(g) and Sec. 134.',
          isDefective: false,
        },
        {
          id: 'm519b-n2',
          label: 'Fallback Clause — DEFECT',
          text: 'If directors cannot attend in person, financial statements and the Board’s Report shall be deemed approved by circulation upon two email replies.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 179(3)(g)',
          defectExplanation:
            'Defect! Sec. 179(3)(g) strictly requires Financial Statements and the Board’s Report to be approved at a Board Meeting (VC participation counts u/r Rule 3, but email circulation does NOT).',
        },
        {
          id: 'm519b-n3',
          label: 'Rule 8 Cross-Check',
          text: 'CS note: verify current consolidated Rule 8 list (political contributions reported omitted in 2015; 2025 amendment items such as public deposit terms & quarterly/half-yearly results).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm519b-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519b-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519b-d2',
        role: 'Director',
        name: 'Neha Shah',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'I am travelling — can we just approve the annual balance sheet and Board’s Report by email circulation instead of VC?',
          legalPoint: 'Sec. 179(3)(g) bars circulation; VC counts as a meeting',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 179(3)(g) & Rule 3',
          csAdvice:
            'Overrule! Financial statements & Board’s Report CANNOT be circulated. Invite Neha Shah to join by Video Conference (Rule 3), which counts as a Board Meeting.',
        },
      },
      {
        id: 'm519b-aud',
        role: 'Statutory Auditor',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'I cannot sign the Audit Report unless the Board approves the Financial Statements and Board’s Report at a duly convened meeting (physical or VC) u/s 179(3)(g).',
          legalPoint: 'Statutory precondition for signing financial statements',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 179(3)(g) & Sec. 134(1)',
          csAdvice:
            'Sustain the Auditor and log `type: "board"`, `under179_3: true`.',
        },
      },
    ],
    resolution: {
      title: 'Approve Audited Financial Statements & Board’s Report for FY 2030–31',
      type: 'Board',
      text: 'RESOLVED at a duly convened Board Meeting u/s 179(3)(g) that the Audited Financial Statements and Board’s Report for FY 2030–31 are approved and authorised for signing u/s 134(1).',
    },
    discussionItems: [
      {
        id: 'm519b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Approve Financial Statements & Board’s Report',
        section: 'Sec. 179(3)(g)',
        raisedBy: 'CFO',
        summary: 'Meeting only; email circulation expressly barred.',
      },
      {
        id: 'm519b-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Audit Rule 8 Current Consolidated List',
        section: 'Rule 8 (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Note 2015 political-contributions omission & 2025 amendment additions.',
      },
      {
        id: 'm519b-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'VC Participation vs Email Circulation',
        section: 'Rule 3 / Sec. 175',
        raisedBy: 'Company Secretary',
        summary: 'Remote director may join via VC; circulation is invalid.',
      },
      {
        id: 'm519b-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'Routine Holiday Calendar',
        section: 'Sec. 175(1)',
        raisedBy: 'Company Secretary',
        summary: 'Outside Sec. 179(3) & Rule 8 — circulation permitted.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met (3/3 including VC attendance u/r Rule 3). Financial statements must be approved at this meeting.',
      citation: 'Sec. 179(3)(g) & Sec. 174(1)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'approve_at_bm',
      adjournmentOptions: [
        {
          id: 'approve_at_bm',
          label: 'Approve FS & Board Report at BM (VC).',
          isCorrect: true,
          feedback: 'Correct — compliant with Sec. 179(3)(g) and Sec. 134(1).',
        },
        {
          id: 'approve_by_circ',
          label: 'Pass by email circulation to save time.',
          isCorrect: false,
          feedback: 'Wrong — triggers `179_3_by_circulation` and prevents valid audit signing!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation:
        'Approved at a duly convened Board Meeting u/s 179(3)(g) (email circulation barred).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm519b-min-1', label: 'Sec. 179(3)(g) meeting-only rule cited', keywords: ['179', 'financial', 'board report'], weight: 5, hint: 'Cite Sec. 179(3)(g) for Financial Statements & Board’s Report.' },
        { id: 'm519b-min-2', label: 'Circulation rejected (VC allowed)', keywords: ['not circulation', 'video', 'meeting'], weight: 5, hint: 'State email circulation is invalid; VC counts as a meeting.' },
        { id: 'm519b-min-3', label: 'Rule 8 current list VERIFY note', keywords: ['rule 8', 'verify', '2025'], weight: 5, hint: 'Include VERIFY note for Rule 8 (2015 omission & 2025 amendment).' },
        { id: 'm519b-min-4', label: 'Signing authority u/s 134 noted', keywords: ['134', 'sign', 'audit'], weight: 5, hint: 'Note authorisation for signing u/s 134(1).' },
      ],
      modelMinutes:
        'At a duly convened Board Meeting (with VC participation u/r Rule 3), the Board rejected email circulation and approved the Audited Financial Statements and Board’s Report for FY 2030–31 under Sec. 179(3)(g) (not circulation), authorising signing u/s 134(1). VERIFY note recorded for the current consolidated Rule 8 list (political contributions reported omitted in 2015; 2025 amendment reported adding review of public deposit terms and approval of quarterly/half-yearly results). The routine holiday calendar was noted as circulation-permitted u/s 175.',
    },
    citations: ['Sec. 179(3)(g) (VERIFIED)', 'Rule 8 current list (VERIFY)', 'Sec. 134(1)'],
    consequences: {
      passNote: 'FY 2030–31 accounts approved validly (`type: "board"`, `under179_3: true`).',
      failNote: 'Approving financial statements by circulation triggers compliance flag `179_3_by_circulation`.',
    },
  },

  // ==========================================================
  // M5.19-C: MGT-14 FILING TRAP (PRIVATE COMPANY EXEMPTION)
  // ==========================================================
  {
    id: 'm519-mgt14-private-trap',
    moduleCode: 'M5.19',
    code: 'M5.19-C',
    title: 'MGT-14 Filing Trap — Private Company Exemption',
    subtitle: 'Sec. 117(3)(g) & GSR 464(E) (5 June 2015) · No MGT-14 for Pvt Co Board resolutions',
    meetingTypeId: 'board_sec179_mgt14_trap',
    meetingKindLabel: 'Board',
    eventDate: '2031-10-03',
    meetingTime: '03:00 PM IST',
    venue: 'Registered Office — Boardroom A, Mumbai',
    calledBy: 'Company Secretary — ROC Filing Dispute',
    chairmanName: 'Ravi Mehta',
    boardPowersAudit: {
      kind: 'mgt14_private_trap',
      sectionRef: 'Sec. 117(3)(g) · GSR 464(E) (05-06-2015)',
      isPrivateCompany: true,
      mgt14Required: false,
      expectedMgt14Action: 'not_required_private',
      attemptedByCirculation: false,
      itemsToClassify: [
        {
          id: 'p-f-loan',
          label: 'Grant ₹1 Cr Inter-Corporate Loan / Guarantee (Sec. 179(3)(f))',
          citation: 'Sec. 179(3)(f)',
          expectedBucket: 'meeting_only',
          reason: 'Meeting only under Sec. 179(3)(f), BUT NO MGT-14 needed for a private company!',
        },
        {
          id: 'p-a-calls',
          label: 'Make Calls on Partly Paid Equity Shares (Sec. 179(3)(a))',
          citation: 'Sec. 179(3)(a)',
          expectedBucket: 'meeting_only',
          reason: 'Meeting only under Sec. 179(3)(a); private company exempt from Sec. 117(3)(g) MGT-14.',
        },
        {
          id: 'p-b-buyback',
          label: 'Authorise Buy-Back of Securities u/s 68 (up to 10% Board limit)',
          citation: 'Sec. 179(3)(b)',
          expectedBucket: 'meeting_only',
          reason: 'Meeting only under Sec. 179(3)(b); MGT-14 required only if Special Resolution u/s 117(3)(a), NOT u/s 117(3)(g).',
        },
        {
          id: 'p-ok-bank-sig',
          label: 'Update Office Wi-Fi & IT Backup SLA',
          citation: 'Sec. 175(1)',
          expectedBucket: 'circulation_permitted',
          reason: 'Routine operational matter — circulation permitted u/s 175.',
        },
      ],
      mgt14ChallengeNote:
        'Aarav Ventures Pvt. Ltd. is a PRIVATE company. Under MCA Notification GSR 464(E) dated 5 June 2015, Sec. 117(3)(g) DOES NOT apply to private companies — NO Form MGT-14 is filed for Sec. 179(3) Board resolutions! Clauses (a)–(f) of Sec. 117(3) (e.g., Special Resolutions) STILL apply.',
      explanation:
        'Private company exemption trap: Under GSR 464(E) (5 June 2015), Sec. 117(3)(g) does not apply to a private company. So NO MGT-14 is pushed to `filings[]` for Sec. 179(3) Board resolutions. However, Sec. 117(3)(a)–(f) (including Special Resolutions) STILL require MGT-14 within 30 days.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'ROC Compliance Alert — Must We File MGT-14 for Sec. 179(3) Board Resolution?',
      date: '2031-10-03',
      body: [
        'The Board just approved a **₹1 Cr loan/guarantee** (`Sec. 179(3)(f)`) and discussed **calls on shares (`(a)`)** and **buy-back (`(b)`)** at a duly convened meeting.',
        'The **Shadow CS** insists on filing **Form MGT-14 within 30 days** under **Sec. 117(3)(g)**, warning of heavy ROC penalties.',
        'Apply **MCA Notification GSR 464(E), 5 June 2015**: Aarav Ventures **Pvt. Ltd.** is **EXEMPT** from Sec. 117(3)(g)! No MGT-14 should be added to `filings[]` for this Board resolution — while reminding the CS that **clauses (a)–(f) still apply to Special Resolutions**.',
      ],
      keyObjective:
        'Challenge the **Shadow CS’s MGT-14 demand**, apply the **private-company exemption (GSR 464(E))**, and leave `filings[]` clean (no unnecessary MGT-14).',
    },
    notice: {
      noticeDate: '2031-09-25',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm519c-n1',
          label: 'Board Meeting Convened',
          text: 'Duly convened Board Meeting u/s 173 & 179(3)(a), (b), (f) for Aarav Ventures Private Limited.',
          isDefective: false,
        },
        {
          id: 'm519c-n2',
          label: 'Compliance Footnote — DEFECT (Trap)',
          text: 'Mandatory Action: CS shall file Form MGT-14 with the ROC within 30 days under Sec. 117(3)(g) for these Sec. 179(3) Board resolutions.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'GSR 464(E) (05-06-2015)',
          defectExplanation:
            'Trap Defect! Private companies are EXEMPT from Sec. 117(3)(g) under GSR 464(E) dated 5 June 2015 — NO MGT-14 is required for Board resolutions u/s 179(3). (Clauses (a)–(f), e.g. Special Resolutions, still require MGT-14.)',
        },
        {
          id: 'm519c-n3',
          label: 'Special Resolution Carve-Out',
          text: 'Note: Where a Special Resolution is passed at a General Meeting, Form MGT-14 remains mandatory within 30 days u/s 117(3)(a) even for a private company.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm519c-chair',
        role: 'Chairperson',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519c-md',
        role: 'Managing Director',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519c-d2',
        role: 'Director',
        name: 'Neha Shah',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm519c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'We MUST file Form MGT-14 within 30 days under Sec. 117(3)(g) because this is a Sec. 179(3) Board resolution! Delaying MGT-14 triggers ₹10,000+ penalties.',
          legalPoint: 'Private company exemption under GSR 464(E) (5 June 2015)',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 117(3)(g) & GSR 464(E)',
          csAdvice:
            'Overrule the Shadow CS! Under MCA Exemption Notification GSR 464(E) (5 June 2015), Sec. 117(3)(g) does NOT apply to a private company. No MGT-14 for Board resolutions — only clauses (a)–(f) (e.g. Special Resolutions) still apply!',
        },
      },
    ],
    resolution: {
      title: 'Sec. 179(3)(f) Loan/Guarantee — Confirm Private-Company MGT-14 Exemption',
      type: 'Board',
      text: 'RESOLVED at a duly convened Board Meeting u/s 179(3)(f) that the Company approves the ₹1 Cr loan/guarantee, and notes that Form MGT-14 u/s 117(3)(g) is NOT applicable to Aarav Ventures Pvt. Ltd. under GSR 464(E) dated 5 June 2015 (clauses (a)–(f) remain applicable to special resolutions).',
    },
    discussionItems: [
      {
        id: 'm519c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Grant Loan / Guarantee — Sec. 179(3)(f)',
        section: 'Sec. 179(3)(f)',
        raisedBy: 'CFO',
        summary: 'Must be approved at a Board Meeting.',
      },
      {
        id: 'm519c-d2',
        itemNumber: 'Item 2',
        kind: 'Statutory',
        title: 'Calls & Buy-Back Powers — Sec. 179(3)(a)–(b)',
        section: 'Sec. 179(3)(a)–(b)',
        raisedBy: 'Chairperson',
        summary: 'Meeting only; Board resolution exempt from MGT-14 for Pvt Co.',
      },
      {
        id: 'm519c-d3',
        itemNumber: 'Item 3',
        kind: 'Procedural',
        title: 'Challenge MGT-14 Demand (GSR 464(E))',
        section: 'Sec. 117(3)(g)',
        raisedBy: 'Company Secretary',
        summary: 'Private company exempt from filing Board resolutions u/s 117(3)(g).',
      },
      {
        id: 'm519c-d4',
        itemNumber: 'Item 4',
        kind: 'Special',
        title: 'Clauses (a)–(f) Still Apply',
        section: 'Sec. 117(3)(a)–(f)',
        raisedBy: 'Managing Director',
        summary: 'Special Resolutions at GM still require MGT-14 within 30 days.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Quorum met (3/3 directors). Resolution passed at Board Meeting; no MGT-14 filing required for a private company.',
      citation: 'Sec. 117(3)(g) & GSR 464(E)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'exempt_no_mgt14',
      adjournmentOptions: [
        {
          id: 'exempt_no_mgt14',
          label: 'No MGT-14 — Pvt exempt u/s 117(3)(g) (GSR 464(E)).',
          isCorrect: true,
          feedback: 'Correct — no unnecessary MGT-14 added to `filings[]`!',
        },
        {
          id: 'file_mgt14_anyway',
          label: 'File Form MGT-14 in 30 days for Board resolution.',
          isCorrect: false,
          feedback: 'Wrong — private companies are exempt from Sec. 117(3)(g) under GSR 464(E)!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'board',
      expectedResult: 'passed',
      explanation:
        'Board resolution passed validly u/s 179(3)(f); no MGT-14 required under GSR 464(E) (5 June 2015).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm519c-min-1', label: 'GSR 464(E) / 5 June 2015 cited', keywords: ['464', '5 june 2015', 'exemption'], weight: 5, hint: 'Cite MCA Exemption Notification GSR 464(E), 5 June 2015.' },
        { id: 'm519c-min-2', label: 'No MGT-14 for Pvt Co Board resolutions', keywords: ['no mgt-14', 'not required', 'exempt'], weight: 5, hint: 'Confirm private companies need NOT file MGT-14 u/s 117(3)(g).' },
        { id: 'm519c-min-3', label: 'Clauses (a)–(f) still apply to Special Resolutions', keywords: ['(a)', '(f)', 'special resolution'], weight: 5, hint: 'State that Sec. 117(3)(a)–(f) still apply to Special Resolutions.' },
        { id: 'm519c-min-4', label: 'Sec. 179(3) meeting-only logged', keywords: ['179', 'board meeting'], weight: 5, hint: 'Record the resolution as passed at a Board Meeting u/s 179(3).' },
      ],
      modelMinutes:
        'At a duly convened Board Meeting u/s 179(3)(a), (b), and (f), the Board approved the ₹1 Cr loan/guarantee (`type: "board"`, `under179_3: true`). The CS’s demand to file Form MGT-14 was overruled: under MCA Notification GSR 464(E) dated 5 June 2015, Sec. 117(3)(g) does not apply to private companies, so no MGT-14 is required for Sec. 179(3) Board resolutions. Clauses (a)–(f) of Sec. 117(3) continue to apply to Special Resolutions.',
    },
    citations: ['Sec. 179(3)(a)–(g) (VERIFIED)', 'Sec. 117(3)(g) Pvt Co Exemption (VERIFIED)', 'GSR 464(E) (05-06-2015)'],
    consequences: {
      passNote: 'Board resolution logged (`type: "board"`, `under179_3: true`); `filings[]` kept clean (no MGT-14 for Pvt Co).',
      failNote: 'Misapplying Sec. 117(3)(g) leads to redundant ROC filings and misstates the private-company exemption.',
    },
  },
];
