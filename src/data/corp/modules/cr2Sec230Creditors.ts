import type {
  ComplianceFlagType,
  MeetingScenario,
  ShadowAttendee,
  VerificationStatus,
} from '../../../types/corp/companyLedger';

export interface Cr2VerificationEntry {
  id: string;
  citation: string;
  ruleTitle: string;
  status: VerificationStatus;
  effectiveFrom: string;
  note: string;
  sourceVerification: string;
}

/**
 * VERIFY flags for Module CR2 — Creditors' Meeting under Sec. 230 (Compromise / Arrangement).
 * Notice period (21 clear days bench practice) is explicitly marked VERIFY.
 */
export const CR2_SEC230_VERIFICATION: Cr2VerificationEntry[] = [
  {
    id: 'v-cr2-sec230-1',
    citation: 'Sec. 230(1)',
    ruleTitle: 'NCLT Power to Order Meeting of Creditors / Class of Creditors',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'On an application of the company or of any creditor or member, the Tribunal (NCLT) may order a meeting of the creditors or class of creditors to be called, held, and conducted in such manner as the Tribunal directs.',
    sourceVerification: 'Companies Act, 2013 Sec. 230(1) (notified w.e.f. 15-12-2016).',
  },
  {
    id: 'v-cr2-sec230-3-caa2',
    citation: 'Sec. 230(3) + Rule 6 Form CAA-2',
    ruleTitle: 'Notice in Form CAA-2 with Statement of Material Facts & Annexures',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'Notice of the meeting must be issued in Form CAA-2 under Rule 6 of the CAA Rules, 2016, accompanied by a statement disclosing all details of the compromise or arrangement, valuation report summary (if any), and effect on creditors, KMP, promoters, and debenture trustees.',
    sourceVerification: 'Companies Act, 2013 Sec. 230(3); CAA Rules, 2016 Rule 6 & Form CAA-2.',
  },
  {
    id: 'v-cr2-notice-21days',
    citation: 'Notice Period (Rule 6 / NCLT Practice)',
    ruleTitle: '21 Clear Days Notice (Bench-Dependent — VERIFY)',
    status: 'VERIFY',
    effectiveFrom: '2016-12-15',
    note: 'Rule 6 specifies sending notice at least one month before the date fixed for the meeting; NCLT benches frequently specify 21 clear days or 30 days depending on order directions. Always verify the specific NCLT bench order direction.',
    sourceVerification: 'CAA Rules, 2016 Rule 6(2) / NCLT Bench Orders — VERIFY exact bench direction.',
  },
  {
    id: 'v-cr2-sec230-4-voting',
    citation: 'Sec. 230(4)',
    ruleTitle: 'Voting in Person, by Proxy or by Postal Ballot within One Month',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'Notice must provide that persons to whom it is sent may vote in the meeting either themselves or through proxies or by postal ballot to the adoption of the compromise or arrangement within one month from the date of receipt of such notice.',
    sourceVerification: 'Companies Act, 2013 Sec. 230(4) (notified w.e.f. 15-12-2016).',
  },
  {
    id: 'v-cr2-proviso-objection',
    citation: 'Proviso to Sec. 230(1)/(4)',
    ruleTitle: 'Objection Threshold — ≥ 10% Shareholding OR ≥ 5% Total Outstanding Debt',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'Any objection to the compromise or arrangement shall be made ONLY by persons holding not less than 10% of the shareholding OR having outstanding debt amounting to not less than 5% of the total outstanding debt as per the latest audited financial statements.',
    sourceVerification: 'Proviso to Sec. 230(4) (Companies Act, 2013, w.e.f. 15-12-2016).',
  },
  {
    id: 'v-cr2-sec230-6',
    citation: 'Sec. 230(6)',
    ruleTitle: 'Dual Majority Test — Majority in Number & 3/4th (75%) in Value + NCLT Sanction',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'The compromise or arrangement must be agreed to by a majority of persons representing three-fourths (75%) in value of the creditors (or class of creditors) voting in person, by proxy, or by postal ballot. It becomes binding on the company and creditors ONLY if sanctioned by order of the Tribunal.',
    sourceVerification: 'Companies Act, 2013 Sec. 230(6) (notified w.e.f. 15-12-2016).',
  },
  {
    id: 'v-cr2-sec230-9',
    citation: 'Sec. 230(9)',
    ruleTitle: 'Tribunal Dispensation — ≥ 90% in Value Consent by Affidavit',
    status: 'VERIFIED',
    effectiveFrom: '2016-12-15',
    note: 'The Tribunal may dispense with calling of a meeting of creditors or class of creditors where such creditors or class, having at least 90% value, agree and confirm by way of affidavit to the scheme of compromise or arrangement.',
    sourceVerification: 'Companies Act, 2013 Sec. 230(9) (notified w.e.f. 15-12-2016).',
  },
];

