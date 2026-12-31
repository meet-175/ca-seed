import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  WrittenQuestion,
} from '../types';

export const COMPANY_AUDIT_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wr-comp-compliance-opinion',
    title: 'Statutory Audit Compliance Opinion to Beta’s Audit Committee',
    prompt:
      'Draft a formal Statutory Compliance Opinion addressed to the Audit Committee of Beta Industrial Holdings Ltd. evaluating: (1) Item 04 re-appointment of individual auditor Engagement Partner Harish Menon u/s 139(2); (2) Gamma Textiles Ltd.’s omitted 2024 AGM ratification u/s 139(1); (3) Engagement Partner Vikram Deshmukh’s Section 141(3)(g) audit ceiling (17 countable + 3 excluded); and (4) Item 05 standby nomination of M/s Deshmukh & Co. in light of PO-DL-409 (Rs 12.00 L / 32.43% share) and Audit Committee pushback u/s 144, 141(3)(i), and 141(4).',
    guidanceNote:
      'Use crisp CA statutory advisory style with explicit section references, quantified figures, clear rejection of corporate-veil/subsidiary excuses, and actionable board steps.',
    recommendedWords: '260–380 words',
    minWordCount: 182,
    modelAnswer: [
      'COMPLIANCE OPINION — TO: AUDIT COMMITTEE, BETA INDUSTRIAL HOLDINGS LTD. | DATE: 12 APRIL 2026 | SUBJECT: STATUTORY AUDITOR ROTATION (SEC. 139), CEILING CHECK (SEC. 141(3)(g)) & SECTION 144 / 141(3)(i) ELIGIBILITY REVIEW',
      '1. Engagement Partner Harish Menon Re-Appointment (Item 04 — Violation of Section 139(2)): Engagement Partner Harish Menon, an individual practicing Chartered Accountant, completes 5 consecutive years (FY 2021-22 to FY 2025-26) at listed Beta Industrial Holdings Ltd. Under Section 139(2) read with Rule 5, an individual auditor may serve only ONE term of 5 consecutive years (two terms apply solely to audit firms), leaving 0 remaining years and triggering a mandatory 5-year cooling-off period. Item 04 must be withdrawn before the 12th AGM notice.',
      '2. AGM Ratification & Section 141(3)(g) Limit (Compliant): On peer Gamma Textiles Ltd., omitting annual ratification at the 2024 AGM is valid because the Companies (Amendment) Act, 2017 omitted the first proviso to Section 139(1). On Engagement Partner Vikram Deshmukh’s numerical audit cap, excluding 3 exempt engagements (1 OPC, 1 Small Company, 1 compliant Private Company < Rs 100 Cr), his 17 countable audits plus Beta equal 18 countable audits—within the 20-company per-partner cap under Section 141(3)(g). Permissible attest fees at Beta total Rs 25.00 lakh (18.00 + 4.50 + 2.50 L).',
      '3. Disqualification of M/s Deshmukh & Co. (Section 144 read with Section 141(3)(i) & 141(4)): Cross-checking EX-03 and EX-05 reveals D&A FinTech Advisors Pvt. Ltd. (60% owned and co-managed by Engagement Partner Vikram Deshmukh at the firm’s Mumbai suite) billed Rs 12.00 lakh (32.43% of the Rs 37.00 L group ledger) under PO-DL-409 to design and implement SAP FICO financial reporting modules for wholly owned subsidiary Delta Components Pvt. Ltd.',
      '4. Rejection of Audit Committee Pushback & Action Plan: Under Section 144(c) and its Explanation, "design and implementation of any financial information system" is barred whether rendered directly or indirectly (including via a commonly controlled entity) to the company, its holding company, or its subsidiary. Neither separate incorporation nor subsidiary status cures the breach. M/s Deshmukh & Co. is disqualified under Section 141(3)(i) from accepting Beta’s audit and must vacate office at Delta under Section 141(4); Beta should invite an independent audit firm free of Section 144 conflicts (note: Beta’s Rs 84.00 L CSR spend is clean).',
    ],
    keyTerms: [
      { term: 'Section 139(2)', aliases: ['139(2)', 'one term', 'cooling-off'], rubricPointId: 'rub-comp-rotation', minOccurrences: 1 },
      { term: 'Section 139(1)', aliases: ['139(1)', '2017', 'ratification'], rubricPointId: 'rub-comp-rotation', minOccurrences: 1 },
      { term: 'Section 141(3)(g)', aliases: ['141(3)(g)', '18', '20'], rubricPointId: 'rub-comp-ceiling', minOccurrences: 1 },
      { term: 'Section 144', aliases: ['144(c)', 'financial information system', 'SAP FICO'], rubricPointId: 'rub-comp-144', minOccurrences: 1 },
      { term: 'Section 141(3)(i)', aliases: ['141(3)(i)', 'disqualified'], rubricPointId: 'rub-comp-144', minOccurrences: 1 },
      { term: 'Section 141(4)', aliases: ['141(4)', 'vacate', 'casual vacancy'], rubricPointId: 'rub-comp-remedy', minOccurrences: 1 },
      { term: 'indirectly', aliases: ['60%', 'D&A FinTech', 'subsidiary'], rubricPointId: 'rub-comp-144', minOccurrences: 1 },
      { term: '32.43', aliases: ['12.00', 'PO-DL-409'], rubricPointId: 'rub-comp-144', minOccurrences: 1 },
      { term: '25.00', aliases: ['18.00', 'permissible'], rubricPointId: 'rub-comp-ceiling', minOccurrences: 1 },
      { term: 'Delta Components', aliases: ['Beta Industrial'], rubricPointId: 'rub-comp-144', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'rub-comp-rotation',
        criterion: 'Section 139(2) Individual vs. Firm Rotation & 139(1) Ratification Analysis',
        detail:
          'Correctly bars Engagement Partner Harish’s 2nd 5-year term (individual 1x5 rule + 5-yr cooling-off) and confirms Gamma’s omitted AGM ratification is valid post-2017 Amendment.',
        maxPoints: 6,
      },
      {
        id: 'rub-comp-ceiling',
        criterion: 'Section 141(3)(g) Audit Ceiling & Permissible Fee Quantification',
        detail:
          'Accurately computes 17 + 1 = 18 countable audits (excluding 3 exempt entities) within 20 cap and verifies Rs 25.00 L permissible attest fees.',
        maxPoints: 5,
      },
      {
        id: 'rub-comp-144',
        criterion: 'Indirect Section 144 Breach via Related Entity & Subsidiary (EX-03 + EX-05)',
        detail:
          'Links Engagement Partner Vikram’s 60% interest in D&A FinTech and PO-DL-409 SAP FICO scope (Rs 12.00 L / 32.43%) to subsidiary Delta, triggering Section 144(c) & Section 141(3)(i).',
        maxPoints: 8,
      },
      {
        id: 'rub-comp-remedy',
        criterion: 'Rejection of Corporate-Veil Pushback & Section 141(4) Action Steps',
        detail:
          'Rejects Audit Committee Chair’s separate-entity/subsidiary arguments, blocks Beta nomination, and flags Section 141(4) vacation of office at Delta.',
        maxPoints: 6,
      },
    ],
    hints: {
      level1:
        'Organize the Compliance Opinion across four numbered headings matching Rotation, Ratification/Ceiling, Indirect Section 144 Disqualification, and Board Action.',
      level2:
        'Quote exact statutory sections (139(2), 139(1), 141(3)(g), 144, 141(3)(i), 141(4)) and figures (Rs 25.00 L, Rs 12.00 L, 32.43%, 18/20 audits).',
      level3:
        'Explicitly refute R. Subramanian’s two arguments using Section 144’s "directly or indirectly" Explanation and extension to holding/subsidiary companies.',
    },
  },
];

