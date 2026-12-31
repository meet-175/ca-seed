import type { CaseExhibit } from '../types';

export const ENT_SOLE_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Stage 1 Carried-Over Scope Baseline — Ratnagiri Co-op Bank & Draft Figures',
    category: 'Carried-Over Evidence',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stage 1 → Stage 2)',
    referenceNo: 'KSF-CF-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Carries Stage 1’s mandatory scope expansion directly into Stage 2: Ratnagiri Co-op Bank (PAN COOLP456B) is now INSIDE audit scope with ₹28.00 L spice-shop credits, ₹25.00 L outflows, and ₹3.00 L closing balance — alongside Draft Sales ₹180.00 L (₹7.00 L cash), OpEx ₹46.00 L, Interest ₹6.00 L, and Draft Net Profit ₹16.00 L.',
    summary:
      'Carried-over Stage 1 workpaper bringing the undisclosed Co-op Bank account into detailed voucher and cash-sales testing.',
    sections: [
      {
        heading: 'Verified Inputs Entering Stage 2 Testing',
        paragraphs: [
          '1. Main Tally Books: Sales = ₹180.00 L (₹7.00 L cash + ₹173.00 L bank/credit) | COGS = ₹112.00 L | OpEx = ₹46.00 L | Interest = ₹6.00 L | Draft Net Profit = ₹16.00 L | Booked Drawings = ₹12.00 L.',
          '2. Stage 1 Addition (Now In Scope): Ratnagiri Co-op Bank Savings A/c — Credits ₹28.00 L (cash/UPI counter spice receipts), Outflows ₹25.00 L, Closing Balance ₹3.00 L.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Retail Cash-Counter Register & Co-op Bank Narration Testing (₹28.00 L)',
    category: 'Cash Sales Audit',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Hidden Issue 2 (Part A — Unrecorded Cash Sales): All ₹28.00 L deposited into Ratnagiri Co-op Bank came from cash-counter retail spice sales (NOT personal gifts!). True Cash Sales = ₹7.00 L + ₹28.00 L = ₹35.00 L out of ₹208.00 L Total Turnover = 16.83% (> 5%!), triggering mandatory Sec. 44AB Tax Audit! Furthermore, ₹25.00 L of those proceeds funded personal household/EMIs (= additional Drawings) and ₹3.00 L remains on 31 Mar 2026 (brought onto Business Assets).',
    summary:
      'Reconciliation of cash-register Z-tapes, daily cash slips, and Ratnagiri Co-op Bank narrations proving ₹28.00 L omitted cash sales.',
    unitNote: 'Amounts in ₹ Lakhs. Every Co-op Bank deposit traced to retail spice counter Z-tapes.',
    columns: [
      { key: 'quarter', label: 'Period (FY 2025–26)', type: 'text', align: 'left' },
      { key: 'cashBooked', label: 'Tally Cash Sales (₹ L)', type: 'currency', align: 'right' },
      { key: 'cashCoop', label: 'Unrecorded Co-op Cash (₹ L)', type: 'currency', align: 'right' },
      { key: 'use', label: 'Destination of Co-op Proceeds', type: 'text', align: 'left' },
    ],
    rows: [
      { quarter: 'Q1 (Apr–Jun 2025)', cashBooked: 1.5, cashCoop: 6.5, use: '₹6.50 L personal household & EMI transfers' },
      { quarter: 'Q2 (Jul–Sep 2025)', cashBooked: 1.8, cashCoop: 7.0, use: '₹7.00 L personal family & home loan EMI' },
      { quarter: 'Q3 (Oct–Dec 2025)', cashBooked: 2.2, cashCoop: 8.5, use: '₹8.50 L festival gold/family withdrawals' },
      { quarter: 'Q4 (Jan–Mar 2026)', cashBooked: 1.5, cashCoop: 6.0, use: '₹3.00 L personal EMI + ₹3.00 L closing bank bal.' },
    ],
    footnote:
      'Total Unrecorded Cash Sales = ₹28.00 L (₹25.00 L personal Drawings + ₹3.00 L Ratnagiri Co-op Bank asset). True Cash Sales = ₹7.00 + ₹28.00 = ₹35.00 L ÷ ₹208.00 L = 16.83% (> 5%!).',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Operating Expenses Vouching Extract — Personal Bills Disguised in Shop OpEx (₹46.00 L)',
    category: 'Expense Vouching',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team Vouching Sheet — OpEx Sample Testing',
    referenceNo: 'KSF-VCH-OPEX-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Exposes Hidden Issue 2 (Part B — Personal Expenses in P&L): ₹9.00 Lakhs inside the ₹46.00 L Shop OpEx consists of purely personal expenditure: Maldives family holiday booked as "Shop Travel" (₹3.50 L), daughter’s engineering college tuition booked as "Staff Training" (₹3.00 L), and personal residence interior renovation booked as "Shop Repairs" (₹2.50 L). Legitimate Business OpEx = ₹37.00 L; ₹9.00 L MUST be reclassified to Proprietor’s Drawings!',
    summary:
      'Detailed voucher inspection exposing ₹9.00 L of private family expenses hidden inside business Operating Expenses.',
    sections: [
      {
        heading: 'Disallowed Personal Vouchers Found Inside ₹46.00 L OpEx',
        paragraphs: [
          '1. VCH-114 ("Shop Business Travel"): Maldives 5-night family package (Mr. Kulkarni, spouse & 2 children — zero supplier visits) = ₹3.50 Lakhs → PERSONAL (Drawings).',
          '2. VCH-229 ("Staff Training & Upskilling"): Fee receipt for Ms. Meera Kulkarni’s B.Tech tuition (proprietor’s daughter — not an employee!) = ₹3.00 Lakhs → PERSONAL (Drawings).',
          '3. VCH-341 ("Shop Interior Repairs"): Modular kitchen & bedroom wardrobes delivered to proprietor’s residential flat = ₹2.50 Lakhs → PERSONAL (Drawings).',
          'Legitimate Business OpEx Remaining: ₹46.00 L − ₹9.00 L = ₹37.00 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Interest Expense Ledger Breakup (₹6.00 L) — Business vs Personal Loans',
    category: 'Loan Interest Audit',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Sahyadri Bank, NBFC & Personal Finance Statements',
    referenceNo: 'KSF-INT-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Exposes the FIRST direct clue of the Stage 3–4 Mixed-Loans Twist: Out of ₹6.00 L Loan Interest expensed in P&L, ONLY ₹2.40 L belongs to business loans (Sahyadri Bank Term Loan ₹1.80 L + NBFC Working Capital ₹0.60 L). The remaining ₹3.60 L is interest on PERSONAL loans (₹2.40 L on Apex Home Finance personal flat top-up + ₹1.20 L on personal uncle/car loan) — bringing total personal P&L items to ₹9.00 + ₹3.60 = ₹12.60 Lakhs and signaling Stage 3 MUST audit the ₹22.00 L Unsecured Loans ledger!',
    summary:
      'Bank interest certificates splitting ₹6.00 L interest expense between business credit facilities and personal flat/relative loans.',
    sections: [
      {
        heading: 'Interest Ledger Reconciliation (FY 2025–26 — ₹6.00 Lakhs)',
        paragraphs: [
          '• Sahyadri Commercial Bank (₹24.00 L Secured Business Term Loan): ₹1.80 Lakhs — BUSINESS (Allowable).',
          '• Kaveri NBFC (Business Working-Capital Loan): ₹0.60 Lakhs — BUSINESS (Allowable). [Total Business Interest = ₹2.40 L]',
          '• Apex Home Finance (Residential Flat Personal Loan — linked to Unsecured Loans in TB!): ₹2.40 Lakhs — PERSONAL (Drawings).',
          '• Personal Cash/Relative Loan Interest paid in cash/Co-op Bank: ₹1.20 Lakhs — PERSONAL (Drawings). [Total Personal Interest = ₹3.60 L!]',
          'Red Flag Passed to Stage 3: Why is personal residential flat loan interest inside the business P&L? Inspect the entire ₹22.00 L Unsecured Loans ledger in Stage 3!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Tax Audit Cash-Ratio & Personal-Drawings Rules (Sec. 37, 40A(3) & 44AB)',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Tax Compliance Technical Committee',
    referenceNo: 'IT-SOLE-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory rules for Stage 2: (1) Sec. 37(1) prohibits deducting personal expenditure (holidays, tuition, home interiors, personal flat loan interest) from business profits; (2) Sec. 40A(3) disallows cash expenses > ₹10,000 per person/day; (3) Cash Receipts of 16.83% (> 5%) paired with ₹208.00 L turnover trigger mandatory Sec. 44AB Tax Audit.',
    summary:
      'Reference note covering disallowance of personal expenditure, cash-payment rules, and the 5% cash ceiling under Sec. 44AB.',
    sections: [
      {
        heading: 'Statutory Disallowances & Tax Audit Trigger',
        paragraphs: [
          'Sec. 37(1) / Proprietorship Drawings: Any expense NOT incurred wholly and exclusively for business is personal Drawings (add back to Net Profit & debit Drawings Account).',
          'Sec. 44AB(a) & 44AD Cash Ceiling: Because true cash receipts are 16.83% (> 5%) and turnover is ₹2.08 Cr (> ₹2.00 Cr), BOTH presumptive taxation relaxation and the ₹10 Cr tax-audit exemption are LOST — Form 3CB–3CD Tax Audit is mandatory!',
          'Sec. 40A(3): Check whether any legitimate shop expense voucher was settled in cash > ₹10,000 to a single person in a day (none found in sampled ₹37.00 L OpEx except flagged personal items).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Local Courier & Dispatch Monthly Invoices (₹0.42 Lakhs)',
    category: 'Routine Dispatch Expense',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'Shop Dispatch Clerk — Konkan Spice',
    referenceNo: 'KSF-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.42 L courier/parcel charges for wholesale spice samples were genuinely business-related and paid digitally (already inside ₹37.00 L legitimate OpEx).',
    summary: 'Digital invoices for annual wholesale spice parcel dispatches.',
    sections: [
      {
        heading: 'Clean Business Expense Check',
        paragraphs: [
          'Twelve monthly courier bills (April 2025 – March 2026) totalling ₹0.42 Lakhs paid via Sahyadri Commercial Bank NEFT. Valid business delivery charges; zero personal or cash issue.',
        ],
      },
    ],
  },
];
