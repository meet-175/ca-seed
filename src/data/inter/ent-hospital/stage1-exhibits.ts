import type { CaseExhibit } from '../types';

export const ENT_HOSPITAL_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Hospital Registration, CEA Licence & Governance Charter',
    category: 'Registration & Compliance',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Narmada Multispeciality Hospital Pvt. Ltd. — Admin File',
    referenceNo: 'NMH-REG-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms 120-bed private hospital incorporation (CIN U72900MH2021PTC0DEMO), Clinical Establishments registration, pharmacy drug licence, and empanelment with 9 TPAs/insurers — establishing audit scope across billing, pharmacy, TPA receivables, PPE, and consultant doctors.',
    summary:
      'Company incorporation, Clinical Establishment registration, pharmacy licence, and TPA empanelment summary.',
    sections: [
      {
        heading: 'Hospital Profile (FY 2025–26)',
        paragraphs: [
          'Narmada Multispeciality Hospital Pvt. Ltd. operates 120 inpatient beds, 18 ICU beds, 24×7 pharmacy, diagnostic MRI/CT wing, and empanelments with 9 TPAs & corporate insurers (FY 2025–26 ended 31 March 2026).',
          'Regulated under Companies Act 2013, Clinical Establishments Act & State Rules, Drugs & Cosmetics Act 1940, GST healthcare room-rent notifications, and Sec. 194J TDS.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance as on 31 March 2026 (₹1,800.00 L Balanced)',
    category: 'Draft Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Baseline balanced Trial Balance (Dr. = Cr. = ₹1,800.00 L exact) establishing Draft Income ₹570.00 L (₹420 IP + ₹150 Pharmacy/OPD), Draft Expenses ₹450.00 L (₹215 Doctors + ₹165 Staff/OpEx + ₹70 Pharm. Purchases), Draft Profit ₹120.00 L, and Draft BS Assets ₹1,350.00 L.',
    summary:
      'Unadjusted year-end Trial Balance totalling ₹1,800.00 Lakhs Dr. = Cr., yielding Draft Profit ₹120.00 L and Assets ₹1,350.00 L.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Medical Equipment & Building (Net PPE)', drAmt: 920.0, crHead: 'Paid-up Share Capital', crAmt: 400.0 },
      { drHead: 'Pharmacy & Consumables Stock (Book)', drAmt: 90.0, crHead: 'Reserves & Surplus (Open)', crAmt: 260.0 },
      { drHead: 'TPA & Corporate Receivables (Gross)', drAmt: 210.0, crHead: 'Term Loans (Equipment)', crAmt: 480.0 },
      { drHead: 'Cash & Bank Balances', drAmt: 130.0, crHead: 'Trade Payables & Pt. Advances', crAmt: 90.0 },
      { drHead: 'Doctor Payments & Visiting Fees', drAmt: 215.0, crHead: 'In-Patient & Procedure Revenue', crAmt: 420.0 },
      { drHead: 'Staff/OpEx (₹165) + Pharm. Cons. (₹70)', drAmt: 235.0, crHead: 'Pharmacy & OPD Sales Revenue', crAmt: 150.0 },
      { drHead: 'TOTAL DRAFT DEBITS', drAmt: 1800.0, crHead: 'TOTAL DRAFT CREDITS', crAmt: 1800.0 },
    ],
    footnote:
      'Draft Profit = ₹570.00 L (₹420 + ₹150) − ₹450.00 L (₹215 + ₹165 + ₹70) = ₹120.00 L! Draft BS Assets = ₹920 + ₹90 + ₹210 + ₹130 = ₹1,350.00 L!',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'HIS Billing System Access Log — Shared "Re-Open Discharged Folio" Privilege!',
    category: 'IT Control Defect (Core Twist Seed)',
    date: '2026-04-03',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (AND unlocks Stages 2 & 4 Core Twist!): Generic login `BILL_ADMIN` shared by 3 billing staff carries unrestricted permission to re-open ALREADY DISCHARGED patient folios and add room/ventilator/package lines 4–14 days AFTER patient discharge with ZERO user-level audit log!',
    summary:
      'Hospital Information System (HIS) role matrix exposing shared generic login with post-discharge edit privileges.',
    unitNote: 'Sample HIS Role Extract — March 2026.',
    columns: [
      { key: 'roleId', label: 'HIS User ID', type: 'text', align: 'left' },
      { key: 'holders', label: 'Users Sharing ID', type: 'text', align: 'left' },
      { key: 'privilege', label: 'Key Privilege', type: 'text', align: 'left' },
      { key: 'risk', label: 'Control Rating', type: 'text', align: 'left' },
    ],
    rows: [
      { roleId: 'BILL_ADMIN', holders: '3 billing staff + Head', privilege: 'Re-open & edit discharged bills!', risk: 'CRITICAL (No log!)' },
      { roleId: 'PHARM_ISSUE', holders: 'Pharmacy desk', privilege: 'Manual ward indent w/o batch lock', risk: 'HIGH (Expiry risk)' },
      { roleId: 'NURSE_CHART', holders: 'Individual Nurse IDs', privilege: 'Read-only post-discharge', risk: 'EFFECTIVE' },
    ],
    footnote:
      'CRITICAL LINK: Because `BILL_ADMIN` re-opens discharged bills with NO Nursing Chart link, Stage 2 MUST vouch every post-discharge folio modification for unsupported revenue & inflated TPA bills!',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Preliminary Hospital Walk-Through Risk Notes (Pharmacy, PPE & Doctors)',
    category: 'Risk Assessment Memo',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Audit Team — Walk-Through Note',
    referenceNo: 'NMH-WT-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Flags three operational risks setting Stages 2–3 scope: (1) High-value ICU pharmacy stock lacks expiry-block barcode lock; (2) MRI chiller/coil maintenance invoices were routed directly into the PPE register; (3) March visiting-doctor fee-sharing bills sit awaiting MD signature!',
    summary:
      'Walk-through observations flagging pharmacy batch controls, MRI repair capitalisation, and unpaid March doctor bills.',
    sections: [
      {
        heading: 'Three Carry-Over Risk Indicators',
        paragraphs: [
          '• Pharmacy & Consumables (→ Stage 2): Expired injectable boxes spotted in open ICU crash-cart cabinets; stock register unadjusted for ward shrinkage.',
          '• TPA Receivables & Equipment (→ Stage 3): ₹210.00 L TPA book holds several claims >180 days with unposted insurer deductions; MRI coil repairs booked directly inside PPE ₹920.00 L!',
          '• Consultant Doctors (→ Stage 3): March visiting cardiologist & radiologist fee-sharing invoices held unpaid for April cheque run — check accrual & Sec. 194J TDS!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Legal & Accounting Standards Reference — Hospital Audits',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Healthcare Sector Desk',
    referenceNo: 'HLTH-REF-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Outlines governing healthcare statutes and accounting rules: Clinical Establishments Act, GST >₹5,000/day non-ICU room rent, Sec. 194J TDS on consultant fees, AS 9 (cut-off at discharge/service), AS 2 (expired stock), AS 10 (repairs vs capex), and SA 265 Internal Control Letter.',
    summary:
      'Technical reference sheet listing healthcare regulations, GST/TDS alerts, and accounting standards.',
    sections: [
      {
        heading: 'Key Healthcare Audit Standards',
        paragraphs: [
          '• Revenue & Cut-Off (AS 9): Inpatient revenue stops when clinical care ends (discharge)! Post-discharge add-ons lacking doctor/nursing support violate AS 9 & SA 240.',
          '• Inventory (AS 2) & PPE (AS 10): Expired medicines have zero NRV; routine repairs & AMC are expenses, never capitalised.',
          '• Statutory & TDS: Check Clinical Establishment Reg., GST non-ICU room rent >₹5,000/day, and Sec. 194J TDS on visiting doctors.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Linen & Hospital Laundry Vendor Invoice — March 2026 (₹2.10 L — Verified)',
    category: 'Routine Operating Expense',
    date: '2026-03-29',
    kind: 'document',
    issuer: 'CleanCare Industrial Laundry — Tax Invoice #CC-504',
    referenceNo: 'NMH-LND-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹2.10 L routine March bed-linen laundry contract paid cleanly via NEFT with GST & weight logs verified inside ₹165.00 L OpEx.',
    summary: 'Clean monthly laundry service invoice reconciled to housekeeping weight logs.',
    sections: [
      {
        heading: 'Clean Housekeeping Invoice',
        paragraphs: ['March 2026 hospital linen laundry = ₹2.10 L; weight slips, TDS (194C), and bank UTR verified.'],
      },
    ],
  },
];
