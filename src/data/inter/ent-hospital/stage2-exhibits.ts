import type { CaseExhibit } from '../types';

export const ENT_HOSPITAL_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — `BILL_ADMIN` Edits & Pharmacy Count',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'NMH-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct link from Stage 1: converts the shared `BILL_ADMIN` IT defect into targeted 100% vouching of post-discharge folio edits, plus physical verification of the ₹90.00 L pharmacy & consumables yard/store.',
    summary:
      'Stage 1 bridge launching Stage 2 post-discharge billing vouching and physical pharmacy verification.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Profit = ₹120.00 L; Draft In-Patient Revenue = ₹420.00 L; Draft TPA Receivables = ₹210.00 L; Book Pharmacy Stock = ₹90.00 L.',
          'Stage 2 executes: (1) Full extraction of patient folios modified after Nursing Discharge timestamp using `BILL_ADMIN`; (2) Physical pharmacy count & batch-expiry check inside ICU and Central Store.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Billing-After-Discharge Forensic Trace — ₹18.00 L Unsupported Revenue!',
    category: 'Billing After Discharge (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A (CORE TWIST — Billing After Discharge!): Using `BILL_ADMIN`, staff re-opened 14 discharged TPA/corporate patient folios 4–14 days AFTER Nursing Discharge clearance and posted ₹18.00 L of fictitious room-rent, ventilator & package add-ons with ZERO clinical chart support! Reversing ₹18.00 L cuts In-Patient Revenue ₹420 → ₹402 L and TPA Receivables ₹210 → ₹192 L (pre-S3)!',
    summary:
      'Forensic extract proving ₹18.00 L of manual charges added 4–14 days AFTER patient discharge clearance.',
    unitNote: 'Amounts in ₹ Lakhs — cross-checked against locked `NURSE_CHART` discharge timestamps.',
    columns: [
      { key: 'batch', label: 'Post-Discharge Edit Batch', type: 'text', align: 'left' },
      { key: 'lag', label: 'Days After Discharge', type: 'text', align: 'left' },
      { key: 'chart', label: 'Nursing Chart Match?', type: 'text', align: 'left' },
      { key: 'amt', label: 'Added (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { batch: '6 ICU Folios — Extra Ventilator & Bed Days', lag: '4–9 days post', chart: 'NONE (Discharged!)', amt: 8.5 },
      { batch: '5 Surgical Folios — Manual Implant Add-ons', lag: '6–14 days post', chart: 'NONE (No OT log!)', amt: 6.0 },
      { batch: '3 Package Folios — Duplicate Dressing Fees', lag: '5–11 days post', chart: 'NONE (Zero order!)', amt: 3.5 },
      { batch: 'TOTAL BILLING AFTER DISCHARGE', lag: 'All via BILL_ADMIN!', chart: 'UNSUPPORTED (SA 240!)', amt: 18.0 },
    ],
    footnote:
      'Journal Entry: Dr. In-Patient Revenue ₹18.00 L / Cr. TPA & Corporate Receivables ₹18.00 L! (True In-Patient Revenue = ₹402.00 L; TPA pre-S3 = ₹192.00 L!) Watch Stage 3 for ₹24.00 L SEPARATE disallowed TPA claims >180 days!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Pharmacy Physical Count — ₹11.00 L Expired Drugs & Ward Pilferage!',
    category: 'Pharmacy Inventory (AS 2)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Physical verification of the Central Pharmacy & ICU crash carts finds ₹7.50 L expired injectables/consumables (zero NRV!) + ₹3.50 L unrecorded ward pilferage/shrinkage = ₹11.00 L loss! Adjusted Pharmacy Stock drops ₹90.00 → ₹79.00 L!',
    summary:
      'Physical pharmacy count schedule writing off ₹11.00 L expired stock and ICU pilferage from ₹90.00 L book value.',
    unitNote: 'Amounts in ₹ Lakhs (31 March 2026 physical stock-take).',
    columns: [
      { key: 'cat', label: 'Pharmacy / Ward Category', type: 'text', align: 'left' },
      { key: 'status', label: 'Condition / Issue', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'loss', label: 'Loss (₹ L)', type: 'currency', align: 'right' },
      { key: 'adj', label: 'Usable (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { cat: 'Critical-Care Injectables & Sera', status: 'Expired (Oct 25–Feb 26)', book: 24.0, loss: 7.5, adj: 16.5 },
      { cat: 'ICU Crash-Cart / Schedule-H Vials', status: 'Physical shortage (pilferage)', book: 19.0, loss: 3.5, adj: 15.5 },
      { cat: 'Oral Drugs, Syringes & Disposables', status: 'Valid expiry & intact', book: 47.0, loss: 0.0, adj: 47.0 },
      { cat: 'TOTAL PHARMACY & CONSUMABLES', status: 'No batch-expiry lock!', book: 90.0, loss: 11.0, adj: 79.0 },
    ],
    footnote:
      'Journal Entry: Dr. Pharmacy Expiry & Shrinkage Loss ₹11.00 L / Cr. Pharmacy & Consumables Stock ₹11.00 L → Adjusted Stock = ₹79.00 L! Running Profit pre-S3 = ₹120 − ₹18 − ₹11 = ₹91.00 L!',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Preliminary TPA Rejection Alert — Unposted Insurer Deductions >180 Days',
    category: 'Trigger to Stage 3 (TPA Clue)',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Billing Desk Cross-Check',
    referenceNo: 'NMH-TPA-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Links Stage 2 into Stage 3: SEPARATELY from the ₹18.00 L post-discharge bills just reversed, the TPA portal inbox shows ₹24.00 L of OLD (>180 days) insurer-rejected claims still sitting unprovided inside TPA Receivables!',
    summary:
      'Cross-check flagging ₹24.00 L of separate insurer-rejected claims (>180 days) to confirm in Stage 3.',
    sections: [
      {
        heading: 'Carry-Over Scope to Stage 3',
        paragraphs: [
          'TPA Receivables pre-S3 = ₹192.00 L (₹210.00 − ₹18.00 L post-discharge reversal).',
          'Insurer emails reveal significant >180-day disallowed claims (pre-existing exclusion, missing pre-auth, tariff caps). Stage 3 MUST obtain SA 505 TPA reconciliations plus verify MRI repairs & March doctor accruals!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'AS 9 (Revenue Cut-Off), AS 2 (Expired Drugs) & Bio-Medical Disposal',
    category: 'Accounting Standard Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Technical Desk',
    referenceNo: 'AS9-AS2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms that unsupported post-discharge add-ons violate AS 9 & SA 240, expired medicines carry zero NRV under AS 2 and must be destroyed per Bio-Medical Waste Rules, and shortages require immediate write-off + custody investigation.',
    summary:
      'Technical summary of AS 9 hospital cut-off, AS 2 inventory valuation, and bio-medical waste disposal.',
    sections: [
      {
        heading: 'Core Standards',
        paragraphs: [
          '• AS 9 Cut-Off: Revenue cannot exceed clinically delivered services documented on signed nursing/doctor charts.',
          '• AS 2 & Drugs Act: Expired drugs MUST be written off to zero NRV, segregated, and disposed under Bio-Medical Waste Management Rules.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Regular OPD Cash Consultation & Pharmacy Receipts (₹3.80 L — Verified)',
    category: 'Valid Revenue Sample',
    date: '2026-03-21',
    kind: 'document',
    issuer: 'OPD Counter Batch #OPD-2103',
    referenceNo: 'NMH-OPD-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹3.80 L standard walk-in OPD consultations & retail pharmacy cash bills matching individual cashier IDs, prescriptions, and bank deposit slips.',
    summary: 'Clean OPD cash receipts and retail pharmacy bills verified to prescriptions and bank deposits.',
    sections: [
      {
        heading: 'Verified OPD Batch',
        paragraphs: ['140 walk-in consultations & pharmacy bills totalling ₹3.80 L; signed prescriptions & bank deposit slip verified.'],
      },
    ],
  },
];
