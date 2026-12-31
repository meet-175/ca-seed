import type { InterCaseDefinition } from './types';

export const SPECIALIZED_BUSY_SEASON_EXTENSION: InterCaseDefinition = {
  id: 'capstone-busy-season',
  clientId: 'busy-season',
  caseCode: 'INT-BS-CAP',
  mode: 'inter',
  title: 'Deshmukh & Associates — Busy Season Audit Files & Evidence Review',
  subtitle:
    'CA Inter Paper 5 · Master Capstone · 4 Client Evidence Packs, Cross-File Confirmations & Manager Review Notes Memorandum',
  auditType: 'April 15 Multi-Client Manager Review Desk (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 6,
    testing: 18,
    confrontation: 4,
    'written-report': 11,
    debrief: 5,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Busy Season Manager Desk Recap — SA 220 Quality, Cross-File Evidence & Reporting',
      penaltyPoints: 3,
      summary:
        'Core CA Inter Paper 5 principles governing engagement quality under partner pressure, corroborating management packs against external confirmations, and audit reporting conclusions.',
      keyPoints: [
        'SA 220 Engagement Quality vs. Fee Pressure: Low audit fees or partner sign-off deadlines cannot justify omitting necessary audit procedures or relying uncritically on client explanations.',
        'Corroborating Internal Schedules with Independent External Evidence (SA 500 & SA 505): Management handovers, unmodified prior-year reports, or clean internal checklists must still be verified against bank confirmations, MCA charge filings, and independent operational data.',
        'First-Year Audits & Opening Balances (SA 510 & SA 710): An incoming auditor cannot blindly rely on a predecessor auditor’s report where opening liabilities, assets, or accounting policies appear unsupported against third-party records.',
        'Going Concern (SA 570) vs. Modified Opinions (SA 705) vs. EoM (SA 706): Material uncertainty regarding going concern requires a dedicated "Material Uncertainty Related to Going Concern" section when adequately disclosed (never an Emphasis of Matter), and uncorrected material misstatements require a Qualified or Adverse opinion under SA 705.',
      ],
      references: [
        'SA 220 — Quality Control for an Audit of Financial Statements',
        'SA 230 — Audit Documentation & SA 240 — Fraud Responsibilities',
        'SA 500 — Audit Evidence, SA 501 — Inventory & SA 505 — Confirmations',
        'SA 510 — Initial Audit Engagements (Opening Balances) & SA 710 — Comparatives',
        'SA 520 — Analytical Procedures & SA 550 — Related Parties',
        'SA 570 — Going Concern, SA 705 — Modifications & SA 450 — Misstatements',
        'Companies Act, 2013 Sec. 188, Sec. 12A / Form 10B',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Review each of the 4 client evidence packs (EX-01 through EX-04) alongside the Cross-Client External Confirmations & Registry Pack (EX-05).',
        level2:
          'Separate the 5 substantive audit evidence packs (EX-01..EX-05) from firm pantry/cab vouchers (EX-06) and administrative lease/AMC/ISO records (EX-07).',
        level3:
          'Flag EX-01 through EX-05. Leave EX-06 and EX-07 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Kaveri Spinning’s 5% planning materiality from Draft PBT (₹960.00 Lakhs) in EX-01, and compare all four clients’ EX-01..EX-04 schedules against EX-05 external records.',
        level2:
          'Check Kaveri’s PBT (₹960.00 L) × 5%, and trace Vindhya Tech’s MCA CHG-1 / Axis Commercial Bank confirmation & R&D payroll records in EX-05 back to its FY25 closing balance sheet in EX-04.',
        level3:
          'Kaveri 5% OM = ₹48.00 L; Vindhya Tech’s omitted ₹410 L loan + ₹260 L unsupported software IP turns opening equity negative (−₹50 L) alongside a loan recall notice.',
      },
      testing: {
        level1:
          'Quantify: (1) Kaveri Spinning’s Bin 22 NRV loss + disputed export debtor allowance; (2) Grand Palace Hotel’s unbanked room + banquet cash variance; and (3) Vindhya Tech’s opening net-worth restatement.',
        level2:
          'Kaveri = (₹185 − ₹65) + ₹110 = ₹230 L; Grand Palace = (₹2,480 − ₹2,290) + (₹285 − ₹237) = ₹238 L; Vindhya = (₹590 − ₹180) + (₹340 − ₹80) = ₹670 L.',
        level3:
          'Enter ₹230.00 L for Kaveri, ₹238.00 L for Grand Palace, and ₹670.00 L for Vindhya Tech. Under SA 570, always use a dedicated Material Uncertainty Related to Going Concern section (never Emphasis of Matter).',
      },
      confrontation: {
        level1:
          'Hold firm on SA 220 quality during Engagement Partner Ravi Sharma’s April 15 partner sign-off conference.',
        level2:
          'Do not accept pending management emails for Grand Palace Hotel or waive SA 510 opening-balance verification on Vindhya Tech solely due to low fees.',
        level3:
          'Insist on SA 240 TCWG escalation for Grand Palace (₹238 L), SA 510/570/705 restatement & going-concern review on Vindhya Tech (₹670 L), and complete Form 10B / RPT documentation on Aasha and Kaveri.',
      },
      'written-report': {
        level1:
          'Draft a structured Manager Review Note covering Client A (Kaveri Spinning), Client B (Aasha Foundation), Client C (Grand Palace Hotel), and Client D (Vindhya Tech).',
        level2:
          'Quote exact quantified figures per client: Kaveri (₹230 L P&L + ₹1,170 L RPT / ₹150 L markup), Aasha (₹54 L CSR exception turning ₹25 L surplus to −₹29 L unrestricted deficit; ₹40 L FCRA clean), Grand Palace (₹238 L cash gap), and Vindhya Tech (₹670 L restatement -> −₹50 L net worth & Apr 10 Loan Recall).',
        level3:
          'Specify governing SAs per client (SA 550/505/501, SA 230/Sec. 12A, SA 240/520, SA 510/570 MURGC/705) and your immediate sign-off hold instructions.',
      },
    },
  },

  briefing: {
    clientName: 'Deshmukh & Associates — April 15 War Room Binder',
    entityProfile:
      '4 Concurrent Year-End Audits (FY 2025–26): Kaveri Spinning (₹9,600 L) · Aasha Foundation (₹420 L) · Grand Palace Hotel (₹3,200 L) · Vindhya Tech (₹2,400 L)',
    roleTitle: 'Audit Manager — Busy Season Review & Sign-Off Desk',
    reportingPeriod: 'Year Ended 31 March 2026 (Field Workpapers & Confirmations Pack)',
    applicableStandards: [
      'SA 220 — Quality Control & SA 230 — Audit Documentation',
      'SA 240 — Fraud & SA 520 — Analytical Procedures',
      'SA 500 — Audit Evidence, SA 501 — Physical Inventory & SA 505 — Confirmations',
      'SA 510 — Opening Balances, SA 550 — Related Parties & SA 570 — Going Concern',
      'SA 705 — Modifications, SA 710 — Comparatives & Companies Act / Income Tax Act',
    ],
    background: [
      'While juggling 15 Manager Attention Tokens on the War Room board, your four field seniors uploaded concise working-paper evidence packs for each client (EX-01 through EX-04) together with independent external confirmations, MCA charge searches, and bank/settlement extracts (EX-05).',
      'Your April 15 War Room summary shows loud escalation pressure from Kaveri Spinning (high initial noise) and Grand Palace Hotel (PMS variance warning), whereas Vindhya Tech carries a quiet 18% field status score backed by a predecessor auditor’s unmodified FY 2024–25 report.',
      'Audit every client file carefully, filter out routine administrative vouchers, reconcile external confirmations against client schedules, resist commercial shortcuts from Partner Engagement Partner Ravi Sharma, and issue formal Manager Review Notes across all four engagements.',
    ],
    objectives: [
      'Review the four client evidence packs (EX-01..EX-04) alongside independent external confirmations and registries (EX-05), separating non-audit administrative files.',
      'Compute Kaveri Spinning’s 5% overall materiality (EX-01) and quantify the exact adjustments on Kaveri, Aasha Foundation, Grand Palace Hotel, and Vindhya Tech.',
      'Corroborate client-submitted schedules against independent bank, MCA, payroll, and POS records before deciding file sign-off readiness.',
      'Draft four client-wise Manager Review Notes specifying misstatements, statutory/standard authorities, and sign-off conditions.',
    ],
    financialSnapshot: [
      {
        label: 'Client A · Kaveri Spinning',
        value: '₹9,600.00 L Rev · ₹960.00 L PBT',
        sublabel: 'Statutory Audit · Due Apr 18 · RPT ₹1,170 L',
      },
      {
        label: 'Client B · Aasha Foundation',
        value: '₹420.00 L Receipts · ₹25.00 L Surplus',
        sublabel: 'NGO Audit · Due Apr 17 · Restricted & FCRA',
      },
      {
        label: 'Client C · Grand Palace Hotel',
        value: '₹3,200.00 L Rev · ₹360.00 L PBT',
        sublabel: 'Hospitality · Due Apr 19 · 95% Occupancy',
      },
      {
        label: 'Client D · Vindhya Tech',
        value: '₹2,400.00 L Rev · ₹620.00 L Equity',
        sublabel: 'First-Year Audit · Due Apr 20 · Predecessor Clean',
      },
    ],
    partnerMemo:
      'Quality Control Partner Note: "Surface risk meters only track senior escalations and deadline noise. A quiet file signed off without checking third-party confirmations and MCA records can still sink the firm."',
  },

  exhibits: [
    {
      id: 'bs-ex-01',
      code: 'EX-01',
      title: 'Client A Evidence Pack — Kaveri Spinning Mills Ltd. (RPT, Debtors & Bin 22)',
      category: 'Client A · Statutory Audit',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes Kaveri Spinning’s Draft PBT (₹960.00 L -> 5% OM = ₹48.00 L), documents ₹1,170.00 L yarn purchases from promoter-linked Sri Balaji Traders (₹150.00 L above market benchmark, omitted from RPT note), tracks ₹420.00 L non-responding export debtors, and records Bin 22 water-damaged cotton bales (₹185.00 L book cost vs. ₹65.00 L NRV = ₹120.00 L write-down).',
      summary:
        'Draft P&L bridge, related-party yarn ledger, export receivable ageing, and Bin 22 cotton count.',
      unitNote: 'Amounts in ₹ Lakhs (₹1 Crore = ₹100.00 Lakhs). Draft PBT = ₹960.00 Lakhs.',
      columns: [
        { key: 'area', label: 'Audit Area / Party', type: 'text', filterable: true },
        { key: 'bookAmount', label: 'Book Figure (₹ L)', type: 'currency', align: 'right' },
        { key: 'evidence', label: 'Field Working Paper & Exception Note', type: 'text' },
      ],
      rows: [
        { area: 'Draft Revenue & PBT Summary', bookAmount: 960.0, evidence: 'Revenue ₹9,600.00 L − COGS ₹6,720.00 L − Overheads ₹1,920.00 L = Draft PBT ₹960.00 L' },
        { area: 'RPT Purchases — Sri Balaji Traders', bookAmount: 1170.0, evidence: 'Promoter HUF entity (Sec. 188 / Ind AS 24); market benchmark = ₹1,020.00 L (₹150 L markup; omitted from RPT draft)' },
        { area: 'Non-Responding Export Debtors (SA 505)', bookAmount: 420.0, evidence: '₹310.00 L received in Apr 1–12 bank statement (EX-05); balance ₹110.00 L (Riva Knitwear) disputed on quality' },
        { area: 'Bin 22 Water-Damaged Cotton Bales', bookAmount: 185.0, evidence: 'March roof-leak lots counted in Bin 22; independent textile valuer salvage NRV = ₹65.00 L (₹120.00 L impairment)' },
      ],
      footnote:
        'Quantified P&L misstatements: Bin 22 NRV ₹120.00 L + Disputed Debtor ₹110.00 L = ₹230.00 L PBT reduction (Adjusted PBT ₹730.00 L), plus ₹1,170.00 L RPT disclosure omission.',
    },
    {
      id: 'bs-ex-02',
      code: 'EX-02',
      title: 'Client B Evidence Pack — Aasha Educational Foundation (Grants, Form 10B & FCRA)',
      category: 'Client B · NGO Audit',
      date: '14 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'NGO Field Senior — Form 10B Working File',
      referenceNo: 'DA/AASHA/2025-26/B2',
      evidenceRationale:
        'Shows Restricted CSR grant diversion of ₹24.00 L to trustee office interiors plus ₹30.00 L unspent CSR cash commingled into the General Current Account (total ₹54.00 L grant exception turning ₹25.00 L reported surplus into −₹29.00 L unrestricted deficit), while ₹40.00 L FCRA closing cash reconciles.',
      summary:
        'Grant receipts & expenditure reconciliation, CSR utilization certificate review, and FCRA fund summary.',
      sections: [
        {
          heading: '1. Fund-Wise Receipts & Expenditure Reconciliation (FY 2025–26)',
          paragraphs: [
            '• Unrestricted General Donations: ₹140.00 L received − ₹115.00 L routine school operations = ₹25.00 L Reported Unrestricted Surplus (carried into Draft Financials).',
            '• Vidya Deep Restricted CSR Grant (Scholarship Only): ₹180.00 L received; field vouching verified 120 student hostel & tuition vouchers totaling ₹126.00 L. Of the remaining ₹54.00 L: (a) ₹24.00 L was spent on Trustee Administrative Wing teak paneling without donor approval or Utilization Certificate (UC), and (b) ₹30.00 L unspent CSR balance was transferred into the Unrestricted General Current Account instead of being held as a Restricted Unspent Grant Liability.',
            '• Impact on Form 10B & Income Statement: Treating the ₹54.00 L restricted shortfall/misapplication as absorbed within general operations masks an unrestricted fund deficit (₹25.00 L − ₹54.00 L = −₹29.00 L) and risks Charity Commissioner & Sec. 11/12A exemption objections.',
          ],
        },
        {
          heading: '2. FCRA Foreign Contribution Summary (Reconcile vs. EX-05)',
          paragraphs: [
            '• Global Literacy Fund (FCRA Designated Bank Account): ₹100.00 L inward remittance received; ₹60.00 L rural e-library disbursements vouched with signed school headmaster receipts; Expected Closing FCRA Bank Balance = ₹40.00 L (verify against independent bank confirmation in EX-05).',
          ],
        },
      ],
    },
    {
      id: 'bs-ex-03',
      code: 'EX-03',
      title: 'Client C Evidence Pack — Grand Palace Hotel Pvt. Ltd. (PMS Occupancy & Banquet POS)',
      category: 'Client C · Hotel Audit',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles Hotel Draft PBT (₹360.00 L -> 5% OM = ₹18.00 L), exposes ₹190.00 L unbanked PMS room revenue (₹2,480 L PMS vs. ₹2,290 L ledger) and ₹48.00 L unrecorded wedding banquet cash settlements (₹285 L kitchen-linked billing vs. ₹237 L booked) = ₹238.00 L suspected cash skimming.',
      summary:
        'Hotel P&L summary, Property Management System (PMS) room-night reconciliation, complimentary log, and banquet POS comparison.',
      unitNote: 'Amounts in ₹ Lakhs. Lender covenant mandates PBT >= ₹280.00 L; Draft PBT = ₹360.00 L.',
      columns: [
        { key: 'stream', label: 'Hotel Revenue / Control Area', type: 'text', filterable: true },
        { key: 'operational', label: 'PMS / Kitchen Record (₹ L)', type: 'currency', align: 'right' },
        { key: 'booked', label: 'General Ledger (₹ L)', type: 'currency', align: 'right' },
        { key: 'variance', label: 'Audit Observation', type: 'text' },
      ],
      rows: [
        { stream: 'Room Tariff Revenue (120 Rooms @ 95% Occ.)', operational: 2480.0, booked: 2290.0, variance: '₹190.00 L cash/EDC receipts missing from Ledger (corroborate vs. EX-05 Bank)' },
        { stream: 'Wedding Banquet POS Events (18 Events)', operational: 285.0, booked: 237.0, variance: 'Kitchen F&B consumption (₹119.70 L @ 42% cost) supports ₹285 L; ₹48.00 L cash missing' },
        { stream: 'Complimentary Room Overrides (420 Nights)', operational: 26.0, booked: 0.0, variance: 'Signed solely by Hotel Manager R. Malhotra without MD / SOP approval' },
        { stream: 'Other F&B, Spa & Draft Cost Summary', operational: 673.0, booked: 673.0, variance: 'Booked ₹673.00 L + ₹2,290 + ₹237 = ₹3,200.00 L Revenue; Costs ₹2,840.00 L -> PBT ₹360.00 L' },
      ],
      footnote:
        'Combined Room + Banquet POS variance = ₹190.00 L + ₹48.00 L = ₹238.00 L vs. ₹18.00 L materiality. Hotel Manager claims reconciliation email will follow next week.',
    },
    {
      id: 'bs-ex-04',
      code: 'EX-04',
      title: 'Client D Evidence Pack — Vindhya Tech Solutions Pvt. Ltd. (Predecessor Handover)',
      category: 'Client D · First-Year Audit',
      date: '14 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'Incoming Audit Senior — SA 510 Initial Audit File (Junior Meter: 18%)',
      referenceNo: 'DA/VINDHYA/2025-26/D1',
      evidenceRationale:
        'Presents the calm surface file (18% Junior Risk Meter, clean predecessor report by S.K. Kulkarni & Co., ₹340.00 L Software IP, ₹180.00 L borrowings, ₹620.00 L Opening Equity). Pairing EX-04 with EX-05 exposes ₹410.00 L omitted debt and ₹260.00 L fictitious IP.',
      summary:
        'FY 2024–25 Predecessor Auditor handover summary, opening Balance Sheet balances, and current-year file status.',
      sections: [
        {
          heading: '1. Predecessor Handover & Opening Balance Sheet (as at 01 April 2025)',
          paragraphs: [
            '• Junior Field Note (Current Risk Meter: 18%): Outgoing auditors S.K. Kulkarni & Co. issued an Unmodified Clean Audit Report for FY 2024–25 on 04 September 2025 (Reported Revenue: ₹2,400.00 L; Reported PAT: ₹140.00 L). Because the fee quote is modest and the prior report is clean, Partner Engagement Partner Ravi Sharma suggested relying on opening balances without re-auditing FY 2024–25 schedules.',
            '• Audited Opening Balance Sheet Summary: Property, Plant & Equipment ₹260.00 L; Internally Capitalized Intangible Software IP ("Vindhya-AI Core" + ERP) ₹340.00 L; Trade Receivables ₹290.00 L; Cash & Other Current Assets ₹90.00 L; Total Assets = ₹980.00 L.',
            '• Audited Opening Equities & Liabilities: Share Capital & Reserves (Opening Equity) ₹620.00 L; Short-Term Borrowings ₹180.00 L; Trade Payables & Provisions ₹180.00 L; Total = ₹980.00 L.',
          ],
        },
        {
          heading: '2. Handover Note on Capitalized Software IP & Predecessor Scope',
          paragraphs: [
            '• Predecessor Working Paper Remark: "Intangible Software IP (₹340.00 L) comprises ₹80.00 L licensed Oracle/ERP modules and ₹260.00 L paid to third-party AI engineering contractor Narmada Softech LLP against stage-completion certificates signed by MD. Technical sprint logs and server deployment were not independently inspected; minor ROC charge fee reconciliation marked for next auditor."',
          ],
        },
      ],
    },
    {
      id: 'bs-ex-05',
      code: 'EX-05',
      title: 'Cross-Client Independent Bank Confirmations, MCA Registry & Operations Pack',
      category: 'Independent External Evidence',
      date: '15 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'External Confirmations Desk — Banks, MCA21 Portal & HR/Payroll Extracts',
      referenceNo: 'DA/EXT-CONF/2025-26/05',
      evidenceRationale:
        'Crucial independent evidence pack across all 4 clients: proves Kaveri ₹310 L subsequent bank receipts, Aasha ₹40 L FCRA balance cleanly reconciled, Grand Palace ₹238 L cash shortfall vs. EDC/bank credits, AND uncovers Vindhya Tech’s omitted ₹410 L Meridian Bank loan + Apr 10 Recall Notice + ₹260 L hollow Narmada Softech shell IP.',
      summary:
        'Direct SA 505 bank confirmations, MCA Index of Charges, merchant card settlement reports, and developer payroll/Git logs.',
      sections: [
        {
          heading: '1. Kaveri Spinning, Aasha Foundation & Grand Palace Hotel External Extracts',
          paragraphs: [
            '• Client A (Kaveri Spinning — Subsequent Export Receipts Apr 1–12): Deccan Commercial Bank Export EEFC Bank Statement confirms ₹310.00 L realization from European buyers. Remaining ₹110.00 L (Riva Knitwear Exports) emailed SA 505 reply disputing moisture damage in March shipments.',
            '• Client B (Aasha Foundation — FCRA National Industrial Bank New Delhi Confirmation): Balance as at 31 March 2026 confirmed at ₹40.00 L with zero unauthorized domestic transfers; matches EX-02 FCRA fund balance (₹100 L received − ₹60 L spent = ₹40 L).',
            '• Client C (Grand Palace Hotel — Axis EDC & Bank Deposit Credits): Total FY 2025–26 bank credits for Rooms + Banquets total ₹2,527.00 L (matching Ledger ₹2,290.00 L + ₹237.00 L), leaving ₹190.00 L Room Revenue + ₹48.00 L Banquet cash unaccounted for vs. PMS and Kitchen consumption logs.',
          ],
        },
        {
          heading: '2. Client D (Vindhya Tech Solutions) — Meridian Bank Confirmation, MCA CHG-1 & R&D Dump',
          paragraphs: [
            '• Axis Commercial Bank SA 505 Direct Confirmation & MCA21 Index of Charges: Confirms total sanctioned & drawn Term Loan + Working Capital Facility of ₹590.00 L as at 31 March 2025 and 31 March 2026 (comprising ₹180.00 L booked working capital OD PLUS an unrecorded ₹410.00 L Term Loan under MCA Charge ID DEMOCHG123456 dated 14 February 2025 secured against all Receivables & IP).',
            '• Bank Covenant Breach & Recall Notice (Dated 10 April 2026): Axis Commercial Bank issued a formal Loan Recall Notice demanding ₹590.00 L within 21 days following overdue principal instalments and negative Debt Service Cover.',
            '• Git Repository Log & Vendor/Payroll Match: Vindhya Tech employs 14 maintenance support engineers (zero AI R&D payroll hours). MCA Search on "Narmada Softech LLP" (paid ₹260.00 L out of the ₹340.00 L Software IP using proceeds of the unrecorded ₹410.00 L loan) shows zero employees, registered at MD’s personal residence, and 0 lines of production code deployed.',
          ],
        },
      ],
    },
    {
      id: 'bs-ex-06',
      code: 'EX-06',
      title: 'Deshmukh & Associates War-Room Pantry, Stationery & Late Cab Vouchers',
      category: 'Firm Admin Records (Routine)',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine firm office pantry, printing toner, and late-night article-clerk cab reimbursements (₹0.48 L) unrelated to financial misstatements of Clients A–D.',
      summary: 'April 1–14 War Room administrative expense vouchers of Deshmukh & Associates.',
      unitNote: 'Amounts in ₹ Lakhs (Audit Firm internal overhead — not client audit evidence).',
      columns: [
        { key: 'voucher', label: 'Firm Admin Voucher', type: 'text', filterable: true },
        { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { voucher: 'War-Room Tea, Snacks & Dinner (12 Days)', amount: 0.22, note: 'Approved by Office Manager; unrelated to client opinions' },
        { voucher: 'Laser Printer Toner & Binding Spiral Stock', amount: 0.14, note: 'Matched to stationery vendor GST invoice' },
        { voucher: 'Article Clerk Late-Night Cab Reimbursements', amount: 0.12, note: 'Uber receipts verified by Manager; routine firm overhead' },
      ],
    },
    {
      id: 'bs-ex-07',
      code: 'EX-07',
      title: 'Client Compliance Folder — Fire NOC, Lift Maintenance & ISO Certificates',
      category: 'Non-Financial Certificates (Routine)',
      date: '12 April 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Client Facility Compliance Desk',
      referenceNo: 'DA/ADMIN/NOC-2026',
      evidenceRationale:
        'Routine municipal fire NOC, elevator AMC, and ISO quality certificates containing no accounting errors or financial statement assertions.',
      summary: 'Routine municipal and safety renewals across client premises.',
      sections: [
        {
          heading: 'Routine Operational Certificates Verified',
          paragraphs: [
            '• Grand Palace Hotel: Municipal Fire Safety NOC valid through 31 December 2026 and Schindler Elevator annual AMC paid cleanly (₹1.80 L).',
            '• Kaveri Spinning Mills Ltd.: Maharashtra Pollution Control Board air-emission monitoring report & ISO 9001:2015 textile quality certificate current without penalty notices.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'bs-calc-01',
      stage: 'risk-materiality',
      title: 'Client A (Kaveri Spinning) — Overall Planning Materiality (₹ Lakhs)',
      prompt:
        'Using Kaveri Spinning Mills Ltd.’s 5% Draft PBT planning benchmark from EX-01, compute Overall Materiality (in ₹ Lakhs).',
      expectedValue: 48,
      tolerance: 0.5,
      unitLabel: '₹ Lakhs',
      formatHint: 'Overall Materiality = 5% × Draft PBT (₹960.00 Lakhs)',
      solutionSteps:
        'From EX-01, Kaveri Draft PBT = ₹9,600.00 − ₹6,720.00 − ₹1,920.00 = ₹960.00 Lakhs. At 5%, Overall Materiality = 0.05 × 960.00 = ₹48.00 Lakhs.',
      hints: {
        level1: 'Apply the 5% materiality percentage to Kaveri Spinning’s Draft PBT in EX-01.',
        level2: 'Draft PBT = ₹960.00 Lakhs. Multiply by 5%.',
        level3: '5% × ₹960.00 Lakhs = ₹48.00 Lakhs.',
      },
    },
    {
      id: 'bs-calc-02',
      stage: 'testing',
      title: 'Client A (Kaveri Spinning) — Quantified P&L Misstatements (₹ Lakhs)',
      prompt:
        'Calculate Kaveri Spinning’s total quantified pre-tax P&L adjustment combining Bin 22 cotton NRV write-down and unconfirmed disputed export receivables from EX-01 & EX-05 (excluding RPT pricing disclosures; in ₹ Lakhs).',
      expectedValue: 230,
      tolerance: 1,
      unitLabel: '₹ Lakhs',
      formatHint: '(Bin 22 Cost ₹185 − NRV ₹65) + Disputed Export Debtor (₹420 − ₹310 Subsequent Receipts)',
      solutionSteps:
        'Bin 22 Cotton Write-Down = ₹185.00 − ₹65.00 = ₹120.00 L. Disputed Riva Knitwear Export Debtor (uncollected post Apr 12) = ₹420.00 − ₹310.00 = ₹110.00 L. Total PBT Adjustment = ₹120.00 + ₹110.00 = ₹230.00 L (Adjusted PBT = ₹730.00 L).',
      hints: {
        level1: 'Add the Bin 22 Ind AS 2 NRV impairment to the uncollected/disputed balance of Export Debtors.',
        level2: 'Bin 22 loss = ₹185 − ₹65 = ₹120 L. Export debtor gap after ₹310 L post-year-end receipt = ₹110 L.',
        level3: '₹120.00 + ₹110.00 = ₹230.00 Lakhs.',
      },
    },
    {
      id: 'bs-calc-03',
      stage: 'testing',
      title: 'Client C (Grand Palace Hotel) — Total Suspected Cash Skimming Variance (₹ Lakhs)',
      prompt:
        'Using EX-03 and EX-05, quantify the total unbanked/unrecorded revenue variance across PMS Room Tariffs and Banquet POS events at Grand Palace Hotel (in ₹ Lakhs).',
      expectedValue: 238,
      tolerance: 1,
      unitLabel: '₹ Lakhs',
      formatHint: '(PMS Room Revenue − Ledger Room Revenue) + (Kitchen-Supported Banquet Revenue − Ledger Banquet Revenue)',
      solutionSteps:
        'Room Tariff Variance = ₹2,480.00 − ₹2,290.00 = ₹190.00 L. Banquet POS Cash Variance = ₹285.00 − ₹237.00 = ₹48.00 L. Total Suspected Cash Skimming = ₹190.00 + ₹48.00 = ₹238.00 Lakhs (over 13× the ₹18.00 L materiality).',
      hints: {
        level1: 'Sum the room revenue gap and the wedding banquet gap between operational logs (EX-03) and bank/ledger receipts (EX-05).',
        level2: 'Room variance = ₹2,480 − ₹2,290 = ₹190 L; Banquet variance = ₹285 − ₹237 = ₹48 L.',
        level3: '₹190.00 + ₹48.00 = ₹238.00 Lakhs.',
      },
    },
    {
      id: 'bs-calc-04',
      stage: 'testing',
      title: 'Client D (Vindhya Tech) — Total Opening Net-Worth Restatement Hit (₹ Lakhs)',
      prompt:
        'Using EX-04 and EX-05, compute the total negative impact on Vindhya Tech Solutions’ Opening Equity arising from unrecorded bank borrowings and unsupported Capitalized Software IP (in ₹ Lakhs).',
      expectedValue: 670,
      tolerance: 1,
      unitLabel: '₹ Lakhs',
      formatHint: '(Confirmed Meridian Bank Debt − Booked Debt) + (Booked Software IP − Verified ERP License Cost)',
      solutionSteps:
        'Unrecorded Axis Commercial Bank Term Loan (MCA Charge ID DEMOCHG123456) = ₹590.00 − ₹180.00 = ₹410.00 L liability understatement. Unsupported shell vendor Software IP (Narmada Softech LLP) = ₹340.00 − ₹80.00 = ₹260.00 L asset overstatement. Total Opening Net-Worth Reduction = ₹410.00 + ₹260.00 = ₹670.00 Lakhs (turning ₹620.00 L Opening Equity into −₹50.00 L negative net worth).',
      hints: {
        level1: 'Combine the understated bank loan from EX-05 with the write-off of unsubstantiated Software IP.',
        level2: 'Omitted Debt = ₹590 − ₹180 = ₹410 L; Impaired Software IP = ₹340 − ₹80 = ₹260 L.',
        level3: '₹410.00 + ₹260.00 = ₹670.00 Lakhs (resulting in −₹50.00 L negative net worth).',
      },
    },
  ],

  decisions: [
    {
      id: 'bs-dec-01',
      stage: 'risk-materiality',
      title: 'Cross-File File Triage — Identifying the Severest Hidden Audit Exposure (EX-01..EX-05)',
      context:
        'Partner Engagement Partner Ravi Sharma is pressing to clear low-fee Client D (Vindhya Tech, 18% surface status) quickly so the team can focus solely on Kaveri Spinning and Grand Palace Hotel.',
      prompt:
        'Having compared the four client packs (EX-01..EX-04) with the independent confirmations and MCA pack (EX-05), which assessment accurately reflects the severest overall file risk?',
      options: [
        {
          id: 'opt-a',
          text: 'Vindhya Tech (Client D): EX-04 hides ₹410L unrecorded loan + ₹260L hollow IP (₹670L hit → −₹50L net worth) & Apr 10 Loan Recall Notice.',
        },
        {
          id: 'opt-b',
          text: 'Kaveri Spinning (Client A) is the only solvency-threatening audit because its ₹960 L PBT falls into negative net worth once the ₹230 L debtor/NRV adjustments and ₹1,170 L RPT are booked.',
        },
        {
          id: 'opt-c',
          text: 'Aasha Foundation (Client B) poses the highest risk because its ₹40 L FCRA bank account is completely missing from National Industrial Bank New Delhi confirmations and commingled with general funds.',
        },
        {
          id: 'opt-d',
          text: 'Grand Palace Hotel (Client C) poses no material audit risk once the Hotel Manager sends his promised bank reconciliation email next week to explain the ₹190 L room gap.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bs-ex-04', 'bs-ex-05'],
      debriefExplanation:
        'Even though Client D appeared calm at 18% on its predecessor handover (EX-04), cross-referencing EX-05 reveals a ₹410.00 L omitted Axis Commercial Bank loan (Charge ID DEMOCHG123456), a ₹260.00 L fictitious Narmada Softech IP asset (₹670.00 L combined hit -> −₹50.00 L negative net worth), and a 10 April 2026 Loan Recall Notice triggering immediate SA 510 & SA 570 going-concern risk.',
      standardReference: 'SA 510 (Opening Balances) · SA 505 · SA 570 (Going Concern) · SA 220',
      hints: {
        level1: 'Never assume a clean predecessor opinion (EX-04) means opening balances are free of omitted liabilities—check EX-05.',
        level2: 'Compare EX-04 opening Equity (₹620 L) and Debt (₹180 L) against EX-05 Meridian Bank Confirmation (₹590 L) and Git/Narmada Softech logs.',
        level3: 'Select Option A: Vindhya Tech has a ₹670 L net-worth wipeout (−₹50 L net equity) plus an active Loan Recall Notice.',
      },
    },
    {
      id: 'bs-dec-02',
      stage: 'testing',
      title: 'Client B (Aasha Foundation) — Restricted CSR Grant vs. FCRA Compliance Verdict',
      context:
        'The Aasha Foundation junior team wants to treat both the ₹180 L Vidya Deep CSR grant and ₹100 L FCRA grant as passed once the ₹40 L FCRA bank confirmation arrives.',
      prompt:
        'What is the correct audit conclusion for Aasha Foundation after verifying EX-02 against EX-05?',
      options: [
        {
          id: 'opt-a',
          text: 'FCRA ₹40L reconciled (EX-05), but adjust ₹54L CSR grant (₹24L paneling + ₹30L cash in Gen Bank): ₹25L surplus → −₹29L deficit.',
        },
        {
          id: 'opt-b',
          text: 'Approve Form 10B cleanly because ₹126 L in student vouchers covers > 70% of the Vidya Deep CSR grant and general donations absorb the remaining ₹54 L.',
        },
        {
          id: 'opt-c',
          text: 'Report a ₹40 L FCRA defalcation because only ₹60 L out of ₹100 L foreign inflows was disbursed during FY 2025–26.',
        },
        {
          id: 'opt-d',
          text: 'Capitalize the ₹24 L trustee office teak paneling as an Educational Asset funded out of Restricted CSR Corpus so reported surplus stays at ₹25 L.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bs-ex-02', 'bs-ex-05'],
      debriefExplanation:
        'EX-05 National Industrial Bank confirmation proves the ₹40.00 L unspent FCRA fund is intact with zero commingling. However, EX-02 reveals ₹54.00 L of domestic Vidya Deep CSR grant was either diverted to trustee interiors (₹24.00 L) without UC or improperly parked in Unrestricted General Cash (₹30.00 L), turning the ₹25.00 L reported unrestricted surplus into a −₹29.00 L deficit and triggering Form 10B / Sec. 11–12A reporting consequences.',
      standardReference: 'SA 230 · SA 500 · Income-tax Act Sec. 11/12A & Form 10B · FCRA',
      hints: {
        level1: 'Distinguish the clean FCRA bank balance (EX-05) from the domestic Vidya Deep CSR grant misuse/commingling (EX-02).',
        level2: 'Subtract the ₹54 L CSR issue (₹24 L trustee paneling + ₹30 L unspent cash) from the ₹25 L reported unrestricted surplus.',
        level3: 'Select Option A: ₹40 L FCRA is clean, but ₹54 L Vidya Deep CSR exception flips surplus to −₹29 L deficit.',
      },
    },
    {
      id: 'bs-dec-03',
      stage: 'testing',
      title: 'Client D (Vindhya Tech) — Reporting Treatment Under SA 510, SA 570 & SA 705',
      context:
        'Management argues that since the ₹410 L loan and ₹260 L software contractor arose in FY 2024–25 (audited cleanly by S.K. Kulkarni & Co.), Vindhya Tech only needs an Emphasis of Matter paragraph in FY 2025–26.',
      prompt:
        'Which audit reporting and working-paper stance complies with Auditing Standards for Vindhya Tech Solutions?',
      options: [
        {
          id: 'opt-a',
          text: 'Restate ₹670L errors (SA 510/Ind AS 8; −₹50L NW); put Apr 10 Loan Recall in SA 570 GC section (never EOM); modify u/s SA 705 if unadjusted.',
        },
        {
          id: 'opt-b',
          text: 'Place an Emphasis of Matter paragraph (SA 706) mentioning the ₹410 L omitted loan and Loan Recall Notice while leaving the unmodified report intact because the predecessor auditor already signed FY 2024–25.',
        },
        {
          id: 'opt-c',
          text: 'Accept management’s prospective adjustment of ₹410 L over the next five years under Other Matters (SA 706) to avoid breaching bank covenants.',
        },
        {
          id: 'opt-d',
          text: 'Disclaim responsibility for opening balances under SA 510 solely by naming S.K. Kulkarni & Co. in the Basis for Opinion without evaluating the ₹670 L error.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bs-ex-04', 'bs-ex-05'],
      debriefExplanation:
        'Under SA 510, an incoming auditor cannot inherit known material opening misstatements from a predecessor report—Ind AS 8 / AS 5 prior-period restatement is mandatory for the ₹410 L loan and ₹260 L hollow IP (₹670 L total). Under SA 570, going-concern doubts (negative −₹50 L net worth + Apr 10 Loan Recall Notice) MUST be reported under a dedicated "Material Uncertainty Related to Going Concern" heading if adequately disclosed—never an Emphasis of Matter—or an Adverse/Qualified Opinion under SA 705 if unadjusted or omitted.',
      standardReference: 'SA 510 · SA 570 (MURGC vs. EoM) · SA 705 · SA 710 · Ind AS 8',
      hints: {
        level1: 'Verify two core ICAI rules: SA 510 on predecessor errors and SA 570’s separate section rule.',
        level2: 'Material Uncertainty Related to Going Concern cannot be placed in an Emphasis of Matter paragraph.',
        level3: 'Select Option A: mandate ₹670 L SA 510 restatement, separate SA 570 MURGC section if disclosed, and SA 705 modification if refused.',
      },
    },
    {
      id: 'bs-dec-04',
      stage: 'confrontation',
      title: 'April 15 Partner Sign-Off Conference — Engagement Partner Ravi Sharma Pressures for Clean Clearances',
      context:
        'At 6:30 PM on April 15, Partner Engagement Partner Ravi Sharma convenes a rapid sign-off call across all four files.',
      dialogue: [
        {
          speaker: 'Engagement Partner Ravi Sharma',
          role: 'Engagement Partner (Deshmukh & Associates)',
          statement:
            '"Anil Khanna at Kaveri Spinning pays our highest retainer, and Grand Palace’s Hotel Manager already promised to email the missing ₹190 L PMS reconciliation next Tuesday. Also, stop wasting hours digging into Vindhya Tech’s FY25 software IP—S.K. Kulkarni signed it off clean and the fee doesn’t cover a forensic audit!"',
        },
      ],
      prompt:
        'As Audit Manager under SA 220, how do you respond across the four files during the partner conference?',
      options: [
        {
          id: 'opt-a',
          text: 'SA 220: hold Vindhya (SA 510/570 ₹670L) & Grand Palace (₹238L SA 240 skimming → TCWG); Kaveri ₹230L + ₹1,170L RPT; Aasha ₹54L grant.',
        },
        {
          id: 'opt-b',
          text: 'Sign off Vindhya Tech and Aasha Foundation tonight to save partner hours, and rely on a signed management representation letter for Grand Palace Hotel’s ₹238 L cash shortfall.',
        },
        {
          id: 'opt-c',
          text: 'Issue clean opinions on Kaveri Spinning and Grand Palace Hotel in exchange for post-dated management undertakings to fix RPT disclosures and deposit cash by May 15.',
        },
        {
          id: 'opt-d',
          text: 'Reallocate the audit fee shortfall across Kaveri Spinning and withdraw silently from Vindhya Tech without communicating the ₹410 L unrecorded loan to Those Charged With Governance.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bs-ex-01', 'bs-ex-02', 'bs-ex-03', 'bs-ex-04', 'bs-ex-05'],
      debriefExplanation:
        'SA 220 requires engagement quality regardless of fee constraints. Management representation letters cannot substitute for missing cash evidence under SA 580/SA 240 (Grand Palace ₹238 L), nor can clean predecessor sign-offs excuse ignoring independent bank/MCA evidence (Vindhya Tech ₹670 L hit & Apr 10 Recall Notice).',
      standardReference: 'SA 220 · SA 240 · SA 510 · SA 570 · SA 580 · SA 705',
      hints: {
        level1: 'Uphold SA 220 engagement quality across every single file despite commercial fee pressure.',
        level2: 'Written representations or delayed emails cannot clear Grand Palace’s ₹238 L variance or Vindhya Tech’s ₹410 L omitted loan.',
        level3: 'Select Option A: enforce sign-off holds, SA 240 TCWG escalation, SA 510/570 restatements, and full adjustments on all four audits.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Vouch each of the 4 client workpaper packs alongside external confirmations & admin controls, then document two Condition/Criteria/Effect Manager Findings below.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'bs-samp-01',
        referenceCode: 'Client A · WP-A1',
        area: 'Kaveri Spinning — RPT, Debtors & Bin 22 NRV',
        description:
          'Vouch Sri Balaji Traders yarn ledger (EX-01), Riva Knitwear export balance, and March 31 Bin 22 damaged cotton bales.',
        recordedAmountLabel: '₹1,170 L RPT · ₹420 L Debtors · ₹185 L Cotton',
        vouchingResult:
          'Balaji Traders charges ₹150.00 L above market benchmark (omitted from RPT draft). Subsequent bank credits clear ₹310.00 L, leaving ₹110.00 L disputed by Riva Knitwear; Bin 22 NRV valuer report sets salvage at ₹65.00 L (₹120.00 L loss).',
        linkedExhibitId: 'bs-ex-01',
        hasException: true,
      },
      {
        id: 'bs-samp-02',
        referenceCode: 'Client B · WP-B2',
        area: 'Aasha Foundation — Vidya Deep CSR & FCRA Bank',
        description:
          'Match ₹180.00 L Vidya Deep restricted CSR grant vouchers and National Industrial Bank FCRA bank inflows (EX-02 & EX-05).',
        recordedAmountLabel: '₹180.00 L CSR Grant · ₹100.00 L FCRA',
        vouchingResult:
          'FCRA closing cash ₹40.00 L reconciles cleanly to National Industrial Bank confirmation. On Vidya Deep CSR, ₹126.00 L stipends tie to vouchers, ₹24.00 L paid trustee office paneling without UC, and ₹30.00 L unspent cash sits in General Bank.',
        linkedExhibitId: 'bs-ex-02',
        hasException: true,
      },
      {
        id: 'bs-samp-03',
        referenceCode: 'Client C · WP-C3',
        area: 'Grand Palace Hotel — PMS Rooms & Banquet POS',
        description:
          'Reconcile PMS occupancy revenue and Kitchen banquet F&B consumption against general ledger and Axis EDC credits.',
        recordedAmountLabel: '₹2,480 L PMS · ₹285 L Banquets',
        vouchingResult:
          'Axis EDC & bank credits total ₹2,527.00 L (₹2,290 L Rooms + ₹237 L Banquets), exposing ₹190.00 L room cash + ₹48.00 L banquet cash variance (₹238.00 L gap) plus 420 manager-only complimentary nights.',
        linkedExhibitId: 'bs-ex-03',
        hasException: true,
      },
      {
        id: 'bs-samp-04',
        referenceCode: 'Client D · WP-D4',
        area: 'Vindhya Tech — Opening Debt & Capitalized Software IP',
        description:
          'Cross-check predecessor handover balances (EX-04) against Axis Commercial Bank, MCA CHG-1, and Git/Payroll (EX-05).',
        recordedAmountLabel: '₹180 L Book Debt · ₹340 L Software IP',
        vouchingResult:
          'MCA Charge 10084921 & Meridian Bank prove ₹590.00 L actual debt (₹410.00 L omitted) + Apr 10 Loan Recall Notice; Git/Payroll prove ₹260.00 L paid to dormant shell Narmada Softech LLP has zero AI code deployed.',
        linkedExhibitId: 'bs-ex-04',
        hasException: true,
      },
      {
        id: 'bs-samp-05',
        referenceCode: 'Admin · WP-X6',
        area: 'Firm War-Room Vouchers & Client Fire/ISO NOCs',
        description:
          'Verify April 1–14 firm canteen/cab slips (EX-06) and municipal Fire NOC / ISO certificates (EX-07).',
        recordedAmountLabel: '₹0.48 L Firm Admin · Valid NOCs',
        vouchingResult:
          'All firm stationery/cab receipts and client Fire NOC, elevator AMC, and ISO certificates are current with zero financial statement impact.',
        linkedExhibitId: 'bs-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'bs-find-01',
        title: 'Manager Exception Note 1 — Client D (Vindhya Tech) Opening Balance & Going Concern Crisis',
        prompt:
          'Document Condition, Criteria, and Effect explaining why EX-04 alone looked calm while EX-04 + EX-05 reveal the severest exposure.',
        modelCondition:
          'While predecessor S.K. Kulkarni & Co.’s FY 2024–25 report (EX-04) presented a calm 18% file with ₹620.00 L Opening Equity, ₹180.00 L debt, and ₹340.00 L Software IP, independent Meridian Bank confirmation, MCA CHG-1 (10084921), and Git/Payroll records (EX-05) prove ₹410.00 L of omitted bank debt (total debt ₹590.00 L), an active 10 April 2026 Loan Recall Notice, and ₹260.00 L of hollow contractor IP (Narmada Softech LLP).',
        modelCriteria:
          'SA 510 prohibits blind reliance on predecessor reports when opening balances are contradicted by third-party evidence; Ind AS 8 / AS 5 mandate restatement of prior-period omissions; SA 570 requires a dedicated Material Uncertainty Related to Going Concern section (never Emphasis of Matter); SA 705 requires Qualified/Adverse modification if unadjusted.',
        modelEffect:
          'Opening Net Worth falls by ₹670.00 L (₹410.00 L + ₹260.00 L) from ₹620.00 L to negative −₹50.00 L, creating acute insolvency & SA 570 going-concern uncertainty blocked from clean sign-off.',
      },
      {
        id: 'bs-find-02',
        title: 'Manager Exception Note 2 — Client C (Grand Palace) Skimming & Clients A/B Adjustments',
        prompt:
          'Document Condition, Criteria, and Effect covering Grand Palace’s ₹238.00 L variance alongside Kaveri (₹230.00 L) and Aasha (₹54.00 L).',
        modelCondition:
          'Grand Palace Hotel operational PMS & Kitchen F&B logs (EX-03) exceed bank/EDC deposits (EX-05) by ₹238.00 L (₹190.00 L Rooms + ₹48.00 L Banquets) alongside 420 manager comp overrides; Kaveri (EX-01) shows ₹120.00 L Bin 22 NRV loss, ₹110.00 L disputed export debtor, and ₹1,170.00 L RPT omission; Aasha (EX-02) misapplied/commingled ₹54.00 L restricted CSR funds.',
        modelCriteria:
          'SA 240 & SA 520 require escalating unexplained operational-to-bank gaps to TCWG without relying on delayed management emails; SA 550 / Sec. 188, Ind AS 2, SA 505, and Sec. 11/12A Form 10B govern the Kaveri and Aasha exceptions.',
        modelEffect:
          'Kaveri PBT drops ₹230.00 L (to ₹730.00 L) plus RPT disclosure; Aasha’s unrestricted surplus flips by ₹54.00 L to −₹29.00 L deficit (while ₹40.00 L FCRA reconciles); Grand Palace faces ₹238.00 L suspected fraud escalation.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'bs-wq-01',
      title: 'April 15 Busy Season Manager Review Notes Memorandum (4 Clients)',
      prompt:
        'Draft formal Audit Manager Review Notes for Partner Engagement Partner Ravi Sharma and each engagement senior covering Client A (Kaveri Spinning), Client B (Aasha Foundation), Client C (Grand Palace Hotel), and Client D (Vindhya Tech). For every client, specify the exact quantified findings from EX-01..EX-05, the governing Auditing Standards / statutory requirements, and your sign-off decision.',
      guidanceNote:
        'Cover all four clients separately: (1) Kaveri Spinning (OM, RPT, Debtors & Bin 22 NRV); (2) Aasha Foundation (Vidya Deep CSR vs. FCRA); (3) Grand Palace Hotel (PMS/Banquet skimming & SA 240); and (4) Vindhya Tech (cross-file EX-04/EX-05 discovery, SA 510 restatement, and SA 570 MURGC vs. SA 705).',
      recommendedWords: '320–450 words across Clients A–D',
      keyTerms: [
        { term: '48', aliases: ['₹48', '48.00'] },
        { term: '230', aliases: ['₹230', '120', '110'] },
        { term: '1170', aliases: ['1,170', 'Balaji', 'SA 550'] },
        { term: '54', aliases: ['₹54', '-29', 'Vidya Deep', 'Form 10B'] },
        { term: '238', aliases: ['₹238', '190', '48', 'SA 240'] },
        { term: '670', aliases: ['₹670', '410', '260', '-50'] },
        { term: 'SA 510', aliases: ['opening balance', 'CHG-1', 'Axis'] },
        { term: 'SA 570', aliases: ['Material Uncertainty Related to Going Concern', 'Going Concern', 'Loan Recall'] },
      ],
      rubric: [
        {
          id: 'bs-rub-01',
          criterion: 'Client A — Kaveri Spinning Review Note (SA 550, SA 505, SA 501, Ind AS 2)',
          detail:
            'Cites ₹48.00 L Overall Materiality (5% of ₹960 L PBT); mandates ₹230.00 L P&L write-downs (₹120 L Bin 22 cotton NRV + ₹110 L disputed Riva Knitwear export debtor after ₹310 L post-year-end receipts -> ₹730 L Adjusted PBT) plus mandatory Sec. 188/Ind AS 24 disclosure of ₹1,170.00 L Balaji Traders RPT (₹150 L markup).',
          maxPoints: 7,
        },
        {
          id: 'bs-rub-02',
          criterion: 'Client B — Aasha Foundation Review Note (SA 230, Sec. 11/12A & FCRA)',
          detail:
            'Separates the clean ₹40.00 L FCRA bank balance (EX-05) from the ₹54.00 L Vidya Deep CSR exception (₹24 L unauthorized trustee office paneling + ₹30 L unspent CSR cash parked in General Account), reversing the ₹25 L reported surplus to a −₹29 L unrestricted deficit with Form 10B reporting consequences.',
          maxPoints: 5,
        },
        {
          id: 'bs-rub-03',
          criterion: 'Client C — Grand Palace Hotel Review Note (SA 240, SA 520, SA 500)',
          detail:
            'Quantifies ₹238.00 L suspected cash skimming (₹190.00 L PMS rooms + ₹48.00 L banquet POS against ₹18.00 L materiality) plus 420 unauthorized comp overrides; rejects Hotel Manager’s "next-week email" deferral, escalates to TCWG under SA 240, and blocks clean sign-off.',
          maxPoints: 6,
        },
        {
          id: 'bs-rub-04',
          criterion: 'Client D — Vindhya Tech Review Note (SA 510, SA 570 MURGC, SA 705, SA 220)',
          detail:
            'Synthesizes EX-04 + EX-05 to uncover ₹410.00 L omitted Meridian Bank debt (MCA Charge 10084921) and ₹260.00 L hollow Narmada Softech IP = ₹670.00 L opening net-worth hit (−₹50.00 L negative equity) plus Apr 10 Loan Recall; rejects Engagement Partner Ravi’s fee pressure (SA 220), mandates SA 510 restatement, and specifies a dedicated Material Uncertainty Related to Going Concern section under SA 570 (never Emphasis of Matter) or SA 705 Qualified/Adverse opinion.',
          maxPoints: 7,
        },
      ],
      modelAnswer: [
        'MEMORANDUM — AUDIT MANAGER REVIEW NOTES (15 APRIL 2026) | To: Engagement Partner Ravi Sharma (Engagement Partner) & Client Field Seniors',
        '1. CLIENT A — KAVERI SPINNING MILLS LTD. (Hold Pending Adjustments): Planning materiality is ₹48.00 L (5% of ₹960.00 L Draft PBT). While ₹310.00 L of export debtors cleared by Apr 12 (EX-05), ₹110.00 L (Riva Knitwear) remains disputed, and Bin 22 cotton bales (cost ₹185.00 L vs. NRV ₹65.00 L) require a ₹120.00 L write-down under Ind AS 2 / SA 501. Book ₹230.00 L P&L reductions (Adjusted PBT: ₹730.00 L) and verify Audit Committee approval + Ind AS 24 / Sec. 188 disclosure for ₹1,170.00 L Sri Balaji Traders RPT (₹150.00 L markup) under SA 550.',
        '2. CLIENT B — AASHA EDUCATIONAL FOUNDATION (Hold for Reclassification & Form 10B): National Industrial Bank New Delhi FCRA confirmation (EX-05) agrees cleanly to ₹40.00 L (₹100 L received − ₹60 L rural library disbursements). However, ₹54.00 L of the ₹180.00 L Vidya Deep restricted CSR grant is compromised: ₹24.00 L spent on trustee office paneling without donor UC and ₹30.00 L unspent CSR cash sits commingled in the General Account. Reclassify ₹30.00 L as Restricted Liability and reverse ₹24.00 L unauthorized allocation, flipping ₹25.00 L reported surplus to a −₹29.00 L unrestricted deficit, and report under Form 10B / Sec. 11–12A.',
        '3. CLIENT C — GRAND PALACE HOTEL PVT. LTD. (Critical SA 240 Sign-Off Hold): Operational PMS records (₹2,480.00 L) and Kitchen banquet consumption (₹285.00 L) diverge from ledger/bank EDC credits (₹2,290.00 L + ₹237.00 L) by ₹238.00 L (₹190.00 L rooms + ₹48.00 L banquets), over 13× the ₹18.00 L materiality, compounded by 420 manager-only complimentary overrides. Reject Hotel Manager R. Malhotra’s email postponement under SA 220 & SA 500; freeze report sign-off immediately and escalate suspected cash skimming to TCWG under SA 240.',
        '4. CLIENT D — VINDHYA TECH SOLUTIONS PVT. LTD. (Severest Exposure — Immediate Intervention): Despite an 18% surface file score and clean FY25 predecessor report (S.K. Kulkarni & Co., EX-04), Meridian Bank confirmation & MCA Charge ID DEMOCHG123456 (EX-05) prove an omitted ₹410.00 L Term Loan (total debt ₹590.00 L vs. ₹180.00 L booked), a 10 April 2026 Loan Recall Notice, and ₹260.00 L paid to related shell Narmada Softech LLP with zero Git/R&D payroll activity. Reject fee-pressure waiver under SA 220; require full ₹670.00 L opening net-worth restatement under SA 510 & Ind AS 8 (turning ₹620.00 L Opening Equity into −₹50.00 L negative net worth). Under SA 570, if insolvency and recall are adequately disclosed post-restatement, include a dedicated Material Uncertainty Related to Going Concern section (never Emphasis of Matter); if refused, issue a Qualified or Adverse Opinion under SA 705.',
      ],
      hints: {
        level1:
          'Organize your memo into four clear client sections (A: Kaveri, B: Aasha, C: Grand Palace, D: Vindhya Tech) stating figures, standards, and sign-off instructions.',
        level2:
          'Include exact numbers: Kaveri ₹48 L OM & ₹230 L adjustment + ₹1,170 L RPT; Aasha ₹54 L exception / −₹29 L deficit; Grand Palace ₹238 L skimming; Vindhya Tech ₹670 L hit / −₹50 L equity.',
        level3:
          'Highlight that Vindhya Tech’s going-concern recall risk uses a dedicated SA 570 Material Uncertainty Related to Going Concern section (never Emphasis of Matter), or SA 705 modification if unadjusted.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'bs-iss-01',
      title: 'Hidden Low-Meter Trap — Vindhya Tech ₹410 L Omitted Debt, ₹260 L Hollow IP & Loan Recall',
      summary:
        'Client D appeared safest in the War Room (18% meter, unmodified predecessor report in EX-04), yet reading EX-04 alongside EX-05 proves an unrecorded ₹410.00 L Meridian Bank loan (MCA CHG-1 10084921), ₹260.00 L paid to dormant shell Narmada Softech LLP (₹670.00 L equity hit -> −₹50.00 L net worth), and an active 10 April 2026 Loan Recall Notice requiring SA 510 restatement and SA 570 MURGC / SA 705 reporting.',
      provingExhibitIds: ['bs-ex-04', 'bs-ex-05'],
      standardReference: 'SA 510 · SA 570 (MURGC Section, NOT EoM) · SA 705 · SA 710 · Ind AS 8',
      detectionDecisionIds: ['bs-dec-01', 'bs-dec-03'],
      detectionCalculationIds: ['bs-calc-04'],
      detectionRequiredExhibitIds: ['bs-ex-04', 'bs-ex-05'],
      detectionSampleIds: ['bs-samp-04'],
    },
    {
      id: 'bs-iss-02',
      title: 'Grand Palace Hotel — ₹238.00 L Room & Banquet Cash Skimming Fraud',
      summary:
        'Reconciling operational PMS room-nights (₹2,480.00 L) and Kitchen banquet consumption (₹285.00 L) against EDC/bank deposits (₹2,290.00 L + ₹237.00 L) exposes ₹238.00 L unrecorded cash (₹190.00 L rooms + ₹48.00 L banquets vs. ₹18.00 L materiality) plus 420 unauthorized comp overrides.',
      provingExhibitIds: ['bs-ex-03', 'bs-ex-05'],
      standardReference: 'SA 240 · SA 520 · SA 500 · SA 220',
      detectionDecisionIds: ['bs-dec-04'],
      detectionCalculationIds: ['bs-calc-03'],
      detectionSampleIds: ['bs-samp-03'],
    },
    {
      id: 'bs-iss-03',
      title: 'Kaveri Spinning — ₹230.00 L Debtors/Bin 22 NRV Adjustment & ₹1,170 L RPT Non-Disclosure',
      summary:
        'Even after ₹310.00 L subsequent export receipts cleared, ₹110.00 L (Riva Knitwear) remains disputed and Bin 22 damaged cotton bales require ₹120.00 L NRV write-down (₹230.00 L P&L reduction on ₹48.00 L materiality), plus ₹1,170.00 L non-arm’s-length Balaji Traders RPT (₹150.00 L markup) omitted from disclosures.',
      provingExhibitIds: ['bs-ex-01', 'bs-ex-05'],
      standardReference: 'SA 550 · SA 505 · SA 501 · SA 450 · Ind AS 2 · Sec. 188',
      detectionCalculationIds: ['bs-calc-01', 'bs-calc-02'],
      detectionSampleIds: ['bs-samp-01'],
    },
    {
      id: 'bs-iss-04',
      title: 'Aasha Foundation — ₹54.00 L Restricted CSR Grant Diversion (While FCRA ₹40.00 L Is Clean)',
      summary:
        '₹24.00 L of Vidya Deep CSR grant funded unauthorized trustee paneling and ₹30.00 L unspent CSR cash was swept into General Bank, turning ₹25.00 L reported surplus into a −₹29.00 L unrestricted deficit, while National Industrial Bank confirmation verifies ₹40.00 L FCRA is intact.',
      provingExhibitIds: ['bs-ex-02', 'bs-ex-05'],
      standardReference: 'SA 230 · SA 500 · Sec. 11/12A & Form 10B',
      detectionDecisionIds: ['bs-dec-02'],
      detectionSampleIds: ['bs-samp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 'bs-fu-01',
      question:
        'Under SA 510 (Initial Audit Engagements — Opening Balances), why couldn’t the incoming team rely on S.K. Kulkarni & Co.’s clean FY 2024–25 report for Vindhya Tech once EX-05 MCA and Meridian Bank evidence emerged?',
      standardReference: 'SA 510 · SA 710 · SA 505',
      suggestedAnswer:
        'While an incoming auditor may review a predecessor auditor’s working papers to obtain evidence over opening balances, SA 510 requires obtaining sufficient appropriate audit evidence that opening balances do not contain misstatements materially affecting the current period. Direct third-party evidence (Meridian Bank’s ₹590 L debt confirmation, MCA Charge 10084921 for an omitted ₹410 L loan, and Git/payroll logs refuting ₹260 L IP) overrides a clean predecessor report and mandates prior-period restatement.',
    },
    {
      id: 'bs-fu-02',
      question:
        'If Vindhya Tech restates its opening net worth to negative −₹50.00 L and discloses the 10 April 2026 Loan Recall Notice in the Notes to Accounts, can the auditor highlight this going-concern risk using an Emphasis of Matter paragraph?',
      standardReference: 'SA 570 (Material Uncertainty Related to Going Concern) vs. SA 706 (EoM)',
      suggestedAnswer:
        'No. Under SA 570, when a material uncertainty related to going concern exists and is adequately disclosed in the financial statements, the auditor must include a separate section headed "Material Uncertainty Related to Going Concern" — never an Emphasis of Matter paragraph under SA 706. If management refuses to restate or omit adequate going-concern disclosure, a Qualified or Adverse Opinion under SA 705 is required.',
    },
    {
      id: 'bs-fu-03',
      question:
        'Partner Engagement Partner Ravi Sharma suggested accepting Hotel Manager R. Malhotra’s promise to email bank reconciliations next week plus a written representation to clear Grand Palace Hotel’s ₹238.00 L variance. Evaluate under SA 220, SA 240, and SA 580.',
      standardReference: 'SA 220 · SA 240 · SA 500 · SA 580',
      suggestedAnswer:
        'Unacceptable. Under SA 220, commercial urgency or client fee size cannot compromise engagement quality or audit evidence sufficiency. Under SA 580, written representations are never sufficient appropriate audit evidence on their own, particularly where independent analytical/operational data (PMS ₹2,480 L and Kitchen banquet billing ₹285 L vs. bank deposits ₹2,527 L) already signal potential SA 240 fraud (cash skimming) by management.',
    },
  ],
};
