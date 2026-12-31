import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA240_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 240 Fraud & Section 143(12) Reporting',
    penaltyPoints: 3,
    summary:
      'A concise refresher on SA 240 presumed fraud risks, journal entry testing, management inquiries, and statutory fraud escalation in India.',
    keyPoints: [
      'Two SA 240 Presumed Risks: (1) Improper revenue recognition (presumed risk—must be addressed or specifically documented if rebutted); (2) Management override of controls (present on every audit and NEVER rebuttable).',
      'Mandatory Journal Entry Testing: Because management can override routine controls, inspect manual, round-sum, weekend, midnight, and late-night closing entries—and cross-check user IDs against HR leave, biometric attendance, and IT VPN logs.',
      'Handling Suspected Management Fraud: Never tip off or hand evidence back to the suspected Finance Manager to “clean up.” Preserve evidence, expand substantive tests, and escalate promptly to independent Those Charged With Governance (Audit Committee).',
      'Statutory Reporting: Under Section 143(12) of the Companies Act, 2013 read with Rule 13, frauds involving ₹1 Crore or above require reporting to the Board/Audit Committee within 2 days (45 days for reply) and forwarding Form ADT-4 to the Central Government within 15 days. Frauds below ₹1 Crore are reported to the Board/Audit Committee within 2 days and disclosed in the Board’s Report, alongside CARO 2020 Clause 3(xi).',
    ],
    references: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
      'Section 143(12) of the Companies Act, 2013 & Rule 13 of Companies (Audit and Auditors) Rules, 2014',
      'CARO 2020 Clause 3(xi) — Reporting on Frauds',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine exact-rupee operating schedules (fleet diesel bills, below-CTT pantry invoices) from closing journal entries, vendor KYC alerts, incentive schemes, and HR/IT logs.',
      level2:
        'Do not read EX-01 timestamps in isolation—check user ID r.deshpande against the HR Approved Leave Register in EX-05 and the Goa VPN log in EX-06.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (routine ₹14.25 L freight schedule matching JE-881) and EX-08 (₹0.48 L pantry AMC below ₹1.60 L CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Examine EX-03’s ₹600.00 Lakhs PBT bonus cliff alongside EX-04 and EX-06 to spot both Fraud Triangle drivers and SA 240 presumed risks.',
      level2:
        'Check whether SA 240 allows skipping revenue recognition fraud risk or management override testing simply because VayuMart is an unlisted private distributor.',
      level3:
        'Identify BOTH presumed risks (improper revenue recognition + management override of controls), backed by the ₹600.00 L bonus incentive and Super-Controller / vendor KYC overrides.',
    },
    testing: {
      level1:
        'Use EX-01’s column filters (Day Type = Weekend, Round Sum = Round Sum, Posted By) to isolate the 8 suspect entries out of 12.',
      level2:
        'Separate the 6 entries that inflate PBT (JE-895, 898, 902, 904, 906, 909) from the 2 Balance Sheet vendor advance outflows (JE-901, 912), and compare JE-904 against EX-05.',
      level3:
        'PBT Overstatement = 30 + 25 + 15 + 45 + 10 + 18 = ₹143.00 L; Adjusted PBT = 640 − 143 = ₹497.00 L; Unauthorized Vendor Payouts = 12.50 + 16.00 = ₹28.50 L; Hidden Twist = JE-904 (₹45.00 L) posted Sunday 29 Mar 00:14 while FM was on Goa leave.',
    },
    confrontation: {
      level1:
        'Evaluate whether management’s bonus interest or offer to “quietly clean up ledgers” compromises audit evidence integrity.',
      level2:
        'Check SA 240’s ban on handing fraud files back to suspects, and compare individual transaction size (₹45.00 L) vs total orchestrated fraud scheme (₹171.50 L ≥ ₹1 Cr) under Sec 143(12).',
      level3:
        'Refuse MD Bhosale’s offer to tip off Rohan Deshpande; escalate immediately to Audit Committee Chair Anjali Gokhale, apply 2-day/45-day/15-day Form ADT-4 & CARO 2020 Cl. 3(xi) procedures.',
    },
    'written-report': {
      level1:
        'Structure your Fraud Risk Memo into four crisp blocks: SA 240 Presumed Risks, Testing Findings & Reconciled Numbers, Refusal of Management Interference, and Statutory Reporting Plan.',
      level2:
        'Quote exact exhibits and figures: ₹600.00 L bonus cliff, JE-904 (₹45.00 L, Sunday 29 Mar 00:14 while on Goa leave), ₹143.00 L PBT inflation (Adjusted PBT ₹497.00 L), and ₹28.50 L vendor advances (VND-412/419).',
      level3:
        'Include immediate TCWG escalation, preservation of ERP/HR logs, Sec 143(12) & Rule 13 (2-day Board notice, 45-day reply, 15-day Form ADT-4), CARO 2020 Clause 3(xi), and SA 705 opinion impact if uncorrected.',
    },
  },
};

