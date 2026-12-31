import type { CaseExhibit } from '../types';

export const ENT_TRUST_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Trust Deed Extract (2015) & State Public Trust Registration File',
    category: 'Constitution & Registration',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Seva Jyoti Public Charitable Trust (Reg. PTR/E-48219/MUM)',
    referenceNo: 'SJT-DEED-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the binding charitable objects (free medical relief & community kitchens) AND strict fiduciary limits: Clause 11 requires WRITTEN donor directions for any Corpus receipt; Clause 14 expressly bars lending Trust funds to Trustees or their relatives; Clause 17 requires investments strictly in specified safe modes.',
    summary:
      'Registered Trust Deed, charitable object clauses, and fiduciary investment/related-party prohibitions.',
    sections: [
      {
        heading: '1. Registration & Charitable Objects',
        paragraphs: [
          'Name: Seva Jyoti Public Charitable Trust (Reg. PTR/E-48219/MUM under State Public Trusts Act; Fictional). Sole objects: free medical camps, rural eye-care clinics, and community kitchens for underprivileged families.',
        ],
      },
      {
        heading: '2. Binding Deed Restrictions (Audit Mandate)',
        paragraphs: [
          '• Clause 11 (Corpus Receipts): No voluntary contribution shall be credited to the Corpus Fund unless supported by a signed WRITTEN direction from the donor specifying corpus purpose.',
          '• Clause 14 (Related-Party Prohibition): NO Trust monies may be lent to any Trustee, their spouse, children, brothers-in-law, or any concern in which they hold substantial interest.',
          '• Clause 17 (Safe Investments): Trust funds & Corpus shall be invested exclusively in approved government securities, scheduled bank FDs, or other statutory safe modes.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — Seva Jyoti Public Charitable Trust (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Balanced ₹400.00 Lakhs Draft Trial Balance (Dr = Cr). Draft Income = ₹128 + ₹34 + ₹18 = ₹180.00 L; Draft Claimed Application = ₹92 + ₹42 + ₹26 = ₹160.00 L → Draft Application % = 88.89% (looks like a comfortable PASS > 85%!) and Draft Surplus = ₹20.00 L (Draft BS = ₹240.00 L). Watch Stage 2 test Corpus Fund (₹122 L) and Expenses (₹160 L), and Stage 3 test Investments (₹80 L) & Loans (₹24 L)!',
    summary:
      'Unadjusted balanced Trial Balance extracted from Trust accounting books as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. Pending Stages 2–3 donation, application, investment, and related-party testing.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Flag / Next Stage', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Clinic Buildings, Mobile Vans & Medical PPE (Net)', debit: 102.0, credit: 0.0, note: 'Verified asset register' },
      { account: 'Investments (FDs, G-Secs & Debentures)', debit: 80.0, credit: 0.0, note: 'Check Sec. 11(5) in Stage 3!' },
      { account: 'Loans & Advances (Suppliers & Others)', debit: 24.0, credit: 0.0, note: 'Check related parties in S3!' },
      { account: 'Bank & Cash Balances', debit: 34.0, credit: 0.0, note: 'Current bank + camp cash' },
      { account: 'Free Medical Camps & Rural Clinic Expenses', debit: 92.0, credit: 0.0, note: 'Charitable medical relief' },
      { account: 'Community Kitchen & Free Medicines', debit: 42.0, credit: 0.0, note: 'Check cash > ₹10k in S2!' },
      { account: 'Trust Admin & Grants to Other Trusts', debit: 26.0, credit: 0.0, note: 'Check corpus grants in S2!' },
      { account: 'Corpus Fund (Per Books)', debit: 0.0, credit: 122.0, note: 'Verify written directions in S2!' },
      { account: 'General / Accumulated Fund (Opening)', debit: 0.0, credit: 80.0, note: '01 Apr 2025 opening fund' },
      { account: 'Creditors & Statutory Dues', debit: 0.0, credit: 18.0, note: 'Medical suppliers & TDS' },
      { account: 'Voluntary Donations (General — Non-Corpus)', debit: 0.0, credit: 128.0, note: 'FY 2025–26 donor receipts' },
      { account: 'Nominal Clinic Fees & Camp Grants', debit: 0.0, credit: 34.0, note: 'Subsidised eye/health fees' },
      { account: 'Bank FD & Investment Interest Income', debit: 0.0, credit: 18.0, note: 'Incl. debenture interest?' },
    ],
    footnote:
      'Total Debits = ₹400.00 Lakhs | Total Credits = ₹400.00 Lakhs. Draft Income = ₹180.00 L | Draft Application = ₹160.00 L (88.89% PASS!) | Draft Surplus = ₹20.00 L (Draft BS = ₹240.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Board of Trustees Minutes Extract (12 February 2026) — Key Red Flags',
    category: 'Governance Minutes',
    date: '2026-02-12',
    kind: 'document',
    issuer: 'Managing Trustee — Board Meeting Minutes',
    referenceNo: 'SJT-MIN-S1-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Plants the exact clues leading directly into Stage 2 AND Stage 3: (1) "₹20 L donor cheque treated as Corpus based on oral phone discussion" (violates Deed Clause 11 & Sec. 11(1)(d)!) and (2) "temporary ₹12 L interest-free advance released to Trustee’s son’s logistics firm" (violates Clause 14 & Sec. 13(1)(c)!).',
    summary:
      'Board minutes casually mentioning an oral-only ₹20 L corpus credit and a ₹12 L advance to the Managing Trustee’s son’s firm.',
    sections: [
      {
        heading: 'Extract — Agenda Item 4 (Corpus Receipt) & Item 7 (Surplus Funds)',
        paragraphs: [
          'Item 4: Treasurer noted a ₹20.00 Lakhs cheque from M/s Sterling Traders was credited directly to Corpus Fund "per oral request over telephone — written letter pending follow-up."',
          'Item 7: Board approved releasing ₹12.00 Lakhs as a "short-term interest-free working advance" to Kiran MedLogistics (proprietor: son of Managing Trustee) and parking ₹25.00 Lakhs in private debentures offering 10% yield.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Sec. 12AB Registration, 80G & Form 10B vs 10BB Applicability Memo',
    category: 'Tax Exemption Compliance',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Charitable Trust Audit Technical Desk',
    referenceNo: 'SJT-TAX-S1-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the applicable exemption and audit-form rules: (1) Sec. 12AB registration is active through AY 2029–30 (no FCRA foreign receipts); (2) Form 10B applies where total income > ₹5 Cr OR foreign contribution/business income/specified triggers apply, otherwise Form 10BB applies (Rule 16CC/17B); (3) Minimum 85% application required annually unless valid Form 10 / 9A option is filed timely.',
    summary:
      'Technical memo covering active Sec. 12AB status, 85% rule, Form 10B vs 10BB threshold, and related-party disqualification triggers.',
    sections: [
      {
        heading: '1. Registration & Audit Form Selection',
        paragraphs: [
          'Seva Jyoti holds valid Sec. 12AB registration & Sec. 80G approval (zero foreign contribution; zero commercial business). Under Rule 16CC / 17B, trusts with total income ≤ ₹5 Crore without foreign contribution or specified triggers generally file Form 10BB (otherwise Form 10B).',
        ],
      },
      {
        heading: '2. Core Exemption Conditions',
        paragraphs: [
          '• 85% Rule: At least 85% of non-corpus income must be applied for charitable purposes in India during the year (only 15% unconditional accumulation permitted).',
          '• Corpus Shield (Sec. 11(1)(d)): Requires specific WRITTEN donor direction + investment in Sec. 11(5) modes.',
          '• Forfeiture / Special Tax Triggers: Sec. 11(5) & Sec. 13(1)(c)/(d) violations attract Maximum Marginal Rate / Sec. 115BBI tax on violated income.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Prior-Year Compliance Checklist (FY 2024–25) — State Charity Commissioner',
    category: 'Regulatory History',
    date: '2025-09-20',
    kind: 'document',
    issuer: 'Office of Charity Commissioner — Filing Acknowledgement',
    referenceNo: 'PTR-ACK-202425',
    isKeyEvidence: false,
    evidenceRationale:
      'Useful background confirmation showing prior-year FY 2024–25 State Trust accounts & audit report were filed on time with clean standing, though it provides no direct evidence on FY 2025–26 hidden issues.',
    summary: 'Clean prior-year filing acknowledgement with the State Charity Commissioner.',
    sections: [
      {
        heading: 'Prior-Year Filing Status',
        paragraphs: [
          'FY 2024–25 audited statements filed under State Public Trusts Act with no pending notices or show-cause letters.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Mobile Eye-Camp Van Tyre Replacement Invoice (₹0.48 Lakhs)',
    category: 'Routine Fleet Expense',
    date: '2026-02-18',
    kind: 'document',
    issuer: 'Apex Tyres Pune — GST Invoice',
    referenceNo: 'SJT-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.48 L van-tyre invoice paid via bank transfer (inside ₹92.00 L Medical Camp Expenses) with zero corpus, cash-limit, or related-party issue.',
    summary: 'Clean tax invoice for replacing four tyres on the rural eye-camp mobile van.',
    sections: [
      {
        heading: 'Clean Operating Expense',
        paragraphs: [
          'Tax invoice for ₹0.48 Lakhs paid digitally via NEFT to an unrelated vendor.',
        ],
      },
    ],
  },
];
