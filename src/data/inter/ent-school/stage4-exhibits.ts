import type { CaseExhibit } from '../types';

export const ENT_SCHOOL_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Final Consolidated Adjusted Balance Sheet & Income-Expenditure Bridge (₹240.00 L)',
    category: 'Carried-Over Evidence',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates all verified adjustments from Stages 1–3 into the exact ₹240.00 Lakhs Adjusted Balance Sheet: Assets ₹240.00 L (PPE ₹120 + CWIP ₹20 + Investments ₹52 + Fee Rec ₹8 + Trustee Rec ₹6 + Bank/Cash ₹34) = Funds & Liabilities ₹240.00 L (General Fund ₹82 + Adjusted Surplus ₹27 + Endowment ₹52 + Building ₹35 + Advance Fees ₹24 + Unspent Lab Grant ₹7 + Creditors ₹13).',
    summary:
      'Final reconciled Balance Sheet contrasting Draft books (₹234.00 L) against fully adjusted figures (₹240.00 L) across all funds and liabilities.',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026. All adjustments trace directly to Stages 1–3.',
    columns: [
      { key: 'line', label: 'Balance Sheet / Fund Line Item', type: 'text', align: 'left' },
      { key: 'draftLakhs', label: 'Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adjLakhs', label: 'Adjusted (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Stage Source & Status', type: 'text', align: 'left' },
    ],
    rows: [
      { line: 'School Campus & Lab PPE (Net)', draftLakhs: 120.0, adjLakhs: 120.0, note: 'Verified fixed assets' },
      { line: 'Science Wing Construction (CWIP)', draftLakhs: 20.0, adjLakhs: 20.0, note: 'S3: Applied from Building Fund' },
      { line: 'Endowment Investments (₹10 L Non-11(5)!)', draftLakhs: 52.0, adjLakhs: 52.0, note: 'S3: ₹42 L FD + ₹10 L NCD BREACH' },
      { line: 'Tuition Fee Receivable', draftLakhs: 8.0, adjLakhs: 8.0, note: 'Confirmed current arrears' },
      { line: 'Recoverable from Trustee (Spouse Payout)', draftLakhs: 0.0, adjLakhs: 6.0, note: 'S2: Sec. 13(1)(c) disallowed salary' },
      { line: 'Bank & Cash (₹19 L Gen + ₹15 L Escrow)', draftLakhs: 34.0, adjLakhs: 34.0, note: 'S3: ₹15 L Building escrow intact' },
      { line: 'TOTAL ASSETS', draftLakhs: 234.0, adjLakhs: 240.0, note: 'Exact Adjusted Asset Total = ₹240.00 L' },
      { line: 'General Unrestricted Fund (Opening)', draftLakhs: 82.0, adjLakhs: 82.0, note: 'Opening 01 Apr 2025 balance' },
      { line: 'Adjusted Surplus for FY 2025–26', draftLakhs: 52.0, adjLakhs: 27.0, note: 'S2 −24 + 6; S3 −7 = ₹27.00 L' },
      { line: 'Restricted Endowment Corpus Fund', draftLakhs: 52.0, adjLakhs: 52.0, note: 'Opening ₹40 L + FY ₹12 L corpus' },
      { line: 'Restricted Building Fund (Science Wing)', draftLakhs: 35.0, adjLakhs: 35.0, note: '₹20 L CWIP + ₹15 L unspent escrow' },
      { line: 'Advance Fees Liability (FY 2026–27)', draftLakhs: 0.0, adjLakhs: 24.0, note: 'S2: RCP-1601..1840 deferred!' },
      { line: 'Unspent State Lab Grant Liability', draftLakhs: 0.0, adjLakhs: 7.0, note: 'S3: Refundable unspent portion' },
      { line: 'Creditors & Statutory Dues (PF/TDS)', draftLakhs: 13.0, adjLakhs: 13.0, note: 'Routine March payables' },
      { line: 'TOTAL FUNDS & LIABILITIES', draftLakhs: 234.0, adjLakhs: 240.0, note: 'Exact Match = ₹240.00 L!' },
    ],
    footnote:
      'Memo: Adjusted Income = ₹187.00 L (Fees ₹154 + Unrestr. Grants ₹33). Verified Charitable Application = ₹160.00 L (Payroll ₹102 + OpEx ₹46 + Scholarships ₹12).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: '85% Application of Income Computation — Draft vs Adjusted Comparison',
    category: 'Tax Exemption Test',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Showcases the dazzling payoff of Stages 2 & 3! Under DRAFT books (₹218.00 L Income), 85% required = ₹185.30 L vs ₹166.00 L Exp → 76.15% (a FAKE ₹19.30 L shortfall!). Once ₹24.00 L Advance Fees & ₹7.00 L Unspent Lab Grant are removed, TRUE Income = ₹187.00 L → 85% required = ₹158.95 L vs Verified Charitable Application ₹160.00 L (excluding ₹6.00 L spouse payout!) = 85.56% → PASSES by +₹1.05 L! YET exemption still faces grave risk from Sec. 13(1)(c)/(d), Sec. 11(5) & ₹4.00 L capitation!',
    summary:
      'Side-by-side Sec. 11(1)(a) 85% application of income schedule contrasting Draft figures against Verified Adjusted figures.',
    unitNote: 'Amounts in ₹ Lakhs. Corpus donations (₹12 L) & Building Fund (₹35 L) stay outside General Income.',
    columns: [
      { key: 'metric', label: '85% Application of Income Line', type: 'text', align: 'left' },
      { key: 'draft', label: 'Draft Books', type: 'text', align: 'right' },
      { key: 'adjusted', label: 'Verified Adjusted', type: 'text', align: 'right' },
      { key: 'impact', label: 'Audit Significance', type: 'text', align: 'left' },
    ],
    rows: [
      { metric: 'Total Revenue Income (Excl. Corpus)', draft: '₹218.00 L', adjusted: '₹187.00 L', impact: 'Less ₹24 L Adv Fees & ₹7 L Lab Grant' },
      { metric: 'Required 85% Application', draft: '₹185.30 L', adjusted: '₹158.95 L', impact: 'True statutory minimum (85% × ₹187 L)' },
      { metric: 'Statutory 15% Accumulation', draft: '₹32.70 L', adjusted: '₹28.05 L', impact: 'Unrestricted 15% cushion' },
      { metric: 'Charitable Revenue Application', draft: '₹166.00 L', adjusted: '₹160.00 L', impact: 'Less ₹6.00 L disallowed spouse payout' },
      { metric: 'Actual Application %', draft: '76.15%', adjusted: '85.56%', impact: 'Flips fake shortfall into +₹1.05 L PASS!' },
      { metric: 'Excess / (Shortfall) vs 85%', draft: '(₹19.30 L)', adjusted: '+₹1.05 L', impact: 'NO Form 10 / Sec. 11(2) shortfall!' },
    ],
    footnote:
      'Crucial Distinction: Passing 85.56% cures the FAKE Form 10 accumulation shortfall — but Sec. 13(1)(c) (₹6 L spouse), Sec. 11(5)/13(1)(d) (₹10 L NCD), & Capitation (₹4 L) STILL threaten exemption/special-rate tax!',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Final Trustee Email — Asking for Clean Report & Suppressing Breaches',
    category: 'Management Confrontation',
    date: '2026-04-09',
    kind: 'email',
    subject: 'Final Sign-Off: Keep Clean Accounts & Omit NCD / Capitation Notes',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents Hidden Issue 4 (Final Integrity Test): Managing Trustee Mr. Deshpande refuses to book the ₹24 L advance-fee deferral, ₹7 L grant liability, and ₹6 L spouse recovery — AND demands omitting the ₹10 L Deshpande Realty NCD breach and ₹4 L capitation cash receipts from the Report on Accounts and Form 10B/10BB so donors stay happy!',
    summary:
      'Closing email from Managing Trustee resisting adjustments and requesting suppression of Sec. 13(1)(c)/(d), Sec. 11(5) & capitation disclosures.',
    thread: [
      {
        id: 'em-01',
        from: 'Rajeshwar Deshpande <trustee@nalandahorizon.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '09 Apr 2026 · 10:20 AM',
        body: [
          'Thank you for proving we passed 85.56%! Now please sign a CLEAN Unmodified Report on our original Draft accounts (₹218 L Income / ₹52 L Surplus) so we don’t have to explain adjustments to donors.',
          'And please leave out any mention of Sunita’s ₹6.00 L salary, my brother’s ₹10.00 L NCD, or those ₹4.00 L cash admission slips from Form 10B/10BB and the Note on Fund Application!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'SA 705 Reporting & Form 10B/10BB Statutory Audit Guide',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Charitable Trusts & Assurance Committee',
    referenceNo: 'IT-SCH-S4-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Sets exact capstone reporting standards: (1) Under SA 705, if the Trust refuses adjustments to ₹24 L advance fees, ₹7 L lab grant, and ₹6 L spouse recovery (overstating Surplus by ₹25.00 L — ₹52 vs ₹27 L, ~93%!), issue a Modified Opinion (Adverse Opinion strongly indicated, or Qualified if clearly confined — NOT Clean and NOT Disclaimer!); (2) Regardless of 85.56% passing, Form 10B/10BB & Note on Fund Application MUST truthfully report Sec. 13(1)(c), Sec. 11(5)/13(1)(d), and ₹4.00 L capitation.',
    summary:
      'Technical rules governing SA 705 opinion choice, Note on Fund Application contents, and Form 10B/10BB truthful disclosures.',
    sections: [
      {
        heading: '1. Audit Opinion Under SA 705 (Refusal to Adjust Draft Books)',
        paragraphs: [
          'Because the Trust insists on signing UNADJUSTED Draft Accounts (₹218 L Income / ₹52 L Surplus vs true ₹187 L / ₹27 L — Surplus overstated by ₹25.00 L, advance fees & lab grant liabilities ₹31.00 L completely omitted, Trustee Receivable ₹6.00 L hidden!), issue a Modified Opinion under SA 705 (Adverse Opinion strongly indicated due to pervasive impact across Income, Surplus, Expenditure, Assets & Liabilities — NOT Disclaimer because full evidence exists!).',
        ],
      },
      {
        heading: '2. Mandatory Form 10B / 10BB & Exemption Caveat',
        paragraphs: [
          'Passing 85.56% does NOT grant immunity from Sec. 13(1)(c) (₹6 L spouse), Sec. 11(5)/13(1)(d) (₹10 L trustee-brother NCD), or CBSE/State capitation bans (₹4 L)! All three MUST be disclosed truthfully in the Note on Fund Application and Form 10B/10BB.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Deliverable Template — Report on Accounts & Note on Fund Application',
    category: 'Working Paper Template',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Deshmukh & Associates, Chartered Accountants',
    referenceNo: 'NHP-TMPL-S4-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Guides the required final written output: Part A — Independent Auditor’s Report on Accounts (SA 705 Adverse/Qualified Opinion, Basis quantifying ₹24 L advance fees, ₹7 L lab grant, ₹6 L spouse payroll, Adjusted Income ₹187 L, Surplus ₹27 L, BS ₹240 L); Part B — Note on Fund Application (85.56% test vs ₹158.95 L, Building Fund ₹20/₹15 L, Endowment ₹42/₹10 L NCD breach, Sec. 13(1)(c)/(d), ₹4 L capitation & Form 10B/10BB).',
    summary:
      'Structured template for the final Report on Accounts and comprehensive Note on Fund Application.',
    sections: [
      {
        heading: 'Part A — Report on Accounts (SA 705 Modified Opinion)',
        paragraphs: [
          '1. Adverse/Qualified Opinion & Pervasiveness Justification (unadjusted ₹52 L Draft Surplus vs true ₹27 L; ₹31 L omitted liabilities).',
          '2. Basis for Opinion — quantify all 3 financial adjustments + ₹10 L NCD / ₹4 L capitation regulatory disclosures.',
        ],
      },
      {
        heading: 'Part B — Note on Fund Application & Governance Remediation',
        paragraphs: [
          '• 85% Test: Adjusted Income ₹187.00 L × 85% = ₹158.95 L vs Verified Application ₹160.00 L = 85.56% (+₹1.05 L cushion; NO Form 10 needed!).',
          '• Restricted Funds: Building Fund (₹35 L = ₹20 L CWIP + ₹15 L escrow) · Lab Grant (₹5 L spent + ₹7 L liability) · Endowment (₹52 L = ₹42 L FD + ₹10 L prohibited NCD).',
          '• Remediation: Recover ₹6 L from Trustee, redeem ₹10 L NCD to Sec. 11(5) mode, refund/resolve ₹4 L capitation, & file correct Form 10B/10BB.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Annual Campus Garden & Lawn Maintenance AMC Invoice (₹0.62 Lakhs)',
    category: 'Routine Admin Expense',
    date: '2026-03-25',
    kind: 'document',
    issuer: 'GreenLeaf Horticulture — Pune',
    referenceNo: 'NHP-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.62 L annual campus garden AMC paid cleanly via NEFT with dual-trustee approval (already inside ₹46.00 L OpEx). Zero fund, capitation, or 85% test impact.',
    summary: 'Clean annual invoice for school playground and garden maintenance.',
    sections: [
      {
        heading: 'Clean Campus Expense',
        paragraphs: [
          'Annual garden & turf maintenance contract of ₹0.62 Lakhs approved by two trustees and paid digitally. Clean operating expense.',
        ],
      },
    ],
  },
];