export const GAP_SA240_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Engagement Partner’s Fraud Risk Assessment Memo & Statutory Reporting Plan',
    prompt:
      'Draft an audit memorandum for Partner Engagement Partner Arvind Nair and Audit Committee Chair Anjali Gokhale (TCWG) documenting: (1) SA 240 fraud risk factors and presumed risks at VayuMart Distribution Pvt. Ltd., (2) quantified journal entry and vendor findings—highlighting the cross-exhibit JE-904 discovery, (3) why MD Bhosale’s proposal to delegate remediation to FM Deshpande must be rejected, and (4) mandatory statutory reporting steps.',
    guidanceNote:
      'Cite exact exhibit references (EX-01 through EX-06), reconciled figures (₹640.00 L Draft PBT, ₹143.00 L inflation, ₹497.00 L Adjusted PBT, ₹28.50 L vendor advances, ₹171.50 L combined fraud), mark statutory threshold/timeline nuances VERIFY where appropriate, and do not fabricate audit evidence.',
    recommendedWords: '180–260 words',
    minWordCount: 125,
    modelAnswer: [
      'MEMORANDUM — SA 240 FRAUD RISK ASSESSMENT & STATUTORY REPORTING PLAN',
      'To: Engagement Partner Arvind Nair (Engagement Partner) & Ms. Anjali Gokhale (Audit Committee Chair, VayuMart Distribution Pvt. Ltd.)',
      '1. SA 240 Fraud Risk Factors & Presumed Risks: VayuMart faces acute incentive/pressure from a binary ₹600.00 Lakh PBT executive bonus cliff (EX-03: ₹18.00 L MD / ₹9.00 L FM bonus), coupled with opportunity via unsegregated Super-Controller ERP direct-posting rights and vendor KYC bypass (EX-06). Under SA 240, improper revenue recognition and management override of controls are mandatory presumed fraud risks.',
      '2. Cross-Exhibit Findings & Quantified Impact: Filtering EX-01 and corroborating against EX-02, EX-05, and EX-06 uncovered ₹143.00 Lakhs of unsupported PBT-inflating entries (JE-895 ₹30 L, JE-898 ₹25 L, JE-902 ₹15 L, JE-904 ₹45 L, JE-906 ₹10 L, JE-909 ₹18 L), cutting Draft PBT from ₹640.00 Lakhs to ₹497.00 Lakhs (below the ₹600.00 L bonus trigger and well above Overall Materiality of ₹32.00 Lakhs). Critically, JE-904 (₹45.00 L unbilled revenue) was posted at 00:14 IST on Sunday 29 March 2026 under r.deshpande from a Goa VPN while FM Rohan Deshpande was officially on approved leave (26–31 March, EX-05) and falsely denied ERP access. Additionally, ₹28.50 Lakhs was siphoned via unauthorised vendor advances—JE-901 to VND-412 Vega Logistics Hub (₹12.50 L, linked to Deshpande’s spouse) and JE-912 to VND-419 Apex Cold Packaging (₹16.00 L, missing GSTIN/KYC)—bringing total suspected fraud to ₹171.50 Lakhs.',
      '3. Immediate Control & Governance Protocol: We must reject MD Vikram Bhosale’s request to let Deshpande quietly fix the ledgers (EX-05). Under SA 240, suspected perpetrators must never be tipped off or given custody of remediation; IT/HR logs must be locked and forensic verification initiated.',
      '4. Statutory Reporting Plan: (a) Communicate promptly to independent TCWG (Audit Committee); (b) Apply Section 143(12) of the Companies Act, 2013 read with Rule 13: report to the Board/Audit Committee within 2 days seeking reply within 45 days, and file Form ADT-4 with the Central Government within 15 days given the orchestrated ₹171.50 L (≥ ₹1 Crore) scheme; (c) Report under CARO 2020 Clause 3(xi); and (d) Modify the Independent Auditor’s Report under SA 705 unless the ₹143.00 L misstatement and ₹28.50 L advance recoverability are fully adjusted and verified.',
    ],
    keyTerms: [
      { term: 'SA 240', rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'management override', aliases: ['override of controls'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'JE-904', aliases: ['45.00', 'midnight', 'leave'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '143.00', aliases: ['497.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '28.50', aliases: ['VND-412', 'VND-419'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '143(12)', aliases: ['ADT-4', 'Rule 13'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'CARO', aliases: ['Clause 3(xi)'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'SA 240 Presumed Fraud Risks & Bonus Pressure',
        detail:
          'Identifies improper revenue recognition and management override of controls as SA 240 presumed risks linked to the ₹600.00 L PBT bonus cliff and Super-Controller ERP override.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Hidden Twist (JE-904) & Reconciled Fraud Figures',
        detail:
          'Links EX-01 & EX-05 on JE-904 (₹45.00 L posted Sunday 29 Mar 00:14 while on Goa leave), states ₹143.00 L PBT inflation (Adjusted PBT ₹497.00 L), and ₹28.50 L vendor siphoning (VND-412/419).',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Rejection of Tip-Off / Delegation to Suspect FM',
        detail:
          'Refuses MD Bhosale’s demand to hand remediation to FM Deshpande, preserving evidence and safeguarding audit independence.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'TCWG, Sec 143(12) / Rule 13 & CARO 2020 Reporting Steps',
        detail:
          'Specifies prompt TCWG (Audit Committee) escalation, Sec 143(12)/Rule 13 timelines (2-day Board/AC, 45-day reply, 15-day ADT-4 for ≥ ₹1 Cr), CARO 2020 Clause 3(xi), and SA 705 opinion impact.',
        maxPoints: 3,
      },
    ],
    hints: {
      level1:
        'Organise into four clear headings: Presumed Risks, Testing & Cross-Exhibit Proof, Independence Against MD Request, and Statutory Reporting.',
      level2:
        'Cite exact numbers: ₹600.00 L bonus cliff, ₹143.00 L PBT inflation → ₹497.00 L Adjusted PBT, JE-904 ₹45.00 L midnight on-leave entry, ₹28.50 L vendor advances (total ₹171.50 L).',
      level3:
        'Close with TCWG escalation, Sec 143(12)/Rule 13 (2-day Board notice, 45-day reply, 15-day ADT-4), CARO 2020 Cl. 3(xi), and SA 705 modification if uncorrected.',
    },
  },
];

export const GAP_SA240_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'SA 240 Presumed Risks & ₹600.00 L Bonus Cliff Pressure',
    summary:
      'Recognised that VayuMart’s binary 15% bonus cliff at ₹600.00 Lakhs PBT (EX-03) plus whistleblower warning (EX-04) activated both SA 240 presumed risks—improper revenue recognition and management override of controls.',
    provingExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    standardReference: 'SA 240 (Fraud Risk Factors & Mandatory Presumptions)',
    detectionDecisionIds: ['dec-01'],
    detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Midnight On-Leave Override JE-904 (₹45.00 L) & ₹143.00 L PBT Inflation',
    summary:
      'Cross-checked EX-01 (Sunday 29 Mar 00:14 IST, r.deshpande, ₹45.00 L) against EX-05 HR leave records (Goa leave 26–31 Mar) and EX-06 VPN logs, exposing Deshpande’s false denial and ₹143.00 L total PBT inflation (Adjusted PBT ₹497.00 L).',
    provingExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
    standardReference: 'SA 240 (Journal Entry Testing & Corroboration of Inquiries)',
    detectionCalculationIds: ['calc-01', 'calc-02'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-05'],
    detectionSampleIds: ['smp-08'],
  },
  {
    id: 'iss-03',
    title: 'Unauthorised Related-Party & Ghost Vendor Siphoning (VND-412 & VND-419 = ₹28.50 L)',
    summary:
      'Traced round-sum advances JE-901 (₹12.50 L) and JE-912 (₹16.00 L) to EX-02 master-file overrides—exposing shared bank/mobile identifiers with FM’s spouse (VND-412) and missing GSTIN/PAN/KYC (VND-419).',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-06'],
    standardReference: 'SA 240 & SA 550 (Related-Party & Vendor Master Override Controls)',
    detectionCalculationIds: ['calc-03'],
    detectionSampleIds: ['smp-06', 'smp-11'],
  },
  {
    id: 'iss-04',
    title: 'Rejection of Suspect Remediation & Sec 143(12) / TCWG / CARO Escalation',
    summary:
      'Refused MD Bhosale’s attempt to hand the exceptions privately back to FM Deshpande, preserved evidence, and mapped TCWG escalation plus Sec 143(12)/Rule 13 & CARO 2020 Clause 3(xi) obligations across the ₹171.50 L fraud scheme.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'SA 240, Sec 143(12) & Rule 13, CARO 2020 Cl. 3(xi)',
    detectionDecisionIds: ['dec-03', 'dec-04'],
  },
];

