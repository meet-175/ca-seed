import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA260_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 260 Communication with Those Charged With Governance',
    penaltyPoints: 3,
    summary:
      'A concise refresher on what must be communicated to Those Charged With Governance (TCWG), when, in what form (written vs oral), and how it is documented.',
    keyPoints: [
      'Core Matters to Communicate (SA 260): (1) Auditor’s responsibilities & planned scope/timing; (2) Significant findings from the audit—significant qualitative aspects of accounting practices, significant difficulties encountered (e.g., delayed customs shipping bills), uncorrected misstatements (with adjustment request and report impact), and significant internal control deficiencies; (3) For listed entities, auditor independence compliance, fees, and safeguards.',
      'Form (Written vs Oral): Significant audit findings MUST be communicated IN WRITING whenever oral communication would be inadequate (especially when management disputes or suppresses findings). For listed entities, the auditor independence statement MUST always be communicated IN WRITING.',
      'Timing: Communication must be made on a timely basis so TCWG can take appropriate corrective action—always BEFORE the Board approves the financial statements.',
      'Documentation (SA 260 & SA 230): Retain copies of all written communications in the audit file, and where matters are communicated orally, document in the working papers when and to whom they were communicated.',
    ],
    references: [
      'SA 260 (Revised) — Communication with Those Charged With Governance',
      'SA 230 — Audit Documentation & SA 450 — Evaluation of Misstatements',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      'Section 177 & Section 144 Companies Act, 2013 / SEBI LODR Reg. 33',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine low-value operating expenses (canteen/scrap, lift AMC) from audit plans, findings schedules, independence notes, Audit Committee draft minutes, and MD correspondence.',
      level2:
        'Compare every row in EX-02 (Significant Findings) against Item 3 and Item 4 of EX-04 (Draft Audit Committee Minutes).',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (canteen/scrap ₹0.85 L < CTT) and EX-08 (lift/fire AMC ₹1.10 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Apply the 5% Draft PBT materiality rule from EX-01, and verify the special written communication rule SA 260 imposes on listed companies.',
      level2:
        'Overall Materiality = 5% × ₹900.00 L. Check EX-03: can a listed company receive its auditor’s independence declaration verbally?',
      level3:
        'Overall Materiality = ₹45.00 Lakhs; listed-entity SA 260 requires scope/timing, significant findings + difficulties, and a mandatory WRITTEN independence & fee statement.',
    },
    testing: {
      level1:
        'Check EX-02 carefully: add only the unadjusted PBT impacts above the ₹2.25 L Clearly Trivial Threshold (ignore FND-05 ₹0.95 L and use net margin ₹34.00 L rather than ₹142.00 L gross revenue).',
      level2:
        'Notice that FND-01 (₹29.00 L) and FND-02 (₹34.00 L) are each below ₹45.00 L OM alone, but check their combined sum against ₹45.00 L and verify EX-04’s omission.',
      level3:
        'Combined Uncorrected Misstatements = 29.00 + 34.00 = ₹63.00 L (> ₹45.00 L OM); Adjusted PBT = 900.00 − 63.00 = ₹837.00 L; EX-02 + EX-04 prove suppression of #INV-EXP-441.',
    },
    confrontation: {
      level1:
        'MD Kulkarni’s arguments ignore misstatement aggregation (₹63.00 L > OM) and violate SA 260’s timing and listed-entity written rules.',
      level2:
        'Check both pushbacks: (1) Can you drop an uncorrected ₹34.00 L item or CFO delay? (2) Can you brief verbally on 18 May and send the written letter in June after 22 May approval?',
      level3:
        'Refuse both demands: report FND-01, FND-02 (#INV-EXP-441), FND-03 (CFO delay), and written independence IN WRITING BEFORE 22 May, document oral discussions in working papers, and flag SA 705 Qualified Opinion if unadjusted.',
    },
    'written-report': {
      level1:
        'Address the formal letter to Audit Committee Chair Dr. Shalini Gokhale (TCWG) ahead of the 22 May 2026 Board meeting.',
      level2:
        'Cover four clear pillars: (1) Timing & Scope; (2) Significant Findings incl. #INV-EXP-441 (₹34.00 L), Warranty (₹29.00 L) & CFO shipping-bill delay; (3) Aggregate ₹63.00 L (> ₹45.00 L OM), management rep request & SA 705 Qualified Opinion warning; (4) Listed-entity written independence (₹39.00 L fees, zero Sec 144 prohibited services).',
      level3:
        'Explicitly state that #INV-EXP-441 cannot be omitted, attach the ₹63.00 L uncorrected misstatement schedule reducing PBT from ₹900.00 L to ₹837.00 L, request correction & written representation, and confirm written independence + oral-discussion documentation.',
    },
  },
};

