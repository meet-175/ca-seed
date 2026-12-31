import type { CaseExhibit } from '../types';

export const ENT_CINEMA_S1_EXHIBITS: CaseExhibit[] = [
  {
    id: 's1-ex-01',
    code: 'EX-01',
    title: 'Cinematograph Exhibition Licence, Seating Cap & Fire NOC File',
    category: 'Statutory Licences',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'M/s Royal Plaza Multiplex Pvt. Ltd. — Admin & Safety File',
    referenceNo: 'RPM-LIC-S1-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 1 (Statutory Licence Lapse!): While Screens 1–3 hold valid annual Fire NOCs through 31 Dec 2026, Screen 4’s (160 seats) Fire NOC & exhibition endorsement EXPIRED ON 15 FEBRUARY 2026 — yet Screen 4 continued screening commercial shows for 45 days through 31 March 2026 without renewal.',
    summary:
      'Licence register showing 4-screen seating capacity (880 seats), annual cinematograph permits, and Fire NOC expiry dates.',
    sections: [
      {
        heading: '1. Entity & Seating Capacity Register',
        paragraphs: [
          'Entity: M/s Royal Plaza Multiplex Pvt. Ltd. (CIN U72900MH2021PTC0DEMO; GSTIN 27PLAYC890F1Z3; Pune; Fictional). Total approved capacity: 880 seats (Screen 1: 280, Screen 2: 240, Screen 3: 200, Screen 4: 160).',
        ],
      },
      {
        heading: '2. Fire NOC & Cinematograph Permit Validity (as at 31 March 2026)',
        paragraphs: [
          '• Screens 1, 2 & 3 Exhibition Permits & Fire NOCs: Valid through 31 December 2026 (COMPLIANT).',
          '• Screen 4 (160 seats) Annual Fire NOC Renewal (Ref. PMC/FIRE/2025/4418): EXPIRED 15 FEBRUARY 2026! Inspection fee paid late on 29 March 2026; fresh NOC still pending. Management continued running 4 evening/weekend shows daily across 45 days (16 Feb – 31 Mar 2026).',
        ],
      },
    ],
  },
  {
    id: 's1-ex-02',
    code: 'EX-02',
    title: 'Draft Trial Balance — Royal Plaza Multiplex Pvt. Ltd. (31 March 2026)',
    category: 'Financial Statements',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides the balanced ₹480.00 Lakhs Draft Trial Balance (Dr = Cr). Draft Total Revenue = ₹240 + ₹64 + ₹16 = ₹320.00 L; Draft Expenses = ₹96 + ₹36 + ₹48 + ₹42 + ₹48 = ₹270.00 L → Draft Net Profit = ₹50.00 Lakhs (Draft BS = ₹210.00 L). Note Film Hire (₹96.00 L) is EXACTLY 40% of Draft Box Office (₹240.00 L) — any omitted tickets in Stage 2 directly raise Film Hire & GST!',
    summary:
      'Unadjusted balanced Trial Balance extracted from multiplex accounting ledger as at 31 March 2026.',
    unitNote: 'Amounts in ₹ Lakhs. Pending Stages 2–3 ticket serial, distributor, stock, and equipment testing.',
    columns: [
      { key: 'account', label: 'Ledger Account', type: 'text', align: 'left' },
      { key: 'debit', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
      { key: 'credit', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
      { key: 'note', label: 'Audit Observation / Flag', type: 'text', align: 'left' },
    ],
    rows: [
      { account: 'Leasehold, 4K Projectors & Seating PPE (Net)', debit: 160.0, credit: 0.0, note: 'Pending S3 2K scrap check' },
      { account: 'Canteen / F&B Stock (Per Books)', debit: 12.0, credit: 0.0, note: 'Pending S3 physical count!' },
      { account: 'Aggregator & Corporate Receivables', debit: 18.0, credit: 0.0, note: 'Online portals & ad agencies' },
      { account: 'Bank & Counter Cash Balances', debit: 20.0, credit: 0.0, note: 'Bank + box-office floats' },
      { account: 'Film Hire / Distributor Share (40% Draft)', debit: 96.0, credit: 0.0, note: '40% × ₹240 L Draft NBOC' },
      { account: 'Canteen / F&B Purchases & COGS', debit: 36.0, credit: 0.0, note: 'Net of ₹12.00 L book stock' },
      { account: 'Staff & Projectionist Wages', debit: 48.0, credit: 0.0, note: 'Verified payroll register' },
      { account: 'Electricity, HVAC & Theatre Utilities', debit: 42.0, credit: 0.0, note: 'Check DISCOM bills in S3' },
      { account: 'Theatre Rent, Admin & Misc. OpEx', debit: 48.0, credit: 0.0, note: 'Lease rent & overheads' },
      { account: 'Share Capital & Reserves (Opening)', debit: 0.0, credit: 112.0, note: '01 Apr 2025 opening balance' },
      { account: 'Trade Creditors & Distributor Payable', debit: 0.0, credit: 30.0, note: 'Check S3 extra film hire!' },
      { account: 'GST & Statutory Dues Payable', debit: 0.0, credit: 18.0, note: 'Output GST & local body dues' },
      { account: 'Box Office Ticket Sales (Net of GST)', debit: 0.0, credit: 240.0, note: 'Check S2 serial roll gap!' },
      { account: 'Canteen / F&B Counter Sales (Net)', debit: 0.0, credit: 64.0, note: 'Check 5% GST w/o ITC' },
      { account: 'On-Screen Advertising & Parking Income', debit: 0.0, credit: 16.0, note: '₹10 L Ads + ₹6 L Parking' },
    ],
    footnote:
      'Total Debits = ₹480.00 Lakhs | Total Credits = ₹480.00 Lakhs. Draft Revenue = ₹320.00 L | Draft Exp = ₹270.00 L | Draft Net Profit = ₹50.00 L (Draft BS = ₹210.00 L).',
  },
  {
    id: 's1-ex-03',
    code: 'EX-03',
    title: 'IT Box-Office POS Memo — Offline Manual Ticket Fallback (6 Peak Days)',
    category: 'IT & Ticketing Controls',
    date: '2026-03-28',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Plants the exact core twist leading into Stage 2 & Stage 4: POS server sync failed on 6 peak weekend blockbuster days (Jan–Mar 2026), forcing counter staff to issue pre-printed carbon manual ticket rolls outside the central server. Manual stubs were never fully reconciled to the Daily Booking Register or bank cash deposits!',
    summary:
      'Internal IT support email warning that 6 peak weekend days bypassed cloud POS via manual pre-printed ticket rolls.',
    subject: 'URGENT: Cloud POS Outage — Manual Roll Ticket Mode & Missing Sync Logs',
    thread: [
      {
        id: 'm1',
        from: 'it.ops@royalplazamultiplex.in',
        to: 'gm@royalplazamultiplex.in',
        timestamp: '2026-03-28 18:40',
        body: [
          'During 6 peak weekend blockbuster days between January and March 2026 (plus intermittent Screen 4 sync drops), our CinePOS cloud server went offline.',
          'Counter staff switched to pre-printed carbon paper ticket rolls (Series M-26/0001 to M-26/43000 covering Screen 4 & peak overflow).',
          'Please note: manual roll counts were manually typed into the Excel Daily Booking Register each Monday without attaching cancelled dual stubs or IT reconciliation logs. Recommend full serial-number verification before finalising FY 2025–26 Box Office Revenue.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-04',
    code: 'EX-04',
    title: 'Film Hire Master Agreement Extract — CineMax Studios (Blended 40% NBOC)',
    category: 'Contracts & Agreements',
    date: '2025-05-10',
    kind: 'document',
    issuer: 'CineMax Studios Distribution LLP & Royal Plaza Multiplex',
    referenceNo: 'CMX-RPM-2025-09',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the direct ripple effect from Stage 2 to Stage 3: Film Hire is payable at a blended contractual rate of 40% of Net Box Office Collections (NBOC, excluding GST), backed by mandatory weekly DCI/serial ticket statements. If Stage 2 uncovers omitted tickets, Distributor Share Payable automatically increases by 40% of omitted NBOC!',
    summary:
      'Master film distribution agreement defining revenue-share slabs averaging 40% of Net Box Office Collections (NBOC).',
    sections: [
      {
        heading: 'Revenue Share & Audit Inspection Clause',
        paragraphs: [
          'Film Hire Schedule (Blended FY 2025–26 Rate): Week 1 = 50%, Week 2 = 42.5%, Week 3+ = 30%–35% of Net Box Office Collections (NBOC, ex-GST), averaging 40.0% blended across FY 2025–26 releases (Draft ₹96.00 L = 40.0% × ₹240.00 L).',
          'Clause 8 (Show Integrity): Exhibitor must maintain unbroken sequential ticket numbering and preserve all cancelled dual-part stubs. Any unexplained serial gap is deemed sold at net face value (₹150.00 avg) for Distributor Share settlement unless corroborated by cancelled stubs or distributor sign-off.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-05',
    code: 'EX-05',
    title: 'GST, State Cinemas Act & Local Body Entertainment Duty Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Media Audit Technical Desk',
    referenceNo: 'CIN-LAW-S1-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies the legal benchmarks for Stage 1–3: (1) Ticket GST slab split (≤ ₹100 @ 12%; > ₹100 @ 18%); (2) Cinema F&B / canteen taxed at 5% WITHOUT ITC vs 18% composite event; (3) Municipal/local body entertainment duty (where applicable) & State Cinemas Act Fire NOC rules.',
    summary:
      'Technical summary of cinema ticket GST slabs, F&B 5% non-ITC rule, local body entertainment duty, and Fire NOC mandates.',
    sections: [
      {
        heading: '1. GST on Tickets & Cinema F&B',
        paragraphs: [
          'Admission to cinema exhibition: tickets ≤ ₹100 attract 12% GST (6% CGST + 6% SGST); tickets > ₹100 attract 18% GST (9% CGST + 9% SGST). Cinema food & beverage (popcorn, beverages sold standalone) generally attracts 5% GST WITHOUT Input Tax Credit (ITC), whereas bundled ticket+F&B combos may face higher composite rate.',
        ],
      },
      {
        heading: '2. State Cinemas Act & Local Body Duty',
        paragraphs: [
          'Running commercial screenings after Fire NOC / cinematograph licence expiry breaches the State Cinemas (Regulation) Act (fines, show suspension & director liability). Certain municipal bodies also retain power to levy local entertainment tax/duty over and above GST.',
        ],
      },
    ],
  },
  {
    id: 's1-ex-06',
    code: 'EX-06',
    title: 'Lobby Decorative Potted Plants Rental Invoice (₹0.28 Lakhs)',
    category: 'Routine Admin Expense',
    date: '2026-03-05',
    kind: 'document',
    issuer: 'GreenLeaf Interiors — Monthly Tax Invoice',
    referenceNo: 'RPM-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.28 L lobby plant maintenance invoice properly approved, GST-billed, and paid via bank transfer (inside ₹48.00 L OpEx) with no licensing, ticketing, GST slab, or distributor share issue.',
    summary: 'Routine monthly invoice for decorative lobby plants.',
    sections: [
      {
        heading: 'Clean Administrative Expense',
        paragraphs: [
          'Monthly contract invoice for ₹0.28 Lakhs (plus GST) paid via NEFT. Routine upkeep unrelated to ticketing or film hire.',
        ],
      },
    ],
  },
];
