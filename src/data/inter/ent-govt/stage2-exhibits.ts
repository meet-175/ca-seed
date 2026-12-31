import type { CaseExhibit } from '../types';

export const ENT_GOVT_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Sanctions, Propriety & Shift Trace',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'DRI-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: enforces vouching of the ₹32.00 L solo IT sanction, ₹25.00 L Revenue→Capital head shift, and ₹10.00 L 28 March PSU cheque.',
    summary:
      'Stage 1 bridge launching Stage 2 DFPR sanction verification, propriety audit, and head-of-account reclassification.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Revenue Exp = ₹685.00 L (Grant ₹700 L); Draft Capital Exp = ₹505.00 L (Grant ₹500 L).',
          'Stage 2 tests: (1) ₹32.00 L IT Telemetry sanction vs ₹20.00 L DFPR limit; (2) ₹10.00 L 28 Mar PSU advance + luxury SUV/event bills (Propriety!); (3) ₹25.00 L Revenue bills hidden inside Capital Works!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Rural Canal Telemetry IT Upgrade — ₹32.00 L Without Competent Sanction',
    category: 'DFPR Sanction Breach (Core Twist)',
    date: '2026-02-12',
    kind: 'document',
    issuer: 'Directorate Sanction Order #IT-32',
    referenceNo: 'DRI-SAN-32',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A (Core Twist — Expenditure Without Sanction!): Director approved the entire ₹32.00 L IT upgrade alone with ZERO Secretary/Finance Dept. approval — breaching his ₹20.00 L DFPR ceiling by ₹12.00 L!',
    summary:
      'Single ₹32.00 L IT sanction signed solely by the Director without mandatory Finance Department concurrence.',
    sections: [
      {
        heading: 'Unauthorized Sanction Extract (₹32.00 L)',
        paragraphs: [
          'Vendor: Vertex Telemetry Systems. Amount: ₹32.00 Lakhs (already booked in Revenue Salaries/Office/Travel!). Signatory: Director ONLY — Finance Dept. concurrence column marked "To be obtained post-facto."',
          'Statutory Verdict: Breaches State DFPR ₹20.00 L cap & C&AG Sec. 13 — expenditure incurred WITHOUT competent financial sanction!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Propriety & "March-Rush" Audit Findings — ₹18.00 L Irregular Spend!',
    category: 'Propriety & GFR Violation',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Uncovers ₹18.00 Lakhs failing C&AG Sec. 13 Propriety & GFR March-Rush bans — ₹10.00 L parked via a 28 March cheque to a State IT PSU (zero invoice/delivery!) + ₹8.00 L luxury imported SUV refurbishment & VIP inauguration tent!',
    summary:
      'Schedule detailing ₹18.00 L of wasteful propriety breaches and year-end March-Rush grant parking.',
    unitNote: 'Amounts in ₹ Lakhs (already included inside Draft Revenue Exp ₹685.00 L).',
    columns: [
      { key: 'voucher', label: 'Voucher & Date', type: 'text', align: 'left' },
      { key: 'nature', label: 'Irregularity Type', type: 'text', align: 'left' },
      { key: 'rule', label: 'Rule Breached', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { voucher: 'CHQ-9921 (28 Mar 2026) — State IT PSU', nature: 'Parked advance; zero delivery/bill!', rule: 'GFR March-Rush Ban!', amount: 10.0 },
      { voucher: 'VCH-412 (15 Jan 2026) — Luxury SUV + Tent', nature: 'Imported leather seats & VIP gala', rule: 'C&AG Sec. 13 Propriety!', amount: 8.0 },
      { voucher: 'TOTAL PROPRIETY & MARCH-RUSH', nature: 'Non-essential / parked public cash', rule: 'INSPECTION REPORT PARA!', amount: 18.0 },
    ],
    footnote:
      'Classic C&AG exam findings: drawing money before actual requirement (March Rush) violates GFR, and ostentatious luxury spending fails the prudent-person propriety test!',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Re-Appropriation Trace — ₹25.00 L Revenue Parked Inside Capital Works!',
    category: 'Illegal Re-Appropriation (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2C (Core Twist — Expenditure Without Re-Appropriation!): ₹25.00 L of pure Revenue bills (travel ₹11 L + office rent/utilities ₹14 L) were charged to Capital Works (₹505 L) via an internal Director note with zero Finance Dept./Legislative authority! Reclassifying moves Revenue ₹685 → ₹710.00 L (ALREADY ₹10.00 L EXCESS OVER ₹700 L GRANT!) and Capital ₹505 → ₹480.00 L!',
    summary:
      'Forensic voucher trace reversing ₹25.00 L of Revenue bills improperly parked in Capital Works.',
    unitNote: 'Amounts in ₹ Lakhs. Zero net change to Total TB (₹1,400.00 L).',
    columns: [
      { key: 'head', label: 'Head of Account', type: 'text', align: 'left' },
      { key: 'draft', label: 'Draft (₹ L)', type: 'currency', align: 'right' },
      { key: 'adj', label: 'Reclass (₹ L)', type: 'currency', align: 'right' },
      { key: 'trueAmt', label: 'True (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { head: 'Revenue Section (Grant ₹700.00 L)', draft: 685.0, adj: 25.0, trueAmt: 710.0 },
      { head: 'Capital Section (Grant ₹500.00 L)', draft: 505.0, adj: -25.0, trueAmt: 480.0 },
      { head: 'TOTAL EXPENDITURE (Grant ₹1,200 L)', draft: 1190.0, adj: 0.0, trueAmt: 1190.0 },
    ],
    footnote:
      'BREAKTHROUGH: True Revenue Exp = ₹710.00 L — exceeding the ₹700.00 L Revenue Grant by ₹10.00 L (Art. 205 Excess Regularisation triggered!). Watch Stage 3 for ₹45.00 L withheld Capital Works bills!',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'C&AG Propriety Audit, DFPR & Re-Appropriation Standards',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Office of C&AG — Expenditure Audit Desk',
    referenceNo: 'CAG-PROP-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory authority confirming that: (1) solo sanctions > ₹20 L violate DFPR; (2) March-Rush fund parking violates GFR; (3) luxury/ostentatious expenses fail Sec. 13 propriety; and (4) Capital→Revenue misclassifications are unauthorized re-appropriations.',
    summary:
      'Technical reference on propriety audit canons, DFPR sanctions, March-Rush bans, and re-appropriation limits.',
    sections: [
      {
        heading: 'Expenditure Audit Canons',
        paragraphs: [
          '• Prudent Person Test (Propriety): Public funds must be spent with the same vigilance a person of ordinary prudence applies to their own money — zero personal/VIP extravagance!',
          '• No Advance Parking (March Rush): Funds unspent on 31 March MUST surrender/lapse — parking cheques with PSUs without invoices violates GFR!',
          '• Watertight Sections: Misclassifying Revenue bills into Capital hides excess expenditure from the Legislature.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Monthly Staff Salary Bill — Junior Engineers (₹14.20 Lakhs — Verified)',
    category: 'Valid Revenue Sample',
    date: '2026-02-28',
    kind: 'document',
    issuer: 'State Treasury e-Payroll — Bill',
    referenceNo: 'DRI-PAY-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹14.20 L biometric-verified monthly salary bill routed cleanly through State Treasury IFMS against sanctioned posts.',
    summary: 'Clean e-payroll salary bill for sanctioned irrigation engineering staff.',
    sections: [
      {
        heading: 'Clean Treasury Bill',
        paragraphs: ['Paid ₹14.20 Lakhs via Treasury IFMS; biometric attendance & sanctioned post strength verified.'],
      },
    ],
  },
];
