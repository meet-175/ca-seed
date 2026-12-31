import type { CaseExhibit } from '../types';

export const ENT_HOTEL_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — RFID Key-Cards & Bar POS Voids',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'MHP-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct link from Stage 1: converts the shared `FRONTDESK_SUP` and `BAR_POS_VOID` control flaws into independent RFID door-lock reconciliation (vs 18,580 billed PMS nights) and post-dispatch POS KOT void vouching.',
    summary:
      'Stage 1 bridge launching Stage 2 RFID vs PMS room-night reconciliation and F&B/bar void forensics.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Room Revenue = ₹290.00 L (18,580 billed nights); Draft F&B/Bar = ₹160.00 L; Draft Profit = ₹60.00 L.',
          'Stage 2 tests: (1) Full-year read-only RFID door-lock & laundry linen turnaround logs vs PMS billed nights; (2) Every `BAR_POS_VOID` cash KOT cancelled AFTER kitchen/bar dispatch!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'RFID Key-Card vs PMS Reconciliation — 420 Unaccounted Room Nights! (₹21.00 L)',
    category: 'Unaccounted Room Nights (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A (CORE TWIST — Room Nights Unaccounted!): Independent electronic RFID door-lock logs & housekeeping laundry sheets record 19,000 occupied room nights vs only 18,580 billed in PMS = 420 unaccounted nights (240 bogus "Out-of-Order" + 180 unauthorized "Complimentary")! At ₹5,000 avg. night tariff = ₹21.00 L skimmed cash (plus GST exposure @ 12%)!',
    summary:
      'Reconciliation proving 420 occupied room nights bypassed PMS billing (₹21.00 L skimmed cash at ₹5,000/night).',
    unitNote: 'Room Nights FY 2025–26 (Avg. Walk-In Cash Tariff = ₹5,000 / ₹0.05 L per night).',
    columns: [
      { key: 'cat', label: 'Room Night Category', type: 'text', align: 'left' },
      { key: 'nights', label: 'Nights', type: 'number', align: 'right' },
      { key: 'evidence', label: 'Corroborating Log', type: 'text', align: 'left' },
      { key: 'cash', label: 'Cash Est. (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { cat: 'Total RFID Occupied Nights (Verified)', nights: 19000, evidence: 'RFID + Linen Sheets', cash: 0.0 },
      { cat: 'Less: PMS Billed Nights (On-Book)', nights: 18580, evidence: 'Booked ₹290.00 L', cash: 0.0 },
      { cat: 'Gap A — Bogus "Out-of-Order" (OOO)', nights: 240, evidence: 'Used by walk-ins! Zero maint.', cash: 12.0 },
      { cat: 'Gap B — Unauthorized "Complimentary"', nights: 180, evidence: 'Zero GM sign-off!', cash: 9.0 },
      { cat: 'TOTAL UNACCOUNTED ROOM NIGHTS', nights: 420, evidence: 'SKIMMED CASH (SA 240!)', cash: 21.0 },
    ],
    footnote:
      'CRITICAL ACCOUNTING NOTE: Do NOT add ₹21.00 L stolen cash to Bank/Cash on 31 March — it is unrecovered fraud exposure reported under SA 240 & Sec. 143(12)! Also flag potential 12% GST evasion (₹2.52 L).',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'POS Post-Dispatch Cash KOT Void Log — ₹9.00 L Skimmed Bar & F&B!',
    category: 'F&B / Bar Cash Skimming',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: `BAR_POS_VOID` cancelled ₹9.00 L of cash KOT bills (₹5.50 L imported terrace liquor + ₹3.50 L poolside dining) AFTER kitchen/bar prepared and served them — zero manager signature! Combined with ₹21.00 L rooms = ₹30.00 L total fraud exposure! Directly triggers Stage 3’s cellar liquor count!',
    summary:
      'POS audit log detailing ₹9.00 L of cash F&B/liquor bills voided after dispatch via `BAR_POS_VOID`.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26).',
    columns: [
      { key: 'outlet', label: 'POS Outlet', type: 'text', align: 'left' },
      { key: 'reason', label: 'Void Reason Entered', type: 'text', align: 'left' },
      { key: 'approval', label: 'Manager Sign-Off', type: 'text', align: 'left' },
      { key: 'amt', label: 'Voided (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { outlet: 'Terrace Liquor Bar (Imported Spirits)', reason: 'Guest Disputed (served!)', approval: 'NONE — BAR_POS_VOID', amt: 5.5 },
      { outlet: 'Poolside Dining (Walk-In Cash)', reason: 'Duplicate KOT (served!)', approval: 'NONE — BAR_POS_VOID', amt: 3.5 },
      { outlet: 'TOTAL POST-DISPATCH VOIDED CASH', reason: 'Off-book cash skimming!', approval: '₹30 L Fraud w/ Rooms!', amt: 9.0 },
    ],
    footnote:
      'Total Cash-Skimming Fraud = ₹21.00 L (Rooms) + ₹9.00 L (Bar/F&B) = ₹30.00 Lakhs (< ₹1 Cr central-govt ADT-4 threshold → report to Audit Committee / Board under Sec. 143(12)!).',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Housekeeping Tip — Missing Imported Whisky Cases & Torn Linen Store',
    category: 'Trigger to Stage 3',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Stage 2 Field Observation',
    referenceNo: 'MHP-OBS-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Links Stage 2 directly into Stage 3: the ₹5.50 L voided terrace bar liquor bills predict a matching physical shortage in the liquor cellar, while housekeeping confirms basement torn linen & April–May 2026 wedding advances need Stage 3 vouching!',
    summary:
      'Field observation bridging Stage 2 bar voids into Stage 3 liquor cellar count, linen inspection & advance cut-off.',
    sections: [
      {
        heading: 'Carry-Over Scope to Stage 3',
        paragraphs: [
          '1. Count imported liquor cellar & dry-store stocks physically (test correlation with ₹5.50 L `BAR_POS_VOID`!).',
          '2. Inspect basement linen/cutlery stacks inside ₹60.00 L book asset.',
          '3. Vouch March banquet receipts for April–May 2026 wedding advances improperly credited to FY 2025–26 revenue!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'SA 240 Skimming, Sec. 143(12) & GST Hotel Tax Reference',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Fraud & Indirect Tax Desk',
    referenceNo: 'HTL-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Clarifies why unrecovered skimmed cash (₹30.00 L) is disclosed as fraud exposure rather than added as fake cash balance, triggers Sec. 143(12) Board/Audit Committee reporting (< ₹1 Cr), and flags potential GST evasion.',
    summary:
      'Technical extract on cash-skimming accounting, Sec. 143(12) escalation, and GST evasion exposure.',
    sections: [
      {
        heading: 'Fraud Accounting & Reporting Rules',
        paragraphs: [
          '• Never book phantom cash! Unrecovered skimmed cash (₹30.00 L) is reported via SA 240, Sec. 143(12) (< ₹1 Cr → Board/Audit Committee within 2 days), and CARO 2020 cl. (xi) — not fabricated into Cash & Bank!',
          '• GST Risk: Unbilled walk-in rooms attract 12% GST (up to ₹7,500/night) plus interest & penalty exposure.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'MakeMyTrip / OTA Automated Settlement Batch (₹14.60 L — Verified)',
    category: 'Valid Room Revenue Sample',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'OTA Settlement Report #MMT-MAR26',
    referenceNo: 'MHP-OTA-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹14.60 L automated OTA room bookings reconciled cleanly across `OTA_SYNC`, PMS, GST invoices, and bank credits.',
    summary: 'Clean automated OTA payout batch reconciled to bank credits and PMS folios.',
    sections: [
      {
        heading: 'Verified OTA Payout',
        paragraphs: ['Automated OTA bookings = ₹14.60 L net of commission; 100% matched to PMS, RFID logs & bank statement.'],
      },
    ],
  },
];
