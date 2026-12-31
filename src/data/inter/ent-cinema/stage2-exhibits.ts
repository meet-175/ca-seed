import type { CaseExhibit } from '../types';

export const ENT_CINEMA_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Memo — Offline POS & Screen 4 Mandate',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'RPM-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: because IT confirmed offline manual rolls (Series M-26/0001–43000) across 6 peak weekends and Screen 4 operated post-NOC expiry, Stage 2 performs a 100% serial-to-register-to-cash reconciliation.',
    summary:
      'Summary of Stage 1 findings launching the 100% physical ticket serial verification.',
    sections: [
      {
        heading: 'Scope Carry-Over from Stage 1',
        paragraphs: [
          'Draft Box Office = ₹240.00 L (Net of GST). Screen 4 NOC expired 15 Feb 2026; CineMax Film Hire = 40.0% blended NBOC (Clause 8 deems unexplained gaps sold).',
          'Stage 2 objective: Reconcile all 1,73,000 serial tickets (1,30,000 POS Screens 1–3 + 43,000 manual rolls) to Booking Register, GST slabs, and Bank/Cash deposits.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Show-Wise Physical Ticket Serial Roll Audit (Screen 4 & Peak Fallback)',
    category: 'Primary Audit Evidence',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE TWIST (Unreconciled Tickets!): Screens 1–3 POS match 100% (1,30,000 × ₹150 = ₹195.00 L). On Screen 4 & the 6 offline peak weekend days, 43,000 serial tickets were consumed minus 2,000 valid cancelled dual-stubs minus 1,000 approved complimentary passes = 40,000 expected paid tickets — YET only 30,000 tickets (₹45.00 L) appear in the Booking Register! Result: 10,000 UNRECONCILED MISSING TICKETS (₹15.00 L net / ₹17.70 L gross incl. ₹2.70 L GST)!',
    summary:
      'Physical opening-to-closing serial count of pre-printed manual rolls versus valid cancelled stubs and complimentary passes.',
    unitNote: 'Ticket counts in units; net average admission price = ₹150.00/ticket (gross ₹177.00 incl. 18% GST).',
    columns: [
      { key: 'line', label: 'Serial Roll Reconciliation Item', type: 'text', align: 'left' },
      { key: 'units', label: 'Tickets (Units)', type: 'number', align: 'right' },
      { key: 'netValue', label: 'Net Value (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Verification Evidence', type: 'text', align: 'left' },
    ],
    rows: [
      { line: 'Screens 1–3 Cloud POS Verified Paid Tickets', units: 130000, netValue: 195.0, status: 'Matches Aggregator/UPI/Bank 100%' },
      { line: 'Screen 4 & Fallback: Serials Consumed (M-26/0001–43000)', units: 43000, netValue: 64.5, status: 'Physical roll opening-to-closing' },
      { line: 'Less: Valid Cancelled Tickets (Dual Stubs Attached)', units: -2000, netValue: -3.0, status: 'Counter + Manager signed stubs' },
      { line: 'Less: Approved Complimentary Passes (Press/Dist.)', units: -1000, netValue: -1.5, status: 'Pre-approved pass register' },
      { line: 'Expected Paid Tickets — Screen 4 & Fallback', units: 40000, netValue: 60.0, status: '43,000 − 2,000 − 1,000' },
      { line: 'Less: Recorded in Daily Booking Register (Screen 4/FB)', units: -30000, netValue: -45.0, status: '195 + 45 = ₹240.00 L Draft TB!' },
      { line: 'UNRECONCILED MISSING TICKET GAP', units: 10000, netValue: 15.0, status: '6k offline + 2.5k cash + 1.5k VIP!' },
    ],
    footnote:
      'Breakdown of 10,000 missing serials: 6,000 missing during 6 peak offline days (claimed "printer jams", ZERO stubs attached) + 2,500 Screen 4 evening cash shows omitted + 1,500 unapproved "VIP passes" without authorisation. Omitted Net NBOC = ₹15.00 L | GST @ 18% = ₹2.70 L | Gross = ₹17.70 L.',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Daily Booking Register Summary (Excel Submitted by Multiplex, FY 2025–26)',
    category: 'Client Records',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Ties directly to the Draft TB Box Office Credit of ₹240.00 L (1,60,000 recorded paid tickets × ₹150 net avg = ₹240.00 L), proving that ALL 10,000 missing serial tickets (₹15.00 L net) were EXCLUDED from both the Daily Booking Register AND the General Ledger!',
    summary:
      'Client-submitted quarterly summary of paid tickets and net box-office revenue booked in the ledger.',
    unitNote: 'Amounts in ₹ Lakhs (Net of GST). Average ticket price ₹150.00 (> ₹100 slab → 18% GST).',
    columns: [
      { key: 'segment', label: 'Screen / Channel Segment', type: 'text', align: 'left' },
      { key: 'tickets', label: 'Recorded Tickets', type: 'number', align: 'right' },
      { key: 'netRev', label: 'Booked Net Rev (₹ L)', type: 'currency', align: 'right' },
      { key: 'gst', label: 'Output GST 18% (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { segment: 'Screens 1–3 (Cloud POS — Online & Card/UPI)', tickets: 130000, netRev: 195.0, gst: 35.1 },
      { segment: 'Screen 4 & Fallback Window (Manual Excel)', tickets: 30000, netRev: 45.0, gst: 8.1 },
      { segment: 'TOTAL RECORDED PER DRAFT TB', tickets: 160000, netRev: 240.0, gst: 43.2 },
    ],
    footnote:
      'Matches Draft TB Box Office Credit = ₹240.00 L exactly. Omits the 10,000 missing serial tickets (₹15.00 L net + ₹2.70 L GST).',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Aggregator Settlements, UPI & Counter Cash Bank Deposit Reconciliation',
    category: 'Cash & Bank Reconciliation',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Independently confirms WHERE the missing tickets leaked: BookMyShow/aggregator & UPI settlements (₹177.00 L gross for 1,00,000 tickets) match bank statements 100%, while physical Counter Cash sales (₹106.20 L gross booked for 60,000 tickets) fall ₹17.70 L SHORT of the expected 70,000 cash-issued tickets (incl. 10,000 missing serials)!',
    summary:
      'Channel-wise gross ticket collections (incl. 18% GST) reconciled to bank deposit slips and cash scroll.',
    unitNote: 'Gross collections include 18% GST (₹177.00 gross/ticket = ₹150.00 net + ₹27.00 GST).',
    columns: [
      { key: 'channel', label: 'Collection Channel', type: 'text', align: 'left' },
      { key: 'expectedGross', label: 'Expected Gross (₹ L)', type: 'currency', align: 'right' },
      { key: 'deposited', label: 'Bank Deposited (₹ L)', type: 'currency', align: 'right' },
      { key: 'variance', label: 'Variance / Gap (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { channel: 'Online Aggregators (BookMyShow / Paytm)', expectedGross: 141.6, deposited: 141.6, variance: 0.0 },
      { channel: 'Box-Office Card / UPI Terminals (POS)', expectedGross: 35.4, deposited: 35.4, variance: 0.0 },
      { channel: 'Counter Cash (incl. Manual Rolls & S4)', expectedGross: 123.9, deposited: 106.2, variance: -17.7 },
      { channel: 'TOTAL TICKET COLLECTIONS (GROSS)', expectedGross: 300.9, deposited: 283.2, variance: -17.7 },
    ],
    footnote:
      'Bank shortfall of ₹17.70 L gross = ₹15.00 L Net NBOC + ₹2.70 L unremitted GST (10,000 tickets × ₹177.00). Note: 1,500 unapproved "VIP passes" must be investigated to separate cash siphoning from unauthorised giveaways!',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'GST Time-of-Supply, Serial Integrity & SA 240 Guidance',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Media & Indirect Tax Technical Desk',
    referenceNo: 'CIN-GST-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Explains why Stage 2 triggers BOTH tax and distributor adjustments: all tickets priced > ₹100 attract 18% GST; missing serials without dual stubs create immediate risk of suppressed turnover under GST, CineMax Clause 8 film-hire claims (40% of ₹15 L = ₹6 L in Stage 3!), and SA 240 fraud/misstatement.',
    summary:
      'Technical memo linking unreconciled cinema ticket serials to GST liability, SA 240 cash-skimming risk, and distributor share exposure.',
    sections: [
      {
        heading: 'GST Liability & Downstream Contract Impact',
        paragraphs: [
          'For tickets priced at ₹150.00 net (> ₹100 threshold), GST applies @ 18% (₹27.00/ticket). Where 10,000 issued serials lack cancelled dual stubs or authorised pass approvals, statutory liability (₹2.70 L GST) AND contractual distributor share (40% × ₹15.00 L = ₹6.00 L → tested in Stage 3!) cannot be ignored.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Promotional Movie Poster Printing Invoice (₹0.45 Lakhs)',
    category: 'Routine Marketing',
    date: '2026-02-14',
    kind: 'document',
    issuer: 'Pune Offset Printers — Tax Invoice',
    referenceNo: 'RPM-MKT-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.45 L poster-printing invoice for lobby standees, properly authorised, GST-billed, and paid digitally (unrelated to ticket serials, cash shortfall, or distributor share).',
    summary: 'Clean vendor invoice for printing lobby movie standees and posters.',
    sections: [
      {
        heading: 'Clean Marketing Expense',
        paragraphs: [
          'Tax invoice for ₹0.45 Lakhs paid by bank transfer for quarterly lobby posters.',
        ],
      },
    ],
  },
];
