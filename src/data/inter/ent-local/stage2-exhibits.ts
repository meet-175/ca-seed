import type { CaseExhibit } from '../types';

export const ENT_LOCAL_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — DCB, Cash Float & Split-Tender Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'IMC-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 1: enforces forensic DCB reconciliation and physical cash count after EX-04 revealed 10–24 day deposit lags, plus tests Ward works against EX-05’s split-tender warning.',
    summary:
      'Stage 1 carry-over launching property tax DCB, Treasury challan lag trace, and works-order vouching.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Current Year Property Tax Demand (TB) = ₹155.00 L; Closing Arrears (TB) = ₹50.00 L; Cash-in-Hand (TB) = ₹16.00 L; Works Exp = ₹110.00 L.',
          'Stage 2 tests: (1) Full Property Tax DCB reconciliation; (2) Treasury bank challan lag trace + physical cash count; (3) Ward-7 civil works orders against ₹5.00 L e-tender ceiling!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Property Tax Demand–Collection–Balance (DCB) Reconciliation (FY 2025–26)',
    category: 'Property Tax DCB',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Reconciles exact Property Tax DCB math: Opening Arrears (₹45.00 L) + Current Year Demand (₹155.00 L) = ₹200.00 L Total Demand; Counter Receipts = ₹150.00 L (75.00% collection efficiency!) → Closing Arrears = ₹50.00 L (matches Draft TB exact!). Sets up the shocking ₹14.00 L Treasury bank gap in EX-03!',
    summary:
      'Complete FY 2025–26 Property Tax DCB register proving ₹150.00 L collected (75.00% efficiency) and ₹50.00 L closing arrears.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'line', label: 'DCB Component', type: 'text', align: 'left' },
      { key: 'formula', label: 'Cross-Check / Source', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { line: 'Opening Arrears (1 Apr 2025)', formula: 'Prior year closing roll-forward', amount: 45.0 },
      { line: 'Add: Current Year Tax Demand', formula: 'Matches Draft TB Cr.!', amount: 155.0 },
      { line: 'TOTAL DEMAND COLLECTIBLE', formula: '₹45.00 + ₹155.00', amount: 200.0 },
      { line: 'Less: Collected per Receipt Books', formula: '75.00% Collection Efficiency!', amount: 150.0 },
      { line: 'CLOSING ARREARS (31 Mar 2026)', formula: 'Matches Draft TB Dr.!', amount: 50.0 },
    ],
    footnote:
      'Watch EX-03 next! Although ₹150.00 L was collected per counter receipt books, only ₹136.00 L reached the Municipal Treasury Bank by 31 March 2026 — leaving ₹14.00 L UNBANKED!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'Treasury Bank Challan Trace & Surprise Cash Count — ₹14.00 L Gap!',
    category: 'Same-Day Banking Breach (Core Twist)',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the CORE CAMPAIGN TWIST (Hidden Issue 2A — Collections NOT Deposited Same Day!): Counter Receipt Books = ₹150.00 L vs Treasury Bank Deposits = ₹136.00 L → ₹14.00 L UNBANKED! Tracing April challans & counting the chest shows ₹11.00 L banked 8–24 days late (teeming & lading!) AND ₹3.00 L physically MISSING cash shortage (Cash-in-Hand drops ₹16.00 → ₹13.00 L; Surplus drops ₹35.00 → ₹32.00 L before Stage 3)!',
    summary:
      'Forensic challan reconciliation exposing ₹14.00 L unbanked collections (₹11 L delayed + ₹3 L missing shortage!).',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'item', label: 'Collection / Deposit Trace', type: 'text', align: 'left' },
      { key: 'status', label: 'Deposit Lag / Chest Count', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { item: 'Total Tax Collected (Counter Books)', status: 'EX-02 Confirmed Receipts', amount: 150.0 },
      { item: 'Less: Deposited to Treasury by 31 Mar', status: 'Verified Bank Challans', amount: 136.0 },
      { item: 'UNBANKED / DELAYED DEPOSIT GAP', status: 'SAME-DAY RULE VIOLATED!', amount: 14.0 },
      { item: '  • Late-Banked Counter Cash (Apr 2026)', status: '8–24 days lag (Teeming & Lading!)', amount: 11.0 },
      { item: '  • MISSING PHYSICAL CASH SHORTAGE', status: 'Absent from chest → Write off!', amount: 3.0 },
    ],
    footnote:
      'Physical Cash Count (31 Mar 2026): ₹5.00 L routine imprest + ₹11.00 L late counter cash = ₹16.00 L book vs ₹13.00 L counted → ₹3.00 L SHORTAGE! Entry: Dr. Cash Shortage Loss ₹3.00 L (pending surcharge recovery!); Cr. Cash-in-Hand ₹3.00 L (₹16.00 → ₹13.00 L)!',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Ward-7 Storm-Drain Works Audit — ₹12.00 L Split E-Tender Breach!',
    category: 'Procurement / Works Vouching',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Inside ₹110.00 L Works & Roads Exp, three back-to-back work orders of ₹4.00 L each (total ₹12.00 L) were awarded to the SAME contractor (Shree Ganesh Builders) on the same day for one continuous Ward-7 storm drain — deliberately splitting a ₹12.00 L job to dodge the ₹5.00 L competitive e-tender rule!',
    summary:
      'Work-order audit uncovering ₹12.00 L split into 3×₹4.00 L contracts to bypass the ₹5.00 L e-tender threshold.',
    unitNote: 'Amounts in ₹ Lakhs. All 3 orders issued 14 Nov 2025 to Shree Ganesh Builders.',
    columns: [
      { key: 'wo', label: 'Work Order No.', type: 'text', align: 'left' },
      { key: 'desc', label: 'Scope (Continuous Drain)', type: 'text', align: 'left' },
      { key: 'tender', label: 'e-Tender? (Cap ₹5 L)', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { wo: 'WO-701 (14 Nov 2025)', desc: 'Ward-7 Drain — Stretch 0m–100m', tender: 'Skipped (< ₹5 L!)', amount: 4.0 },
      { wo: 'WO-702 (14 Nov 2025)', desc: 'Ward-7 Drain — Stretch 100m–200m', tender: 'Skipped (< ₹5 L!)', amount: 4.0 },
      { wo: 'WO-703 (14 Nov 2025)', desc: 'Ward-7 Drain — Stretch 200m–300m', tender: 'Skipped (< ₹5 L!)', amount: 4.0 },
      { wo: 'TOTAL SPLIT CONTRACT BREACH', desc: 'Single 300m project split 3 ways!', tender: 'PART-II DLFA PARA!', amount: 12.0 },
    ],
    footnote:
      'Deliberate anti-splitting violation of Municipal Procurement Rules! Escalate ₹12.00 L split tender as a Part-II DLFA Audit Observation (alongside ₹14.00 L unbanked tax gap).',
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Municipal Same-Day Banking & Anti-Splitting Rules',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Director of Local Fund Audit — Technical Note',
    referenceNo: 'DLFA-CR-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes statutory authority confirming that delayed banking / missing counter cash triggers personal surcharge liability on negligent collectors, and splitting a ₹12 L project into sub-₹5 L work orders violates procurement rules.',
    summary:
      'Statutory reference on same-day cash deposits, physical cash shortages, surcharge, and contract anti-splitting.',
    sections: [
      {
        heading: 'Cash Custody & Tender Integrity',
        paragraphs: [
          '• Same-Day Banking & Cash Shortage: Delayed deposits violate Treasury Rules; any physical cash shortage MUST be recognised as a loss/recoverable pending DLFA surcharge action against the responsible official.',
          '• Anti-Splitting Rule: Dividing one continuous work into smaller contracts under ₹5.00 L to avoid open e-tendering is a serious financial irregularity reportable in Part-II Audit Observations.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Main Bazaar Road Patching Work Order (₹6.80 L — e-Tendered!)',
    category: 'Valid Works Sample',
    date: '2025-12-08',
    kind: 'document',
    issuer: 'Executive Engineer — Vouched Contract File',
    referenceNo: 'IMC-WO-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹6.80 L road-patching contract properly executed through competitive e-tendering (3 bids), signed Measurement Book (MB), and quality lab report.',
    summary: 'Clean e-tendered road-patching contract with full MB and lab-test verification.',
    sections: [
      {
        heading: 'Clean Works Sample',
        paragraphs: ['Open e-tender floated above ₹5.00 L; L1 bidder awarded, MB signed, core-density test passed.'],
      },
    ],
  },
];