export interface Cr2Option {
  id: string;
  label: string;
  isCorrect: boolean;
  rationale: string;
}

export interface Cr2ScenarioMeta {
  scenarioId: string;
  tribunalOrderRef: string;
  classType: 'secured' | 'unsecured' | 'mixed_defect';
  noticeForm: 'CAA-2' | 'other';
  objectionThresholdMet: boolean;
  votesInValuePct: number;
  resolutionPassed: boolean;
  sanctionedByTribunal: boolean;
  hasBonusAffidavitVariant?: boolean;
  flagType?: ComplianceFlagType;
  flagTitle?: string;
  flagDetail?: string;
  flagSeverity?: 'low' | 'medium' | 'high' | 'critical';
  corePrompt: string;
  coreOptions: Cr2Option[];
  secondaryPrompt: string;
  secondaryOptions: Cr2Option[];
  ledgerSummary: string;
}

/**
 * Shared 6-silhouette roster for every CR2 Sec. 230 Creditors' Meeting scenario.
 * Shadows: Tribunal-appointed Chairperson, Secured Creditor (Deccan Commercial Bank), Unsecured Creditor (Kaveri Traders),
 * CFO, CS, and Objecting Creditor (2% debt).
 */
function buildCr2Attendees(prefix: string, hdfcVote: 'support' | 'object' = 'support'): ShadowAttendee[] {
  return [
    {
      id: `${prefix}-chair`,
      role: 'Tribunal-Appointed Chairperson',
      name: 'Hon. Retd. Shri R. Deshmukh (NCLT Chair)',
      silhouette: 'tribunal_registrar',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'external',
    },
    {
      id: `${prefix}-hdfc`,
      role: 'Secured Creditor (Deccan Commercial Bank — Dept 3 Charge)',
      name: 'Deccan Commercial Bank Ltd. (₹1.00 Cr · Secured)',
      silhouette: 'creditor',
      stance: hdfcVote,
      countsForQuorum: true,
      canVote: true,
      debentureValue: 10000000,
      ledgerSource: 'charge_holder',
    },
    {
      id: `${prefix}-kaveri`,
      role: 'Unsecured Creditor (Kaveri Traders)',
      name: 'Kaveri Traders (₹40L · Unsecured)',
      silhouette: 'creditor',
      stance: 'support',
      countsForQuorum: true,
      canVote: true,
      debentureValue: 4000000,
      ledgerSource: 'external',
    },
    {
      id: `${prefix}-objector`,
      role: 'Objecting Creditor (2% Total Debt)',
      name: 'Vertex Logistics (₹2.8L · 2% Debt)',
      silhouette: 'shareholder',
      stance: 'object',
      countsForQuorum: true,
      canVote: true,
      debentureValue: 280000,
      ledgerSource: 'external',
      objection: {
        text: 'I formally object to this scheme of arrangement — my 2% debt share entitles me to block consideration before the Tribunal!',
        legalPoint: 'Proviso to Sec. 230(1)/(4) requires ≥ 10% shareholding OR ≥ 5% total outstanding debt.',
        isSustained: false,
        correctResponseId: 'overrule',
        citation: 'Proviso to Sec. 230(4)',
        csAdvice:
          'Overrule maintainability! A 2% debt holding falls below the 5% total outstanding debt threshold (as per latest audited financial statements).',
      },
    },
    {
      id: `${prefix}-cfo`,
      role: 'CFO (Issuer — Non-Voting)',
      name: 'Vikram Joshi (CFO)',
      silhouette: 'cfo',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'kmp',
    },
    {
      id: `${prefix}-cs`,
      role: 'Company Secretary (Invitee — Non-Voting)',
      name: 'CS Ananya Sharma',
      silhouette: 'cs',
      stance: 'support',
      countsForQuorum: false,
      canVote: false,
      ledgerSource: 'kmp',
    },
  ];
}

