import type {
  MeetingScenario,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Sec175VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module M5.18 — Section 175: Resolution by Circulation.
 */
export const SEC175_CIRCULATION_VERIFICATION: Sec175VerificationEntry[] = [
  {
    id: 'v-sec175-proviso',
    citation: 'Sec. 175 proviso',
    ruleTitle: 'Resolution by Circulation & ≥ 1/3 Directors Demand for Meeting',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'A resolution by circulation passes only if circulated in draft with necessary papers to all directors (at their registered addresses in India by hand, post, or electronic means) and approved by a majority of directors entitled to vote. Proviso: where NOT less than 1/3rd of the total number of directors require that any resolution under circulation be decided at a meeting, the Chairperson MUST put the resolution to be decided at a Board Meeting.',
    sourceVerification:
      'Companies Act, 2013 Sec. 175(1)–(2) & proviso (notified w.e.f. 01-04-2014).',
  },
  {
    id: 'v-rule5-electronic',
    citation: 'Rule 5',
    ruleTitle: 'Circulation by Electronic Means & Recording at Next Meeting',
    status: 'VERIFIED',
    effectiveFrom: '2014-04-01',
    note: 'Rule 5 of Companies (Meetings of Board & its Powers) Rules, 2014 permits circulating draft resolutions together with necessary papers to directors by electronic means (email/fax) to their registered address/ID. Passed circular resolutions must be noted at the subsequent Board Meeting and made part of the minutes of such meeting (Sec. 175(2)).',
    sourceVerification:
      'Companies (Meetings of Board & its Powers) Rules, 2014 Rule 5; Sec. 175(2).',
  },
  {
    id: 'v-rule8-prohibited',
    citation: 'Rule 8 current list',
    ruleTitle: 'Sec. 179(3) & Rule 8 Matters Prohibited from Circulation',
    status: 'VERIFY',
    effectiveFrom: '2014-04-01',
    note: 'VERIFY current list: Powers reserved exclusively to a duly convened Board Meeting under Sec. 179(3) (e.g., Sec. 179(3)(d) to borrow monies, make calls, buy-back, issue securities, approve FS/Board Report) and Rule 8 items (political contributions, KMP appointment/removal, internal/secretarial auditor appointment) CANNOT be passed by circulation. Always verify latest amendments to Rule 8 & private-company notifications.',
    sourceVerification:
      'Companies Act, 2013 Sec. 179(3) & MBP Rules, 2014 Rule 8 — verify current consolidated list.',
  },
];

/**
 * Module M5.18 — Section 175: Resolution by Circulation (3 playable scenarios)
 * Ledger writes: meetings[] entry with type: 'Circulation', circulated, oneThirdDemand, valid.
 * Compliance flag: 'circulation_invalid' if invalid circulation is approved / missed.
 */
export const SEC175_CIRCULATION_SCENARIOS: MeetingScenario[] = [
  // ==========================================================
  // M5.18-A: VALID CIRCULATION (ROUTINE ITEM, 3/3 ASSENT)
  // ==========================================================
  {
    id: 'm518-valid-circulation',
    moduleCode: 'M5.18',
    code: 'M5.18-A',
    title: 'Valid Circulation — Routine Policy Item (Rule 5 Email)',
    subtitle: 'Sec. 175(1)–(2) & Rule 5 · Draft + papers emailed to all 3 directors; 3/3 assent; note at next BM',
    meetingTypeId: 'board_circulation_valid',
    meetingKindLabel: 'Circulation',
    eventDate: '2031-09-02',
    meetingTime: '05:00 PM IST (Cut-off)',
    venue: 'Electronic Circulation (Rule 5 Email — Registered IDs)',
    calledBy: 'Company Secretary — Routine Travel Policy Update',
    chairmanName: 'Ravi Mehta',
    circulationAudit: {
      kind: 'valid',
      itemSummary: 'Approve routine Staff Travel Reimbursement Policy update (₹0 borrowing / non-Sec. 179(3) item).',
      rule5Note: 'Draft resolution + full policy note emailed to all 3 directors’ registered addresses u/r Rule 5.',
      totalDirectors: 3,
      oneThirdThreshold: 1,
      oneThirdDemand: false,
      prohibitedItem: false,
      expectedValid: true,
      expectedAction: 'approve_circulation',
      directorVotes: [
        { directorName: 'Ravi Mehta', role: 'Chairperson', vote: 'assent', comment: 'Assent — routine policy update.' },
        { directorName: 'Aarav Patel', role: 'Managing Director', vote: 'assent', comment: 'Assent — aligned with HR budget.' },
        { directorName: 'Neha Shah', role: 'Director', vote: 'assent', comment: 'Assent — note at next Board Meeting per Sec. 175(2).' },
      ],
      explanation:
        'Valid circular resolution: routine non-prohibited item circulated with draft + necessary papers by email (Rule 5), approved by 3/3 directors, with no ≥ 1/3 meeting demand. Must be noted at the next Board Meeting (Sec. 175(2)).',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Valid Circular Resolution — Routine Travel Policy (Rule 5 Email)',
      date: '2031-09-02',
      body: [
        'A routine **Staff Travel Reimbursement Policy** update is proposed for passing by **circulation** under **Sec. 175(1)**.',
        'The **draft resolution + explanatory papers** were emailed to **all 3 directors** (per **Rule 5**). All 3 directors voted **ASSENT**, none demanded a meeting, and the item is **NOT** restricted by **Sec. 179(3) / Rule 8**.',
        'Confirm valid circulation in the **Assent/Dissent Panel** in Stage 4, and remind the Board to **note it in the minutes of the next Board Meeting** (`Sec. 175(2)`). Spot the trap line claiming circular resolutions never need to be noted at the next meeting!',
      ],
      keyObjective:
        'Validate the **routine circular resolution** (`type: Circulation`, `circulated: true`, `oneThirdDemand: false`, `valid: true`) and flag the missing **Sec. 175(2) noting** line.',
    },
    notice: {
      noticeDate: '2031-08-29',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm518a-l1',
          label: 'Rule 5 Electronic Circulation',
          text: 'Draft resolution + Staff Travel Policy annexure emailed on 29 Aug 2031 to all 3 directors at registered email IDs.',
          isDefective: false,
        },
        {
          id: 'm518a-l2',
          label: 'False Waiver of Sec. 175(2) Noting (Trap)',
          text: '“Once passed by email circulation, this resolution is exempt from being noted or recorded in the minutes of the subsequent Board Meeting.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 175(2) mandates that every resolution passed by circulation MUST be noted at a subsequent meeting of the Board and made part of the minutes of such meeting.',
          citation: 'Sec. 175(2)',
        },
        {
          id: 'm518a-l3',
          label: 'Not a Prohibited Item',
          text: 'Routine internal HR travel policy — does NOT fall under Sec. 179(3) or Rule 8 prohibited matters.',
          isDefective: false,
        },
        {
          id: 'm518a-l4',
          label: 'Response Window (SS-1)',
          text: 'Directors given 7 days / until 02 Sep 2031 to signify assent or dissent in writing/email.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm518a-chair',
        role: 'Chairperson (Assent)',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm518a-md',
        role: 'MD (Assent)',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm518a-d2',
        role: 'Director (Assent)',
        name: 'Neha Shah (Director)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm518a-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'All 3 directors gave assent by email — valid! Just make sure this resolution is noted at the next Board Meeting and included in its minutes under Sec. 175(2).',
          legalPoint: 'Sec. 175(2) noting at next Board Meeting',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 175(2)',
          csAdvice:
            'Sustain the CS! Valid circular resolutions must always be noted in the next Board Meeting’s minutes.',
        },
      },
      {
        id: 'm518a-aud',
        role: 'Statutory Auditor (Observer)',
        name: 'Engagement Partner Meera Iyer',
        silhouette: 'auditor',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'auditor',
        objection: {
          text: 'Confirm the Rule 5 email delivery trail and necessary papers were dispatched to ALL directors before relying on this circular resolution.',
          legalPoint: 'Rule 5 proof of electronic circulation',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Rule 5',
          csAdvice:
            'Sustain — preserve the email dispatch log and director assent replies.',
        },
      },
    ],
    resolution: {
      title: 'Approve Updated Staff Travel Reimbursement Policy (By Circulation)',
      type: 'Board',
      text: 'RESOLVED BY CIRCULATION pursuant to Sec. 175(1) & Rule 5 THAT the updated Staff Travel Reimbursement Policy be approved (3/3 assent) and noted at the subsequent Board Meeting per Sec. 175(2).',
    },
    discussionItems: [
      {
        id: 'm518a-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Verify Draft + Papers Sent to All Directors (Rule 5)',
        section: 'Rule 5',
        raisedBy: 'Company Secretary',
        summary: 'Email delivery confirmed to all 3 registered director email IDs.',
      },
      {
        id: 'm518a-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Confirm Zero Sec. 175 Proviso Demands',
        section: 'Sec. 175(1) Proviso',
        raisedBy: 'Chairperson',
        summary: 'No director requested a physical/VC meeting (3/3 assent).',
      },
      {
        id: 'm518a-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Screen Against Sec. 179(3) & Rule 8',
        section: 'Sec. 179(3) / Rule 8',
        raisedBy: 'Company Secretary',
        summary: 'Routine HR travel policy is NOT prohibited from circulation.',
      },
      {
        id: 'm518a-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Note at Subsequent Board Meeting',
        section: 'Sec. 175(2)',
        raisedBy: 'Statutory Auditor',
        summary: 'Include passed circular resolution in the next Board Meeting minutes.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Circulation requires approval by majority of directors entitled to vote (3/3 assented; no meeting required).',
      citation: 'Sec. 175(1) & Rule 5',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'no_adj',
      adjournmentOptions: [
        {
          id: 'no_adj',
          label: 'Valid circular (3/3 assent) — note at next BM.',
          isCorrect: true,
          feedback: 'Correct — Sec. 175(1)–(2) & Rule 5 satisfied cleanly.',
        },
        {
          id: 'adj_reject',
          label: 'Reject circulation even though 3/3 assented.',
          isCorrect: false,
          feedback: 'Incorrect — routine items with 3/3 assent are valid by circulation.',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation:
        'Valid circular resolution passed (3/3 assent) — recorded with type: Circulation, circulated: true, oneThirdDemand: false, valid: true.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm518a-min-1', label: 'Rule 5 electronic circulation to all directors', keywords: ['rule 5', 'email', 'circulat', 'all directors'], weight: 5, hint: 'Note draft + papers were emailed to all directors under Rule 5.' },
        { id: 'm518a-min-2', label: '3/3 assent / majority approval', keywords: ['assent', 'majority', '3', 'passed'], weight: 5, hint: 'Record that all 3 directors assented.' },
        { id: 'm518a-min-3', label: 'Not prohibited u/s 179(3) / Rule 8', keywords: ['routine', '179', 'rule 8'], weight: 5, hint: 'Confirm the item is routine and not prohibited under Sec. 179(3)/Rule 8.' },
        { id: 'm518a-min-4', label: 'To be noted at next Board Meeting (Sec. 175(2))', keywords: ['next', 'noted', '175(2)', 'minutes'], weight: 5, hint: 'State it will be noted in the next Board Meeting minutes u/s 175(2).' },
      ],
      modelMinutes:
        'Circular resolution approving the updated Staff Travel Reimbursement Policy was validly circulated with draft and papers to all 3 directors by email under Rule 5 (Sec. 175(1)). Not a prohibited Sec. 179(3)/Rule 8 matter and zero meeting demands received. All 3 directors signified assent. Resolution passed and shall be noted at the subsequent Board Meeting and recorded in its minutes per Sec. 175(2).',
    },
    citations: ['Sec. 175(1)–(2) (VERIFIED)', 'Rule 5 (VERIFIED)'],
    consequences: {
      passNote: 'Valid circular resolution logged cleanly (`type: Circulation`, `circulated: true`, `oneThirdDemand: false`, `valid: true`).',
      failNote: 'Skipping Sec. 175(2) noting exposes the minutes to secretarial audit observations.',
    },
  },

  // ==========================================================
  // M5.18-B: ≥ 1/3 DIRECTORS DEMAND A BOARD MEETING
  // ==========================================================
  {
    id: 'm518-one-third-demand',
    moduleCode: 'M5.18',
    code: 'M5.18-B',
    title: 'One-Third Demand — Convert Circulation to Board Meeting',
    subtitle: 'Sec. 175(1) Proviso · 1 of 3 directors (33.3% ≥ 1/3) requires a meeting → circulation BARRED',
    meetingTypeId: 'board_circulation_1_3_demand',
    meetingKindLabel: 'Circulation',
    eventDate: '2031-09-09',
    meetingTime: '05:00 PM IST (Cut-off)',
    venue: 'Electronic Circulation → Convert to Board Meeting',
    calledBy: 'Chairperson — IT Vendor SaaS Renewal Proposal',
    chairmanName: 'Ravi Mehta',
    circulationAudit: {
      kind: 'one_third_demand',
      itemSummary: 'Approve ₹18 Lakh multi-year IT SaaS renewal (not Sec. 179(3), BUT 1 of 3 directors demands a meeting!).',
      rule5Note: 'Circulated by email u/r Rule 5; Neha Shah (1/3 = 33.3%) formally requested discussion at a Board Meeting.',
      totalDirectors: 3,
      oneThirdThreshold: 1,
      oneThirdDemand: true,
      prohibitedItem: false,
      expectedValid: false,
      expectedAction: 'convert_to_board_meeting',
      directorVotes: [
        { directorName: 'Ravi Mehta', role: 'Chairperson', vote: 'assent', comment: 'Assent — let’s close this quickly by email.' },
        { directorName: 'Aarav Patel', role: 'Managing Director', vote: 'assent', comment: 'Assent — we have 2/3 majority!' },
        { directorName: 'Neha Shah', role: 'Director (1/3 Demand!)', vote: 'require_meeting', comment: 'REQUIRE MEETING u/s 175 Proviso! I am 1 of 3 directors (≥ 1/3) — decide this at a Board Meeting!' },
      ],
      explanation:
        'Even with 2/3 assent, Neha Shah equals EXACTLY 1/3rd of total directors (1 of 3 = 33.3%). Under Sec. 175(1) proviso, circulation is BARRED — the Chairperson MUST convert it to a Board Meeting!',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'Sec. 175 Proviso Triggered: 1 of 3 Directors Demands a Meeting!',
      date: '2031-09-09',
      body: [
        'A ₹18 Lakh IT SaaS contract renewal was circulated by email to **3 directors**. **`Ravi Mehta`** and **`Aarav Patel`** replied **ASSENT** (2/3 majority!).',
        'HOWEVER, **`Neha Shah`** (1 of 3 directors = **33.3% ≥ 1/3**) replied: **“Require this resolution to be decided at a Board Meeting!”**',
        'Under **Sec. 175(1) proviso**, even a **2-to-1 majority CANNOT override ≥ 1/3 directors demanding a meeting**! Flag the defective notice claim, select **`Convert to Board Meeting`** in the Circulation Panel, and log `oneThirdDemand: true, valid: false`.',
      ],
      keyObjective:
        'Identify the **1/3 demand (1 of 3 directors)**, reject the 2/3-majority shortcut, and select **`Convert to Board Meeting`** (`oneThirdDemand: true`, `valid: false`).',
    },
    notice: {
      noticeDate: '2031-09-05',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm518b-l1',
          label: 'Email Circulation Summary',
          text: 'Draft resolution for ₹18L IT SaaS renewal circulated to 3 directors; 2 assented, 1 demanded a Board Meeting.',
          isDefective: false,
        },
        {
          id: 'm518b-l2',
          label: 'Illegal Override of 1/3 Demand (Trap)',
          text: '“Because 2 of 3 directors assented (majority), Director Neha Shah’s single-director request for a Board Meeting is overruled and the circular resolution stands PASSED.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! With 3 total directors, 1 director IS 1/3rd (33.3% ≥ 1/3). Under Sec. 175(1) proviso, the Chairperson MUST put the resolution to be decided at a Board Meeting!',
          citation: 'Sec. 175(1) Proviso',
        },
        {
          id: 'm518b-l3',
          label: 'Director Objection Email',
          text: 'Neha Shah requested line-item discussion on vendor lock-in terms at a convened Board Meeting.',
          isDefective: false,
        },
        {
          id: 'm518b-l4',
          label: 'Board Meeting Notice Requirement',
          text: 'Once converted to a meeting, Sec. 173(3) notice requirements (≥ 7 days or valid shorter notice) apply.',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm518b-chair',
        role: 'Chairperson (Assent)',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'We already have 2 of 3 assent votes! Can’t we declare the circular resolution passed despite Neha demanding a meeting?',
          legalPoint: 'Majority vote vs. Sec. 175(1) proviso 1/3 demand',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 175(1) Proviso',
          csAdvice:
            'Overrule the Chairperson! A 2/3 majority CANNOT override ≥ 1/3 of total directors demanding a Board Meeting.',
        },
      },
      {
        id: 'm518b-md',
        role: 'MD (Assent)',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm518b-d2',
        role: 'Director (1/3 Demand!)',
        name: 'Neha Shah (1/3 Demand)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'I am 1 of 3 directors (exact 1/3rd threshold!). Under Sec. 175(1) proviso, I formally REQUIRE this resolution to be decided at a Board Meeting!',
          legalPoint: 'Valid ≥ 1/3 demand bars circular passing',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 175(1) Proviso',
          csAdvice:
            'Sustain Neha Shah! Convert this circular resolution into a duly convened Board Meeting.',
        },
      },
      {
        id: 'm518b-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Log `oneThirdDemand: true` and `valid: false` on the ledger, and issue a fresh Sec. 173(3) notice for a Board Meeting.',
          legalPoint: 'Proper ledger conversion & fresh Board notice',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 175(1) Proviso',
          csAdvice:
            'Sustain the CS to avoid triggering `circulation_invalid`.',
        },
      },
      {
        id: 'm518b-aud',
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
      title: 'Circulation Halted — Convert IT SaaS Renewal to Board Meeting',
      type: 'None',
      text: 'Because 1 of 3 directors (≥ 1/3) required a meeting under Sec. 175(1) proviso, the circular resolution is NOT passed and is converted to a duly convened Board Meeting.',
    },
    discussionItems: [
      {
        id: 'm518b-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Compute 1/3 Threshold (1 of 3 = 33.3%)',
        section: 'Sec. 175(1) Proviso',
        raisedBy: 'Company Secretary',
        summary: '1 director out of 3 meets ≥ 1/3 threshold.',
      },
      {
        id: 'm518b-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Reject 2-vs-1 Majority Override',
        section: 'Sec. 175(1) Proviso',
        raisedBy: 'Neha Shah',
        summary: 'Majority assent cannot defeat a valid ≥ 1/3 meeting demand.',
      },
      {
        id: 'm518b-d3',
        itemNumber: 'Item 3',
        kind: 'Ordinary',
        title: 'Convert to Convened Board Meeting',
        section: 'Sec. 173(3)',
        raisedBy: 'Company Secretary',
        summary: 'Place IT SaaS renewal on next Board Meeting agenda.',
      },
      {
        id: 'm518b-d4',
        itemNumber: 'Item 4',
        kind: 'Statutory',
        title: 'Log oneThirdDemand: true, valid: false',
        section: 'Sec. 175',
        raisedBy: 'Statutory Auditor',
        summary: 'Prevent `circulation_invalid` compliance flag.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Sec. 175(1) proviso triggered by 1/3 demand — circular vote halted; must convene Board Meeting.',
      citation: 'Sec. 175(1) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'convert_bm',
      adjournmentOptions: [
        {
          id: 'convert_bm',
          label: 'Halt circulation; convene Board Meeting.',
          isCorrect: true,
          feedback: 'Correct — honors the ≥ 1/3 demand under Sec. 175(1) proviso.',
        },
        {
          id: 'force_pass',
          label: 'Force-pass by 2-to-1 circulation vote.',
          isCorrect: false,
          feedback: 'Wrong — triggers `circulation_invalid`!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation:
        'Circulation halted due to 1/3 demand (Neha Shah: 1 of 3 directors). Converted to Board Meeting.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm518b-min-1', label: '1 of 3 directors (≥ 1/3) demanded a meeting', keywords: ['1/3', 'one-third', 'neha', 'demand'], weight: 5, hint: 'Record that Neha Shah (1 of 3 = ≥ 1/3) demanded a meeting.' },
        { id: 'm518b-min-2', label: 'Sec. 175(1) proviso cited', keywords: ['175', 'proviso'], weight: 5, hint: 'Cite Sec. 175(1) proviso.' },
        { id: 'm518b-min-3', label: 'Circulation NOT permitted / halted', keywords: ['not permitted', 'invalid', 'halt', 'cannot'], weight: 5, hint: 'Confirm the resolution could not be passed by circulation.' },
        { id: 'm518b-min-4', label: 'Converted to convened Board Meeting', keywords: ['convert', 'board meeting', 'agenda'], weight: 5, hint: 'State the item was converted to a Board Meeting.' },
      ],
      modelMinutes:
        'Circular resolution for ₹18L IT SaaS renewal received 2 assent votes and 1 formal demand for a meeting from Director Neha Shah (1 of 3 = ≥ 1/3 of total strength). Pursuant to Sec. 175(1) proviso, circulation is not permitted; majority assent cannot override the 1/3 demand. Resolution marked invalid for circulation and converted to the next duly convened Board Meeting u/s 173(3).',
    },
    citations: ['Sec. 175(1) Proviso (VERIFIED)', 'Rule 5 (VERIFIED)'],
    consequences: {
      passNote: 'Honoured 1/3 demand and converted cleanly to Board Meeting (`oneThirdDemand: true`, `valid: false`).',
      failNote: 'Force-passing a circular resolution over a ≥ 1/3 demand triggers `circulation_invalid`!',
    },
  },

  // ==========================================================
  // M5.18-C: PROHIBITED ITEM — SEC. 179(3)(d) BORROWING
  // ==========================================================
  {
    id: 'm518-prohibited-179-3-d',
    moduleCode: 'M5.18',
    code: 'M5.18-C',
    title: 'Prohibited Item — Sec. 179(3)(d) Borrowing by Circulation',
    subtitle: 'Sec. 179(3)(d) & Rule 8 (VERIFY) · ₹5 Cr term loan attempted by circulation → INVALID!',
    meetingTypeId: 'board_circulation_prohibited',
    meetingKindLabel: 'Circulation',
    eventDate: '2031-09-16',
    meetingTime: '05:00 PM IST (Cut-off)',
    venue: 'Electronic Circulation (INVALID — Must Meet!)',
    calledBy: 'Managing Director — ₹5 Cr Term Loan Facility Attempt',
    chairmanName: 'Ravi Mehta',
    circulationAudit: {
      kind: 'prohibited_179',
      itemSummary: 'Borrow monies: ₹5 Cr Deccan Commercial Bank term loan facility (Sec. 179(3)(d) — prohibited from circulation!).',
      sec179Ref: 'Sec. 179(3)(d) (Borrow monies) & Rule 8',
      rule5Note: 'Even unanimous 3/3 email assent CANNOT validate a Sec. 179(3)(d) borrowing resolution by circulation!',
      totalDirectors: 3,
      oneThirdThreshold: 1,
      oneThirdDemand: false,
      prohibitedItem: true,
      expectedValid: false,
      expectedAction: 'reject_prohibited_179',
      directorVotes: [
        { directorName: 'Ravi Mehta', role: 'Chairperson', vote: 'assent', comment: 'Assent — Deccan Commercial Bank wants it signed today.' },
        { directorName: 'Aarav Patel', role: 'Managing Director', vote: 'assent', comment: 'Assent — unanimous email speeds up disbursal.' },
        { directorName: 'Neha Shah', role: 'Director', vote: 'dissent', comment: 'DISSENT — Borrowing u/s 179(3)(d) CANNOT be passed by circulation!' },
      ],
      explanation:
        'Borrowing monies falls directly under Sec. 179(3)(d) — it MUST be exercised by means of a resolution passed at a duly convened Board Meeting (NOT by circulation!). Even unanimous assent cannot cure this prohibition. Also note: verify current consolidated Rule 8 list.',
    },
    briefing: {
      fromName: 'Kavita Rao',
      fromTitle: 'Company Secretary',
      subject: 'RED ALERT: MD Tries to Pass ₹5 Cr Borrowing Resolution by Email!',
      date: '2031-09-16',
      body: [
        'Deccan Commercial Bank asked for a Board resolution sanctioning a **₹5 Crore term loan**. The MD tried to pass it **by email circulation** under **Sec. 175** to save time!',
        'Under **Sec. 179(3)(d)**, the power to **borrow monies** MUST be exercised **ONLY at a duly convened meeting of the Board** — NEVER by circulation! *(Also check **Rule 8 current list — VERIFY** for additional barred matters.)*',
        'Flag the prohibited **Sec. 179(3)(d)** clause in the notice, select **`Reject Invalid Circulation (Sec. 179(3) / Rule 8)`** in the Circulation Panel, and log `valid: false`!',
      ],
      keyObjective:
        'Identify the **Sec. 179(3)(d) borrowing prohibition**, reject circulation even if directors assent, and select **`Reject Invalid Circulation`**.',
    },
    notice: {
      noticeDate: '2031-09-12',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'm518c-l1',
          label: 'Proposed Loan Resolution',
          text: 'Draft resolution authorising borrowing of ₹5,00,00,000 term loan from Deccan Commercial Bank Ltd secured by plant & machinery.',
          isDefective: false,
        },
        {
          id: 'm518c-l2',
          label: 'Sec. 179(3)(d) Borrowing by Circulation (Trap)',
          text: '“To expedite bank disbursal, this ₹5 Cr borrowing resolution u/s 179(3)(d) shall be passed by email circulation under Sec. 175 instead of convening a Board Meeting.”',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          defectExplanation:
            'Defect! Sec. 179(3)(d) expressly requires borrowing monies to be passed at a duly convened Board Meeting. Passing it by circulation is INVALID (triggers `circulation_invalid`).',
          citation: 'Sec. 179(3)(d)',
        },
        {
          id: 'm518c-l3',
          label: 'Rule 8 Current List Note (VERIFY)',
          text: 'Also cross-check current Rule 8 of MBP Rules, 2014 for additional non-circulatable matters.',
          isDefective: false,
        },
        {
          id: 'm518c-l4',
          label: 'MGT-14 Cross-Check',
          text: 'Note applicable Sec. 117 / Sec. 179(3) filing requirements (check private-company exemptions where relevant).',
          isDefective: false,
        },
      ],
    },
    attendees: [
      {
        id: 'm518c-chair',
        role: 'Chairperson (Assent)',
        name: 'Ravi Mehta (Chairperson)',
        silhouette: 'chairman',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'Even though it’s a ₹5 Cr loan, if all 3 of us click “Approve” by email, surely that replaces a Board Meeting?',
          legalPoint: 'Cannot waive Sec. 179(3)(d) meeting mandate by email',
          isSustained: false,
          correctResponseId: 'overrule',
          citation: 'Sec. 179(3)(d)',
          csAdvice:
            'Overrule! Even unanimous email assent CANNOT cure a Sec. 179(3)(d) prohibition — it MUST be passed at a Board Meeting.',
        },
      },
      {
        id: 'm518c-md',
        role: 'MD (Assent)',
        name: 'Aarav Patel (MD)',
        silhouette: 'md',
        stance: 'support',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
      },
      {
        id: 'm518c-d2',
        role: 'Director (Dissent)',
        name: 'Neha Shah (Dissent)',
        silhouette: 'md',
        stance: 'object',
        countsForQuorum: true,
        canVote: true,
        ledgerSource: 'director',
        objection: {
          text: 'DISSENT! Borrowing monies falls under Sec. 179(3)(d) — it is strictly INVALID to pass this by circulation!',
          legalPoint: 'Sec. 179(3)(d) prohibition on circulation',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 179(3)(d)',
          csAdvice:
            'Sustain Neha Shah! Reject circulation and convene a formal Board Meeting.',
        },
      },
      {
        id: 'm518c-cs',
        role: 'Company Secretary',
        name: 'Kavita Rao (CS)',
        silhouette: 'cs',
        stance: 'object',
        countsForQuorum: false,
        canVote: false,
        ledgerSource: 'kmp',
        objection: {
          text: 'Mark this circular resolution INVALID (`valid: false`) and log the VERIFY note on the current consolidated Rule 8 list.',
          legalPoint: 'Prevent invalid borrowing resolution & Rule 8 VERIFY',
          isSustained: true,
          correctResponseId: 'sustain',
          citation: 'Sec. 179(3) & Rule 8 (VERIFY)',
          csAdvice:
            'Sustain the CS so Deccan Commercial Bank never receives a defective circular resolution.',
        },
      },
      {
        id: 'm518c-aud',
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
      title: 'Reject Invalid Circular Borrowing Resolution — Convene Board Meeting',
      type: 'None',
      text: 'Circulation of the ₹5 Cr Deccan Commercial Bank term loan resolution under Sec. 179(3)(d) is INVALID and rejected. Matter placed before a duly convened Board Meeting under Sec. 173.',
    },
    discussionItems: [
      {
        id: 'm518c-d1',
        itemNumber: 'Item 1',
        kind: 'Statutory',
        title: 'Identify Sec. 179(3)(d) Borrowing Mandate',
        section: 'Sec. 179(3)(d)',
        raisedBy: 'Neha Shah',
        summary: 'Power to borrow monies must be exercised at a Board Meeting only.',
      },
      {
        id: 'm518c-d2',
        itemNumber: 'Item 2',
        kind: 'Procedural',
        title: 'Verify Unanimous Email Cannot Cure Defect',
        section: 'Sec. 175 / Sec. 179(3)',
        raisedBy: 'Company Secretary',
        summary: 'Statutory prohibition applies regardless of majority or unanimous assent.',
      },
      {
        id: 'm518c-d3',
        itemNumber: 'Item 3',
        kind: 'Statutory',
        title: 'Cross-Check Rule 8 Current List',
        section: 'Rule 8 (VERIFY)',
        raisedBy: 'Statutory Auditor',
        summary: 'Flag consolidated Rule 8 items for live verification.',
      },
      {
        id: 'm518c-d4',
        itemNumber: 'Item 4',
        kind: 'Ordinary',
        title: 'Convene Proper Board Meeting',
        section: 'Sec. 173(3)',
        raisedBy: 'Company Secretary',
        summary: 'Log valid: false and issue compliant Board Meeting notice.',
      },
    ],
    quorumRule: {
      kind: 'board',
      description: 'Sec. 179(3)(d) prohibits passing borrowing resolutions by circulation — must convene a Board Meeting.',
      citation: 'Sec. 179(3)(d) & Rule 8 (VERIFY)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'reject_179',
      adjournmentOptions: [
        {
          id: 'reject_179',
          label: 'Reject u/s 179(3)(d); convene Board Meeting.',
          isCorrect: true,
          feedback: 'Correct — borrowing MUST be passed at a duly convened Board Meeting.',
        },
        {
          id: 'pass_anyway',
          label: 'Sign and send circular to Deccan Commercial Bank today.',
          isCorrect: false,
          feedback: 'Wrong — triggers `circulation_invalid` and hands the bank a void resolution!',
        },
      ],
    },
    voting: {
      expectedMode: 'show_of_hands',
      allowedModes: ['show_of_hands', 'poll', 'e_voting', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation:
        'Circular borrowing resolution rejected as INVALID under Sec. 179(3)(d) — must be passed at a Board Meeting.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'm518c-min-1', label: 'Sec. 179(3)(d) borrowing prohibition cited', keywords: ['179', 'borrow', 'prohibit'], weight: 5, hint: 'Cite Sec. 179(3)(d) prohibiting borrowing by circulation.' },
        { id: 'm518c-min-2', label: 'Circulation invalid / rejected', keywords: ['invalid', 'reject', 'not permitted'], weight: 5, hint: 'Confirm the circular resolution is invalid and rejected.' },
        { id: 'm518c-min-3', label: 'Must be passed at a convened Board Meeting', keywords: ['board meeting', 'convene', 'meeting'], weight: 5, hint: 'State the loan must be approved at a duly convened Board Meeting.' },
        { id: 'm518c-min-4', label: 'Rule 8 current list VERIFY note', keywords: ['rule 8', 'verify'], weight: 5, hint: 'Include the VERIFY note for the current Rule 8 list.' },
      ],
      modelMinutes:
        'Attempted circular resolution authorising a ₹5 Cr Deccan Commercial Bank term loan was rejected as INVALID under Sec. 179(3)(d), which mandates that borrowing monies be approved ONLY at a duly convened Board Meeting (even unanimous email assent cannot cure the prohibition). Item deferred to a formal Board Meeting u/s 173. VERIFY note logged for the current consolidated Rule 8 list.',
    },
    citations: ['Sec. 179(3)(d)', 'Sec. 175 (VERIFIED)', 'Rule 8 current list (VERIFY)'],
    consequences: {
      passNote: 'Invalid Sec. 179(3)(d) borrowing circulation blocked (`type: Circulation`, `circulated: true`, `oneThirdDemand: false`, `valid: false`).',
      failNote: 'Passing a borrowing resolution by circulation triggers compliance flag `circulation_invalid` and invalidates the bank mandate.',
    },
  },
];
