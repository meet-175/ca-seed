import type { CaseExhibit } from '../types';

export const ENT_SOCIETY_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Quorum Defect & Bye-Law 10 Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'NCL-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: because 19 Jan 2026 lacked 5/9 quorum (4/9 present) and Bye-Law 10 bars invoice splitting above ₹0.50 L / ₹2.00 L, Stage 2 audits all large Festival/Admin expenses alongside Membership Fees & State Arts Grants.',
    summary:
      'Summary of Stage 1 findings driving 100% expense-approval, fee, and grant verification.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Bye-Law 10 Caps: Secretary ≤ ₹0.50 L; Joint ≤ ₹2.00 L; Committee > ₹2.00 L (quorum 5/9). 14 Nov 2025 & 19 Jan 2026 meetings were INVALID (4/9).',
          'Stage 2 tests: (1) Annual Membership Fees (₹56.00 L); (2) State Arts Grants (₹64.00 L); (3) All Festival (₹52 L) & Admin/Repairs (₹32 L) items > ₹0.50 L or split invoices!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Festival & Repairs Expense Authorisation Audit (Bye-Law 10 Exceptions)',
    category: 'Expense Approvals (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE TWIST (₹14.50 Lakhs Expenses Without Valid Committee Approval!): (1) ₹6.50 L BeatWave Audio sound/lighting contract split by Hon. Secretary into 14 consecutive sub-₹0.50 L bills to evade Committee approval; (2) ₹5.00 L Heritage Festival Catering approved ONLY at the INVALID 19 Jan 2026 meeting (4/9 < 5/9 quorum from Stage 1!); (3) ₹3.00 L Reading Hall Painting signed solely by Hon. Secretary with zero quotes or Committee resolution!',
    summary:
      'Detailed vouching schedule revealing ₹14.50 L of expenditure lacking valid Managing Committee approval.',
    unitNote: 'Amounts in ₹ Lakhs. All services were physically rendered (stay inside I&E Expenses pending AGM ratification).',
    columns: [
      { key: 'item', label: 'Expense / Vendor', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'approval', label: 'Approval Cited', type: 'text', align: 'left' },
      { key: 'finding', label: 'Bye-Law 10 Verdict', type: 'text', align: 'left' },
    ],
    rows: [
      { item: 'BeatWave Audio (Stage Sound & Lighting)', amount: 6.5, approval: '14 bills × ₹0.46 L (Secretary!)', finding: 'SPLIT-INVOICE EVASION — UNAUTHORISED!' },
      { item: 'SpiceCraft Caterers (Heritage Festival)', amount: 5.0, approval: '19 Jan 2026 Meeting (4/9!)', finding: 'NO QUORUM (< 5/9) — INVALID!' },
      { item: 'ColorCoat Painters (Reading Hall)', amount: 3.0, approval: 'Secretary Alone (No Quotes)', finding: 'EXCEEDS ₹0.50 L CAP — UNAUTHORISED!' },
      { item: 'TOTAL WITHOUT VALID COMMITTEE APPROVAL', amount: 14.5, approval: '—', finding: 'ULTRA VIRES / BYE-LAW 10 BREACH!' },
    ],
    footnote:
      'All ₹14.50 L services were genuinely rendered (stay in ₹120 L Draft Expenses so BS remains reconciled), BUT require transparent disclosure in Committee Letter & Report plus AGM ratification! Note: splitting BeatWave Audio into 14 bills clearly reveals deliberate threshold evasion.',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'State Arts & Culture Department — Grant Sanction Letter (₹8.00 L Restricted!)',
    category: 'Grants & Restricted Funds',
    date: '2026-02-04',
    kind: 'document',
    issuer: 'Directorate of Arts & Culture — Grant Sanction Order',
    referenceNo: 'DAC-GRT-2026-88',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B (Unspent Restricted Grant Wrongly in Income!): Inside the ₹64.00 L State Arts Grants booked as Revenue Income, ₹8.00 Lakhs (Phase-2 Archive Digitisation Grant, received Feb 2026) carries an explicit UNSPENT PROJECT RESTRICTION (zero spend incurred by 31 Mar 2026; refundable if unused!). Under Bye-Law 16 & AS 12 principles, MUST move OUT of Revenue Income into Restricted Archive Digitisation Fund (Income ₹150 → ₹142.00 L; Restricted Fund ₹36.00 L → ₹44.00 L)!',
    summary:
      'Sanction letter proving ₹8.00 L of the ₹64.00 L State Grants is an unspent restricted project grant for Phase-2 Archive Digitisation.',
    sections: [
      {
        heading: 'Sanction Order Extract — Condition #4 (Ring-Fenced Restriction)',
        paragraphs: [
          '"Phase-2 Heritage Archive Digitisation Grant of ₹8.00 Lakhs released on 10 Feb 2026 strictly for FY 2026–27 manuscript scanning. Unspent balance MUST be held in a dedicated Restricted Fund FD and refunded if not utilised by 31 March 2027."',
          'Verification: ₹0.00 spent up to 31 March 2026; wrongly credited to Revenue Grants Income (₹64.00 L → ₹56.00 L). Reclassify ₹8.00 L to Restricted Archive Fund (₹36.00 L → ₹44.00 L → tested in Stage 3!).',
        ],
      },
    ],
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Annual Membership Fee Roll Reconciliation (FY 2025–26)',
    category: 'Revenue Verification',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean revenue verification: proves all 1,120 paid annual members × ₹5,000 subscription = ₹56.00 Lakhs exactly matching the Draft TB credit, with zero unexplained variance — allowing audit focus to remain on the ₹14.50 L unapproved spend and ₹8.00 L restricted grant.',
    summary:
      'Member subscription roll tying 1,120 active renewals to ₹56.00 L Membership Fees Income.',
    unitNote: 'Standard annual fee = ₹5,000 per member.',
    columns: [
      { key: 'tier', label: 'Membership Category', type: 'text', align: 'left' },
      { key: 'count', label: 'Members', type: 'number', align: 'right' },
      { key: 'rate', label: 'Fee (₹)', type: 'currency', align: 'right' },
      { key: 'total', label: 'Total (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { tier: 'Ordinary Annual Members', count: 920, rate: 5000, total: 46.0 },
      { tier: 'Patron Annual Renewals', count: 200, rate: 5000, total: 10.0 },
      { tier: 'TOTAL MEMBERSHIP FEES (Per TB)', count: 1120, rate: 5000, total: 56.0 },
    ],
    footnote: 'Reconciles 100% to Draft TB credit (₹56.00 L) and numbered digital receipts.',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'AS 12 Grant Accounting & Bye-Law 10/16 Compliance Reference',
    category: 'Standards & Law Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Non-Profit Technical Desk',
    referenceNo: 'SOC-LAW-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the technical foundation for Stage 2: (1) Split-invoicing to stay under ₹0.50 L breaches Bye-Law 10; (2) No-quorum approval (19 Jan) is void; (3) Refundable/restricted unspent grants (₹8.00 L) MUST be shown in Restricted Funds (Balance Sheet), NOT General Revenue Income (AS 12 / NPO Technical Guide).',
    summary:
      'Guidance covering split-invoice evasion, quorum invalidity, and accounting for restricted unspent government grants.',
    sections: [
      {
        heading: 'Authorisation & Restricted Grant Principles',
        paragraphs: [
          '• Split-Invoice Evasion: Multiple bills issued to the same vendor for one project/event must be aggregated against Bye-Law 10 ceilings (₹0.50 L / ₹2.00 L / ₹10.00 L).',
          '• Unspent Restricted Grant (AS 12 / ICAI NPO Guide): Unspent conditional grants refundable upon non-utilisation cannot inflate General Surplus — transfer to Restricted Fund on Balance Sheet!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Library Book-Binding & Preservation Bill (₹1.80 Lakhs — Joint Approved)',
    category: 'Valid Expenditure Sample',
    date: '2026-01-28',
    kind: 'document',
    issuer: 'Deccan Bindery Works — GST Invoice',
    referenceNo: 'NCL-LIB-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹1.80 L invoice jointly signed by Hon. Secretary AND Treasurer (within ₹2.00 L Bye-Law 10 cap!) and paid digitally with valid goods-receipt note.',
    summary: 'Clean library book-binding bill properly approved jointly by Secretary & Treasurer.',
    sections: [
      {
        heading: 'Clean Authorised Expense',
        paragraphs: [
          'Tax invoice for ₹1.80 Lakhs signed jointly by Hon. Secretary & Hon. Treasurer (within ₹2.00 L limit). Paid via NEFT.',
        ],
      },
    ],
  },
];
