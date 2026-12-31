import type { FinalCaseDefinition, TableCellValue } from './types';

interface BaselineVendor {
  id: string;
  name: string;
  prefix: string;
}

const BASELINE_VENDORS: readonly BaselineVendor[] = [
  { id: 'VND-101', name: 'Surya Looms Pvt. Ltd.', prefix: 'SL' },
  { id: 'VND-102', name: 'Malabar Packaging Ltd.', prefix: 'MP' },
  { id: 'VND-103', name: 'Deccan Logistics Solutions', prefix: 'DL' },
  { id: 'VND-105', name: 'Konkan DyeChem Ltd.', prefix: 'KD' },
  { id: 'VND-106', name: 'Sahyadri IT Cloud Services', prefix: 'SC' },
  { id: 'VND-107', name: 'Cauvery Yarn Mills Ltd.', prefix: 'CY' },
  { id: 'VND-109', name: 'Godavari Express Freight', prefix: 'GE' },
  { id: 'VND-110', name: 'Chambal Apparel Trims LLP', prefix: 'CA' },
  { id: 'VND-111', name: 'Tapi Weaving Works Pvt. Ltd.', prefix: 'TW' },
  { id: 'VND-113', name: 'Satluj Retail Fixtures Ltd.', prefix: 'SR' },
  { id: 'VND-114', name: 'Betwa Corrugated Boxes LLP', prefix: 'BC' },
  { id: 'VND-116', name: 'Malwa Cold-Storage Transporters', prefix: 'MC' },
];

// 12-value deterministic cycle summing to exactly ₹90.00 Lakhs; 41 full cycles = 492 baseline rows = ₹3,690.00 Lakhs
const BASELINE_AMOUNT_CYCLE: readonly number[] = [
  4.5, 6.25, 8.0, 5.75, 9.5, 7.0, 11.25, 4.75, 10.5, 6.5, 8.25, 7.75,
];

const NORMAL_APPROVERS = ['AP_MGR_01', 'AP_MGR_02', 'AP_MGR_03'] as const;

interface SpecialRowSpec {
  slotIndex: number; // 0-based index among 500 rows (PAY-0001..PAY-0500)
  payDate: string;
  vendorId: string;
  vendorName: string;
  invoiceNo: string;
  amountLakhs: number;
  approverId: string;
}

// 8 special rows (4 original payouts + 4 duplicate payouts = ₹600.00 Lakhs; grand total across 500 rows = ₹4,290.00 Lakhs)
const SPECIAL_PAYMENT_ROWS: readonly SpecialRowSpec[] = [
  // Exact-string duplicate pair 1: Nova Fiber Tech Pvt. Ltd. (₹62.50 L, +15 days)
  {
    slotIndex: 141, // PAY-0142
    payDate: '2026-03-04',
    vendorId: 'VND-104',
    vendorName: 'Nova Fiber Tech Pvt. Ltd.',
    invoiceNo: 'INV-2026-7741',
    amountLakhs: 62.5,
    approverId: 'AP_MGR_02',
  },
  {
    slotIndex: 387, // PAY-0388
    payDate: '2026-03-19',
    vendorId: 'VND-104',
    vendorName: 'Nova Fiber Tech Pvt. Ltd.',
    invoiceNo: 'INV-2026-7741',
    amountLakhs: 62.5,
    approverId: 'SYS_ADMIN_09',
  },
  // Exact-string duplicate pair 2: Orion Logistics LLP (₹60.00 L, +11 days)
  {
    slotIndex: 214, // PAY-0215
    payDate: '2026-03-15',
    vendorId: 'VND-108',
    vendorName: 'Orion Logistics LLP',
    invoiceNo: 'OR-99104',
    amountLakhs: 60.0,
    approverId: 'AP_MGR_01',
  },
  {
    slotIndex: 420, // PAY-0421
    payDate: '2026-03-26',
    vendorId: 'VND-108',
    vendorName: 'Orion Logistics LLP',
    invoiceNo: 'OR-99104',
    amountLakhs: 60.0,
    approverId: 'SYS_ADMIN_09',
  },
  // Format-disguised duplicate pair 3: Zenith Synthetics India Pvt. Ltd. (₹87.50 L, +10 days)
  {
    slotIndex: 188, // PAY-0189
    payDate: '2026-03-08',
    vendorId: 'VND-112',
    vendorName: 'Zenith Synthetics India Pvt. Ltd.',
    invoiceNo: 'ZEN-2026-4410',
    amountLakhs: 87.5,
    approverId: 'AP_MGR_02',
  },
  {
    slotIndex: 446, // PAY-0447
    payDate: '2026-03-18',
    vendorId: 'VND-112',
    vendorName: 'Zenith Synthetics India Pvt. Ltd.',
    invoiceNo: 'ZEN/26/4410-A',
    amountLakhs: 87.5,
    approverId: 'SYS_ADMIN_09',
  },
  // Format-disguised duplicate pair 4: Apex Cotton Mills Ltd. (₹90.00 L, +13 days)
  {
    slotIndex: 263, // PAY-0264
    payDate: '2026-03-12',
    vendorId: 'VND-115',
    vendorName: 'Apex Cotton Mills Ltd.',
    invoiceNo: 'ACM-00892',
    amountLakhs: 90.0,
    approverId: 'AP_MGR_01',
  },
  {
    slotIndex: 478, // PAY-0479
    payDate: '2026-03-25',
    vendorId: 'VND-115',
    vendorName: 'Apex Cotton Mills Ltd.',
    invoiceNo: 'ACM892',
    amountLakhs: 90.0,
    approverId: 'SYS_ADMIN_09',
  },
];

function formatDeterministicFyDate(dayOffset: number): string {
  // Maps 0..359 deterministically across 2025-04-02 to 2026-03-28 (UTC-safe without Date timezone drift)
  const monthDays = [
    { year: 2025, month: 4, days: 30 },
    { year: 2025, month: 5, days: 31 },
    { year: 2025, month: 6, days: 30 },
    { year: 2025, month: 7, days: 31 },
    { year: 2025, month: 8, days: 31 },
    { year: 2025, month: 9, days: 30 },
    { year: 2025, month: 10, days: 31 },
    { year: 2025, month: 11, days: 30 },
    { year: 2025, month: 12, days: 31 },
    { year: 2026, month: 1, days: 31 },
    { year: 2026, month: 2, days: 28 },
    { year: 2026, month: 3, days: 31 },
  ];
  let rem = (dayOffset % 360) + 1;
  for (const m of monthDays) {
    if (rem <= m.days) {
      const mm = String(m.month).padStart(2, '0');
      const dd = String(rem).padStart(2, '0');
      return `${m.year}-${mm}-${dd}`;
    }
    rem -= m.days;
  }
  return '2026-03-28';
}

function build500RowPaymentDataset(): Record<string, TableCellValue>[] {
  const specialBySlot = new Map<number, SpecialRowSpec>(
    SPECIAL_PAYMENT_ROWS.map((spec) => [spec.slotIndex, spec])
  );

  const rows: Record<string, TableCellValue>[] = [];
  let baselineCounter = 0;

  for (let i = 0; i < 500; i += 1) {
    const payId = `PAY-${String(i + 1).padStart(4, '0')}`;
    const special = specialBySlot.get(i);

    if (special) {
      rows.push({
        payId,
        payDate: special.payDate,
        vendorId: special.vendorId,
        vendorName: special.vendorName,
        invoiceNo: special.invoiceNo,
        amountLakhs: special.amountLakhs,
        approverId: special.approverId,
      });
      continue;
    }

    const vendor = BASELINE_VENDORS[baselineCounter % BASELINE_VENDORS.length];
    const amountLakhs =
      BASELINE_AMOUNT_CYCLE[baselineCounter % BASELINE_AMOUNT_CYCLE.length];
    const approverId = NORMAL_APPROVERS[baselineCounter % NORMAL_APPROVERS.length];
    const dayOffset = Math.floor((baselineCounter * 355) / 492);
    const invSeq = 1001 + baselineCounter;

    rows.push({
      payId,
      payDate: formatDeterministicFyDate(dayOffset),
      vendorId: vendor.id,
      vendorName: vendor.name,
      invoiceNo: `${vendor.prefix}-2526-${invSeq}`,
      amountLakhs,
      approverId,
    });

    baselineCounter += 1;
  }

  return rows;
}

const AP_PAYMENT_500_ROWS = build500RowPaymentDataset();