export const CR2_SEC230_META: Record<string, Cr2ScenarioMeta> = {
  'cr2-tribunal-ordered': {
    scenarioId: 'cr2-tribunal-ordered',
    tribunalOrderRef: 'CP(CAA)/42/NCLT-AHM/2028',
    classType: 'secured',
    noticeForm: 'CAA-2',
    objectionThresholdMet: true,
    votesInValuePct: 100,
    resolutionPassed: true,
    sanctionedByTribunal: false,
    corePrompt:
      'Verify the statutory conduct & notice checklist for this NCLT-ordered secured creditors’ meeting.',
    coreOptions: [
      {
        id: 'cr2a-c-board',
        label: 'Board may issue ordinary Form MGT-1 without CAA-2 or NCLT directions here.',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 230(1) vests conduct power in NCLT and Sec. 230(3) + Rule 6 require Form CAA-2.',
      },
      {
        id: 'cr2a-c-full',
        label: 'NCLT orders (Sec. 230(1)); CAA-2 (Rule 6) & facts (Sec. 230(3)); person/proxy/postal 1 mo (Sec. 230(4)).',
        isCorrect: true,
        rationale: 'Correct! Covers Sec. 230(1), Sec. 230(3) + Rule 6 Form CAA-2, and Sec. 230(4) 1-month postal ballot right.',
      },
      {
        id: 'cr2a-c-no-postal',
        label: 'Voting is restricted strictly to physical attendance; proxies and postal ballots are barred under Sec. 230(4).',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 230(4) explicitly grants voting in person, by proxy, or by postal ballot within 1 month of receipt.',
      },
    ],
    secondaryPrompt:
      'What is the statutory status of the "21 clear days" notice period for Form CAA-2?',
    secondaryOptions: [
      {
        id: 'cr2a-s-verify',
        label: 'Bench-dependent (VERIFY) — Rule 6 gives 1 mo; check NCLT order.',
        isCorrect: true,
        rationale: 'Correct! Marked VERIFY because specific NCLT benches may direct 21 clear days or 30 days under Rule 6.',
      },
      {
        id: 'cr2a-s-7days',
        label: '7 days short notice is automatically permitted without creditor consent.',
        isCorrect: false,
        rationale: 'Incorrect! 7 days applies to Board meetings u/s 173(3), not Sec. 230 creditors’ meetings.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Creditors_Sec230, tribunalOrderRef: CP(CAA)/42/NCLT-AHM/2028, classType: secured, noticeForm: CAA-2, votesInValuePct: 100, resolutionPassed: true, sanctionedByTribunal: false).',
  },

  'cr2-class-segregation': {
    scenarioId: 'cr2-class-segregation',
    tribunalOrderRef: 'CP(CAA)/43/NCLT-AHM/2028',
    classType: 'mixed_defect',
    noticeForm: 'CAA-2',
    objectionThresholdMet: true,
    votesInValuePct: 0,
    resolutionPassed: false,
    sanctionedByTribunal: false,
    flagType: 'sec230_class_not_segregated',
    flagTitle: 'Sec. 230 Class Segregation Breach — Secured & Unsecured Combined',
    flagDetail:
      'Secured creditor (Deccan Commercial Bank, Dept 3 charge) and unsecured creditor (Kaveri Traders) were pooled into a single voting class despite distinct legal interests. Separate class meetings are mandatory.',
    flagSeverity: 'critical',
    corePrompt:
      'Management proposes combining Deccan Commercial Bank (secured) and Kaveri Traders (unsecured) into ONE voting class. Decide.',
    coreOptions: [
      {
        id: 'cr2b-c-combine',
        label: 'Combine them — secured and unsecured creditors share identical rights here.',
        isCorrect: false,
        rationale: 'Incorrect! Secured and unsecured creditors hold fundamentally distinct rights/priorities.',
      },
      {
        id: 'cr2b-c-segregate',
        label: 'DEFECT — separate class meetings u/s 230(1) (log sec230_class_not_segregated).',
        isCorrect: true,
        rationale: 'Correct! Separate class meetings are mandatory whenever classes hold dissimilar legal rights/security.',
      },
    ],
    secondaryPrompt:
      'What happens if a scheme is pushed through with mixed voting classes?',
    secondaryOptions: [
      {
        id: 'cr2b-s-reject',
        label: 'NCLT may refuse sanction — class consent u/s 230(6) vitiated.',
        isCorrect: true,
        rationale: 'Correct! Improper class composition invalidates the 3/4th in value majority vote.',
      },
      {
        id: 'cr2b-s-auto',
        label: 'The scheme automatically binds both classes once registered with RoC.',
        isCorrect: false,
        rationale: 'Incorrect! Defect in class segregation prevents valid Tribunal sanction.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Creditors_Sec230, classType: mixed_defect, noticeForm: CAA-2, resolutionPassed: false); flag sec230_class_not_segregated logged.',
  },

  'cr2-objection-threshold': {
    scenarioId: 'cr2-objection-threshold',
    tribunalOrderRef: 'CP(CAA)/44/NCLT-AHM/2028',
    classType: 'secured',
    noticeForm: 'CAA-2',
    objectionThresholdMet: false,
    votesInValuePct: 82,
    resolutionPassed: true,
    sanctionedByTribunal: false,
    flagType: 'sec230_objection_not_maintainable',
    flagTitle: 'Sec. 230 Objection Not Maintainable — 2% Debt Below 5% Threshold',
    flagDetail:
      'Objecting creditor holds 2% of total outstanding debt (below the 5% debt / 10% shareholding threshold in the proviso to Sec. 230(1)/(4)). Objection ruled not maintainable.',
    flagSeverity: 'medium',
    corePrompt:
      'Vertex Logistics (holding 2% of total outstanding debt per latest audited financials) files a formal objection. Is it maintainable?',
    coreOptions: [
      {
        id: 'cr2c-c-allow',
        label: 'Maintainable — any creditor holding ≥ 1% of total outstanding debt may object under Sec. 230 of the Act.',
        isCorrect: false,
        rationale: 'Incorrect! Proviso to Sec. 230(1)/(4) sets the debt floor at 5%, not 1%.',
      },
      {
        id: 'cr2c-c-reject',
        label: 'NOT maintainable — proviso Sec. 230(1)/(4): ≥10% shares OR ≥5% debt (sec230_objection_not_maintainable).',
        isCorrect: true,
        rationale: 'Correct! 2% < 5% total outstanding debt threshold → objection is NOT maintainable.',
      },
      {
        id: 'cr2c-c-only-member',
        label: 'Only voting equity shareholders holding rights can object under Sec. 230 Act.',
        isCorrect: false,
        rationale: 'Incorrect! Creditors with ≥ 5% of total outstanding debt may object.',
      },
    ],
    secondaryPrompt:
      'Which financial statement baseline determines the 5% outstanding debt threshold?',
    secondaryOptions: [
      {
        id: 'cr2c-s-audited',
        label: 'Total outstanding debt as per the latest audited financial statements.',
        isCorrect: true,
        rationale: 'Correct! Express wording of the proviso to Sec. 230(4).',
      },
      {
        id: 'cr2c-s-estimate',
        label: 'Management’s informal cash-flow estimate on the day of the meeting.',
        isCorrect: false,
        rationale: 'Incorrect! Must be verified against the latest audited financial statements.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Creditors_Sec230, objectionThresholdMet: false, votesInValuePct: 82, resolutionPassed: true); flag sec230_objection_not_maintainable logged.',
  },

  'cr2-three-fourths-value': {
    scenarioId: 'cr2-three-fourths-value',
    tribunalOrderRef: 'CP(CAA)/45/NCLT-AHM/2028',
    classType: 'secured',
    noticeForm: 'CAA-2',
    objectionThresholdMet: true,
    votesInValuePct: 68, // Primary fail variant; UI lets player test 78% pass & 92% Sec. 230(9) affidavit!
    resolutionPassed: false,
    sanctionedByTribunal: false,
    hasBonusAffidavitVariant: true,
    flagType: 'sec230_resolution_below_75pct',
    flagTitle: 'Sec. 230(6) Resolution Failed — 68% Below 3/4th (75%) in Value',
    flagDetail:
      'Although a majority in number voted in favour, only 68% in value approved (below the mandatory 75% three-fourths threshold u/s 230(6)). Resolution NOT carried. 78% variant passes subject to NCLT sanction; 92% affidavit triggers Sec. 230(9) dispensation.',
    flagSeverity: 'high',
    corePrompt:
      'Apply Sec. 230(6) to BOTH results: (i) Majority in number + 68% in value; (ii) Majority in number + 78% in value.',
    coreOptions: [
      {
        id: 'cr2d-c-68pass',
        label: 'Both pass as simple majority (>50%) suffices u/s 230(6).',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 230(6) requires BOTH majority in number AND three-fourths (75%) in value.',
      },
      {
        id: 'cr2d-c-dual',
        label: '68% FAILS (<75% u/s 230(6)); 78% passes, binding only if NCLT sanctions.',
        isCorrect: true,
        rationale: 'Correct! Dual test satisfied at 78% (≥ 75%), NOT at 68%. Binding strictly upon NCLT sanction.',
      },
      {
        id: 'cr2d-c-78bind',
        label: '78% passes and immediately binds dissenting creditors without awaiting any NCLT sanction.',
        isCorrect: false,
        rationale: 'Incorrect! Under Sec. 230(6), a scheme binds creditors ONLY if sanctioned by the Tribunal.',
      },
    ],
    secondaryPrompt:
      'Bonus Check (Sec. 230(9)): Creditors representing 92% in value submit consent affidavits. Effect?',
    secondaryOptions: [
      {
        id: 'cr2d-s-dispense',
        label: '≥90% value consent by affidavit: NCLT may dispense with meeting (Sec. 230(9)).',
        isCorrect: true,
        rationale: 'Correct! Sec. 230(9) expressly empowers NCLT to dispense with the meeting at ≥ 90% value consent by affidavit.',
      },
      {
        id: 'cr2d-s-must-meet',
        label: 'Affidavits have zero legal effect — physical meeting is mandatory even at 100% consent.',
        isCorrect: false,
        rationale: 'Incorrect! Sec. 230(9) provides the 90% affidavit dispensation mechanism.',
      },
    ],
    ledgerSummary:
      'Meeting written (type: Creditors_Sec230, votesInValuePct: 68, resolutionPassed: false, sanctionedByTribunal: false); flag sec230_resolution_below_75pct logged (78% & 92% affidavit variants reviewed).',
  },
};

export const CR2_SEC230_SCENARIOS: MeetingScenario[] = [
  {
    id: 'cr2-tribunal-ordered',
    moduleCode: 'CR2',
    code: 'CR2-A',
    title: 'Tribunal-Ordered Secured Creditors’ Meeting (CAA-2)',
    subtitle: 'Sec. 230(1), (3), (4) · NCLT conduct, Form CAA-2 & 1-month postal ballot',
    meetingTypeId: 'creditors_sec230',
    meetingKindLabel: 'Creditors_Sec230',
    eventDate: '2028-06-12',
    meetingTime: '11:00 AM IST',
    venue: 'NCLT-Directed Venue — Ahmedabad',
    ncltOrderRef: 'CP(CAA)/42/NCLT-AHM/2028',
    calledBy: 'Tribunal-Appointed Chairperson (Sec. 230(1))',
    chairmanName: 'Hon. Retd. Shri R. Deshmukh',
    briefing: {
      fromName: 'Hon. Retd. Shri R. Deshmukh',
      fromTitle: 'Tribunal-Appointed Chairperson',
      subject: 'NCLT-Ordered Meeting of Secured Creditors (Deccan Commercial Bank Charge — Dept 3)',
      date: '2028-06-12',
      body: [
        'Aarav applied to the NCLT for a compromise/arrangement with its secured creditor (**Deccan Commercial Bank Ltd.** charge from Department 3).',
        'Verify: (a) Tribunal’s power u/s **230(1)** to order & direct conduct; (b) notice in **Form CAA-2 (Rule 6)** with statement of material facts u/s **230(3)**; (c) voting in person, proxy, or postal ballot within **one month of receipt (Sec. 230(4))**.',
      ],
      keyObjective:
        'Confirm Sec. 230(1)/(3)/(4) & Form CAA-2 compliance and flag the bench-dependent 21-day notice period as **VERIFY**.',
    },
    notice: {
      noticeDate: '2028-05-12',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr2a-n1',
          label: 'Notice Form Reference',
          text: 'Notice issued in Form MGT-1 (general meeting format) without Rule 6 Form CAA-2 disclosures.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 230(3) & Rule 6, CAA Rules, 2016',
          defectExplanation: 'Defect! Must be issued in Form CAA-2 with statement of material facts.',
        },
        {
          id: 'cr2a-n2',
          label: 'Voting Modes',
          text: 'Creditors may vote in person, by proxy, or by postal ballot within 1 month of receipt of notice (Sec. 230(4)).',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr2Attendees('cr2a'),
    resolution: {
      title: 'Approve Secured Creditor Scheme Proposal (CP(CAA)/42)',
      type: 'Special',
      text: 'RESOLVED to place the scheme of arrangement in Form CAA-2 before secured creditors subject to NCLT sanction.',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'As directed by NCLT order (Sec. 230(1)).',
      citation: 'Sec. 230(1) & Rule 6 CAA Rules, 2016',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'nclt_dir',
      adjournmentOptions: [
        { id: 'nclt_dir', label: 'Follow NCLT order directions for conduct/adjournment.', isCorrect: true, feedback: 'Correct.' },
      ],
    },
    voting: {
      expectedMode: 'postal_ballot',
      allowedModes: ['postal_ballot', 'poll'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation: 'Sec. 230(4) allows voting in person, proxy, or postal ballot within 1 month.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr2a-el-1', label: 'Sec. 230(1) NCLT order cited', keywords: ['230(1)', 'tribunal', 'nclt'], weight: 5, hint: 'Cite NCLT order power u/s 230(1).' },
        { id: 'cr2a-el-2', label: 'Form CAA-2 & Rule 6 material facts', keywords: ['caa-2', 'rule 6', 'material facts'], weight: 5, hint: 'Specify Form CAA-2 under Rule 6 with statement of material facts.' },
        { id: 'cr2a-el-3', label: 'Postal ballot / 1 month (Sec. 230(4))', keywords: ['postal ballot', 'proxy', 'one month', '1 month'], weight: 5, hint: 'State in person, proxy, or postal ballot within 1 month.' },
        { id: 'cr2a-el-4', label: 'Notice period verify note', keywords: ['21', 'notice', 'verify', '30'], weight: 5, hint: 'Note bench-dependent 21 clear days / Rule 6 1-month notice period.' },
      ],
      modelMinutes:
        'Report of the NCLT-ordered secured creditors’ meeting under Sec. 230(1) (CP(CAA)/42/NCLT-AHM/2028) held on 12 Jun 2028. Notice defect corrected to Form CAA-2 under Rule 6 with statement of material facts (Sec. 230(3); note 21 clear days notice period is bench-dependent / VERIFY vs Rule 6 1-month norm). Voting permitted in person, by proxy, or by postal ballot within one month of receipt (Sec. 230(4)). Scheme carried subject to NCLT sanction.',
    },
    citations: ['Sec. 230(1)', 'Sec. 230(3)', 'Sec. 230(4)', 'Rule 6 Form CAA-2'],
    consequences: { passNote: 'Form CAA-2 & Sec. 230(4) verified.', failNote: 'Verify Form CAA-2 & postal ballot right.' },
  },

  {
    id: 'cr2-class-segregation',
    moduleCode: 'CR2',
    code: 'CR2-B',
    title: 'Class Segregation — Secured vs Unsecured',
    subtitle: 'Sec. 230(1) · Distinct interests require separate class meetings',
    meetingTypeId: 'creditors_sec230',
    meetingKindLabel: 'Creditors_Sec230',
    eventDate: '2028-06-20',
    meetingTime: '11:30 AM IST',
    venue: 'NCLT-Directed Venue — Ahmedabad',
    ncltOrderRef: 'CP(CAA)/43/NCLT-AHM/2028',
    calledBy: 'Tribunal-Appointed Chairperson',
    chairmanName: 'Hon. Retd. Shri R. Deshmukh',
    briefing: {
      fromName: 'CS Ananya Sharma',
      fromTitle: 'Company Secretary',
      subject: 'Proposed Combined Class — Deccan Commercial Bank (Secured) + Kaveri Traders (Unsecured)',
      date: '2028-06-20',
      body: [
        'Management proposed putting **Deccan Commercial Bank (secured, Dept 3 charge)** and **Kaveri Traders (unsecured)** in a **single combined voting class**.',
        'Flag that a meeting of a **class of creditors** must be held **separately** because secured and unsecured creditors have distinct legal rights and interests.',
      ],
      keyObjective:
        'Flag the mixed-class defect and log **`sec230_class_not_segregated`**.',
    },
    notice: {
      noticeDate: '2028-05-20',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr2b-n1',
          label: 'Combined Class Notice',
          text: 'All secured and unsecured creditors shall vote together as a single combined class.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 230(1) & (6)',
          defectExplanation: 'Defect! Secured and unsecured creditors must be segregated into separate classes.',
        },
        {
          id: 'cr2b-n2',
          label: 'Statement of Material Facts',
          text: 'Scheme details and valuation summary enclosed in Form CAA-2.',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr2Attendees('cr2b'),
    resolution: {
      title: 'Halt Combined Vote — Direct Separate Class Meetings',
      type: 'None',
      text: 'Recorded defect: secured and unsecured creditors must vote in separate class meetings under Sec. 230.',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'Class segregation required before valid class voting.',
      citation: 'Sec. 230(1)',
      expectedQuorumMet: false,
      adjournmentCorrectOptionId: 'segregate',
      adjournmentOptions: [
        { id: 'segregate', label: 'Segregate secured & unsecured creditors into separate class meetings.', isCorrect: true, feedback: 'Correct.' },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll', 'postal_ballot'],
      thresholdType: 'none',
      expectedResult: 'not_applicable',
      explanation: 'Mixed-class voting is invalid under Sec. 230.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr2b-el-1', label: 'Separate class meetings required', keywords: ['separate', 'class', 'segregat'], weight: 7, hint: 'Require separate class meetings for secured and unsecured creditors.' },
        { id: 'cr2b-el-2', label: 'Deccan Commercial Bank secured vs Kaveri unsecured', keywords: ['secured', 'unsecured', 'distinct'], weight: 7, hint: 'Contrast distinct legal rights/interests of Deccan Commercial Bank (secured) and Kaveri (unsecured).' },
        { id: 'cr2b-el-3', label: 'Flag sec230_class_not_segregated / NCLT sanction risk', keywords: ['230', 'sanction', 'defect'], weight: 6, hint: 'Note mixed class jeopardizes NCLT sanction u/s 230(6).' },
      ],
      modelMinutes:
        'Record dated 20 Jun 2028 (CP(CAA)/43/NCLT-AHM/2028): Notice combined secured creditor (Deccan Commercial Bank, Dept 3 charge) and unsecured creditor (Kaveri Traders) into one class. Flagged as defective (sec230_class_not_segregated) because secured and unsecured creditors hold distinct legal interests and must vote in separate class meetings under Sec. 230(1)/(6). Mixed voting halted to protect NCLT sanction validity.',
    },
    citations: ['Sec. 230(1)', 'Sec. 230(6)'],
    consequences: { passNote: 'Class segregation defect flagged.', failNote: 'Flag distinct interests of secured vs unsecured.' },
  },

  {
    id: 'cr2-objection-threshold',
    moduleCode: 'CR2',
    code: 'CR2-C',
    title: 'Objection Threshold — 2% Debt Not Maintainable',
    subtitle: 'Proviso to Sec. 230(1)/(4) · ≥ 10% shareholding OR ≥ 5% audited debt',
    meetingTypeId: 'creditors_sec230',
    meetingKindLabel: 'Creditors_Sec230',
    eventDate: '2028-06-28',
    meetingTime: '02:00 PM IST',
    venue: 'NCLT-Directed Venue — Ahmedabad',
    ncltOrderRef: 'CP(CAA)/44/NCLT-AHM/2028',
    calledBy: 'Tribunal-Appointed Chairperson',
    chairmanName: 'Hon. Retd. Shri R. Deshmukh',
    briefing: {
      fromName: 'Vertex Logistics (2% Debt)',
      fromTitle: 'Objecting Creditor',
      subject: 'Objection Filed by Creditor Holding 2% of Total Outstanding Debt',
      date: '2028-06-28',
      body: [
        'A creditor holding **2% of total outstanding debt** (as per latest audited financial statements) filed an objection.',
        'Apply the **proviso to Sec. 230(1)/(4)**: objections may be made ONLY by holders of **≥ 10% shareholding** OR **≥ 5% of total outstanding debt**. The 2% objection is **NOT maintainable**.',
      ],
      keyObjective:
        'Rule the 2% objection not maintainable and log **`sec230_objection_not_maintainable`**.',
    },
    notice: {
      noticeDate: '2028-05-28',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr2c-n1',
          label: 'Objection Clause Error',
          text: 'Any creditor holding at least 1% of debt may file a maintainable objection to the scheme.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Proviso to Sec. 230(4)',
          defectExplanation: 'Defect! Statutory minimum is 5% total outstanding debt (or 10% shareholding).',
        },
        {
          id: 'cr2c-n2',
          label: 'Audited FS Baseline',
          text: 'Debt percentages are computed per the latest audited financial statements.',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr2Attendees('cr2c'),
    resolution: {
      title: 'Overrule 2% Objection as Not Maintainable',
      type: 'Ordinary',
      text: 'RESOLVED to record that the 2% debt objection fails the 5% threshold under the proviso to Sec. 230(1)/(4) and is not maintainable.',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'As directed by NCLT order.',
      citation: 'Sec. 230(1)/(4) Proviso',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'overrule_2pct',
      adjournmentOptions: [
        { id: 'overrule_2pct', label: 'Rule 2% objection not maintainable; proceed.', isCorrect: true, feedback: 'Correct.' },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'passed',
      explanation: '82% value supports scheme; 2% objection overruled as non-maintainable.',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr2c-el-1', label: '10% equity / 5% debt threshold cited', keywords: ['10%', '5%', 'proviso', '230'], weight: 7, hint: 'Cite proviso: ≥ 10% shareholding or ≥ 5% outstanding debt.' },
        { id: 'cr2c-el-2', label: 'Audited financial statements baseline', keywords: ['audited', 'financial'], weight: 6, hint: 'Reference latest audited financial statements.' },
        { id: 'cr2c-el-3', label: '2% objection ruled NOT maintainable', keywords: ['2%', 'not maintainable', 'overrul'], weight: 7, hint: 'Record that 2% objection is not maintainable.' },
      ],
      modelMinutes:
        'Minutes dated 28 Jun 2028 (CP(CAA)/44/NCLT-AHM/2028): Vertex Logistics holding 2% of total outstanding debt filed an objection. Applying the proviso to Sec. 230(1)/(4), objections are maintainable only by persons holding ≥ 10% shareholding or ≥ 5% total outstanding debt per the latest audited financial statements. The 2% objection was ruled not maintainable (sec230_objection_not_maintainable).',
    },
    citations: ['Proviso to Sec. 230(1)/(4)'],
    consequences: { passNote: 'Objection threshold enforced.', failNote: 'Apply the 10% equity / 5% debt rule.' },
  },

  {
    id: 'cr2-three-fourths-value',
    moduleCode: 'CR2',
    code: 'CR2-D',
    title: 'Three-Fourths in Value Test (68% vs 78% + Sec. 230(9))',
    subtitle: 'Sec. 230(6) dual test & bonus 92% affidavit dispensation',
    meetingTypeId: 'creditors_sec230',
    meetingKindLabel: 'Creditors_Sec230',
    eventDate: '2028-07-06',
    meetingTime: '03:30 PM IST',
    venue: 'NCLT-Directed Venue — Ahmedabad',
    ncltOrderRef: 'CP(CAA)/45/NCLT-AHM/2028',
    calledBy: 'Tribunal-Appointed Chairperson',
    chairmanName: 'Hon. Retd. Shri R. Deshmukh',
    briefing: {
      fromName: 'Hon. Retd. Shri R. Deshmukh',
      fromTitle: 'Tribunal-Appointed Chairperson',
      subject: 'Value Test: 68% Fails · 78% Passes (NCLT Sanction) · Bonus 92% Affidavit',
      date: '2028-07-06',
      body: [
        'Primary count: majority in number representing **68% in value** — apply **Sec. 230(6)** (majority in number AND **3/4th = 75% in value**) and declare **NOT carried**.',
        'Second variant: **78% in value** — **carried**, binding **ONLY if sanctioned by the Tribunal (NCLT)**.',
        'Bonus (**Sec. 230(9)**): **92% in value** consent by **affidavit** — Tribunal **may dispense** with calling the meeting.',
      ],
      keyObjective:
        'Apply the **Sec. 230(6) dual test**, log **`sec230_resolution_below_75pct`** at 68%, and evaluate the **Sec. 230(9) 92% affidavit** bonus.',
    },
    notice: {
      noticeDate: '2028-06-06',
      hasDeliberateDefect: true,
      lines: [
        {
          id: 'cr2d-n1',
          label: 'Majority Rule Statement',
          text: 'A simple majority (>50%) in value suffices to carry a Sec. 230 compromise without NCLT sanction.',
          isDefective: true,
          defectType: 'invalid_statutory_basis',
          citation: 'Sec. 230(6)',
          defectExplanation: 'Defect! Requires majority in number + 3/4th (75%) in value + NCLT sanction.',
        },
        {
          id: 'cr2d-n2',
          label: 'Affidavit Note',
          text: 'At ≥ 90% value consent by affidavit, NCLT may dispense with the meeting u/s 230(9).',
          isDefective: false,
        },
      ],
    },
    attendees: buildCr2Attendees('cr2d', 'object'),
    resolution: {
      title: 'Determine Dual Majority Outcome & Sec. 230(9) Dispensation',
      type: 'Special',
      text: 'At 68% in value, resolution NOT carried u/s 230(6); at 78%, carried subject to NCLT sanction; at 92% affidavit, meeting dispensation available u/s 230(9).',
    },
    quorumRule: {
      kind: 'creditors_sec230',
      description: 'Sec. 230(6) majority in number & 3/4th in value test.',
      citation: 'Sec. 230(6) & Sec. 230(9)',
      expectedQuorumMet: true,
      adjournmentCorrectOptionId: 'fail_68',
      adjournmentOptions: [
        { id: 'fail_68', label: 'Declare 68% NOT carried; note 78% requires NCLT sanction.', isCorrect: true, feedback: 'Correct.' },
      ],
    },
    voting: {
      expectedMode: 'poll',
      allowedModes: ['poll', 'postal_ballot'],
      thresholdType: 'special',
      expectedResult: 'failed',
      explanation: '68% in value is below the mandatory 75% (3/4th) threshold under Sec. 230(6).',
    },
    minutesExpectations: {
      requiredElements: [
        { id: 'cr2d-el-1', label: '68% fails 3/4th (75%) test u/s 230(6)', keywords: ['68', '75', 'three-fourth', '230(6)'], weight: 6, hint: 'State 68% fails the 3/4th (75%) in value test u/s 230(6).' },
        { id: 'cr2d-el-2', label: '78% passes & needs NCLT sanction', keywords: ['78', 'sanction', 'tribunal', 'binding'], weight: 6, hint: 'Note 78% is binding only if sanctioned by the Tribunal.' },
        { id: 'cr2d-el-3', label: 'Bonus Sec. 230(9) 92% affidavit dispensation', keywords: ['92', '90', 'affidavit', 'dispens'], weight: 8, hint: 'Mention Sec. 230(9): ≥ 90% value consent by affidavit allows NCLT dispensation.' },
      ],
      modelMinutes:
        'Report dated 06 Jul 2028 (CP(CAA)/45/NCLT-AHM/2028): Under Sec. 230(6), approval requires a majority in number AND three-fourths (75%) in value. At 68% in value, the resolution was NOT carried (sec230_resolution_below_75pct). In the 78% variant, the resolution IS carried and becomes binding ONLY if sanctioned by the Tribunal (NCLT). Bonus check: where 92% in value (≥ 90%) consent by affidavit under Sec. 230(9), the Tribunal may dispense with calling the meeting.',
    },
    citations: ['Sec. 230(6)', 'Sec. 230(9)'],
    consequences: { passNote: 'Dual test & Sec. 230(9) mastered.', failNote: 'Verify 75% value rule, NCLT sanction, and 90% affidavit.' },
  },
];
