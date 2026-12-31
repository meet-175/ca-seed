import type { CaseExhibit } from '../types';

export const ENT_SOLE_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Engagement Background & Sole Proprietorship Profile (No Separate Legal Entity)',
    category: 'Engagement Scope',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Deshmukh & Associates — Engagement Acceptance File',
    referenceNo: 'KSF-ENG-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes that M/s Konkan Spice & Specialty Foods is a Sole Proprietorship owned by Mr. Vikramaditya Kulkarni (PAN COOLP456B) — legally NOT a separate entity from its owner. Because the proprietor has unlimited personal liability, business books must be segregated cleanly for tax and lender reporting, yet any personal bank account used for business receipts/payments falls squarely inside audit scope.',
    summary:
      'Entity constitution note confirming sole proprietorship legal status, proprietor PAN, business lines, and engagement purpose (statutory/tax audit & bank renewal).',
    sections: [
      {
        heading: '1. Entity & Proprietor Details (FY 2025–26)',
        paragraphs: [
          'Business Name: M/s Konkan Spice & Specialty Foods (Retail & Wholesale Spices, Ratnagiri & Mumbai).',
          'Sole Proprietor: Mr. Vikramaditya Kulkarni (PAN: COOLP456B; Fictional). Legal Status: Unincorporated Sole Proprietorship — NO separate legal entity; business assets/liabilities and personal assets/liabilities belong to one natural person.',
        ],
      },
      {
        heading: '2. Why Audit Is Requested & Scope Boundary',
        paragraphs: [
          'Sahyadri Commercial Bank requires audited financial statements to renew the ₹24.00 L Secured Business Term Loan, and Income-tax Act Sec. 44AB tax audit applicability must be evaluated independently.',
          'Key Scope Principle: While pure private household assets (e.g., family jewellery) stay outside the business balance sheet, ANY bank account, cash receipt, expense, or loan commingled with business operations MUST be audited to ensure true and fair business results.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — M/s Konkan Spice & Specialty Foods (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-03',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the balanced ₹300.00 Lakhs Draft Trial Balance (Dr = Cr). Main-book Sales Turnover = ₹180.00 L (₹7.00 L recorded cash sales = 3.89%), Draft Net Profit = ₹16.00 L (180 − 112 − 46 − 6), Closing Capital = ₹62.00 L (58 + 16 − 12), Draft Balance Sheet footing = ₹124.00 L. Notice only ONE bank account (Sahyadri Commercial Bank ₹14.00 L) appears — omitting the Ratnagiri Co-op Bank savings account!',
    summary:
      'Balanced unadjusted Trial Balance extracted from Tally ERP as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. Post-closing-stock Trial Balance (COGS already reflects Closing Stock ₹42.00 L).',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Shop & Roasting Machinery (Net PPE)', debit: 36.0, credit: 0.0, note: 'Fixed assets schedule verified' },
      { account: 'Closing Stock (Inventory per Books)', debit: 42.0, credit: 0.0, note: 'Pending Stage 3 physical count' },
      { account: 'Trade Debtors (Receivables)', debit: 26.0, credit: 0.0, note: 'Pending Stage 3 confirmations' },
      { account: 'Sahyadri Commercial Bank (Current A/c)', debit: 14.0, credit: 0.0, note: 'Only bank account in books' },
      { account: 'Cash-in-Hand', debit: 6.0, credit: 0.0, note: 'Physical count matched' },
      { account: 'Owner’s Drawings (Booked)', debit: 12.0, credit: 0.0, note: 'Cash/bank withdrawals tagged personal' },
      { account: 'Cost of Goods Sold (COGS)', debit: 112.0, credit: 0.0, note: 'Net of ₹42.00 L closing stock' },
      { account: 'Operating & Shop Expenses (OpEx)', debit: 46.0, credit: 0.0, note: 'Pending Stage 2 vouching' },
      { account: 'Interest on Business & Mixed Loans', debit: 6.0, credit: 0.0, note: 'Pending Stage 2 split' },
      { account: 'Proprietor’s Capital Account (Opening)', debit: 0.0, credit: 58.0, note: 'Opening balance 01 Apr 2025' },
      { account: 'Secured Business Term Loan (Sahyadri Bank)', debit: 0.0, credit: 24.0, note: 'Business working-capital facility' },
      { account: 'Unsecured Loans (Draft Total)', debit: 0.0, credit: 22.0, note: 'Pending Stage 3 loan-file check' },
      { account: 'Trade Creditors (Payables)', debit: 0.0, credit: 16.0, note: 'Supplier balances verified' },
      { account: 'Sales Turnover (Draft Reported)', debit: 0.0, credit: 180.0, note: '₹7.00 L cash sales + ₹173.00 L bank/credit' },
    ],
    footnote:
      'Total Debits = ₹300.00 Lakhs | Total Credits = ₹300.00 Lakhs. Draft Net Profit = ₹180.00 − (112 + 46 + 6) = ₹16.00 L. Draft Closing Capital = ₹62.00 L (BS = ₹124.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Undisclosed Ratnagiri Co-op Bank Savings Account — Passbook Extract',
    category: 'Bank Evidence',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Ratnagiri Co-operative Bank — Savings A/c (Joint/Proprietor Name)',
    referenceNo: 'KSF-BNK-COOP-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1: Obtained via AIS/SFT cross-check, this undisclosed personal savings account in Mr. Kulkarni’s name received ₹28.00 Lakhs in small retail QR/cash spice sales deposits during FY 2025–26, transferred personal home/family payments of ₹25.00 L, and ended with a ₹3.00 L balance on 31 March 2026 — putting potential Turnover at ₹208.00 L (₹2.08 Cr) and destroying the proprietor’s "personal only" exclusion claim!',
    summary:
      'Annual passbook summary of an undisclosed savings account held in the proprietor’s own name showing heavy spice-shop customer deposits and loan EMI debits.',
    sections: [
      {
        heading: '1. Account Summary (01 April 2025 – 31 March 2026)',
        paragraphs: [
          'Account Holder: Mr. Vikramaditya Kulkarni (same PAN COOLP456B as M/s Konkan Spice & Specialty Foods). Opening Balance: ₹0.00 L.',
          'Total Credits (Cash Counter & Retail UPI QR Transfers labelled "Spice Shop / Masala Sales"): ₹28.00 Lakhs across 412 deposits.',
          'Total Debits (Personal household withdrawals, family card bills, & personal flat/car loan EMIs): ₹25.00 Lakhs. Closing Balance (31 March 2026): ₹3.00 Lakhs.',
        ],
      },
      {
        heading: '2. Audit Implication for Scope & Turnover',
        paragraphs: [
          'Because a sole proprietorship has no separate legal entity, bank accounts held in the proprietor’s individual name showing business sales CANNOT be excluded as "private." Combining ₹180.00 L main-book sales with ₹28.00 L Co-op Bank credits yields potential total turnover of ₹208.00 Lakhs (₹2.08 Cr)!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Email from Proprietor — Claiming No Tax Audit & Personal Account Exclusion',
    category: 'Client Correspondence',
    date: '2026-04-04',
    kind: 'email',
    subject: 'RE: Scope Letter & Ratnagiri Co-op Bank Statement',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents Mr. Kulkarni’s mistaken assertion that (a) Tax Audit u/s 44AB does not apply because main books show only ₹7.00 L cash sales out of ₹180.00 L (3.89% ≤ 5%), and (b) the Ratnagiri Co-op Bank account is "personal" and outside audit scope — proving the need for an explicit SA 210 scope boundary & full transaction testing in Stage 2.',
    summary:
      'Proprietor’s email pushing back on auditing his Ratnagiri Co-op Bank savings account and claiming exemption from Sec. 44AB Tax Audit.',
    thread: [
      {
        id: 'em-01',
        from: 'Vikramaditya Kulkarni <vikram@konkanspice.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '04 Apr 2026 · 10:15 AM',
        body: [
          'Why are you asking for my Ratnagiri Co-op Bank Savings passbook? That account is in my personal name — M/s Konkan Spice only banks with Sahyadri Commercial Bank!',
          'Also, my main Tally turnover is ₹180 Lakhs (₹1.80 Cr) with only ₹7 Lakhs cash sales (3.89%, well under 5%). Surely neither Sec. 44AB Tax Audit nor Sec. 44AD limits are breached — please just sign off on Tally alone!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Statutory & Auditing Reference — Sole Proprietorship Scope & Sec. 44AB/44AD',
    category: 'Legal & Auditing Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Tax & Assurance Technical Desk',
    referenceNo: 'IT-SOLE-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the exact statutory tests for Stage 1: Sec. 44AB(a) applies above ₹1 Cr turnover (extended to ₹10 Cr ONLY if BOTH cash receipts AND cash payments are ≤ 5% of total receipts/payments); Sec. 44AD presumptive limit is ₹2 Cr (₹3 Cr only if cash receipts ≤ 5%); and SA 200/210 require clear scope definition covering ALL commingled accounts under the proprietor’s PAN.',
    summary:
      'Technical summary of legal entity rules, Sec. 44AB/44AD cash-percentage thresholds, and SA 210 engagement scoping.',
    sections: [
      {
        heading: '1. No Separate Legal Entity (Proprietorship Accounting & Scope)',
        paragraphs: [
          'A sole proprietorship shares a single PAN and legal identity with its owner. Auditors examine the financial statements of the BUSINESS unit — excluding unrelated personal assets — EXCEPT that any personal bank account receiving business receipts or paying business liabilities MUST be included and reconciled.',
        ],
      },
      {
        heading: '2. Income-tax Act Tax Audit Thresholds',
        paragraphs: [
          'Sec. 44AB(a): Mandatory Tax Audit (Form 3CB–3CD) if turnover exceeds ₹1.00 Crore. Threshold increases to ₹10.00 Crore ONLY if aggregate cash receipts ≤ 5% AND aggregate cash payments ≤ 5%.',
          'Sec. 44AD Presumptive Limit: ₹2.00 Crore (extended to ₹3.00 Crore ONLY if cash receipts ≤ 5%). Once undisclosed cash sales are included in Stage 2, BOTH the ₹2 Cr limit and the 5% cash ceiling must be re-tested!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Annual FSSAI Retail Food Licence Renewal Receipt (₹0.08 Lakhs)',
    category: 'Routine Statutory Receipt',
    date: '2026-02-14',
    kind: 'document',
    issuer: 'Food Safety & Standards Authority Portal',
    referenceNo: 'KSF-LIC-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms the annual ₹0.08 L FSSAI spice-retail licence renewal was paid cleanly via Sahyadri Commercial Bank (already inside ₹46.00 L OpEx) with zero scope, cash, or audit-threshold impact.',
    summary: 'Clean renewal receipt for Ratnagiri retail spice licence.',
    sections: [
      {
        heading: 'Clean Licence Verification',
        paragraphs: [
          'Annual FSSAI food licence fee of ₹8,000 (₹0.08 Lakhs) paid digitally from Sahyadri Commercial Bank Current A/c on 14 February 2026. Valid through February 2027. No scope or tax-audit issue.',
        ],
      },
    ],
  },
];
