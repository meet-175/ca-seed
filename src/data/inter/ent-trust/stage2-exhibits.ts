import type { CaseExhibit } from '../types';

export const ENT_TRUST_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Donation & Application Vouching Mandate',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'SJT-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: Board Minutes Item 4 revealed an oral-only ₹20 L corpus receipt, triggering 100% vouching of FY 2025–26 Corpus additions and large cash/grant application vouchers.',
    summary:
      'Stage 1 carry-over setting scope for corpus letters, cash vouchers, and inter-trust grants.',
    sections: [
      {
        heading: 'Scope from Stage 1',
        paragraphs: [
          'Draft Income = ₹180.00 L | Draft Application = ₹160.00 L (88.89%) | Corpus Fund per books = ₹122.00 L.',
          'Stage 2 tests: (1) Written donor letters inside ₹122.00 L Corpus Fund; (2) Cash vouchers > ₹10,000 inside Community Kitchen expenses (₹42.00 L); and (3) Grants paid to other trusts inside Admin/Grants (₹26.00 L).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Corpus Fund Donation Register & Written Donor Letter Verification',
    category: 'Corpus Verification',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A: Out of ₹122.00 L Corpus Fund per books (₹92.00 L Opening + ₹30.00 L FY 2025–26 additions), ₹10.00 L carries signed written corpus letters (VALID — Valid Corpus = ₹102.00 L), while ₹20.00 L from M/s Sterling Traders has NO written donor direction (only an unsigned internal slip!). Reclassifying ₹20.00 L into Voluntary Income raises Total Income ₹180.00 L → ₹200.00 Lakhs (required 85% application jumps ₹153 L → ₹170 L!)!',
    summary:
      'Complete breakdown of Corpus Fund balances comparing valid written donor directions against unsupported internal slips.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'donor', label: 'Corpus Component / Donor', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'letter', label: 'Written Donor Direction?', type: 'text', align: 'left' },
      { key: 'treatment', label: 'Audit Classification', type: 'text', align: 'left' },
    ],
    rows: [
      { donor: 'Opening Corpus Balance (01 Apr 2025)', amount: 92.0, letter: 'Verified Prior Years', treatment: 'Valid Corpus' },
      { donor: 'FY 25–26: Deshmukh Charitable Foundation', amount: 10.0, letter: 'YES — Signed Letter Attached', treatment: 'Valid Corpus (Sec. 11(1)(d))' },
      { donor: 'FY 25–26: M/s Sterling Traders Cheque', amount: 20.0, letter: 'NO — Unsigned Internal Slip Only!', treatment: 'RECLASSIFY TO INCOME!' },
      { donor: 'TOTAL PER DRAFT BOOKS', amount: 122.0, letter: '—', treatment: 'Valid Corpus = ₹102.00 L!' },
    ],
    footnote:
      'Accounting effect: Dr Corpus Fund ₹20.00 L (₹122 → ₹102 L) / Cr Voluntary Donations Income ₹20.00 L (₹180 → ₹200 L). Accounting Surplus rises ₹20 → ₹40 L (Draft BS stays ₹240 L!).',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Community Kitchen Cash Vouchers Register (> ₹10,000/day Violations)',
    category: 'Application Vouching',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Disallowed Application #1 (₹8.00 L): 16 bearer/cash payments of ₹50,000 each paid on separate days to rice/grocery dealers in excess of ₹10,000/person/day — disallowed as tax application under Expl. 3 to Sec. 11(1) read with Sec. 40A(3) (while remaining genuine accounting expenditure inside ₹160.00 L!).',
    summary:
      'Schedule of cash payments exceeding ₹10,000 per person per day found inside Community Kitchen & Free Medicines (₹42.00 L).',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'voucher', label: 'Voucher Batch', type: 'text', align: 'left' },
      { key: 'payee', label: 'Vendor / Description', type: 'text', align: 'left' },
      { key: 'mode', label: 'Payment Mode', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { voucher: 'CK-101 to CK-109', payee: 'Annapurna Rice Traders (9 × ₹50,000)', mode: 'CASH (> ₹10k/day!)', amount: 4.5 },
      { voucher: 'CK-110 to CK-116', payee: 'Kisan Edible Oils (7 × ₹50,000)', mode: 'CASH (> ₹10k/day!)', amount: 3.5 },
      { voucher: 'CK-TOTAL', payee: 'Total Cash > ₹10,000 Limit', mode: 'DISALLOWED FOR SEC. 11', amount: 8.0 },
    ],
    footnote:
      'Note: Accounting expense stays in I&E Account (goods were received for kitchen), BUT ₹8.00 L is DISALLOWED as Application of Income under Sec. 11(1) Expl. 3 r.w.s. 40A(3)! Disclose in Form 10BB!',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Grant Voucher — ₹6.00 L Corpus Donation Paid to Asha Health Trust',
    category: 'Inter-Trust Grants',
    date: '2026-01-19',
    kind: 'document',
    issuer: 'Asha Health Trust — Donation Receipt & Covering Letter',
    referenceNo: 'AHT-CRP-2026-14',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Disallowed Application #2 (₹6.00 L): Receipt explicitly marks the ₹6.00 L NEFT grant (inside ₹26.00 L Admin/Grants) as a "CORPUS DONATION" to Asha Health Trust. Under Explanation 2 to Sec. 11(1), donations made to another trust specifically towards its Corpus are 100% DISALLOWED as application of income!',
    summary:
      'NEFT receipt confirming ₹6.00 L paid by Seva Jyoti was specifically earmarked toward the recipient trust’s Corpus Fund.',
    sections: [
      {
        heading: 'Receipt Confirmation (Disallowed Application)',
        paragraphs: [
          '"Received with thanks ₹6,00,000 (₹6.00 Lakhs) via NEFT from Seva Jyoti Public Charitable Trust expressly towards the CORPUS FUND of Asha Health Trust (Reg. Sec. 12AB)."',
          'Audit note: While legitimate accounting outflow (inside ₹26.00 L Admin/Grants), Expl. 2 to Sec. 11(1) bars claiming Corpus donations to another trust as application of income!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Sec. 11(1)(d) & Expl. 2 / Expl. 3 Application Disallowance Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Charitable Trust Technical Desk',
    referenceNo: 'SJT-LAW-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory backing for all three Stage 2 adjustments: (1) Sec. 11(1)(d) written corpus direction rule; (2) Expl. 2 Corpus grant to another trust = 100% disallowed; (3) Expl. 3 r.w.s. 40A(3) cash > ₹10,000/day = disallowed for tax application.',
    summary:
      'Tax reference distinguishing Accounting Expenses from Allowable Application of Income under Sec. 11.',
    sections: [
      {
        heading: 'Key Sec. 11 Disallowance Rules',
        paragraphs: [
          '• Undirected Corpus (Sec. 11(1)(d)): No written donor direction → taxable voluntary income (reduces Corpus, raises Income denominator!).',
          '• Corpus Donation to Another Trust (Expl. 2 to Sec. 11(1)): 100% NOT treated as application of income (also note non-corpus inter-trust grants face 85% cap under Finance Act 2023).',
          '• Cash Payments > ₹10,000 (Expl. 3 to Sec. 11(1) r.w.s. 40A(3)): Disallowed as application of income.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Generic Free Medicines Purchase — NEFT Paid (₹10.00 Lakhs)',
    category: 'Valid Application Sample',
    date: '2026-02-26',
    kind: 'document',
    issuer: 'Sahyadri Pharma Distributors — Tax Invoice & NEFT Receipt',
    referenceNo: 'SJT-MED-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean comparator: ₹10.00 L free medicines for rural clinics purchased from an unrelated vendor via NEFT (inside ₹42.00 L Kitchen/Medicines) with valid delivery challan — 100% valid tax application.',
    summary: 'Clean NEFT-paid invoice for generic medicines distributed free at rural camps.',
    sections: [
      {
        heading: 'Valid Application Evidence',
        paragraphs: [
          'Tax invoice for ₹10.00 Lakhs paid electronically via NEFT, supported by camp pharmacist distribution register. Allowable in full.',
        ],
      },
    ],
  },
];
