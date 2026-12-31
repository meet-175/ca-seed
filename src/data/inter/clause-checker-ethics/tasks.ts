import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const ETHICS_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-eth-contingent-fee',
    stage: 'risk-materiality',
    title: 'Quantified Prohibited Contingent Fee Exposure (EX-01)',
    prompt:
      'Using EX-01, calculate the proposed 10% contingent success fee (in Rs lakh) on Surya Precision Engineering Ltd.’s Rs 60.00 lakh disputed tax appeal demand.',
    formatHint: 'Enter amount in Rs lakh up to 2 decimal places (e.g., 6.00).',
    unitLabel: 'Rs lakh',
    prefix: 'Rs',
    suffix: 'lakh',
    expectedValue: 6.0,
    tolerance: 0.05,
    weight: 1,
    referenceExhibitIds: ['EX-01'],
    solutionSteps: '10% × Rs 60.00 lakh disputed demand = Rs 6.00 lakh contingent fee (prohibited under First Schedule Part I Clause 10).',
    hints: {
      level1: 'Locate the disputed Income-tax demand and the proposed success-fee percentage in EX-01.',
      level2: 'Multiply the Rs 60.00 lakh demand by 10%.',
      level3: '60.00 × 0.10 = Rs 6.00 lakh.',
    },
  },
  {
    id: 'calc-eth-relative-excess',
    stage: 'risk-materiality',
    title: 'Relative Equity Shareholding Excess Above Sec. 141(3)(d)(i) Limit (EX-03)',
    prompt:
      'From EX-03, compute the excess face value (in Rs) of brother Rohan Kulkarni’s equity holding (Rs 1,45,000) above the Rs 1,00,000 statutory limit prescribed for relatives under Section 141(3)(d)(i) read with Rule 10.',
    formatHint: 'Enter whole rupee amount (e.g., 45000).',
    unitLabel: 'Rs',
    prefix: 'Rs',
    expectedValue: 45000,
    tolerance: 0,
    weight: 1,
    referenceExhibitIds: ['EX-03'],
    solutionSteps: 'Rs 1,45,000 held face value − Rs 1,00,000 statutory limit = Rs 45,000 excess that must be divested within 60 days to restore eligibility.',
    hints: {
      level1: 'Compare Rohan Kulkarni’s face-value shareholding against the Rs 1,00,000 threshold in EX-03.',
      level2: 'Subtract 1,00,000 from 1,45,000.',
      level3: '1,45,000 − 1,00,000 = Rs 45,000.',
    },
  },
  {
    id: 'calc-eth-indebtedness-excess',
    stage: 'testing',
    title: 'Spouse Indebtedness Excess Above Sec. 141(3)(d)(ii) Threshold (EX-03)',
    prompt:
      'From EX-03, calculate by how much (in Rs) Meera Joshi’s unsecured loan payable to Surya Precision Engineering Ltd. (Rs 6,20,000) exceeds the Rs 5,00,000 indebtedness limit under Section 141(3)(d)(ii) read with Rule 10.',
    formatHint: 'Enter whole rupee amount (e.g., 120000).',
    unitLabel: 'Rs',
    prefix: 'Rs',
    expectedValue: 120000,
    tolerance: 0,
    weight: 1,
    referenceExhibitIds: ['EX-03'],
    solutionSteps: 'Rs 6,20,000 loan balance − Rs 5,00,000 statutory limit = Rs 1,20,000 excess indebtedness causing disqualification under Section 141(3)(d)(ii).',
    hints: {
      level1: 'Locate Meera Joshi’s loan balance and statutory limit in EX-03.',
      level2: 'Subtract Rs 5,00,000 from Rs 6,20,000.',
      level3: '6,20,000 − 5,00,000 = Rs 1,20,000.',
    },
  },
  {
    id: 'calc-eth-vendor-commission',
    stage: 'testing',
    title: 'Prohibited Vendor Referral Commission Amount (EX-01)',
    prompt:
      'Calculate the proposed undisclosed referral commission (in Rs lakh) at 2.5% of the Rs 40.00 lakh ApexERP Solutions Pvt. Ltd. contract described in EX-01.',
    formatHint: 'Enter amount in Rs lakh up to 2 decimal places (e.g., 1.00).',
    unitLabel: 'Rs lakh',
    prefix: 'Rs',
    suffix: 'lakh',
    expectedValue: 1.0,
    tolerance: 0.05,
    weight: 1,
    referenceExhibitIds: ['EX-01'],
    solutionSteps: '2.5% × Rs 40.00 lakh ERP contract = Rs 1.00 lakh prohibited commission (First Schedule Part I Clauses 2 & 3).',
    hints: {
      level1: 'Check Section 3 of EX-01 for the ERP contract size and commission rate.',
      level2: 'Compute 40.00 × 2.5%.',
      level3: '40.00 × 0.025 = Rs 1.00 lakh.',
    },
  },
];

