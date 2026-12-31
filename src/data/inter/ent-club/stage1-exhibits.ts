import type { CaseExhibit } from '../types';

export const ENT_CLUB_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Club Bye-Laws Extract (Adopted 2018) & Society Registration Certificate',
    category: 'Constitution & Bye-Laws',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'The Malabar Gymkhana & Recreation Club (Reg. BOM/SOC/11842)',
    referenceNo: 'MGC-BL-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the binding internal governance rules of the Club: Clause 14 strictly bars the Managing Committee from writing off ANY subscription arrears above ₹0.50 Lakhs (₹50,000) without an AGM General Body Resolution; Clause 19 mandates 100% capitalisation of Entrance Fees to Capital Fund; Clause 24 mandates quarterly physical bar/canteen stock counts.',
    summary:
      'Registered society certificate and core governance clauses governing write-offs, entrance fees, committee powers, and stock verification.',
    sections: [
      {
        heading: '1. Registration Details',
        paragraphs: [
          'Name: The Malabar Gymkhana & Recreation Club (Mumbai; Registered Society under State Societies Registration Act; Reg. No. BOM/SOC/11842; Fictional).',
        ],
      },
      {
        heading: '2. Binding Bye-Law Clauses (Audit Mandate)',
        paragraphs: [
          '• Clause 11: Annual member subscriptions fall due on 30 April; arrears > 90 days require formal suspension notice.',
          '• Clause 14 (Write-Off Cap): Managing Committee has NO authority to waive or write off subscription arrears exceeding ₹0.50 Lakhs (₹50,000) in aggregate per year — ONLY the General Body at an Annual/Special General Meeting (AGM) may approve write-offs above ₹0.50 L!',
          '• Clause 19 (Entrance Fees): 100% of one-time admission Entrance Fees MUST be credited directly to the Capital / General Fund (Balance Sheet), NEVER to Revenue Income.',
          '• Clause 24: Quarterly physical count of Bar & Canteen liquor/food stock is mandatory; single capex items > ₹5.00 L require Committee minute approval.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — Malabar Gymkhana & Recreation Club (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the balanced ₹300.00 Lakhs Draft Trial Balance (Dr = Cr). Draft Total Income = ₹64 + ₹74 + ₹18 + ₹12 = ₹168.00 L; Draft Expenditure = ₹58 + ₹38 + ₹35 = ₹131.00 L → Draft Surplus = ₹37.00 Lakhs (Draft BS = ₹169.00 L). Notice Entrance Fees (₹12.00 L) sit inside Income (check Clause 19 in Stage 3!) and Club OpEx (₹35.00 L) warrants arrears-write-off vouching in Stage 2!',
    summary:
      'Unadjusted balanced Trial Balance extracted from Club ERP as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. Post-stock-count Draft TB pending Stages 2–3 physical & bye-law testing.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Clubhouse, Courts & Gym PPE (Net)', debit: 98.0, credit: 0.0, note: 'Pending Stage 3 asset check' },
      { account: 'Canteen & Bar Stock (Per Books)', debit: 16.5, credit: 0.0, note: 'Pending Stage 3 physical count!' },
      { account: 'Subscription Arrears Receivable', debit: 8.0, credit: 0.0, note: 'Pending Stage 2 arrears check!' },
      { account: 'Bank & Cash Balances', debit: 16.5, credit: 0.0, note: 'Current bank + cash floats' },
      { account: 'Reserve Fixed Deposits', debit: 30.0, credit: 0.0, note: 'Scheduled bank FDs (₹6 L int.)' },
      { account: 'Bar & Canteen Purchases / COGS', debit: 58.0, credit: 0.0, note: 'Net of ₹16.50 L book stock' },
      { account: 'Staff Salaries & Bar/Canteen Wages', debit: 38.0, credit: 0.0, note: 'Verified payroll scroll' },
      { account: 'Club Admin, Maint. & Write-Off OpEx', debit: 35.0, credit: 0.0, note: 'Check Bad Debts inside OpEx!' },
      { account: 'Capital / General Fund (Opening)', debit: 0.0, credit: 118.0, note: 'Opening 01 Apr 2025 balance' },
      { account: 'Creditors & Statutory Dues', debit: 0.0, credit: 14.0, note: 'Liquor vendors, GST & TDS' },
      { account: 'Member Subscriptions Income', debit: 0.0, credit: 64.0, note: 'Gross annual billed dues' },
      { account: 'Bar & Canteen Sales (Members)', debit: 0.0, credit: 74.0, note: 'Member-only counter billing' },
      { account: 'Non-Member Banquet & FD Interest', debit: 0.0, credit: 18.0, note: '₹12 L Banquet + ₹6 L FD int.' },
      { account: 'Entrance Fees (In Revenue Income!)', debit: 0.0, credit: 12.0, note: 'Check Bye-Law Clause 19 in S3!' },
    ],
    footnote:
      'Total Debits = ₹300.00 Lakhs | Total Credits = ₹300.00 Lakhs. Draft Total Income = ₹168.00 L | Draft Exp = ₹131.00 L | Draft Surplus = ₹37.00 L (Draft BS = ₹169.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'Excise FL-III Club Bar Liquor Licence, FSSAI & Municipal Licence File',
    category: 'Statutory Licences',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Club Administration — Licence Register',
    referenceNo: 'MGC-LIC-S1-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (Statutory Licence Lapse!): While FSSAI Canteen and Municipal Trade Licences are valid through December 2026, the State Excise FL-III Club Liquor Licence EXPIRED ON 31 JANUARY 2026 — yet the Club Bar served alcohol through February & March 2026 (2 full months without renewal!) AND served liquor to NON-MEMBER corporate banquet guests (breaching FL-III member-only permit rules)!',
    summary:
      'Inspection register of FL-III liquor licence, FSSAI canteen licence, and municipal operating permits.',
    sections: [
      {
        heading: 'Licence Validity Check (as at 31 March 2026)',
        paragraphs: [
          '• FSSAI Canteen Food Licence: Valid through 31 December 2026 (COMPLIANT).',
          '• Municipal Health & Trade Licence: Valid through 31 March 2027 (COMPLIANT).',
          '• State Excise FL-III Club Bar Liquor Licence (No. EXC/MUM/FL3-9021): EXPIRED 31 JANUARY 2026! Renewal application not filed until 06 April 2026 — Bar continued operating illegally during Feb & Mar 2026 (2 months!). Further, banquet event invoices show alcohol served to non-member corporate guests (prohibited under club-only FL-III conditions).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Managing Committee Minutes Extract (14 March 2026) — "Quiet Arrears Clue"',
    category: 'Governance Minutes',
    date: '2026-03-14',
    kind: 'document',
    issuer: 'Hon. Secretary — Malabar Gymkhana Committee Minutes',
    referenceNo: 'MGC-MIN-S1-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Plants the early clue leading directly into Stage 2 & Stage 4’s Core Twist (Unauthorised Subscription Arrears Write-Off!): The Hon. Secretary casually minutes that "old member arrears were quietly adjusted inside Bad Debts so the AGM agenda stays clean" — zero amount stated, zero AGM approval, and zero mention of Clause 14’s ₹0.50 L cap!',
    summary:
      'Managing Committee meeting minutes hinting at unapproved subscription arrears write-offs and delayed bar licence renewal.',
    sections: [
      {
        heading: 'Extract — Agenda Item 6 (Members’ Dues) & Item 9 (Bar Licence)',
        paragraphs: [
          'Item 6: Hon. Secretary informed the Committee that "certain long-pending member subscription arrears have been quietly adjusted into Bad Debts & Adjustments inside OpEx to keep the AGM clean and avoid awkward member suspension notices." (No member list, no rupee amount, and NO AGM resolution referenced!)',
          'Item 9: Bar Manager noted FL-III renewal cheque awaits Committee counter-signature; Committee instructed bar to "continue serving members & corporate banquet guests quietly."',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Mutuality Principle, Societies Act & Excise Compliance Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Society Audit Technical Desk',
    referenceNo: 'CLB-LAW-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory standards for Stage 1: (1) Club Bye-Laws bind the Managing Committee strictly (any act beyond Clause 14’s ₹0.50 L write-off cap is ultra vires / void without AGM approval); (2) State Excise FL-III lapse exposes the Club to prosecution, stock seizure & heavy fines; (3) Mutuality exempts member-only surplus, while non-member banquet/guest income & third-party FD interest remain TAXABLE.',
    summary:
      'Technical reference covering Registrar/Bye-Law limits, Excise FL-III conditions, and the Income-tax Principle of Mutuality.',
    sections: [
      {
        heading: '1. Ultra Vires Committee Acts & FL-III Liquor Rules',
        paragraphs: [
          'Under the Societies Registration Act & Club Bye-Laws, committees derive powers strictly from Bye-Laws — exceeding Clause 14’s ₹0.50 L write-off ceiling is ultra vires. Operating a club bar after FL-III expiry or serving non-members exposes the Club to State Excise fines and licence cancellation.',
        ],
      },
      {
        heading: '2. Income-tax Principle of Mutuality',
        paragraphs: [
          'Surplus arising from complete identity between contributors and participators (member subscriptions, member bar/canteen) is exempt. Non-member revenue (banquet hall rentals to outsiders) and external bank FD interest fail mutuality and are TAXABLE.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Tennis Court Nylon Net Replacement Invoice (₹0.32 Lakhs)',
    category: 'Routine Sports Maintenance',
    date: '2026-02-22',
    kind: 'document',
    issuer: 'Mumbai Sports Gear — Tax Invoice',
    referenceNo: 'MGC-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.32 L routine replacement of two torn tennis nets was properly approved, GST-invoiced, and paid via bank transfer (inside ₹35.00 L OpEx) with zero bye-law, licence, or write-off issue.',
    summary: 'Clean vendor invoice for replacing two tennis court nets.',
    sections: [
      {
        heading: 'Clean Maintenance Expense',
        paragraphs: [
          'Tax invoice for ₹0.32 Lakhs paid digitally via Club Current Account (well under ₹5.00 L Committee cap). Routine sports upkeep.',
        ],
      },
    ],
  },
];
