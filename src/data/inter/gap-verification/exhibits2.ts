import type { CaseExhibit } from '../types';

export const GAP_VER_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: VP Operations & CFO Pushbacks on Capex, Investments, Brand & Interest',
    category: 'Management Correspondence',
    date: '2026-04-08',
    kind: 'email',
    subject: 'RE: FY 2025–26 Audit Findings — R&M-418, Mutual Funds, Brand & Bank Interest',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both management pushbacks: (1) VP Operations Rao & CFO Deshmukh pressuring the team to leave ₹84.00 L CNC-HP-09 inside Repairs & Maintenance so the ₹100.00 L Board Capex sanction limit is not breached; and (2) CFO Deshmukh insisting on holding Current Equity MFs at ₹80.00 L Cost ("April bounce"), retaining ₹24.00 L Internally Generated Brand ("agency report"), and postponing ₹6.80 L Q4 loan interest until April payment.',
    summary:
      'Pre-sign-off correspondence from VP Operations Anand Rao and CFO Makarand Deshmukh resisting all four audit adjustments.',
    thread: [
      {
        id: 'em-01',
        from: 'Anand Rao, VP Operations <a.rao@kaveriagro.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        cc: 'Makarand Deshmukh <cfo@kaveriagro.example>',
        timestamp: '08 Apr 2026 · 10:10 AM',
        body: [
          'Dear Arvind,',
          'Please do not disturb Voucher R&M-418 (₹84.00 Lakhs). Our Board only sanctioned ₹100.00 L of Capex for FY26 and ₹92.00 L was already spent—moving CNC-HP-09 into PPE breaches our internal Capex limit! Treat it as a shop-floor overhaul inside Repairs & Maintenance so our fixed asset schedules stay unchanged.',
        ],
      },
      {
        id: 'em-02',
        from: 'Makarand Deshmukh, CFO <cfo@kaveriagro.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '08 Apr 2026 · 11:05 AM',
        body: [
          'Also, three items from Finance: (1) Keep Sahyadri Equity Mutual Funds at ₹80.00 L Cost—NAV already recovered partially in early April; (2) Keep our ₹24.00 L "Kaveri-Agri" Brand Asset on the Balance Sheet because a respected brand consultancy signed a valuation report; and (3) We will book the ₹6.80 L Q4 Sahyadri Bank interest on 05 April 2026 when cash leaves our bank—no accrual needed on 31 March.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Technical Standards Reference: AS 10, AS 13, AS 26, AS 29 & Schedule III',
    category: 'Auditing & AS Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Technical Standards Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-VER-AS-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides authoritative CA Intermediate benchmarks: AS 10 PPE recognition vs repairs, title deed bank custody verification, AS 13 Current vs Non-Current investment valuation, AS 26 para 50 ban on internally generated brands, AS 29 Probable vs Possible criteria, and Schedule III Current Maturities of Long-Term Debt disclosure.',
    summary:
      'Concise technical reference covering Accounting Standards, Schedule III presentation, and bank-custody title deed verification rules.',
    sections: [
      {
        heading: '1. PPE, Title Deeds & Intangibles (AS 10 & AS 26)',
        paragraphs: [
          'AS 10 (Property, Plant & Equipment): Expenditure that acquires a new asset or materially enhances capacity/useful life MUST be capitalised at cost (including erection/commissioning) and depreciated from the date it is ready/put to use—internal budget ceilings never determine accounting treatment.',
          'Title Deeds Held with Lending Bank: Where original title deeds of immovable property are pledged with a bank, direct written custody confirmation from the bank (plus copy of registered deed) constitutes sufficient appropriate audit evidence.',
          'AS 26 (Intangible Assets — Para 50): Internally generated goodwill, brands, mastheads, and customer lists MUST NOT be recognised as assets—any capitalised internal brand valuation (₹24.00 L) must be written off immediately to P&L.',
        ],
      },
      {
        heading: '2. Investments, Loans & Provisions (AS 13, AS 29 & Schedule III)',
        paragraphs: [
          'AS 13 (Accounting for Investments): Long-Term (Non-Current) investments are carried at Cost (write-down only for decline other than temporary). Current Investments MUST be carried at lower of Cost or Fair Value—post-year-end April NAV rebounds do not override 31 March valuation.',
          'Borrowings & Accrual (Schedule III): Interest accrued up to 31 March 2026 must be provided regardless of April payment date. Instalments of term loans repayable within 12 months after the reporting date MUST be classified under Short-Term Borrowings / Current Liabilities ("Current Maturities of Long-Term Debt").',
          'AS 29 (Provisions & Contingencies): Recognise a Provision when present obligation & probable outflow (> 50%) exist; disclose as Contingent Liability when outflow is merely possible (< 50%).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Factory Staff Canteen & Safety Uniform Subsidy Schedule (₹4.50 Lakhs)',
    category: 'Routine Welfare Schedule',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹4.50 Lakhs subsidised canteen meals & worker safety shoes were vouched cleanly inside Employee Welfare Expenses with zero capital/revenue or valuation errors.',
    summary:
      'Annual employee canteen contractor billing and factory safety uniform reimbursement summary.',
    unitNote: 'Amounts in ₹ Lakhs. Agreed 100% to Note 22 Employee Benefit Expenses.',
    columns: [
      { key: 'item', label: 'Welfare Head', type: 'text', align: 'left' },
      { key: 'headcount', label: 'Covered Staff', type: 'number', align: 'right' },
      { key: 'amountLakhs', label: 'FY 2025–26 (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: 'Subsidised Shop-Floor Lunch Coupons (Caterer Invoices)', headcount: 240, amountLakhs: 3.1 },
      { item: 'Annual Safety Boots & Boiler-Suit Reimbursement', headcount: 240, amountLakhs: 1.4 },
    ],
    footnote: 'Vouched 100% against GST tax invoices & muster rolls; zero exceptions.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Annual Fire Extinguisher Refilling & Factory Garden Maintenance Bills (₹1.80 Lakhs)',
    category: 'Routine Premises Bills',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'Administration & EHS Desk — Kaveri Agro-Engineering Ltd.',
    referenceNo: 'KAEP-EHS-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹1.80 L routine annual fire cylinder refilling and landscaping maintenance bills were properly expensed and paid.',
    summary:
      'Routine annual safety cylinder servicing and campus garden upkeep vouchers.',
    sections: [
      {
        heading: '1. Clean Revenue Expense Verification',
        paragraphs: [
          'Verified 12 monthly gardening bills (₹1.10 L) and semi-annual CO2/ABC fire extinguisher refilling invoices (₹0.70 L) aggregating ₹1.80 Lakhs. All properly approved, TDS deducted cleanly, and correctly expensed.',
        ],
      },
    ],
  },
];
