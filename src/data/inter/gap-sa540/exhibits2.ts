import type { CaseExhibit } from '../types';

export const GAP_SA540_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO & MD Pushback on Provision Adjustment & Bonus Threshold',
    category: 'Client Correspondence',
    date: '2026-05-18',
    kind: 'email',
    subject: 'RE: FY 2025–26 Warranty Provision Review — Estimation Judgement & Rep Letter',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both management pushbacks and the bias motive: reveals the ₹615.00 L Bank Tier-1 / Executive Bonus PBT floor (which breaks if PBT falls to ₹598.00 L), CFO request to cure the gap via Note 24 sensitivity disclosure, and MD proposal to rely on an SA 580 Written Representation.',
    summary:
      'Pre-sign-off emails between CFO Subhash Deshpande, MD Raghavendra Sawant, and Engagement Partner Engagement Partner Arvind Nair resisting the ₹42.00 L minimum adjustment.',
    thread: [
      {
        id: 'em-01',
        from: 'Subhash Deshpande, CFO <s.deshpande@konkanswitchgear.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Raghavendra Sawant, MD <r.sawant@konkanswitchgear.example>',
        timestamp: '18 May 2026 · 09:40 AM',
        body: [
          'Dear Arvind,',
          'Your senior flagged Dr. Gokhale’s 2.20%–2.50% engineering range and asked us to raise Closing Warranty Provision from ₹90.00 Lakhs to at least ₹132.00 Lakhs (a ₹42.00 Lakh hit cutting Draft PBT from ₹640.00 L to ₹598.00 L).',
          'Booking ₹42.00 L drops PBT below our ₹615.00 Lakh Bank Term Loan Tier-1 pricing covenant and executive bonus floor. Since warranty provisioning is an inherently uncertain future estimate rather than a supplier invoice, differences in judgement cannot be treated as a misstatement. We will gladly add a detailed Note 24 sensitivity sentence showing the 2.20%–2.50% impact so readers are informed—please leave the ₹90.00 L P&L charge untouched.',
        ],
      },
      {
        id: 'em-02',
        from: 'Raghavendra Sawant, MD <r.sawant@konkanswitchgear.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Subhash Deshpande, CFO <s.deshpande@konkanswitchgear.example>',
        timestamp: '18 May 2026 · 11:15 AM',
        body: [
          'Arvind, adding to Subhash’s mail: the Board stands 100% behind our Zero-Defect Epoxy Coating rollout. I will personally sign a formal Written Representation Letter under SA 580 confirming management’s best estimate is 1.50% (₹90.00 Lakhs) and attach our Q4 coating presentation slide.',
          'Once you hold our signed SA 580 representation confirming 1.50%, you have formal evidence supporting management’s intent and can issue a clean SA 700 Unmodified Opinion.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Draft Financial Statements Extract (31 March 2026) & SA 540 / AS 29 Audit Policy Note',
    category: 'Financial Statements & Policy',
    date: '2026-05-15',
    kind: 'document',
    issuer: 'Accounts Department & Statutory Audit Planning File — Konkan Switchgear',
    referenceNo: 'KSAL-FS-FY26-EX06',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes reconciled draft FS totals (Revenue ₹18,400.00 L, Draft PBT ₹640.00 L, Note 24 Warranty Provision ₹90.00 L, Note 18 Gratuity ₹48.20 L), Overall Materiality (₹32.00 L), the ₹615.00 L covenant/bonus trigger, and SA 540 / AS 29 framework criteria.',
    summary:
      'Summary Draft Statement of Profit & Loss, Balance Sheet extracts, Note 24 Warranty disclosure, materiality benchmarks, and statutory provisioning criteria.',
    sections: [
      {
        heading: '1. Reconciled Draft P&L, Balance Sheet & Materiality Benchmarks (in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹18,400.00 L (incl. ₹6,000.00 L warranty-covered sales) | Total Expenses (incl. ₹90.00 L closing warranty charge & ₹48.20 L gratuity liability): ₹17,760.00 L | Draft Profit Before Tax (PBT): ₹640.00 L.',
          'Balance Sheet Totals: Total Assets ₹11,200.00 L | Note 24 Closing Warranty Provision: ₹90.00 L | Note 18 Gratuity Provision: ₹48.20 L.',
          'Audit Materiality (Firm Benchmark): Overall Materiality (5% of Draft PBT) = ₹32.00 L | Performance Materiality (75% OM) = ₹24.00 L | Clearly Trivial Threshold (5% OM) = ₹1.60 L. Bank Tier-1 pricing & executive bonus threshold = PBT ≥ ₹615.00 L.',
        ],
      },
      {
        heading: '2. Applicable Accounting & Auditing Framework',
        paragraphs: [
          'Under AS 29 / Ind AS 37, a present warranty obligation must be measured at the best estimate of expenditure required to settle the obligation based on past experience and reliable subsequent evidence.',
          'Under SA 540 (Auditing Accounting Estimates), consistent one-directional errors in prior retrospective reviews signal potential management bias. When the auditor develops a reasonable range narrower than Overall Materiality, any portion of management’s estimate outside that range constitutes a misstatement (minimum misstatement = distance to the nearest endpoint of the auditor’s range).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Gratuity Actuarial Valuation Roll-Forward (FY 2025–26)',
    category: 'Routine Actuarial Schedule',
    date: '2026-04-19',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: confirms Note 18 gratuity liability (₹48.20 L) was valued by an independent actuary using observable G-Sec yield (7.15%) with negligible retrospective experience variance (−₹0.20 L < CTT ₹1.60 L) and zero management bias.',
    summary:
      'Annual actuarial roll-forward schedule for defined-benefit employee gratuity prepared by an independent Fellow Actuary.',
    unitNote: 'All figures in ₹ Lakhs. Reconciles identically to Note 18 in EX-06 (₹48.20 L).',
    columns: [
      { key: 'component', label: 'Actuarial Movement Component', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'auditCheck', label: 'Audit Verification & Bias Check', type: 'text', align: 'left' },
    ],
    rows: [
      {
        component: 'Opening Defined Benefit Obligation (01 Apr 2025)',
        amountLakhs: 43.1,
        auditCheck: 'Agreed to audited prior-year closing Note 18.',
      },
      {
        component: 'Current Service Cost + Interest Cost (@ 7.15% G-Sec yield)',
        amountLakhs: 7.45,
        auditCheck: 'Discount rate matched 10-year RBI G-Sec curve; zero management override.',
      },
      {
        component: 'Actuarial Experience Gain (Trivial Variance)',
        amountLakhs: -0.2,
        auditCheck: 'Prior-year assumptions closely matched actual payouts (−₹0.20 L < CTT ₹1.60 L).',
      },
      {
        component: 'Benefits Paid During FY 2025–26',
        amountLakhs: -2.15,
        auditCheck: 'Vouched 100% to employee settlement bank advices.',
      },
      {
        component: 'Closing Gratuity Provision (31 Mar 2026)',
        amountLakhs: 48.2,
        auditCheck: 'Reconciles exactly to Note 18 (EX-06); Low estimation uncertainty, zero bias.',
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Pune Plant Canteen Subsidy & Staff Uniform Expense Memo',
    category: 'Routine Operating Memo',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'HR & Plant Administration — Konkan Switchgear & Appliances Ltd.',
    referenceNo: 'KSAL-HR-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents ₹1.25 L of routine staff welfare expenses (< CTT ₹1.60 L) supported by signed monthly catering bills with no accounting estimate judgement.',
    summary:
      'HR Administration memo summarising annual factory canteen subsidy and safety uniform replenishment expenses at the Pune plant.',
    sections: [
      {
        heading: '1. Canteen & Uniform Welfare Spend Summary',
        paragraphs: [
          'During FY 2025–26, Konkan Switchgear incurred ₹0.88 Lakhs on industrial canteen meal subsidies and ₹0.37 Lakhs on fire-retardant shop-floor uniforms, totalling ₹1.25 Lakhs (< Clearly Trivial Threshold of ₹1.60 Lakhs).',
          'All twelve monthly invoices from Sahyadri Caterers and safety-gear GST bills were paid prior to 31 March 2026 with zero year-end accruals or subjective estimation.',
        ],
      },
    ],
  },
];
