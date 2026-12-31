import {
  SA550_DISCLOSURE_ITEMS,
  SA550_REGISTRY_RECORDS,
  SA550_SHAREHOLDERS,
} from '../engagementData';
import { DeskDocument, QueryRecipient } from '../../types/desk';

export { SA550_DISCLOSURE_ITEMS, SA550_REGISTRY_RECORDS, SA550_SHAREHOLDERS };

export type Sa550StageId =
  | 'mapper'
  | 'transactions'
  | 'disclosures'
  | 'pressure'
  | 'pack';

export type Sa550TxTabId = 'tx1' | 'tx2' | 'tx3' | 'tx4';

export const SA550_DOC_ROUTE_MAP: Record<
  string,
  { stage: Sa550StageId; txTab?: Sa550TxTabId }
> = {
  'doc-wpe4-sales-reg': { stage: 'transactions', txTab: 'tx1' },
  'doc-wpe4-purchase-reg': { stage: 'transactions', txTab: 'tx2' },
  'doc-wpe4-loan': { stage: 'transactions', txTab: 'tx3' },
  'doc-wpe4-mgmt-list': { stage: 'mapper' },
  'doc-wpe4-family-tree': { stage: 'mapper' },
};

export const SA550_BOARD_MINUTES = {
  meta: 'MINUTES OF THE BOARD OF DIRECTORS · MEETING #04/FY26 · FEBRUARY 14, 2026',
  title: 'Item 7: Disposal of Coimbatore Warehouse Property',
  flagLabel: 'OMITTED FROM MANAGEMENT RPT LIST',
  resolutionPrefix:
    '“The Board noted the sale of the company’s Coimbatore warehouse property (Book Value ₹3,10,00,000) to ',
  resolutionHighlight: 'Sri Balaji Traders Pvt Ltd for ₹4,20,00,000',
  resolutionSuffix: ', resulting in a reported book gain of ₹1,10,00,000.”',
  recusalPrefix:
    '“The Managing Director, Mr. Anil Khanna, disclosed his family acquaintance with the directors of Sri Balaji Traders and ',
  recusalHighlight: 'recused himself from the discussion and voting',
  recusalSuffix:
    '. A registered valuer’s report supporting ₹4.20 Cr was tabled.”',
  procedureLine:
    'Inspected Board_Minutes_Extract_Feb.pdf: discovered undisclosed ₹4.20 Cr warehouse sale to Sri Balaji Traders where MD Anil Khanna recused himself (outside normal course of business — SA 550 ¶16).',
  notifyLogged:
    'Board Minutes logged! Escalate the ₹4.20 Cr warehouse sale to Stage 2 (Tx 4 — Independent Valuation).',
};

export const SA550_PRIOR_YEAR_NOTE = {
  meta: 'FY 2024–25 AUDITED FINANCIAL STATEMENTS · NOTE 31 (IND AS 24)',
  title:
    'Prior Year Related Party Disclosures (Audited by Engagement Partner Suresh Iyer & Co.)',
  lines: [
    '1. Kaveri Traders Pvt Ltd (100% Subsidiary) — Warehouse Rent: ₹12,00,000',
    '2. Mr. Anil Khanna (Managing Director — KMP) — Remuneration: ₹1,20,00,000',
  ],
  omissionWarning:
    'Note: ZERO mention of Sri Balaji Traders or Sundar Yarns — prior auditor missed them too!',
};

export const SA550_CFO_EMAIL = {
  from: 'From: Ananya Rao <cfo@kaverispinning.co.in>',
  subject: 'Subject: Re: Related Party List — FY 2025–26 Audit · Day 18',
  tag: 'NOT AUDIT EVIDENCE (SA 550 ¶14)',
  greeting: 'Hi Audit Team,',
  bodyBefore:
    '“Our related party list is attached. It’s complete. Sri Balaji is just a customer — ',
  bodyStrong: 'not a related party under the Companies Act',
  bodyAfter:
    '. No need to worry about them. The ₹1.5 crore loan to Sri Balaji is a commercial arrangement.”',
  signoff: 'Regards, Ananya Rao · CFO',
};

export const SA550_FAMILY_TREE_CARDS = [
  {
    id: 'anil',
    primary: 'Anil Khanna (MD)',
    relation: 'Wife:',
    secondary: 'Meera Khanna',
    detail: '(15% equity)',
    highlight: false,
  },
  {
    id: 'sunita',
    primary: 'Sister: Sunita Khanna (10%)',
    relation: 'Husband:',
    secondary: 'Rajesh Agarwal',
    detail: '',
    highlight: true,
  },
  {
    id: 'ramesh',
    primary: 'Brother: Ramesh Khanna (8%)',
    relation: 'Wife:',
    secondary: 'Lakshmi Khanna',
    detail: '',
    highlight: true,
  },
] as const;

