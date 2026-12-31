import type { FinalCaseDefinition, TableCellValue } from './types';

interface InvoiceRow extends Record<string, TableCellValue> {
  invNo: string;
  invDate: string;
  customerName: string;
  region: string;
  channel: string;
  erpRef: string;
  amountRs: number;
}

const CUSTOMERS = [
  'Narmada Mart Pvt. Ltd.',
  'Saraswati Departmental Stores',
  'Godavari Super Bazaar',
  'Malabar Retail Collective',
  'Konkan Traders LLP',
  'Deccan Hypermarkets Pvt. Ltd.',
  'Kaveri Lifestyle Outlets',
  'Satpura Wholesale Agencies',
  'Aravalli Consumer Mart',
  'Coromandel Fresh Retail',
  'Ganga Apparel Distributors',
  'Chambal Home Furnishing',
];

const REGIONS = ['West', 'South', 'North', 'Central'] as const;
const CHANNELS = ['Regional B2B', 'Franchisee', 'Modern Trade'] as const;

// 9 unsampled invoice amounts per 10-invoice block summing strictly to ₹9,00,000
const UNSAMPLED_BLOCK_AMOUNTS = [
  42000, 58000, 65000, 85000, 95000, 110000, 125000, 145000, 175000,
] as const;

const SAMPLED_HIGH_TIER_BLOCKS = new Set([15, 25, 35, 45, 55, 65, 75, 85]);
const SPECIAL_SAMPLED_BLOCKS: Record<number, number> = {
  11: 120000, // INV-0117: +₹5,000 omitted trade discount
  48: 156000, // INV-0487: +₹6,000 duplicate freight charge
  63: 950000, // INV-0637: ₹9,50,000 duplicate posting of INV-0636 (28-Feb-2026)
  82: 94000, // INV-0827: +₹4,000 credit-note transposition typo
};

function formatInvoiceDate(idxZeroBased: number): string {
  // Spread across Jan 2026 (31d), Feb 2026 (28d), Mar 2026 (31d) -> 90 days; pin idx 635 & 636 to 28-Feb-2026
  if (idxZeroBased === 635 || idxZeroBased === 636) return '28-Feb-2026';
  const dayIndex = Math.floor((idxZeroBased / 1000) * 90);
  if (dayIndex < 31) {
    return `${String(dayIndex + 1).padStart(2, '0')}-Jan-2026`;
  }
  if (dayIndex < 59) {
    return `${String(dayIndex - 30).padStart(2, '0')}-Feb-2026`;
  }
  return `${String(Math.min(31, dayIndex - 58)).padStart(2, '0')}-Mar-2026`;
}

function buildStratumBInvoicePopulation(): InvoiceRow[] {
  // Precompute zero-sum jitter pairs for sampled blocks >= 6 not in special/high-tier sets (78 blocks -> 39 pairs)
  const regularSampleBlocks: number[] = [];
  for (let b = 6; b < 100; b++) {
    if (!SAMPLED_HIGH_TIER_BLOCKS.has(b) && !(b in SPECIAL_SAMPLED_BLOCKS)) {
      regularSampleBlocks.push(b);
    }
  }
  const sampledJitterByBlock = new Map<number, number>();
  for (let i = 0; i + 1 < regularSampleBlocks.length; i += 2) {
    const delta = ((i / 2) % 3 + 1) * 3000; // ±3,000 / ±6,000 / ±9,000
    sampledJitterByBlock.set(regularSampleBlocks[i], delta);
    sampledJitterByBlock.set(regularSampleBlocks[i + 1], -delta);
  }

  const rows: InvoiceRow[] = [];

  for (let b = 0; b < 100; b++) {
    let unsampledSlot = 0;

    for (let o = 0; o < 10; o++) {
      const idx = b * 10 + o;
      const serial = idx + 1;
      const invNo = `INV-${String(serial).padStart(4, '0')}`;
      const isSampledRow = o === 6;

      let amountRs: number;
      let customerName = CUSTOMERS[(idx * 5 + b) % CUSTOMERS.length];
      let region: string = REGIONS[(idx + b) % REGIONS.length];
      let channel: string = CHANNELS[(idx + b * 2) % CHANNELS.length];
      let erpRef = `SAP-SD-${String(260001 + serial)}`;
      const invDate = formatInvoiceDate(idx);

      if (isSampledRow) {
        if (b in SPECIAL_SAMPLED_BLOCKS) {
          amountRs = SPECIAL_SAMPLED_BLOCKS[b];
        } else if (SAMPLED_HIGH_TIER_BLOCKS.has(b)) {
          amountRs = 95000;
        } else {
          amountRs = 90000 + (sampledJitterByBlock.get(b) ?? 0);
        }
      } else {
        // Blocks 62 & 63 combined have 18 unsampled slots totaling ₹18,00,000:
        // INV-0636 (b=63, o=5) = ₹9,50,000 + 17 other slots × ₹50,000 = ₹18,00,000 exact.
        if (b === 62 || b === 63) {
          amountRs = b === 63 && o === 5 ? 950000 : 50000;
        } else {
          const base =
            UNSAMPLED_BLOCK_AMOUNTS[(b * 3 + unsampledSlot) % UNSAMPLED_BLOCK_AMOUNTS.length];
          // Apply zero-sum variation only on slot 0 for paired even/odd blocks b >= 10 (excluding 62, 63)
          const jitter =
            b >= 10 && unsampledSlot === 0 ? (b % 2 === 0 ? 4000 : -4000) : 0;
          amountRs = base + jitter;
        }
        unsampledSlot += 1;
      }

      // Pin exact real-world attributes for the key invoices vouched across exhibits
      if (serial === 117) {
        customerName = 'Kaveri Lifestyle Outlets';
        region = 'South';
        channel = 'Modern Trade';
        erpRef = 'SAP-SD-260118';
      } else if (serial === 487) {
        customerName = 'Aravalli Consumer Mart';
        region = 'North';
        channel = 'Franchisee';
        erpRef = 'SAP-SD-260488';
      } else if (serial === 636) {
        customerName = 'Deccan Hypermarkets Pvt. Ltd.';
        region = 'West';
        channel = 'Modern Trade';
        erpRef = 'SAP-SD-260636';
      } else if (serial === 637) {
        customerName = 'Deccan Hypermarkets Pvt. Ltd.';
        region = 'West';
        channel = 'Modern Trade';
        erpRef = 'POS-SAP-2802-1412';
      } else if (serial === 827) {
        customerName = 'Konkan Traders LLP';
        region = 'West';
        channel = 'Regional B2B';
        erpRef = 'SAP-SD-260828';
      }

      rows.push({
        invNo,
        invDate,
        customerName,
        region,
        channel,
        erpRef,
        amountRs,
      });
    }
  }

  return rows;
}

const STRATUM_B_ROWS: InvoiceRow[] = buildStratumBInvoicePopulation();

