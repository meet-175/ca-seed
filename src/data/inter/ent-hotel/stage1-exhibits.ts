import type { CaseExhibit } from '../types';

export const ENT_HOTEL_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Hotel Licences, Star Classification & Revenue Streams Charter',
    category: 'Licences & Compliance',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Malwa Heritage Palace Hotels Pvt. Ltd. — Secretarial File',
    referenceNo: 'MHP-LIC-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms 80-key 4-star hotel profile (CIN U72900MH2021PTC0DEMO, GSTIN 27STARC345G1Z4), State Excise liquor bar licence, FSSAI food licence, Fire NOC, and Sarais/guest-register obligations across rooms, F&B, bar, and wedding banquets.',
    summary:
      'Overview of hotel licences, GST registration, 80-key room capacity, and primary revenue streams.',
    sections: [
      {
        heading: 'Operating & Licensing Profile (FY 2025–26)',
        paragraphs: [
          'Malwa Heritage Palace Hotels Pvt. Ltd. operates 80 guest rooms (29,200 available room nights/year), fine-dining restaurant, licensed liquor bar, and two wedding banquet halls.',
          'Licences on file: State Excise Bar Licence, FSSAI Food Licence, Fire NOC, Police/Sarais Act guest register, and GSTIN 27STARC345G1Z4 (verify "specified premises" F&B declaration).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance as on 31 March 2026 (₹1,600.00 L Balanced)',
    category: 'Draft Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Baseline balanced Trial Balance (Dr. = Cr. = ₹1,600.00 L exact) setting Draft Income ₹450.00 L (₹290 Room + ₹160 F&B/Bar), Draft Expenses ₹390.00 L (₹150 F&B Cost + ₹240 Staff/OpEx), Draft Profit ₹60.00 L, and Draft BS Assets ₹1,210.00 L.',
    summary:
      'Unadjusted year-end Trial Balance totalling ₹1,600.00 Lakhs Dr. = Cr., yielding Draft Profit ₹60.00 L and Assets ₹1,210.00 L.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'drHead', label: 'Debit Head', type: 'text', align: 'left' },
      { key: 'drAmt', label: 'Dr (₹ L)', type: 'currency', align: 'right' },
      { key: 'crHead', label: 'Credit Head', type: 'text', align: 'left' },
      { key: 'crAmt', label: 'Cr (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { drHead: 'Hotel Building, Rooms & Plant (Net PPE)', drAmt: 880.0, crHead: 'Paid-up Share Capital', crAmt: 350.0 },
      { drHead: 'Linen, Cutlery & Glassware (Book)', drAmt: 60.0, crHead: 'Reserves & Surplus (Open)', crAmt: 210.0 },
      { drHead: 'F&B & Liquor Inventory (Book)', drAmt: 70.0, crHead: 'Term Loans (Hotel Property)', crAmt: 460.0 },
      { drHead: 'Corporate & OTA Receivables', drAmt: 95.0, crHead: 'Banquet & Guest Advances', crAmt: 75.0 },
      { drHead: 'Cash & Bank Balances', drAmt: 105.0, crHead: 'Trade Payables & Stat. Dues', crAmt: 55.0 },
      { drHead: 'F&B/Liquor Cost (₹150) + OpEx (₹240)', drAmt: 390.0, crHead: 'Room (₹290) + F&B/Bar (₹160)', crAmt: 450.0 },
      { drHead: 'TOTAL DRAFT DEBITS', drAmt: 1600.0, crHead: 'TOTAL DRAFT CREDITS', crAmt: 1600.0 },
    ],
    footnote:
      'Draft Profit = ₹450.00 L − ₹390.00 L = ₹60.00 L! Draft BS Assets = ₹880 + ₹60 + ₹70 + ₹95 + ₹105 = ₹1,210.00 L! Room Revenue represents 18,580 billed room nights.',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'PMS & POS Access Matrix — Shared `FRONTDESK_SUP` OOO / Comp Privilege!',
    category: 'IT Control Defect (Core Twist Seed)',
    date: '2026-04-03',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (AND unlocks Stage 2’s Core Twist!): Shared `FRONTDESK_SUP` login lets front-desk & night-audit staff re-code occupied rooms as "Out-of-Order (OOO)" or "Staff Complimentary" WITHOUT GM approval or RFID door-lock cross-check — opening the door for cash room-night skimming!',
    summary:
      'Hotel PMS/POS role matrix exposing unmonitored OOO/Complimentary room overrides and POS cash-KOT voids.',
    unitNote: 'Sample System Role Review — March 2026.',
    columns: [
      { key: 'id', label: 'System Login', type: 'text', align: 'left' },
      { key: 'users', label: 'Assigned To', type: 'text', align: 'left' },
      { key: 'power', label: 'Override Privilege', type: 'text', align: 'left' },
      { key: 'risk', label: 'Control Rating', type: 'text', align: 'left' },
    ],
    rows: [
      { id: 'FRONTDESK_SUP', users: 'Front-Desk Mgr + Night Aud.', power: 'Mark rooms OOO / Comp w/o GM!', risk: 'CRITICAL (No RFID link!)' },
      { id: 'BAR_POS_VOID', users: 'Bar Cashier + Captain', power: 'Cancel paid KOT post-kitchen!', risk: 'HIGH (Skimming risk!)' },
      { id: 'OTA_SYNC', users: 'Automated API', power: 'Booking / MMT feed read-only', risk: 'EFFECTIVE' },
    ],
    footnote:
      'CRITICAL LINK: Stage 2 MUST cross-check PMS room nights against independent RFID door-lock logs & housekeeping linen sheets, and inspect post-dispatch `BAR_POS_VOID` bills!',
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Walk-Through Notes — Bar Peg Register, Torn Linen & Wedding Advances',
    category: 'Risk Assessment Memo',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Audit Team — Property Walk-Through',
    referenceNo: 'MHP-WT-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Plants carry-over clues for Stage 3: (1) Daily bar peg-register not reconciled to imported whisky bottles; (2) Torn linen & broken banquet glassware stacked unrecorded in basement; (3) April–May 2026 wedding advances mixed inside F&B banquet receipts!',
    summary:
      'Property walk-through flagging liquor cellar gaps, basement torn linen, and mixed wedding-season advances.',
    sections: [
      {
        heading: 'Operational Risks Carrying to Stages 2–3',
        paragraphs: [
          '• Liquor Bar & F&B (→ Stages 2–3): No daily peg-register reconciliation; uncounted open bottles in terrace bar.',
          '• Linen & Cutlery Store (→ Stage 3): Stacks of torn sheets and chipped banquet crockery remain on books inside ₹60.00 L Linen/Cutlery.',
          '• Banquet Wedding Advances (→ Stage 3): Advance receipts collected in March for April–May 2026 weddings lacked a separate cut-off tag in the banquet register!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'Hotel Legal, GST "Specified Premises" & Sec. 143(12) Reference',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Hospitality & Fraud Desk',
    referenceNo: 'HTL-REF-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes key legal thresholds: Sec. 143(12) fraud reporting (Board/Audit Committee if < ₹1 Cr; Central Govt. ADT-4 if ≥ ₹1 Cr), GST hotel/F&B "specified premises" rule, AS 9 cut-off on wedding advances, AS 2/10 stock & linen write-offs.',
    summary:
      'Technical reference on Sec. 143(12) fraud escalation, GST hotel rates, and hospitality accounting standards.',
    sections: [
      {
        heading: 'Key Hospitality Rules',
        paragraphs: [
          '• Fraud Reporting (Sec. 143(12) & CARO cl. xi): Fraud < ₹1 Cr → report to Audit Committee / Board within 2 days of knowledge + disclose in Board/CARO report.',
          '• GST on Rooms & F&B: Verify ≤ ₹7,500/night (12%) vs > ₹7,500/night (18%) and FY 2025–26 "specified premises" F&B declaration.',
          '• Cut-Off (AS 9): Banquet/wedding advances for future-year events are LIABILITIES until event delivery!',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Guest Elevator Annual Maintenance Contract Invoice (₹1.60 L — Verified)',
    category: 'Routine Operating Expense',
    date: '2026-01-15',
    kind: 'document',
    issuer: 'Otis Vertical Mobility — Tax Invoice #OT-332',
    referenceNo: 'MHP-AMC-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹1.60 L routine elevator AMC invoice paid cleanly by NEFT with GST & service-visit cards verified inside ₹240.00 L OpEx.',
    summary: 'Clean annual passenger-elevator AMC invoice reconciled to service logs and bank debit.',
    sections: [
      {
        heading: 'Clean Maintenance Invoice',
        paragraphs: ['Annual guest-lift AMC = ₹1.60 L; 12 monthly safety inspection tags & NEFT UTR verified.'],
      },
    ],
  },
];
