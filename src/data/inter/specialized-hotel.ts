import type { InterCaseDefinition } from './types';

export const SPECIALIZED_HOTEL_EXTENSION: InterCaseDefinition = {
  id: 'specialized-hotel',
  clientId: 'hotel',
  caseCode: 'INT-HTL-EXT',
  mode: 'inter',
  title: 'The Grand Palace Hotel — Night Audit & Skimming Review',
  subtitle:
    'PMS Occupancy Logs, POS Outlets, Bank Clearing Register, Complimentary Overrides & SA 240 Escalation',
  auditType: 'Hotel Night Audit & Skimming Review (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Hotel Audit Recap — Night Audit, Cut-Off Timing, Skimming (SA 240) & Comp Logs',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on Property Management System (PMS) vs. bank reconciliations, T+2 card/cheque clearing lags, cash skimming, and complimentary room overrides.',
      keyPoints: [
        'PMS vs. POS vs. Bank Deposit Reconciliation: Compare room folios (PMS) and Kitchen Order Tickets / outlet bills (POS) against cash vault slips and bank credits. Always check April T+1/T+2 merchant card batches and cheques-in-transit BEFORE labeling every year-end gap as theft.',
        'Cash Skimming Risk (SA 240): Walk-in banquet cash bars and event cover fees can be suppressed by altering night-audit sheets or omitting cash deposit envelopes—showing zero subsequent bank clearing.',
        'Complimentary & Zero-Tariff Room Controls: Hotels legitimately grant contracted FAM/tour-leader rooms (with GM + Sales approval), but unapproved peak-season giveaways to Managing Director relatives/friends bypass controls and trigger related-party / perquisite issues (Ind AS 24 / Sec. 188 & GST implications).',
        'Documentation & Escalation (SA 230 & SA 240): Suspected fraud/skimming and executive override of complimentary logs cannot stay informal—document working papers thoroughly and escalate directly to the Audit Committee / TCWG.',
      ],
      references: [
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
        'SA 500 — Audit Evidence & SA 330 — Responses to Assessed Risks',
        'SA 230 — Audit Documentation & SA 320 — Materiality',
        'Ind AS 24 (Related Party Disclosures) & Sec. 188, Companies Act, 2013',
        'GST Schedule I — Related-Party Supplies Without Consideration',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate pool-maintenance and laundry-detergent logs from PMS Occupancy (EX-01), POS Outlets (EX-02), Bank Credits & Clearing (EX-03), Complimentary Register (EX-04), and GM Email (EX-05).',
        level2:
          'Compare all three 31 March revenue shortfalls in EX-01 & EX-02 against EX-03’s 02 April 2026 bank clearing schedule before summing any skimming figure.',
        level3:
          'Flag EX-01, EX-02, EX-03, EX-04, and EX-05. Leave EX-06 (Pool & Gym Log) and EX-07 (Laundry Stock) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from ₹800.00 Lakh Draft PBT in EX-01, and trace which 31 March variances cleared in April vs. remained missing.',
        level2:
          'Global Pharma cheque #78214 (₹10.00L) and Card/UPI T+2 batches (₹8.00L + ₹4.00L) cleared on 02 Apr 2026, whereas Banquet Cash Bar (₹14.00L) had zero April credit.',
        level3:
          'Overall Materiality = 5% × ₹800.00 Lakh = ₹40.00 Lakh. Separate ₹22.00L bank timing differences from ₹14.00L genuine cash skimming.',
      },
      testing: {
        level1:
          'Quantify (1) clean April bank clearing timing items from EX-03, (2) remaining unrecovered Banquet cash gap, and (3) unapproved MD complimentary rooms in EX-04.',
        level2:
          'Timing = ₹10.00L (RM-CORP) + ₹8.00L (POS-FB02) + ₹4.00L (POS-SP03) = ₹22.00L. Skimming = ₹36.00L gross gap − ₹22.00L = ₹14.00L. Unapproved MD suites = 15 × ₹0.50L = ₹7.50L.',
        level3:
          'Timing = ₹22.00L; Net Skimming = ₹14.00L; Combined Fraud + Unauthorized Comp Exposure = ₹14.00L + ₹7.50L = ₹21.50L.',
      },
      confrontation: {
        level1:
          'Can GM Kabir Mehta dismiss ₹14.00L missing cash envelopes and 15 MD suites as "standard hospitality marketing"?',
        level2:
          'Even if a loss is quantitatively below ₹40.00L OM, suspected management/staff fraud and unapproved related-party benefits are qualitatively material under SA 240.',
        level3:
          'Escalate SA 240 cash skimming + Ind AS 24 / Sec. 188 related-party overrides formally to the Audit Committee and record SA 230/SA 265 findings.',
      },
      'written-report': {
        level1:
          'Cover: (1) Full Revenue Reconciliation (₹136.00L PMS/POS -> ₹100.00L Banked by 31 Mar -> ₹22.00L Timing vs. ₹14.00L Skimming), (2) EX-04 Comp Split (₹2.50L approved vs. ₹7.50L unapproved), and (3) SA 240 Escalation.',
        level2:
          'Show why the ₹36.00L apparent shortfall drops to ₹14.00L net cash skimming once EX-03’s 02 Apr clearing is deducted, then add ₹7.50L unauthorized MD suites.',
        level3:
          'Quote ₹40.00L OM, ₹22.00L clearing lag, ₹14.00L Banquet cash skimming, ₹7.50L MD suites (₹21.50L combined), SA 240, Ind AS 24 / Sec. 188, and Audit Committee.',
      },
    },
  },

  briefing: {
    clientName: 'The Grand Palace Hotel',
    entityProfile:
      'Fictional 160-Key Heritage Luxury Hotel · ₹64.00 Crore Revenue · ₹8.00 Crore (₹800 Lakh) Draft PBT · Jaipur',
    roleTitle: 'Audit Senior — Hospitality Revenue & Night Audit Desk (SA 240)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud',
      'SA 500 — Audit Evidence & SA 330 — Responses to Assessed Risks',
      'SA 230 — Audit Documentation & SA 320 — Materiality',
      'Ind AS 24 (Related Party Disclosures) & Sec. 188, Companies Act, 2013',
      'GST Schedule I — Supplies Without Consideration to Related Parties',
    ],
    background: [
      'Alongside the randomized peak-weekend night-audit scenario above, your firm has uploaded The Grand Palace Hotel’s complete year-end closing block (28–31 March 2026): the PMS Room Occupancy & Folio Log (EX-01), Point-of-Sale Outlet & Banquet Summary (EX-02), Treasury Bank Credit & April Clearing Schedule (EX-03), Complimentary Room Override Register (EX-04), General Manager Correspondence (EX-05), and two routine housekeeping/maintenance logs.',
      'Draft FY 2025–26 Profit Before Tax stands at ₹800.00 Lakh (₹8.00 Crore) against Revenue of ₹64.00 Crore, with Overall Materiality set at 5% of Draft PBT [Engagement Benchmark].',
      'Reconcile every PMS room folio and POS cover against actual bank deposits (including post-year-end gateway clearing), verify authorization across complimentary rooms, respond to management’s pushback, and prepare your Revenue Reconciliation & SA 240 Fraud Escalation Note.',
    ],
    objectives: [
      'Separate revenue, POS, bank-clearing, and complimentary-override files from unrelated engineering/laundry logs.',
      'Reconcile year-end PMS & POS revenues (₹136.00 Lakh) to 31 March bank credits (₹100.00 Lakh) by tracing April settlement batches.',
      'Distinguish approved corporate/FAM complimentary rooms from unauthorized peak-season related-party suite overrides.',
      'Draft a crisp Revenue Reconciliation & Fraud Escalation Note under SA 240 and Ind AS 24 / Sec. 188.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue / PBT',
        value: '₹64.00 / ₹8.00 Cr',
        sublabel: 'Draft PBT = ₹800.00 Lakh',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement benchmark (SA 320)',
      },
      {
        label: 'Year-End Block Revenue',
        value: '₹136.00 Lakh',
        sublabel: 'PMS ₹68.00L + POS ₹68.00L (28–31 Mar)',
      },
      {
        label: 'Banked by 31 Mar 2026',
        value: '₹100.00 Lakh',
        sublabel: '₹36.00L closing variance under review',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Never accuse a hotel of stealing every rupee of a year-end bank gap before checking April gateway settlements—and equally, never let real Banquet cash skimming hide inside settlement timing noise."',
  },

  exhibits: [
    {
      id: 'hot-ex-01',
      code: 'EX-01',
      title: 'PMS Room Occupancy & Folio Revenue Log (28–31 March 2026) & Draft PBT Note',
      category: 'Occupancy Logs',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles PMS Room Revenue for 28–31 Mar 2026 (₹26.00L OTA + ₹42.00L Corporate Pharma Block = ₹68.00 Lakh), sets Draft PBT = ₹800.00 Lakh (5% OM = ₹40.00 Lakh), and pairs with EX-03 to show the ₹10.00L gap on RM-CORP was Cheque #78214 clearing 02 April.',
      summary:
        'Property Management System room occupancy breakdown, folio billings, and 31 March bank receipt subtotals.',
      unitNote:
        'Amounts in ₹ Lakh. PMS Recorded Room Revenue (28–31 Mar) = ₹68.00 Lakh; Banked by 31 Mar = ₹58.00 Lakh.',
      columns: [
        { key: 'streamCode', label: 'Stream ID', type: 'text', filterable: true },
        { key: 'segment', label: 'PMS Room Segment', type: 'text', filterable: true },
        { key: 'roomsSold', label: 'Room Nights', type: 'number', align: 'right' },
        { key: 'pmsLakh', label: 'PMS Billed (₹L)', type: 'currency', align: 'right' },
        { key: 'bank31MarLakh', label: 'Banked 31 Mar (₹L)', type: 'currency', align: 'right' },
        { key: 'nightNote', label: 'Night Audit Remarks', type: 'text' },
      ],
      rows: [
        {
          streamCode: 'RM-OTA',
          segment: 'Prepaid OTA Packages (MakeMyTrip / Booking)',
          roomsSold: 130,
          pmsLakh: 26.0,
          bank31MarLakh: 26.0,
          nightNote: '100% escrow settled into Deccan Commercial Bank Escrow prior to 31 Mar close',
        },
        {
          streamCode: 'RM-CORP',
          segment: 'Corporate Block — Global Pharma Conclave',
          roomsSold: 168,
          pmsLakh: 42.0,
          bank31MarLakh: 32.0,
          nightNote: '₹32.00L NEFT received 29 Mar; ₹10.00L balance cheque #78214 deposited 30 Mar',
        },
      ],
      footnote:
        'Draft FY26 Accounts [Engagement Benchmark]: Revenue ₹64.00 Cr | Expenses ₹56.00 Cr | Draft PBT ₹800.00 Lakh (OM = 5% of Draft PBT).',
    },
    {
      id: 'hot-ex-02',
      code: 'EX-02',
      title: 'Point-of-Sale (POS) Outlet & Banquet Settlement Summary (28–31 March 2026)',
      category: 'POS Summary',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Totals ₹68.00 Lakh across F&B/Dining (₹24.00L), Spa/Transfers (₹8.00L), and Banquet Cash Bar (₹36.00L) vs. ₹42.00 Lakh banked by 31 Mar (₹26.00L POS shortfall). Cross-checking against EX-03 proves ₹12.00L (₹8.00L + ₹4.00L) were T+2 card settlements credited 02 Apr while ₹14.00L Banquet Cash vanished.',
      summary:
        'Outlet-wise Kitchen Order Ticket (KOT) / POS terminal totals compared against 31 March bank deposits.',
      unitNote:
        'Amounts in ₹ Lakh. POS Revenue Total = ₹68.00 Lakh; Banked by 31 Mar = ₹42.00 Lakh.',
      columns: [
        { key: 'posCode', label: 'Outlet ID', type: 'text', filterable: true },
        { key: 'outlet', label: 'Outlet & Tender Type', type: 'text', filterable: true },
        { key: 'covers', label: 'Covers / Bills', type: 'number', align: 'right' },
        { key: 'posLakh', label: 'POS Total (₹L)', type: 'currency', align: 'right' },
        { key: 'bank31MarLakh', label: 'Banked 31 Mar (₹L)', type: 'currency', align: 'right' },
        { key: 'posNote', label: 'POS Shift Log Note', type: 'text' },
      ],
      rows: [
        {
          posCode: 'POS-FB02',
          outlet: 'Royal Dining & In-Room Dining (Card / UPI)',
          covers: 960,
          posLakh: 24.0,
          bank31MarLakh: 16.0,
          posNote: '₹8.00L Card/UPI batches swiped 30–31 Mar (Batch #884–889)',
        },
        {
          posCode: 'POS-SP03',
          outlet: 'Palace Spa & Airport Fleet (Card)',
          covers: 210,
          posLakh: 8.0,
          bank31MarLakh: 4.0,
          posNote: '₹4.00L Visa/Mastercard slips settled on 31 Mar evening close',
        },
        {
          posCode: 'POS-BQ04',
          outlet: 'Grand Ballroom Wedding Lawn & Walk-In Cash Bar',
          covers: 720,
          posLakh: 36.0,
          bank31MarLakh: 22.0,
          posNote: '100% Cash / Bar Coupon settlement; manual night-sheet edit logged at 01:30 IST',
        },
      ],
      footnote:
        'Combined Year-End Block Reconciliation (EX-01 + EX-02): Total Recorded Revenue = ₹136.00L | Total Banked 31 Mar = ₹100.00L | Gross Closing Variance = ₹36.00L.',
    },
    {
      id: 'hot-ex-03',
      code: 'EX-03',
      title: 'Treasury Bank Credit Statements, April T+2 Clearing & Cash Vault Log',
      category: 'Bank Deposits',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Treasury & Bank Audit Verification — Jaipur',
      referenceNo: 'GPH-BNK-APR-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the hidden timing-vs-skimming split: ₹10.00L Corporate Cheque #78214 and ₹12.00L Card/UPI T+2 batches (₹8.00L POS-FB02 + ₹4.00L POS-SP03) cleared into Deccan Commercial Bank cleanly on 02 Apr 2026 (= ₹22.00L legitimate timing differences), whereas ₹14.00L Banquet cash (POS-BQ04) had ZERO April deposit and missing safe envelopes CSH-30 & CSH-31.',
      summary:
        'Independent verification of Deccan Commercial Bank statements (28 Mar – 04 Apr 2026), merchant card settlement advices, and physical Night Vault cash counts.',
      sections: [
        {
          heading: '1. Subsequent Bank Credits Cleared Between 01–04 April 2026',
          paragraphs: [
            '• Cheque-in-Transit Cleared (RM-CORP): Cheque #78214 for ₹10.00 Lakh from Global Pharma (deposited 30 Mar at 16:00 IST) credited in full to Deccan Commercial Bank Current A/c on 02 April 2026.',
            '• POS Card/UPI T+2 Gateway Credits (POS-FB02 & POS-SP03): Sahyadri Commercial Bank Merchant Services advice confirms ₹8.00 Lakh (Batches #884–889 from Royal Dining) and ₹4.00 Lakh (31 Mar Palace Spa terminal) settled normally per T+2 banking cycle on 02 April 2026 (net of verified MDR charges recorded in Bank Fees).',
          ],
        },
        {
          heading: '2. Cash Vault Count & POS-BQ04 Banquet Reconciliation (31 Mar – 04 Apr 2026)',
          paragraphs: [
            '• Cash Deposits Credited: Against ₹36.00 Lakh recorded across POS-BQ04 Ballroom KOTs/cash bar registers, CMS Cash Van pickup receipts and bank slips show only ₹22.00 Lakh banked by 31 March and ₹0.00 Lakh cash deposited between 01–04 April 2026.',
            '• Vault Inspection: Physical Night Vault balance counted on 01 April at 08:00 IST was ₹0.00 excess cash; Safe-Drop Envelopes #CSH-30 and #CSH-31 (₹14.00 Lakh total Banquet gate/bar cash) are missing, with night-audit cash log manually overwritten at 01:30 IST under Banquet Manager credentials.',
          ],
        },
      ],
    },
    {
      id: 'hot-ex-04',
      code: 'EX-04',
      title: 'Front-Office Zero-Tariff & Complimentary Room Override Register (28–31 Mar 2026)',
      category: 'Complimentary Register',
      date: '01 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents 20 zero-tariff rooms issued at 96% sold-out occupancy: separates 5 properly authorized FAM/Tour-Leader rooms (₹2.50L rack tariff) from 15 unapproved Presidential & Heritage Suites (₹7.50L lost rack value) granted orally by the MD to personal relatives/friends without Board/Ind AS 24 disclosure or GST review.',
      summary:
        'Complete log of all 20 zero-tariff room overrides during the peak 28–31 March festival/conclave window.',
      unitNote: 'Rack Value in ₹ Lakh. Approved Comp Rooms = ₹2.50L; Unapproved MD Suites = ₹7.50L.',
      columns: [
        { key: 'logGroup', label: 'Override Ref', type: 'text', filterable: true },
        { key: 'guestCategory', label: 'Guest / Category', type: 'text', filterable: true },
        { key: 'roomNights', label: 'Suites / Nights', type: 'number', align: 'right' },
        { key: 'rackLakh', label: 'Rack Value (₹L)', type: 'currency', align: 'right' },
        { key: 'authStatus', label: 'Policy & Sign-Off Verification', type: 'text' },
      ],
      rows: [
        {
          logGroup: 'CMP-01..05',
          guestCategory: 'Global Pharma Tour Leaders & Travel FAM',
          roomNights: 5,
          rackLakh: 2.5,
          authStatus: 'Authorized under Corporate Contract Clause 6 (GM + Sales Head signed vouchers)',
        },
        {
          logGroup: 'CMP-06..20',
          guestCategory: 'MD Personal Guests & Promoter Relatives',
          roomNights: 15,
          rackLakh: 7.5,
          authStatus: 'PMS Manual Zero-Tariff Override ("MD Verbal OK"); zero written policy, Ind AS 24, or GST review',
        },
      ],
      footnote:
        'Hotel Policy requires written GM + Finance Controller sign-off and Ind AS 24 / Sec. 188 related-party tracking on promoter giveaways.',
    },
    {
      id: 'hot-ex-05',
      code: 'EX-05',
      title: 'General Manager Correspondence — Oral Closure Request',
      category: 'Management Correspondence',
      date: '05 April 2026',
      kind: 'email',
      summary:
        'GM Kabir Mehta attributes the entire ₹36.00L bank gap to timing differences and urges treating the 15 MD suites as routine hospitality.',
      isKeyEvidence: true,
      evidenceRationale:
        'Tests the student’s resistance to executive rationalization: GM mixes true April clearing (₹22.00L) with missing Banquet cash (₹14.00L) and pressures the team to skip SA 240 / Ind AS 24 Audit Committee escalation.',
      subject: 'Re: Year-End Night Audit Variances & Complimentary Suites',
      thread: [
        {
          id: 'hot-em-01',
          from: 'Kabir Mehta, General Manager <gm@grandpalacejaipur.in>',
          to: 'Audit Senior, Deshmukh & Associates',
          cc: 'Managing Director Office',
          timestamp: '05 April 2026, 13:05 IST',
          body: [
            'Hi Audit Team,',
            'Every hotel sees year-end bank delays—the entire ₹36.00 Lakh variance is just clearing lag, and the 15 complimentary suites for our MD’s guests are routine luxury marketing.',
            'Please let’s discuss any remaining Ballroom cash discrepancy informally over exit tea rather than filing an SA 240 escalation or Ind AS 24 note to the Audit Committee.',
            'Warm regards, Kabir Mehta',
          ],
        },
      ],
    },
    {
      id: 'hot-ex-06',
      code: 'EX-06',
      title: 'Swimming Pool Chlorination & Health-Club Treadmill Inspection Log',
      category: 'Routine Facility Log',
      date: '29 March 2026',
      kind: 'document',
      issuer: 'Chief Engineer — The Grand Palace Hotel',
      referenceNo: 'GPH-ENG-POOL-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine hotel engineering safety log (pH/chlorine checks and treadmill servicing) with zero relevance to revenue cut-off, skimming, or complimentary suites.',
      summary:
        'Monthly water-chemistry testing and gym equipment preventive maintenance log.',
      sections: [
        {
          heading: 'Facility Safety Check',
          paragraphs: [
            'Pool chlorine levels tested daily between 1.5–2.2 ppm and all 8 fitness treadmills completed quarterly belt calibration cleanly.',
          ],
        },
      ],
    },
    {
      id: 'hot-ex-07',
      code: 'EX-07',
      title: 'Housekeeping Laundry Detergent & Staff Uniform Inventory Register',
      category: 'Routine Consumables Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine housekeeping store sheet (₹1.60 Lakh detergent & uniform stock cleanly counted) outside PMS/POS revenue and SA 240 review.',
      summary:
        'Closing stock count of housekeeping chemical drums and valet uniforms.',
      unitNote: 'Amounts in ₹ (INR). Clean physical stock verification.',
      columns: [
        { key: 'code', label: 'Item Code', type: 'text' },
        { key: 'item', label: 'Consumable Item', type: 'text', filterable: true },
        { key: 'value', label: 'Stock Value (₹)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Count Note', type: 'text' },
      ],
      rows: [
        { code: 'HK-04', item: 'Industrial Fabric Softener & Stain Remover', value: 95000, status: 'Physical bin count matches store ledger' },
        { code: 'HK-09', item: 'Bellboy & Steward Tailored Uniforms', value: 65000, status: 'Issued stock reconciled cleanly' },
      ],
      footnote: 'Routine store sheet; irrelevant to Night Audit cash skimming or comp overrides.',
    },
  ],

  calculations: [
    {
      id: 'hot-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT, ₹ Lakh)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-01, calculate Overall Materiality for The Grand Palace Hotel’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 40.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 40,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['hot-ex-01'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹800.00 Lakh (₹8.00 Crore). Applying the engagement benchmark of 5% × ₹800.00 Lakh = ₹40.00 Lakh Overall Materiality.',
      hints: {
        level1: 'Check EX-01 footnote for Draft PBT and the 5% firm benchmark.',
        level2: 'Overall Materiality = 5% × ₹800.00 Lakh.',
        level3: '0.05 × 800 = ₹40.00 Lakh.',
      },
    },
    {
      id: 'hot-calc-02',
      stage: 'testing',
      title: 'Legitimate Post-Year-End Bank Clearing Timing Differences (EX-03, ₹ Lakh)',
      prompt:
        'From EX-01, EX-02, and EX-03, compute the total 31 March 2026 revenue variance proven to be genuine bank clearing / T+2 gateway timing differences settled on 02 April 2026.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 22.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 22,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['hot-ex-01', 'hot-ex-02', 'hot-ex-03'],
      solutionSteps:
        'EX-03 Section 1 verifies: RM-CORP Cheque #78214 (₹10.00L) + POS-FB02 Card/UPI batches (₹8.00L) + POS-SP03 Visa/Mastercard batch (₹4.00L) cleared cleanly on 02 Apr 2026 = ₹22.00 Lakh valid timing difference.',
      hints: {
        level1: 'Inspect EX-03 Section 1 for every amount verified credited into Deccan Commercial Bank on 02 April 2026.',
        level2: 'Sum Cheque #78214 (RM-CORP) + Royal Dining T+2 + Palace Spa T+2.',
        level3: '₹10.00L + ₹8.00L + ₹4.00L = ₹22.00 Lakh.',
      },
    },
    {
      id: 'hot-calc-03',
      stage: 'testing',
      title: 'Net Unrecovered Banquet Cash Skimming Loss (POS-BQ04, ₹ Lakh)',
      prompt:
        'Subtract the verified 02 April bank clearing items from the ₹36.00 Lakh total 31 March shortfall (EX-01 + EX-02 + EX-03) to quantify the actual unrecovered cash skimming loss.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 14.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 14,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['hot-ex-02', 'hot-ex-03'],
      solutionSteps:
        'Gross 31 March Gap = ₹136.00L − ₹100.00L = ₹36.00 Lakh. Less Verified Timing Differences = ₹22.00 Lakh -> Unrecovered Cash Skimming on POS-BQ04 (₹36.00L KOT − ₹22.00L banked) = ₹14.00 Lakh.',
      hints: {
        level1: 'Check POS-BQ04 in EX-02 alongside EX-03 Section 2 (missing safe envelopes #CSH-30/31).',
        level2: 'Net Skimming = ₹36.00 Lakh Gross Gap − ₹22.00 Lakh Cleared Timing (or POS-BQ04 ₹36.00L − ₹22.00L banked).',
        level3: '₹36.00L − ₹22.00L = ₹14.00 Lakh.',
      },
    },
    {
      id: 'hot-calc-04',
      stage: 'testing',
      title: 'Combined Cash Skimming & Unauthorized MD Comp Suite Exposure (₹ Lakh)',
      prompt:
        'Add the net POS-BQ04 cash skimming loss to the unapproved MD Personal Guest complimentary suite rack value in EX-04 (excluding authorized FAM suites) to find Total Irregular Exposure.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 21.50).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 21.5,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['hot-ex-03', 'hot-ex-04'],
      solutionSteps:
        'Net Banquet Cash Skimming (₹14.00 Lakh) + Unapproved MD Complimentary Suites CMP-06..20 in EX-04 (₹7.50 Lakh, excluding authorized ₹2.50L corporate FAM suites) = ₹21.50 Lakh total combined irregularity.',
      hints: {
        level1: 'Check EX-04 to separate authorized tour-leader suites (CMP-01..05) from unapproved MD personal suites (CMP-06..20).',
        level2: 'Combined Exposure = Net Skimming (₹14.00L) + Unapproved MD Suites.',
        level3: '₹14.00L + ₹7.50L = ₹21.50 Lakh.',
      },
    },
  ],

  decisions: [
    {
      id: 'hot-dec-01',
      stage: 'risk-materiality',
      title: 'Separating Year-End Bank Clearing Lags From Cash Skimming (EX-01..EX-03)',
      context:
        'At 31 March close, PMS & POS show ₹136.00 Lakh billed vs. ₹100.00 Lakh banked—a ₹36.00 Lakh shortfall across RM-CORP, POS-FB02, POS-SP03, and POS-BQ04.',
      prompt:
        'Which reconciliation diagnosis accurately interprets the ₹36.00 Lakh gap across EX-01, EX-02, and EX-03?',
      options: [
        {
          id: 'opt-a',
          text: '₹22.00L (RM-CORP ₹10L cheque #78214, FB02 ₹8L, SP03 ₹4L) cleared 02 Apr 2026; only ₹14.00L on POS-BQ04 (missing #CSH-30/31) is skimming.',
        },
        {
          id: 'opt-b',
          text: 'Treat all ₹36.00L lacking a 31 March credit in Deccan Commercial Bank as stolen cash under SA 240 without tracing 02 April 2026 clearing advices or Cheque #78214.',
        },
        {
          id: 'opt-c',
          text: 'Accept GM Kabir Mehta’s claim that the entire ₹36.00 Lakh is a harmless April clearing delay because standard T+2 bank settlement cycles apply equally to physical banquet cash bars as well as credit card and UPI merchant terminals.',
        },
        {
          id: 'opt-d',
          text: 'Write off RM-CORP (₹10.00L) and POS-FB02 (₹8.00L) as theft while accepting POS-BQ04 (₹14.00L) as normal event breakage.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hot-ex-01', 'hot-ex-02', 'hot-ex-03'],
      weight: 1.5,
      standardReference: 'SA 500 & SA 240 (Bank Cut-Off vs. Cash Skimming)',
      debriefExplanation:
        'Cross-checking EX-01 & EX-02 against EX-03 separates ₹22.00L normal bank clearing (02 April cheque & gateway settlements) from ₹14.00L genuine Banquet Cash Bar skimming (missing #CSH-30/31 envelopes + 01:30 IST manual override).',
      hints: {
        level1: 'Trace each of the 3 shortfalls (RM-CORP, POS-FB02/SP03, POS-BQ04) into EX-03.',
        level2: 'Which shortfalls cleared into Deccan Commercial Bank on 02 April vs. showed ₹0.00 April deposit?',
        level3: 'Separate ₹22.00L April clearing lag from ₹14.00L POS-BQ04 cash skimming.',
      },
    },
    {
      id: 'hot-dec-02',
      stage: 'testing',
      title: 'Evaluating the Complimentary Room Override Register (EX-04)',
      context:
        'During 96% sold-out occupancy (28–31 Mar), EX-04 lists 20 complimentary room nights worth ₹10.00 Lakh at rack tariff: 5 Corporate FAM rooms and 15 MD Personal Suites.',
      prompt:
        'How should the auditor evaluate these complimentary room overrides under audit and statutory rules?',
      options: [
        {
          id: 'opt-a',
          text: 'Clear CMP-01..05 (₹2.50L contractual); flag CMP-06..20 (₹7.50L "MD Verbal OK") as override & related-party/GST risk (Ind AS 24/Sec. 188).',
        },
        {
          id: 'opt-b',
          text: 'Treat all 20 complimentary rooms equally as zero-revenue promotional expenses requiring no governance escalation, GST review, or related-party disclosure checks.',
        },
        {
          id: 'opt-c',
          text: 'Disallow CMP-01..05 Corporate FAM rooms because signed tour operator contracts cannot legally include complimentary staff accommodation, while clearing all 15 MD personal suites under implied executive hospitality privilege.',
        },
        {
          id: 'opt-d',
          text: 'Ignore CMP-06..20 since zero cash moved and ₹7.50L sits below ₹40.00L Overall Materiality.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hot-ex-04', 'hot-ex-05'],
      weight: 1,
      standardReference: 'SA 240, Ind AS 24 & Sec. 188',
      debriefExplanation:
        'CMP-01..05 have valid GM + Sales sign-off under contract Clause 6, whereas CMP-06..20 (15 suites, ₹7.50L) bypassed PMS controls for promoter relatives during 96% occupancy—triggering related-party (Ind AS 24 / Sec. 188) and GST Schedule I implications regardless of cash movement.',
      hints: {
        level1: 'Compare the authorization notes for CMP-01..05 vs. CMP-06..20 inside EX-04.',
        level2: 'Remember: related-party benefits without consideration carry qualitative materiality & statutory disclosure/GST risks.',
        level3: 'Clear CMP-01..05 (₹2.50L) and flag CMP-06..20 (₹7.50L) for MD override, Ind AS 24 / Sec. 188, and GST review.',
      },
    },
    {
      id: 'hot-dec-03',
      stage: 'confrontation',
      title: 'Responding to GM Kabir Mehta’s Request for Informal Closure (SA 240 & SA 230)',
      context:
        'In EX-05, GM Kabir Mehta urges keeping Banquet cash shortages and MD suites informal over exit tea, arguing combined exposure (₹21.50L) is below ₹40.00 Lakh OM.',
      dialogue: [
        {
          speaker: 'Kabir Mehta',
          role: 'General Manager, The Grand Palace Hotel',
          statement:
            'Even if ₹14 Lakh cash went missing at the Banquet Bar and MD guests used 15 suites (₹7.5 Lakh), ₹21.5 Lakh is well below your ₹40 Lakh materiality—let’s keep this over exit tea without an Audit Committee memo!',
        },
      ],
      prompt: 'How must the engagement team respond under SA 240, SA 230, and SA 320?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject tea closure: ₹14L skimming & ₹7.5L MD override are qualitatively material (SA 240); expand tests, document (SA 230), escalate to AC.',
        },
        {
          id: 'opt-b',
          text: 'Drop the written Audit Committee escalation because ₹21.50L sits below ₹40.00L Overall Materiality, making both cash skimming and MD suites quantitatively trivial.',
        },
        {
          id: 'opt-c',
          text: 'Restrict discussion to an informal exit-tea chat with GM Mehta once management promises to dock the Banquet Manager’s annual performance bonus internally and verbally report the outcome next quarter.',
        },
        {
          id: 'opt-d',
          text: 'Report the full ₹36.00L variance (including ₹22.00L April clearing) as theft without noting bank credits.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hot-ex-03', 'hot-ex-04', 'hot-ex-05'],
      weight: 1.5,
      standardReference: 'SA 240 (Qualitative Materiality & Escalation to TCWG) & SA 230',
      debriefExplanation:
        'Quantitative materiality (₹40.00L) NEVER shields intentional cash skimming or management override of controls! Under SA 240 & SA 265, suspected fraud (₹14.00L) and undisclosed related-party overrides (₹7.50L) are qualitatively material and require formal documentation (SA 230), expanded substantive cash testing, and written escalation to the Audit Committee.',
      hints: {
        level1: 'Does being below ₹40.00L quantitative materiality excuse intentional fraud or executive override?',
        level2: 'Recall SA 240 rules on suspected fraud/management override communication to Those Charged with Governance.',
        level3: 'Escalate ₹14.00L skimming + ₹7.50L MD overrides formally to the Audit Committee with full SA 230 documentation.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Trace the three 31 March revenue gaps across PMS (EX-01), POS (EX-02), and April Bank Credits (EX-03), plus Complimentary Overrides (EX-04), then record structured findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'hot-smp-01',
        referenceCode: 'RM-CORP',
        area: 'PMS Room Block',
        description: 'Global Pharma Conclave — ₹10.00L Year-End Gap Check',
        recordedAmountLabel: '₹42.00L vs. ₹32.00L',
        vouchingResult:
          'VERIFIED TIMING DIFFERENCE: EX-03 proves Cheque #78214 (deposited 30 Mar) credited in full into Deccan Commercial Bank on 02 Apr 2026 (₹0.00 skimming).',
        linkedExhibitId: 'hot-ex-03',
        hasException: false,
      },
      {
        id: 'hot-smp-02',
        referenceCode: 'POS-FB02/SP03',
        area: 'Dining & Spa POS',
        description: 'Card & UPI Terminals — ₹12.00L Year-End Gap Check',
        recordedAmountLabel: '₹32.00L vs. ₹20.00L',
        vouchingResult:
          'VERIFIED TIMING DIFFERENCE: EX-03 Sahyadri Commercial Bank Merchant Advice confirms ₹8.00L (FB02) + ₹4.00L (SP03) settled normally on 02 Apr 2026 T+2 cycle (₹0.00 skimming).',
        linkedExhibitId: 'hot-ex-03',
        hasException: false,
      },
      {
        id: 'hot-smp-03',
        referenceCode: 'POS-BQ04',
        area: 'Banquet Cash Bar',
        description: 'Ballroom Wedding Lawn Cash Bar — Safe Vault & April Deposit Check',
        recordedAmountLabel: '₹36.00L vs. ₹22.00L',
        vouchingResult:
          'EXCEPTION (SKIMMING): EX-03 confirms ₹0.00 April bank deposit, missing envelopes #CSH-30/31, and 01:30 IST manual sheet edit -> ₹14.00 Lakh cash skimming.',
        linkedExhibitId: 'hot-ex-03',
        hasException: true,
      },
      {
        id: 'hot-smp-04',
        referenceCode: 'CMP-06..20',
        area: 'Comp Room Log',
        description: '15 MD Personal Guest Suites (EX-04) — Authority & Disclosure Check',
        recordedAmountLabel: '₹7.50L Rack Tariff',
        vouchingResult:
          'EXCEPTION: Zero written policy/Controller sign-off ("MD Verbal OK") during 96% occupancy -> related-party / GST Schedule I governance breach.',
        linkedExhibitId: 'hot-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'hot-fnd-01',
        title: 'Finding 1 — Revenue Reconciliation: Timing Differences vs. POS-BQ04 Cash Skimming',
        prompt:
          'Reconcile the ₹36.00L apparent variance across EX-01, EX-02, and EX-03 into verified timing vs. skimming.',
        conditionPlaceholder: 'Bridge ₹136.00L PMS/POS to ₹100.00L banked -> ₹22.00L Apr credit vs ₹14.00L...',
        criteriaPlaceholder: 'Cite SA 500 bank cut-off verification & SA 240 skimming indicators...',
        effectPlaceholder: 'State ₹14.00L missing cash, expanded banquet controls & Audit Committee notice...',
        modelCondition:
          'PMS/POS billed ₹136.00L vs. ₹100.00L banked on 31 Mar (₹36.00L gap). EX-03 clears ₹22.00L (Cheque #78214 ₹10.00L + T+2 Card ₹12.00L) on 02 Apr, leaving ₹14.00L Banquet cash missing (#CSH-30/31).',
        modelCriteria:
          'Under SA 240, intentional cash skimming and manual 01:30 IST night-audit overrides are qualitatively material regardless of ₹40.00L OM.',
        modelEffect:
          'Confirm ₹14.00L skimming loss (do NOT misstate ₹22.00L timing as fraud), expand cash-event vouching, and escalate to the Audit Committee.',
      },
      {
        id: 'hot-fnd-02',
        title: 'Finding 2 — Unauthorized MD Complimentary Suites & Governance Escalation',
        prompt:
          'Document the EX-04 complimentary suite breach and reporting obligations against GM Mehta’s email.',
        conditionPlaceholder: 'Separate 5 valid FAM suites (₹2.50L) from 15 MD suites (₹7.50L)...',
        criteriaPlaceholder: 'Cite Ind AS 24 / Sec. 188, GST Schedule I & SA 240/265...',
        effectPlaceholder: 'State ₹21.50L combined exposure & written Audit Committee escalation...',
        modelCondition:
          'CMP-01..05 (₹2.50L) are contractually authorized, whereas CMP-06..20 gave 15 suites (₹7.50L) to MD relatives on "Verbal OK" while GM Mehta requested informal tea-time closure (EX-05).',
        modelCriteria:
          'SA 240, SA 230, and SA 265 require formal working papers and written Audit Committee escalation; Ind AS 24 / Sec. 188 and GST apply to related-party benefits.',
        modelEffect:
          'Reject informal closure; escalate ₹21.50L combined irregular exposure (₹14.00L skimming + ₹7.50L comp suites) to the Audit Committee and enforce dual-sign PMS locks.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'hot-wq-01',
      title: 'Revenue Reconciliation & SA 240 Fraud Escalation Note (Audit Committee)',
      prompt:
        'Prepare a structured Year-End Revenue Reconciliation & SA 240 Fraud Escalation Note addressed to the Audit Committee of The Grand Palace Hotel (FY 2025–26): (1) reconcile total PMS & POS revenue (EX-01 + EX-02) to 31 March bank deposits and prove which portion reflects verified April bank clearing (EX-03) versus genuine cash skimming; (2) evaluate the Complimentary Room Register (EX-04), separating authorized rooms from unapproved overrides; and (3) justify formal SA 240 / Ind AS 24 escalation over GM Mehta’s informal closure request.',
      guidanceNote:
        'Quote exact numbers: ₹40.00L OM, ₹136.00L PMS/POS, ₹100.00L banked 31 Mar, ₹22.00L April clearing (₹10.00L + ₹8.00L + ₹4.00L), ₹14.00L POS-BQ04 cash skimming, ₹7.50L MD suites (₹21.50L combined), Ind AS 24 / Sec. 188, and SA 240.',
      recommendedWords: '220–320 words',
      modelAnswer: [
        'REVENUE RECONCILIATION & SA 240 FRAUD ESCALATION NOTE — THE GRAND PALACE HOTEL (FY 2025–26)',
        'To: The Audit Committee (TCWG), The Grand Palace Hotel | Overall Materiality: ₹40.00 Lakh (5% of ₹800.00L Draft PBT)',
        '1. Year-End Block Revenue Reconciliation (28–31 March 2026):',
        'Total Recorded Revenue = ₹136.00 Lakh (PMS Rooms ₹68.00L + POS Outlets ₹68.00L) vs. Banked by 31 March = ₹100.00 Lakh, showing a ₹36.00 Lakh closing gap. Cross-checking EX-03 proves:',
        '• Legitimate Clearing Timing Differences (₹22.00 Lakh — No Fraud): RM-CORP Cheque #78214 (₹10.00L) + POS-FB02 Card/UPI (₹8.00L) + POS-SP03 Card (₹4.00L) all credited cleanly on 02 April 2026.',
        '• Genuine Banquet Cash Skimming (₹14.00 Lakh — SA 240 Fraud): On POS-BQ04 (₹36.00L cash bar vs. ₹22.00L banked), ₹0.00 cleared in April, safe envelopes #CSH-30 & #CSH-31 are missing, and night-audit sheets were overwritten at 01:30 IST.',
        '2. Complimentary Room Override Evaluation (EX-04):',
        'While CMP-01..05 (₹2.50L) were duly approved corporate FAM rooms, CMP-06..20 zero-rated 15 Luxury Suites (₹7.50L rack tariff) on "MD Verbal OK" without Board policy, triggering related-party disclosure (Ind AS 24 / Sec. 188) and GST Schedule I scrutiny.',
        '3. SA 240 Escalation & Control Remediation:',
        'Reject GM Mehta’s informal closure request (EX-05): although ₹21.50 Lakh combined exposure (₹14.00L skimming + ₹7.50L MD suites) sits below ₹40.00L quantitative materiality, fraud and executive override are qualitatively material under SA 240. Expand forensic cash verification, disable manual night-sheet edits, lock PMS complimentary overrides, and issue this formal escalation to the Audit Committee.',
      ],
      keyTerms: [
        { term: '22.00', aliases: ['timing', '10.00', '02 April'] },
        { term: '14.00', aliases: ['POS-BQ04', 'skimming', 'CSH-30'] },
        { term: '7.50', aliases: ['15', 'CMP-06', '21.50'] },
        { term: 'SA 240', aliases: ['qualitatively material'] },
        { term: 'Audit Committee', aliases: ['Ind AS 24', 'Sec. 188'] },
      ],
      rubric: [
        {
          id: 'hot-r1',
          criterion: 'Accurate Revenue Bridge & Timing-Difference Exclusion (₹22.00L)',
          detail:
            'Reconciles ₹136.00L to ₹100.00L banked (₹36.00L gap) and proves ₹22.00L cleared on 02 Apr (₹10.00L Chq #78214 + ₹8.00L + ₹4.00L T+2 cards).',
          maxPoints: 7,
        },
        {
          id: 'hot-r2',
          criterion: 'Banquet Cash Skimming Proof (₹14.00L on POS-BQ04)',
          detail:
            'Isolates ₹14.00L missing Banquet cash (#CSH-30/31 envelopes, zero April credit, 01:30 IST night-sheet override) under SA 240.',
          maxPoints: 6,
        },
        {
          id: 'hot-r3',
          criterion: 'Complimentary Register Split & Related-Party / GST Exposure (₹7.50L)',
          detail:
            'Clears CMP-01..05 (₹2.50L) and flags CMP-06..20 (15 MD suites = ₹7.50L, combined ₹21.50L) citing Ind AS 24 / Sec. 188 & GST.',
          maxPoints: 6,
        },
        {
          id: 'hot-r4',
          criterion: 'Qualitative Materiality & Audit Committee Escalation',
          detail:
            'Rejects GM informal tea closure despite ₹21.50L < ₹40.00L OM, escalates formally to Audit Committee (SA 240/SA 230), and recommends PMS/vault lock controls.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Build the bridge from ₹136.00L recorded -> ₹100.00L banked -> ₹22.00L April clearing -> ₹14.00L Banquet cash skimming, then add ₹7.50L MD suites.',
        level2:
          'Explain why ₹21.50L (< ₹40.00L OM) STILL mandates formal Audit Committee escalation under SA 240 qualitative materiality.',
        level3:
          'Quote ₹22.00L clearing lag, ₹14.00L POS-BQ04 skimming, ₹7.50L MD comp suites (₹21.50L combined), SA 240, Ind AS 24 / Sec. 188, and Audit Committee.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'hot-iss-01',
      title: 'Cross-Exhibit Twist — Clearing Timing Lags (₹22.00L) vs. Genuine Skimming (₹14.00L)',
      summary:
        'Cross-checked EX-01 & EX-02 (₹36.00L closing bank shortfall) against EX-03 (02 Apr bank statement & Merchant Advice) to separate ₹22.00L legitimate timing lags (RM-CORP ₹10.00L + POS-FB02 ₹8.00L + POS-SP03 ₹4.00L) from ₹14.00L true Banquet cash skimming (#CSH-30/31 missing).',
      provingExhibitIds: ['hot-ex-01', 'hot-ex-02', 'hot-ex-03'],
      standardReference: 'SA 500 & SA 240 (Bank Cut-Off vs. Cash Skimming)',
      detectionCalculationIds: ['hot-calc-02', 'hot-calc-03'],
      detectionDecisionIds: ['hot-dec-01'],
      detectionRequiredExhibitIds: ['hot-ex-01', 'hot-ex-02', 'hot-ex-03'],
    },
    {
      id: 'hot-iss-02',
      title: 'Unauthorized MD Complimentary Suites (₹7.50L) & Combined Exposure (₹21.50L)',
      summary:
        'Separated 5 authorized FAM rooms (₹2.50L) from 15 unapproved MD Personal Suites (₹7.50L) in EX-04, computing ₹21.50L combined exposure and flagging Ind AS 24 / Sec. 188 & GST Schedule I implications.',
      provingExhibitIds: ['hot-ex-04'],
      standardReference: 'Ind AS 24 & Sec. 188, Companies Act, 2013',
      detectionCalculationIds: ['hot-calc-01', 'hot-calc-04'],
      detectionDecisionIds: ['hot-dec-02'],
    },
    {
      id: 'hot-iss-03',
      title: 'Rejecting Informal Closure — Qualitative Materiality & Audit Committee Escalation (SA 240)',
      summary:
        'Refused GM Kabir Mehta’s request to close over exit tea despite ₹21.50L < ₹40.00L OM, documented SA 230 working papers, and escalated cash skimming and executive overrides formally to the Audit Committee.',
      provingExhibitIds: ['hot-ex-05'],
      standardReference: 'SA 240 (Fraud Escalation & Qualitative Materiality) & SA 230',
      detectionDecisionIds: ['hot-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 'hot-fu-01',
      question:
        'Why must a hotel auditor verify early-April merchant gateway settlements and cheques-in-transit before concluding that a 31 March PMS/POS-to-bank shortfall represents cash skimming?',
      standardReference: 'SA 500 & SA 240 (Hotel Cut-Off & Skimming Verification)',
      suggestedAnswer:
        'Hospitality card/UPI settlements follow T+1/T+2 banking cycles and corporate cheques deposited near 31 March clear on 01–03 April. Failing to verify April clearing (EX-03) would falsely brand ₹22.00 Lakh of legitimate collections as theft—whereas testing subsequent bank credits cleanly isolates the ₹14.00 Lakh unbanked Banquet cash (#CSH-30/31) as genuine skimming.',
    },
    {
      id: 'hot-fu-02',
      question:
        'The GM argues that ₹21.50 Lakh of combined skimming and unapproved MD suites is below Overall Materiality (₹40.00 Lakh) and requires no Audit Committee escalation. Evaluate this argument under SA 240.',
      standardReference: 'SA 240 & SA 320 (Qualitative Materiality of Fraud)',
      suggestedAnswer:
        'Invalid argument. Under SA 240 and SA 320, misstatements involving intentional fraud (night-audit sheet tampering and missing vault cash) or senior management override (MD zero-tariff suites) are qualitatively material regardless of rupee size—and must be communicated on a timely basis to Those Charged with Governance (Audit Committee).',
    },
    {
      id: 'hot-fu-03',
      question:
        'What statutory and tax exposures arise when a hotel Managing Director overrides PMS tariffs to grant peak-season suites free of charge to personal relatives?',
      standardReference: 'Ind AS 24, Sec. 188 & GST Schedule I',
      suggestedAnswer:
        'Unapproved promoter-relative giveaways during 96% peak occupancy represent undisclosed related-party transactions / benefits requiring evaluation under Ind AS 24 and Sec. 188 of the Companies Act, 2013, potential GST valuation on supplies to related persons without consideration under Schedule I, and tax disallowance / perquisite scrutiny.',
    },
  ],
};