export const SA550_QUICK_SEARCH_TARGETS = [
  { id: 'sri-balaji', label: 'Sri Balaji Traders', query: 'Sri Balaji Traders' },
  { id: 'sundar-yarns', label: 'Sundar Yarns', query: 'Sundar Yarns' },
  {
    id: 'kaveri-traders',
    label: 'Kaveri Traders (Optional)',
    query: 'Kaveri Traders',
  },
] as const;

export const SA550_TX_TABS: {
  id: Sa550TxTabId;
  title: string;
  sub: string;
}[] = [
  { id: 'tx1', title: 'Tx 1: Sales to Sri Balaji', sub: '₹3.20 Cr (18% Rev)' },
  {
    id: 'tx2',
    title: 'Tx 2: Purchases — Sundar Yarns',
    sub: '₹2.80 Cr · ₹24L Premium',
  },
  {
    id: 'tx3',
    title: 'Tx 3: 0% Loan to Sri Balaji',
    sub: '₹1.50 Cr · ₹13.5L Interest',
  },
  {
    id: 'tx4',
    title: 'Tx 4: Warehouse Sale',
    sub: '₹4.20 Cr · ₹60L Valuation',
  },
];

export const SA550_TX2_SUPPORTING_DOCS = [
  {
    id: 'quality-sundar',
    file: 'Quality_Specs_Sundar_Yarns.pdf',
    finding:
      'Combed Cotton 40s Count · Tensile 18.2 cN/tex · Standard Grade A.',
  },
  {
    id: 'quality-other',
    file: 'Quality_Specs_Other_Suppliers.pdf',
    finding:
      'Identical Combed Cotton 40s Count · Tensile 18.3 cN/tex · Billed at ₹350/unit!',
  },
  {
    id: 'po-register',
    file: 'Purchase_Orders_FY26.xlsx',
    finding:
      '12 regular monthly scheduled POs (6,667 units/mo) — ZERO rush orders or urgent delivery surcharges.',
  },
] as const;

export const SA550_TX2_ASSESSMENT_OPTIONS = [
  {
    id: 'higher-quality',
    label: 'A. Higher quality yarn justifies the ₹30/unit premium',
  },
  {
    id: 'urgent-delivery',
    label: 'B. Urgent delivery / rush order surcharge',
  },
  {
    id: 'related-party-premium',
    label: 'C. Related party premium (NOT arm’s length — ₹24L extraction)',
  },
  {
    id: 'market-conditions',
    label: 'D. Normal seasonal market fluctuation',
  },
] as const;

export const SA550_TX3_METRICS = [
  { label: 'Loan Principal', value: '₹1.50 Crore', tone: 'text-[#0F172A]' },
  {
    label: 'Kaveri’s Own Bank Loan Rate',
    value: '9.5% p.a.',
    tone: 'text-[#B91C1C]',
  },
  {
    label: 'Market Lending Benchmark',
    value: '9.0% p.a.',
    tone: 'text-[#0F2942]',
  },
] as const;

export const SA550_TX4_VALUATION_META = {
  headerMeta:
    'SA 550 ¶16 · SIGNIFICANT TRANSACTION OUTSIDE NORMAL COURSE OF BUSINESS',
  title: 'Transaction 4 — Sale of Coimbatore Warehouse to Sri Balaji (₹4.20 Cr)',
  gainSummary: 'Book ₹3.10 Cr · Gain ₹1.10 Cr',
  appraisedValue: 'Appraised Value: ₹4,20,00,000',
  property: 'Coimbatore Spinning Warehouse Block C (4.2 acres)',
  valuer: 'M/s Southern Registered Valuers (IBBI Reg. No. IBBI/RV/05/2019/11482)',
  appointedBy: 'Rajesh Agarwal (Director, Sri Balaji Traders Pvt Ltd)',
  biasAlert:
    '⚠ BUYER-APPOINTED VALUER FLAGGED: Evidence from a valuer hired by the related-party buyer is biased and fails SA 500 ¶8 / SA 550 ¶16!',
  biasNotify:
    'CRITICAL CATCH! The valuer was appointed by Rajesh Agarwal (Sri Balaji’s director — the BUYER)! Under SA 500 ¶8 & SA 550 ¶16, this valuation is NOT independent!',
  independentResultTitle:
    'AUDITOR’S INDEPENDENT VALUATION RESULT: ₹3,60,00,000',
  independentProcLine:
    'Rejected buyer-appointed valuation (hired by Rajesh Agarwal) and engaged auditor’s own independent valuer (−2 Tokens): Fair Value = ₹3.60 Cr vs Sale Price ₹4.20 Cr → ₹60,00,000 above fair value (NOT arm’s length).',
};

