import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const COMPANY_AUDIT_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-comp-permissible-fees',
    stage: 'risk-materiality',
    title: 'Permissible Auditor Fees Subtotal — Beta Industrial Holdings Ltd. (EX-03)',
    prompt:
      'Using the Group Fee Ledger in EX-03, calculate the total permissible statutory and attestation fees (in Rs lakh) paid/payable to Engagement Partner Harish Menon by Beta Industrial Holdings Ltd. for FY 2025-26.',
    formatHint: 'Enter amount in Rs lakh up to 2 decimal places (e.g., 25.00).',
    unitLabel: 'Rs lakh',
    prefix: 'Rs',
    suffix: 'lakh',
    expectedValue: 25.0,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['EX-03'],
    solutionSteps:
      'Statutory Audit & Limited Review (Rs 18.00 L) + Tax Audit u/s 44AB (Rs 4.50 L) + GST Reconciliation & Export Certification (Rs 2.50 L) = Rs 25.00 lakh.',
    hints: {
      level1: 'Sum the three fee items billed to Beta Industrial Holdings Ltd. by Engagement Partner Harish Menon in EX-03.',
      level2: 'Statutory audit, tax audit u/s 44AB, and export/GST certification are permissible attest services.',
      level3: '18.00 + 4.50 + 2.50 = Rs 25.00 lakh.',
    },
  },
  {
    id: 'calc-comp-harish-remaining',
    stage: 'risk-materiality',
    title: 'Remaining Consecutive Tenure for Engagement Partner Harish Menon at Beta (EX-01 & EX-02)',
    prompt:
      'Engagement Partner Harish Menon (an individual practicing Chartered Accountant) completed FY 2021-22 through FY 2025-26 (5 years) at listed Beta Industrial Holdings Ltd. Under Section 139(2), how many consecutive years remain eligible for immediate re-appointment at the September 2026 AGM?',
    formatHint: 'Enter integer number of years.',
    unitLabel: 'years',
    suffix: 'years',
    expectedValue: 0,
    tolerance: 0,
    weight: 1,
    referenceExhibitIds: ['EX-01', 'EX-02'],
    solutionSteps:
      'Under Section 139(2), an individual auditor of a listed company may serve maximum ONE term of 5 consecutive years (two terms of 5 years apply only to an audit firm). Having served 5 years (5 - 5 = 0 years remaining), Engagement Partner Harish faces a mandatory 5-year cooling-off period.',
    hints: {
      level1: 'Check whether Engagement Partner Harish Menon practices as an individual proprietor or an audit firm.',
      level2: 'Section 139(2) allows 1 term of 5 consecutive years for individuals vs. 2 terms of 5 years for firms.',
      level3: '5 years statutory cap - 5 years served = 0 remaining years (followed by 5-year cooling-off).',
    },
  },
  {
    id: 'calc-comp-indirect-fee-share',
    stage: 'testing',
    title: 'D&A FinTech Fee Share of Total Group Outflow (EX-03 & EX-05)',
    prompt:
      'Using EX-03, calculate the percentage (%) represented by D&A FinTech Advisors Pvt. Ltd.’s Rs 12.00 lakh billing (PO-DL-409) out of the total Rs 37.00 lakh group audit and consultancy fee ledger.',
    formatHint: 'Enter percentage up to 2 decimal places (e.g., 32.43).',
    unitLabel: '%',
    suffix: '%',
    expectedValue: 32.43,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['EX-03', 'EX-05'],
    solutionSteps:
      'D&A FinTech Fee (Rs 12.00 lakh) / Total Group Outflow (Rs 37.00 lakh) x 100 = 32.43%. Cross-checking EX-05 establishes this fee represents prohibited SAP FICO financial system implementation via a partner-controlled entity.',
    hints: {
      level1: 'Divide the PO-DL-409 consultancy fee by the total group fee ledger in EX-03.',
      level2: 'Total group outflow = Rs 25.00 L (Beta) + Rs 12.00 L (Delta) = Rs 37.00 L.',
      level3: '(12.00 / 37.00) x 100 = 32.43%.',
    },
  },
  {
    id: 'calc-comp-141-3-g-audits',
    stage: 'testing',
    title: 'Effective Section 141(3)(g) Countable Audits — Engagement Partner Vikram Deshmukh (EX-01)',
    prompt:
      'From Engagement Partner Vikram Deshmukh’s Section 141(3)(g) declaration in EX-01 (4 listed + 6 unlisted public + 7 private >= Rs 100 Cr + 1 OPC + 1 Small + 1 compliant private < Rs 100 Cr), compute his effective countable audits AFTER adding Beta Industrial Holdings Ltd. (excluding statutorily exempt entities).',
    formatHint: 'Enter integer count of company audits.',
    unitLabel: 'audits',
    suffix: 'audits',
    expectedValue: 18,
    tolerance: 0,
    weight: 1,
    referenceExhibitIds: ['EX-01'],
    solutionSteps:
      'Existing countable companies = 4 Listed + 6 Unlisted Public + 7 Private (>= Rs 100 Cr paid-up capital) = 17. The 3 excluded entities (1 OPC + 1 Small Company + 1 compliant Private Company < Rs 100 Cr) do not count toward the 20-company limit. Adding Beta = 17 + 1 = 18 audits (within the 20-company ceiling).',
    hints: {
      level1: 'Separate countable public/large-private company audits from excluded OPC, Small, and < Rs 100 Cr compliant private companies.',
      level2: 'Existing countable subtotal = 4 + 6 + 7 = 17 companies.',
      level3: 'Add 1 proposed Beta Industrial Holdings Ltd. appointment to 17 = 18 countable audits.',
    },
  },
];

