import type { InterCaseDefinition } from './types';

export const CORE_SA520_CASE: InterCaseDefinition = {
  id: 'core-sa520',
  clientId: 'sa520',
  caseCode: 'INT-SA520-ANA',
  mode: 'inter',
  title: 'SA 520 — The Analytical Dashboard',
  subtitle:
    '24-Month Trend & Ratio Analysis, Auditor Expectations, Corroborating Business Variances & Cut-Off Testing',
  auditType:
    'Substantive Analytical Procedures & Variance Investigation (SA 520)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 520 (Analytical Procedures)',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on developing expectations, identifying inconsistent fluctuations, and investigating management explanations under SA 520.',
      keyPoints: [
        'Substantive Analytical Procedures (SA 520): Before accepting recorded numbers, evaluate the suitability of analytical procedures, assess the reliability of data, develop an INDEPENDENT EXPECTATION (e.g., unit price × volume, gross margin %, debtor days), and compare it against recorded amounts to see if variances exceed acceptable thresholds.',
        'Investigating Fluctuations (SA 520): When analytical procedures identify fluctuations or relationships inconsistent with other relevant information (e.g., Receivables +300% vs. Revenue +15%, Operating Cash Flow −50%, or sudden ASP jumps without price hikes), the auditor MUST investigate.',
        'Mandatory Two-Step Investigation (SA 520): (a) Inquire of management AND obtain appropriate audit evidence relevant to management’s responses (never rely on oral explanations alone!); and (b) Perform other audit procedures as necessary (e.g., March dispatch logs, subsequent April credit notes, Nov–Dec cash collections).',
        'Separating Genuine Variances from Misstatements: Not every spike is fraud—a well-corroborated operational event (such as a verified store rollout with normal unit prices and prompt subsequent collection) is cleared once substantiated, focusing audit adjustment strictly on unsubstantiated anomalies.',
      ],
      references: [
        'SA 520 — Analytical Procedures',
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud (Presumed Revenue Risk)',
        'SA 500 — Audit Evidence (Corroboration of Management Inquiries)',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate festive sweets/gift circulars and pest-control/barcode logs from the 24-month trend table, Q4 receivables/credit-note file, Q2–Q3 expansion dossier, and benchmark memo.',
        level2:
          'Examine BOTH receivable surges inside EX-01 (Aug–Oct 2025 vs. Feb–Mar 2026) and trace each one against EX-02 (Q4 credit notes) and EX-03 (Tier-2 store rollout).',
        level3:
          'Flag EX-01 (24-Month Ledger), EX-02 (Q4 Wholesale & Credit Notes), EX-03 (Q2–Q3 Expansion Log), and EX-04 (Expectations & Benchmarks). Leave EX-05 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from FY 2025–26 Draft PBT in EX-01/EX-04, and check which monthly ratios inside EX-01 break MetroMart’s ₹500/unit ASP and 42-day collection pattern.',
        level2:
          'Notice how Oct 2025 receivables (₹25.00 Cr) collected down to ₹16.00 Cr by Dec 2025, whereas Feb–Mar 2026 revenue spiked to ₹38.00 Cr on flat unit volumes and ₹2.00 Cr cash.',
        level3:
          'Overall Materiality = 5% × ₹20.00 Cr = ₹1.00 Cr. Focus primary cut-off fraud risk on Feb–Mar 2026 implied ASP & cash collapse.',
      },
      testing: {
        level1:
          'Separate the corroborated Aug–Oct 2025 expansion variance (EX-03) from the April credit-note reversals in EX-02, then apply EX-04’s 30% Gross Margin benchmark.',
        level2:
          'Vanguard Distributors (₹11.00 Cr) + Apex Retail Syndicate (₹7.00 Cr) = ₹18.00 Cr reversed by CRN-041 & CRN-042. Since COGS was 70% of sales, Gross Margin impact = 30% × ₹18.00 Cr.',
        level3:
          'PBT adjustment = ₹18.00 Cr − ₹12.60 Cr = ₹5.40 Cr (> ₹1.00 Cr OM). Adjusted PBT = ₹20.00 Cr − ₹5.40 Cr = ₹14.60 Cr.',
      },
      confrontation: {
        level1:
          'Can CFO Mehta’s oral claim ("extended festive credit") satisfy SA 520 when EX-02 documents post-year-end credit notes and zero dispatches?',
        level2:
          'Recall SA 520: inquiry alone is never enough—corroborative evidence (dispatch proofs, April returns, external confirmations) governs.',
        level3:
          'Reject uncorroborated oral claims, require reversing ₹18.00 Cr revenue / ₹5.40 Cr PBT (to ₹14.60 Cr), or modify the opinion under SA 705.',
      },
      'written-report': {
        level1:
          'Present: (1) Auditor Expectation vs. Actuals (ASP, Margin, Receivables, CFO), (2) Corroboration of Aug–Oct 2025 vs. Exposure of Feb–Mar 2026, and (3) ₹5.40 Cr adjustment & SA 705 impact.',
        level2:
          'Show why Aug–Oct 2025 (₹25.00 Cr) was genuine (360 Tier-2 stores at ₹500/unit, settled Nov–Dec) while Mar 2026 (implied ₹1,091/unit, CRN-041/042) is channel stuffing.',
        level3:
          'Quote key numbers: ₹1.00 Cr OM, ₹18.00 Cr reversed Q4 sales, ₹5.40 Cr PBT impact (Adjusted PBT ₹14.60 Cr), and Trade Receivables reduced from ₹56.00 Cr to ₹38.00 Cr.',
      },
    },
  },

  briefing: {
    clientName: 'MetroMart Retail Ltd.',
    entityProfile:
      'Fictional Multi-Category Consumer Retail Chain · ₹138.00 Cr Revenue (+15%) · ₹56.00 Cr Debtors (+300%) · Mumbai',
    roleTitle: 'Audit Senior — Analytical Review & Substantive Desk (SA 520)',
    reportingPeriod: 'FY 2025–26 (24-Month Review: April 2024 – March 2026)',
    applicableStandards: [
      'SA 520 — Analytical Procedures',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud (Presumed Revenue Risk)',
      'SA 500 — Audit Evidence (Corroboration & Subsequent Events)',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'MetroMart Retail Ltd. reports headline FY 2025–26 results showing Revenue up +15% (₹120.00 → ₹138.00 Cr) and COGS up +15% (₹84.00 → ₹96.60 Cr, maintaining a clean 30% gross margin), yet Closing Trade Receivables jumped +300% (₹14.00 → ₹56.00 Cr) while Operating Cash Flow fell −50% (₹18.00 → ₹9.00 Cr).',
      'CFO Arvind Mehta explains away the working-capital divergence as "normal festive and credit expansion across the year." However, a surface glance at annual totals hides two very different operational events inside the monthly records.',
      'Your engagement binder contains the full 24-Month Monthly Sales, Receivables, Cash & Volume Ledger (EX-01), Q4 Wholesale Receivables & April Credit-Note Log (EX-02), Q2–Q3 Retail Expansion Dossier (EX-03), the Planning Expectation & Benchmark Memo (EX-04), plus two routine retail admin logs.',
      'Build independent analytical expectations, trace every monthly variance across the 24-month series, separate corroborated business fluctuations from material cut-off misstatements, and draft your SA 520 Expectation & Investigation Working.',
    ],
    objectives: [
      'Distinguish substantive 24-month financial/operational files from routine retail administration schedules.',
      'Build independent expectations using unit prices, gross margin %, and collection days across 24 monthly periods.',
      'Investigate multiple fluctuations under SA 520 to distinguish substantiated commercial expansion from channel stuffing.',
      'Quantify required revenue and PBT adjustments and document a clear SA 520 Expectation & Investigation Working.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / COGS (FY26)',
        value: '₹138.00 / ₹96.60 Cr',
        sublabel: 'Both +15% YoY (30% GM); Draft PBT ₹20.00 Cr',
      },
      {
        label: 'Closing Debtors (31 Mar)',
        value: '₹56.00 Cr',
        sublabel: '+300% YoY (PY ₹14.00 Cr)',
      },
      {
        label: 'Operating Cash Flow',
        value: '₹9.00 Cr',
        sublabel: '−50% YoY (PY ₹18.00 Cr)',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Iyer (Partner): "Annual totals can disguise both good business explanations and year-end manipulation—run monthly unit-price and cash-conversion math before trusting any narrative."',
  },

  exhibits: [
    {
      id: 'sa520-ex-01',
      code: 'EX-01',
      title: '24-Month Revenue, COGS, Cash Collections, Receivables & Volume Ledger (Apr 2024 – Mar 2026)',
      category: '24-Month Trend Data',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles every single month across FY25 (₹120.00 Cr Sales, ₹84.00 Cr COGS, ₹120.00 Cr Cash Collected, ₹14.00 Cr Closing Debtors, 24.00L units) and FY26 (₹138.00 Cr Sales, ₹96.60 Cr COGS, ₹96.00 Cr Cash Collected, ₹56.00 Cr Closing Debtors, 24.20L units)—exposing TWO distinct receivables spikes (Aug–Oct 2025 settling cleanly to ₹16.00 Cr by Dec 2025 vs. Feb–Mar 2026 surging to ₹56.00 Cr on minimal cash and doubled implied ₹/unit).',
      summary:
        'Complete 24-month reconciliation of billed Revenue, COGS (70%), customer cash inflows, closing Trade Receivables, and unit volume sold.',
      unitNote:
        'Amounts in ₹ Crore; Volume in Lakh Units. Monthly check: Prior Debtors + Sales − Cash Collected = Closing Debtors.',
      columns: [
        { key: 'month', label: 'Month', type: 'text', filterable: true },
        { key: 'salesCr', label: 'Sales (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'COGS (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cashCr', label: 'Cash Recd', type: 'currency', align: 'right' },
        { key: 'clDebtorsCr', label: 'Cl. Debtors', type: 'currency', align: 'right' },
        { key: 'volLakhs', label: 'Units (Lakhs)', type: 'number', align: 'right' },
      ],
      rows: [
        { month: 'FY25 · Apr 2024', salesCr: 9.0, cogsCr: 6.3, cashCr: 9.1, clDebtorsCr: 13.9, volLakhs: 1.8 },
        { month: 'FY25 · May 2024', salesCr: 9.5, cogsCr: 6.65, cashCr: 9.4, clDebtorsCr: 14.0, volLakhs: 1.9 },
        { month: 'FY25 · Jun 2024', salesCr: 9.5, cogsCr: 6.65, cashCr: 9.5, clDebtorsCr: 14.0, volLakhs: 1.9 },
        { month: 'FY25 · Jul 2024', salesCr: 9.0, cogsCr: 6.3, cashCr: 9.0, clDebtorsCr: 14.0, volLakhs: 1.8 },
        { month: 'FY25 · Aug 2024', salesCr: 9.5, cogsCr: 6.65, cashCr: 9.5, clDebtorsCr: 14.0, volLakhs: 1.9 },
        { month: 'FY25 · Sep 2024', salesCr: 10.0, cogsCr: 7.0, cashCr: 9.8, clDebtorsCr: 14.2, volLakhs: 2.0 },
        { month: 'FY25 · Oct 2024', salesCr: 12.5, cogsCr: 8.75, cashCr: 11.7, clDebtorsCr: 15.0, volLakhs: 2.5 },
        { month: 'FY25 · Nov 2024', salesCr: 11.5, cogsCr: 8.05, cashCr: 12.0, clDebtorsCr: 14.5, volLakhs: 2.3 },
        { month: 'FY25 · Dec 2024', salesCr: 10.5, cogsCr: 7.35, cashCr: 10.6, clDebtorsCr: 14.4, volLakhs: 2.1 },
        { month: 'FY25 · Jan 2025', salesCr: 9.5, cogsCr: 6.65, cashCr: 9.6, clDebtorsCr: 14.3, volLakhs: 1.9 },
        { month: 'FY25 · Feb 2025', salesCr: 9.5, cogsCr: 6.65, cashCr: 9.7, clDebtorsCr: 14.1, volLakhs: 1.9 },
        { month: 'FY25 · Mar 2025', salesCr: 10.0, cogsCr: 7.0, cashCr: 10.1, clDebtorsCr: 14.0, volLakhs: 2.0 },
        { month: 'FY26 · Apr 2025', salesCr: 8.0, cogsCr: 5.6, cashCr: 8.0, clDebtorsCr: 14.0, volLakhs: 1.6 },
        { month: 'FY26 · May 2025', salesCr: 8.5, cogsCr: 5.95, cashCr: 8.5, clDebtorsCr: 14.0, volLakhs: 1.7 },
        { month: 'FY26 · Jun 2025', salesCr: 8.5, cogsCr: 5.95, cashCr: 8.5, clDebtorsCr: 14.0, volLakhs: 1.7 },
        { month: 'FY26 · Jul 2025', salesCr: 9.0, cogsCr: 6.3, cashCr: 9.0, clDebtorsCr: 14.0, volLakhs: 1.8 },
        { month: 'FY26 · Aug 2025', salesCr: 11.0, cogsCr: 7.7, cashCr: 7.5, clDebtorsCr: 17.5, volLakhs: 2.2 },
        { month: 'FY26 · Sep 2025', salesCr: 12.0, cogsCr: 8.4, cashCr: 8.5, clDebtorsCr: 21.0, volLakhs: 2.4 },
        { month: 'FY26 · Oct 2025', salesCr: 14.0, cogsCr: 9.8, cashCr: 10.0, clDebtorsCr: 25.0, volLakhs: 2.8 },
        { month: 'FY26 · Nov 2025', salesCr: 10.5, cogsCr: 7.35, cashCr: 15.5, clDebtorsCr: 20.0, volLakhs: 2.1 },
        { month: 'FY26 · Dec 2025', salesCr: 9.5, cogsCr: 6.65, cashCr: 13.5, clDebtorsCr: 16.0, volLakhs: 1.9 },
        { month: 'FY26 · Jan 2026', salesCr: 9.0, cogsCr: 6.3, cashCr: 5.0, clDebtorsCr: 20.0, volLakhs: 1.8 },
        { month: 'FY26 · Feb 2026', salesCr: 14.0, cogsCr: 9.8, cashCr: 1.5, clDebtorsCr: 32.5, volLakhs: 2.0 },
        { month: 'FY26 · Mar 2026', salesCr: 24.0, cogsCr: 16.8, cashCr: 0.5, clDebtorsCr: 56.0, volLakhs: 2.2 },
      ],
      footnote:
        'Annual Reconciled Totals — FY25: Sales ₹120.00 Cr, COGS ₹84.00 Cr, Cash Recd ₹120.00 Cr, Cl. Debtors ₹14.00 Cr, Units 24.00L, CFO ₹18.00 Cr | FY26: Sales ₹138.00 Cr (+15%), COGS ₹96.60 Cr (+15%), Cash Recd ₹96.00 Cr, Cl. Debtors ₹56.00 Cr (+300%), Units 24.20L, CFO ₹9.00 Cr (−50%).',
    },
    {
      id: 'sa520-ex-02',
      code: 'EX-02',
      title: 'Q4 Wholesale Receivables Extract, April 2026 Credit Notes & CFO Inquiry Reply',
      category: 'Cut-Off & Correspondence',
      date: '14 April 2026',
      kind: 'document',
      issuer: 'AR Desk & Audit Subsequent Events Log — MetroMart Retail Ltd.',
      referenceNo: 'MMR-Q4-CUT-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Arvind Mehta’s uncorroborated oral claim ("normal festive/credit extension across the year") AND exposes ₹18.00 Cr of late-March wholesale invoices (Vanguard Distributors ₹11.00 Cr, Apex Retail Syndicate ₹7.00 Cr) booked with zero lorry receipts / e-way dispatches and reversed in full on 04–07 April 2026 via Credit Notes CRN-041 & CRN-042.',
      summary:
        'CFO’s analytical inquiry response paired with Q4 distributor invoice inspection and April 2026 post-year-end credit-note register.',
      sections: [
        {
          heading: '1. Management’s Analytical Inquiry Explanation (CFO Arvind Mehta — 14 Apr 2026)',
          paragraphs: [
            '"Dear Audit Team — Both the +300% rise in Trade Receivables (₹14.00 Cr → ₹56.00 Cr) and the −50% drop in Operating Cash Flow (₹18.00 Cr → ₹9.00 Cr) simply reflect extending slightly longer festive/distributor credit terms across FY 2025–26 to lock in +15% sales growth. Gross margin held steady at 30%, so no revenue reversal or provision is required."',
          ],
        },
        {
          heading: '2. Post-Year-End Cut-Off & April 2026 Credit-Note Register Findings',
          paragraphs: [
            'Invoice INV-9401 (29 Mar 2026) — Vanguard Distributors: ₹11.00 Cr billed; E-way bill status: Cancelled / Nil Gate Pass; April Bank Collection: ₹0.00 Cr; Full ₹11.00 Cr reversed on 04 April 2026 via Credit Note CRN-041 ("Unshipped quarter-end hold stock cancelled").',
            'Invoice INV-9418 (30 Mar 2026) — Apex Retail Syndicate: ₹7.00 Cr billed; E-way bill status: None issued; April Bank Collection: ₹0.00 Cr; Full ₹7.00 Cr reversed on 07 April 2026 via Credit Note CRN-042 ("Consignment billing returned").',
            'Remaining ₹38.00 Cr Q4 receivables relate to slow-paying institutional dealers under active 60–90 day collection plans without April return reversals.',
          ],
        },
      ],
    },
    {
      id: 'sa520-ex-03',
      code: 'EX-03',
      title: 'Q2–Q3 Tier-2 Store Rollout Agreement & Nov–Dec 2025 Bank Clearing Schedule',
      category: 'Operations & Expansion File',
      date: '12 January 2026',
      kind: 'document',
      issuer: 'Retail Expansion Committee — MetroMart Retail Ltd.',
      referenceNo: 'MMR-EXP-2025-Q3',
      isKeyEvidence: true,
      evidenceRationale:
        'Corroborates the Aug–Oct 2025 receivables rise (₹14.00 → ₹25.00 Cr in EX-01): Board-approved onboarding of 360 Tier-2 franchise stores on 60-day launch credit (up to ₹11.00 Cr), supported by steady ₹500/unit pricing (EX-01 unit volumes 2.2L→2.8L), physical e-way bills, and ₹29.00 Cr Nov–Dec 2025 NEFT bank collections reducing Debtors cleanly back to ₹16.00 Cr by 31 Dec 2025.',
      summary:
        'Board minute authorisation, franchise launch credit contracts, e-way dispatch confirmations, and Nov–Dec 2025 bank settlement trace for Q2–Q3.',
      sections: [
        {
          heading: '1. Board-Approved Tier-2 Franchise Rollout (July–October 2025)',
          paragraphs: [
            'Board Resolution BR-2025-19 (15 July 2025) authorised onboarding 360 new Tier-2 partner stores across Maharashtra & Gujarat, granting a one-time 60-day opening stock credit facility (aggregate limit ₹12.00 Cr) at MetroMart’s standard ₹500/unit blended catalogue price.',
          ],
        },
        {
          heading: '2. Dispatch & Subsequent Cash Settlement Verification (Aug–Dec 2025)',
          paragraphs: [
            'Audit inspection confirmed valid GST e-way bills and lorry receipts matching physical volumes shipped (Aug 2.20L, Sep 2.40L, Oct 2.80L units at ₹500/unit = ₹11.00 / ₹12.00 / ₹14.00 Cr cleanly matching EX-01).',
            'As the 60-day facility matured in Nov–Dec 2025, bank statements recorded ₹15.50 Cr (Nov) and ₹13.50 Cr (Dec) customer NEFT inflows—clearing the temporary launch balance and bringing Trade Receivables down from ₹25.00 Cr (31 Oct) to ₹16.00 Cr (31 Dec 2025) with zero return credit notes.',
          ],
        },
      ],
    },
    {
      id: 'sa520-ex-04',
      code: 'EX-04',
      title: 'Audit Planning Memo — Expectations, Ratio Baselines & Draft Earnings Summary',
      category: 'Planning Expectations',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'Engagement Analytics Desk — Deshmukh & Associates',
      referenceNo: 'WP-SA520-EXP-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the independent analytical expectations under SA 520 (70% COGS / 30% Gross Margin, ₹500/unit historical ASP with zero catalogue price hike, ~42.6 debtor days) and Draft FY26 PBT of ₹20.00 Cr (5% OM = ₹1.00 Cr) used to evaluate variances.',
      summary:
        'Pre-fieldwork expectation thresholds, historical unit pricing, margin ratios, and FY 2025–26 draft earnings reconciliation.',
      sections: [
        {
          heading: '1. FY 2025–26 Draft Earnings & Planning Materiality [Engagement Benchmarks]',
          paragraphs: [
            'FY 2025–26 Draft Revenue: ₹138.00 Cr | Draft COGS (70%): ₹96.60 Cr | Gross Profit (30%): ₹41.40 Cr | Store Leases, Staff & Operating Expenses: ₹21.40 Cr | Draft Profit Before Tax (PBT): ₹20.00 Cr.',
            'Firm Materiality Benchmarks (not statutory limits): Overall Materiality (OM) = 5% of Draft PBT; Performance Materiality (PM) = 75% of OM; Clearly Trivial Threshold (CTT) = 5% of OM.',
          ],
        },
        {
          heading: '2. Auditor’s Independent Analytical Expectations (SA 520 Baseline)',
          paragraphs: [
            '• Blended Average Selling Price (ASP): MetroMart’s retail catalogue held steady at ₹500/unit across both FY25 (₹120.00 Cr / 24.00L units) and FY26—no price hike was approved. Any month displaying sharp revenue jumps without proportional physical unit volume signals potential fictitious/unshipped billing.',
            '• Gross Margin & COGS Ratio: Cost of sales runs consistently at 70% of valid revenue (30% Gross Margin). Reversing invalid year-end revenue requires restoring 70% COGS back to inventory—creating a net 30% impact on Draft PBT.',
            '• Debtor Days & Cash Conversion: Standard collection cycle averages ~42.6 days (FY25: ₹14.00 Cr / ₹120.00 Cr × 365). Unexplained surges that fail to collect in subsequent months require corroborative cut-off testing.',
          ],
        },
      ],
    },
    {
      id: 'sa520-ex-05',
      code: 'EX-05',
      title: 'Diwali Store Window Display & Corporate Sweet Hamper Circular (Oct 2025)',
      category: 'Routine Marketing Memo',
      date: '18 October 2025',
      kind: 'document',
      issuer: 'Retail Store Branding — MetroMart Retail Ltd.',
      referenceNo: 'MMR-MKT-2025-10',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine marketing distractor: records ₹0.024 Cr (₹2.40 Lakhs, below ₹0.05 Cr CTT) store festive streamers and employee sweets distributed during Diwali, duly expensed in ₹21.40 Cr Opex.',
      summary:
        'Storefront festive lighting and employee gift box voucher summary from October 2025.',
      sections: [
        {
          heading: 'Festive Branding Spend',
          paragraphs: [
            'Approved store signage and staff Diwali sweet hampers totaling ₹0.024 Cr (₹2.40 Lakhs) were settled via NEFT and recorded within Store Overheads.',
          ],
        },
      ],
    },
    {
      id: 'sa520-ex-06',
      code: 'EX-06',
      title: 'Warehouse Pest-Control & Barcode Thermal Label Register (FY 2025–26)',
      category: 'Routine Consumables Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine store consumables distractor: documents ₹0.031 Cr (₹3.10 Lakhs, below ₹0.05 Cr CTT) pest-control service and thermal printer labels cleanly expensed in Opex.',
      summary:
        'Annual pest-control contract and barcode sticker roll invoice summary.',
      unitNote: 'Amounts in ₹ Crore. Total Q1–Q4 Consumables = ₹0.031 Cr (< CTT ₹0.05 Cr).',
      columns: [
        { key: 'code', label: 'Ref', type: 'text' },
        { key: 'vendor', label: 'Vendor', type: 'text', filterable: true },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Vouching Status', type: 'text' },
      ],
      rows: [
        {
          code: 'CON-11',
          vendor: 'CleanShield Hygiene Pvt. Ltd.',
          amountCr: 0.017,
          status: 'Quarterly warehouse sanitation completed & paid cleanly',
        },
        {
          code: 'CON-18',
          vendor: 'ScanRoll Labels India',
          amountCr: 0.014,
          status: 'Barcode roll deliveries matched cleanly inside Opex',
        },
      ],
      footnote: 'Included cleanly in ₹21.40 Cr Operating Expenses; irrelevant to SA 520 receivables.',
    },
  ],

  calculations: [
    {
      id: 'sa520-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of FY 2025–26 Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-04, compute Overall Materiality for MetroMart Retail Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 1.00).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.0,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa520-ex-04'],
      solutionSteps:
        'Draft PBT (EX-04) = ₹138.00 Cr Revenue − ₹96.60 Cr COGS − ₹21.40 Cr Opex = ₹20.00 Cr. Applying the engagement benchmark of 5% × ₹20.00 Cr = ₹1.00 Cr Overall Materiality (with PM = ₹0.75 Cr and CTT = ₹0.05 Cr).',
      hints: {
        level1: 'Check Section 1 of EX-04 for FY 2025–26 Draft PBT and the 5% benchmark.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹20.00 Cr = ₹1.00 Cr.',
      },
    },
    {
      id: 'sa520-calc-02',
      stage: 'testing',
      title: 'Net PBT Reduction Required From Reversing Unshipped Q4 Sales (At 30% Margin)',
      prompt:
        'Cross-check EX-01, EX-02 (April credit notes CRN-041 & CRN-042), and EX-04 (70% COGS / 30% Gross Margin benchmark) to calculate the net Draft PBT reduction required when reversing unshipped March invoices.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 5.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa520-ex-02', 'sa520-ex-04'],
      solutionSteps:
        'In EX-02, CRN-041 (₹11.00 Cr) + CRN-042 (₹7.00 Cr) = ₹18.00 Cr unshipped March revenue reversed in April. Per EX-04, COGS equals 70% of revenue (₹12.60 Cr restored to inventory), leaving a 30% Gross Margin / PBT reduction = ₹18.00 Cr − ₹12.60 Cr = ₹5.40 Cr (> ₹1.00 Cr OM).',
      hints: {
        level1: 'Sum the reversed March wholesale invoices in EX-02 Section 2, then recall that reversing sales also reverses 70% COGS (EX-04).',
        level2: 'Net PBT Reduction = Reversed Sales × 30% Gross Margin (or ₹18.00 Cr − ₹12.60 Cr).',
        level3: '30% × ₹18.00 Cr = ₹5.40 Cr.',
      },
    },
    {
      id: 'sa520-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (After Q4 Cut-Off Reversal)',
      prompt:
        'Using Draft PBT from EX-04 and the net cut-off PBT adjustment calculated above, compute MetroMart Retail Ltd.’s Adjusted Profit Before Tax.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 14.6,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa520-ex-01', 'sa520-ex-02', 'sa520-ex-04'],
      solutionSteps:
        'Draft PBT (EX-04) = ₹20.00 Cr minus ₹5.40 Cr inflated gross profit from reversed Q4 channel stuffing = ₹14.60 Cr Adjusted PBT (an overstatement equal to 5.4× Overall Materiality).',
      hints: {
        level1: 'Deduct the net 30% margin impact of CRN-041/042 from Draft PBT in EX-04.',
        level2: 'Adjusted PBT = Draft PBT − Net Margin Reduction.',
        level3: '₹20.00 Cr − ₹5.40 Cr = ₹14.60 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa520-dec-01',
      stage: 'risk-materiality',
      title: 'Interpreting 24-Month Trends & Independent Auditor Expectations (SA 520)',
      context:
        'Annual figures show Revenue +15%, COGS +15%, Receivables +300%, and Operating Cash Flow −50%. Examine all 24 months in EX-01 alongside EX-04 expectations (₹500/unit ASP, 30% margin).',
      prompt:
        'Which analytical risk diagnosis accurately identifies where the unexplained distortion occurs in EX-01?',
      options: [
        {
          id: 'opt-a',
          text: 'Feb–Mar 2026 breaks expectations: ₹38 Cr sales on 4.20L units (doubled ASP vs ₹500), ₹2 Cr cash, and Debtors jumping to ₹56 Cr.',
        },
        {
          id: 'opt-b',
          text: 'Focus fraud testing on COGS because +15% growth breaks the 30% margin, while ₹56 Cr Debtors look normal.',
        },
        {
          id: 'opt-c',
          text: 'Conclude immediately from EX-01 alone that the entire +300% annual receivables buildup began uniformly across all twelve months of FY 2025–26, with zero need to separate Aug–Oct 2025 from Feb–Mar 2026.',
        },
        {
          id: 'opt-d',
          text: 'Conclude that Revenue (+15%) and COGS (+15%) prove clean earnings quality under SA 520 because Operating Cash Flow (−50%) and Trade Receivables (+300%) are purely liquidity ratios outside revenue cut-off audit scope.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa520-ex-01', 'sa520-ex-04'],
      weight: 1.5,
      standardReference: 'SA 520 (Expectations & Plausible Relationships)',
      debriefExplanation:
        'Under SA 520, comparing monthly financial and non-financial data (EX-01 + EX-04) shows that Feb–Mar 2026 breaks MetroMart’s ₹500/unit ASP expectation (implied March ASP ₹1,091/unit!) while cash inflows collapse to ₹0.50 Cr in March, driving receivables from ₹16.00 Cr (Dec 25) to ₹56.00 Cr.',
      hints: {
        level1: 'Check the ratio of Sales (₹ Cr) to Units Sold (Lakhs) in Feb–Mar 2026 versus every earlier month in EX-01.',
        level2: 'Notice ₹24.00 Cr Sales / 2.20L units in March 2026 vs. steady ₹500/unit (e.g., ₹14.00 Cr / 2.80L) in Oct 2025.',
        level3: 'Select Option A pinpointing the Feb–Mar 2026 implied ASP spike, cash collapse, and receivables jump to ₹56.00 Cr.',
      },
    },
    {
      id: 'sa520-dec-02',
      stage: 'testing',
      title: 'Separating the Genuine Operational Variance (Aug–Oct 2025) From Channel Stuffing',
      context:
        'You have cross-checked the 24-month data (EX-01) against Q4 Credit Notes (EX-02) and the Q2–Q3 Retail Expansion Dossier (EX-03).',
      prompt:
        'Which evaluation accurately classifies BOTH receivables surges observed during FY 2025–26?',
      options: [
        {
          id: 'opt-a',
          text: 'Aug–Oct 2025 was valid (360-store rollout, settled by Dec); Feb–Mar 2026 hides ₹18 Cr unshipped sales reversed via CRN-041/042 (−₹5.40 Cr PBT).',
        },
        {
          id: 'opt-b',
          text: 'Both spikes (₹25 Cr and ₹56 Cr) are fictitious channel stuffing requiring reversal of all Q2–Q4 sales increases.',
        },
        {
          id: 'opt-c',
          text: 'Both surges represent legitimate promotional credit extensions: Aug–Oct 2025 covered Tier-2 partner onboarding and Feb–Mar 2026 covered normal seasonal wholesaling, so CRN-041 and CRN-042 belong strictly in FY 2026–27 accounts.',
        },
        {
          id: 'opt-d',
          text: 'Only the Aug–Oct 2025 spike requires an immediate bad-debt write-off because October receivables reached ₹25.00 Cr during Diwali, whereas March 2026 invoices (₹18.00 Cr) are still under standard 30-day credit terms.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa520-ex-01', 'sa520-ex-02', 'sa520-ex-03'],
      weight: 1.5,
      standardReference: 'SA 520 (Corroborating Variances) & SA 500',
      debriefExplanation:
        'Cross-checking EX-01, EX-02, and EX-03 proves that Aug–Oct 2025 was fully corroborated (valid 360-store launch, normal ₹500/unit ASP, e-way bills, and ₹29.00 Cr Nov–Dec cash recovery), whereas Feb–Mar 2026 concealed ₹18.00 Cr unshipped billing reversed on 04–07 April 2026 (−₹5.40 Cr PBT impact > ₹1.00 Cr OM).',
      hints: {
        level1: 'Check what happened to the Oct 2025 ₹25.00 Cr balance during Nov–Dec 2025 in EX-01 and EX-03.',
        level2: 'Compare Nov–Dec 2025 cash recovery + verified e-way bills (EX-03) against CRN-041/042 cancelled e-way bills (EX-02).',
        level3: 'Treat Aug–Oct 2025 as genuine Tier-2 expansion (no adjustment) and reverse Feb–Mar 2026’s ₹18.00 Cr unshipped sales (−₹5.40 Cr PBT).',
      },
    },
    {
      id: 'sa520-dec-03',
      stage: 'confrontation',
      title: 'Evaluating CFO Mehta’s Uncorroborated Explanation Under SA 520',
      context:
        'In the closing meeting, CFO Arvind Mehta maintains that his verbal explanation ("festive & distributor credit terms") closes the analytical review without needing cut-off reversals.',
      dialogue: [
        {
          speaker: 'Arvind Mehta',
          role: 'Chief Financial Officer, MetroMart Retail Ltd.',
          statement:
            'You already saw our 30% Gross Margin held steady at ₹138 Cr Revenue and ₹96.6 Cr COGS. I explained that +300% Debtors is just extended credit—close the SA 520 sheet without digging into March dispatches or April credit notes!',
        },
      ],
      prompt: 'What does SA 520 require when investigating inconsistent analytical fluctuations?',
      options: [
        {
          id: 'opt-a',
          text: 'Under SA 520, inquiry alone is insufficient: the auditor must obtain corroborative evidence (such as e-way dispatch logs, April credit notes CRN-041/042, and confirmations) and perform additional cut-off procedures.',
        },
        {
          id: 'opt-b',
          text: 'Accept CFO Mehta’s explanation cleanly in the working papers because gross margin consistency (+15% Revenue and +15% COGS) satisfies SA 520 plausibility checks without inspecting post-year-end credit notes.',
        },
        {
          id: 'opt-c',
          text: 'Obtain solely a signed written representation letter under SA 580 repeating CFO Mehta’s festive credit claim and leave Trade Receivables at ₹56.00 Cr alongside ₹138.00 Cr Revenue.',
        },
        {
          id: 'opt-d',
          text: 'Report the +300% Trade Receivables surge inside a Key Audit Matter or Emphasis of Matter paragraph without checking whether March wholesale invoices were ever dispatched or returned in April.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa520-ex-02', 'sa520-ex-04'],
      weight: 1,
      standardReference: 'SA 520 (Investigating Results of Analytical Procedures)',
      debriefExplanation:
        'SA 520 strictly mandates that when analytical procedures identify significant inconsistencies, the auditor must (1) inquire of management AND obtain audit evidence relevant to management’s responses, and (2) perform other audit procedures as necessary. Management’s oral claim cannot override EX-02’s cancelled e-way bills and April credit notes.',
      hints: {
        level1: 'Does SA 520 allow the auditor to stop after asking management why receivables jumped +300%?',
        level2: 'Recall the two mandatory steps under SA 520 when investigating inconsistent trends.',
        level3: 'Require corroborative audit evidence (dispatch records, April credit notes, confirmations) and additional cut-off testing.',
      },
    },
    {
      id: 'sa520-dec-04',
      stage: 'confrontation',
      title: 'Reporting Impact if Management Refuses the ₹18.00 Cr Revenue / ₹5.40 Cr PBT Adjustment',
      context:
        'CFO Mehta refuses to reverse CRN-041 (₹11.00 Cr) and CRN-042 (₹7.00 Cr) in FY 2025–26 accounts, arguing that April returns belong to FY 2026–27.',
      dialogue: [
        {
          speaker: 'Arvind Mehta',
          role: 'Chief Financial Officer, MetroMart Retail Ltd.',
          statement:
            'Credit Notes CRN-041 and CRN-042 are dated 4–7 April! We won’t cut FY 2025–26 PBT from ₹20.00 Cr down to ₹14.60 Cr—sign off an Unmodified Report!',
        },
      ],
      prompt: 'What opinion action do SA 520, SA 240, and SA 705 require?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline Unmodified Opinion: ₹18.00 Cr Revenue/Receivables and ₹5.40 Cr PBT overstatements (5.4× ₹1.00 Cr OM) require SA 705 modification (Qualified/Adverse).',
        },
        {
          id: 'opt-b',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter pointing to Note 12 on subsequent April sales returns, because post-balance-sheet credit notes cannot require FY 2025–26 revenue adjustment.',
        },
        {
          id: 'opt-c',
          text: 'Issue an Unmodified Opinion while booking solely a 5% general doubtful-debt reserve (₹0.90 Cr < ₹1.00 Cr OM) against Vanguard and Apex, preserving ₹138.00 Cr Revenue intact.',
        },
        {
          id: 'opt-d',
          text: 'Treat the ₹5.40 Cr profit overstatement as an immaterial seasonal cut-off variance beneath Performance Materiality because overall FY 2025–26 Gross Margin stayed at 30%.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa520-ex-02', 'sa520-ex-04'],
      weight: 1,
      standardReference: 'SA 705 & SA 240 (Unadjusted Material Misstatement)',
      debriefExplanation:
        'Fictitious/unshipped Q4 invoices reversed in early April represent a material FY 2025–26 cut-off error (Revenue/Receivables overstated by ₹18.00 Cr and PBT overstated by ₹5.40 Cr = 5.4× OM of ₹1.00 Cr). Refusal to adjust mandates a Qualified or Adverse Opinion under SA 705 (never EOM).',
      hints: {
        level1: 'Compare the ₹5.40 Cr PBT overstatement and ₹18.00 Cr revenue/debtors overstatement against ₹1.00 Cr OM.',
        level2: 'Were the goods ever dispatched before 31 March 2026 according to EX-02 e-way records?',
        level3: 'Issue a Qualified/Adverse Opinion under SA 705 if management refuses to adjust ₹18.00 Cr sales / ₹5.40 Cr PBT.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review key segments across the 24-month trend ledger (EX-01), April credit notes (EX-02), and Tier-2 expansion records (EX-03), then document structured SA 520 findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa520-smp-01',
        referenceCode: 'ANA-Q2/Q3',
        area: 'Aug–Oct 2025 Trend',
        description: 'Aug–Oct 2025 Receivables Movement (₹14.00 → ₹25.00 Cr) — Support Check',
        recordedAmountLabel: '₹25.00 Cr Peak (Oct)',
        vouchingResult:
          'CORROBORATED (Genuine Business Variance): EX-03 verifies Board resolution BR-2025-19 (360 Tier-2 stores, 60-day launch credit), e-way dispatches at steady ₹500/unit ASP, and ₹29.00 Cr Nov–Dec cash receipts normalizing Debtors back to ₹16.00 Cr.',
        linkedExhibitId: 'sa520-ex-03',
        hasException: false,
      },
      {
        id: 'sa520-smp-02',
        referenceCode: 'ANA-Q4-01',
        area: 'Feb–Mar 2026 Cut-Off',
        description: 'Vanguard Distributors (INV-9401) — 29 Mar Billing vs. Dispatch & April Credit',
        recordedAmountLabel: '₹11.00 Cr',
        vouchingResult:
          'EXCEPTION: E-way bill cancelled / Nil gate pass; ₹0.00 Cr April cash; reversed in full via CRN-041 on 04 Apr 2026 (EX-02).',
        linkedExhibitId: 'sa520-ex-02',
        hasException: true,
      },
      {
        id: 'sa520-smp-03',
        referenceCode: 'ANA-Q4-02',
        area: 'Feb–Mar 2026 Cut-Off',
        description: 'Apex Retail Syndicate (INV-9418) — 30 Mar Billing vs. Dispatch & April Credit',
        recordedAmountLabel: '₹7.00 Cr',
        vouchingResult:
          'EXCEPTION: Zero e-way bill issued; ₹0.00 Cr April cash; reversed in full via CRN-042 on 07 Apr 2026 (EX-02).',
        linkedExhibitId: 'sa520-ex-02',
        hasException: true,
      },
      {
        id: 'sa520-smp-04',
        referenceCode: 'ANA-ASP-M3',
        area: 'Volume vs. Price Ratio',
        description: 'March 2026 Implied Unit Price Check (₹24.00 Cr / 2.20L Units)',
        recordedAmountLabel: '₹1,091 / unit',
        vouchingResult:
          'EXCEPTION: Implied ASP more than doubled vs. EX-04’s ₹500/unit expectation despite zero catalogue price hike, signaling unshipped invoice inflation.',
        linkedExhibitId: 'sa520-ex-01',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'sa520-fnd-01',
        title: 'Finding 1 — Q2–Q3 Working Capital Variance Evaluation (Aug–Oct 2025)',
        prompt:
          'Document what cross-checking EX-01 and EX-03 reveals about the Aug–Oct 2025 receivables movement.',
        conditionPlaceholder: 'State Aug–Oct 2025 trend vs. Nov–Dec recovery in EX-01...',
        criteriaPlaceholder: 'Cite SA 520 corroboration of operational/non-financial records...',
        effectPlaceholder: 'State why no audit adjustment is required on Aug–Oct 2025...',
        modelCondition:
          'EX-01 shows Trade Receivables climbed from ₹14.00 Cr (Jul 25) to ₹25.00 Cr (Oct 25) before falling back to ₹16.00 Cr (Dec 25) alongside proportional unit growth (1.8L→2.8L units at ₹500/unit).',
        modelCriteria:
          'SA 520 requires corroborating management explanations with independent operational and cash records before concluding whether a variance is an error.',
        modelEffect:
          'EX-03 substantiates 360 Tier-2 store launches with e-way bills and ₹29.00 Cr Nov–Dec cash collections—clearing Aug–Oct 2025 cleanly with zero adjustment.',
      },
      {
        id: 'sa520-fnd-02',
        title: 'Finding 2 — Q4 Revenue Cut-Off & Working Capital Anomaly (Feb–Mar 2026)',
        prompt:
          'Document the corroborative evidence in EX-01, EX-02, and EX-04 explaining the Q4 spike.',
        conditionPlaceholder: 'State Feb–Mar 2026 ASP/cash break (EX-01) and CRN-041/042 returns (EX-02)...',
        criteriaPlaceholder: 'Cite SA 520 inquiry + corroboration & revenue cut-off principles...',
        effectPlaceholder: 'Quantify ₹18.00 Cr sales reversal, ₹5.40 Cr PBT cut (₹14.60 Cr), & SA 705...',
        modelCondition:
          'In Feb–Mar 2026, Sales jumped to ₹38.00 Cr on minimal cash (₹2.00 Cr) and doubled implied ASP (₹1,091/unit in Mar), with EX-02 confirming ₹18.00 Cr of unshipped invoices reversed via CRN-041/042 on 04–07 Apr 2026.',
        modelCriteria:
          'SA 520 forbids closing analytical inquiries on CFO oral assurances; SA 240/SA 500 require reversing invalid cut-off revenue and adjusting inventory/COGS (70%).',
        modelEffect:
          'Reverse ₹18.00 Cr Revenue/Debtors (to ₹120.00 Cr / ₹38.00 Cr) and ₹12.60 Cr COGS, cutting Draft PBT by ₹5.40 Cr (> ₹1.00 Cr OM) to ₹14.60 Cr—or modify under SA 705.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa520-wq-01',
      title: 'SA 520 Expectation Building, Variance Investigation Working & Audit Conclusion',
      prompt:
        'Prepare a structured SA 520 Analytical Working Paper for MetroMart Retail Ltd. (FY 2025–26): (1) state your independent auditor expectations using EX-04 ratios (ASP, gross margin, debtor days) and compare them against the 24-month actuals in EX-01; (2) evaluate BOTH receivables surges across FY 2025–26 (Aug–Oct 2025 vs. Feb–Mar 2026) using cross-exhibit proof to separate corroborated business variances from cut-off misstatements; and (3) quantify the exact financial statement adjustments and recommend the reporting response if management refuses.',
      guidanceNote:
        'Include exact figures across the 24-month file: ₹1.00 Cr OM, ₹500/unit expectation vs. ₹1,091/unit March ASP, Aug–Oct 2025 corroboration (EX-03), ₹18.00 Cr CRN-041/042 reversal, ₹5.40 Cr PBT reduction (Adjusted PBT ₹14.60 Cr), and SA 705 consequence.',
      recommendedWords: '210–310 words',
      minWordCount: 147,
      modelAnswer: [
        'SA 520 ANALYTICAL EXPECTATION & INVESTIGATION WORKING — METROMART RETAIL LTD. (FY 2025–26)',
        'Overall Materiality: ₹1.00 Cr (5% of ₹20.00 Cr Draft PBT) | Expectations (EX-04): ₹500/unit ASP · 30% Gross Margin · ~42.6 Debtor Days',
        '1. Expectation vs. Actuals (24-Month Comparison, EX-01):',
        'While FY 2025–26 totals show Revenue (+15%, ₹138.00 Cr) and COGS (+15%, ₹96.60 Cr) moving together, Trade Receivables exploded +300% (₹14.00 → ₹56.00 Cr) and Operating Cash Flow fell −50% (₹18.00 → ₹9.00 Cr). Unit volume stayed nearly flat (24.00L → 24.20L), breaking the ₹500/unit ASP expectation sharply in March 2026 (₹24.00 Cr / 2.20L = ₹1,091/unit) while customer cash fell to ₹0.50 Cr.',
        '2. Investigation & Cross-Exhibit Corroboration (SA 520):',
        '• Aug–Oct 2025 Variance (Cleared): Cross-checking EX-01 with EX-03 proves Receivables rose to ₹25.00 Cr due to a genuine Board-approved 360-store Tier-2 rollout (60-day launch credit at ₹500/unit ASP), substantiated by e-way bills and ₹29.00 Cr Nov–Dec NEFT receipts returning Debtors to ₹16.00 Cr.',
        '• Feb–Mar 2026 Anomaly (Channel Stuffing): Rejecting CFO Mehta’s oral claim, EX-02 confirms ₹18.00 Cr unshipped wholesale invoices (Vanguard ₹11.00 Cr, Apex ₹7.00 Cr; cancelled/missing e-way bills) reversed in full via CRN-041 & CRN-042 on 04–07 April 2026.',
        '3. Required Adjustments & Reporting Conclusion:',
        'Reverse ₹18.00 Cr Revenue and Trade Receivables (₹56.00 → ₹38.00 Cr) and restore ₹12.60 Cr COGS (70%), cutting Draft PBT by ₹5.40 Cr (> ₹1.00 Cr OM) to ₹14.60 Cr. If management refuses adjustment, issue a Qualified or Adverse Opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'SA 520', rubricPointId: 'sa520-r3', minOccurrences: 1 },
        { term: '500', aliases: ['1,091', 'volume'], rubricPointId: 'sa520-r1', minOccurrences: 1 },
        { term: 'Aug–Oct', aliases: ['Tier-2', '360'], rubricPointId: 'sa520-r2', minOccurrences: 1 },
        { term: '18.00', aliases: ['CRN-041', 'CRN-042'], rubricPointId: 'sa520-r3', minOccurrences: 1 },
        { term: '5.40', aliases: ['14.60'], rubricPointId: 'sa520-r3', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Qualified', 'corroborative'], rubricPointId: 'sa520-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa520-r1',
          criterion: 'Auditor Expectations & 24-Month Ratio Breakdown',
          detail:
            'Uses ₹500/unit ASP, 30% margin, and debtor days to identify the March implied ASP spike (₹1,091/unit) & cash drop (−50% CFO).',
          maxPoints: 6,
        },
        {
          id: 'sa520-r2',
          criterion: 'Corroboration of Genuine Business Variance (Aug–Oct 2025)',
          detail:
            'Explains EX-03 proof (360 Tier-2 store launches, 60-day credit, steady ₹500/unit, Nov–Dec cash recovery back to ₹16.00 Cr) clearing Q2–Q3.',
          maxPoints: 7,
        },
        {
          id: 'sa520-r3',
          criterion: 'Rejection of Oral Claim & Q4 Cut-Off Quantification (₹5.40 Cr PBT)',
          detail:
            'Rejects CFO oral excuse per SA 520, aggregates ₹18.00 Cr CRN-041/042 returns, and deducts 70% COGS (₹12.60 Cr) -> ₹5.40 Cr PBT cut (₹14.60 Cr Adjusted PBT).',
          maxPoints: 6,
        },
        {
          id: 'sa520-r4',
          criterion: 'Receivables Revision & SA 705 Reporting Consequence',
          detail:
            'Reduces Debtors from ₹56.00 Cr to ₹38.00 Cr (₹18.00 Cr > ₹1.00 Cr OM) and requires SA 705 modification if unadjusted.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Cover all three sections cleanly: Expectations vs. 24-Month Actuals, Aug–Oct 2025 vs. Feb–Mar 2026 Variances, and Exact Adjustments.',
        level2:
          'Contrast EX-03’s corroborated Nov–Dec cash collections against EX-02’s cancelled e-way bills & CRN-041/042 reversals.',
        level3:
          'Quote ₹1.00 Cr OM, ₹1,091/unit March implied ASP, ₹18.00 Cr sales reversal, ₹5.40 Cr PBT cut, ₹14.60 Cr Adjusted PBT, and SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa520-iss-01',
      title: 'Cross-Exhibit Twist — Genuine Business Variance Cleared in Aug–Oct 2025 (EX-01 + EX-03)',
      summary:
        'Cross-checked EX-01’s Q2–Q3 receivables rise (₹14.00 → ₹25.00 Cr) with EX-03 (Board-approved onboarding of 360 Tier-2 franchise stores on 60-day launch credit at steady ₹500/unit pricing, verified e-way bills, and ₹29.00 Cr Nov–Dec cash inflows returning debtors to ₹16.00 Cr), avoiding false adjustment of a genuine commercial variance.',
      provingExhibitIds: ['sa520-ex-01', 'sa520-ex-03', 'sa520-ex-04'],
      standardReference: 'SA 520 (Evaluating Explanations Against Corroborative Evidence)',
      detectionDecisionIds: ['sa520-dec-02'],
      detectionRequiredExhibitIds: ['sa520-ex-01', 'sa520-ex-03'],
    },
    {
      id: 'sa520-iss-02',
      title: 'Q4 Channel-Stuffing Detection & Cut-Off Misstatement (₹18.00 Cr Sales / ₹5.40 Cr PBT)',
      summary:
        'Identified the Feb–Mar 2026 expectation break (EX-01 implied March ASP ₹1,091/unit vs. ₹500/unit baseline, cash collection collapse to ₹0.50 Cr) and corroborated it via EX-02 (CRN-041 & CRN-042 reversing ₹18.00 Cr unshipped wholesale invoices -> ₹5.40 Cr PBT overstatement > ₹1.00 Cr OM; Adjusted PBT ₹14.60 Cr).',
      provingExhibitIds: ['sa520-ex-01', 'sa520-ex-02', 'sa520-ex-04'],
      standardReference: 'SA 520, SA 240 & SA 705',
      detectionCalculationIds: ['sa520-calc-02', 'sa520-calc-03'],
      detectionDecisionIds: ['sa520-dec-01', 'sa520-dec-04'],
    },
    {
      id: 'sa520-iss-03',
      title: 'Mandatory Corroboration Protocol & Materiality Application (SA 520)',
      summary:
        'Computed ₹1.00 Cr Overall Materiality (5% of ₹20.00 Cr Draft PBT) and rejected CFO Mehta’s uncorroborated oral explanation under SA 520.',
      provingExhibitIds: ['sa520-ex-02', 'sa520-ex-04'],
      standardReference: 'SA 520 & SA 320',
      detectionCalculationIds: ['sa520-calc-01'],
      detectionDecisionIds: ['sa520-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa520-fu-01',
      question:
        'Explain the steps an auditor must follow under SA 520 before accepting a client’s explanation for an unusual analytical fluctuation (such as Trade Receivables +300% vs. Revenue +15%).',
      standardReference: 'SA 520 (Substantive Analytical Procedures & Investigation)',
      suggestedAnswer:
        'First, evaluate data reliability and develop an independent expectation (e.g., unit volume × price, debtor days). When actuals diverge significantly, SA 520 requires the auditor to (1) inquire of management AND obtain corroborative audit evidence (such as e-way dispatch logs, subsequent April credit notes, or Nov–Dec bank receipts), and (2) perform other audit procedures as necessary—never accepting uncorroborated oral assurances.',
    },
    {
      id: 'sa520-fu-02',
      question:
        'How does comparing financial metrics (Sales ₹ Cr) against non-financial operational metrics (Units Sold in Lakhs) strengthen Substantive Analytical Procedures under SA 520?',
      standardReference: 'SA 520 (Financial & Non-Financial Relationships)',
      suggestedAnswer:
        'Pairing financial figures with non-financial operational data tests implied unit pricing and physical throughput. In EX-01, FY25 and Q2–Q3 FY26 moved cleanly at ₹500/unit, whereas March 2026 showed ₹24.00 Cr revenue on only 2.20L units (implied ₹1,091/unit despite zero catalogue price hike)—pinpointing unshipped invoice inflation even while the 30% gross margin remained disguised.',
    },
    {
      id: 'sa520-fu-03',
      question:
        'When reversing ₹18.00 Cr of unshipped March invoices cancelled in April via credit notes, why is the impact on Draft Profit Before Tax ₹5.40 Cr rather than ₹18.00 Cr?',
      standardReference: 'SA 520 & Cut-Off Accounting',
      suggestedAnswer:
        'Because valid cost of goods sold equals 70% of revenue (₹12.60 Cr on ₹18.00 Cr sales), reversing fictitious/unshipped year-end sales also reverses the corresponding ₹12.60 Cr COGS entry (restoring inventory). Thus the net overstatement of Gross Profit and Draft PBT equals the 30% margin (₹18.00 Cr − ₹12.60 Cr = ₹5.40 Cr).',
    },
  ],
};