export const COMPANY_AUDIT_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-comp-rotation',
    title: 'Violation of Section 139(2) Individual Rotation Cap (Beta Item 04)',
    summary:
      'Beta Board proposed a 2nd consecutive 5-year term for individual practitioner Engagement Partner Harish Menon (FY 2026-27 to FY 2030-31); Section 139(2) caps individuals at ONE 5-year term followed by 5-year cooling-off.',
    provingExhibitIds: ['EX-01', 'EX-02', 'EX-06'],
    standardReference: 'Section 139(2), Companies Act, 2013; Rule 5 & Rule 6',
    detectionDecisionIds: ['dec-comp-rotation'],
    detectionCalculationIds: ['calc-comp-harish-remaining'],
    detectionSampleIds: ['COMP-SAMP-01'],
  },
  {
    id: 'iss-comp-ratification-cap',
    title: 'Post-2017 Omitted AGM Ratification & Section 141(3)(g) 18/20 Check',
    summary:
      'Gamma Textiles Ltd. lawfully omitted annual AGM ratification in 2024 under the Companies (Amendment) Act, 2017, and Engagement Partner Vikram Deshmukh’s 17 countable + Beta = 18 audits fit within the 20-company ceiling.',
    provingExhibitIds: ['EX-01', 'EX-02'],
    standardReference: 'Section 139(1) (2017 Amendment); Section 141(3)(g)',
    detectionDecisionIds: ['dec-comp-ratification-cap'],
    detectionCalculationIds: ['calc-comp-141-3-g-audits'],
    detectionSampleIds: ['COMP-SAMP-01'],
  },
  {
    id: 'iss-comp-permissible-vs-csr',
    title: 'Fee Reconciliation (Rs 25.00 L Attest) & Clean CSR/Lease Separation',
    summary:
      'Beta’s Rs 25.00 L fee to Engagement Partner Harish covers permissible statutory, tax audit u/s 44AB, and GST certification; Beta’s Rs 84.00 L CSR spend and Rs 38.40 L lease renewal in EX-04 are clean distractors.',
    provingExhibitIds: ['EX-03', 'EX-04'],
    standardReference: 'Section 144; Section 135(5)',
    detectionCalculationIds: ['calc-comp-permissible-fees'],
  },
  {
    id: 'iss-comp-hidden-indirect-144',
    title: 'Hidden Two-Document Issue: Indirect Prohibited Service via Related Entity (EX-03 + EX-05)',
    summary:
      'EX-03 masks PO-DL-409 (Rs 12.00 L / 32.43% of group ledger) as "IT Workflow Review" by D&A FinTech Advisors Pvt. Ltd.; cross-checking EX-05 exposes Engagement Partner Vikram Deshmukh’s 60% equity/directorship and SAP FICO financial system implementation at subsidiary Delta—violating Section 144 and triggering Section 141(3)(i) & 141(4).',
    provingExhibitIds: ['EX-03', 'EX-05', 'EX-06'],
    standardReference: 'Section 144(c) & Explanation; Section 141(3)(i); Section 141(4)',
    detectionDecisionIds: ['dec-comp-indirect-144', 'dec-comp-confrontation'],
    detectionCalculationIds: ['calc-comp-indirect-fee-share'],
    detectionRequiredExhibitIds: ['EX-03', 'EX-05'],
    detectionSampleIds: ['COMP-SAMP-03', 'COMP-SAMP-04'],
  },
];

