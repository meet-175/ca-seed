import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  WrittenQuestion,
} from '../types';

export const ETHICS_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wr-eth-opinion',
    title: 'Professional Ethics & Independence Compliance Memorandum',
    prompt:
      'Draft a formal Ethics & Independence Compliance Memorandum addressed to the Managing Partner of M/s Kulkarni & Associates evaluating: (1) the Rs 6.00 lakh tax appeal contingent fee and Rs 1.00 lakh ERP vendor commission (EX-01); (2) the omitted prior written communication to CA S. Iyer and website banner claims (EX-02); (3) Section 141(3)(d)(i)/(ii) equity and indebtedness excesses (EX-03); and (4) the SKU-margin confidentiality breach and required SA 220 remediation (EX-05).',
    guidanceNote:
      'Cite exact CA Act, 1949 Schedules/Clauses and Companies Act sections, quote exact rupee excesses, and specify corrective steps.',
    recommendedWords: '240–360 words',
    minWordCount: 180,
    modelAnswer: [
      'ETHICS & INDEPENDENCE COMPLIANCE MEMORANDUM — TO: MANAGING PARTNER, M/S KULKARNI & ASSOCIATES | SUBJECT: SURYA PRECISION ENGINEERING LTD. ACCEPTANCE & CONDUCT REVIEW',
      '1. Prohibited Contingent Fee & Vendor Commission (EX-01): The proposed 10% success fee on the Rs 60.00 lakh tax appeal (Rs 6.00 lakh) is strictly prohibited under Clause 10 of Part I of the First Schedule to the Chartered Accountants Act, 1949, as fees cannot depend on findings or appeal outcomes. Equally, accepting an undisclosed 2.5% referral commission from ApexERP Solutions Pvt. Ltd. (Rs 1.00 lakh on Rs 40.00 lakh) breaches First Schedule Part I Clauses 2 and 3. Both proposals must be rejected in writing immediately.',
      '2. Omitted Written Communication & Website Solicitation (EX-02): Signing the consent letter based solely on a phone call with management without prior written communication to outgoing auditor CA S. Iyer violates Clause 8 of Part I of the First Schedule. Furthermore, the firm’s website banner claiming "India’s #1 Firm" with guaranteed tax outcomes, discounts, client names without consent, and an auto-populating WhatsApp popup breaches Clauses 6 and 7 and ICAI Website Guidelines ("pull" model only).',
      '3. Section 141(3)(d) Independence Disqualifications (EX-03): Brother Rohan Kulkarni holds equity shares of Rs 1,45,000 face value, exceeding the Rs 1,00,000 relative limit by Rs 45,000 under Section 141(3)(d)(i) read with Rule 10 (60-day corrective window applies for relative holdings). Partner CA A. Joshi’s spouse Meera Joshi owes Rs 6,20,000, exceeding the Rs 5,00,000 indebtedness threshold by Rs 1,20,000 under Section 141(3)(d)(ii), immediately disqualifying the firm.',
      '4. Confidentiality Breach & Remedial Action (EX-05): Transmitting Surya Precision’s unredacted SKU margins to an external competitor employee without written client consent or legal duty breaches Clause 1 of Part I of the Second Schedule. The firm must decline appointment until Section 141(3)(d) breaches are cured, remove non-compliant website copy, notify the Audit Committee promptly, contain external copies, initiate disciplinary review under SQC 1 / SA 220, and enforce outbound DLP approvals.',
    ],
    keyTerms: [
      { term: 'Clause 10', aliases: ['contingent fee', '6.00', 'First Schedule'], rubricPointId: 'rub-eth-fees', minOccurrences: 1 },
      { term: 'commission', aliases: ['1.00', 'Clause 2', 'Clause 3'], rubricPointId: 'rub-eth-fees', minOccurrences: 1 },
      { term: 'Clause 8', aliases: ['written communication', 'CA S. Iyer', 'outgoing auditor'], rubricPointId: 'rub-eth-noc-web', minOccurrences: 1 },
      { term: 'Clause 6', aliases: ['Clause 7', 'pull', 'website'], rubricPointId: 'rub-eth-noc-web', minOccurrences: 1 },
      { term: 'Section 141(3)(d)', aliases: ['141(3)(d)', '45,000', '1,20,000'], rubricPointId: 'rub-eth-141d', minOccurrences: 1 },
      { term: '60-day', aliases: ['60 day', 'indebtedness', 'disqualified'], rubricPointId: 'rub-eth-141d', minOccurrences: 1 },
      { term: 'Clause 1', aliases: ['confidentiality', 'consent', 'SKU'], rubricPointId: 'rub-eth-conf', minOccurrences: 1 },
      { term: 'SA 220', aliases: ['SQC 1', 'DLP', 'Audit Committee'], rubricPointId: 'rub-eth-conf', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'rub-eth-fees',
        criterion: 'Contingent Fee (Rs 6.00 L) & Vendor Commission (Rs 1.00 L) Analysis',
        detail: 'Correctly rejects both offers citing First Schedule Part I Clause 10 and First Schedule Part I Clauses 2 & 3.',
        maxPoints: 6,
      },
      {
        id: 'rub-eth-noc-web',
        criterion: 'Prior Written Communication (Clause 8) & Website Rules (Clauses 6 & 7)',
        detail: 'Flags missing written notice to CA S. Iyer and superlative popup website banner violations against ICAI pull-model rules.',
        maxPoints: 6,
      },
      {
        id: 'rub-eth-141d',
        criterion: 'Section 141(3)(d)(i) & (ii) Thresholds & Quantified Excesses',
        detail: 'Quantifies Rs 45,000 relative equity excess (60-day window) and Rs 1,20,000 spouse loan excess causing immediate disqualification.',
        maxPoints: 7,
      },
      {
        id: 'rub-eth-conf',
        criterion: 'Confidentiality Breach (Second Schedule Clause 1) & SA 220 Remediation',
        detail: 'Documents unauthorized margin transmission without consent/legal duty and recommends immediate client notice, containment, and DLP controls.',
        maxPoints: 6,
      },
    ],
    hints: {
      level1: 'Structure your memo into 4 numbered sections matching EX-01, EX-02, EX-03, and EX-05.',
      level2: 'Include exact rupee values (Rs 6.00 L, Rs 1.00 L, Rs 45,000, Rs 1,20,000) and exact CA Act clause numbers.',
      level3: 'Specify concrete remedies: decline acceptance, remove website banner, notify Audit Committee, and tighten SA 220 DLP supervision.',
    },
  },
];