export const COMPANY_AUDIT_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-comp-rotation',
    stage: 'risk-materiality',
    title: 'Auditor Rotation — Individual vs. Audit Firm Limit (Section 139(2))',
    context:
      'Beta Industrial Holdings Ltd. (listed parent) proposes at Item 04 of its 28 March 2026 Board resolution (EX-02) to re-appoint Engagement Partner Harish Menon (individual practicing CA) for a second consecutive 5-year term (FY 2026-27 to FY 2030-31).',
    prompt:
      'Under Section 139(2) of the Companies Act, 2013 read with Rule 5, how must the compliance team classify Item 04?',
    options: [
      {
        id: 'opt-a',
        text: 'Reject Item 04: Sec. 139(2) allows individuals only one 5-yr term (firms get 2x5 yrs), forcing 5-yr cooling-off.',
      },
      {
        id: 'opt-b',
        text: 'Approve Item 04 because Section 139(2) allows two consecutive 5-year terms for both individual Chartered Accountants and multi-partner audit firms.',
      },
      {
        id: 'opt-c',
        text: 'Approve Item 04 subject to Audit Committee waiver and filing Form ADT-1 within 15 days of the 12th AGM after recording reasons in minutes.',
      },
      {
        id: 'opt-d',
        text: 'Approve Engagement Partner Harish Menon for a reduced 3-year extended term provided his total Beta audit fees stay below Rs 25.00 lakh per financial year.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-01', 'EX-02', 'EX-06'],
    weight: 1,
    standardReference: 'Section 139(2), Companies Act, 2013; Rule 5 & Rule 6',
    debriefExplanation:
      'Section 139(2) restricts an individual auditor of a listed/prescribed company to ONE term of 5 consecutive years (whereas an audit firm may serve TWO terms of 5 consecutive years), followed by a 5-year cooling-off period.',
    hints: {
      level1: 'Verify whether Engagement Partner Harish Menon is an individual practitioner or an audit firm.',
      level2: 'Section 139(2) gives firms 2 x 5 years, but individuals get only 1 x 5 years.',
      level3: 'Item 04 violates Section 139(2); Engagement Partner Harish cannot serve FY 2026-27 to 2030-31 and enters 5-year cooling-off.',
    },
  },
  {
    id: 'dec-comp-ratification-cap',
    stage: 'risk-materiality',
    title: 'Omitted AGM Ratification (Section 139(1)) & Audit Ceiling (Section 141(3)(g))',
    context:
      'Gamma Textiles Ltd. omitted annual ratification of M/s Deshmukh & Co. at its 2024 AGM (EX-02). Separately, EX-01 lists Engagement Partner Vikram Deshmukh holding 17 countable company audits plus 3 exempt OPC/Small/< Rs 100 Cr private companies before considering Beta.',
    prompt:
      'What is the accurate legal assessment of Gamma’s AGM notice and Engagement Partner Vikram Deshmukh’s Section 141(3)(g) ceiling?',
    options: [
      {
        id: 'opt-a',
        text: 'Gamma complies (2017 Amendment omitted Sec. 139(1) first proviso ratification); 18 audits (17 + Beta) meet the 20-company cap.',
      },
      {
        id: 'opt-b',
        text: 'Gamma committed a procedural default requiring EGM ratification, and Engagement Partner Vikram exceeds the 20-company limit because all 21 engagements including OPC and Small Companies must be counted.',
      },
      {
        id: 'opt-c',
        text: 'Gamma’s omission is valid only because its turnover is in textiles, whereas Engagement Partner Vikram is disqualified u/s 141(3)(g) once total countable audits cross 15 companies.',
      },
      {
        id: 'opt-d',
        text: 'Annual ratification remains mandatory for listed companies under Rule 5, though Engagement Partner Vikram passes Section 141(3)(g) by transferring 3 audits to his spouse.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-01', 'EX-02'],
    weight: 1,
    standardReference: 'Section 139(1) (Amendment Act, 2017); Section 141(3)(g)',
    debriefExplanation:
      'Annual AGM ratification was omitted by the Companies (Amendment) Act, 2017 (effective 7 May 2018). Under Section 141(3)(g), OPCs, Small Companies, Dormant Companies, and compliant Private Companies with paid-up capital < Rs 100 Cr are excluded, leaving 17 + 1 = 18 countable audits (<= 20 cap).',
    hints: {
      level1: 'Check how the Companies (Amendment) Act, 2017 altered Section 139(1).',
      level2: 'Subtract the 3 excluded OPC/Small/< Rs 100 Cr private companies from Engagement Partner Vikram’s existing 20 engagements.',
      level3: 'Gamma is compliant; 17 + 1 = 18 countable audits stay within the 20-company cap.',
    },
  },
  {
    id: 'dec-comp-indirect-144',
    stage: 'testing',
    title: 'Evaluating Standby Firm Eligibility Across Group Ledgers & KYC (Section 144 & 141(3)(i))',
    context:
      'Under Item 05 of EX-02, Beta plans to nominate M/s Deshmukh & Co. (DEMOFRN123460; signing partner Engagement Partner Vikram Deshmukh) as standby statutory auditor while the firm already audits subsidiary Delta Components Pvt. Ltd. Cross-check EX-03 and EX-05.',
    prompt:
      'After inspecting EX-01, EX-03, and EX-05 together, what statutory impediment affects M/s Deshmukh & Co.?',
    options: [
      {
        id: 'opt-a',
        text: 'D&A FinTech (60% partner-owned) implements SAP FICO for subsidiary Delta (PO-DL-409, Rs 12 L)—indirect Sec. 144 breach causing Sec. 141(3)(i) bar.',
      },
      {
        id: 'opt-b',
        text: 'M/s Deshmukh & Co. is fully eligible because PO-DL-409 was invoiced by an incorporated private company rather than the partnership firm and relates solely to an unlisted subsidiary.',
      },
      {
        id: 'opt-c',
        text: 'The Rs 84.00 lakh CSR disbursement in EX-04 creates a Section 144 disqualification because Beta’s CSR committee did not obtain prior central government approval.',
      },
      {
        id: 'opt-d',
        text: 'M/s Deshmukh & Co. cannot audit Beta solely because Engagement Partner Harish Menon already billed Rs 4.50 lakh for tax audit u/s 44AB during the preceding financial year.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-01', 'EX-03', 'EX-05'],
    weight: 2,
    standardReference: 'Section 144(c) & Explanation; Section 141(3)(i), Companies Act, 2013',
    debriefExplanation:
      'Section 144 bars a statutory auditor from rendering listed services (including design and implementation of any financial information system) directly or indirectly (including via a commonly controlled/partner-owned entity) to the company, its holding company, or its subsidiary company. Breach triggers disqualification under Section 141(3)(i).',
    hints: {
      level1: 'Trace PO-DL-409 (Rs 12.00 L) from EX-03 into Delta’s Board Minutes & Vendor KYC in EX-05.',
      level2: 'Check who owns 60% of D&A FinTech Advisors Pvt. Ltd. and what SAP FICO modules actually deliver.',
      level3: 'Designing financial information systems for subsidiary Delta via a partner-controlled company violates Section 144 and disqualifies u/s 141(3)(i).',
    },
  },
  {
    id: 'dec-comp-confrontation',
    stage: 'confrontation',
    title: 'Audit Committee Pushback — Corporate Veil & Subsidiary Excuse',
    context:
      'In EX-06, Beta Audit Committee Chair R. Subramanian demands clean Section 141 and 144 clearance for M/s Deshmukh & Co., arguing that D&A FinTech is a separate corporate body and Delta is an unlisted subsidiary.',
    dialogue: [
      {
        speaker: 'R. Subramanian',
        role: 'Audit Committee Chair · Beta Industrial Holdings Ltd.',
        statement:
          'D&A FinTech Advisors Pvt. Ltd. is a separate private limited company—not M/s Deshmukh & Co.—and PO-DL-409 is with our unlisted subsidiary Delta, not parent Beta. Clear M/s Deshmukh & Co. for the AGM notice today.',
      },
      {
        speaker: 'Engagement Partner Harish Menon',
        role: 'Outgoing Individual Auditor (cc on thread)',
        statement:
          'Make sure the Audit Committee gets an objective compliance opinion citing exact Companies Act sections so neither the Board nor the firm walks into an invalid appointment.',
      },
    ],
    prompt:
      'What statutory response must the compliance opinion deliver to the Audit Committee?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: Sec. 144 covers indirect services (common control) to company, holding or subsidiary—barring Beta & risking Sec. 141(4) vacation at Delta.',
      },
      {
        id: 'opt-b',
        text: 'Accept the corporate-veil distinction because Section 144 applies only to sole proprietorships and never to incorporated consultancy companies billing subsidiaries.',
      },
      {
        id: 'opt-c',
        text: 'Grant provisional clearance for Beta provided Delta renames PO-DL-409 in its ledger from "IT Workflow" to "General Management Advisory" before the AGM.',
      },
      {
        id: 'opt-d',
        text: 'Recommend waiving Section 144 through a Special Resolution of Beta shareholders at the 12th AGM after full disclosure in the explanatory statement.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['EX-03', 'EX-05', 'EX-06'],
    weight: 2,
    standardReference: 'Section 144 & Explanation; Section 141(3)(i); Section 141(4)',
    debriefExplanation:
      'Neither a separate corporate entity under partner control nor an unlisted subsidiary escapes Section 144. Shareholders cannot waive a statutory disqualification under Section 141(3)(i), and continuing as auditor while disqualified constitutes a casual vacancy obligation under Section 141(4).',
    hints: {
      level1: 'Does the Explanation to Section 144 capture entities controlled by a partner of the audit firm?',
      level2: 'Does Section 144 apply to services rendered to the company’s subsidiary?',
      level3: 'Reject the carve-out; bar Beta acceptance and flag Section 141(4) vacation risk at Delta.',
    },
  },
];

export const COMPANY_AUDIT_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Select at least 3 engagement files below to inspect detailed statutory compliance testing results, then complete the Condition–Criteria–Effect workpapers.',
  minSamplesRecommended: 3,
  sampleItems: [
    {
      id: 'COMP-SAMP-01',
      referenceCode: 'EX-01 / EX-02',
      area: 'Rotation & Ratification',
      description: 'Beta Item 04 Individual Re-Appointment & Gamma 2024 AGM Notice',
      recordedAmountLabel: '5-Yr Term / 17+3 Audits',
      vouchingResult:
        'Engagement Partner Harish completed 5 yrs (FY22–FY26), so Item 04 (2nd 5-yr term) violates Sec 139(2). Gamma’s omitted 2024 AGM ratification complies with Sec 139(1) (2017 Amendment). Engagement Partner Vikram has 17 countable + 3 excluded = 18 audits post-Beta (<= 20 cap).',
      linkedExhibitId: 'EX-01',
      hasException: true,
    },
    {
      id: 'COMP-SAMP-02',
      referenceCode: 'EX-04',
      area: 'CSR & Facilities',
      description: 'Beta FY 2025-26 CSR Spend & Chakan Warehouse Lease Renewal',
      recordedAmountLabel: 'Rs 84.00 L / Rs 38.40 L',
      vouchingResult:
        '2% of Rs 4,200.00 L average net profit = Rs 84.00 L; 100% disbursed (Rs 52.00 L + Rs 32.00 L) cleanly. Chakan lease (Rs 38.40 L/yr) is an unrelated arm’s-length contract.',
      linkedExhibitId: 'EX-04',
      hasException: false,
    },
    {
      id: 'COMP-SAMP-03',
      referenceCode: 'EX-03 / PO-DL-409',
      area: 'Group Fee Ledger',
      description: 'FY 2025-26 Beta Attest Fees & Delta PO-DL-409 Billing',
      recordedAmountLabel: 'Rs 25.00 L / Rs 12.00 L',
      vouchingResult:
        'Beta fees (18.00 + 4.50 + 2.50 = Rs 25.00 L) cover permissible statutory, tax audit, and GST certification. PO-DL-409 (Rs 12.00 L, 32.43% of Rs 37.00 L total) was billed by D&A FinTech Advisors Pvt. Ltd. to subsidiary Delta.',
      linkedExhibitId: 'EX-03',
      hasException: true,
    },
    {
      id: 'COMP-SAMP-04',
      referenceCode: 'EX-05',
      area: 'Subsidiary KYC & Scope',
      description: 'Delta Components Board Extract, MGT-7 Ownership & SOW PO-DL-409',
      recordedAmountLabel: '60% Equity / SAP FICO',
      vouchingResult:
        'Engagement Partner Vikram Deshmukh holds 60,000 of 1,00,000 shares (60%) and directorship in D&A FinTech Advisors (same Mumbai suite as M/s Deshmukh & Co.), and PO-DL-409 implements SAP FICO GL/sub-ledger reporting modules.',
      linkedExhibitId: 'EX-05',
      hasException: true,
    },
  ],
  findingSlots: [
    {
      id: 'find-comp-rotation-cap',
      title: 'WP-COMP-1 · Section 139(2) Rotation & Section 139(1) / 141(3)(g) Compliance',
      prompt:
        'Document Beta’s proposed individual re-appointment defect alongside Gamma’s AGM ratification check and Engagement Partner Vikram’s ceiling count.',
      conditionPlaceholder: 'State Engagement Partner Harish’s completed term, Gamma’s 2024 AGM notice, and 17+1 count...',
      criteriaPlaceholder: 'Cite Sec 139(2), Sec 139(1) (2017 Amendment), and Sec 141(3)(g)...',
      effectPlaceholder: 'State invalidity of Item 04 and valid status of Gamma & 18-audit count...',
      modelCondition:
        'Beta Item 04 proposes a 2nd 5-year term for individual auditor Engagement Partner Harish Menon after FY 2021-22..2025-26; Gamma omitted annual AGM ratification in 2024; Engagement Partner Vikram holds 17 countable + 3 excluded existing audits.',
      modelCriteria:
        'Sec 139(2) limits individuals to 1 term of 5 years + 5-year cooling-off; Companies (Amendment) Act, 2017 omitted annual Sec 139(1) ratification; Sec 141(3)(g) caps countable audits at 20.',
      modelEffect:
        'Beta must drop Item 04 and rotate to an eligible firm; Gamma has zero default; Engagement Partner Vikram clears the numerical 20-company cap (18 <= 20) before independence checks.',
    },
    {
      id: 'find-comp-indirect-144',
      title: 'WP-COMP-2 · Indirect Section 144 Breach & Section 141(3)(i) Disqualification',
      prompt:
        'Document the cross-exhibit link between EX-03 and EX-05 affecting M/s Deshmukh & Co.’s subsidiary engagement and parent nomination.',
      conditionPlaceholder: 'Link PO-DL-409 (Rs 12.00 L), D&A FinTech shareholding (60%), and SAP FICO deliverables...',
      criteriaPlaceholder: 'Cite Section 144(c) & Explanation (directly/indirectly + subsidiary) and Sec 141(3)(i)/(4)...',
      effectPlaceholder: 'State disqualification impact on Beta nomination and existing Delta appointment...',
      modelCondition:
        'D&A FinTech Advisors Pvt. Ltd. (60% owned and co-managed by Engagement Partner Vikram Deshmukh) billed Rs 12.00 L to wholly owned subsidiary Delta under PO-DL-409 to configure SAP FICO GL, sub-ledger, and trial-balance reporting modules.',
      modelCriteria:
        'Section 144 prohibits designing and implementing any financial information system directly or indirectly (including through an entity under common control/significant influence) for the company, its holding company, or subsidiary; Section 141(3)(i) & 141(4) trigger disqualification and vacation.',
      modelEffect:
        'M/s Deshmukh & Co. is ineligible to accept Beta’s appointment and faces statutory disqualification/vacation u/s 141(4) at subsidiary Delta unless cured as law permits (or must resign/vacate immediately).',
    },
  ],
};
