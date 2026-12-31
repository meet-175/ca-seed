import type { CaseExhibit } from '../types';

export const ENT_SCHOOL_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Stage 1 Carried-Over Governance & Cut-Off Triggers',
    category: 'Carried-Over Evidence',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stage 1 → Stage 2)',
    referenceNo: 'NHP-CF-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stage 1’s two live red flags directly into Stage 2 vouching: (1) Single-signature ₹6.00 L retainer to trustee’s spouse Mrs. Sunita Deshpande inside ₹108.00 L Payroll; (2) FY 2026–27 Term-1 fee collection notice (18 Feb – 31 Mar 2026) threatening cut-off distortion inside ₹178.00 L Draft Fee Income.',
    summary:
      'Carry-forward summary from Stage 1 directing sequential fee-receipt and payroll audit procedures.',
    sections: [
      {
        heading: 'Verified Inputs Entering Stage 2',
        paragraphs: [
          '1. Draft Income & Surplus: Fee Income ₹178.00 L + Grants/Donations ₹40.00 L = ₹218.00 L | Draft Exp ₹166.00 L (Payroll ₹108 + OpEx ₹46 + Scholarships ₹12) | Draft Surplus = ₹52.00 L.',
          '2. Stage 1 Triggers: Test sequential fee receipts RCP-1001..1840 (EX-04 circular!) and verify Mrs. Sunita Deshpande’s ₹6.00 L retainer inside Payroll (EX-03 single signature!).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Sequential ERP Fee Receipt Register (RCP-1001 to RCP-1840 — ₹178.00 L)',
    category: 'Fee Sequence Audit',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2 (CORE TWIST — Advance Fees Treated as Income!): Receipts RCP-1601 to RCP-1840 (18 Feb – 31 Mar 2026) totalling ₹24.00 Lakhs are FY 2026–27 Term-1 ADVANCE tuition fees wrongly booked into FY 2025–26 Fee Income! True FY 2025–26 Fee Income = ₹178.00 − ₹24.00 = ₹154.00 Lakhs (₹24.00 L deferred to Current Liability!). PLUS 4 cash-slip receipts (RCP-1412..1415, ₹4.00 L) show mandatory "Admission Development Donation" above published fee schedule — flagging illegal CAPITATION fee risk inside ₹154.00 L!',
    summary:
      'Complete sequential reconciliation of all 840 issued school fee receipts totalling ₹178.00 Lakhs.',
    unitNote: 'Amounts in ₹ Lakhs. All 840 sequential receipt numbers checked for period cut-off, cancellations & narration.',
    columns: [
      { key: 'range', label: 'Receipt Range (ERP)', type: 'text', align: 'left' },
      { key: 'dates', label: 'Issue Period', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'finding', label: 'Audit Verification Result', type: 'text', align: 'left' },
    ],
    rows: [
      { range: 'RCP-1001 to RCP-1411', dates: 'Apr 2025 – Jan 2026', amount: 118.0, finding: 'Genuine FY 2025–26 Tuition/Term Fees' },
      { range: 'RCP-1412 to RCP-1415', dates: '12–14 Jan 2026', amount: 4.0, finding: 'CASH "Admission Donation" — CAPITATION RISK!' },
      { range: 'RCP-1416 to RCP-1600', dates: '15 Jan – 17 Feb 2026', amount: 32.0, finding: 'Genuine FY 2025–26 Q4 Fees' },
      { range: 'RCP-1601 to RCP-1840', dates: '18 Feb – 31 Mar 2026', amount: 24.0, finding: 'ADVANCE FY 2026–27 Term-1 Fees (DEFER!)' },
    ],
    footnote:
      'Draft Total = ₹178.00 L. Remove ₹24.00 L Advance Fees (Dr Fee Income / Cr Advance Fees Liability) → Adjusted FY 2025–26 Fee Income = ₹154.00 L (includes ₹4.00 L Capitation regulatory breach flagged!).',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Teaching & Admin Staff Payroll Register (₹108.00 L) & Attendance Audit',
    category: 'Payroll Verification',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'HR Biometric Log & Salary Bank Scroll — Nalanda Horizon',
    referenceNo: 'NHP-PAY-S2-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Following Stage 1’s EX-03 alert, biometric attendance logs and appointment files confirm ₹102.00 L was paid to 34 active teachers & admin staff (100% matched to biometric punch-in, Form 16, PF & bank transfers). ONLY Mrs. Sunita Deshpande (₹6.00 L "Academic Advisor" — Trustee’s spouse) has ZERO biometric punches, ZERO classes taught, ZERO advisory reports, and NO Board resolution! Reclassify ₹6.00 L to Recoverable from Trustee (Sec. 13(1)(c)) → Verified Charitable Payroll = ₹102.00 L!',
    summary:
      'Biometric attendance & salary-bank reconciliation of 35 staff records totalling ₹108.00 Lakhs.',
    sections: [
      {
        heading: 'Payroll Audit Results (35 Employees — ₹108.00 Lakhs)',
        paragraphs: [
          '• 34 Full-Time Teachers, Lab Assistants & Office Staff: ₹102.00 Lakhs — Appointment letters, biometric logs (avg 94% attendance), bank NEFT scroll, PF & TDS fully reconciled. VALID charitable payroll.',
          '• 1 Record — Mrs. Sunita Deshpande ("Academic Advisor", Trustee Rajeshwar Deshpande’s spouse): ₹6.00 Lakhs — ZERO biometric entries, zero timetable classes, zero advisory deliverables, single-signature approval ONLY! Violates Trust Deed Clauses 9/12 & Sec. 13(1)(c)/(3).',
          'Adjustment: Dr Recoverable from Trustee ₹6.00 L / Cr Staff Payroll ₹6.00 L → Verified Payroll = ₹102.00 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Trustee Email — Defending Advance Fees & Spouse Retainer',
    category: 'Client Correspondence',
    date: '2026-04-06',
    kind: 'email',
    subject: 'RE: Advance Term-1 Fees (₹24 L) & Sunita Deshpande Retainer (₹6 L)',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents the Trustee’s pushback defending BOTH errors: (a) refusing to defer ₹24.00 L advance FY 2026–27 Term-1 fees because "we want higher reported income to impress donors," and (b) insisting ₹6.00 L paid to his spouse counts as charitable teaching payroll despite zero attendance logs or Board approval!',
    summary:
      'Email from Managing Trustee resisting deferral of ₹24.00 L advance fees and disallowance of his spouse’s ₹6.00 L retainer.',
    thread: [
      {
        id: 'em-01',
        from: 'Rajeshwar Deshpande <trustee@nalandahorizon.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '06 Apr 2026 · 11:05 AM',
        body: [
          'Keep the ₹24.00 L Term-1 fees in FY 2025–26 income — parents already paid it in March and higher income makes the school look bigger to donors!',
          'And Sunita helps me discuss school matters at home every Sunday — leave her ₹6.00 L inside Staff Payroll and ignore those 4 tiny cash slips (RCP-1412..1415)!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Revenue Cut-Off, Capitation Ban & Sec. 13(1)(c) Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Education Law Desk',
    referenceNo: 'IT-SCH-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Sets out exact Stage 2 criteria: (1) Advance tuition fees for the next academic year represent unearned Current Liability (NEVER current-year income — distorting the Stage 4 85% Application Test!); (2) Collecting mandatory cash "Admission Development Donations" above published fee schedules breaches CBSE / State capitation bans; (3) Unjustified spouse payouts violate Sec. 13(1)(c)/(3).',
    summary:
      'Reference note on advance-fee deferral, prohibition on capitation fees, and disallowance of unjustified trustee-relative payments.',
    sections: [
      {
        heading: '1. Advance Fees Cut-Off (AS 9 / Matching Concept)',
        paragraphs: [
          'Tuition fees collected before 31 March for academic sessions starting 01 April MUST be deferred to "Advance Fees Received" (Current Liability). Leaving ₹24.00 L in current income falsely inflates Surplus AND artificially inflates the Stage 4 85% Application denominator!',
        ],
      },
      {
        heading: '2. Capitation Fees & Sec. 13(1)(c) Specified-Person Payouts',
        paragraphs: [
          'Mandatory admission-linked cash donations (₹4.00 L, RCP-1412..1415) breach CBSE Affiliation Bye-Laws & State Prohibition of Capitation Fee Acts — exposing the Trust to refund orders and loss of affiliation/exemption! Unverified spouse salary (₹6.00 L) is excluded from charitable application and attracts Sec. 13(1)(c) / 115BBI tax risk.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Annual Examination Answer-Booklet Printing Invoice (₹0.95 Lakhs)',
    category: 'Routine Academic Expense',
    date: '2026-03-10',
    kind: 'document',
    issuer: 'Pune Academic Press',
    referenceNo: 'NHP-EXP-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.95 L invoice for printing FY 2025–26 annual exam answer booklets was dual-approved, GST-invoiced, and paid via NEFT (inside ₹46.00 L OpEx). Zero cut-off or payroll defect.',
    summary: 'Clean vendor invoice for school exam booklet printing.',
    sections: [
      {
        heading: 'Clean Expense Verification',
        paragraphs: [
          'Printing invoice of ₹0.95 Lakhs for annual student exams paid digitally via general bank account with dual-trustee signature. Clean academic cost.',
        ],
      },
    ],
  },
];