export const SA530_STATISTICAL_AUDITOR_CASE: FinalCaseDefinition = {
  id: 'sa530-statistical-auditor',
  clientId: 'ca-final-sa530',
  caseCode: 'FIN-SA530-SA',
  title: 'SA 530 — The Statistical Auditor',
  subtitle: 'Stratification, Systematic Selection, Ratio Projection & Sampling Risk Evaluation',
  auditType: 'SA 530 — Audit Sampling (Trade Receivables)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },

  briefing: {
    clientName: 'Vindhya Retail Ltd.',
    entityProfile:
      'Listed Consumer & Wholesale Lifestyle Retailer · 1,025 Open Receivable Invoices · ₹15.00 Cr Gross Debtors',
    roleTitle: 'Audit Manager (Trade Receivables & Statistical Sampling)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 530 (Audit Sampling — ¶8 Unbiased Selection, ¶13 Anomalous Errors, ¶14–15 Projection & Evaluation)',
      'SA 530 Appendix 1 (Stratification & Value-Weighted Selection) & Appendix 4 (Sample Selection Methods)',
      'SA 320 (Materiality in Planning & Performing an Audit)',
      'SA 450 (Evaluation of Misstatements Identified During the Audit)',
      'SA 500 (Audit Evidence — CAATs & Corroborating Documentation)',
    ],
    background: [
      'Vindhya Retail Ltd. reports closing gross Trade Receivables of ₹15,00,00,000 (₹15.00 Cr) across 1,025 open year-end customer invoices as at 31 March 2026. Overall Materiality is set at ₹66,00,000 (₹66.00 Lakhs), and Performance Materiality (Tolerable Misstatement for Trade Receivables) is fixed at ₹50,00,000 (₹50.00 Lakhs).',
      'Inspection of the aging ledger shows extreme value skew: 25 institutional/national-chain invoices individually exceed ₹10,00,000 and total ₹5,00,00,000 (₹5.00 Cr), while the remaining 1,000 customer invoices (≤ ₹10,00,000 each) form a skewed tail totaling ₹10,00,00,000 (₹10.00 Cr).',
      'CFO Vikram Sethi insists that picking "the first 50 invoices stacked in Box #1 beside my office" satisfies the sampling budget and rejects using any random start or systematic interval. Meanwhile, preliminary vouching of the statistical sample has produced both routine billing discrepancies and a large duplicate posting that management claims should be dismissed.',
      'Review the complete 1,000-row Stratum B population ledger, stratification & random-start workpaper, sample vouching schedule, IT change log, and management correspondence. Design the sampling architecture, reject biased selection, quantify the ratio projection accurately, evaluate any error requiring special treatment, and judge whether Trade Receivables can be accepted against Performance Materiality and sampling risk.',
    ],
    objectives: [
      'Evaluate population skewness and apply SA 530 stratification: test 100% of invoices > ₹10 Lakhs (₹5.00 Cr) and draw an unbiased sample across the remaining 1,000-invoice tail (₹10.00 Cr).',
      'Enforce SA 530 ¶8 by rejecting the CFO’s block/haphazard selection (INV-0001 to INV-0050) in favor of Systematic Selection with a Random Start (#0007, interval k = 10, n = 100 invoices = ₹1.00 Cr).',
      'Vouch the systematic sample exceptions, cross-check supporting IT change logs and full-population CAATs records to determine how each exception must be treated, and compute exact Ratio Projection ((₹15,000 ÷ ₹1 Cr) × ₹10 Cr = ₹1,50,000).',
      'Evaluate total misstatement and Allowance for Sampling Risk against Performance Materiality (₹50.00 Lakhs) under SA 530 ¶14–15, resolve CFO & Partner challenges, and draft the SA 530 Audit Evaluation Memorandum.',
    ],
    financialSnapshot: [
      {
        label: 'Total Gross Debtors',
        value: '₹15.00 Cr',
        sublabel: '1,025 Open Invoices',
      },
      {
        label: 'Stratum A (> ₹10L)',
        value: '₹5.00 Cr',
        sublabel: '25 Invoices · 100% Tested',
      },
      {
        label: 'Stratum B (≤ ₹10L Tail)',
        value: '₹10.00 Cr',
        sublabel: '1,000 Invoices (EX-01)',
      },
      {
        label: 'Performance Materiality',
        value: '₹50.00 Lakhs',
        sublabel: 'OM = ₹66.00 Lakhs',
      },
    ],
    partnerMemo:
      'Engagement Partner Arjun Malhotra: "Never accept client-convenient stacks, and never eyeball a spreadsheet summary without inspecting the underlying population and supporting logs. Every exception found in a sample raises two distinct questions under SA 530: does it project across ₹10 Crore, and does our evidence leave enough cushion below ₹50 Lakhs for sampling risk?"',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Stratum B Trade Receivables Population Ledger (1,000 Invoices ≤ ₹10 Lakhs)',
      category: 'Sampling Frame / Population Extract',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Complete 1,000-row Stratum B receivables population (INV-0001 to INV-1000) totaling exact ₹10,00,00,000 (₹10.00 Cr). Enables direct inspection of the systematic sample (every 10th row starting at #0007 = ₹1,00,00,000) as well as adjacent invoice INV-0636 (₹9,50,000) and INV-0637 (₹9,50,000) on 28-Feb-2026.',
      summary:
        'Complete SAP-extracted open customer invoice register for Stratum B (all 1,000 Trade Receivable invoices ≤ ₹10,00,000 as at 31 March 2026; total book value ₹10,00,00,000).',
      unitNote: 'Invoice amounts in whole Indian Rupees (₹). Paginated 50 rows per page; search/sort scans all 1,000 rows.',
      columns: [
        { key: 'invNo', label: 'Invoice No.', type: 'text' },
        { key: 'invDate', label: 'Date', type: 'text' },
        { key: 'customerName', label: 'Customer', type: 'text' },
        { key: 'region', label: 'Region', type: 'text', filterable: true },
        { key: 'channel', label: 'Channel', type: 'text', filterable: true },
        { key: 'erpRef', label: 'ERP / Ref', type: 'text' },
        { key: 'amountRs', label: 'Amount (₹)', type: 'currency', align: 'right' },
      ],
      rows: STRATUM_B_ROWS,
      footnote:
        'Reconciliation: 1,000 Stratum B invoices (INV-0001 to INV-1000) = ₹10,00,00,000 (₹10.00 Cr). Combined with Stratum A (25 invoices > ₹10 Lakhs = ₹5,00,00,000) = Total Trade Receivables ₹15,00,00,000.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Stratification Summary & Systematic Selection Sheet (WP-SA530-PLAN)',
      category: 'Audit Sampling Design',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Vindhya Retail Engagement Team (Audit Planning File)',
      referenceNo: 'WP-SA530-PLAN-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the SA 530 stratification split (Stratum A > ₹10L: 25 invoices = ₹5.00 Cr, 100% tested with ₹0 errors; Stratum B ≤ ₹10L: 1,000 invoices = ₹10.00 Cr), Tolerable Misstatement (₹50,00,000), and unbiased Systematic Selection parameters (Random Start #0007, k = 10, n = 100 invoices totaling ₹1,00,00,000).',
      summary:
        'Working paper documenting materiality thresholds, receivable stratification > ₹10 Lakhs vs. ≤ ₹10 Lakhs, 100% Stratum A testing results, and random-start systematic sampling parameters.',
      sections: [
        {
          heading: '1. Materiality & Tolerable Misstatement Calibration',
          paragraphs: [
            'Overall Materiality (OM) for Vindhya Retail Ltd. FY 2025–26 is ₹66,00,000 (₹66.00 Lakhs). Performance Materiality / Tolerable Misstatement for Trade Receivables substantive testing is set at ₹50,00,000 (₹50.00 Lakhs).',
            'Audit Objective: Test existence and valuation assertions of gross Trade Receivables (₹15,00,00,000 across 1,025 open invoices) using statistical sampling under SA 530.',
          ],
        },
        {
          heading: '2. Population Stratification (SA 530 Appendix 1)',
          paragraphs: [
            'Stratum A — High-Value Key Items (Individual Invoice > ₹10,00,000): 25 national key-account invoices ranging from ₹12,00,000 to ₹42,00,000, totaling ₹5,00,00,000 (33.3% of total book value in just 2.4% of invoice count). Strategy: 100% examination against signed delivery challans, E-Way bills, and post-year-end bank realizations. Result: 25 of 25 invoices verified clean (₹0 misstatement; zero sampling risk).',
            'Stratum B — Skewed Remaining Tail (Individual Invoice ≤ ₹10,00,000): 1,000 customer invoices (INV-0001 through INV-1000 in EX-01) totaling exact ₹10,00,00,000 (₹10.00 Cr). Strategy: Statistical sampling across all 1,000 units.',
          ],
        },
        {
          heading: '3. Systematic Selection With Random Start (SA 530 ¶8 & Appendix 4)',
          paragraphs: [
            'To replace management’s proposed Box #1 block (INV-0001 to INV-0050, totaling ₹49,50,000), the audit team generated a cryptographically seeded random start between 1 and 10: Random Start = #0007 (Row 7, INV-0007).',
            'Sampling Interval (k) = 1,000 ÷ 100 = 10. Selected Sample (n = 100 invoices): INV-0007, INV-0017, INV-0027, ..., INV-0997. Sum of book values of the 100 sampled invoices = ₹1,00,00,000 (₹1.00 Cr, representing 10.0% of Stratum B book value).',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: '100-Invoice Systematic Sample Vouching Schedule (Exceptions Register)',
      category: 'Substantive Vouching Output',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reports exact vouching findings across the 100 sampled Stratum B invoices (₹1,00,00,000 tested): 96 invoices clean, 3 routine billing/discount/freight discrepancies totaling ₹15,000 (INV-0117 ₹5,000; INV-0487 ₹6,000; INV-0827 ₹4,000), plus INV-0637 (₹9,50,000 duplicate posting of INV-0636 on 28-Feb-2026).',
      summary:
        'Detailed substantive vouching results comparing booked invoice balances against customer contracts, signed lorry receipts/E-Way bills, credit notes, and subsequent bank collections for all 100 systematically selected invoices.',
      unitNote: 'Amounts in ₹ (Rupees). All 100 selected sample invoices total ₹1,00,00,000.',
      columns: [
        { key: 'sampleItem', label: 'Sample Scope', type: 'text' },
        { key: 'invDate', label: 'Date', type: 'text' },
        { key: 'customer', label: 'Customer', type: 'text' },
        { key: 'bookRs', label: 'Book Value (₹)', type: 'currency', align: 'right' },
        { key: 'auditedRs', label: 'Audited Value (₹)', type: 'currency', align: 'right' },
        { key: 'diffRs', label: 'Overstatement (₹)', type: 'currency', align: 'right' },
        { key: 'evidenceNote', label: 'Vouching Observation', type: 'text' },
      ],
      rows: [
        {
          sampleItem: '96 Other Systematic Invoices (incl. INV-0007)',
          invDate: 'Jan–Mar 2026',
          customer: 'Multiple Stratum B Accounts',
          bookRs: 8680000,
          auditedRs: 8680000,
          diffRs: 0,
          evidenceNote: 'Matched 100% to signed delivery proof, E-Way bills & April bank receipts.',
        },
        {
          sampleItem: 'INV-0117 (Ref SAP-SD-260118)',
          invDate: '12-Jan-2026',
          customer: 'Kaveri Lifestyle Outlets',
          bookRs: 120000,
          auditedRs: 115000,
          diffRs: 5000,
          evidenceNote: 'Agreed 5% seasonal trade discount omitted on manual billing entry.',
        },
        {
          sampleItem: 'INV-0487 (Ref SAP-SD-260488)',
          invDate: '14-Feb-2026',
          customer: 'Aravalli Consumer Mart',
          bookRs: 156000,
          auditedRs: 150000,
          diffRs: 6000,
          evidenceNote: 'Outward transporter freight billed twice by regional dispatch desk.',
        },
        {
          sampleItem: 'INV-0637 (Ref POS-SAP-2802-1412)',
          invDate: '28-Feb-2026',
          customer: 'Deccan Hypermarkets Pvt. Ltd.',
          bookRs: 950000,
          auditedRs: 0,
          diffRs: 950000,
          evidenceNote: 'Duplicate ledger posting of dispatch already billed on INV-0636 (28-Feb-2026, settled 18-Mar-2026).',
        },
        {
          sampleItem: 'INV-0827 (Ref SAP-SD-260828)',
          invDate: '15-Mar-2026',
          customer: 'Konkan Traders LLP',
          bookRs: 94000,
          auditedRs: 90000,
          diffRs: 4000,
          evidenceNote: 'Manual credit-note short-posting transposition error (booked ₹10k vs ₹14k return).',
        },
      ],
      footnote:
        'Total Sample Book Value Tested = ₹86,80,000 + ₹1,20,000 + ₹1,56,000 + ₹9,50,000 + ₹94,000 = ₹1,00,00,000 (100 invoices).',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'IT Change Ticket CR-2026-088 & 100% Population CAATs Duplicate Audit Log',
      category: 'IT Audit & Full-Population CAATs',
      date: '12 April 2026',
      kind: 'document',
      issuer: 'Vindhya Retail IT Controls & Audit Analytics Team',
      referenceNo: 'CAATS-IRN-CR2026-088',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-03 against EX-04 proves INV-0637 was caused exclusively by a 15-minute SAP–POS bridge retry defect during CR-2026-088 on 28 Feb 2026 (14:05–14:20 IST) and that a 100% CAATs E-Invoice IRN/Waybill scan across all 1,000 Stratum B rows found zero other duplicates anywhere in the population.',
      summary:
        'SAP–POS middleware incident ticket CR-2026-088 extracted from IT ServiceNow, paired with full-population CAATs E-Invoice IRN, E-Way bill, and customer-date duplicate verification across all 1,025 invoices.',
      sections: [
        {
          heading: '1. IT Production Change Log — Ticket CR-2026-088 (28 Feb 2026)',
          paragraphs: [
            'During scheduled deployment of GST E-Invoice API patch v4.2 on 28 February 2026 between 14:05 IST and 14:20 IST (15-minute deployment window), the SAP–POS synchronous bridge temporarily lacked an idempotency token check during timeout retries.',
            'Exactly one billing payload transmitted at 14:12:09 IST — batch reference POS-SAP-2802-1412 (customer: Deccan Hypermarkets Pvt. Ltd., ₹9,50,000, creating duplicate INV-0637 after INV-0636) — retried once before the patch was rolled back at 14:20 IST and idempotency guards were restored and regression-tested.',
            'Manual billing workstations handling customer discounts, freight charges, and return credit notes operate outside the SAP–POS bridge and were unaffected by CR-2026-088.',
          ],
        },
        {
          heading: '2. 100% Full-Population CAATs Duplicate & IRN Verification (All 1,025 Invoices)',
          paragraphs: [
            'Using IDEA / ACL scripts run directly against the SAP billing database and NIC GST E-Invoice portal hash logs across ALL 25 Stratum A invoices and ALL 1,000 Stratum B invoices (INV-0001 through INV-1000):',
            '• Same-Amount + Same-Customer + Same-Date Duplicates Found: 1 pair ONLY (INV-0636 & INV-0637 for Deccan Hypermarkets Pvt. Ltd., ₹9,50,000 on 28-Feb-2026). Remaining 998 Stratum B invoices = 0 duplicates.',
            '• Middleware Batch Retries Across FY 2025–26 (1 Apr 2025 – 31 Mar 2026): 1 event ONLY (POS-SAP-2802-1412 during the 14:05–14:20 IST window on 28 Feb 2026).',
            '• Distinct GST E-Invoice IRNs Verified: 1,024 unique active IRNs matched 1:1 to valid E-Way dispatches; INV-0637 carried no separate NIC IRN or dispatch challan.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Selection Pushback & Sampling Evaluation Review',
      category: 'Management & Partner Correspondence',
      date: '13 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Vikram Sethi’s attempt to substitute Box #1 block sampling (INV-0001 to INV-0050) for systematic random selection and his subsequent demand to ignore INV-0637 completely if it is not projected.',
      subject: 'RE: Vindhya Retail FY26 Debtors Sampling — Box #1 Stack vs. Systematic Sample',
      summary:
        'Internal and client emails documenting the CFO’s request to pull INV-0001–0050 from Box #1 and Partner instructions regarding preliminary sample exceptions.',
      thread: [
        {
          id: 'msg-1',
          from: 'Vikram Sethi, CFO <v.sethi@vindhyaretail.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '06 April 2026, 10:15 IST',
          body: [
            'Dear Audit Team,',
            'Please do not waste two days pulling random invoice numbers scattered across four regional warehouses using a random number generator. Archival Box #1 right beside my cabin contains INV-0001 through INV-0050 (totaling ₹49,50,000) neatly bound in chronological order with challans attached.',
            'Those 50 invoices represent 5% of the Stratum B count—just pick INV-0001 to INV-0050 and close the existence testing by Friday.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Vikram Sethi, CFO <v.sethi@vindhyaretail.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          cc: 'Arjun Malhotra, Partner <arjun.m@pkb-ca.in>',
          timestamp: '13 April 2026, 16:40 IST',
          body: [
            'I just saw your draft vouching sheet showing ₹9,50,000 on INV-0637 plus ₹15,000 across three small billing typos (₹9,65,000 total). You surely cannot multiply ₹9,65,000 by 10 to project ₹96.50 Lakhs against our ₹50 Lakh materiality! Either switch back to Box #1 (where all 50 invoices were clean) or treat the IT glitch as zero adjustment.',
          ],
        },
        {
          id: 'msg-3',
          from: 'CA Arjun Malhotra, Engagement Partner <arjun.m@pkb-ca.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '13 April 2026, 18:05 IST',
          body: [
            'Please complete the SA 530 working paper and respond formally. Specifically quantify: (1) the valid ratio projection of representative sample errors, (2) how INV-0637 must be treated based on your cross-check of EX-03 and EX-04, (3) total misstatement plus remaining Allowance for Sampling Risk vs. ₹50.00 Lakhs Performance Materiality, and (4) the mandatory journal adjustment before sign-off.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Corporate Store Petty Cash Imprest & Stationery Vouchers (FY 2025–26)',
      category: 'Treasury Operations (Distractor)',
      date: '09 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Monthly headquarters and regional petty cash imprest counts reconcile cleanly (₹3.60 Lakhs annual spend). Has no bearing on Trade Receivables statistical sampling.',
      summary:
        'Quarterly physical cash count and stationery reimbursement summary for head office and regional store petty cash floats.',
      unitNote: 'Amounts in ₹ (Rupees).',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'floatLimit', label: 'Imprest Float (₹)', type: 'currency', align: 'right' },
        { key: 'vouchedSpend', label: 'Vouched Spend (₹)', type: 'currency', align: 'right' },
        { key: 'physicalCount', label: 'Surprise Count (₹)', type: 'currency', align: 'right' },
        { key: 'variance', label: 'Variance', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 (Apr–Jun 2025)', floatLimit: 100000, vouchedSpend: 88000, physicalCount: 12000, variance: 0 },
        { quarter: 'Q2 (Jul–Sep 2025)', floatLimit: 100000, vouchedSpend: 92000, physicalCount: 8000, variance: 0 },
        { quarter: 'Q3 (Oct–Dec 2025)', floatLimit: 100000, vouchedSpend: 95000, physicalCount: 5000, variance: 0 },
        { quarter: 'Q4 (Jan–Mar 2026)', floatLimit: 100000, vouchedSpend: 85000, physicalCount: 15000, variance: 0 },
      ],
      footnote: '100% of petty cash counts reconciled cleanly with zero shortages.',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'CPCB Plastic Packaging Extended Producer Responsibility (EPR) Return',
      category: 'Environmental Compliance (Distractor)',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Vindhya Retail Sustainability & Legal Desk',
      referenceNo: 'CPCB-EPR-2026-VRL',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Annual plastic packaging recycling credits certificate filed on time with CPCB; unrelated to Trade Receivables sampling or misstatement projection.',
      summary:
        'Statutory annual EPR compliance acknowledgement confirming 100% fulfillment of plastic packaging recycling targets for retail carry-bags.',
      sections: [
        {
          heading: 'EPR Obligation & Credit Retirement Summary',
          paragraphs: [
            'Vindhya Retail Ltd. fulfilled its FY 2025–26 Category-II flexible packaging obligation of 142 Metric Tonnes through registered CPCB Plastic Waste Processors and obtained clean Annual Compliance Verification Certificate #EPR-2026-4419.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-projected-routine',
      stage: 'testing',
      title: 'Ratio Projection of Representative Sample Errors (SA 530 ¶14)',
      prompt:
        'Using the systematic sample book value tested in EX-02/EX-03 (₹1,00,00,000 across 100 invoices), the representative sample billing errors in EX-03 (excluding any proven isolated event substantiated in EX-04), and the Stratum B population book value (₹10,00,00,000 in EX-01), compute the **Projected Misstatement** in whole Rupees (₹).',
      formatHint: 'Enter exact whole amount in ₹ (Rupees) without commas (e.g., 200000)',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 150000,
      tolerance: 100,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Representative Sample Errors (EX-03) = ₹5,000 (INV-0117) + ₹6,000 (INV-0487) + ₹4,000 (INV-0827) = ₹15,000. Sample Book Value Tested = ₹1,00,00,000 (₹1 Cr). Stratum B Population Book Value = ₹10,00,00,000 (₹10 Cr). Ratio Projection (SA 530 ¶14) = (₹15,000 ÷ ₹1,00,00,000) × ₹10,00,00,000 = 0.15% × ₹10,00,00,000 = ₹1,50,000 (₹1.50 Lakhs). INV-0637 (₹9,50,000) is NOT projected because EX-04 proves it was a unique 15-minute CR-2026-088 retry defect with 0 other duplicates across all 1,000 rows.',
    },
    {
      id: 'calc-total-eval-misstatement',
      stage: 'testing',
      title: 'Total Misstatement Evaluated Against Tolerable Misstatement (SA 530 ¶13–14)',
      prompt:
        'Combine your **Projected Representative Misstatement** with the **Known Isolated Misstatement** that still requires client correction (`INV-0637`) to determine the **Total Stratum B Misstatement (in ₹)** to compare against Performance Materiality (₹50,00,000). (Recall Stratum A > ₹10L had ₹0 errors).',
      formatHint: 'Enter exact whole amount in ₹ (Rupees) without commas (e.g., 1200000)',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 1100000,
      tolerance: 100,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Total Evaluated Misstatement = Projected Representative Misstatement (₹1,50,000) + Isolated Anomalous Error INV-0637 (₹9,50,000) + Stratum A Errors (₹0) = ₹11,00,000 (₹11.00 Lakhs). Note: Had INV-0637 been wrongly projected instead of isolated, the unisolated ratio projection would have been ((₹15,000 + ₹9,50,000) ÷ ₹1,00,00,000) × ₹10,00,00,000 = ₹96,50,000 (> ₹50,00,000 PM)!',
    },
    {
      id: 'calc-sampling-risk-cushion',
      stage: 'confrontation',
      title: 'Remaining Allowance for Sampling Risk Below Performance Materiality (SA 530 ¶15)',
      prompt:
        'Given Performance Materiality / Tolerable Misstatement of ₹50,00,000 (EX-02) and your Total Evaluated Misstatement (Projected Representative + Isolated Anomaly), compute the remaining **Allowance for Sampling Risk cushion (in ₹)** available before Tolerable Misstatement would be breached.',
      formatHint: 'Enter exact whole amount in ₹ (Rupees) without commas (e.g., 3500000)',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 3900000,
      tolerance: 100,
      weight: 1.0,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Tolerable Misstatement (Performance Materiality) = ₹50,00,000. Less Total Evaluated Misstatement (₹1,50,000 projected + ₹9,50,000 isolated anomaly) = ₹11,00,000. Remaining Allowance for Sampling Risk = ₹50,00,000 − ₹11,00,000 = ₹39,00,000 (₹39.00 Lakhs = 3.90% of Stratum B vs. 0.15% observed representative rate), comfortably absorbing sampling risk—provided management books the ₹9,65,000 known adjustment.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect key Stratum A and Stratum B sample units/logs below to examine raw vouching observations, cross-check supporting system records across EX-01 to EX-04, and record your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-stratum-a',
        referenceCode: 'STR-A-25',
        area: 'Stratum A (> ₹10L)',
        description: '25 Institutional Key-Account Invoices (> ₹10,00,000 each)',
        recordedAmountLabel: '₹5,00,00,000 (100% Tested)',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          '25 of 25 invoices verified directly against customer POs, signed lorry receipts, GST E-Way bills, and post-year-end NEFT/RTGS bank realizations. Exceptions identified: ₹0.',
      },
      {
        id: 'smp-inv-0007',
        referenceCode: 'INV-0007',
        area: 'Stratum B — Random Start',
        description: 'First Systematic Sample Unit (Random Start Row #0007; k = 10)',
        recordedAmountLabel: '₹90,000',
        linkedExhibitId: 'ex-01',
        hasException: false,
        vouchingResult:
          'Invoice INV-0007 verified to approved sales order, valid NIC IRN, signed store delivery challan, and full bank settlement on 02 April 2026. Book value = Audited value (₹0 difference).',
      },
      {
        id: 'smp-routine-3',
        referenceCode: 'INV-0117 / 0487 / 0827',
        area: 'Stratum B — Billing Sample',
        description: 'Three Sampled Invoices Showing Billing / Credit-Note Variances',
        recordedAmountLabel: '₹3,70,000 Combined',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'INV-0117 (₹1,20,000 vs ₹1,15,000 audited): ₹5,000 omitted 5% trade discount. INV-0487 (₹1,56,000 vs ₹1,50,000 audited): ₹6,000 freight double-charge. INV-0827 (₹94,000 vs ₹90,000 audited): ₹4,000 return credit-note transposition typo. Combined overstatement = ₹15,000 across routine manual billing processes.',
      },
      {
        id: 'smp-inv-0637',
        referenceCode: 'INV-0637',
        area: 'Stratum B — Middleware Ref',
        description: 'Deccan Hypermarkets Pvt. Ltd. (28-Feb-2026, POS-SAP-2802-1412)',
        recordedAmountLabel: '₹9,50,000',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Vouching confirms goods worth ₹9,50,000 were shipped once and billed properly under INV-0636 (28-Feb-2026, paid 18-Mar-2026). INV-0637 (also dated 28-Feb-2026 for ₹9,50,000 under ref POS-SAP-2802-1412) has no second dispatch challan or separate NIC IRN; audited value = ₹0 (overstatement = ₹9,50,000). Check EX-04 for root cause and population incidence.',
      },
      {
        id: 'smp-caats-irn',
        referenceCode: 'CAATS-1000',
        area: 'Full Population CAATs',
        description: 'IT Change CR-2026-088 Log & 100% IRN / Duplicate Scan (EX-04)',
        recordedAmountLabel: '1,025 Total Invoices',
        linkedExhibitId: 'ex-04',
        hasException: false,
        vouchingResult:
          'CR-2026-088 caused one 15-minute missing idempotency window (28 Feb 2026, 14:05–14:20 IST) hitting batch POS-SAP-2802-1412 only before rollback. Full 100% IDEA/ACL scan across all 1,000 Stratum B rows confirms 0 other duplicate invoices or retry errors.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-strat-selection',
        title: 'Finding 1 — Population Stratification & Unbiased Selection Integrity',
        prompt:
          'Document Condition (EX-01, EX-02, EX-05 skewness & Box #1 request), Criteria (SA 530 ¶8, Appendix 1 & Appendix 4), and Effect.',
        conditionPlaceholder:
          'Detail > ₹10L vs ≤ ₹10L stratification and CFO’s INV-0001..0050 Box #1 proposal...',
        criteriaPlaceholder:
          'Cite SA 530 Appendix 1 (stratification) & SA 530 ¶8 (equal/valid chance of selection)...',
        effectPlaceholder:
          'State how 100% testing Stratum A + systematic selection (#0007, k=10) eliminated bias...',
        modelCondition:
          'Trade Receivables (₹15.00 Cr) exhibit severe skew: 25 invoices > ₹10 Lakhs account for ₹5.00 Cr (33.3% value), while 1,000 invoices ≤ ₹10 Lakhs total ₹10.00 Cr (EX-01, EX-02). CFO Vikram Sethi pushed block selection of Box #1 (INV-0001..0050 = ₹49.50L; EX-05).',
        modelCriteria:
          'SA 530 Appendix 1 supports stratifying high-value items to reduce variance/sampling risk. SA 530 ¶8 & Appendix 4 require selecting items so every sampling unit in the population has a chance of selection—prohibiting biased block/haphazard selection.',
        modelEffect:
          'Testing 100% of Stratum A (₹5.00 Cr, ₹0 error) removed all sampling risk on large accounts, and systematic sampling from Random Start #0007 (k = 10, n = 100 = ₹1.00 Cr) secured a statistically valid sample covering INV-0007 through INV-0997.',
      },
      {
        id: 'fnd-ratio-anomaly',
        title: 'Finding 2 — Representative Ratio Projection & Special Error Evaluation',
        prompt:
          'Document Condition (EX-03 exceptions & EX-04 root-cause/100% CAATs proof), Criteria (SA 530 ¶13 & ¶14), and Effect.',
        conditionPlaceholder:
          'Separate the ₹15,000 manual billing errors from INV-0637 (₹9,50,000) using EX-03 and EX-04...',
        criteriaPlaceholder:
          'Cite SA 530 ¶14 (ratio projection) and SA 530 ¶13 (high-certainty anomaly isolation)...',
        effectPlaceholder:
          'Quantify Projected ₹1,50,000 vs. unisolated ₹96,50,000 and known adjustment ₹9,65,000...',
        modelCondition:
          'Vouching the ₹1.00 Cr systematic sample (EX-03) uncovered ₹15,000 of routine manual errors (INV-0117 ₹5k + INV-0487 ₹6k + INV-0827 ₹4k) plus INV-0637 (₹9,50,000 duplicate of INV-0636). Cross-checking EX-04 proved INV-0637 stemmed solely from a rolled-back 15-minute patch window (CR-2026-088 on 28 Feb 2026) and a 100% CAATs IRN/duplicate scan confirmed 0 other duplicates across all 1,000 rows.',
        modelCriteria:
          'Under SA 530 ¶14, representative misstatements must be projected to the population ((₹15,000 ÷ ₹1,00,00,000) × ₹10,00,00,000 = ₹1,50,000). Under SA 530 ¶13, an error proven with high certainty not to be representative (anomalous) is excluded from projection—though the known misstatement still requires investigation and client adjustment.',
        modelEffect:
          'Prevents false rejection via naive projection (₹96,50,000), establishes Projected Representative Misstatement = ₹1,50,000 plus Isolated Known Anomaly = ₹9,50,000 (₹11,00,000 total evaluated), and requires management to adjust ₹9,65,000 of known errors.',
      },
      {
        id: 'fnd-sampling-risk',
        title: 'Finding 3 — Sampling Risk Evaluation vs. Performance Materiality',
        prompt:
          'Document Condition (₹11.00L total evaluated vs ₹50.00L PM), Criteria (SA 530 ¶15 & ¶A21–A23), and Effect.',
        conditionPlaceholder:
          'Compare ₹1,50,000 projected + ₹9,50,000 isolated anomaly against ₹50,00,000 Tolerable Misstatement...',
        criteriaPlaceholder:
          'Cite SA 530 ¶15 on evaluating projected misstatement AND allowance for sampling risk...',
        effectPlaceholder:
          'Document the ₹39,00,000 cushion and final conclusion on Trade Receivables...',
        modelCondition:
          'Projected representative misstatement (₹1,50,000, or 0.15%) plus the isolated anomaly (₹9,50,000) equals ₹11,00,000 compared against Performance Materiality / Tolerable Misstatement of ₹50,00,000 (EX-02), leaving an Allowance for Sampling Risk cushion of ₹39,00,000 (3.90% margin).',
        modelCriteria:
          'Under SA 530 ¶15 & ¶A21–A23, the auditor cannot conclude solely because a point projection is below materiality; the auditor must evaluate whether Projected Misstatement + Isolated Anomalies + Allowance for Sampling Risk remains comfortably below Tolerable Misstatement.',
        modelEffect:
          'Subject to management recording the ₹9,65,000 credit/billing adjustment (leaving only ₹1,35,000 residual projected uncertainty well below ₹50,00,000 PM), Trade Receivables of ₹15.00 Cr provide a reasonable basis for conclusions without requiring extended sampling or SA 705 modification.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-stratification',
      stage: 'risk-materiality',
      title: 'Population Stratification — Handling the ₹15.00 Cr Skewed Receivables Ledger',
      context:
        'Vindhya Retail’s ₹15.00 Cr gross Trade Receivables (EX-02) consist of 25 institutional invoices > ₹10 Lakhs totaling ₹5.00 Cr (33.3% of balance in 2.4% of items) plus 1,000 skewed customer invoices ≤ ₹10 Lakhs totaling ₹10.00 Cr (EX-01). Tolerable Misstatement is ₹50.00 Lakhs.',
      prompt:
        'Under SA 530 Appendix 1, which sampling design maximizes audit efficiency and eliminates sampling risk on the high-value tail?',
      options: [
        {
          id: 'opt-strat-correct',
          text: 'Stratify by value: test 100% of Stratum A (25 invoices > ₹10L = ₹5.00 Cr, zero sampling risk) and statistically sample Stratum B (1,000 invoices ≤ ₹10L = ₹10.00 Cr).',
        },
        {
          id: 'opt-strat-srs',
          text: 'Run Simple Random Sampling across all 1,025 invoices unstratified so high-value institutional invoices and small regional bills carry identical selection probability throughout the sample.',
        },
        {
          id: 'opt-strat-reverse',
          text: 'Test 100% of the 1,000 smaller Stratum B invoices and select a judgemental sample of 5 invoices from Stratum A (> ₹10 Lakhs).',
        },
        {
          id: 'opt-strat-region',
          text: 'Stratify solely by sales region (West, South, North, Central) without isolating > ₹10 Lakh institutional invoices, then project errors discovered in smaller retail bills uniformly across institutional balances.',
        },
      ],
      correctOptionId: 'opt-strat-correct',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1.0,
      standardReference: 'SA 530 ¶A8 & Appendix 1',
      debriefExplanation:
        'Under **SA 530 Appendix 1**, stratifying a highly skewed population into more homogeneous sub-populations reduces sample size without proportionally increasing sampling risk. Testing **100% of Stratum A (`25` invoices `> ₹10 Lakhs` = `₹5.00 Cr`)** completely eliminates sampling risk on one-third of receivables (`₹0` errors found), allowing statistical sampling to focus cleanly on **Stratum B (`1,000` rows `≤ ₹10 Lakhs` = `₹10.00 Cr`)**.',
    },
    {
      id: 'dec-selection-method',
      stage: 'risk-materiality',
      title: 'SA 530 ¶8 Sample Selection — Responding to CFO’s Box #1 Block Proposal',
      context:
        'CFO Vikram Sethi (EX-05) urges your team to skip the random start / RNG and vouch archival Box #1 beside his cabin (INV-0001 through INV-0050, totaling ₹49,50,000 in EX-01), arguing 50 sequential invoices represent 5% of Stratum B count and are clean.',
      prompt:
        'How must the Audit Manager respond under SA 530 ¶8 and Appendix 4?',
      options: [
        {
          id: 'opt-sel-reject',
          text: 'Reject INV-0001..0050 as block selection violating SA 530 ¶8 (950 items get zero chance); enforce RNG or Systematic Selection (#0007, k=10, n=100 = ₹1.00 Cr).',
        },
        {
          id: 'opt-sel-accept',
          text: 'Accept INV-0001..0050 because vouching 50 consecutive pre-bound invoices satisfies the audit time budget and covers ₹49.50 Lakhs cleanly.',
        },
        {
          id: 'opt-sel-expand-box',
          text: 'Expand the Box #1 sequential block to INV-0001..0100 consecutively so the tested book value reaches ₹1.00 Cr while preserving easy physical file retrieval from the CFO’s cabin.',
        },
        {
          id: 'opt-sel-haphazard',
          text: 'Ask the CFO’s billing clerk to pull 100 miscellaneous invoices from various shelves across the warehouse (haphazard client-assisted selection) to avoid RNG setup delays and still cover multiple months.',
        },
      ],
      correctOptionId: 'opt-sel-reject',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 530 ¶8 & Appendix 4',
      debriefExplanation:
        'Under **SA 530 ¶8**, the auditor SHALL select items for the sample in such a way that **each sampling unit in the population has a chance of selection**. **Block selection** (`INV-0001..0050` in Box #1) leaves 950 invoices (`INV-0051..1000`, including Jan–Mar billing errors and `INV-0637`) with zero chance of selection and fails **SA 530 Appendix 4**. Only **RNG** or **Systematic Selection with Random Start (`#0007, k = 10`)** gives unbiased coverage across the year.',
    },
    {
      id: 'dec-anomaly-treatment',
      stage: 'testing',
      title: 'Sample Exception Analysis — Ratio Projection & Treatment of INV-0637',
      context:
        'Vouching the 100 systematic Stratum B invoices (₹1,00,00,000 book value in EX-03) uncovered three routine billing overstatements totaling ₹15,000 (INV-0117 ₹5k, INV-0487 ₹6k, INV-0827 ₹4k) plus duplicate invoice INV-0637 (₹9,50,000 on 28-Feb-2026). Inspect EX-01, EX-03, and EX-04 carefully.',
      prompt:
        'Based on cross-exhibit documentary evidence in EX-03 and EX-04, what is the technically sound treatment under SA 530 ¶13–14?',
      options: [
        {
          id: 'opt-eval-isolate',
          text: 'Project only ₹15,000 routine errors (₹1,50,000 ratio projection); isolate INV-0637 (₹9,50,000) under SA 530 ¶13 per EX-04—total ₹11,00,000 evaluated, adjust ₹9,65,000 known errors.',
        },
        {
          id: 'opt-eval-project-all',
          text: 'Project all ₹9,65,000 found in the sample using the 10× ratio factor to conclude ₹96,50,000 Projected Misstatement, exceeding the ₹50,00,000 Performance Materiality and forcing a qualified or adverse opinion.',
        },
        {
          id: 'opt-eval-ignore-0637',
          text: 'Exclude INV-0637 completely from both projection AND client adjustments since CR-2026-088 was an unintentional IT middleware upgrade defect, leaving only ₹1,50,000 projected misstatement.',
        },
        {
          id: 'opt-eval-no-proj',
          text: 'Aggregate only the known sample exceptions (₹15,000 + ₹9,50,000 = ₹9,65,000) as a factual adjustment without projecting the ₹15,000 routine billing errors to the ₹10.00 Cr Stratum B population.',
        },
      ],
      correctOptionId: 'opt-eval-isolate',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      weight: 2.0,
      standardReference: 'SA 530 ¶13, ¶14 & ¶A18–A20',
      debriefExplanation:
        'Here lies the **Hidden Twist**: cross-checking **EX-03** (`INV-0637` ref `POS-SAP-2802-1412` on `28 Feb 2026`, duplicating `INV-0636` in **EX-01**) with **EX-04** (`CR-2026-088` 15-min rollback + **100% CAATs IRN scan across all 1,000 Stratum B invoices proving `0` other duplicates**) establishes high certainty under **SA 530 ¶13** that `INV-0637` (`₹9,50,000`) is an **anomalous error**. It is NOT projected `10×` to `₹96.50 Lakhs`, yet it IS still added unprojected (`₹9.50L`) to the representative ratio projection (`(₹15,000 ÷ ₹1 Cr) × ₹10 Cr = ₹1,50,000`), totaling **`₹11,00,000` (`₹11.00 Lakhs`)**, and management must adjust all `₹9,65,000` known errors!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Pushback on Systematic Selection & Adjusting INV-0637',
      context:
        'During the closing conference, CFO Vikram Sethi confronts you with EX-05’s sample comparison and argues that proving INV-0637 was a one-off IT incident absolves management from adjusting it.',
      dialogue: [
        {
          speaker: 'Vikram Sethi',
          role: 'Chief Financial Officer, Vindhya Retail Ltd.',
          statement:
            'Two things make no sense here. First, all 50 invoices in Box #1 (INV-0001 to INV-0050) were spotless—insisting on systematic selection from #0007 every 10th invoice just wasted warehouse hours! Second, if your own IT review proved INV-0637 (₹9,50,000) was an isolated 15-minute SAP–POS middleware hiccup that doesn’t project across the ₹10 Crore ledger, and ₹1,50,000 projected routine error is trivial next to ₹50 Lakhs materiality, we shouldn’t have to post a ₹9,65,000 credit adjustment to Debtors!',
        },
      ],
      prompt: 'How do you dismantle both arguments precisely under SA 530 and SA 450?',
      options: [
        {
          id: 'opt-conf1-firm',
          text: 'Exclude INV-0637 from projection per EX-04, but enforce systematic selection (#0007, k=10, SA 530 ¶8) and require adjusting ₹9,65,000 known errors (SA 530 ¶13 & SA 450)—duplicate INV-0637 stays fictitious.',
        },
        {
          id: 'opt-conf1-waive',
          text: 'Waive the ₹9,65,000 adjustment under SA 450 as below Performance Materiality (₹50.00 Lakhs) provided the CFO commits in writing to patch CR-2026-088 before next quarter.',
        },
        {
          id: 'opt-conf1-box1',
          text: 'Switch the official working paper sample back to Box #1 (INV-0001..0050) since ₹0 errors occurred there, eliminating both the ₹1,50,000 projected error and the ₹9,50,000 duplicate balance from audit documentation.',
        },
        {
          id: 'opt-conf1-split-diff',
          text: 'Compromise by asking management to reverse ₹1,50,000 (the projected routine error) while leaving the ₹9,50,000 INV-0637 duplicate balance unadjusted on the Balance Sheet because IT confirmed CR-2026-088 was unintentional.',
        },
      ],
      correctOptionId: 'opt-conf1-firm',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 530 ¶8, ¶13–14 & SA 450 ¶5',
      debriefExplanation:
        'Sharp audit command: CFO is right that `INV-0637` is not projected `10×`, yet dead wrong on both demands. First, **SA 530 ¶8** forbids `INV-0001..0050` block selection because later invoices (`#0117, #0487, #0637, #0827`) had `0%` selection chance. Second, **excluding an anomaly from projection (`SA 530 ¶13`) NEVER turns a phantom duplicate invoice into a real asset**: `Deccan Hypermarkets` paid `INV-0636`, so `INV-0637` (`₹9,50,000`) + `₹15,000` known billing errors = **`₹9,65,000`** factual misstatement to correct!',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner EQCR Challenge on Anomaly Isolation & Sampling Risk',
      context:
        'After reviewing your draft WP-SA530-EVAL memorandum, Engagement Partner Arjun Malhotra tests your technical defense before signing off on Trade Receivables.',
      dialogue: [
        {
          speaker: 'CA Arjun Malhotra',
          role: 'Engagement Partner',
          statement:
            'I need two rock-solid answers before our sign-off memo goes to EQCR: (1) SA 530 sets an extremely high bar before treating any sample error as an "anomaly"—why shouldn’t we play safe, project INV-0637 to ₹96.50 Lakhs, and demand a 100% Debtors audit? And (2) Even at ₹1.50 Lakhs projected routine error, is comparing ₹1.50 Lakhs < ₹50.00 Lakhs alone enough to sign off on Stratum B without considering sampling risk?',
        },
      ],
      prompt: 'Choose the complete, authoritative SA 530 ¶13–15 technical defense.',
      options: [
        {
          id: 'opt-conf2-complete',
          text: 'EX-04 (CR-2026-088 + 100% CAATs scan) meets SA 530 ¶13 to isolate ₹9.50L; under SA 530 ¶15, evaluate ₹1.50L + ₹9.50L = ₹11.00L PLUS sampling risk vs. ₹50.00L TM (₹39.00L headroom).',
        },
        {
          id: 'opt-conf2-point-only',
          text: 'Confirm that once ₹1,50,000 projected misstatement is numerically below ₹50,00,000 Performance Materiality, sampling risk is mathematically zero and requires no further evaluation under SA 530 ¶15.',
        },
        {
          id: 'opt-conf2-always-project',
          text: 'Concede that SA 530 forbids isolating any error regardless of 100% CAATs evidence, so INV-0637 must be projected to ₹96,50,000 and an Adverse Opinion issued immediately across all receivables.',
        },
        {
          id: 'opt-conf2-stratum-a',
          text: 'Rely on the 100% clean result in Stratum A (₹5.00 Cr) to reduce Performance Materiality cushion for Stratum B from ₹50.00 Lakhs down to ₹10.00 Lakhs.',
        },
      ],
      correctOptionId: 'opt-conf2-complete',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 530 ¶13–15 & ¶A21–A23',
      debriefExplanation:
        'Exam-topper precision under **SA 530 ¶13–15**: (1) An anomaly cannot be declared lightly—**EX-04** (`100%` population CAATs IRN scan + `CR-2026-088` 15-min rollback log) provides the rare, conclusive proof that `INV-0637` is unique across all `1,000` units; and (2) **SA 530 ¶15** warns that projected misstatement (`₹1.50L`) is a sample estimate, NOT a certainty. Even adding `₹9.50L` isolated error (`= ₹11.00L`), the **`₹39.00L` Allowance for Sampling Risk margin** below `₹50.00L` Tolerable Misstatement (and adjusting `₹9.65L`) supports accepting the population.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa530-eval',
      title: 'SA 530 Statistical Sampling Design, Ratio Projection & Evaluation Memorandum (WP-SA530-EVAL)',
      prompt:
        'Draft the formal **SA 530 Audit Sampling Design, Projection & Conclusion Memorandum (WP-SA530-EVAL)** for Vindhya Retail Ltd. (FY 2025–26; Total Trade Receivables ₹15.00 Cr; Performance Materiality / Tolerable Misstatement ₹50.00 Lakhs). Address all five pillars:\n' +
        '1. **Stratification Architecture (SA 530 Appendix 1)**: Justify 100% testing of Stratum A (> ₹10 Lakhs: 25 invoices = ₹5.00 Cr, ₹0 errors) vs. sampling Stratum B (≤ ₹10 Lakhs: 1,000 invoices = ₹10.00 Cr in EX-01).\n' +
        '2. **Sample Selection Integrity (SA 530 ¶8)**: Explain why CFO Sethi’s Box #1 block (`INV-0001..0050`, ₹49.50 Lakhs) was rejected in favor of Random Start `#0007`, interval `k = 10`, `n = 100` invoices (`₹1.00 Cr`).\n' +
        '3. **Representative Projection vs. Anomaly Isolation (SA 530 ¶13–14)**: Compute the Ratio Projection `((₹15,000 ÷ ₹1,00,00,000) × ₹10,00,00,000 = ₹1,50,000)` and prove via **EX-03 + EX-04** (`CR-2026-088` & 100% CAATs IRN scan) why `INV-0637` (`₹9,50,000`) is isolated rather than projected to `₹96.50 Lakhs`.\n' +
        '4. **Sampling Risk Evaluation (SA 530 ¶15)**: Compare `₹1,50,000 + ₹9,50,000 = ₹11,00,000` (and `₹39,00,000` Allowance for Sampling Risk cushion) against Tolerable Misstatement (`₹50,00,000`).\n' +
        '5. **Required Adjustment & Final Conclusion**: Specify the mandatory `₹9,65,000` adjustment and audit conclusion on Trade Receivables.',
      guidanceNote:
        'Show exact formulas, exhibit citations (EX-01 to EX-05), rupee reconciliations, and clear SA 530 paragraph references.',
      recommendedWords: '450–700 words',
      minWordCount: 234,
      modelAnswer: [
        'AUDIT MEMORANDUM WP-SA530-EVAL — SA 530 SAMPLING DESIGN, PROJECTION & EVALUATION',
        'Client: Vindhya Retail Ltd. (FY 2025–26) | Gross Trade Receivables: ₹15,00,00,000 (1,025 Invoices) | Performance Materiality (PM): ₹50,00,000',
        '1. Stratification & 100% High-Value Testing (EX-01, EX-02; SA 530 Appendix 1):',
        'Due to extreme value skew, the receivables ledger was split into Stratum A (25 invoices > ₹10,00,000 totaling ₹5,00,00,000) and Stratum B (1,000 invoices ≤ ₹10,00,000 totaling ₹10,00,00,000 in EX-01). All 25 Stratum A invoices were examined 100% with ₹0 errors, eliminating sampling risk on ₹5.00 Cr.',
        '2. Unbiased Selection vs. Client Block Trap (EX-02, EX-05; SA 530 ¶8 & Appendix 4):',
        'CFO Vikram Sethi’s request to vouch Box #1 (INV-0001..0050, ₹49,50,000) was rejected as invalid block sampling under SA 530 ¶8 because 950 units would have zero chance of selection. We applied Systematic Selection with Random Start #0007 and interval k = 10 (n = 100 invoices, INV-0007..INV-0997, book value = ₹1,00,00,000).',
        '3. Representative Ratio Projection & Isolation of Anomalous Error (EX-03, EX-04; SA 530 ¶13–14):',
        '• Representative Sample Errors: INV-0117 (₹5,000 omitted trade discount) + INV-0487 (₹6,000 double freight) + INV-0827 (₹4,000 credit-note typo) = ₹15,000 (0.15% of ₹1.00 Cr sample). Ratio Projection = (₹15,000 ÷ ₹1,00,00,000) × ₹10,00,00,000 = ₹1,50,000.',
        '• Anomalous Error Isolation (INV-0637, ₹9,50,000): Cross-checking EX-03 (duplicate of INV-0636 on 28-Feb-2026 under POS-SAP-2802-1412) with EX-04 establishes IT Change CR-2026-088 caused one 15-minute idempotency failure before rollback, and a 100% population CAATs IRN/duplicate check across all 1,000 Stratum B invoices verified zero other duplicates. Under SA 530 ¶13, INV-0637 is isolated at ₹9,50,000 (avoiding erroneous ₹96,50,000 projection).',
        '4. Evaluation of Sampling Risk & Tolerable Misstatement (SA 530 ¶15 & ¶A21–A23):',
        'Total Evaluated Misstatement = ₹1,50,000 (projected) + ₹9,50,000 (isolated anomaly) + ₹0 (Stratum A) = ₹11,00,000. Comparing ₹11,00,000 against Tolerable Misstatement of ₹50,00,000 leaves a ₹39,00,000 Allowance for Sampling Risk cushion (3.90% margin vs. 0.15% sample error rate), comfortably satisfying SA 530 ¶15.',
        '5. Required Adjustment & Audit Conclusion:',
        'Management must record a ₹9,65,000 adjustment (₹9,50,000 reversing INV-0637 + ₹15,000 routine adjustments), reducing residual projected uncertainty to ₹1,35,000. Upon posting this entry, Trade Receivables (adjusted ₹14,90,35,000) present no material misstatement and support an Unmodified Opinion.',
      ],
      keyTerms: [
        { term: 'Stratification', aliases: ['Stratum A', '10 Lakhs', '100%', '5.00 Cr'], rubricPointId: 'rub-stratification', minOccurrences: 1 },
        { term: 'SA 530 ¶8', aliases: ['Random Start', '#0007', 'Systematic', 'block'], rubricPointId: 'rub-selection', minOccurrences: 1 },
        { term: '1,50,000', aliases: ['150000', '1.50 Lakhs', '0.15%', 'Ratio Projection'], rubricPointId: 'rub-conclusion', minOccurrences: 1 },
        { term: 'INV-0637', aliases: ['9,50,000', 'CR-2026-088', 'CAATs', 'anomalous'], rubricPointId: 'rub-projection-anomaly', minOccurrences: 1 },
        { term: 'Sampling Risk', aliases: ['39,00,000', '11,00,000', '50,00,000', '9,65,000'], rubricPointId: 'rub-sampling-risk', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-stratification',
          criterion: 'Stratification Architecture (> ₹10L vs. ≤ ₹10L)',
          detail: 'Documents 100% testing of Stratum A (25 invoices = ₹5.00 Cr, ₹0 errors) and sampling Stratum B (1,000 rows = ₹10.00 Cr) under SA 530 Appendix 1.',
          maxPoints: 6,
        },
        {
          id: 'rub-selection',
          criterion: 'SA 530 ¶8 — Rejecting Box #1 & Enforcing Systematic Random Selection',
          detail: 'Explains why INV-0001..0050 block sampling fails equal-chance selection and specifies Random Start #0007, k = 10, n = 100 (₹1.00 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-projection-anomaly',
          criterion: 'Ratio Projection (₹1,50,000) & Isolation of INV-0637 (₹9,50,000)',
          detail: 'Computes (₹15,000 ÷ ₹1 Cr) × ₹10 Cr = ₹1,50,000 and proves via EX-03 + EX-04 (CR-2026-088 + 100% CAATs IRN scan) that INV-0637 is an isolated anomaly.',
          maxPoints: 7,
        },
        {
          id: 'rub-sampling-risk',
          criterion: 'SA 530 ¶15 — Sampling Risk & ₹50.00 Lakhs PM Evaluation',
          detail: 'Evaluates ₹11,00,000 total misstatement plus Allowance for Sampling Risk (₹39,00,000 headroom) rather than treating ₹1.50L in isolation.',
          maxPoints: 6,
        },
        {
          id: 'rub-conclusion',
          criterion: 'Mandatory ₹9,65,000 Client Adjustment & Final Conclusion',
          detail: 'Requires reversing ₹9,50,000 + ₹15,000 = ₹9,65,000 known errors before accepting adjusted Trade Receivables.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-strat-selection',
      title: 'Stratification (> ₹10L 100%) & Rejecting CFO Block Selection (SA 530 ¶8)',
      summary:
        'Stratified ₹15.00 Cr debtors into Stratum A (> ₹10L: 25 invoices = ₹5.00 Cr, 100% tested clean) and Stratum B (1,000 rows = ₹10.00 Cr), and rejected CFO Sethi’s Box #1 (INV-0001..0050) block in favor of Systematic Selection (Start #0007, k = 10, n = 100 = ₹1.00 Cr).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'SA 530 ¶8, Appendix 1 & Appendix 4',
      detectionDecisionIds: ['dec-stratification', 'dec-selection-method', 'dec-conf-1'],
      detectionSampleIds: ['smp-stratum-a', 'smp-inv-0007'],
    },
    {
      id: 'iss-ratio-anomaly',
      title: 'Hidden Twist — Representative Ratio Projection (₹1,50,000) & Isolation of INV-0637 (₹9,50,000)',
      summary:
        'Cross-checking EX-03 against EX-04 (CR-2026-088 15-min SAP–POS patch rollback + 100% CAATs IRN scan confirming 0 other duplicates across all 1,000 Stratum B invoices) proved INV-0637 (₹9,50,000) is an anomalous error under SA 530 ¶13, avoiding an inflated ₹96.50L projection while still projecting ₹15,000 routine errors via Ratio Estimation to ₹1,50,000.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 530 ¶13 & ¶14',
      detectionDecisionIds: ['dec-anomaly-treatment'],
      detectionCalculationIds: ['calc-projected-routine', 'calc-total-eval-misstatement'],
      detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
      detectionSampleIds: ['smp-routine-3', 'smp-inv-0637', 'smp-caats-irn'],
    },
    {
      id: 'iss-sampling-risk',
      title: 'Evaluating Total Misstatement + Sampling Risk Against ₹50.00 Lakhs Tolerable Misstatement (SA 530 ¶15)',
      summary:
        'Combined Projected Representative Misstatement (₹1,50,000) + Isolated Anomaly (₹9,50,000) = ₹11,00,000 against ₹50,00,000 Tolerable Misstatement—confirming a ₹39,00,000 Allowance for Sampling Risk cushion and enforcing the ₹9,65,000 known client adjustment.',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 530 ¶15, ¶A21–A23 & SA 450',
      detectionDecisionIds: ['dec-conf-2'],
      detectionCalculationIds: ['calc-sampling-risk-cushion'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Why does SA 530 Appendix 1 recommend testing 100% of Stratum A (> ₹10 Lakhs) alongside statistical sampling of Stratum B (≤ ₹10 Lakhs) instead of Simple Random Sampling across all 1,025 invoices?',
      standardReference: 'SA 530 ¶A8 & Appendix 1',
      suggestedAnswer:
        'When a population has extreme monetary skew (25 invoices hold ₹5.00 Cr while 1,000 hold ₹10.00 Cr), unstratified Simple Random Sampling suffers from huge standard deviation, forcing either an impractically large sample size or unacceptable risk of missing a multi-lakh misstatement. Testing 100% of Stratum A eliminates all sampling risk on 33.3% of value, while stratifying Stratum B tightens variance and sample size on the remaining ₹10.00 Cr.',
    },
    {
      id: 'fu-2',
      question:
        'What strict evidentiary threshold must be met under SA 530 ¶13 to treat INV-0637 (₹9,50,000) as an anomalous error—and once excluded from projection, can the auditor ignore it?',
      standardReference: 'SA 530 ¶13 & SA 450 ¶5',
      suggestedAnswer:
        'To isolate an error as anomalous, the auditor must obtain a HIGH degree of certainty that the misstatement is not representative of the population—verified here by cross-checking EX-03 and EX-04 (specific 15-minute patch ticket CR-2026-088 plus a 100% population CAATs IRN/duplicate check confirming 0 other occurrences across all 1,000 Stratum B invoices). Excluding it from projection does NOT mean ignoring it: the known ₹9,50,000 duplicate is added unprojected to the ₹1,50,000 projected routine error (total ₹11,00,000) and management must still reverse ₹9,50,000 + ₹15,000 = ₹9,65,000.',
    },
    {
      id: 'fu-3',
      question:
        'Under SA 530 ¶15, why is finding a Projected Misstatement of ₹1,50,000 (< ₹50,00,000 Performance Materiality) alone insufficient without evaluating Sampling Risk?',
      standardReference: 'SA 530 ¶15 & ¶A21–A23',
      suggestedAnswer:
        'Projected misstatement (₹1,50,000) is only the point estimate derived from testing 10% of Stratum B (₹1.00 Cr of ₹10.00 Cr). Because 90% of the stratum remains unsampled, the true population error could be higher due to Sampling Risk. Under SA 530 ¶15, the auditor compares Projected Misstatement + Isolated Anomalies (₹11,00,000) + Allowance for Sampling Risk against Tolerable Misstatement (₹50,00,000). With a ₹39,00,000 cushion (and ₹9,65,000 known errors adjusted), sampling risk is acceptably low.',
    },
  ],
};