export const COMPANY_AUDIT_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fq-comp-1',
    question:
      'Why is Beta’s proposed re-appointment of individual auditor Engagement Partner Harish Menon invalid under Section 139(2), whereas Gamma Textiles Ltd.’s omission of annual ratification at its 2024 AGM is valid?',
    standardReference: 'Section 139(1) (Companies (Amendment) Act, 2017) & Section 139(2)',
    suggestedAnswer:
      'Section 139(2) allows an individual practicing CA only one consecutive 5-year term in a listed company (two 5-year terms apply exclusively to audit firms), followed by a 5-year cooling-off period; thus Engagement Partner Harish cannot serve FY 2026-27 to 2030-31. Conversely, the Companies (Amendment) Act, 2017 omitted the first proviso to Section 139(1), eliminating mandatory annual AGM ratification during an approved 5-year tenure.',
  },
  {
    id: 'fq-comp-2',
    question:
      'Audit Committee Chair R. Subramanian contends that Section 144 does not bar M/s Deshmukh & Co. because D&A FinTech Advisors Pvt. Ltd. is a separate company and Delta Components Pvt. Ltd. is an unlisted subsidiary. Evaluate this contention.',
    standardReference: 'Section 144 & Explanation; Section 141(3)(i); Section 141(4)',
    suggestedAnswer:
      'Both arguments fail under the plain text of Section 144. First, Section 144 prohibits listed non-audit services (including design and implementation of financial information systems such as SAP FICO) whether rendered directly or indirectly—where the Explanation covers any entity controlled by or under common control/significant influence of the firm or any partner (here Engagement Partner Vikram holds 60% and directorship). Second, Section 144 explicitly covers services rendered to the company, its holding company, or its subsidiary company. Consequently, M/s Deshmukh & Co. faces Section 141(3)(i) disqualification and Section 141(4) vacation of office.',
  },
  {
    id: 'fq-comp-3',
    question:
      'Explain how Engagement Partner Vikram Deshmukh’s 20 existing audit appointments (including 1 OPC, 1 Small Company, and 1 compliant Private Company < Rs 100 Cr paid-up capital) are tested under Section 141(3)(g) before adding Beta Industrial Holdings Ltd.',
    standardReference: 'Section 141(3)(g), Companies Act, 2013 & MCA Exemption Notification',
    suggestedAnswer:
      'Under Section 141(3)(g), a partner may hold statutory audits of up to 20 companies, excluding One Person Companies, Dormant Companies, Small Companies, and Private Companies having paid-up share capital below Rs 100 crore that have not defaulted in filing financial statements (Sec 137) or annual returns (Sec 92). Subtracting these 3 excluded engagements leaves 17 countable companies (4 listed + 6 unlisted public + 7 private >= Rs 100 Cr); adding Beta yields 18 countable audits (within 20), though the firm still fails eligibility under Section 144 / 141(3)(i).',
  },
];
