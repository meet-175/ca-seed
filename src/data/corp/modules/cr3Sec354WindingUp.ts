import type {
  ComplianceFlagType,
  MeetingRecord,
  MeetingScenario,
  ShadowAttendee,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Cr3VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module CR3 — Creditors'/Contributories' Meeting under Sec. 354 (Winding Up).
 * Effective dates: Sec. 354 — 15-12-2016; Winding Up Rules, 2020 — 01-04-2020 (notified 24-01-2020).
 */
export const CR3_SEC354_VERIFICATION: Cr3VerificationEntry[] = [
  {
    id: 'v-cr3-sec354-1-2',
    citation: 'Sec. 354(1)(a)–(c) & (2)',
    ruleTitle: 'Meetings to Ascertain Wishes of Creditors or Contributories (Value of Debt)',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'Sec. 354(1): In winding up, the Tribunal may have regard to the wishes of creditors or contributories, may direct meetings to be called, held, and conducted (1)(b), and may appoint a person to act as Chairperson and report the result back (1)(c). Sec. 354(2): Regard shall be had to the value of each creditor’s debt (and contributory’s votes per Articles/Act).',
    sourceVerification: 'Companies Act, 2013 Sec. 354(1)–(2) (notified w.e.f. 15-12-2016).',
  },
  {
    id: 'v-cr3-rule45-notice',
    citation: 'Rule 45, Winding Up Rules, 2020',
    ruleTitle: 'Individual Notice of Meeting — At Least 14 Days',
    status: 'VERIFIED',
    effectiveFrom: '2020-04-01',
    note: 'Notice of meetings of creditors or contributories must be sent individually to every creditor/contributory at least 14 days before the date fixed for the meeting (notified 24-01-2020, effective 01-04-2020).',
    sourceVerification: 'Companies (Winding Up) Rules, 2020, Rule 45 (notified 24-01-2020; w.e.f. 01-04-2020).',
  },
  {
    id: 'v-cr3-quorum-3',
    citation: 'Winding Up Rules Quorum (3 / All if ≤ 3)',
    ruleTitle: 'Minimum 3 Creditors or Contributories Entitled to Vote (All if Total ≤ 3)',
    status: 'VERIFIED',
    effectiveFrom: '2020-04-01',
    note: 'A meeting of creditors or contributories shall not be competent to act unless at least 3 creditors or contributories entitled to vote are present (or ALL of them if the total number entitled to vote does not exceed 3).',
    sourceVerification: 'Companies (Winding Up) Rules, 2020 (notified 24-01-2020; w.e.f. 01-04-2020).',
  },
  {
    id: 'v-cr3-rule44-app',
    citation: 'Rule 44 (Sec. 287(3), Sec. 292(3))',
    ruleTitle: 'Application of Rules to Tribunal-Directed, Advisory & Liquidator Meetings',
    status: 'VERIFIED',
    effectiveFrom: '2020-04-01',
    note: 'Rule 44 applies the meeting-procedure rules (Rules 44–47) to meetings summoned by the Company Liquidator under Sec. 287(3) (Advisory Committee), Sec. 292(3) (directions from creditors/contributories), and Tribunal-directed meetings u/s 354.',
    sourceVerification: 'Companies (Winding Up) Rules, 2020, Rule 44; Companies Act Sec. 287(3) & 292(3).',
  },
  {
    id: 'v-cr3-rule46-47-verify',
    citation: 'Rules 46 / 47 Sub-Rule Numbering',
    ruleTitle: 'Exact Sub-Rule Numbering for Notice/Quorum/Adjournment — VERIFY',
    status: 'VERIFY',
    effectiveFrom: '2020-04-01',
    note: 'Exact sub-rule numbering mapping Rule 46 vs Rule 47 (quorum, adjournment, chairperson report format) under the Companies (Winding Up) Rules, 2020 requires gazette cross-verification before quoting sub-clauses.',
    sourceVerification: 'Companies (Winding Up) Rules, 2020 — VERIFY exact Rule 46/47 sub-rule citations.',
  },
];

export const CR3_IBC_CONTEXT_NOTE =
  'Context note (not a hard rule): For financial distress, winding up has largely moved to the IBC, 2016; Sec. 354 survives for winding-up proceedings that remain under the Companies Act, 2013.';

export interface Cr3Option {
  id: string;
  label: string;
  isCorrect: boolean;
  rationale: string;
}

export interface Cr3ScenarioMeta {
  scenarioId: string;
  meetingType: Extract<MeetingRecord['type'], 'Winding_Up_Creditors' | 'Winding_Up_Contributories'>;
  tribunalOrderRef: string;
  noticeDays: number;
  quorumRequired: number;
  presentEntitledCount: number;
  totalEntitledCount: number;
  quorumMet: boolean;
  valueWeighted: boolean;
  chairmanAppointedByTribunal: boolean;
  flagType?: ComplianceFlagType;
  flagTitle?: string;
  flagDetail?: string;
  flagSeverity?: 'low' | 'medium' | 'high' | 'critical';
  corePrompt: string;
  coreOptions: Cr3Option[];
  secondaryPrompt: string;
  secondaryOptions: Cr3Option[];
  /** Debt-value vs headcount demonstration data for CR3-C. */
  debtVoteBreakdown?: {
    name: string;
    debtLakhs: number;
    vote: 'for' | 'against';
  }[];
  ledgerSummary: string;
}

/**
 * Shared roster featuring Company Liquidator (chairman), Tribunal-appointed Chairman,
 * Large Creditor, Small Creditor(s), Contributory, and CFO.
 */
function buildCr3Attendees(prefix: string, includeSecondSmall = true, largeVote: 'support' | 'object' = 'support'): ShadowAttendee[] {
  const list: ShadowAttendee[] = [
    {
      id: `${prefix}-liquidator`,
      role: 'Company Liquidator (Chairman)',
      name: 'CA R. Sundaram (Company Liquidator)',
      silhouette: 'chairman',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: `${prefix}-trib-chair`,
      role: 'Tribunal-Appointed Chairman (Sec. 354(1)(c))',
      name: 'Hon. Retd. Shri V. Patel (NCLT)',
      silhouette: 'tribunal_registrar',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: `${prefix}-large-cred`,
      role: 'Large Creditor (₹1.00 Cr Claim)',
      name: 'Deccan Commercial Bank Ltd. (₹100L Claim)',
      silhouette: 'creditor',
      stance: largeVote,
      countsForQuorum: true,
      canVote: true,
      debentureValue: 10000000,
      ledgerSource: 'charge_holder',
    },
    {
      id: `${prefix}-small-cred-1`,
      role: 'Small Creditor (₹5L Claim)',
      name: 'Shree Packaging (₹5L Claim)',
      silhouette: 'creditor',
      stance: largeVote === 'support' ? 'object' : 'support',
      countsForQuorum: true,
      canVote: true,
      debentureValue: 500000,
      ledgerSource: 'external',
      objection: {
        text: 'One creditor should equal one vote! Small creditors outnumber the bank — headcount should decide our wishes!',
        legalPoint: 'Sec. 354(2) mandates regard to the VALUE of each creditor’s debt, not headcount.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Sec. 354(2), Companies Act, 2013',
        csAdvice:
          'Overrule! Under Sec. 354(2), the Tribunal must have regard to the value of each debt — voting weight follows debt value, NOT one-creditor-one-vote headcount.',
      },
    },
  ];

  if (includeSecondSmall) {
    list.push({
      id: `${prefix}-small-cred-2`,
      role: 'Small Creditor (₹4L Claim)',
      name: 'Narmada Freight (₹4L Claim)',
      silhouette: 'creditor',
      stance: largeVote === 'support' ? 'object' : 'support',
      countsForQuorum: true,
      canVote: true,
      debentureValue: 400000,
      ledgerSource: 'external',
    });
  }

  list.push(
    {
      id: `${prefix}-contrib`,
      role: 'Contributory (Shareholder)',
      name: 'Aarav Patel (Contributory)',
      silhouette: 'shareholder',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'member',
    },
    {
      id: `${prefix}-cfo`,
      role: 'CFO (Ex-Officer — Non-Voting)',
      name: 'Vikram Joshi (CFO)',
      silhouette: 'cfo',
      stance: 'abstain',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'kmp',
    }
  );

  return list;
}

export const CR3_SEC354_META: Record<string, Cr3ScenarioMeta> = {
  'cr3-tribunal-directs': {
    scenarioId: 'cr3-tribunal-directs',
    meetingType: 'Winding_Up_Creditors',
    tribunalOrderRef: 'CP(WU)/18/NCLT-AHM/2028',
    noticeDays: 10, // Initial draft is short (10 < 14 days u/r 45!)
    quorumRequired: 3,
    presentEntitledCount: 3,
    totalEntitledCount: 8,
    quorumMet: true,
    valueWeighted: true,
    chairmanAppointedByTribunal: true,
    flagType: 'sec354_notice_short',
    flagTitle: 'Sec. 354 Meeting Notice Short (10 Days < 14 Days Rule 45)',
    flagDetail:
      'Draft notice gave only 10 days instead of ≥ 14 days individual notice required under Rule 45 of the Companies (Winding Up) Rules, 2020. Re-issue individual notice with ≥ 14 days clear lead time.',
    flagSeverity: 'high',
    corePrompt:
      'The Tribunal directs the Company Liquidator u/s 354(1)(b) to call a creditors’ meeting. Check the draft notice (10 days, newspaper-only).',
    coreOptions: [
      {
        id: 'cr3a-c-ok',
        label: 'Approve — 7 days notice via newspaper advertisement alone satisfies Rule 45 and Sec. 354(1) requirements.',
        isCorrect: false,
        rationale: 'Incorrect! Rule 45 mandates ≥ 14 days notice sent INDIVIDUALLY to every creditor.',
      },
      {
        id: 'cr3a-c-fix',
        label: 'SHORT NOTICE (sec354_notice_short) — ≥14d individual (Rule 45), Chair u/s 354(1)(c), report back.',
        isCorrect: true,
        rationale: 'Correct! Covers Rule 45 (≥ 14 days individual notice), Sec. 354(1)(b) manner, Sec. 354(1)(c) chairperson, and report-back duty.',
      },
      {
        id: 'cr3a-c-no-report',
        label: 'No NCLT report is required once the Liquidator concludes the meeting.',
        isCorrect: false,
        rationale: 'Incorrect! Under Sec. 354(1)(c), the appointed chairperson reports the result to the Tribunal.',
      },
    ],
    secondaryPrompt:
      'Under Sec. 354(1)(c), who may the Tribunal appoint to act as Chairperson?',
    secondaryOptions: [
      {
        id: 'cr3a-s-nclt',
        label: 'Any NCLT-appointed person (Liquidator/independent) who reports back.',
        isCorrect: true,
        rationale: 'Correct! Sec. 354(1)(c) empowers NCLT to appoint the Chairperson and direct reporting of results.',
      },
      {
        id: 'cr3a-s-cfo',
        label: 'The company’s CFO automatically chairs every winding-up meeting u/s 354.',
        isCorrect: false,
        rationale: 'Incorrect! The CFO cannot act as statutory winding-up Chairperson.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Winding_Up_Creditors, tribunalOrderRef: CP(WU)/18/NCLT-AHM/2028, noticeDays: 10, chairmanAppointedByTribunal: true); flag sec354_notice_short logged.',
  },

  'cr3-quorum-failure': {
    scenarioId: 'cr3-quorum-failure',
    meetingType: 'Winding_Up_Contributories',
    tribunalOrderRef: 'CP(WU)/19/NCLT-AHM/2028',
    noticeDays: 16,
    quorumRequired: 3,
    presentEntitledCount: 2, // Only 2 present out of 8 total!
    totalEntitledCount: 8,
    quorumMet: false,
    valueWeighted: true,
    chairmanAppointedByTribunal: true,
    flagType: 'sec354_quorum_not_met',
    flagTitle: 'Sec. 354 Quorum Failure — Only 2 Entitled Creditors Present',
    flagDetail:
      'Only 2 creditors entitled to vote attended (out of 8 total). Rules require minimum 3 creditors/contributories entitled to vote (or ALL if total ≤ 3). Meeting not competent — adjourned as directed.',
    flagSeverity: 'high',
    corePrompt:
      'Out of 8 creditors entitled to vote, only 2 attend today. Determine competency under the Companies (Winding Up) Rules, 2020.',
    coreOptions: [
      {
        id: 'cr3b-c-proceed',
        label: 'Proceed anyway — 2 persons always form valid quorum (like private company GM u/s 103).',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 103 does not apply. Winding Up Rules require ≥ 3 (or all if total ≤ 3).',
      },
      {
        id: 'cr3b-c-adjourn',
        label: 'NOT competent — need ≥3 entitled (ALL if ≤3). Adjourn; log sec354_quorum_not_met.',
        isCorrect: true,
        rationale: 'Correct! 2 < 3 entitled voters (total = 8 > 3) → adjourn as directed by the Rules/Tribunal.',
      },
    ],
    secondaryPrompt:
      'Exception check: What if the company only had 2 creditors entitled to vote IN TOTAL?',
    secondaryOptions: [
      {
        id: 'cr3b-s-all',
        label: 'If total entitled ≤ 3, ALL of them must be present.',
        isCorrect: true,
        rationale: 'Correct! Exact Winding Up Rules quorum rule.',
      },
      {
        id: 'cr3b-s-none',
        label: '1 creditor suffices whenever total entitled is ≤ 3.',
        isCorrect: false,
        rationale: 'Incorrect! ALL entitled voters must attend when total ≤ 3.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Winding_Up_Contributories, noticeDays: 16, quorumRequired: 3, quorumMet: false); flag sec354_quorum_not_met logged.',
  },

  'cr3-value-of-debt': {
    scenarioId: 'cr3-value-of-debt',
    meetingType: 'Winding_Up_Creditors',
    tribunalOrderRef: 'CP(WU)/20/NCLT-AHM/2028',
    noticeDays: 18,
    quorumRequired: 3,
    presentEntitledCount: 3,
    totalEntitledCount: 6,
    quorumMet: true,
    valueWeighted: true,
    chairmanAppointedByTribunal: false,
    flagType: 'sec354_headcount_voting',
    flagTitle: 'Sec. 354(2) Objection Rejected — Debt Value Governs, Not Headcount',
    flagDetail:
      'Small creditors demanded "one creditor, one vote" headcount voting (2 vs 1 against Deccan Commercial Bank). Rejected u/s 354(2): voting weight follows the VALUE of each debt (₹100L FOR vs ₹9L AGAINST = 91.7% FOR).',
    flagSeverity: 'medium',
    corePrompt:
      'Two small creditors (₹5L + ₹4L = ₹9L) outnumber Deccan Commercial Bank (₹100L) by 2-to-1 headcount and demand "one creditor, one vote". How must you rule?',
    coreOptions: [
      {
        id: 'cr3c-c-headcount',
        label: 'Accept headcount voting — 2 small creditors defeat 1 large bank (67% against u/s 354(2)).',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 354(2) expressly requires regard to the VALUE of each debt.',
      },
      {
        id: 'cr3c-c-value',
        label: 'Reject headcount — Sec. 354(2) uses debt value (₹100L vs ₹9L = 91.7% FOR; sec354_headcount_voting).',
        isCorrect: true,
        rationale: 'Correct! Value-weighted wishes govern under Sec. 354(2), not headcount.',
      },
    ],
    secondaryPrompt:
      'Which rule applies the Winding Up meeting procedure to Liquidator-called Sec. 287(3) / Sec. 292(3) meetings?',
    secondaryOptions: [
      {
        id: 'cr3c-s-r44',
        label: 'Rule 44, Winding Up Rules 2020 (Rules 46/47 numbering VERIFY).',
        isCorrect: true,
        rationale: 'Correct! Rule 44 applies meeting rules to Sec. 287(3), Sec. 292(3), and Sec. 354 meetings.',
      },
      {
        id: 'cr3c-s-ss2',
        label: 'Secretarial Standard SS-2 exclusively governs winding-up meetings.',
        isCorrect: false,
        rationale: 'Incorrect! Winding-up meetings follow the Companies (Winding Up) Rules, 2020.',
      },
    ],
    debtVoteBreakdown: [
      { name: 'Deccan Commercial Bank Ltd.', debtLakhs: 100, vote: 'for' },
      { name: 'Shree Packaging', debtLakhs: 5, vote: 'against' },
      { name: 'Narmada Freight', debtLakhs: 4, vote: 'against' },
    ],
    ledgerSummary:
      'Meeting written (type: Winding_Up_Creditors, noticeDays: 18, quorumRequired: 3, quorumMet: true, valueWeighted: true); flag sec354_headcount_voting logged.',
  },
};

export const CR3_SEC354_SCENARIOS: MeetingScenario[] = [
  {
    id: 'cr3-tribunal-directs',
    moduleCode: 'CR3',
    code: 'CR3-A',
    title: 'Tribunal Directs Creditors’ Meeting (Rule 45 Notice)',
    subtitle: 'Sec. 354(1)(b)/(c) & Rule 45 · ≥ 14 days individual notice & report back',
    meetingTypeId: 'winding_up_sec354',
    meetingKindLabel: 'Winding_Up_Creditors',
    eventDate: '2028-08-10',
    meetingTime: '11:00 AM IST',
    venue: 'Liquidator’s Office — Ahmedabad (NCLT Directed)',
    ncltOrderRef: 'CP(WU)/18/NCLT-AHM/2028',
    noticeDays: 10,
    calledBy: 'Company Liquidator (NCLT Direction u/s 354(1)(b))',
    chairmanName: 'Hon. Retd. Shri V. Patel (Sec. 354(1)(c))',
    briefing: {
      fromName: 'CA R. Sundaram',
      fromTitle: 'Company Liquidator (NCLT CP(WU)/18)',
      subject: 'Draft Individual Notice (Rule 45 ≥ 14 Days) & Tribunal Conduct Directions',
      date: '2028-08-10',
      body: [
        CR3_IBC_CONTEXT_NOTE,
        'The Tribunal, u/s **354(1)(b)**, directed the Company Liquidator to call a meeting of creditors to ascertain their wishes. Review the draft notice: it proposes **10 days** via newspaper only.',
        'Enforce **Rule 45 (≥ 14 days, sent individually to every creditor)**, confirm **Chairperson appointment u/s 354(1)(c)**, and record the **reporting-back** obligation to the Tribunal.',
      ],
      keyObjective:
        'Flag the 10-day short notice (`sec354_notice_short`), enforce Rule 45 individual notice (≥ 14 days), and verify Sec. 354(1)(c) chairperson appointment.',
    },
    notice: {
      noticeDate: '2028-07-31',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr3a-n1',
          label: 'Notice Period & Delivery',
          text: '10 days’ notice published solely in a local newspaper; individual notices not dispatched to creditors.',
          isDefective: true,
          defectType: 'short_notice',
          citation: 'Rule 45, Companies (Winding Up) Rules, 2020',
          defectExplanation: 'Defect! Rule 45 requires ≥ 14 days notice sent INDIVIDUALLY to every creditor.',
        },
        {
          id: 'cr3a-n2',
          label: 'Chairperson & Reporting Back',
          text: 'Hon. Retd. Shri V. Patel appointed Chairperson u/s 354(1)(c) to report meeting results back to NCLT.',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr3Attendees('cr3a', true),
    resolution: {
      title: 'Re-Issue 14-Day Individual Notice & Record NCLT Direction',
      type: 'Ordinary',
      text: 'Re-issue individual notice giving ≥ 14 days u/r 45; follow Tribunal manner, Sec. 354(1)(c) Chairperson, and reporting-back direction.',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'Minimum 3 creditors entitled to vote (or all if total ≤ 3).',
      citation: 'Winding Up Rules, 2020 (Rules 44–47)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'reissue_14',
      adjournmentOptions: [{ id: 'reissue_14', label: 'Re-issue ≥14-day individual notice u/r 45.', isCorrect: true, feedback: 'Correct.' }],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation: 'Value of debt governs u/s 354(2).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr3a-el-1', label: 'Rule 45 ≥ 14 days individual notice', keywords: ['rule 45', '14', 'individual'], weight: 7, hint: 'Require ≥ 14 days individual notice under Rule 45.' },
        { id: 'cr3a-el-2', label: 'Sec. 354(1)(b)/(c) Chairperson & report back', keywords: ['354', 'chairperson', 'chairman', 'report'], weight: 7, hint: 'Cite Sec. 354(1)(b)/(c) manner, chairperson & report back.' },
        { id: 'cr3a-el-3', label: 'Short notice flagged', keywords: ['short', '10 day', 'defect', 're-issue'], weight: 6, hint: 'Flag 10-day notice defect and re-issuance.' },
      ],
      modelMinutes:
        'Record dated 10 Aug 2028 (CP(WU)/18/NCLT-AHM/2028): Under Sec. 354(1)(b), the Tribunal directed the Company Liquidator to convene a creditors’ meeting. The draft 10-day newspaper-only notice was flagged as defective (sec354_notice_short). Under Rule 45 of the Companies (Winding Up) Rules, 2020 (w.e.f. 01-04-2020), notice of at least 14 days must be sent individually to every creditor. Hon. Retd. Shri V. Patel acts as Chairperson u/s 354(1)(c) and shall report the result back to the Tribunal.',
    },
    citations: ['Sec. 354(1)(b)–(c)', 'Rule 45 Winding Up Rules, 2020'],
    consequences: { passNote: 'Rule 45 notice & Sec. 354(1)(c) verified.', failNote: 'Check 14-day individual notice rule.' },
  },

  {
    id: 'cr3-quorum-failure',
    moduleCode: 'CR3',
    code: 'CR3-B',
    title: 'Quorum Failure — Only 2 Creditors Present',
    subtitle: 'Winding Up Rules · Minimum 3 entitled (or ALL if total ≤ 3) → adjourn',
    meetingTypeId: 'winding_up_sec354',
    meetingKindLabel: 'Winding_Up_Contributories',
    eventDate: '2028-08-24',
    meetingTime: '02:00 PM IST',
    venue: 'Liquidator’s Office — Ahmedabad',
    ncltOrderRef: 'CP(WU)/19/NCLT-AHM/2028',
    noticeDays: 16,
    calledBy: 'Company Liquidator',
    chairmanName: 'Hon. Retd. Shri V. Patel',
    briefing: {
      fromName: 'CA R. Sundaram',
      fromTitle: 'Company Liquidator',
      subject: 'Quorum Shortfall — Only 2 Entitled Voters Present (Total 8)',
      date: '2028-08-24',
      body: [
        CR3_IBC_CONTEXT_NOTE,
        'Only **2 creditors entitled to vote** attended today out of **8 total**.',
        'Apply the Winding Up Rules quorum (**minimum 3** creditors or contributories entitled to vote; **all if total ≤ 3**). Declare the meeting **not competent** and **adjourn as directed**.',
      ],
      keyObjective:
        'Flag the quorum failure (`sec354_quorum_not_met`) and adjourn the meeting as directed.',
    },
    notice: {
      noticeDate: '2028-08-08',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr3b-n1',
          label: 'Notice Lead Time',
          text: '16 days’ individual notice dispatched to all 8 entitled voters (Rule 45 satisfied).',
          isDefective: false,
        },
        {
          id: 'cr3b-n2',
          label: 'Quorum Claim',
          text: 'Any 2 creditors present shall constitute a valid winding-up meeting quorum.',
          isDefective: true,
          defectType: 'wrong_quorum',
          citation: 'Companies (Winding Up) Rules, 2020',
          defectExplanation: 'Defect! Minimum 3 creditors/contributories entitled to vote (or all if total ≤ 3).',
        },
      ],
    },
    attendees: buildCr3Attendees('cr3b', false),
    resolution: {
      title: 'Adjourn Meeting for Want of Quorum',
      type: 'None',
      text: 'Only 2 entitled voters present (minimum 3 required); meeting not competent and adjourned as directed.',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'Minimum 3 entitled to vote (or ALL if total ≤ 3).',
      citation: 'Companies (Winding Up) Rules, 2020',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'adjourn_quorum',
      adjournmentOptions: [{ id: 'adjourn_quorum', label: 'Adjourn meeting as directed for want of quorum.', isCorrect: true, feedback: 'Correct.' }],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll'],
      thresholdType: 'none',
      expectedResult: 'adjourned',
      explanation: 'Meeting adjourned for want of quorum (2 < 3).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr3b-el-1', label: 'Minimum 3 (all if total ≤ 3)', keywords: ['3', 'three', 'all', 'quorum'], weight: 8, hint: 'State the rule: minimum 3 entitled to vote, or ALL if total ≤ 3.' },
        { id: 'cr3b-el-2', label: 'Not competent / adjourned', keywords: ['not competent', 'adjourn'], weight: 7, hint: 'Declare the meeting not competent and adjourn as directed.' },
        { id: 'cr3b-el-3', label: 'Flag sec354_quorum_not_met', keywords: ['2', 'two', 'winding up'], weight: 5, hint: 'Record that only 2 creditors attended.' },
      ],
      modelMinutes:
        'Record dated 24 Aug 2028 (CP(WU)/19/NCLT-AHM/2028): Individual notice of 16 days was valid u/r 45. Only 2 creditors entitled to vote attended out of 8 total. Under the Companies (Winding Up) Rules, 2020, minimum quorum is 3 creditors/contributories entitled to vote (or ALL if total ≤ 3). The meeting was declared not competent and adjourned as directed (sec354_quorum_not_met).',
    },
    citations: ['Sec. 354(1)', 'Winding Up Rules, 2020 (Rules 44–47)'],
    consequences: { passNote: 'Quorum shortfall & adjournment enforced.', failNote: 'Apply minimum 3 / all if ≤ 3 rule.' },
  },

  {
    id: 'cr3-value-of-debt',
    moduleCode: 'CR3',
    code: 'CR3-C',
    title: 'Value of Each Debt (Sec. 354(2)) — Reject Headcount',
    subtitle: '₹100L Bank vs two small creditors (₹9L) · Debt value governs, not headcount',
    meetingTypeId: 'winding_up_sec354',
    meetingKindLabel: 'Winding_Up_Creditors',
    eventDate: '2028-09-04',
    meetingTime: '03:30 PM IST',
    venue: 'Liquidator’s Office — Ahmedabad',
    ncltOrderRef: 'CP(WU)/20/NCLT-AHM/2028',
    noticeDays: 18,
    calledBy: 'Company Liquidator (Rule 44 / Sec. 292(3))',
    chairmanName: 'CA R. Sundaram (Company Liquidator)',
    briefing: {
      fromName: 'CA R. Sundaram',
      fromTitle: 'Company Liquidator',
      subject: 'Objection: "One Creditor, One Vote" vs Sec. 354(2) Debt-Value Weighting',
      date: '2028-09-04',
      body: [
        CR3_IBC_CONTEXT_NOTE,
        'Small creditors (Shree Packaging ₹5L + Narmada Freight ₹4L = **₹9L**) argue **"one creditor, one vote"** to outvote Deccan Commercial Bank (**₹100L**).',
        'Under **Sec. 354(2)**, the Tribunal must have regard to the **value of each debt**. Reject headcount voting and record the **value-weighted outcome (91.7% FOR)**.',
      ],
      keyObjective:
        'Reject headcount voting (`sec354_headcount_voting`) and apply **Sec. 354(2) debt-value weighting**.',
    },
    notice: {
      noticeDate: '2028-08-17',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr3c-n1',
          label: 'Notice Period',
          text: '18 days’ individual notice sent to all creditors (Rule 45 satisfied).',
          isDefective: false,
        },
        {
          id: 'cr3c-n2',
          label: 'Voting Weight Clause',
          text: 'Each creditor attending shall hold exactly one equal vote regardless of debt amount.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 354(2), Companies Act, 2013',
          defectExplanation: 'Defect! Voting weight follows the VALUE of each debt u/s 354(2), not headcount.',
        },
      ],
    },
    attendees: buildCr3Attendees('cr3c', true, 'support'),
    resolution: {
      title: 'Record Creditors’ Wishes by Value of Each Debt (Sec. 354(2))',
      type: 'Ordinary',
      text: 'Headcount demand rejected; value-weighted tally recorded at ₹100L FOR vs ₹9L AGAINST (91.7% in value FOR).',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: '3 creditors entitled to vote present (Deccan Commercial Bank + 2 small creditors).',
      citation: 'Sec. 354(2) & Rule 44',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'value_wins',
      adjournmentOptions: [{ id: 'value_wins', label: 'Reject headcount; record value-weighted tally u/s 354(2).', isCorrect: true, feedback: 'Correct.' }],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll'],
      thresholdType: 'ordinary',
      expectedResult: 'passed',
      explanation: 'Debt-value weighting u/s 354(2): ₹100L FOR vs ₹9L AGAINST (91.7% FOR).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr3c-el-1', label: 'Sec. 354(2) debt-value weighting cited', keywords: ['354(2)', 'value', 'debt'], weight: 7, hint: 'Cite Sec. 354(2) — regard to value of each debt.' },
        { id: 'cr3c-el-2', label: 'Headcount / one-creditor-one-vote rejected', keywords: ['headcount', 'one creditor', 'reject'], weight: 7, hint: 'Reject the one-creditor-one-vote headcount claim.' },
        { id: 'cr3c-el-3', label: 'Value tally recorded (₹100L vs ₹9L / 91.7%)', keywords: ['100', '9', '91'], weight: 6, hint: 'Record the debt-value tally (₹100L FOR vs ₹9L AGAINST).' },
      ],
      modelMinutes:
        'Minutes dated 04 Sep 2028 (CP(WU)/20/NCLT-AHM/2028): Quorum met (3 entitled creditors present). Small creditors demanded headcount voting ("one creditor, one vote"). Rejected under Sec. 354(2) (sec354_headcount_voting), which requires regard to the value of each debt. Value-weighted tally recorded: Deccan Commercial Bank ₹100L FOR vs Shree Packaging ₹5L + Narmada Freight ₹4L = ₹9L AGAINST (91.7% in value FOR). Rule 44 applies to Sec. 287(3)/292(3) meetings.',
    },
    citations: ['Sec. 354(2)', 'Rule 44', 'Sec. 287(3)', 'Sec. 292(3)'],
    consequences: { passNote: 'Debt-value weighting enforced u/s 354(2).', failNote: 'Never use headcount over debt value u/s 354(2).' },
  },
];
