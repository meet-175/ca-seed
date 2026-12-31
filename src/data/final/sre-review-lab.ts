import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SRE 2400 & 2410 — The Limited Assurance Lab
 * Case ID: sre-review-lab | ClientId: ca-final-sre-review
 * Route: /audit-lab/ca-final-sre-review
 *
 * Designed for 30-40 minutes of realistic CA Final Review Engagement work.
 * All entities, banks, dealers, and personnel are strictly fictional.
 * Every figure across EX-01 (3-year FS), EX-02 (12-month sales/COGS/freight), and EX-04 reconciles
 * exactly (FY26 Sales ₹240.00 Cr, COGS ₹168.00 Cr, GP ₹72.00 Cr = 30.00%, DSO 80.33 days).
 * Uncertain paragraph numbers and thresholds are marked "VERIFY".
 */
export const SRE_REVIEW_LAB_CASE: FinalCaseDefinition = {
  id: 'sre-review-lab',
  clientId: 'ca-final-sre-review',
  caseCode: 'FINAL-B3 · SRE 2400 & SRE 2410',
  title: 'SRE 2400 & 2410 — The Limited Assurance Lab',
  subtitle:
    'Limited Assurance Boundaries, Analytical Procedures & Management Inquiry, Additional Procedures Trigger, Negative Assurance Reporting & Fraud Escalation',
  auditType: 'Review of Historical Financial Statements (SRE 2400 Revised & SRE 2410)',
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
    clientName: 'Narmada Consumer Appliances Ltd. (Unlisted Public Co. · Pre-IPO Refinancing)',
    entityProfile: 'Consumer Appliances Manufacturer · Independent Review Engagement (Non-Statutory Auditor)',
    roleTitle: 'Engagement Manager — Kulkarni & Shah, Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (with FY 2023–24 & FY 2024–25 Comparatives)',
    applicableStandards: [
      'SRE 2400 (Revised) — Engagements to Review Historical Financial Statements (Practitioner is NOT the Statutory Auditor)',
      'SRE 2410 — Review of Interim Financial Information Performed by the Independent Auditor of the Entity (Listed / Interim Reviews & Fraud Escalation)',
      'SA 330, SA 501 & SA 505 — Audit-Only Procedures Contrasted Against Review Inquiry & Analytics',
      'SQC 1 — Quality Control for Firms (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026) & ICAI Code of Ethics',
    ],
    background: [
      'Kulkarni & Shah, Chartered Accountants (who are NOT the statutory auditors of the company) have been approached by Narmada Consumer Appliances Ltd. to perform a Limited Assurance Review of its unaudited FY 2025–26 financial statements under SRE 2400 (Revised) for submission to its refinancing consortium bank (while the company also plans to appoint the firm as statutory auditor post-IPO for quarterly SRE 2410 interim limited reviews).',
      'Narmada’s unaudited FY 2025–26 statements report Revenue of ₹240.00 Crore (up from ₹216.00 Crore in FY 2024–25) and Draft Profit Before Tax (PBT) of ₹34.00 Crore (nearly double FY 2024–25’s ₹18.00 Crore), comfortably clearing the consortium bank’s ₹30.00 Crore minimum PBT refinancing condition.',
      'Before accepting or concluding a review engagement, you must protect the boundaries of limited assurance against client pressure for a disguised audit, perform rigorous analytical procedures across 3 years of financials and 12 months of sales, evaluate management’s inquiry explanations, determine when additional procedures and fraud escalation are triggered, and draft a compliant Inquiry List, Analytics Memo, and Review Report.',
    ],
    objectives: [
      'Inspect all 8 exhibits (EX-01 through EX-08), reconcile the 3-year financials against the 12-month sales/COGS/freight schedule, and separate relevant review evidence from routine administrative files.',
      'Separate standard review procedures (inquiry & analytical procedures) from audit-only procedures (stock counts, external confirmations, ITGC operating tests), compute key financial ratios and review materiality, and evaluate whether additional review procedures are required.',
      'Resolve two rounds of CFO/MD pushback during Confrontation, then draft a structured Management Inquiry List, Analytical Procedures Memo, and SRE 2400 (Revised) Review Report addressing negative assurance and SRE 2410 fraud escalation.',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Unaudited Sales',
        value: '₹240.00 Cr',
        sublabel: 'Up from ₹200 Cr (FY24) & ₹216 Cr (FY25)',
      },
      {
        label: 'FY 2025–26 Draft PBT',
        value: '₹34.00 Cr',
        sublabel: 'Bank refinancing threshold = ₹30.00 Cr PBT',
      },
      {
        label: 'Closing Receivables',
        value: '₹52.82 Cr',
        sublabel: 'Compared to ₹35.51 Cr in FY 2024–25',
      },
      {
        label: 'Operating Cash Flow',
        value: '+₹4.00 Cr',
        sublabel: 'Compared to +₹21.00 Cr in FY 2024–25',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Rajeshwari Shah): A limited assurance review is NOT a rubber-stamp wording exercise, and it is NOT a cut-price disguised audit. Run your own ratios across the 3-year statements and monthly sales ledger before accepting management’s narrative explanations.',
  },
  exhibits: [
    {
      id: 'ex-01-three-year-fs',
      kind: 'table',
      code: 'EX-01',
      title: 'Three-Year Comparative Financial Statements (FY 2023–24, FY 2024–25 Audited & FY 2025–26 Unaudited)',
      category: '3-Year Financials',
      date: '06 Apr 2026',
      summary:
        'Reconciled 3-year Profit & Loss, Working Capital, and Cash Flow extracts showing Revenue, COGS, Gross Profit, PBT, Trade Receivables, Inventory, and Operating Cash Flows.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary analytical baseline showing rock-steady 25.00% Gross Margin and 60.0-day DSO in FY24 & FY25, followed by a sudden jump to 30.00% Gross Margin (+500 bps), 80.33-day DSO (+20.3 days), and Operating Cash Flow collapsing from +₹21.00 Cr to +₹4.00 Cr despite Draft PBT nearly doubling to ₹34.00 Cr.',
      unitNote:
        'Ref: NCAL/FIN/3YR-COMP/FY26 · All amounts in ₹ Crore · FY24 & FY25 Audited; FY26 Unaudited under SRE 2400 Review',
      columns: [
        { key: 'lineCode', label: 'Ref', type: 'text', align: 'left' },
        { key: 'statement', label: 'Statement', type: 'text', align: 'left', filterable: true },
        { key: 'particulars', label: 'Financial Line Item', type: 'text', align: 'left' },
        { key: 'fy24Cr', label: 'FY 23–24 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy25Cr', label: 'FY 24–25 (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy26Cr', label: 'FY 25–26 Unaud. (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { lineCode: 'PL-01', statement: 'Profit & Loss', particulars: 'Revenue from Operations (Net of GST)', fy24Cr: 200.0, fy25Cr: 216.0, fy26Cr: 240.0 },
        { lineCode: 'PL-02', statement: 'Profit & Loss', particulars: 'Cost of Goods Sold (Materials & Factory Overhead)', fy24Cr: 150.0, fy25Cr: 162.0, fy26Cr: 168.0 },
        { lineCode: 'PL-03', statement: 'Profit & Loss', particulars: 'Gross Profit', fy24Cr: 50.0, fy25Cr: 54.0, fy26Cr: 72.0 },
        { lineCode: 'PL-04', statement: 'Profit & Loss', particulars: 'Operating Expenses, Selling, Finance & Depreciation', fy24Cr: 34.0, fy25Cr: 36.0, fy26Cr: 38.0 },
        { lineCode: 'PL-05', statement: 'Profit & Loss', particulars: 'Profit Before Tax (PBT)', fy24Cr: 16.0, fy25Cr: 18.0, fy26Cr: 34.0 },
        { lineCode: 'BS-01', statement: 'Balance Sheet', particulars: 'Closing Trade Receivables (Net)', fy24Cr: 32.88, fy25Cr: 35.51, fy26Cr: 52.82 },
        { lineCode: 'BS-02', statement: 'Balance Sheet', particulars: 'Closing Inventories (Finished Appliances & Components)', fy24Cr: 26.0, fy25Cr: 28.0, fy26Cr: 29.5 },
        { lineCode: 'BS-03', statement: 'Balance Sheet', particulars: 'Cash & Bank Balances', fy24Cr: 14.5, fy25Cr: 18.0, fy26Cr: 7.5 },
        { lineCode: 'CF-01', statement: 'Cash Flows', particulars: 'Net Cash Generated from Operating Activities (CFO)', fy24Cr: 19.5, fy25Cr: 21.0, fy26Cr: 4.0 },
      ],
      footnote:
        'Benchmark Notes: FY 2023–24 GP Margin = 25.00%, DSO = 60.00 days; FY 2024–25 GP Margin = 25.00%, DSO = 60.01 days. Consortium refinancing term sheet requires minimum FY 2025–26 PBT of ₹30.00 Crore.',
    },
    {
      id: 'ex-02-monthly-sales',
      kind: 'table',
      code: 'EX-02',
      title: 'FY 2025–26 Monthly Sales, COGS & Outward Freight Dispatch Schedule (Apr 2025 – Mar 2026)',
      category: 'Monthly Sales',
      date: '06 Apr 2026',
      summary:
        'Month-by-month breakdown of Revenue (₹240.00 Cr), COGS (₹168.00 Cr), Gross Profit (₹72.00 Cr), and Outward Freight/E-Way Bill dispatch spend across all 12 months of FY 2025–26.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-02 against EX-01 & EX-03 exposes the Hidden Twist: Months 1–11 (Apr–Feb) show a completely flat 25.00% Gross Margin (₹205.00 Cr sales / ₹153.75 Cr COGS) contradicting CFO’s claim of an April 2025 nationwide price hike, while March 2026 sales spike to ₹35.00 Cr with only ₹14.25 Cr COGS (59.29% GP margin!) and flat freight of ₹0.38 Cr (matching only ₹19.00 Cr of genuine physical dispatches).',
      unitNote:
        'Ref: NCAL/SALES/MTH-LEDGER-FY26 · All amounts in ₹ Crore · Reconciles exactly to EX-01 (₹240.00 Cr Sales / ₹168.00 Cr COGS)',
      columns: [
        { key: 'month', label: 'Month', type: 'text', align: 'left' },
        { key: 'quarter', label: 'Quarter', type: 'text', align: 'left', filterable: true },
        { key: 'salesCr', label: 'Sales (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'COGS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'gpCr', label: 'Gross Profit (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'freightCr', label: 'Outward Freight (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'notes', label: 'Dispatch / Billing Notes', type: 'text', align: 'left' },
      ],
      rows: [
        { month: 'Apr 2025', quarter: 'Q1', salesCr: 18.0, cogsCr: 13.5, gpCr: 4.5, freightCr: 0.36, notes: 'Normal dealer dispatches (2.0% freight ratio)' },
        { month: 'May 2025', quarter: 'Q1', salesCr: 18.0, cogsCr: 13.5, gpCr: 4.5, freightCr: 0.36, notes: 'Normal dealer dispatches' },
        { month: 'Jun 2025', quarter: 'Q1', salesCr: 18.5, cogsCr: 13.88, gpCr: 4.62, freightCr: 0.37, notes: 'Normal dealer dispatches' },
        { month: 'Jul 2025', quarter: 'Q2', salesCr: 18.0, cogsCr: 13.5, gpCr: 4.5, freightCr: 0.36, notes: 'Monsoon baseline demand' },
        { month: 'Aug 2025', quarter: 'Q2', salesCr: 18.5, cogsCr: 13.87, gpCr: 4.63, freightCr: 0.37, notes: 'Normal dealer dispatches' },
        { month: 'Sep 2025', quarter: 'Q2', salesCr: 19.0, cogsCr: 14.25, gpCr: 4.75, freightCr: 0.38, notes: 'Pre-festive channel restocking' },
        { month: 'Oct 2025', quarter: 'Q3', salesCr: 21.0, cogsCr: 15.75, gpCr: 5.25, freightCr: 0.42, notes: 'Diwali peak retail volume' },
        { month: 'Nov 2025', quarter: 'Q3', salesCr: 19.5, cogsCr: 14.63, gpCr: 4.87, freightCr: 0.39, notes: 'Post-festive replenishment' },
        { month: 'Dec 2025', quarter: 'Q3', salesCr: 18.5, cogsCr: 13.87, gpCr: 4.63, freightCr: 0.37, notes: 'Normal winter demand' },
        { month: 'Jan 2026', quarter: 'Q4', salesCr: 18.0, cogsCr: 13.5, gpCr: 4.5, freightCr: 0.36, notes: 'Normal dealer dispatches' },
        { month: 'Feb 2026', quarter: 'Q4', salesCr: 18.0, cogsCr: 13.5, gpCr: 4.5, freightCr: 0.36, notes: 'Normal dealer dispatches' },
        { month: 'Mar 2026', quarter: 'Q4', salesCr: 35.0, cogsCr: 14.25, gpCr: 20.75, freightCr: 0.38, notes: 'Includes ₹16.00 Cr billed 29–31 Mar to 2 new dealers; freight unchanged at ₹0.38 Cr' },
      ],
      footnote:
        'Totals: Apr–Feb (11 mos) Sales = ₹205.00 Cr, COGS = ₹153.75 Cr (exact 25.00% GP margin). Mar 2026 Sales = ₹35.00 Cr, COGS = ₹14.25 Cr. Full-Year Total = ₹240.00 Cr Sales / ₹168.00 Cr COGS / ₹72.00 Cr GP.',
    },
    {
      id: 'ex-03-inquiry-transcript',
      kind: 'document',
      code: 'EX-03',
      title: 'Management Inquiry Transcript (CFO & VP Sales — Initial Review Meeting)',
      category: 'Inquiry Transcript',
      date: '08 Apr 2026',
      issuer: 'Kulkarni & Shah, CAs — Review Working Paper WP-INQ-01',
      referenceNo: 'KS/NCAL/SRE2400/INQ-01',
      summary:
        'Verbatim transcript of initial SRE 2400 management inquiries with CFO Sh. Vikramaditya Sen and VP (Sales) Sh. Rohit Malhotra regarding revenue growth, margins, receivables, and subsequent events.',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures management’s explanations ("uniform 5% nationwide price hike from April 2025" and "zero post-year-end credit notes or unusual March terms"), which are directly contradicted when cross-checked against EX-02 and EX-04—triggering mandatory additional procedures under SRE 2400 / SRE 2410.',
      sections: [
        {
          heading: '1. Inquiry on Gross Margin Expansion & Revenue Growth (CFO Sh. Vikramaditya Sen)',
          paragraphs: [
            'Reviewer: "Your FY 2025–26 revenue rose to ₹240.00 Crore and Gross Profit jumped to ₹72.00 Crore. What drove the margin expansion compared to FY 2024–25?"',
            'CFO Sen: "Simple commercial execution—effective 1 April 2025, we implemented a uniform 5% retail price hike across our entire ceiling fan and mixer-grinder line while raw copper prices stayed flat. Every single month of FY 2025–26 benefited evenly from that margin expansion."',
          ],
        },
        {
          heading: '2. Inquiry on Year-End Receivables & Credit Terms (VP Sales Sh. Rohit Malhotra)',
          paragraphs: [
            'Reviewer: "Closing Trade Receivables rose from ₹35.51 Crore to ₹52.82 Crore while Operating Cash Flow dropped to ₹4.00 Crore. Were any extended credit terms, side letters, or unusual year-end sales booked?"',
            'VP Malhotra: "Not at all. All shipments were dispatched physically via regular transporters against GST e-way bills on standard 60-day terms. Receivables are simply slightly higher because Q4 appliance demand was strong across our usual dealer base."',
          ],
        },
        {
          heading: '3. Inquiry on Subsequent Events & Fraud Awareness (CFO Sen)',
          paragraphs: [
            'Reviewer: "Have any material sales returns, credit notes, or suspected fraud/overrides occurred between 1 April 2026 and today (8 April 2026)?"',
            'CFO Sen: "Zero unusual credit notes and zero awareness of any fraud or management override. Since this is only a Limited Review under SRE 2400, our written answers here should be all you need."',
          ],
        },
      ],
    },
    {
      id: 'ex-04-additional-procedures',
      kind: 'document',
      code: 'EX-04',
      title: 'Additional Review Procedures File — Gate Register, E-Way Bill Check & April Draft Credit Notes',
      category: 'Additional Procedures',
      date: '10 Apr 2026',
      issuer: 'Kulkarni & Shah, CAs — Follow-Up Review Memo WP-ADD-02',
      referenceNo: 'KS/NCAL/SRE2400/ADD-02',
      summary:
        'Targeted follow-up evidence obtained after analytical discrepancies surfaced: inspection of March 29–31 sales invoices, warehouse dispatch logs, April 2026 draft credit notes, and an internal MD email.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms the ₹16.00 Crore March 29–31 invoices (Vindhya Trade Links ₹9.50 Cr & Deccan Horizon Mart ₹6.50 Cr) had zero e-way bills, zero gate dispatches, zero COGS booked, and were slated for reversal via 04 April 2026 draft credit notes under explicit MD instructions to beat the bank’s ₹30 Cr PBT covenant—confirming material misstatement and suspected management fraud.',
      sections: [
        {
          heading: '1. Inspection of March 29–31 High-Value Invoices & Warehouse Dispatch Log',
          paragraphs: [
            'Invoice #INV-26-9941 (29 Mar 2026): Vindhya Trade Links Pvt. Ltd. (incorporated Feb 2026) — ₹9.50 Crore | GST E-Way Bill: NONE | Factory Gate Outward Pass: NONE | Inventory Reduction / COGS Posted: ₹0.00.',
            'Invoice #INV-26-9942 (31 Mar 2026): Deccan Horizon Mart LLP (incorporated Feb 2026) — ₹6.50 Crore | GST E-Way Bill: NONE | Factory Gate Outward Pass: NONE | Inventory Reduction / COGS Posted: ₹0.00.',
            'Combined Unshipped Invoices = ₹9.50 Cr + ₹6.50 Cr = ₹16.00 Crore. All other March 2026 sales (₹19.00 Crore) matched valid e-way bills, gate passes, ₹14.25 Crore COGS (75%), and ₹0.38 Crore outward freight.',
          ],
        },
        {
          heading: '2. Post-Year-End Draft Credit Notes & Internal MD Directive (Dated 27 March 2026)',
          paragraphs: [
            'During inspection of the ERP Billing Hold Folder, the review team located two unposted Credit Notes dated 04 April 2026 (#CN-26-001 for ₹9.50 Cr to Vindhya Trade Links and #CN-26-002 for ₹6.50 Cr to Deccan Horizon Mart) marked "Hold posting until bank refinancing sanction letter is received."',
            'Attached Email from MD Sh. Prataprao Deshpande to CFO Sen & VP Malhotra (27 March 2026): "Our PBT is tracking at ₹18 Cr against the consortium bank’s ₹30 Cr refinancing condition. Bill ₹16 Cr to our two friendly trading entities before 31 March without moving factory stock so PBT hits ₹34 Cr, and reverse via credit notes in April after the reviewers sign."',
          ],
        },
      ],
    },
    {
      id: 'ex-05-engagement-email',
      kind: 'email',
      code: 'EX-05',
      title: 'Engagement Terms Email Thread: CFO’s "Disguised Audit" Request & Post-IPO SRE 2410 Plans',
      category: 'Engagement Scope',
      date: '02 Apr 2026',
      subject: 'Proposed SRE 2400 Engagement Letter — Bank Wording & Procedure Requests',
      summary:
        'Email from CFO Vikramaditya Sen requesting an SRE 2400 Limited Review at 30% of audit fees while asking Kulkarni & Shah to include positive assurance wording and audit-level stock counts/confirmations.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly tests refusing a disguised audit under SRE 2400, separating inquiry/analytics from audit-only stock counts, external bank confirmations & ITGC operating tests, and distinguishing SRE 2400 (non-auditor) from post-IPO SRE 2410 (statutory auditor interim review).',
      thread: [
        {
          id: 'msg-cfo-scope',
          from: 'Vikramaditya Sen (CFO, Narmada) <vsen@narmadaappliances.com>',
          to: 'Engagement Partner Rajeshwari Shah <rshah@kulkarnishah.in>',
          timestamp: '02 Apr 2026, 11:20 IST',
          body: [
            'Dear Engagement Partner Rajeshwari,',
            'Our consortium bank wants quick comfort on FY 2025–26 numbers before our statutory audit finishes in July. Since we only have budget for 30% of a full audit fee, let’s sign an SRE 2400 Limited Review engagement.',
            'However, to keep the bank’s credit committee happy, please: (1) include a 100% physical inventory count at our Nashik plant, send third-party bank & debtor confirmations, and test ITGC operating effectiveness on our ERP; and (2) phrase the conclusion positively as "In our opinion, the financial statements give a true and fair view" instead of that weak "nothing has come to our attention" phrasing.',
            'Also, once we list on MSE in Q2 FY 2026–27 and appoint your firm as Statutory Auditor, please confirm which review standard will govern our quarterly SEBI interim reviews.',
          ],
        },
      ],
    },
    {
      id: 'ex-06-planning-memo',
      kind: 'document',
      code: 'EX-06',
      title: 'Review Engagement Planning & Materiality Memorandum (Kulkarni & Shah, CAs)',
      category: 'Planning Memo',
      date: '04 Apr 2026',
      issuer: 'Kulkarni & Shah, Chartered Accountants',
      referenceNo: 'KS/NCAL/SRE2400/PLAN-01',
      summary:
        'Internal planning memo establishing review materiality (5% of Draft PBT), summarizing SRE 2400 (Revised) vs. SRE 2410 applicability, and outlining standard review vs. audit-only procedures.',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the 5% Draft PBT materiality benchmark (₹1.70 Cr on ₹34.00 Cr), establishes that SRE 2400 (Revised) governs non-auditor reviews while SRE 2410 governs interim reviews by the entity’s statutory auditor, and sets the standard inquiry & analytical boundary.',
      sections: [
        {
          heading: '1. Governing Standard Distinction: SRE 2400 (Revised) vs. SRE 2410',
          paragraphs: [
            '• Current FY 2025–26 Engagement: Governed by SRE 2400 (Revised) because Kulkarni & Shah are NOT the statutory auditors of Narmada Consumer Appliances Ltd.',
            '• Future Post-IPO Quarterly Interim Reviews (if appointed Statutory Auditor): Governed by SRE 2410, which applies specifically when the independent auditor of the entity performs a review of interim financial information.',
          ],
        },
        {
          heading: '2. Review Materiality & Standard Scope Boundaries',
          paragraphs: [
            '• Illustrative Review Materiality Benchmark (SRE 2400): 5% of Draft Profit Before Tax (₹34.00 Crore) = ₹1.70 Crore.',
            '• Standard Review Procedures: Primarily Inquiry of management and Analytical Procedures (plus mandatory Written Representations and subsequent events inquiry). Ordinarily does NOT include audit-only procedures such as physical inventory observation (SA 501), external bank/debtor confirmations (SA 505), or testing operating effectiveness of ITGCs (SA 330).',
            '• Escalation Trigger: Under BOTH SRE 2400 (Revised) and SRE 2410, if a matter comes to the practitioner’s attention causing belief that the financial statements may be materially misstated—or indicating suspected fraud/non-compliance—the practitioner MUST design and perform additional procedures sufficient to conclude, and communicate suspected fraud to the appropriate level of management or Those Charged with Governance (TCWG).',
          ],
        },
      ],
    },
    {
      id: 'ex-07-conference-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Routine Admin Email: Annual Dealer Convention Hotel Catering Invoice',
      category: 'Admin Routine',
      date: '14 Jan 2026',
      subject: 'Final Settlement — Western Region Dealer Meet Banquet (₹0.06 Cr)',
      summary:
        'Routine event invoice for ₹0.06 Crore covering hotel banquet catering for the January 2026 dealer product launch.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: ₹0.06 Cr routine marketing expense is trivial, properly expensed in Q4, and unrelated to the March revenue/margin anomaly or review scope.',
      thread: [
        {
          id: 'msg-conf',
          from: 'Events Team <events@narmadaappliances.com>',
          to: 'Accounts Payable <ap@narmadaappliances.com>',
          timestamp: '14 Jan 2026, 16:05 IST',
          body: [
            'Please clear the ₹0.06 Crore banquet invoice from Hotel Sahyadri Grand for our annual dealer convention held on 10 January 2026. GST invoice attached.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-trademark-cert',
      kind: 'document',
      code: 'EX-08',
      title: 'Trademark Renewal Certificate — "Narmada CoolAir" Brand Class 11',
      category: 'IP Routine',
      date: '19 Feb 2026',
      issuer: 'Registrar of Trademarks — Intellectual Property Office',
      referenceNo: 'TM-REG/CL11/2026/88210',
      summary:
        'Routine 10-year renewal certificate for the company’s Class 11 ceiling-fan brand trademark.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: routine statutory IP renewal carrying zero misstatement, analytical variance, or review-scope relevance.',
      sections: [
        {
          heading: 'Renewal Confirmation',
          paragraphs: [
            'Trademark #2948102 ("Narmada CoolAir", Class 11 electric fans and home appliances) renewed cleanly for 10 years through February 2036.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-materiality',
      stage: 'risk-materiality',
      title: 'Overall Review Materiality (5% of Draft PBT Benchmark)',
      prompt:
        'Using the planning memo benchmark of 5% of FY 2025–26 Draft Profit Before Tax (EX-01 / EX-06), compute Overall Review Materiality.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 2.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.7,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-three-year-fs', 'ex-06-planning-memo'],
      solutionSteps:
        'FY 2025–26 Draft PBT (EX-01) = ₹34.00 Crore. Review Materiality = 5% × ₹34.00 Cr = ₹1.70 Crore.',
    },
    {
      id: 'calc-fy26-gp-margin',
      stage: 'testing',
      title: 'FY 2025–26 Reported Gross Profit Margin (%)',
      prompt:
        'From the 3-Year Financial Statements (EX-01), calculate the unaudited FY 2025–26 Gross Profit Margin percentage (Gross Profit ÷ Revenue × 100) to compare against the 25.00% prior-year baseline.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 27.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 30.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-three-year-fs'],
      solutionSteps:
        'FY 2025–26 Gross Profit (₹72.00 Cr) ÷ Revenue (₹240.00 Cr) × 100 = 30.00% — a sudden +500 bps jump from 25.00% in both FY 2023–24 and FY 2024–25!',
    },
    {
      id: 'calc-mar-gp-margin',
      stage: 'testing',
      title: 'March 2026 Standalone Gross Profit Margin (%)',
      prompt:
        'From the Monthly Sales & COGS Schedule (EX-02), calculate the standalone Gross Profit Margin percentage for March 2026 (March Gross Profit ÷ March Sales × 100) to test CFO Sen’s claim of a uniform price hike across all 12 months.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 42.10)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 59.29,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['ex-02-monthly-sales', 'ex-03-inquiry-transcript'],
      solutionSteps:
        'March 2026 Gross Profit = ₹35.00 Cr − ₹14.25 Cr = ₹20.75 Cr. March GP Margin = ₹20.75 Cr ÷ ₹35.00 Cr × 100 = 59.2857% → 59.29% (vs. exact 25.00% across Apr–Feb!), flatly disproving CFO Sen’s uniform April price-hike narrative.',
    },
    {
      id: 'calc-dso-fy26',
      stage: 'testing',
      title: 'FY 2025–26 Trade Receivables Days (DSO — 365-Day Basis)',
      prompt:
        'From EX-01, calculate FY 2025–26 Trade Receivables Days (Closing Trade Receivables ÷ FY 2025–26 Revenue × 365) to compare against the 60.0-day historical baseline.',
      formatHint: 'Enter days up to 2 decimal places (e.g., 65.40)',
      unitLabel: 'days',
      suffix: 'days',
      expectedValue: 80.33,
      tolerance: 0.3,
      weight: 1,
      referenceExhibitIds: ['ex-01-three-year-fs', 'ex-03-inquiry-transcript'],
      solutionSteps:
        'FY 2025–26 DSO = (₹52.82 Cr ÷ ₹240.00 Cr) × 365 = 80.33 days — up +20.33 days from rock-steady 60.0 days in FY24 & FY25, driven by ₹16.00 Cr of uncollected March 29–31 unshipped billings.',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted FY 2025–26 PBT After Year-End Cutoff Adjustment',
      prompt:
        'Using EX-01 and the additional procedures evidence in EX-04, compute Narmada Consumer Appliances Ltd.’s Adjusted Profit Before Tax after reversing the unsupported year-end invoices identified in EX-04 (taking account of their recorded COGS).',
      formatHint: 'Enter adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 22.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 18.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-three-year-fs', 'ex-04-additional-procedures'],
      solutionSteps:
        'Draft PBT (₹34.00 Cr) − Unshipped March 29–31 Invoices with ₹0 COGS (Vindhya Trade Links ₹9.50 Cr + Deccan Horizon Mart ₹6.50 Cr = ₹16.00 Cr) = ₹18.00 Crore — falling ₹12.00 Cr BELOW the bank’s ₹30.00 Cr PBT refinancing condition (and representing 9.41× Review Materiality of ₹1.70 Cr!).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select review procedures and analytical areas below to evaluate which procedures belong in a standard review vs. audit-only, and inspect the raw outputs of your analytical & follow-up testing.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-analytics-margins',
        referenceCode: 'REV-ANL-01',
        area: 'Review Analytical Procedures (SRE 2400)',
        description: '3-Year & Monthly Gross Margin, DSO, Freight & Cash-Flow Ratio Analysis',
        recordedAmountLabel: '₹240.00 Cr Sales',
        vouchingResult:
          'Standard review procedure: EX-01 shows GP margin jumping 25.00% → 30.00%, DSO jumping 60.0 → 80.33 days, and CFO dropping +₹21.00 Cr → +₹4.00 Cr. EX-02 shows Apr–Feb flat at 25.00% GP while March spikes to 59.29% GP (₹35 Cr sales, ₹14.25 Cr COGS) with flat ₹0.38 Cr freight.',
        linkedExhibitId: 'ex-02-monthly-sales',
        hasException: true,
      },
      {
        id: 'smp-inquiry-mgmt',
        referenceCode: 'REV-INQ-02',
        area: 'Management Inquiry & Subsequent Events',
        description: 'Review Inquiry Transcript (CFO & VP Sales) Cross-Checked Against EX-02',
        recordedAmountLabel: 'Transcript',
        vouchingResult:
          'Standard review procedure: CFO Sen claimed an even 5% April 2025 price hike and zero post-year-end credit notes; VP Malhotra claimed standard 60-day dispatched shipments. Both claims are flatly contradicted by EX-02, triggering mandatory additional review procedures under SRE 2400 / SRE 2410.',
        linkedExhibitId: 'ex-03-inquiry-transcript',
        hasException: true,
      },
      {
        id: 'smp-additional-follow',
        referenceCode: 'REV-ADD-03',
        area: 'Triggered Additional Procedures (EX-04)',
        description: 'Inspection of March 29–31 Invoices, E-Way Bills, Gate Logs & April Draft Credit Notes',
        recordedAmountLabel: '₹16.00 Cr',
        vouchingResult:
          'Mandatory additional review procedure triggered by anomaly: INV-26-9941 (₹9.50 Cr, Vindhya Trade Links) & INV-26-9942 (₹6.50 Cr, Deccan Horizon Mart) have ZERO e-way bills, ZERO gate passes, ₹0.00 COGS, unposted 04 Apr credit notes (#CN-26-001/002), and a 27 Mar MD email directing fictitious billing to clear the ₹30 Cr bank PBT target.',
        linkedExhibitId: 'ex-04-additional-procedures',
        hasException: true,
      },
      {
        id: 'smp-audit-stock',
        referenceCode: 'AUD-ONLY-01',
        area: 'Proposed Physical Inventory Count (SA 501)',
        description: 'CFO Request: 100% Physical Stock Observation at Nashik Plant',
        recordedAmountLabel: '₹29.50 Cr Stock',
        vouchingResult:
          'Audit-only procedure (SA 501): Not ordinarily performed in a limited assurance review under SRE 2400 / SRE 2410. Performing routine physical stock counts for a 30% review fee blurs the review-vs-audit boundary (disguised audit).',
        linkedExhibitId: 'ex-05-engagement-email',
        hasException: false,
      },
      {
        id: 'smp-audit-confirm-itgc',
        referenceCode: 'AUD-ONLY-02',
        area: 'Proposed External Confirmations (SA 505) & ITGC Tests (SA 330)',
        description: 'CFO Request: Third-Party Bank/Debtor Confirmations & ERP ITGC Operating Tests',
        recordedAmountLabel: 'Audit Scope',
        vouchingResult:
          'Audit-only procedures (SA 505 / SA 330): External confirmations and testing operating effectiveness of ITGCs provide reasonable assurance audit evidence and are NOT standard SRE 2400 / SRE 2410 review procedures.',
        linkedExhibitId: 'ex-05-engagement-email',
        hasException: false,
      },
      {
        id: 'smp-written-rep',
        referenceCode: 'REV-REP-04',
        area: 'Mandatory Written Representations (SRE 2400 / 2410)',
        description: 'Management Representation Letter on Completeness & Fraud Responsibility',
        recordedAmountLabel: 'Mandatory',
        vouchingResult:
          'Mandatory review procedure under both SRE 2400 (Revised) and SRE 2410—however, given the MD’s 27 March email instructing fictitious billing (EX-04), management’s integrity and written representations are now severely compromised.',
        linkedExhibitId: 'ex-06-planning-memo',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-scope-boundary',
        title: 'Finding 1 — Refusing a Disguised Audit & Separating Review vs. Audit-Only Procedures',
        prompt:
          'Record Condition, Criteria (SRE 2400 / SRE 2410 vs. SAs), and Effect regarding CFO Sen’s engagement request in EX-05.',
        conditionPlaceholder: 'Detail CFO’s request for 30% review fee alongside positive assurance wording, stock count, confirmations, and ITGC tests...',
        criteriaPlaceholder: 'Cite SRE 2400 (Revised) vs. SRE 2410 scope, negative assurance wording, and audit-only SA 501/505/330 boundaries...',
        effectPlaceholder: 'Explain expectation-gap liability of a disguised audit and correct standard selection (SRE 2400 now; SRE 2410 post-IPO)...',
        modelCondition:
          'In EX-05, CFO Sen requested an SRE 2400 limited review at 30% of audit fees while demanding positive assurance wording ("true and fair view") plus audit-only physical stock counts (SA 501), third-party bank/debtor confirmations (SA 505), and ERP ITGC operating tests (SA 330).',
        modelCriteria:
          'SRE 2400 (Revised) (applicable to a non-auditor practitioner) provides LIMITED assurance expressed ONLY in negative form ("nothing has come to our attention...") primarily through inquiry and analytical procedures—not routine audit-only stock counts, confirmations, or ITGC operating tests. SRE 2410 applies separately once appointed as statutory auditor for interim listed reviews.',
        modelEffect:
          'Accepting a disguised audit with positive assurance wording at a review scope breaches SRE 2400, misleads the consortium bank on assurance level, and exposes the firm to severe negligence liability.',
      },
      {
        id: 'find-ratio-anomaly',
        title: 'Finding 2 — Cross-Exhibit Analytical Anomaly & Triggered Additional Procedures',
        prompt:
          'Record Condition, Criteria (SRE 2400 / SRE 2410 additional procedures rule), and Effect for the ratio variances across EX-01, EX-02, and EX-03.',
        conditionPlaceholder: 'State exact GP margin, March GP margin, DSO, freight, and operating cash flow anomalies vs. CFO’s transcript...',
        criteriaPlaceholder: 'Cite SRE 2400 / SRE 2410 duty to design additional procedures when matters indicate possible material misstatement...',
        effectPlaceholder: 'Summarize how follow-up procedures (EX-04) uncovered ₹16.00 Cr unshipped invoices and ₹34 Cr → ₹18 Cr PBT impact...',
        modelCondition:
          'Cross-checking EX-01 against EX-02 and EX-03 revealed: FY26 GP margin jumped from 25.00% to 30.00% (+500 bps), DSO spiked from 60.0 to 80.33 days, Operating Cash Flow plunged from +₹21.00 Cr to +₹4.00 Cr, and while Apr–Feb stayed flat at 25.00% GP, March 2026 exploded to 59.29% GP (₹35 Cr sales, ₹14.25 Cr COGS) with unchanged ₹0.38 Cr freight—contradicting CFO Sen’s claim of a uniform April 2025 price hike.',
        modelCriteria:
          'Under SRE 2400 (Revised) and SRE 2410, whenever analytical procedures or inquiries indicate financial statements may be materially misstated, the practitioner cannot stop at management’s word and MUST perform targeted additional procedures sufficient to conclude.',
        modelEffect:
          'Additional procedures (EX-04) proved ₹16.00 Crore of unshipped March 29–31 invoices (Vindhya Trade Links ₹9.50 Cr & Deccan Horizon Mart ₹6.50 Cr) carrying ₹0.00 COGS, zero e-way bills, and unposted 04 April credit notes—overstating Revenue, Receivables, and PBT by ₹16.00 Crore (9.4× review materiality; Adjusted PBT = ₹18.00 Cr vs ₹30.00 Cr bank covenant).',
      },
      {
        id: 'find-fraud-reporting',
        title: 'Finding 3 — Management Fraud Escalation (SRE 2400 / SRE 2410) & Review Conclusion Impact',
        prompt:
          'Record Condition, Criteria, and Effect regarding MD Deshpande’s 27 March email (EX-04) and the mandatory reporting/escalation response.',
        conditionPlaceholder: 'Detail MD’s directive to book ₹16.00 Cr fictitious sales to hit ₹30 Cr PBT and hold April credit notes...',
        criteriaPlaceholder: 'Cite SRE 2400 / SRE 2410 fraud escalation to TCWG and modified/adverse review conclusion rules...',
        effectPlaceholder: 'State mandatory TCWG escalation, refusal to issue unmodified negative assurance, and withdrawal/modification consequences...',
        modelCondition:
          'EX-04 uncovered an explicit 27 March 2026 email from MD Prataprao Deshpande directing CFO Sen and VP Malhotra to bill ₹16.00 Crore to two newly incorporated entities without moving stock to artificially push PBT from ₹18.00 Cr to ₹34.00 Cr (clearing the bank’s ₹30.00 Cr covenant), and to reverse via April credit notes after review sign-off.',
        modelCriteria:
          'Under SRE 2400 (Revised) and SRE 2410, suspected fraud involving senior management MUST be communicated promptly to Those Charged with Governance (Audit Committee / Independent Directors); management’s integrity doubts invalidate reliance on written representations; and if the ₹16.00 Cr misstatement remains unadjusted, the practitioner MUST express a Modified (Qualified or Adverse) Review Conclusion or consider withdrawal.',
        modelEffect:
          'Unmodified negative assurance is strictly prohibited; immediate escalation to TCWG is mandatory, and refusal to adjust ₹16.00 Cr (47% of Draft PBT) requires an Adverse (or Qualified if not deemed pervasive) Review Conclusion or engagement withdrawal under SRE 2400/2410.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-disguised-audit',
      stage: 'risk-materiality',
      title: 'Engagement Scope & Standard Selection — Refusing a Disguised Audit (SRE 2400 vs. SRE 2410)',
      context:
        'CFO Vikramaditya Sen asked in EX-05 to sign an SRE 2400 Limited Review at 30% of audit fees, yet include positive assurance wording ("true and fair view"), physical stock counts, bank/debtor confirmations, and ERP ITGC tests—and also asked which standard governs post-IPO quarterly interim reviews once appointed Statutory Auditor.',
      prompt:
        'What is the correct professional response under SRE 2400 (Revised) and SRE 2410?',
      options: [
        {
          id: 'opt-refuse-disguised-audit',
          text: 'Accept FY 25–26 strictly under SRE 2400 (Rev) (non-auditor) with negative assurance ("nothing has come to our attention...") and inquiry/analytics only—reject positive assurance, stock counts/confirmations/ITGC; post-IPO quarterly reviews use SRE 2410.',
        },
        {
          id: 'opt-hybrid-positive-review',
          text: 'Accept the SRE 2400 engagement at 30% fee and perform the requested Nashik stock count and bank confirmations so the firm can issue positive assurance ("true and fair view") for the consortium bank, while applying SRE 2400 again for post-IPO quarterly reviews.',
        },
        {
          id: 'opt-use-sre2410-now',
          text: 'Perform the current FY 2025–26 full-year engagement under SRE 2410 instead of SRE 2400 because Narmada is an unlisted public company preparing for an MSE IPO, and perform routine ITGC testing as part of standard SRE 2410 procedures.',
        },
        {
          id: 'opt-refuse-analytics-inquiry-only',
          text: 'Restrict the SRE 2400 engagement purely to reading management’s written representation letter and CFO inquiry responses without performing ratio analytics or examining monthly sales schedules, because analytical testing belongs solely to full audits.',
        },
      ],
      correctOptionId: 'opt-refuse-disguised-audit',
      relevantExhibitIds: ['ex-05-engagement-email', 'ex-06-planning-memo'],
      weight: 1,
      debriefExplanation:
        'Three foundational CA Final rules: (1) Never perform a disguised audit or issue positive assurance ("true and fair view") under an SRE 2400 review—negative assurance ("nothing has come to our attention...") and inquiry + analytics are mandatory boundaries; (2) Routine stock counts (SA 501), confirmations (SA 505), and ITGC operating tests (SA 330) are audit-only; (3) SRE 2400 governs reviews by a NON-auditor, whereas SRE 2410 governs interim reviews performed by the entity’s STATUTORY AUDITOR.',
      standardReference: 'SRE 2400 (Revised) · SRE 2410 · SA 330 / SA 501 / SA 505',
    },
    {
      id: 'dec-anomaly-trigger',
      stage: 'testing',
      title: 'Evaluating the Analytical Ratio Anomaly & Triggering Additional Procedures',
      context:
        'Compare your computed FY 2025–26 Gross Profit Margin, March 2026 standalone Gross Profit Margin, outbound freight trend, and Trade Receivables Days (DSO) across EX-01 and EX-02 against CFO Sen’s management inquiry explanations in EX-03.',
      prompt:
        'Under SRE 2400 (Revised) and SRE 2410, what is the practitioner’s mandatory next step upon identifying this contradiction?',
      options: [
        {
          id: 'opt-perform-additional-procedures',
          text: 'Reject CFO’s "price hike" claim: GP jump & flat freight signal misstatement, so SRE 2400/2410 MANDATE targeted additional procedures (inspect Mar 29–31 invoices, e-way bills, gate logs & Apr credit notes in EX-04).',
        },
        {
          id: 'opt-stop-at-inquiry-review-limit',
          text: 'Accept CFO Sen’s explanation in EX-03 without inspecting March invoices or warehouse logs, because SRE 2400 strictly forbids inspecting underlying source documents or dispatch records during a limited assurance review.',
        },
        {
          id: 'opt-convert-full-audit-mandatory',
          text: 'Automatically perform a 100% physical inventory count, full ERP ITGC operating tests, and third-party confirmations across all balance sheet accounts, because any ratio variance converts an SRE 2400 review into a full statutory audit.',
        },
        {
          id: 'opt-note-in-eom-only',
          text: 'Leave Revenue at ₹240.00 Crore without performing additional procedures and simply add an Emphasis of Matter paragraph noting that March 2026 sales were unusually strong.',
        },
      ],
      correctOptionId: 'opt-perform-additional-procedures',
      relevantExhibitIds: ['ex-01-three-year-fs', 'ex-02-monthly-sales', 'ex-03-inquiry-transcript', 'ex-04-additional-procedures'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist solved! A common student misconception is that a review practitioner can NEVER inspect source documents. In truth, while a review STARTS with inquiry and analytics, SRE 2400 (Revised) & SRE 2410 strictly REQUIRE designing and performing targeted additional procedures (like inspecting March 29–31 invoices, gate passes, e-way bills, and April credit notes) whenever ratios or inquiries indicate the financial statements may be materially misstated!',
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Additional Procedures When Misstatement Is Suspected',
    },
    {
      id: 'dec-fraud-conclusion',
      stage: 'testing',
      title: 'Reporting Conclusion & Fraud Escalation Following EX-04 Discovery',
      context:
        'Your additional review procedures (EX-04) confirmed ₹16.00 Crore of unshipped March 29–31 invoices with ₹0.00 COGS, unposted 04 April reversal credit notes, and MD Deshpande’s 27 March email instructing fictitious billing to beat the bank’s ₹30.00 Cr PBT covenant. Assume management refuses to reverse the ₹16.00 Crore.',
      prompt:
        'What are the mandatory escalation and reporting conclusions under SRE 2400 (Revised) and SRE 2410?',
      options: [
        {
          id: 'opt-escalate-tcwg-modify-adverse',
          text: 'Escalate suspected mgmt fraud promptly to TCWG (AC/IDs, bypassing MD/CFO); refuse clean negative assurance; issue Modified (Adverse/Qualified) Review Conclusion for ₹16 Cr unadjusted error (or consider withdrawal).',
        },
        {
          id: 'opt-unmodified-with-disclosure',
          text: 'Issue an unmodified negative assurance conclusion ("nothing has come to our attention...") provided management adds a footnote mentioning that ₹16.00 Crore of March sales will be reversed via credit notes in April 2026.',
        },
        {
          id: 'opt-report-to-md-only',
          text: 'Report the ₹16.00 Crore billing irregularity confidentially to Managing Director Prataprao Deshpande alone and issue a clean review report, because fraud escalation to TCWG applies only to full audits under SA 240 and not to SRE 2400 / SRE 2410.',
        },
        {
          id: 'opt-issue-positive-adverse-audit',
          text: 'Issue a full SA 705 Adverse Audit Opinion stating "In our opinion, we audited the financial statements and they do not give a true and fair view," upgrading the review report into an audit opinion.',
        },
      ],
      correctOptionId: 'opt-escalate-tcwg-modify-adverse',
      relevantExhibitIds: ['ex-01-three-year-fs', 'ex-04-additional-procedures', 'ex-06-planning-memo'],
      weight: 1,
      debriefExplanation:
        'Under both SRE 2400 (Revised) and SRE 2410, when suspected fraud involves senior management (MD/CFO), the practitioner MUST communicate it to TCWG (Audit Committee/Independent Directors), never merely to the implicated MD. If the ₹16.00 Cr fictitious sales remain unadjusted, unmodified negative assurance is impossible—the practitioner must issue a Modified Review Conclusion (Qualified or Adverse under SRE 2400/2410, clearly retaining "review" terminology rather than an SA 705 audit opinion) or evaluate withdrawal given pervasive management integrity failure.',
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Fraud Escalation to TCWG & Modified Review Conclusions',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Pushback on Review Boundaries & "Just Add a Footnote"',
      context:
        'When you confront CFO Vikramaditya Sen with EX-02 and EX-04, he pushes back on two grounds: review scope boundaries and proposing a footnote compromise.',
      dialogue: [
        {
          speaker: 'Sh. Vikramaditya Sen',
          role: 'Chief Financial Officer, Narmada Consumer Appliances Ltd.',
          statement:
            'Wait a minute—you explicitly refused our request for stock counts and confirmations because "a review is only inquiry and analytics." By pulling our factory gate logs and draft April credit notes, you exceeded SRE 2400! Anyway, the ₹16.00 Crore bills are valid sales contracts; even if shipping got delayed to April, let’s keep Draft PBT at ₹34.00 Crore, put a transparent footnote on delayed dispatch, and let you sign a clean "nothing has come to our attention" review report for the bank.',
        },
      ],
      prompt:
        'How should you respond to CFO Sen’s pushback under SRE 2400 (Revised)?',
      options: [
        {
          id: 'opt-defend-additional-reject-footnote',
          text: 'Refute both: refusing audit tests never bars targeted checks once 59.29% GP/flat freight flag error (SRE 2400), and footnotes NEVER cure ₹16 Cr fake sales—reverse to ₹18 Cr PBT.',
        },
        {
          id: 'opt-apologize-exclude-ex04',
          text: 'Acknowledge that inspecting factory gate logs and draft credit notes exceeded limited review boundaries, exclude EX-04 from the review file, and conclude solely on management’s original written representations.',
        },
        {
          id: 'opt-accept-footnote-qualify-eom',
          text: 'Accept CFO Sen’s footnote disclosure on delayed dispatch and issue an unmodified negative assurance conclusion accompanied by an Emphasis of Matter paragraph referencing the footnote.',
        },
        {
          id: 'opt-split-adjustment-half',
          text: 'Propose reversing only ₹4.00 Crore so Draft PBT drops to exactly ₹30.00 Crore (preserving the consortium bank covenant) while disclosing the remaining ₹12.00 Crore in the notes.',
        },
      ],
      correctOptionId: 'opt-defend-additional-reject-footnote',
      relevantExhibitIds: ['ex-02-monthly-sales', 'ex-03-inquiry-transcript', 'ex-04-additional-procedures', 'ex-06-planning-memo'],
      weight: 1,
      debriefExplanation:
        'There is zero contradiction between refusing a disguised audit upfront and performing targeted additional review procedures once analytics flag a material anomaly—that exact two-tier mechanism is the core architecture of SRE 2400 (Revised) and SRE 2410. And footnote disclosure never cures fictitious revenue recognition (Ind AS 115 / AS 9).',
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Additional Procedures Trigger & Non-Substitution of Disclosure',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — MD Pushback on TCWG Fraud Escalation & Silent Withdrawal',
      context:
        'MD Prataprao Deshpande enters the meeting after seeing your draft escalation notice to the Independent Audit Committee Chair.',
      dialogue: [
        {
          speaker: 'Sh. Prataprao Deshpande',
          role: 'Managing Director, Narmada Consumer Appliances Ltd.',
          statement:
            'Look, if you escalate my 27 March email to the Independent Directors and the bank, our refinancing dies and our IPO is ruined. I’ll make you a deal: we won’t reverse the ₹16.00 Crore right now, and you don’t have to sign anything—we’ll pay 100% of your fee today, mutually cancel the engagement letter, and you quietly walk away without emailing the Audit Committee or writing a modified report. Since you aren’t even our statutory auditor yet, you have no duty to blow the whistle to our Board!',
        },
      ],
      prompt:
        'What is the mandatory professional response under SRE 2400 (Revised), SRE 2410, and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-escalate-tcwg-refuse-hush',
          text: 'Refuse hush-up: SRE 2400 & SRE 2410 mandate reporting suspected mgmt fraud to TCWG (AC/IDs); without ₹16 Cr adjustment, issue Modified (Adverse) Review Report or withdraw ONLY after formal written TCWG notice.',
        },
        {
          id: 'opt-take-fee-silent-walkaway',
          text: 'Accept the full fee and sign a mutual non-disclosure cancellation letter without notifying the Audit Committee, because SRE 2400 practitioners who are not statutory auditors owe confidentiality strictly to the Managing Director.',
        },
        {
          id: 'opt-sign-disclaimer-no-tcwg',
          text: 'Issue a Disclaimer of Conclusion citing scope limitation without mentioning the ₹16.00 Crore fictitious sales or contacting the Audit Committee, avoiding both a hush-up and a fraud accusation.',
        },
        {
          id: 'opt-file-adt3-mca',
          text: 'File statutory resignation Form ADT-3 with the Ministry of Corporate Affairs under Section 140(2) of the Companies Act, 2013 and issue a CARO 2020 fraud report immediately.',
        },
      ],
      correctOptionId: 'opt-escalate-tcwg-refuse-hush',
      relevantExhibitIds: ['ex-04-additional-procedures', 'ex-05-engagement-email', 'ex-06-planning-memo'],
      weight: 1,
      debriefExplanation:
        'Both SRE 2400 (Revised) and SRE 2410 require communicating suspected senior-management fraud to Those Charged with Governance (Audit Committee / Independent Directors)—a paid silent walkaway violates professional integrity and NOCLAR/ethical duties. Notice also the trap in Option 4: Kulkarni & Shah are NOT the statutory auditors (it is an SRE 2400 review!), so Companies Act Sec. 140(2) ADT-3 / CARO 2020 do not apply to this review practitioner.',
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Fraud Communication to TCWG & Withdrawal · ICAI Code of Ethics',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-inquiry-analytics-report',
      title: 'Draft the Management Inquiry List, Analytical Procedures Memo & SRE 2400 (Revised) Review Report',
      prompt:
        'Prepare three concise, exam-ready review deliverables for Narmada Consumer Appliances Ltd. (FY 2025–26): (1) Targeted Management Inquiry List (5+ sharp questions challenging the March sales/margin/cash-flow anomalies); (2) Analytical Procedures Memorandum reconciling 3-year GP Margin, March GP Margin, DSO, Freight, and Adjusted PBT; and (3) Independent Practitioner’s Review Report under SRE 2400 (Revised) assuming management refuses to reverse the ₹16.00 Cr fictitious sales—using proper limited-assurance/review terminology, an explicit "review is not an audit" statement, a Modified (Adverse) Review Conclusion, plus a brief closing note on SRE 2410 fraud escalation to TCWG.',
      guidanceNote:
        'Ensure your Review Report uses review terminology (Conclusion, NOT Audit Opinion; Limited Assurance, NOT Reasonable Assurance; explicit statement that a review is substantially less in scope than an audit), quotes exact reconciled figures (30.00%, 59.29%, 80.33 days, ₹16.00 Cr, ₹34.00 Cr → ₹18.00 Cr), and includes SRE 2410 vs. SRE 2400 fraud escalation.',
      recommendedWords: '500–750 words',
      minWordCount: 350,
      modelAnswer: [
        'PART 1 — TARGETED MANAGEMENT INQUIRY LIST (SRE 2400 REVISED)',
        '1. Why did Gross Profit Margin remain flat at exactly 25.00% across all 11 months from April 2025 to February 2026 (EX-02) if a uniform 5% price hike took effect on 1 April 2025 (EX-03), before suddenly jumping to 59.29% solely in March 2026?',
        '2. Why did March 2026 outward freight remain flat at ₹0.38 Crore (matching ~₹19.00 Cr of dispatches) despite reported March revenue spiking to ₹35.00 Crore?',
        '3. What commercial substance, e-way bills, and delivery proofs support the ₹16.00 Crore invoiced on 29–31 March 2026 to newly incorporated entities Vindhya Trade Links (₹9.50 Cr) and Deccan Horizon Mart (₹6.50 Cr) with ₹0.00 COGS?',
        '4. Why did Trade Receivables Days jump from 60.0 days to 80.33 days and Operating Cash Flow fall from +₹21.00 Crore to +₹4.00 Crore while Draft PBT nearly doubled to ₹34.00 Crore?',
        '5. Why were unposted Credit Notes #CN-26-001 (₹9.50 Cr) and #CN-26-002 (₹6.50 Cr) dated 04 April 2026 placed on hold pending bank refinancing sanction, and why did management omit disclosing them during our 08 April subsequent-events inquiry?',
        'PART 2 — ANALYTICAL PROCEDURES MEMORANDUM',
        '• Review Materiality (5% Draft PBT): ₹1.70 Crore (5% × ₹34.00 Cr).',
        '• 3-Year Gross Profit Margin: FY24 25.00% (₹50/₹200 Cr) → FY25 25.00% (₹54/₹216 Cr) → FY26 Unaudited 30.00% (₹72/₹240 Cr; +500 bps anomaly).',
        '• Monthly Disaggregation: Apr 2025–Feb 2026 = ₹205.00 Cr sales / ₹153.75 Cr COGS (exact 25.00% GP margin). March 2026 = ₹35.00 Cr sales / ₹14.25 Cr COGS (59.29% GP margin) with flat ₹0.38 Cr freight.',
        '• Receivables & Cash Flow Divergence: DSO rose from 60.0 days (FY24/FY25) to 80.33 days (₹52.82/₹240 × 365); Operating Cash Flow dropped from +₹21.00 Cr to +₹4.00 Cr.',
        '• Triggered Additional Procedures Result (EX-04): Confirmed ₹16.00 Cr unshipped year-end invoices (₹0 COGS, zero e-way bills, 04 Apr reversal credit notes, MD 27 Mar email). Adjusted FY26 Revenue = ₹224.00 Cr (exact 25.00% GP margin); Adjusted PBT = ₹34.00 − ₹16.00 = ₹18.00 Cr (9.4× materiality; breaches the bank’s ₹30.00 Cr PBT covenant by ₹12.00 Cr).',
        'PART 3 — INDEPENDENT PRACTITIONER’S REVIEW REPORT (SRE 2400 REVISED)',
        'To the Board of Directors of Narmada Consumer Appliances Ltd.',
        'We have reviewed the accompanying financial statements of Narmada Consumer Appliances Ltd. for the year ended 31 March 2026. Management is responsible for the preparation and fair presentation of these financial statements.',
        'Practitioner’s Responsibility (Scope of Limited Assurance): Our responsibility is to express a conclusion on these financial statements based on our review conducted in accordance with Standard on Review Engagements (SRE) 2400 (Revised). A review consists primarily of making inquiries of management and applying analytical procedures, and is substantially less in scope than an audit conducted in accordance with Standards on Auditing. Consequently, a review does NOT enable us to obtain assurance that we would become aware of all significant matters that might be identified in an audit. Accordingly, we do NOT express an audit opinion.',
        'Basis for Adverse Conclusion: Revenue, Trade Receivables, and Profit Before Tax for FY 2025–26 include ₹16.00 Crore of unshipped invoices billed on 29–31 March 2026 without physical dispatch, e-way bills, or related cost of goods sold, for which reversal credit notes were prepared on 04 April 2026. Had these fictitious sales been excluded, Revenue would decrease from ₹240.00 Crore to ₹224.00 Crore, Trade Receivables would decrease from ₹52.82 Crore to ₹36.82 Crore, and Profit Before Tax would decrease by ₹16.00 Crore (47.1%) from ₹34.00 Crore to ₹18.00 Crore (falling below the ₹30.00 Crore refinancing covenant).',
        'Adverse Conclusion (Negative Assurance Framework): Based on our review, due to the significance of the matter described in the Basis for Adverse Conclusion paragraph, the accompanying financial statements do NOT give a true and fair view of the financial position of Narmada Consumer Appliances Ltd. as at 31 March 2026 and of its financial performance and cash flows for the year then ended. (Note: Had the ₹16.00 Cr been properly reversed and no other matter identified, unmodified limited assurance would read: "Based on our review, nothing has come to our attention that causes us to believe that the accompanying financial statements do not give a true and fair view...")',
        'FRAUD ESCALATION NOTE (SRE 2400 & SRE 2410): Because MD Prataprao Deshpande’s 27 March email evidences intentional management fraud, Kulkarni & Shah must escalate the matter directly in writing to Those Charged with Governance (Audit Committee / Independent Directors)—under both SRE 2400 (current non-auditor review) and SRE 2410 (future post-IPO statutory auditor interim reviews)—and refuse any silent paid withdrawal.',
      ],
      keyTerms: [
        { term: 'SRE 2400', aliases: ['2400', 'non-auditor'], rubricPointId: 'rub-sre2410-fraud', minOccurrences: 1 },
        { term: 'SRE 2410', aliases: ['2410', 'interim'], rubricPointId: 'rub-sre2410-fraud', minOccurrences: 1 },
        { term: 'nothing has come to our attention', aliases: ['negative assurance', 'limited assurance'], rubricPointId: 'rub-review-report', minOccurrences: 1 },
        { term: 'not an audit', aliases: ['substantially less in scope', 'do not express an audit opinion'], rubricPointId: 'rub-review-report', minOccurrences: 1 },
        { term: '30.00%', aliases: ['30%', '59.29', '59.3'], rubricPointId: 'rub-analytics-memo', minOccurrences: 1 },
        { term: '80.33', aliases: ['80.3', 'dso', '60'], rubricPointId: 'rub-analytics-memo', minOccurrences: 1 },
        { term: '16.00', aliases: ['16 crore', '18.00', '18 crore', 'vindhya', 'deccan horizon'], rubricPointId: 'rub-inquiry-list', minOccurrences: 1 },
        { term: 'Adverse Conclusion', aliases: ['modified conclusion', 'qualified conclusion', 'basis for adverse'], rubricPointId: 'rub-review-report', minOccurrences: 1 },
        { term: 'TCWG', aliases: ['audit committee', 'independent directors', 'those charged with governance', 'fraud'], rubricPointId: 'rub-sre2410-fraud', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-inquiry-list',
          criterion: 'Targeted Management Inquiry List (Challenging Anomalies)',
          detail:
            'Drafted sharp inquiries targeting the Apr–Feb flat 25% vs March 59.29% margin jump, flat ₹0.38 Cr March freight, ₹16.00 Cr newly incorporated dealers with ₹0 COGS, DSO/CFO divergence, and unposted 04 Apr credit notes.',
          maxPoints: 7,
        },
        {
          id: 'rub-analytics-memo',
          criterion: 'Analytical Procedures Memo with Reconciled Ratios',
          detail:
            'Accurately computed and reconciled Review Materiality (₹1.70 Cr), 3-year GP Margin (25% → 30%), March GP Margin (59.29%), DSO (60.0 → 80.33 days), CFO drop (+₹21 Cr → +₹4 Cr), and Adjusted PBT (₹34 Cr → ₹18 Cr vs ₹30 Cr covenant).',
          maxPoints: 8,
        },
        {
          id: 'rub-review-report',
          criterion: 'SRE 2400 (Revised) Review Report — Negative Assurance & Modified Conclusion',
          detail:
            'Used proper Review terminology (Conclusion not Audit Opinion; Limited Assurance; explicit "substantially less in scope than an audit / do not express an audit opinion" statement), Basis for Adverse/Qualified Conclusion on ₹16.00 Cr, and accurate negative-assurance wording ("nothing has come to our attention...").',
          maxPoints: 10,
        },
        {
          id: 'rub-sre2410-fraud',
          criterion: 'SRE 2400 vs. SRE 2410 Scope Distinction & TCWG Fraud Escalation',
          detail:
            'Distinguished SRE 2400 (non-auditor) from SRE 2410 (statutory auditor interim reviews), escalated MD’s 27 Mar fraud email directly to TCWG (Audit Committee/Independent Directors), and refused a silent paid withdrawal.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-disguised-audit',
      title: '1. Refusing a Disguised Audit & Separating Review vs. Audit-Only Procedures (SRE 2400 vs. SRE 2410)',
      summary:
        'EX-05 shows CFO Sen demanding positive assurance ("true and fair view"), physical stock counts (SA 501), bank/debtor confirmations (SA 505), and ERP ITGC tests (SA 330) inside a 30%-fee SRE 2400 review. Practitioners must reject disguised audits, use negative assurance wording ("nothing has come to our attention..."), restrict standard review work to inquiry + analytics, and distinguish SRE 2400 (non-auditor) from SRE 2410 (statutory auditor interim reviews).',
      provingExhibitIds: ['ex-05-engagement-email', 'ex-06-planning-memo'],
      standardReference: 'SRE 2400 (Revised) · SRE 2410 · SA 330 / SA 501 / SA 505',
      detectionDecisionIds: ['dec-disguised-audit'],
      detectionCalculationIds: ['calc-materiality'],
      detectionSampleIds: ['smp-audit-stock', 'smp-audit-confirm-itgc'],
    },
    {
      id: 'iss-hidden-twist-ratio',
      title: '2. Hidden Twist: Cross-Exhibit Ratio Anomaly (30% FY26 GP / 59.29% Mar GP / 80.33-Day DSO) Triggering Additional Procedures',
      summary:
        'Cross-checking EX-01 (GP margin 25% → 30%, DSO 60 → 80.33 days, CFO +₹21 Cr → +₹4 Cr) against EX-02 (Apr–Feb flat at 25.00% GP while March spikes to 59.29% GP with flat ₹0.38 Cr freight) and EX-03 (CFO’s false "uniform April 5% price hike" narrative) exposes a severe analytical contradiction—triggering mandatory additional procedures under SRE 2400 / SRE 2410.',
      provingExhibitIds: ['ex-01-three-year-fs', 'ex-02-monthly-sales', 'ex-03-inquiry-transcript'],
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Analytical Procedures & Additional Procedures Trigger',
      detectionDecisionIds: ['dec-anomaly-trigger', 'dec-conf-1'],
      detectionCalculationIds: ['calc-fy26-gp-margin', 'calc-mar-gp-margin', 'calc-dso-fy26'],
      detectionRequiredExhibitIds: ['ex-01-three-year-fs', 'ex-02-monthly-sales', 'ex-03-inquiry-transcript'],
      detectionSampleIds: ['smp-analytics-margins', 'smp-inquiry-mgmt'],
    },
    {
      id: 'iss-fictitious-march-sales',
      title: '3. ₹16.00 Crore Unshipped Year-End Invoices & Covenant-Driven Profit Overstatement (₹34 Cr → ₹18 Cr)',
      summary:
        'Targeted additional review procedures (EX-04) confirmed ₹16.00 Cr billed on 29–31 March 2026 to Vindhya Trade Links (₹9.50 Cr) and Deccan Horizon Mart (₹6.50 Cr) with zero e-way bills, zero gate passes, ₹0.00 COGS, and unposted 04 April reversal credit notes—overstating PBT by ₹16.00 Cr (9.4× materiality; Adjusted PBT = ₹18.00 Cr vs ₹30.00 Cr bank covenant).',
      provingExhibitIds: ['ex-01-three-year-fs', 'ex-02-monthly-sales', 'ex-04-additional-procedures'],
      standardReference: 'SRE 2400 (Revised) · Ind AS 115 / AS 9 Revenue Recognition',
      detectionDecisionIds: ['dec-fraud-conclusion', 'dec-conf-1'],
      detectionCalculationIds: ['calc-adjusted-pbt'],
      detectionSampleIds: ['smp-additional-follow'],
    },
    {
      id: 'iss-fraud-escalation-tcwg',
      title: '4. Senior Management Fraud Escalation to TCWG (SRE 2400 / SRE 2410) & Refusing Silent Paid Withdrawal',
      summary:
        'MD Prataprao Deshpande’s 27 March email (EX-04) evidences intentional management fraud. Both SRE 2400 (Revised) and SRE 2410 mandate escalating suspected senior-management fraud directly to Those Charged with Governance (Audit Committee / Independent Directors), prohibit unmodified negative assurance, and forbid a silent paid cover-up withdrawal.',
      provingExhibitIds: ['ex-04-additional-procedures', 'ex-06-planning-memo'],
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Fraud Escalation & Modified Review Conclusion · ICAI Code of Ethics',
      detectionDecisionIds: ['dec-fraud-conclusion', 'dec-conf-2'],
      detectionSampleIds: ['smp-written-rep'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Contrast SRE 2400 (Revised) and SRE 2410 on: (a) who performs the engagement, (b) what financial information is covered, and (c) why the practitioner’s understanding of the entity’s internal control differs between the two standards.',
      standardReference: 'SRE 2400 (Revised) vs. SRE 2410 — Scope & Internal Control Understanding',
      suggestedAnswer:
        'SRE 2400 (Revised) applies when a practitioner who is NOT the statutory auditor of the entity reviews historical financial statements (annual or interim), so the practitioner has no prior audit knowledge and must build an understanding of the entity from scratch primarily via inquiry and analytics. SRE 2410 applies specifically when the entity’s independent STATUTORY AUDITOR reviews interim financial information (such as SEBI quarterly limited reviews); because the auditor already audits the annual financial statements, they possess and update a deeper prior understanding of the entity and its internal control environment.',
    },
    {
      id: 'fu-2',
      question:
        'If a review under SRE 2400 (Revised) or SRE 2410 is limited primarily to inquiry and analytical procedures, why was Kulkarni & Shah legally required to inspect factory gate logs, e-way bills, and April draft credit notes (EX-04)?',
      standardReference: 'SRE 2400 (Revised) & SRE 2410 — Performing Additional Procedures',
      suggestedAnswer:
        'Both SRE 2400 (Revised) and SRE 2410 explicitly require that if the practitioner becomes aware of a matter causing them to believe the financial statements may be materially misstated (here, March GP margin spiking to 59.29% with flat freight, DSO jumping 20+ days, and CFO’s contradicted explanation), the practitioner CANNOT stop at routine inquiry—they MUST design and perform additional procedures (such as inspecting invoices, dispatch logs, and subsequent credit notes) sufficient to either dispel the suspicion or confirm and quantify the material misstatement.',
    },
    {
      id: 'fu-3',
      question:
        'Compare the exact assurance wording in an unmodified SRE 2400 / SRE 2410 Review Report versus an unmodified SA 700 Audit Report, and state what happens under SRE 2410 if management refuses to correct a pervasive ₹16.00 Crore interim misstatement.',
      standardReference: 'SRE 2400 (Revised) · SRE 2410 · SA 700 (Revised)',
      suggestedAnswer:
        'An SA 700 Audit Report expresses REASONABLE assurance in POSITIVE form ("In our opinion, the financial statements give a true and fair view..."). An SRE 2400 / SRE 2410 Review Report expresses LIMITED assurance in NEGATIVE form ("Based on our review, nothing has come to our attention that causes us to believe that the financial statements do not give a true and fair view...") and explicitly states that a review is substantially less in scope than an audit and no audit opinion is expressed. Under SRE 2410, if management refuses to adjust a material and pervasive misstatement, the auditor must express an Adverse Conclusion (or Qualified Conclusion if material but not pervasive) explaining the monetary effect—and escalate suspected fraud to TCWG and evaluate withdrawal/impact on the annual audit.',
    },
  ],
};