export const GAP_SA240_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Why can an auditor NEVER rebut the risk of management override of controls under SA 240, even in a clean-looking mid-sized private company?',
    standardReference: 'SA 240',
    suggestedAnswer:
      'Management is in a unique position to perpetrate fraud because it can directly or indirectly manipulate accounting records and override otherwise effective internal controls (as seen when FM Deshpande used Super-Controller access to bypass maker-checker review and Procurement KYC). Unlike revenue recognition—which may rarely be rebutted with documented justification—management override is presumed present in every audit and always requires journal entry testing, review of accounting estimates for bias, and evaluation of unusual transactions outside the normal course.',
  },
  {
    id: 'fu-02',
    question:
      'Under Section 143(12) read with Rule 13, how does reporting differ when fraud involves ₹1 Crore or above versus below ₹1 Crore?',
    standardReference: 'Sec 143(12) & Rule 13',
    suggestedAnswer:
      'Where the auditor has reason to believe an offence of fraud involving an individual amount of ₹1 Crore or above is being or has been committed against the company by its officers or employees, the auditor must report to the Board/Audit Committee within 2 days seeking a reply within 45 days, and forward the report plus Board reply (or report without reply) in Form ADT-4 to the Central Government within 15 days. For fraud involving less than ₹1 Crore, the auditor reports to the Board/Audit Committee within 2 days, and the company discloses details in the Board’s Report—while the auditor also reports under CARO 2020 Clause 3(xi).',
  },
  {
    id: 'fu-03',
    question:
      'Why is allowing a Managing Director to ask an implicated Finance Manager to “reverse” irregular entries before Audit Committee review a severe SA 240 failure?',
    standardReference: 'SA 240 (Communication & Audit Evidence Reliability)',
    suggestedAnswer:
      'First, tipping off a suspected perpetrator allows alteration, deletion, or back-dating of supporting documents and IT logs. Second, MD Bhosale himself holds a conflicting ₹18.00 Lakh bonus incentive at ₹600.00 Lakhs PBT and cannot objectively supervise remediation. Third, quietly reversing entries masks an intentional fraud (plus ₹28.50 L of actual cash siphoning to VND-412/419) that triggers mandatory TCWG communication, statutory reporting under Section 143(12), and reassessment of management representation reliability.',
  },
];