export const ETHICS_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-eth-contingent',
    stage: 'risk-materiality',
    title: 'Tax Appeal Contingent Fee & Vendor Referral Commission',
    context:
      'Surya Precision Engineering Ltd. offers a 10% contingent success fee (Rs 6.00 L) on a Rs 60.00 L tax appeal, and ApexERP offers a 2.5% undisclosed referral commission (Rs 1.00 L) to Partner Engagement Partner Neha Kulkarni (EX-01).',
    prompt:
      'How are both proposals classified under the Chartered Accountants Act, 1949?',
    options: [
      {
        id: 'opt-a',
        text: 'Reject both offers: the 10% tax appeal contingent fee violates First Schedule Part I Clause 10, while the undisclosed 2.5% vendor referral commission violates First Schedule Part I Clauses 2 and 3.',
      },
      {
        id: 'opt-b',
        text: 'Accept the tax appeal contingent fee as permitted representation work, but reject the vendor referral commission because payment to a partner’s personal account breaches Clause 2 of the First Schedule.',
      },
      {
        id: 'opt-c',
        text: 'Reject the tax appeal fee under the First Schedule, while accepting the 2.5% ERP software referral commission because it involves third-party technology advice outside statutory financial audit work.',
      },
      {
        id: 'opt-d',
        text: 'Accept both arrangements after recording written approval from the CFO and disclosing the Rs 6.00 lakh contingent fee and Rs 1.00 lakh commission in a private engagement memo kept in audit files.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-01'],
    weight: 1,
    standardReference: 'CA Act, 1949: First Schedule Part I Clause 10; First Schedule Part I Clauses 2 & 3',
    debriefExplanation:
      'Charging fees based on a percentage of findings or contingent on results violates First Schedule Part I Clause 10 (except specified exceptions like liquidator/insolvency fees). Accepting undisclosed commissions or profits from commercial vendors breaches First Schedule Part I Clauses 2 & 3.',
    hints: {
      level1: 'Check whether contingent fees for tax appeals fall under an exception to Clause 10.',
      level2: 'Verify whether accepting a referral commission from an ERP vendor is allowed for practicing CAs.',
      level3: 'Both are prohibited professional misconduct; reject both offers unconditionally.',
    },
  },
  {
    id: 'dec-eth-noc-website',
    stage: 'risk-materiality',
    title: 'Prior Written Communication (Clause 8) & Website Solicitation (Clauses 6 & 7)',
    context:
      'M/s Kulkarni & Associates signed the consent letter without writing to outgoing auditor CA S. Iyer and runs a website claiming "India’s #1 Audit Firm — Guaranteed Zero Tax Notices" with a WhatsApp popup (EX-02).',
    prompt:
      'Which statutory misconduct assessment applies to the acceptance checklist and website banner?',
    options: [
      {
        id: 'opt-a',
        text: 'Both constitute misconduct under First Schedule Part I: accepting without written prior notice to CA S. Iyer breaches Clause 8, and the promotional claims with push popups breach Clauses 6 and 7.',
      },
      {
        id: 'opt-b',
        text: 'Only the promotional website claim triggers misconduct under Clauses 6 and 7; an informal telephone call with the CFO satisfies Clause 8 whenever the outgoing auditor departs amicably on written record.',
      },
      {
        id: 'opt-c',
        text: 'Only omitting written notice to CA S. Iyer breaches Clause 8; comparative "#1 firm" slogans and auto-populating WhatsApp banners remain permissible under ICAI website pull-model digital rules.',
      },
      {
        id: 'opt-d',
        text: 'Neither act causes misconduct once the firm holds an active Peer Review Certificate and documents completion of over thirty structured CPE credit hours across both partners for the prior year.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-02'],
    weight: 1,
    standardReference: 'CA Act, 1949: First Schedule Part I Clauses 6, 7 & 8; ICAI Website Guidelines',
    debriefExplanation:
      'Clause 8 strictly requires PRIOR written communication with the retiring auditor (never merely a phone call with management). Under Clauses 6 and 7 plus ICAI Website Guidelines, websites must follow a "pull" model with no superlative claims, discounts, guarantees, or unapproved client names.',
    hints: {
      level1: 'Does speaking to the CFO satisfy Clause 8?',
      level2: 'Check ICAI’s "pull" vs. "push" rule for CA firm websites.',
      level3: 'Both the omitted written NOC (Clause 8) and the promotional popup website (Clauses 6 & 7) constitute misconduct.',
    },
  },
  {
    id: 'dec-eth-sec141-rel',
    stage: 'testing',
    title: 'Relative Equity Holding & Spouse Indebtedness Under Section 141(3)(d)',
    context:
      'Partner Engagement Partner Neha Kulkarni’s brother holds Rs 1,45,000 face-value equity shares in Surya Precision (limit Rs 1,00,000), and Partner CA A. Joshi’s spouse owes Rs 6,20,000 to Surya Precision (limit Rs 5,00,000) (EX-03).',
    prompt:
      'What is the statutory eligibility impact on M/s Kulkarni & Associates under Section 141(3)(d)?',
    options: [
      {
        id: 'opt-a',
        text: 'The firm is disqualified: the brother’s excess Rs 45,000 holding requires divestment within 60 days, and the spouse’s Rs 6,20,000 loan breaches the Rs 5,00,000 threshold under Section 141(3)(d)(ii).',
      },
      {
        id: 'opt-b',
        text: 'The firm remains fully eligible because neither partner personally owns equity shares or carries debt, and Section 141(3)(d) thresholds apply exclusively to signing partners rather than relatives.',
      },
      {
        id: 'opt-c',
        text: 'Only the spouse’s Rs 6,20,000 loan triggers disqualification; equity held by a brother enjoys unlimited exemption whenever total shareholding remains below five percent of paid-up equity share capital.',
      },
      {
        id: 'opt-d',
        text: 'Disqualification is automatically waived whenever the company discloses both balances in its Board’s Report and records an Audit Committee resolution confirming zero influence over audit procedures.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-03'],
    weight: 2,
    standardReference: 'Section 141(3)(d)(i) & (ii), Companies Act, 2013 read with Rule 10',
    debriefExplanation:
      'A relative may hold securities up to Rs 1,00,000 face value (with a 60-day corrective window to reduce excess above Rs 1,00,000). Indebtedness of the auditor, partner, or relative exceeding Rs 5,00,000 disqualifies the firm immediately under Section 141(3)(d)(ii).',
    hints: {
      level1: 'Check both EX-03 thresholds: Rs 1,00,000 for relative securities and Rs 5,00,000 for indebtedness.',
      level2: 'Compute the excess: Rs 45,000 shares and Rs 1,20,000 loan.',
      level3: 'Both breach Section 141(3)(d) — the firm cannot accept appointment until cured.',
    },
  },
  {
    id: 'dec-eth-confidentiality',
    stage: 'confrontation',
    title: 'Unauthorized Disclosure of Client Margin Data (Second Schedule Clause 1)',
    context:
      'DLP logs show an articled assistant emailed "Surya_Q4_SKU_Margins_Final.xlsx" to a friend employed at a competing manufacturer without client consent or legal duty (EX-05). Management demands immediate explanation.',
    dialogue: [
      {
        speaker: 'K. Deshpande',
        role: 'CFO · Surya Precision Engineering Ltd.',
        statement:
          'Your trainee sent our confidential SKU-wise profit margins to a competitor. Should we report this to ICAI’s Disciplinary Directorate, or can we settle this privately with an apology email?',
      },
    ],
    prompt:
      'How must the engagement partner classify and remediate this incident under the CA Act, 1949 and SA 220?',
    options: [
      {
        id: 'opt-a',
        text: 'Classify as a breach of Second Schedule Part I Clause 1 (unauthorized disclosure), notify the client immediately, contain the recipient copy, enforce firm disciplinary action, and upgrade DLP controls.',
      },
      {
        id: 'opt-b',
        text: 'Downplay the leak as an internal training slip exempt from Clause 1 because the sender was an articled assistant rather than a qualified signing partner listed on Form ADT-1 or the statutory audit report.',
      },
      {
        id: 'opt-c',
        text: 'Withhold the DLP incident report from Surya Precision’s Audit Committee and quietly ask the articled assistant to delete the sent email from their inbox so no trace enters the SA 230 audit binder.',
      },
      {
        id: 'opt-d',
        text: 'Argue that benchmarking discussions with industry peers fall under the statutory duty exception to confidentiality under Clause 1, removing any obligation to obtain prior client written consent.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-05'],
    weight: 2,
    standardReference: 'CA Act, 1949: Second Schedule Part I Clause 1; SQC 1 & SA 220',
    debriefExplanation:
      'Unauthorized disclosure of client information acquired in professional engagement without consent or legal requirement breaches Second Schedule Part I Clause 1. Under SQC 1 / SA 220, the firm remains accountable for staff supervision, must act transparently with the client, and cannot conceal or delete records.',
    hints: {
      level1: 'Were client consent or a legal requirement present for the email in EX-05?',
      level2: 'Does a partner remain responsible for confidentiality failures caused by articled staff?',
      level3: 'Treat as Clause 1 breach, notify client, remediate exposure, and strengthen SA 220 supervision & DLP controls.',
    },
  },
];

export const ETHICS_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect at least 3 ethics & independence evidence files below, then record two Condition–Criteria–Effect compliance notes.',
  minSamplesRecommended: 3,
  sampleItems: [
    {
      id: 'ETH-SAMP-01',
      referenceCode: 'EX-01',
      area: 'Contingent Fee & Commission',
      description: '10% Tax Appeal Success Fee & 2.5% ERP Vendor Referral Offer',
      recordedAmountLabel: 'Rs 6.00 L / Rs 1.00 L',
      vouchingResult:
        'Rs 6.00 L contingent fee breaches First Schedule Part I Clause 10; Rs 1.00 L undisclosed vendor commission breaches First Schedule Part I Clauses 2 & 3.',
      linkedExhibitId: 'EX-01',
      hasException: true,
    },
    {
      id: 'ETH-SAMP-02',
      referenceCode: 'EX-02',
      area: 'NOC & Website Compliance',
      description: 'Retiring Auditor Written Communication & Website Banner',
      recordedAmountLabel: 'No Letter / Popup',
      vouchingResult:
        'Zero written communication sent to CA S. Iyer before consent (First Schedule Part I Clause 8). Website shows superlative claims, discounts & WhatsApp popup (Clauses 6 & 7).',
      linkedExhibitId: 'EX-02',
      hasException: true,
    },
    {
      id: 'ETH-SAMP-03',
      referenceCode: 'EX-03',
      area: 'Section 141(3)(d) Thresholds',
      description: 'Brother Shareholding & Spouse Loan Declarations',
      recordedAmountLabel: 'Rs 1.45 L / Rs 6.20 L',
      vouchingResult:
        'Brother exceeds Rs 1,00,000 limit by Rs 45,000 (60-day corrective window); spouse exceeds Rs 5,00,000 indebtedness cap by Rs 1,20,000.',
      linkedExhibitId: 'EX-03',
      hasException: true,
    },
    {
      id: 'ETH-SAMP-04',
      referenceCode: 'EX-04 / EX-06',
      area: 'CSR & CPE Controls (Clean)',
      description: 'Rs 12 L CSR Donation, Office Lease & Valid Peer Review',
      recordedAmountLabel: 'Clean Controls',
      vouchingResult:
        'CSR donation is to an independent Section 8 trust; CPE hours and Peer Review certificate PR-019842 are compliant.',
      linkedExhibitId: 'EX-04',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'find-eth-clauses',
      title: 'WP-ETH-1 · First & Second Schedule Misconduct Controls (EX-01, EX-02, EX-05)',
      prompt:
        'Document the contingent fee, vendor commission, omitted Clause 8 communication, website banner, and confidentiality breach.',
      conditionPlaceholder: 'State exact amounts and observed breaches across EX-01, EX-02, and EX-05...',
      criteriaPlaceholder: 'Cite First Schedule Clauses 2, 3, 6, 7, 8 & 10 and Second Schedule Clause 1...',
      effectPlaceholder: 'State disciplinary exposure and mandatory withdrawal/remediation steps...',
      modelCondition:
        'Client offered a Rs 6.00 L (10%) tax appeal success fee and vendor offered a Rs 1.00 L (2.5%) referral commission; firm accepted without writing to CA S. Iyer, ran superlative popup website ads, and leaked SKU margin data externally.',
      modelCriteria:
        'CA Act, 1949 First Schedule Part I Clauses 2, 3, 6, 7, 8 & 10 and Second Schedule Part I Clause 1 strictly prohibit these practices.',
      modelEffect:
        'Firm faces disciplinary proceedings unless it rejects fees/commissions, sends written notice, pulls non-compliant website copy, notifies the client on DLP breach, and updates SA 220 controls.',
    },
    {
      id: 'find-eth-141d',
      title: 'WP-ETH-2 · Section 141(3)(d) Independence Disqualification (EX-03)',
      prompt:
        'Document the brother’s equity excess and spouse’s loan excess relative to statutory caps.',
      conditionPlaceholder: 'Quantify Rs 45,000 share excess and Rs 1,20,000 loan excess...',
      criteriaPlaceholder: 'Cite Section 141(3)(d)(i) & (ii) read with Rule 10...',
      effectPlaceholder: 'State disqualification and 60-day corrective rule...',
      modelCondition:
        'Brother Rohan Kulkarni holds Rs 1,45,000 face-value shares (Rs 45,000 over Rs 1,00,000) and spouse Meera Joshi owes Rs 6,20,000 (Rs 1,20,000 over Rs 5,00,000).',
      modelCriteria:
        'Section 141(3)(d)(i) & (ii) read with Rule 10 disqualify an audit firm whose partners or relatives breach prescribed shareholding or indebtedness limits.',
      modelEffect:
        'M/s Kulkarni & Associates cannot accept the statutory audit until the loan is brought within Rs 5,00,000 and excess shares are divested (within the 60-day window).',
    },
  ],
};