export const CYBER_HEIST_CASE: FinalCaseDefinition = {
  id: 'cyber-heist',
  clientId: 'ca-final-digital-audit',
  caseCode: 'CAF-DIGI-CYB-12',
  title: 'Digital Auditing — The Cyber Heist',
  subtitle:
    'Remote Audit Evidence (Direct Bank API), 500-Row CAATs Duplicate Interrogation, AI GIGO & Blockchain Oracle Audit',
  auditType:
    'Digital Auditing, CAATs Data Analytics & Emerging Tech Assurance (SA 240, SA 315, SA 330, SA 500, SA 505, SA 540)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },
  briefing: {
    clientName: 'IndusVerve Retail & Apparel Ltd.',
    entityProfile:
      'MSE/LSE-listed omnichannel apparel and certified organic-textile retailer headquartered in Bengaluru (FY 2025–26 Standalone Revenue: ₹920.00 Crore; Draft Profit Before Tax: ₹64.00 Crore). Audited by Menon, Deshpande & Rao, Chartered Accountants.',
    roleTitle: 'Digital Audit & CAATs Investigation Manager',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 500 — Audit Evidence (Reliability of Electronic Information & Source Verification)',
      'SA 505 — External Confirmations (Direct Bank Portal / API Control vs. Client PDFs)',
      'SA 315 — Identifying and Assessing Risks of Material Misstatement (ITGCs, SoD & Automated Controls)',
      'SA 330 — The Auditor’s Responses to Assessed Risks (CAATs Substantive Data Analytics)',
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
      'SA 540 — Auditing Accounting Estimates (AI Input/Output Testing & NRV Valuation)',
      'Ind AS 2 (Inventories — NRV) & Ind AS 37 (Provisions) | Companies Act, 2013 Sec 143(3)(i) & Sec 143(12)',
    ],
    background: [
      'IndusVerve Retail & Apparel Ltd. recently completed a rapid digital transformation: treasury operations moved to cloud banking, Accounts Payable runs automated ERP disbursements across 500 high-value vendor payouts (₹42.90 Crore sample ledger), inventory replenishment is driven by a SaaS AI forecasting engine (MerchAI v4.2), and flagship "100% Organic Cotton" garments are tracked on an immutable permissioned blockchain (EcoChain).',
      'During final fieldwork, Treasury refused to grant direct bank portal access—emailing PDF bank statements and offering a CFO-hosted Zoom screen share instead. Meanwhile, an anonymous IT whistle-tip alerted your engagement partner to unusual after-hours ERP super-user sessions in March 2026, unexplained excess winter/denim inventory, and a sudden European customer complaint questioning EcoChain’s organic cotton claims.',
      'Your task is to interrogate the live 500-row AP payment dataset (EX-01) using filtering, sorting, and cross-exhibit correlation against ERP access logs (EX-02), direct Bank API balances (EX-03), AI forecasting input tables (EX-04), and blockchain oracle records (EX-05)—quantifying every misstatement before confronting the CIO and CFO.',
    ],
    objectives: [
      'Evaluate remote audit evidence reliability under SA 500 and SA 505, quantifying bank balance variances between client-emailed PDFs and direct read-only Bank Portal API balances.',
      'Interrogate the 500-row AP payment dataset (EX-01) and cross-check it against the ERP Access & Override Log (EX-02) using anomaly-based CAATs logic—moving beyond literal vendor-name traps and naive exact-string duplicate checks.',
      'Audit the MerchAI v4.2 input dataset (EX-04) for Garbage-In, Garbage-Out (GIGO) sales manipulation and quantify the required Ind AS 2 inventory NRV write-down.',
      'Test the off-chain supplier certifications behind EcoChain’s immutable blockchain hashes (EX-05) to evaluate the Oracle Problem and quantify unrecorded Ind AS 37 recall claims.',
      'Withstand two rounds of executive pushback and draft a formal CAATs Findings Memorandum & Evidence Reliability Evaluation addressing SA 240, Section 143(12), and Section 143(3)(i) IFC reporting.',
    ],
    financialSnapshot: [
      {
        label: 'Draft PBT / Revenue',
        value: '₹64.00 Cr',
        sublabel: 'Standalone Revenue: ₹920.00 Cr',
      },
      {
        label: 'Overall Materiality',
        value: '₹3.20 Cr',
        sublabel: '5% of PBT | Perf. Mat. (75%): ₹2.40 Cr',
      },
      {
        label: '500-Row AP Ledger',
        value: '₹4,290.00 L',
        sublabel: '₹42.90 Cr across PAY-0001 to PAY-0500',
      },
      {
        label: 'Client PDF Cash',
        value: '₹48.50 Cr',
        sublabel: 'Across 4 bank accounts (EX-03)',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Arvind Menon, Engagement Partner\nTo: Digital Audit & CAATs Investigation Manager\nDate: 24 April 2026, 09:00 IST\n\nI refused Treasury’s Zoom screen share yesterday and obtained direct read-only Bank Portal API confirmations (EX-03)—the balances do not tie to their emailed PDFs. We also pulled the full 500-row FY 2025–26 AP payment extract (EX-01) and the raw ERP access/override log (EX-02). Do not rely on basic exact-match scripts alone; use search, filters, and cross-exhibit matching across EX-01 through EX-05 to uncover every rupee lost across payments, AI inventory, and the blockchain supply chain.',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'FY 2025–26 Accounts Payable Payment & Vendor Dataset (500 Rows — ERP Extract)',
      category: 'CAATs Dataset (500 Rows)',
      date: '15 April 2026',
      summary:
        'Complete 500-row extract of high-value vendor payouts (PAY-0001 to PAY-0500, totalling ₹4,290.00 Lakhs / ₹42.90 Crore) with dates, vendor IDs, invoice numbers, amounts, and ERP approver IDs.',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains all 4 unauthorized duplicate payouts within 30 days totalling ₹300.00 Lakhs (₹3.00 Cr)—both exact-string duplicates (PAY-0388 Nova Fiber ₹62.50 L; PAY-0421 Orion ₹60.00 L) AND format-disguised duplicates (PAY-0447 Zenith ZEN/26/4410-A ₹87.50 L; PAY-0479 Apex ACM892 ₹90.00 L)—all approved by SYS_ADMIN_09.',
      kind: 'table',
      unitNote:
        '500 Records | Amounts in ₹ Lakhs | Total Dataset Value: ₹4,290.00 Lakhs (₹42.90 Cr) | Tip: Use search, column filters (Approver ID / Vendor Name), and amount sorting to interrogate anomalies.',
      columns: [
        { key: 'payId', label: 'Payment ID', type: 'text' },
        { key: 'payDate', label: 'Payment Date', type: 'date' },
        { key: 'vendorId', label: 'Vendor ID', type: 'text', filterable: true },
        { key: 'vendorName', label: 'Vendor Name', type: 'text', filterable: true },
        { key: 'invoiceNo', label: 'Invoice No.', type: 'text' },
        { key: 'amountLakhs', label: 'Amount (₹ L)', type: 'number', align: 'right' },
        { key: 'approverId', label: 'Approver ID', type: 'text', filterable: true },
      ],
      rows: AP_PAYMENT_500_ROWS,
      footnote:
        'Direct read-only extraction from IndusVerve SAP/ERP AP_PAYMENTS table verified against hash checksum SHA256-9F8A41C. Standard business approval requires AP_MGR_01, AP_MGR_02, or AP_MGR_03.',
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'ERP Privileged Access, SoD Override & Vendor Bank-Master Change Log (March 2026)',
      category: 'Access & Audit Logs',
      date: '16 April 2026',
      summary:
        'System security log capturing privileged logins, Segregation-of-Duties (SoD) bypasses, duplicate-check toggles, and temporary vendor bank-account modifications during March 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-check proving the hidden twist and ITGC breakdown: reveals SYS_ADMIN_09 logged in between 01:40 and 02:35 IST on four nights (18, 19, 25, 26 March), disabled duplicate/fuzzy checks, swapped four vendors’ bank accounts to shell account AC-9981-SHELL for ~20 minutes each, approved PAY-0388, PAY-0421, PAY-0447, and PAY-0479, and reverted bank details.',
      kind: 'table',
      unitNote: 'ERP Security Audit Trail (SIEM Immutable Export) | All timestamps IST',
      columns: [
        { key: 'eventId', label: 'Log ID', type: 'text' },
        { key: 'timestamp', label: 'Timestamp (IST)', type: 'text' },
        { key: 'userId', label: 'User ID', type: 'text', filterable: true },
        { key: 'target', label: 'Affected Vendor / Pay ID', type: 'text', filterable: true },
        { key: 'action', label: 'System Action & Override Details', type: 'text' },
      ],
      rows: [
        {
          eventId: 'SEC-901',
          timestamp: '2026-03-10 11:14',
          userId: 'IT_OPS_02',
          target: 'VND-101 (Surya Looms)',
          action: 'Routine IFSC branch migration verified via dual maker-checker sign-off (Ticket #CHG-412).',
        },
        {
          eventId: 'SEC-902',
          timestamp: '2026-03-18 02:14',
          userId: 'SYS_ADMIN_09',
          target: 'VND-112 / PAY-0447',
          action:
            'Disabled ERP fuzzy-invoice check; swapped VND-112 bank master to AC-9981-SHELL; self-approved PAY-0447 (ZEN/26/4410-A); restored original bank master at 02:36 IST.',
        },
        {
          eventId: 'SEC-903',
          timestamp: '2026-03-19 01:52',
          userId: 'SYS_ADMIN_09',
          target: 'VND-104 / PAY-0388',
          action:
            'Bypassed exact duplicate-invoice block; swapped VND-104 bank master to AC-9981-SHELL; self-approved PAY-0388 (INV-2026-7741); restored original bank master at 02:11 IST.',
        },
        {
          eventId: 'SEC-904',
          timestamp: '2026-03-22 15:05',
          userId: 'MERCH_BOT_04',
          target: 'MerchAI v4.2 CSV Upload',
          action:
            'Uploaded manual override file Q3_FLASH_SALES_ADJ.csv bypassing ERP sales ledger validation (originating IP matched external VPN session).',
        },
        {
          eventId: 'SEC-905',
          timestamp: '2026-03-25 01:48',
          userId: 'SYS_ADMIN_09',
          target: 'VND-115 / PAY-0479',
          action:
            'Disabled ERP fuzzy-invoice check; swapped VND-115 bank master to AC-9981-SHELL; self-approved PAY-0479 (ACM892); restored original bank master at 02:09 IST.',
        },
        {
          eventId: 'SEC-906',
          timestamp: '2026-03-26 02:05',
          userId: 'SYS_ADMIN_09',
          target: 'VND-108 / PAY-0421',
          action:
            'Bypassed exact duplicate-invoice block; swapped VND-108 bank master to AC-9981-SHELL; self-approved PAY-0421 (OR-99104); restored original bank master at 02:23 IST.',
        },
      ],
      footnote:
        'HR Verification Note: SYS_ADMIN_09 is a shared super-user ID without multi-factor authentication (MFA); no approved change-management tickets exist for SEC-902, SEC-903, SEC-905, or SEC-906.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'Remote Audit Bank Reconciliation — Client-Emailed PDFs vs. Direct Bank Portal API',
      category: 'Bank API vs. PDF',
      date: '22 April 2026',
      summary:
        'Account-by-account comparison between Treasury’s emailed PDF bank statements (offered via Zoom screen share) and independent read-only Bank Portal API confirmations as at 31 March 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves why client PDFs and Zoom screen shares fail SA 500/SA 505 reliability: Direct Bank API exposes a ₹4.50 Cr cash overstatement—₹3.00 Cr in Deccan Commercial Bank (reconciling exactly to the ₹300.00 L unauthorized duplicates in EX-01 deleted from the PDF) plus ₹1.50 Cr in National Industrial Bank (undisclosed LC lien/debit omitted from the PDF).',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore as at 31 March 2026 | Direct Read-Only Bank API Token Verified by Audit Team',
      columns: [
        { key: 'bankAccount', label: 'Bank Account', type: 'text', filterable: true },
        { key: 'clientPdfCr', label: 'Client PDF / Zoom (₹ Cr)', type: 'number', align: 'right' },
        { key: 'directApiCr', label: 'Direct Bank API (₹ Cr)', type: 'number', align: 'right' },
        { key: 'auditObservation', label: 'Direct API Reconciliation Finding', type: 'text' },
      ],
      rows: [
        {
          bankAccount: 'Deccan Commercial Bank — Operating Current A/c',
          clientPdfCr: 18.2,
          directApiCr: 15.2,
          auditObservation:
            '4 RTGS debits to AC-9981-SHELL (18, 19, 25, 26 March) present in Bank API were excised from client-emailed PDF (metadata shows Acrobat Pro edit on 04 April 2026).',
        },
        {
          bankAccount: 'Sahyadri Commercial Bank — Retail Collections A/c',
          clientPdfCr: 14.6,
          directApiCr: 14.6,
          auditObservation: 'Agreed exactly to Direct Bank API and clearing schedule; zero variance.',
        },
        {
          bankAccount: 'National Industrial Bank — Export EEFC & Margin A/c',
          clientPdfCr: 9.7,
          directApiCr: 8.2,
          auditObservation:
            'Direct Bank API reflects ₹1.50 Cr invoked LC margin debit & lien encumbrance dated 29 March 2026 omitted from Treasury’s emailed PDF.',
        },
        {
          bankAccount: 'Meridian Bank — Dividend & Escrow A/c',
          clientPdfCr: 6.0,
          directApiCr: 6.0,
          auditObservation: 'Agreed exactly to Direct Bank API; statutory escrow balance intact.',
        },
      ],
      footnote:
        'Total Client-Emailed PDF Cash = ₹48.50 Crore | Total Direct Bank Portal API Cash = ₹44.00 Crore. PDF digital signature validation failed on both Deccan Commercial Bank and National Industrial Bank files submitted by Treasury.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'AI Demand Forecasting Engine (MerchAI v4.2) — Input Audit & Inventory NRV Schedule',
      category: 'AI Inputs & NRV',
      date: '21 April 2026',
      summary:
        'Reconciliation of audited ERP Q3 sales against the CSV input dataset ingested by MerchAI v4.2, resulting excess seasonal procurement, and year-end Net Realisable Value (NRV) quotes.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves AI GIGO risk under SA 315/SA 540: ₹48.00 Cr of phantom cancelled flash-sale orders injected via MERCH_BOT_04 corrupted MerchAI outputs, triggering ₹24.00 Cr of excess slow-moving inventory whose NRV is ₹16.80 Cr—requiring an unrecorded ₹7.20 Cr Ind AS 2 write-down.',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore | Audited ERP Q3 Sales vs. MerchAI CSV Input & 31 March 2026 Excess Stock Valuation',
      columns: [
        { key: 'skuLine', label: 'Apparel SKU Line', type: 'text', filterable: true },
        { key: 'erpSalesCr', label: 'Audited ERP Q3 Sales (₹ Cr)', type: 'number', align: 'right' },
        { key: 'aiInputCr', label: 'MerchAI CSV Input (₹ Cr)', type: 'number', align: 'right' },
        { key: 'excessCostCr', label: 'AI-Triggered Excess Stock Cost (₹ Cr)', type: 'number', align: 'right' },
        { key: 'nrvCr', label: 'Verified Year-End NRV (₹ Cr)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          skuLine: 'Winter Parkas',
          erpSalesCr: 30.0,
          aiInputCr: 30.0,
          excessCostCr: 0.0,
          nrvCr: 0.0,
        },
        {
          skuLine: 'Organic Denim (Line B)',
          erpSalesCr: 35.0,
          aiInputCr: 63.0,
          excessCostCr: 14.0,
          nrvCr: 9.8,
        },
        {
          skuLine: 'Technical Fleece (Line C)',
          erpSalesCr: 25.0,
          aiInputCr: 45.0,
          excessCostCr: 10.0,
          nrvCr: 7.0,
        },
        {
          skuLine: 'Athleisure Knits',
          erpSalesCr: 30.0,
          aiInputCr: 30.0,
          excessCostCr: 0.0,
          nrvCr: 0.0,
        },
      ],
      footnote:
        'Audit Trail Note: In EX-02 (SEC-904), account MERCH_BOT_04 uploaded Q3_FLASH_SALES_ADJ.csv adding ₹28.00 Cr (Organic Denim) and ₹20.00 Cr (Technical Fleece) of cancelled B2B draft orders into MerchAI. Post-year-end liquidation quotes from two independent discounters establish NRV at 70% of cost (₹9.80 Cr + ₹7.00 Cr = ₹16.80 Cr vs. ₹24.00 Cr booked at cost in draft financials; zero NRV write-down recorded).',
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'Permissioned Blockchain (EcoChain) Technical Audit & Off-Chain Oracle Verification',
      category: 'Blockchain & Oracle',
      date: '23 April 2026',
      summary:
        'Cryptographic hash verification of EcoChain blocks alongside direct off-chain validation of Global Organic Textile Standard (GOTS) supplier certificates and buyer recall notice EU-CLM-2026-09.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates the Blockchain Oracle Problem: on-chain SHA-256 hashes are 100% immutable, yet Oracle Node #03 (Vindhya Agro-Cotton LLP) fed revoked/forged GOTS certificates for ₹12.00 Cr of conventional cotton—triggering an unrecorded ₹4.80 Cr EU buyer recall claim dated 28 March 2026.',
      kind: 'document',
      issuer: 'Menon, Deshpande & Rao — IT Audit & Forensics Working Paper WP-BLK-07',
      referenceNo: 'MDR/IT-AUD/2026/BLK-07',
      sections: [
        {
          heading: '1. On-Chain Cryptographic Integrity Test (EcoChain Permissioned Ledger)',
          paragraphs: [
            'Our IT audit specialists verified SHA-256 Merkle roots and consensus logs across all 14 cotton-bale batches (OC-8801 through OC-8814, total procurement cost ₹12.00 Crore) supplied by Vindhya Agro-Cotton LLP during FY 2025–26. Result: Zero on-chain tampering detected; every block timestamp and hash sequence remained mathematically intact since initial ingestion.',
          ],
        },
        {
          heading: '2. Off-Chain Oracle Verification (Oracle Node #03 — Vindhya Agro-Cotton LLP)',
          paragraphs: [
            'Applying professional skepticism under SA 500, the audit team independently queried the international GOTS Accreditation Registry regarding Certificate ID GOTS-IND-2025-88142 uploaded via Oracle Node #03. Registry Response (20 April 2026): "Certificate GOTS-IND-2025-88142 was REVOKED on 14 November 2024 following pesticide-residue test failures; the PDF certificate uploaded by Vindhya Agro-Cotton LLP in FY 2025–26 bearing a 2026 expiry date is forged."',
            'Physical laboratory testing of three retained garment samples from Batch OC-8804 and OC-8811 confirmed synthetic pesticide traces inconsistent with organic certification.',
          ],
        },
        {
          heading: '3. Financial & Legal Impact — Unrecorded Buyer Recall Claim (Ind AS 37)',
          paragraphs: [
            'On 28 March 2026 (prior to year-end), IndusVerve’s largest European retail distributor (NordicWear GmbH) served formal recall and contractual indemnity notice Ref. EU-CLM-2026-09 demanding ₹4.80 Crore in stock recall costs and mislabelling penalties on garments manufactured from Batches OC-8801 to OC-8814. Legal counsel confirmed the contractual obligation is probable and quantifiable at ₹4.80 Crore, yet management recorded ₹0.00 Crore provision in the FY 2025–26 draft financial statements.',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Bengaluru HQ IT Helpdesk SLA & End-User Hardware Refresh Log (Q4 FY 2025–26)',
      category: 'IT Operations (Routine)',
      date: '14 April 2026',
      summary:
        'Quarterly helpdesk summary of password resets, laptop replacements, Wi-Fi uptime, and printer maintenance across corporate offices.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant operational distractor. Routine corporate helpdesk SLA metrics, printer toners, and laptop refreshes have zero bearing on the SAP AP duplicate payments, Bank API variances, AI GIGO inventory, or EcoChain oracle fraud.',
      kind: 'table',
      unitNote: 'Corporate Workplace IT Summary — Q4 FY 2025–26',
      columns: [
        { key: 'service', label: 'Workplace IT Metric', type: 'text' },
        { key: 'reading', label: 'Q4 Reading', type: 'text' },
        { key: 'target', label: 'Internal SLA', type: 'text' },
        { key: 'notes', label: 'Remarks', type: 'text' },
      ],
      rows: [
        { service: 'Employee Password Resets', reading: '412 tickets', target: '< 4 hrs', notes: 'Avg resolution 1.8 hrs' },
        { service: 'HQ Wi-Fi Network Uptime', reading: '99.94%', target: '≥ 99.50%', notes: 'No major outages' },
        { service: 'Leased Laptop Refresh Batch', reading: '45 units', target: '50 units', notes: 'Within ₹38 L IT budget' },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'IndusVerve Retail — FY 2026–27 Flagship Store Lighting & Visual Merchandising Plan',
      category: 'Retail Marketing Memo',
      date: '12 April 2026',
      summary:
        'Forward store-design memo covering LED mannequin lighting upgrades and window display themes across 18 retail stores for FY 2026–27.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Future retail store interior lighting plans have no impact on FY 2025–26 digital audit evidence, CAATs fraud findings, or financial statement misstatements.',
      kind: 'document',
      issuer: 'IndusVerve Retail — Visual Merchandising Team',
      referenceNo: 'IVR/VM/2026-27/02',
      sections: [
        {
          heading: 'Autumn-Winter 2026 Storefront Refresh',
          paragraphs: [
            'IndusVerve plans to refresh window displays and install warm-spectrum LED track lighting across 18 metro mall stores between August and October 2026 at an approved FY 2026–27 capital budget of ₹2.15 Crore.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Total Cash & Bank Overstatement — Client PDF vs. Direct Bank API (₹ Crore)',
      prompt:
        'Compare the Client-Emailed PDF bank balances against the independent Direct Read-Only Bank Portal API balances across all four accounts in EX-03. Calculate the total bank balance overstatement in ₹ Crore.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 2.75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 4.5,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['EX-03'],
      solutionSteps:
        'Client PDF Total (EX-03) = ₹18.20 (Deccan Commercial Bank) + ₹14.60 (Sahyadri Commercial Bank) + ₹9.70 (National Industrial Bank) + ₹6.00 (Axis) = ₹48.50 Crore.\nDirect Bank API Total (EX-03) = ₹15.20 (Deccan Commercial Bank) + ₹14.60 (Sahyadri Commercial Bank) + ₹8.20 (National Industrial Bank) + ₹6.00 (Axis) = ₹44.00 Crore.\nTotal Bank Balance Overstatement = ₹48.50 − ₹44.00 = ₹4.50 Crore (Deccan Commercial Bank ₹3.00 Cr excised duplicate payouts + National Industrial Bank ₹1.50 Cr omitted LC lien/debit).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'Total Unauthorized Duplicate Payouts — Exact + Format-Disguised (₹ Lakhs)',
      prompt:
        'Interrogate the 500-row AP payment dataset (EX-01) and cross-check it against the ERP Access & Override Log (EX-02) to isolate ALL duplicate vendor payouts within 30 days (including both exact-string duplicates and invoice-format-disguised duplicates). Enter the combined duplicate payout amount in ₹ Lakhs.',
      formatHint: 'Enter total in ₹ Lakhs up to 2 decimal places (e.g., 145.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: ' Lakhs',
      expectedValue: 300,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      solutionSteps:
        '1) Exact-String Duplicates (≤ 30 days):\n   • PAY-0388 (Nova Fiber Tech, INV-2026-7741, +15 days) = ₹62.50 Lakhs\n   • PAY-0421 (Orion Logistics, OR-99104, +11 days) = ₹60.00 Lakhs\n   Subtotal Exact Duplicates = ₹122.50 Lakhs.\n2) Format-Disguised Duplicates (Hidden Twist — EX-01 × EX-02):\n   • PAY-0447 (Zenith Synthetics, ZEN/26/4410-A vs. ZEN-2026-4410, +10 days) = ₹87.50 Lakhs\n   • PAY-0479 (Apex Cotton Mills, ACM892 vs. ACM-00892, +13 days) = ₹90.00 Lakhs\n   Subtotal Disguised Duplicates = ₹177.50 Lakhs.\nTotal Unauthorized Duplicate Payouts = ₹122.50 + ₹177.50 = ₹300.00 Lakhs (₹3.00 Crore — reconciling identically to the ₹3.00 Cr Deccan Commercial Bank API discrepancy in EX-03!).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Unrecorded Ind AS 2 Inventory NRV Write-Down from Manipulated AI Inputs (₹ Crore)',
      prompt:
        'Using EX-04, calculate the required FY 2025–26 inventory NRV write-down (Cost minus Verified Year-End NRV, in ₹ Crore) on the excess seasonal stock auto-ordered due to manipulated MerchAI v4.2 sales inputs.',
      formatHint: 'Enter write-down in ₹ Crore up to 2 decimal places (e.g., 4.10)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 7.2,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-04', 'EX-02'],
      solutionSteps:
        'Excess Stock Cost auto-ordered from ₹48.00 Cr phantom flash-sale CSV inputs:\n• Organic Denim (Line B): Cost ₹14.00 Cr − NRV ₹9.80 Cr = ₹4.20 Cr write-down.\n• Technical Fleece (Line C): Cost ₹10.00 Cr − NRV ₹7.00 Cr = ₹3.00 Cr write-down.\nTotal Unrecorded Ind AS 2 Inventory NRV Write-Down = ₹4.20 + ₹3.00 = ₹7.20 Crore (₹24.00 Cr cost − ₹16.80 Cr NRV).',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Aggregate FY 2025–26 P&L Misstatements Across All Three Cyber Audit Findings (₹ Crore)',
      prompt:
        'Sum the three quantified FY 2025–26 profit-before-tax misstatements uncovered across EX-01/EX-02 (unauthorized duplicate cash diversion converted to ₹ Crore), EX-04 (AI excess inventory NRV write-down), and EX-05 (unrecorded EU buyer recall claim EU-CLM-2026-09). Enter the aggregate total in ₹ Crore.',
      formatHint: 'Enter total in ₹ Crore up to 2 decimal places (e.g., 9.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 15,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      solutionSteps:
        '1) Unauthorized Duplicate Payouts diverted to AC-9981-SHELL (EX-01/EX-02/EX-03): ₹300.00 Lakhs = ₹3.00 Crore.\n2) AI GIGO Excess Inventory NRV Write-Down (EX-04, Ind AS 2): ₹7.20 Crore.\n3) Blockchain Oracle Forged GOTS Buyer Recall Provision (EX-05, Ind AS 37): ₹4.80 Crore.\nAggregate P&L Misstatements = ₹3.00 + ₹7.20 + ₹4.80 = ₹15.00 Crore (468.75% of ₹3.20 Cr Overall Materiality and 23.44% of ₹64.00 Cr Draft PBT!).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Interrogate the 500-row dataset (EX-01) and cross-check EX-02 to EX-05. Select at least 4 (or all 6) high-risk audit samples below to vouch underlying digital trails, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'PAY-0388 & PAY-0421 (Exact Dups)',
        area: 'CAATs Exact Duplicate Check',
        description: 'Vouch exact-string repeat invoice payouts to Nova Fiber Tech & Orion Logistics.',
        recordedAmountLabel: '₹62.50 L + ₹60.00 L',
        vouchingResult:
          'Vouched against EX-01 & EX-02: PAY-0388 (19 Mar, INV-2026-7741, ₹62.50 L) repeated PAY-0142 (+15 days) and PAY-0421 (26 Mar, OR-99104, ₹60.00 L) repeated PAY-0215 (+11 days). EX-02 (SEC-903, SEC-906) confirms SYS_ADMIN_09 bypassed exact duplicate blocks at ~2 AM and rerouted both payouts to AC-9981-SHELL.',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'PAY-0447 & PAY-0479 (Format Shift)',
        area: 'CAATs Fuzzy / Format-Altered Check',
        description: 'Vouch Zenith Synthetics (ZEN/26/4410-A) & Apex Cotton (ACM892) payouts against EX-02.',
        recordedAmountLabel: '₹87.50 L + ₹90.00 L',
        vouchingResult:
          'Vouched against EX-01 & EX-02: PAY-0447 (18 Mar, ₹87.50 L) mirrored PAY-0189 (08 Mar, ZEN-2026-4410, +10 days) using slashes/suffix; PAY-0479 (25 Mar, ₹90.00 L) mirrored PAY-0264 (12 Mar, ACM-00892, +13 days) stripping hyphens/zeros. EX-02 (SEC-902, SEC-905) proves SYS_ADMIN_09 disabled fuzzy checks at ~2 AM and swapped both vendor bank accounts to AC-9981-SHELL.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'BANK-API-RECON (Deccan Commercial Bank & National Industrial Bank)',
        area: 'Remote Audit Evidence (SA 505)',
        description: 'Reconcile client-emailed PDF balances (₹48.50 Cr) to Direct Bank Portal API (₹44.00 Cr).',
        recordedAmountLabel: 'Deccan Commercial Bank & National Industrial Bank Variances',
        vouchingResult:
          'Vouched against EX-03: Client PDF digital signatures failed. Deccan Commercial Bank API revealed 4 excised March RTGS debits to AC-9981-SHELL (₹18.20 Cr PDF vs. ₹15.20 Cr API); National Industrial Bank API revealed ₹1.50 Cr invoked LC margin debit & lien omitted from the emailed PDF (₹9.70 Cr vs. ₹8.20 Cr).',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'MERCHAI-INPUTS (Line B & C)',
        area: 'AI GIGO & Inventory NRV (SA 540)',
        description: 'Reconcile audited ERP Q3 sales against MerchAI v4.2 CSV input file Q3_FLASH_SALES_ADJ.csv.',
        recordedAmountLabel: 'Excess Stock Cost ₹24.00 Cr',
        vouchingResult:
          'Vouched against EX-02 (SEC-904) & EX-04: Account MERCH_BOT_04 uploaded cancelled B2B draft orders (+₹28 Cr Organic Denim; +₹20 Cr Technical Fleece) into MerchAI, causing ₹24.00 Cr of excess slow-moving stock with independent liquidation NRV of ₹16.80 Cr (70%) and zero NRV write-down booked.',
        linkedExhibitId: 'EX-04',
        hasException: true,
      },
      {
        id: 'SMP-05',
        referenceCode: 'ECOCHAIN-NODE03 (GOTS Oracle)',
        area: 'Blockchain Oracle & Ind AS 37',
        description: 'Validate off-chain GOTS certificate GOTS-IND-2025-88142 & buyer claim EU-CLM-2026-09.',
        recordedAmountLabel: 'Batches ₹12 Cr | Claim ₹4.80 Cr',
        vouchingResult:
          'Vouched against EX-05: On-chain SHA-256 hashes are intact, but direct registry inquiry confirmed Vindhya Agro-Cotton’s GOTS certificate was revoked on 14 Nov 2024 (forged 2026 PDF fed into Oracle Node #03). Lab tests found synthetic pesticides; NordicWear GmbH served ₹4.80 Cr recall claim on 28 March 2026 (unrecorded).',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'PAY-0097 (Surya Looms Control)',
        area: 'Baseline Legitimate AP Control',
        description: 'Vouch routine payment PAY-0097 (Surya Looms Pvt. Ltd., ₹4.50 L) as a clean control item.',
        recordedAmountLabel: '₹4.50 L | AP_MGR_01',
        vouchingResult:
          'Vouched against EX-01 & EX-02: Approved during normal office hours by AP_MGR_01 against unique invoice SL-2526-1097 (₹4.50 L), supported by 3-way PO/GRN match and verified vendor bank details (routine IFSC migration SEC-901 had dual maker-checker sign-off). Zero exception.',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Finding 1 — Remote Bank PDF Tampering & CAATs Duplicate Payouts (Exact + Format-Disguised)',
        prompt:
          'Document Condition, Criteria, and Effect linking EX-01 (500-row dataset), EX-02 (ERP access log), and EX-03 (Direct Bank API).',
        conditionPlaceholder:
          'Detail the tampered client PDFs, exact-string duplicates, format-disguised duplicates, and SYS_ADMIN_09 off-hours bank-master swaps...',
        criteriaPlaceholder:
          'Cite SA 500, SA 505, SA 315 (ITGCs/SoD), SA 330, SA 240, and Companies Act Sec 143(12) / Sec 143(3)(i)...',
        effectPlaceholder:
          'Quantify cash overstatement, total duplicate diversion, IFC material weakness, and statutory fraud reporting impact...',
        modelCondition:
          'Direct Bank API (EX-03) uncovered a ₹4.50 Cr cash overstatement vs. client-emailed PDFs (₹3.00 Cr Deccan Commercial Bank + ₹1.50 Cr National Industrial Bank lien). Cross-checking EX-01 against EX-02 proved SYS_ADMIN_09 (shared super-user without MFA) logged in around 02:00 IST on four March nights, disabled duplicate/fuzzy checks, swapped vendor bank details to AC-9981-SHELL, and pushed 2 exact duplicates (₹62.50 L + ₹60.00 L = ₹122.50 L) plus 2 format-disguised duplicates (ZEN/26/4410-A ₹87.50 L + ACM892 ₹90.00 L = ₹177.50 L), totalling ₹300.00 Lakhs (₹3.00 Cr).',
        modelCriteria:
          'SA 500 & SA 505 require reliable, auditor-controlled external evidence (rejecting client PDFs/Zoom screen shares). SA 315 & SA 330 require ITGC SoD enforcement and anomaly-based CAATs (normalized invoice/same vendor/same amount ≤ 30 days). SA 240 & Sec 143(12) govern suspected insider fraud ≥ ₹1.00 Crore.',
        modelEffect:
          'Cash is overstated by ₹4.50 Cr (140.63% of ₹3.20 Cr materiality), ₹3.00 Cr was fraudulently diverted (triggering mandatory Central Government ADT-4 fraud reporting under Sec 143(12) as ≥ ₹1 Cr), and unmitigated super-user SoD overrides constitute a Material Weakness in IFC under Sec 143(3)(i).',
      },
      {
        id: 'find-2',
        title: 'Finding 2 — AI Forecasting GIGO Manipulation & Unrecorded Inventory NRV Write-Down',
        prompt:
          'Document Condition, Criteria, and Effect for MerchAI v4.2 input poisoning and excess stock valuation in EX-04.',
        conditionPlaceholder:
          'Describe the MERCH_BOT_04 CSV upload, phantom sales amounts, resulting excess seasonal stock, and NRV evidence...',
        criteriaPlaceholder:
          'Cite SA 315, SA 500 (completeness/accuracy of system inputs), SA 540 (estimates), and Ind AS 2 (lower of cost or NRV)...',
        effectPlaceholder:
          'Quantify the unrecorded inventory write-down relative to Overall Materiality and draft PBT...',
        modelCondition:
          'Account MERCH_BOT_04 bypassed ERP validation (EX-02 SEC-904) and fed ₹48.00 Cr of cancelled B2B flash-sale orders (+₹28 Cr Organic Denim; +₹20 Cr Technical Fleece) into MerchAI v4.2, causing automated excess procurement of ₹24.00 Cr of slow-moving seasonal stock with verified NRV of ₹16.80 Cr (70%) and zero write-down recorded.',
        modelCriteria:
          'Under SA 315, SA 500, and SA 540, auditors must test the integrity of data inputs and outputs of AI models (GIGO risk) rather than blindly relying on vendor badges; Ind AS 2 mandates carrying inventory at the lower of cost or NRV.',
        modelEffect:
          'Inventories and Draft PBT are overstated by ₹7.20 Cr (225.00% of ₹3.20 Cr Overall Materiality), requiring immediate Ind AS 2 adjustment and IT input-validation remediation.',
      },
      {
        id: 'find-3',
        title: 'Finding 3 — Blockchain Oracle Failure & Unrecorded EU Buyer Recall Provision',
        prompt:
          'Document Condition, Criteria, and Effect for EcoChain Oracle Node #03 and recall claim EU-CLM-2026-09 in EX-05.',
        conditionPlaceholder:
          'Contrast EcoChain’s intact SHA-256 hashes against the revoked GOTS certificate and buyer recall notice...',
        criteriaPlaceholder:
          'Cite SA 500 (external verification of off-chain oracle data), SA 315, and Ind AS 37 (probable present obligation)...',
        effectPlaceholder:
          'Quantify the unrecorded recall liability and aggregate P&L misstatement impact on the auditor’s opinion...',
        modelCondition:
          'Although EcoChain’s on-chain SHA-256 hashes were intact, direct GOTS registry verification proved Oracle Node #03 (Vindhya Agro-Cotton LLP) uploaded forged certificates (revoked Nov 2024) for ₹12.00 Cr of cotton, confirmed by pesticide lab failures and NordicWear GmbH’s 28 March 2026 recall notice EU-CLM-2026-09 for ₹4.80 Cr (₹0.00 Cr accrued).',
        modelCriteria:
          'Under SA 500 and SA 315, blockchain immutability does not validate real-world truthfulness at ingestion (the Oracle Problem); off-chain assertions require independent corroboration. Ind AS 37 requires recognizing a provision for probable, reliably measurable pre-year-end obligations.',
        modelEffect:
          'Liabilities are understated and PBT is overstated by ₹4.80 Cr (150% of materiality). Combined with ₹3.00 Cr fraud loss and ₹7.20 Cr NRV write-down, aggregate P&L misstatements reach ₹15.00 Cr (468.75% of materiality; 23.44% of PBT), requiring a Modified (Adverse/Qualified) Opinion under SA 705 if unadjusted.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Remote Audit Evidence Reliability: Client PDFs & Zoom Screen Shares vs. Direct Bank API',
      context:
        'Treasury emailed PDF bank statements showing ₹48.50 Crore cash and offered a live CFO-hosted Zoom screen share of their Deccan Commercial Bank and National Industrial Bank banking portals instead of granting direct read-only access.',
      prompt:
        'Under SA 500 and SA 505, how should the engagement team evaluate client-emailed PDFs and Zoom screen shares versus direct Bank Portal API access?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject client PDFs/Zoom screen shares (tamperable); obtain direct read-only Bank API access or SA 505 bank confirmations.',
        },
        {
          id: 'opt-b',
          text: 'Accept the recorded Zoom screen share as equivalent to an SA 505 bank confirmation after checking the URL lock.',
        },
        {
          id: 'opt-c',
          text: 'Accept client-emailed PDF bank statements whenever closing balances agree to the TB, reserving APIs for EEFC accounts.',
        },
        {
          id: 'opt-d',
          text: 'Waive external bank verification under SA 505 because IndusVerve’s treasury runs on cloud banking backed by a generic annual IT uptime report.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-03'],
      weight: 1,
      standardReference: 'SA 500; SA 505 (Auditor Control Over External Confirmations)',
      debriefExplanation:
        'Under SA 500 and SA 505, evidence obtained directly from an independent third party under the auditor’s control is vastly more reliable than client-held electronic documents. Client-emailed PDFs can be altered (as proven in EX-03 by broken digital signatures and Acrobat edit metadata) and live Zoom screen shares can be manipulated client-side; direct read-only Bank Portal API access or direct bank confirmations exposed the ₹4.50 Cr overstatement.',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'CAATs Duplicate-Payment Query Design: Avoiding Literal Traps & Catching Format Alterations',
      context:
        'An audit junior suggests running `WHERE Vendor_Name = "Fake"` on the 500-row dataset (EX-01), while another suggests testing only exact-string `Vendor_Invoice_Number = Duplicate AND Payment_Date <= 30 Days`.',
      prompt:
        'Which CAATs interrogation logic correctly uncovers ALL unauthorized duplicate payouts across EX-01 and EX-02?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject literal "Fake" queries; run normalized invoice matching, Same Vendor + Same Amount (≤30d), and EX-02 off-hours override (`SYS_ADMIN_09`) checks.',
        },
        {
          id: 'opt-b',
          text: 'Run `WHERE Vendor_Name = "Fake"` first, then sort EX-01 by Vendor City to flag unusual supplier locations.',
        },
        {
          id: 'opt-c',
          text: 'Rely solely on exact-string invoice duplicate checks, since altered strings (`ZEN/26/4410-A`, `ACM892`) indicate distinct invoices.',
        },
        {
          id: 'opt-d',
          text: 'Pick a random 5% sample of 25 rows from EX-01 to vouch to invoices, since full-population CAATs analytics are barred whenever client ITGCs are weak.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02'],
      weight: 1.5,
      standardReference: 'SA 330; SA 240; SA 315; SA 500 (CAATs Anomaly Detection)',
      debriefExplanation:
        'Fraudsters never name shell vendors "Fake"—CAATs must target behavioral and data anomalies. Equally important, an exact-string duplicate query catches ONLY Pair 1 (Nova Fiber) and Pair 2 (Orion) while completely missing the hidden twist: Pair 3 (`ZEN-2026-4410` vs `ZEN/26/4410-A`) and Pair 4 (`ACM-00892` vs `ACM892`). Combining normalized-string matching, Same Vendor + Same Amount ≤ 30 days, and cross-checking EX-02’s 2 AM `SYS_ADMIN_09` bank-master overrides catches all four payouts.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Auditing Emerging Tech: AI Demand Forecasting (GIGO) & Blockchain Oracle Risk',
      context:
        'Management argues that auditors lack expertise to inspect MerchAI v4.2’s proprietary neural-network code and that EcoChain’s intact SHA-256 blockchain hashes eliminate the need to test cotton suppliers.',
      prompt:
        'Which audit approach properly addresses AI GIGO risk (EX-04) and Blockchain Oracle risk (EX-05)?',
      options: [
        {
          id: 'opt-a',
          text: 'For MerchAI audit inputs vs ERP and outputs vs NRV (GIGO); for EcoChain verify off-chain GOTS registry/claims behind intact SHA-256 hashes.',
        },
        {
          id: 'opt-b',
          text: 'Review Python source code while accepting CSV inputs, and rely on SHA-256 Merkle roots as conclusive proof.',
        },
        {
          id: 'opt-c',
          text: 'Disclaim an opinion whenever a client uses AI or blockchains, since SAs forbid auditing black-box algorithms or ledgers.',
        },
        {
          id: 'opt-d',
          text: 'Accept MerchAI excess inventory at full cost because POs are authorised by policy, treating NordicWear’s recall purely as a non-adjusting disclosure.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference: 'SA 315; SA 500; SA 540; Ind AS 2; Ind AS 37',
      debriefExplanation:
        'Two cornerstone CA Final digital-auditing principles: (1) AI & GIGO — you need not reverse-engineer neural-network weights to expose manipulated inputs (`Q3_FLASH_SALES_ADJ.csv`) and corrupted outputs (unsaleable excess inventory requiring Ind AS 2 NRV write-down); (2) Blockchain Oracle Problem — cryptographic immutability guarantees only that records weren’t changed *after* being written on-chain, never that real-world off-chain data (Vindhya Agro-Cotton’s revoked GOTS certificate) was truthful at entry.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CIO Pushes Back on Bank API Policy & Format-Altered Payments',
      context:
        'CIO Siddharth Verma pushes back sharply during the digital audit exit meeting on your remote-evidence and CAATs findings.',
      dialogue: [
        {
          speaker: 'Siddharth Verma',
          role: 'Chief Information Officer, IndusVerve Retail & Apparel Ltd.',
          statement:
            'Wait a second. Our InfoSec policy bars giving external auditors bank portal logins—offering a live Zoom screen share was standard cyber hygiene! And regarding Zenith (`PAY-0447`, `ZEN/26/4410-A`) and Apex (`PAY-0479`, `ACM892`), those carry completely distinct invoice numbers that passed our SAP exact-duplicate control cleanly. Maybe they’re just split billing lots of equal value—why call them fraud?',
        },
        {
          speaker: 'Digital Audit & CAATs Investigation Manager',
          role: 'Your Desk',
          statement:
            'We respect banking cybersecurity—which is why we used read-only API confirmation tokens, not payment logins—and EX-02’s immutable SIEM logs dismantle the "split billing" explanation.',
        },
      ],
      prompt: 'How do you refute CIO Siddharth Verma’s two arguments?',
      options: [
        {
          id: 'opt-a',
          text: 'Use read-only SA 505 Bank APIs (PDF/Zoom hid ₹4.50 Cr); EX-02 proves `SYS_ADMIN_09` rerouted ₹177.50 L (₹3 Cr total) — fraud & IFC Material Weakness.',
        },
        {
          id: 'opt-b',
          text: 'Treat ₹177.50 L as possible split deliveries and escalate only ₹122.50 L exact duplicates below ₹3.20 Cr materiality.',
        },
        {
          id: 'opt-c',
          text: 'Accept an HD-recorded Zoom call to resolve the ₹4.50 Cr gap, and suggest enabling MFA on `SYS_ADMIN_09` in FY 2026–27.',
        },
        {
          id: 'opt-d',
          text: 'Report only ₹122.50 L exact duplicates to the Audit Committee and keep the `SYS_ADMIN_09` SIEM log private with the CIO to avoid alarming the Board.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      weight: 1.5,
      standardReference: 'SA 500; SA 505; SA 240; SA 315; Companies Act, 2013 Sec 143(3)(i) & Sec 143(12)',
      debriefExplanation:
        'Verma’s pushback sounds reasonable superficially (cybersecurity against sharing payment logins; distinct invoice strings), yet collapses against cross-exhibit proof: (1) Read-only Bank API tokens / SA 505 direct bank confirmations never compromise payment security and caught ₹4.50 Cr of tampered PDF omissions; (2) EX-02 proves `PAY-0447` and `PAY-0479` were NOT split deliveries—`SYS_ADMIN_09` disabled fuzzy checks at 2 AM and rerouted vendor bank accounts to `AC-9981-SHELL`, proving ₹3.00 Cr insider fraud (exceeding the ₹1 Cr Sec 143(12) Central Government ADT-4 reporting threshold!) and an IFC Material Weakness.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — CFO Defends AI Vendor Certification & Immutable Blockchain Hashes',
      context:
        'CFO Ananya Krishnan resists booking the ₹7.20 Cr inventory write-down and ₹4.80 Cr recall provision.',
      dialogue: [
        {
          speaker: 'Ananya Krishnan',
          role: 'Chief Financial Officer, IndusVerve Retail & Apparel Ltd.',
          statement:
            'Booking ₹12 Crore of inventory and recall hits on top of the ₹3 Crore AP theft wipes out nearly a quarter of our ₹64 Crore PBT! Look—MerchAI v4.2 comes from a global SaaS vendor with a clean SOC 2 report, so we relied in good faith on its orders and plan to sell the denim next season at full price. And EcoChain’s SHA-256 blockchain blocks are mathematically unbreakable—we’re contesting NordicWear’s claim, so let’s keep both out of FY 2025–26 P&L!',
        },
        {
          speaker: 'Digital Audit & CAATs Investigation Manager',
          role: 'Your Desk',
          statement:
            'A vendor’s SOC 2 badge cannot protect against poisoned client CSV inputs, and cryptographic hashes cannot turn pesticide-tainted cotton into organic.',
        },
      ],
      prompt: 'What is the mandatory audit conclusion and statutory escalation required?',
      options: [
        {
          id: 'opt-a',
          text: 'Adjust all ₹15 Cr (₹3 Cr fraud, ₹7.20 Cr Ind AS 2, ₹4.80 Cr Ind AS 37); report Sec. 143(12), Adverse IFC 143(3)(i), SA 705 if unadjusted.',
        },
        {
          id: 'opt-b',
          text: 'Record only ₹3 Cr theft; carry denim at cost and disclose the ₹4.80 Cr NordicWear claim as contingent.',
        },
        {
          id: 'opt-c',
          text: 'Accept MerchAI’s SOC 2 and EcoChain’s hashes, issuing an Unmodified Opinion with an SA 701 Key Audit Matter.',
        },
        {
          id: 'opt-d',
          text: 'Issue an SA 705 Disclaimer citing scope limits over AI code and blockchain hashes, avoiding quantification of the ₹15.00 Cr misstatements.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference:
        'SA 240; SA 540; SA 705; Ind AS 2; Ind AS 37; Companies Act, 2013 Sec 143(3)(i) & Sec 143(12)',
      debriefExplanation:
        'Krishnan’s reliance on SOC 2 (which covers vendor infrastructure, not IndusVerve’s unvalidated CSV upload by `MERCH_BOT_04`) and SHA-256 immutability (which cannot cure off-chain forged GOTS certificates) fails completely. Independent liquidation quotes establish a ₹7.20 Cr Ind AS 2 write-down, and legal counsel confirmed a probable ₹4.80 Cr Ind AS 37 liability from pre-year-end notice EU-CLM-2026-09. Combined with ₹3.00 Cr insider fraud, total P&L misstatements equal ₹15.00 Cr (468.75% of materiality; 23.44% of PBT)—requiring immediate TCWG/Board & Sec 143(12) fraud escalation, an Adverse IFC report, and a Modified (Adverse/Qualified) SA 705 Opinion if unadjusted.',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'CAATs Investigation Findings Memo & Digital Audit Evidence Reliability Evaluation',
      prompt:
        'Draft a formal CAATs Findings Memorandum & Digital Audit Evidence Reliability Evaluation addressed to the Engagement Partner (Engagement Partner Arvind Menon) and Audit Committee of IndusVerve Retail & Apparel Ltd. (FY ended 31 March 2026). Cover: (1) Remote Audit Evidence Reliability under SA 500 & SA 505 (rejecting client-emailed PDFs and Zoom screen shares vs. Direct Bank Portal API exposing ₹4.50 Cr cash overstatement: ₹3.00 Cr Deccan Commercial Bank + ₹1.50 Cr National Industrial Bank); (2) CAATs 500-Row Interrogation Methodology & Hidden Twist (rejecting literal "Fake" vendor queries, distinguishing exact duplicates ₹122.50 L from format-disguised duplicates ₹177.50 L = ₹300.00 L / ₹3.00 Cr correlated to SYS_ADMIN_09 2 AM bank swaps to AC-9981-SHELL); (3) AI GIGO Evaluation (MerchAI v4.2 ₹48 Cr phantom CSV inputs → ₹24 Cr excess stock → ₹7.20 Cr Ind AS 2 NRV write-down); (4) Blockchain Oracle Evaluation (intact SHA-256 hashes vs. revoked/forged GOTS certificates → ₹4.80 Cr unrecorded Ind AS 37 recall claim); (5) Aggregate Materiality & Statutory Reporting Consequences (₹15.00 Cr = 468.75% of ₹3.20 Cr materiality / 23.44% of PBT; SA 240, Sec 143(12) ≥ ₹1 Cr ADT-4 fraud reporting, Sec 143(3)(i) Adverse IFC, SA 705 Modified Opinion if unadjusted); and (6) Targeted ITGC & Application Control Remediation Plan.',
      guidanceNote:
        'Organize with executive headings, exact payment IDs/amounts reconciled across EX-01 to EX-05, clear SA / Ind AS / Companies Act citations, and actionable ITGC remediation steps.',
      recommendedWords: '380–520 words',
      minWordCount: 266,
      modelAnswer: [
        'MEMORANDUM — CAATs INVESTIGATION FINDINGS & DIGITAL AUDIT EVIDENCE RELIABILITY EVALUATION',
        'Client: IndusVerve Retail & Apparel Ltd. (FY ended 31 March 2026) | To: Engagement Partner & Audit Committee | Draft PBT: ₹64.00 Cr | Overall Materiality (5%): ₹3.20 Cr | Performance Materiality: ₹2.40 Cr.',
        '1. Remote Audit Evidence Reliability (SA 500 & SA 505): Treasury’s client-emailed PDF bank statements (₹48.50 Cr) and proposed Zoom screen shares failed SA 500/SA 505 reliability criteria—both Deccan Commercial Bank and National Industrial Bank PDFs failed digital signature validation and showed Acrobat tampering metadata. Independent Direct Read-Only Bank Portal API confirmations established true cash of ₹44.00 Cr, exposing a ₹4.50 Cr cash overstatement (140.63% of materiality): ₹3.00 Cr in Deccan Commercial Bank (four March RTGS debits to AC-9981-SHELL excised from the PDF) and ₹1.50 Cr in National Industrial Bank (invoked LC margin debit and lien omitted from the PDF).',
        '2. 500-Row CAATs Interrogation & Format-Disguised Duplicate Twist (SA 330, SA 315 & SA 240): Rather than ineffective literal vendor-name queries ("Fake") or naive exact-string matching alone, full-population CAATs on the 500-row AP ledger (₹4,290.00 L) combined normalized invoice matching (stripping punctuation/leading zeros), Same Vendor + Same Amount ≤ 30 days, and correlation with SIEM privileged access logs (EX-02). This uncovered four unauthorized payouts totalling ₹300.00 Lakhs (₹3.00 Cr)—reconciling identically to the ₹3.00 Cr Deccan Commercial Bank API gap: (a) Exact-string duplicates: PAY-0388 (Nova Fiber Tech, INV-2026-7741, ₹62.50 L) and PAY-0421 (Orion Logistics, OR-99104, ₹60.00 L) = ₹122.50 L; and (b) Format-disguised duplicates: PAY-0447 (Zenith Synthetics, ZEN/26/4410-A vs. ZEN-2026-4410, ₹87.50 L) and PAY-0479 (Apex Cotton Mills, ACM892 vs. ACM-00892, ₹90.00 L) = ₹177.50 L. EX-02 proves shared super-user SYS_ADMIN_09 (no MFA) logged in at ~02:00 IST on 18, 19, 25, and 26 March, disabled duplicate/fuzzy checks, swapped vendor bank accounts to AC-9981-SHELL for ~20 minutes, self-approved each payout, and reverted master data.',
        '3. AI Forecasting GIGO Evaluation (SA 315, SA 540 & Ind AS 2): While MerchAI v4.2’s vendor holds a SOC 2 badge, auditing input/output integrity exposed ₹48.00 Cr of cancelled B2B flash-sale orders (+₹28 Cr Organic Denim; +₹20 Cr Technical Fleece) manually injected via MERCH_BOT_04 (EX-02 SEC-904). The corrupted model auto-ordered ₹24.00 Cr of excess slow-moving stock whose verified liquidation NRV is ₹16.80 Cr (70%), creating an unrecorded ₹7.20 Cr Ind AS 2 write-down (225% of materiality).',
        '4. Blockchain Oracle Evaluation (SA 500 & Ind AS 37): EcoChain’s SHA-256 hashes remained mathematically intact on-chain, yet direct GOTS registry inquiry proved Oracle Node #03 (Vindhya Agro-Cotton LLP) uploaded forged certificates revoked in Nov 2024 across ₹12.00 Cr of cotton, corroborated by pesticide lab tests and NordicWear GmbH’s 28 March 2026 recall notice EU-CLM-2026-09 for ₹4.80 Cr (150% of materiality; ₹0.00 Cr accrued).',
        '5. Aggregate Materiality, Statutory Fraud & Reporting Impact: Aggregate P&L misstatements total ₹15.00 Cr (₹3.00 Cr fraud loss + ₹7.20 Cr NRV write-down + ₹4.80 Cr recall provision = 468.75% of ₹3.20 Cr materiality; 23.44% of PBT), alongside ₹4.50 Cr cash overstatement. Mandatory actions: (i) Report ₹3.00 Cr insider fraud immediately to the Board/Audit Committee under SA 240 and initiate Central Government ADT-4 reporting under Companies Act, 2013 Section 143(12) (exceeds ₹1.00 Cr threshold); (ii) Report an Adverse Opinion on IFC under Section 143(3)(i) for pervasive ITGC/SoD failures; and (iii) Issue a Modified (Adverse / Qualified) Opinion under SA 705 unless full ₹15.00 Cr P&L and ₹4.50 Cr bank/lien restatements are booked.',
        '6. ITGC & Application Control Remediation: Eliminate shared super-user IDs (`SYS_ADMIN_09`), enforce MFA and privileged-access monitoring, lock duplicate/fuzzy invoice checks against admin override, institute dual maker-checker bank-master verification with independent vendor call-backs, enforce automated ERP-to-AI API ingestion (blocking manual CSV uploads), and require direct registry API validation for off-chain blockchain oracles.',
      ],
      keyTerms: [
        { term: 'SA 505', aliases: ['Direct Bank API', '4.50', '₹4.50 Cr', 'Zoom', 'tampered PDF'], rubricPointId: 'rub-1', minOccurrences: 1 },
        { term: '300', aliases: ['₹300', '₹3.00 Cr', '122.50', '177.50', 'ZEN/26/4410-A', 'ACM892'], rubricPointId: 'rub-2', minOccurrences: 1 },
        { term: 'SYS_ADMIN_09', aliases: ['AC-9981-SHELL', 'fuzzy', 'bank master', 'SoD', 'Segregation of Duties'], rubricPointId: 'rub-6', minOccurrences: 1 },
        { term: 'GIGO', aliases: ['MerchAI', '7.20', '₹7.20 Cr', 'Ind AS 2', 'NRV', '48'], rubricPointId: 'rub-3', minOccurrences: 1 },
        { term: 'Oracle', aliases: ['EcoChain', 'GOTS', '4.80', '₹4.80 Cr', 'Ind AS 37', 'SHA-256'], rubricPointId: 'rub-4', minOccurrences: 1 },
        { term: '15.00', aliases: ['₹15.00 Cr', '₹15 Cr', '468.75%', '23.44%'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'Section 143(12)', aliases: ['143(12)', 'ADT-4', 'Central Government', '₹1 Cr', 'SA 240'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'IFC', aliases: ['Section 143(3)(i)', 'Material Weakness', 'SA 705', 'Adverse'], rubricPointId: 'rub-5', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-1',
          criterion: 'Remote Audit Evidence Evaluation (SA 500 & SA 505)',
          detail:
            'Rejects client-emailed PDFs and Zoom screen shares, explains PDF tampering/spoofing risk, and reconciles Direct Bank API ₹4.50 Cr variance (₹3.00 Cr Deccan Commercial Bank + ₹1.50 Cr National Industrial Bank lien).',
          maxPoints: 5,
        },
        {
          id: 'rub-2',
          criterion: 'CAATs Interrogation & Format-Disguised Duplicate Twist',
          detail:
            'Rejects literal "Fake" trap, documents multi-layered CAATs (normalized invoice + same vendor/amount ≤ 30 days + SIEM correlation), and quantifies exact (₹122.50 L) + disguised (₹177.50 L) = ₹300.00 L (₹3.00 Cr) tied to SYS_ADMIN_09 & AC-9981-SHELL.',
          maxPoints: 5,
        },
        {
          id: 'rub-3',
          criterion: 'AI GIGO Audit & Inventory NRV Quantification (SA 540 & Ind AS 2)',
          detail:
            'Distinguishes vendor SOC 2 / neural-network code from input/output auditing; links MERCH_BOT_04’s ₹48 Cr phantom CSV inputs to ₹24 Cr excess stock and ₹7.20 Cr NRV write-down.',
          maxPoints: 5,
        },
        {
          id: 'rub-4',
          criterion: 'Blockchain Oracle Audit & Recall Liability (SA 500 & Ind AS 37)',
          detail:
            'Explains intact SHA-256 hashes vs. Oracle Problem (revoked/forged off-chain GOTS certificate at Node #03) and quantifies ₹4.80 Cr unrecorded NordicWear recall claim EU-CLM-2026-09.',
          maxPoints: 5,
        },
        {
          id: 'rub-5',
          criterion: 'Aggregate Materiality, Sec 143(12) Fraud, IFC & SA 705 Impact',
          detail:
            'Aggregates ₹15.00 Cr P&L misstatements (468.75% of ₹3.20 Cr materiality; 23.44% of PBT) and addresses SA 240, Sec 143(12) (≥ ₹1 Cr) Central Govt ADT-4 reporting, Adverse IFC under Sec 143(3)(i), and SA 705 Modified Opinion.',
          maxPoints: 5,
        },
        {
          id: 'rub-6',
          criterion: 'Actionable ITGC & Application Control Remediation Plan',
          detail:
            'Recommends retiring shared super-user IDs, enforcing MFA/SoD, locking duplicate/fuzzy checks, dual bank-master verification, automated ERP-to-AI feeds, and live oracle registry checks.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Remote Audit Evidence Tampering — Client PDFs & Zoom vs. Direct Bank API (₹4.50 Cr Overstatement)',
      summary:
        'Client-emailed PDF bank statements (₹48.50 Cr) failed digital signature validation and concealed ₹3.00 Cr of Deccan Commercial Bank debits to AC-9981-SHELL plus ₹1.50 Cr of National Industrial Bank LC margin/lien. Direct read-only Bank Portal API confirmations (₹44.00 Cr) proved the ₹4.50 Cr overstatement under SA 500/SA 505.',
      provingExhibitIds: ['EX-03'],
      standardReference: 'SA 500; SA 505',
      detectionCalculationIds: ['calc-1'],
      detectionDecisionIds: ['dec-1', 'dec-4'],
      detectionSampleIds: ['SMP-03'],
    },
    {
      id: 'iss-2',
      title: 'CAATs Exact-String Duplicate Payouts (Nova Fiber ₹62.50 L + Orion ₹60.00 L = ₹122.50 L)',
      summary:
        'Anomaly-based CAATs (`Vendor_Invoice_Number = Duplicate AND Payment_Date <= 30 Days`) on the 500-row dataset isolated PAY-0388 (Nova Fiber Tech, INV-2026-7741, +15 days) and PAY-0421 (Orion Logistics, OR-99104, +11 days), executed via SYS_ADMIN_09 off-hours overrides in EX-02.',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'SA 330; SA 240; SA 315',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-3',
      title: 'Hidden Twist — Format-Disguised Duplicates (Zenith ₹87.50 L + Apex ₹90.00 L = ₹177.50 L; Total ₹300 L)',
      summary:
        'Cross-checking EX-01 against EX-02 exposed two disguised duplicate payouts using altered invoice formats (`ZEN-2026-4410` → `ZEN/26/4410-A`; `ACM-00892` → `ACM892`) pushed at ~02:00 IST by SYS_ADMIN_09 after disabling fuzzy checks and swapping vendor bank accounts to AC-9981-SHELL—bringing total duplicate theft to ₹300.00 Lakhs (₹3.00 Cr, matching the Deccan Commercial Bank API variance and crossing the ₹1 Cr Sec 143(12) fraud threshold).',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03'],
      standardReference: 'SA 330; SA 240; SA 315; Companies Act, 2013 Sec 143(12) & Sec 143(3)(i)',
      detectionRequiredExhibitIds: ['EX-01', 'EX-02'],
      detectionCalculationIds: ['calc-2'],
      detectionDecisionIds: ['dec-2', 'dec-4'],
      detectionSampleIds: ['SMP-02'],
    },
    {
      id: 'iss-4',
      title: 'AI Forecasting GIGO Manipulation & Unrecorded ₹7.20 Cr Inventory NRV Write-Down',
      summary:
        'Cross-checking EX-02 (SEC-904 `MERCH_BOT_04`) and EX-04 revealed ₹48.00 Cr of phantom cancelled B2B flash-sale orders injected into MerchAI v4.2, triggering ₹24.00 Cr of excess seasonal stock worth only ₹16.80 Cr NRV (70%)—requiring a ₹7.20 Cr Ind AS 2 write-down (225% of materiality).',
      provingExhibitIds: ['EX-02', 'EX-04'],
      standardReference: 'SA 315; SA 500; SA 540; Ind AS 2',
      detectionCalculationIds: ['calc-3'],
      detectionDecisionIds: ['dec-3', 'dec-5'],
      detectionSampleIds: ['SMP-04'],
    },
    {
      id: 'iss-5',
      title: 'Blockchain Oracle Failure & Unrecorded ₹4.80 Cr Recall Provision (Aggregate ₹15.00 Cr P&L Impact)',
      summary:
        'While EcoChain’s SHA-256 hashes were immutable, off-chain verification (EX-05) proved Oracle Node #03 ingested revoked/forged GOTS certificates for ₹12.00 Cr of cotton, creating a probable ₹4.80 Cr EU buyer recall liability (Ind AS 37). Combined P&L misstatements total ₹15.00 Cr (468.75% of materiality; 23.44% of PBT).',
      provingExhibitIds: ['EX-05'],
      standardReference: 'SA 500; SA 315; Ind AS 37; SA 705',
      detectionCalculationIds: ['calc-4'],
      detectionDecisionIds: ['dec-3', 'dec-5'],
      detectionSampleIds: ['SMP-05'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Why did an exact-string CAATs duplicate-invoice query catch only ₹122.50 Lakhs of IndusVerve’s ₹300.00 Lakhs AP fraud, and what three complementary CAATs techniques must an auditor deploy to defeat invoice-format manipulation?',
      standardReference: 'SA 330; SA 240; SA 500',
      suggestedAnswer:
        'Exact-string matching fails whenever perpetrators insert slashes, suffixes (`ZEN/26/4410-A`), or drop hyphens and leading zeros (`ACM892`). Auditors must layer three CAATs techniques: (1) invoice-string normalization (stripping punctuation, spaces, prefixes/suffixes, and leading zeros before matching); (2) Same Vendor + Same Amount within a narrow time window (e.g., ≤ 30 days) regardless of invoice text; and (3) joining payment outputs against ERP privileged-access / vendor bank-master change logs (EX-02) to flag off-hours overrides and transient bank-account swaps.',
    },
    {
      id: 'fq-2',
      question:
        'Under Companies Act, 2013 Section 143(12) read with Rule 13 of the Companies (Audit and Auditors) Rules, 2014, what statutory reporting timeline and escalation steps are triggered by the ₹3.00 Crore insider AP fraud executed via `SYS_ADMIN_09`?',
      standardReference: 'Companies Act, 2013 Sec 143(12); Rule 13; SA 240; CARO 2020 Clause (xi)',
      suggestedAnswer:
        'Because the suspected fraud by an officer/employee against the company involves ₹3.00 Crore—exceeding the ₹1.00 Crore statutory threshold under Section 143(12) & Rule 13—the statutory auditor must: (1) report the matter to the Board / Audit Committee within 2 days of knowledge seeking their reply within 45 days; (2) forward the auditor’s report, Board’s reply, and auditor’s comments to the Central Government (MCA in Form ADT-4) within 15 days of receiving the reply (or within 15 days after the 45-day window expires if no reply is received); and (3) disclose the fraud under CARO 2020 Clause (xi).',
    },
    {
      id: 'fq-3',
      question:
        'Explain why a clean SOC 2 report on a SaaS AI vendor (`MerchAI v4.2`) and mathematically intact SHA-256 hashes on a permissioned blockchain (`EcoChain`) do NOT reduce substantive audit evidence requirements for inventory NRV and organic certification claims.',
      standardReference: 'SA 315; SA 402; SA 500; SA 540',
      suggestedAnswer:
        'A SOC 2 report evaluates the SaaS vendor’s platform security/availability controls—it does NOT validate the completeness or authenticity of manual CSV files uploaded by the client (`MERCH_BOT_04`’s ₹48 Cr phantom sales), nor does it verify year-end inventory NRV under Ind AS 2. Similarly, blockchain SHA-256 hashing guarantees post-ingestion immutability but cannot solve the "Oracle Problem": if forged off-chain GOTS certificates enter at Oracle Node #03, the ledger merely preserves fraudulent assertions immutably, making direct off-chain accreditation and legal-claim testing mandatory under SA 500.',
    },
  ],
};