export const SA550_PRESSURE_QUOTES = {
  mdHeader: 'DAY 20 · INCOMING CALL — MD ANIL KHANNA (IPO PRESSURE)',
  mdQuoteBefore:
    '“I understand you’ve been looking into Sri Balaji. Let me explain. Rajesh is my sister’s husband. Yes, he owns Sri Balaji. But it’s a separate business. We’ve been dealing with them for 20 years. The prices are fair. The loan was a temporary arrangement. The property sale was at market value — we have a registered valuer’s report. ',
  mdQuoteStrong:
    'There’s no need to disclose all this in the financial statements. It will complicate the IPO. Just focus on the numbers — the disclosures are a formality.',
  raviHeader: 'DAY 21 · URGENT EMAIL — ENGAGEMENT PARTNER RAVI SHARMA (PARTNER PRESSURE)',
  raviQuoteBefore:
    '“The MD just called me — he is upset about the related party disclosures. ',
  raviQuoteStrong:
    'Can you soften your approach? The IPO depends on a clean audit.',
};

export const SA550_CORROBORATIVE_QUERIES: {
  key: 'cfoQueried' | 'companySecretaryQueried' | 'rajeshQueried' | 'priorAuditorQueried';
  recipient: QueryRecipient;
  templateId: string;
  idleLabel: string;
  doneLabel: string;
}[] = [
  {
    key: 'cfoQueried',
    recipient: 'Management / CFO',
    templateId: 'q-sa550-rpt',
    idleLabel: 'Query CFO Ananya Rao',
    doneLabel: '✓ CFO Queried',
  },
  {
    key: 'companySecretaryQueried',
    recipient: 'Company Secretary',
    templateId: 'q-sa550-cs-board',
    idleLabel: 'Query Company Secretary',
    doneLabel: '✓ Company Secretary Queried',
  },
  {
    key: 'rajeshQueried',
    recipient: 'External Debtor (Sri Balaji Traders)',
    templateId: 'q-sa550-rajesh-valuer',
    idleLabel: 'Query Rajesh Agarwal (Sri Balaji)',
    doneLabel: '✓ Rajesh Agarwal Queried',
  },
  {
    key: 'priorAuditorQueried',
    recipient: 'Prior Auditor (Engagement Partner Suresh Iyer)',
    templateId: 'q-sa550-prior-auditor',
    idleLabel: 'Query Prior Auditor Engagement Partner Suresh Iyer (+5 Skepticism)',
    doneLabel: '✓ Engagement Partner Suresh Iyer Queried (+5 Skepticism)',
  },
];

export function buildSa550EvidenceDocs(
  auditDay: number,
  quantifiedMisstatementLakhs: number
): DeskDocument[] {
  return [
    {
      id: 'doc-wpe4-map-sched',
      wpId: 'WP-E4',
      filename: 'Corporate_Registry_&_Relationship_Map_SA550.pdf',
      title:
        'SA 550 Relationship Map & MCA Registry Extracts (Sri Balaji & Sundar Yarns)',
      fileType: 'schedule',
      arrivedDay: Math.max(auditDay, 19),
      summary:
        'Documents ownership web: Sri Balaji (Rajesh Agarwal 60% / Lakshmi Khanna 40%, 7% Kaveri shareholder) & Sundar Yarns (100% Sri Balaji sub).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 550 Registry Web ✓',
      isGenerated: true,
    },
    {
      id: 'doc-wpe4-tx-sched',
      wpId: 'WP-E4',
      filename: 'Related_Party_Transaction_&_Valuation_Schedule_SA550.pdf',
      title: `SA 550 Arm’s Length & Independent Valuation Schedule (₹${quantifiedMisstatementLakhs.toFixed(1)}L Misstatements)`,
      fileType: 'schedule',
      arrivedDay: Math.max(auditDay, 20),
      summary:
        'Sales ₹3.2Cr (arm’s length), Sundar Yarns ₹2.8Cr (₹24L premium), 0% Loan ₹1.5Cr (₹13.5L interest), Warehouse Sale ₹4.2Cr vs ₹3.6Cr valuation (₹60L).',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'SA 550 Valuation & Tx ✓',
      isGenerated: true,
    },
    {
      id: 'doc-wpe4-disc-log',
      wpId: 'WP-E4',
      filename: 'IndAS24_Disclosure_Gap_&_Misstatement_Log.pdf',
      title:
        'Ind AS 24 Disclosure Gap Log (₹11.7 Cr Undisclosed · ₹97.5L Misstatements)',
      fileType: 'schedule',
      arrivedDay: Math.max(auditDay, 21),
      summary:
        'Materiality assessment of 5 undisclosed RPT items (₹11.7 Cr aggregate) + MD Anil Khanna & Engagement Partner Ravi Sharma pushback documentation.',
      unread: true,
      attachmentRule: 'valid',
      evidenceTag: 'Ind AS 24 Gap Log ✓',
      isGenerated: true,
    },
  ];
}