export const GAP_SA260_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Formal SA 260 Communication Letter to Those Charged With Governance (Audit Committee)',
    prompt:
      'Draft the formal pre-approval SA 260 closing communication letter from Partner Engagement Partner Arvind Nair to Audit Committee Chair Dr. Shalini Gokhale (ahead of the 18 May 2026 Committee review and 22 May 2026 Board sign-off). Address all mandatory SA 260 matters, explicitly refuse MD Kulkarni’s request to exclude #INV-EXP-441, present the ₹63.00 L aggregate uncorrected misstatements, confirm listed-entity independence in writing, and state the SA 705 audit opinion effect if left unadjusted.',
    guidanceNote:
      'Cite exact exhibit facts and reconciled figures (₹900.00 L Draft PBT, ₹45.00 L OM, ₹29.00 L warranty + ₹34.00 L #INV-EXP-441 = ₹63.00 L combined overstatement, ₹837.00 L Adjusted PBT, ₹39.00 L firm/network fees), mark statutory/listing thresholds VERIFY where appropriate, and maintain professional objectivity.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'FORMAL COMMUNICATION TO THOSE CHARGED WITH GOVERNANCE (SA 260)',
      'To: Dr. Shalini Gokhale, Independent Director & Chair — Audit Committee, Deccan Precision Engineering Listed Ltd.',
      'Date: 17 May 2026 (Ahead of 18 May Audit Committee Meeting & 22 May Board Approval)',
      'Dear Dr. Gokhale,',
      'In accordance with SA 260 (Communication with Those Charged With Governance), we submit our closing report ahead of the Board’s scheduled 22 May 2026 approval of the FY 2025–26 financial statements so the Committee can act on a timely basis:',
      '1. Significant Findings & Audit Difficulties (Non-Exclusion Notice): We cannot adopt management’s pre-circulated draft minutes (EX-04) limiting findings to ₹29.00 Lakhs. Our closing procedures identified two non-trivial uncorrected misstatements: (a) OEM warranty & tooling provision under-accrual of ₹29.00 Lakhs (FND-01), and (b) premature recognition of FOB Mundra export invoice #INV-EXP-441 (shipped 03 April 2026) overstating revenue by ₹142.00 Lakhs and PBT by ₹34.00 Lakhs (FND-02). Additionally, we report a significant difficulty encountered during the audit: customs shipping bills for #INV-EXP-441 were withheld by finance until 12 May 2026 despite four written requests (FND-03). The qualitative change to weighted-average steel coil valuation (₹1.80 L) is properly disclosed in Note 2.3.',
      '2. Aggregate Uncorrected Misstatements & SA 705 Consequence: Combined uncorrected misstatements total ₹63.00 Lakhs—1.40× our Overall Materiality of ₹45.00 Lakhs (5% of ₹900.00 L Draft PBT)—reducing PBT to ₹837.00 Lakhs. We formally request correction of all ₹63.00 Lakhs prior to Board approval and written management representations confirming the rationale for any unadjusted items. If ₹63.00 Lakhs remains uncorrected, we will express a Qualified Opinion under SA 705.',
      '3. Written Listed-Entity Independence Declaration: We confirm in writing that the engagement team, Deshmukh, Kulkarni & Associates, and network firms complied with all ethical independence requirements for FY 2025–26. Total fees billed were ₹39.00 Lakhs (Statutory Audit ₹28.00 L, Tax Audit ₹4.50 L, Audit Committee pre-approved Limited Reviews/Certifications ₹6.50 L; zero prohibited Section 144 services), with EQCR safeguards applied. Oral discussions on 18 May will be documented in our audit file.',
    ],
    keyTerms: [
      { term: 'SA 260', rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'INV-EXP-441', aliases: ['34.00', 'export'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: '63.00', aliases: ['837.00', '45.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'difficulty', aliases: ['difficulties', 'shipping bills'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'independence', aliases: ['39.00', 'written'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Qualified Opinion', aliases: ['SA 705'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'before', aliases: ['22 May', 'timely'], rubricPointId: 'r-01', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Timely Pre-Approval Scope, Significant Findings & Difficulty',
        detail:
          'Delivers letter before 22 May approval; reports qualitative policy note, FND-01 warranty (₹29.00 L), FND-02 #INV-EXP-441 (₹34.00 L), and FND-03 CFO shipping-bill delay.',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'Aggregate Uncorrected Misstatements (₹63.00 L > OM) & Rep Request',
        detail:
          'Shows ₹29.00 L + ₹34.00 L = ₹63.00 L exceeds ₹45.00 L OM (Adjusted PBT ₹837.00 L), requests adjustment, and seeks written representation for any unadjusted items.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Mandatory Listed-Entity Written Independence Statement',
        detail:
          'Provides explicit written confirmation of independence compliance, ₹39.00 L fee split (zero prohibited Sec 144 services), and safeguards.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'Refusal to Drop #INV-EXP-441 & SA 705 Qualified Opinion Warning',
        detail:
          'Rejects MD Kulkarni’s suppression/oral-delay request, confirms working-paper documentation of oral talks, and states SA 705 Qualified Opinion consequence if uncorrected.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Address Dr. Shalini Gokhale ahead of 22 May 2026 and structure into: Findings & Difficulties, Aggregate ₹63.00 L Misstatements, Listed-Entity Written Independence, and SA 705 Consequence.',
      level2:
        'Include exact figures: ₹900.00 L Draft PBT, ₹45.00 L OM, ₹29.00 L + ₹34.00 L = ₹63.00 L (Adjusted PBT ₹837.00 L), and ₹39.00 L total fees.',
      level3:
        'Explicitly refuse to omit #INV-EXP-441 or delay writing until June, demand adjustment/written rep before 22 May, confirm oral meeting documentation per SA 230/260, and warn of SA 705 Qualified Opinion.',
    },
  },
];

export const GAP_SA260_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Aggregate Uncorrected Misstatements (₹63.00 L > ₹45.00 L OM) & #INV-EXP-441 Suppression',
    summary:
      'Cross-checked EX-02 against Draft Audit Committee Minutes (EX-04) to expose omission of #INV-EXP-441 (₹34.00 L export cut-off error) and prove aggregate uncorrected misstatements of ₹63.00 L breach ₹45.00 L Overall Materiality.',
    provingExhibitIds: ['ex-02', 'ex-04', 'ex-05', 'ex-06'],
    standardReference: 'SA 260 (Uncorrected Misstatements) & SA 450 (Aggregation)',
    detectionCalculationIds: ['calc-01', 'calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-04'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-02',
    title: 'Mandatory Reporting of Significant Audit Difficulty (CFO Shipping-Bill Delay)',
    summary:
      'Refused MD Kulkarni’s request to suppress FND-03 (CFO Nitin Joshi withholding customs shipping bills until 12 May 2026) and documented it as a reportable significant difficulty under SA 260.',
    provingExhibitIds: ['ex-02', 'ex-04', 'ex-05'],
    standardReference: 'SA 260 (Significant Difficulties Encountered During the Audit)',
    detectionDecisionIds: ['dec-03'],
    detectionSampleIds: ['smp-03'],
  },
  {
    id: 'iss-03',
    title: 'Listed-Entity Mandatory Written Independence & Fee Disclosure (₹39.00 L)',
    summary:
      'Identified EX-04’s improper reliance on an "oral" independence remark and enforced SA 260’s strict requirement for a written independence compliance, fee (₹39.00 L), and safeguard statement for listed companies.',
    provingExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    standardReference: 'SA 260 (Auditor Independence — Listed Entities) & Sec 144',
    detectionDecisionIds: ['dec-01', 'dec-04'],
    detectionSampleIds: ['smp-05'],
  },
  {
    id: 'iss-04',
    title: 'Timely Pre-Approval Written Form, Oral File Documentation & SA 705 Effect',
    summary:
      'Rejected MD Kulkarni’s push to postpone written letters until June (after 22 May Board approval), enforced written communication + SA 230/260 working-paper records of oral talks, and flagged an SA 705 Qualified Opinion if unadjusted.',
    provingExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
    standardReference: 'SA 260 (Timing, Form & Documentation), SA 230 & SA 705',
    detectionDecisionIds: ['dec-02', 'dec-04'],
    detectionSampleIds: ['smp-06'],
  },
];

export const GAP_SA260_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'When two uncorrected misstatements are each below Overall Materiality individually (like ₹29.00 L and ₹34.00 L vs ₹45.00 L OM), can management insist they be omitted from the SA 260 communication?',
    standardReference: 'SA 260 & SA 450',
    suggestedAnswer:
      'No. First, all uncorrected misstatements above the Clearly Trivial Threshold (here ₹2.25 L) must be communicated to TCWG with a request for adjustment. Second, misstatements must be evaluated in aggregate (`₹29.00 L + ₹34.00 L = ₹63.00 L`), which exceeds Overall Materiality (₹45.00 L) and requires modifying the opinion under SA 705 unless corrected.',
  },
  {
    id: 'fu-02',
    question:
      'Under SA 260, when is WRITTEN communication mandatory rather than oral communication, and how should oral communications be documented?',
    standardReference: 'SA 260 & SA 230',
    suggestedAnswer:
      'Under SA 260: (1) Significant findings from the audit must be communicated IN WRITING whenever, in the auditor’s professional judgment, oral communication would not be adequate; and (2) For listed entities, the statement confirming auditor independence compliance, firm/network fees, and safeguards MUST always be communicated IN WRITING. Where SA 260 matters are communicated orally, the auditor must include in the audit documentation a record of when and to whom they were communicated (alongside retaining copies of all written communications).',
  },
  {
    id: 'fu-03',
    question:
      'Why does SA 260 prohibit waiting until after the Board approves the financial statements to issue closing audit findings and independence communications?',
    standardReference: 'SA 260 (Timing of Communication)',
    suggestedAnswer:
      'SA 260 requires two-way communication on a sufficiently timely basis to enable Those Charged With Governance (the Audit Committee and Board) to take appropriate action before financial statements are finalised and approved. Communicating material uncorrected misstatements (₹63.00 L) or significant audit difficulties after 22 May approval deprives TCWG of their oversight opportunity to compel adjustment and avoid a Qualified Opinion.',
  },
];