export const ETHICS_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-eth-fees',
    title: 'Prohibited Contingent Fee & Undisclosed Vendor Commission (EX-01)',
    summary:
      'Rs 6.00 L (10%) tax appeal success fee violates First Schedule Part I Clause 10; Rs 1.00 L (2.5%) ERP referral commission violates First Schedule Part I Clauses 2 & 3.',
    provingExhibitIds: ['EX-01'],
    standardReference: 'CA Act, 1949: First Schedule Part I Clause 10; First Schedule Part I Clauses 2 & 3',
    detectionDecisionIds: ['dec-eth-contingent'],
    detectionCalculationIds: ['calc-eth-contingent-fee', 'calc-eth-vendor-commission'],
    detectionSampleIds: ['ETH-SAMP-01'],
  },
  {
    id: 'iss-eth-noc-web',
    title: 'Omitted Written Communication (Clause 8) & Website Violations (Clauses 6 & 7)',
    summary:
      'Consent signed without prior written communication to CA S. Iyer and promotional website running discounts, guarantees, client names, and push popups.',
    provingExhibitIds: ['EX-02'],
    standardReference: 'CA Act, 1949: First Schedule Part I Clauses 6, 7 & 8',
    detectionDecisionIds: ['dec-eth-noc-website'],
    detectionSampleIds: ['ETH-SAMP-02'],
  },
  {
    id: 'iss-eth-141d',
    title: 'Section 141(3)(d)(i)/(ii) Shareholding & Indebtedness Disqualification',
    summary:
      'Brother exceeds Rs 1,00,000 face value limit by Rs 45,000; spouse exceeds Rs 5,00,000 indebtedness cap by Rs 1,20,000.',
    provingExhibitIds: ['EX-03'],
    standardReference: 'Section 141(3)(d)(i) & (ii), Companies Act, 2013 read with Rule 10',
    detectionDecisionIds: ['dec-eth-sec141-rel'],
    detectionCalculationIds: ['calc-eth-relative-excess', 'calc-eth-indebtedness-excess'],
    detectionSampleIds: ['ETH-SAMP-03'],
  },
  {
    id: 'iss-eth-conf',
    title: 'Unauthorized Disclosure of Confidential Margin Data (EX-05)',
    summary:
      'Articled assistant sent unredacted SKU profit margins to an external competitor employee without client consent or legal duty.',
    provingExhibitIds: ['EX-05'],
    standardReference: 'CA Act, 1949: Second Schedule Part I Clause 1; SQC 1 & SA 220',
    detectionDecisionIds: ['dec-eth-confidentiality'],
  },
];

export const ETHICS_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fq-eth-1',
    question: 'Why does an informal telephone conversation with the CFO never satisfy Clause 8 of Part I of the First Schedule?',
    standardReference: 'CA Act, 1949: First Schedule Part I Clause 8',
    suggestedAnswer:
      'Clause 8 mandates prior written communication directly with the previous Chartered Accountant so the incoming auditor receives positive evidence of professional or fee objections (such as unpaid undisputed fees) before accepting office.',
  },
  {
    id: 'fq-eth-2',
    question: 'How does the 60-day corrective rule differ between relative equity holding and spouse indebtedness under Section 141(3)(d)?',
    standardReference: 'Section 141(3)(d)(i) & (ii) read with Rule 10',
    suggestedAnswer:
      'Under Rule 10, a relative may acquire securities up to Rs 1,00,000 face value, and if exceeded the auditor must take corrective action within 60 days to maintain the cap. By contrast, indebtedness exceeding Rs 5,00,000 triggers immediate statutory disqualification under Section 141(3)(d)(ii).',
  },
];
