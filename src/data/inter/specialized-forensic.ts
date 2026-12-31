import type { InterCaseDefinition } from './types';

export const SPECIALIZED_FORENSIC_EXTENSION: InterCaseDefinition = {
  id: 'specialized-forensic',
  clientId: 'forensic',
  caseCode: 'INT-FOR-EXT',
  mode: 'inter',
  title: 'Ghost Traders Pvt. Ltd. — Forensic Loan Trail & SA 240 Investigation',
  subtitle:
    'Beyond Inter syllabus (enrichment) · Bank Statements, GSTIN & E-Way Records, Registry Extracts & SA 240 Escalation',
  auditType: 'Beyond Inter syllabus (enrichment) · SA 240 Forensic Audit (FY 2025–26)',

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
      title: 'Forensic Money Trail Recap — Shell Layering, GSTIN/E-Way Checks & SA 240',
      penaltyPoints: 3,
      summary:
        'Beyond Inter syllabus (enrichment): A practical CA Intermediate guide to tracing diverted bank loans across bank statements, GSTIN/E-Way logs, MCA/land registries, and statutory fraud escalation.',
      keyPoints: [
        'Follow Every Rupee Across Bank Statements (UTR Trail): Never stop at Tier-1 suppliers. Trace outward UTRs and correspondent SWIFT wires across intermediaries until the ultimate counterparty or end-use is established.',
        'GSTIN, E-Way Bill & Vahan Corroboration: Genuine manufacturing deliveries leave active GSTR-2B filings, heavy-truck E-Way Bills, weighbridge slips, and gate entries. Cancelled GSTINs, missing E-Way Bills, or two-wheeler Vahan registrations expose paper invoices.',
        'Financial Statement Fraud vs. Asset Misappropriation (SA 240): Fraud encompasses both misappropriation of cash/assets and manipulation of accounting records or revenue to conceal covenant breaches—returning part of diverted funds does not cure a misstatement.',
        'Statutory Reporting Duty (Sec. 143(12) & Rule 13): Suspected officer/employee fraud at or above ₹1.00 Crore requires mandatory Board/Audit Committee notification within 2 days, a 45-day reply window, and Central Government Form ADT-4 filing within 15 days thereafter.',
      ],
      references: [
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
        'SA 500 — Audit Evidence & SA 230 — Audit Documentation',
        'Companies Act, 2013 — Sec. 143(12) & Rule 13 (Form ADT-4 ≥ ₹1.00 Crore)',
        'CARO 2020 Fraud Reporting Clause & Benami Property Transactions Act, 1988',
        'ICAI Forensic Accounting and Investigation Standards (FAIS)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate factory safety and staff pantry logs from the Bank Statements (EX-01 & EX-02), GSTIN/E-Way Logs (EX-03), Registry Extracts (EX-04), MD/CFO Emails (EX-05), and Statutory Note (EX-06).',
        level2:
          'Match the UTRs exiting Ghost Traders (EX-01) through Orion Commodities and Meridian Offshore (EX-02) all the way to Alibaug Villa and Saffron Global Trading.',
        level3:
          'Flag EX-01 through EX-06. Leave EX-07 (Fire-Hydrant Safety) and EX-08 (Staff Insurance & Pantry) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Check EX-01 + EX-03 to see which Tier-1 supplier has a cancelled GSTIN, scooter Vahan, and zero factory gate entry.',
        level2:
          'Bharat Heavy Forgings (₹12.00 Cr) and Western Power (₹10.00 Cr) verify cleanly; isolate the remaining tranche paid to Orion Commodities.',
        level3:
          'Tier-1 Suspect Shell Diversion (Orion Commodities, HNB-214) = ₹28.00 Crore.',
      },
      testing: {
        level1:
          'Reconcile the ₹28.00 Cr outward tranche across EX-01 & EX-02, match late-January bank credits in EX-01 against EX-03 customs/port records, and test EBITDA impact in EX-05.',
        level2:
          'Benami Villa (₹15.00 Cr) + Fees (₹0.50 + ₹0.50 + ₹0.20 = ₹1.20 Cr) = ₹16.20 Cr. Remittances via Saffron (`SW-9104` ₹6.40 Cr + `SW-9118` ₹5.40 Cr). Draft EBITDA ₹18.40 Cr − ₹4.30 Cr boost.',
        level3:
          'Unreturned Cash = ₹16.20 Cr; Unverified Returned Export Receipts = ₹11.80 Cr; True Operating EBITDA = ₹14.10 Cr (breaching ₹16.00 Cr covenant).',
      },
      confrontation: {
        level1:
          'Does ₹11.80 Cr returning to GTL’s bank account eliminate fraud under SA 240, or can Board reversal waive Form ADT-4?',
        level2:
          'Circular sales inflated EBITDA above the ₹16.00 Cr bank covenant, ₹16.20 Cr remains unreturned, and Sec. 143(12) is non-waivable above ₹1.00 Cr.',
        level3:
          'Refute MD Vikram Malhotra on round-trip sales & ₹16.20 Cr siphoning, and initiate the 2-day / 45-day / 15-day Form ADT-4 cycle.',
      },
      'written-report': {
        level1:
          'Build a 3-part memo: (1) Flow-of-Funds Table reconciling ₹50.00 Cr (₹22.00 Cr genuine + ₹28.00 Cr Orion -> ₹15.00 Cr Villa + ₹11.80 Cr Saffron round-trip + ₹1.20 Cr fees), (2) Factual Findings & EBITDA impact, (3) SA 240 / Sec. 143(12) escalation.',
        level2:
          'Cite exact UTRs/SWIFT codes (`HNB-214`, `MUB-604`, `SW-8812`, `SW-8849`, `SW-9104`, `SW-9118`) and show EBITDA dropping from ₹18.40 Cr to ₹14.10 Cr.',
        level3:
          'Include ₹28.00 Cr Orion, ₹15.00 Cr Alibaug Villa, ₹11.80 Cr Saffron fake sales, ₹1.20 Cr fees, ₹16.20 Cr unreturned, ₹14.10 Cr EBITDA, SA 240, and Sec. 143(12) Form ADT-4.',
      },
    },
  },

  briefing: {
    clientName: 'Ghost Traders Pvt. Ltd.',
    entityProfile:
      'Fictional Trading & Export Borrower · ₹50.00 Cr Defaulted Consortium Tranche · ₹185.00 Cr Reported Revenue · Mumbai & Navi Mumbai',
    roleTitle: 'Lead Forensic & Audit Engagement Senior — Deshmukh & Associates',
    reportingPeriod: 'FY 2025–26 Forensic Loan Trail Mandate (January 2026 Banking Cycle)',
    applicableStandards: [
      'Beyond Inter syllabus (enrichment) — SA 240: The Auditor’s Responsibilities Relating to Fraud',
      'SA 500 — Audit Evidence & SA 230 — Audit Documentation',
      'Companies Act, 2013 — Sec. 143(12) & Rule 13 (Form ADT-4 ≥ ₹1.00 Crore)',
      'CARO 2020 Fraud Reporting & Prohibition of Benami Property Transactions Act, 1988',
    ],
    background: [
      'Beyond Inter syllabus (enrichment): State Consortium Bank sanctioned a ₹45–60 Cr working-capital facility (focused on the ₹50.00 Crore January 2026 tranche, Ref: SCB-WC-500) to Ghost Traders Pvt. Ltd. (GTL) with a strict ₹16.00 Crore minimum EBITDA debt covenant. After GTL defaulted, Deshmukh & Associates was mandated to trace end-use of funds.',
      'Your forensic binder contains Bank Statements across GTL and counterparty accounts (EX-01 & EX-02), GSTIN, E-Way Bill & Port Dispatch Records (EX-03), MCA/ROC, Offshore & Land Registry Extracts (EX-04), Internal MD/CFO Emails (EX-05), a Statutory Fraud Escalation Reference (EX-06), plus two routine administrative/safety files.',
      'Reconcile every Rupee from the ₹50.00 Cr loan drawdown, separate legitimate vendors from shell conduits, trace offshore SWIFT hops, verify late-January export collections against logistics and registry records, and prepare a Flow-of-Funds & Factual Findings Memo.',
    ],
    objectives: [
      'Reconcile the ₹50.00 Crore loan tranche across GTL and counterparty bank statements (EX-01 & EX-02) with exact UTR and SWIFT references.',
      'Cross-verify GSTIN status, E-Way Bills, and registry records (EX-03 & EX-04) to identify shell conduits, benami property purchases, and hidden cash movements.',
      'Quantify unreturned siphoned funds, fictitious sales impact on GTL’s ₹16.00 Cr EBITDA covenant, and Fraud Triangle evidence (EX-05).',
      'Refuse improper closure pleas and draft a structured Flow-of-Funds & Factual Findings Memo under SA 240 and Sec. 143(12).',
    ],
    financialSnapshot: [
      {
        label: 'Bank Loan Drawdown',
        value: '₹50.00 Cr',
        sublabel: 'SCB-WC-500 · Minimum EBITDA ≥ ₹16.00 Cr',
      },
      {
        label: 'Verified Legitimate Vendors',
        value: '₹22.00 Cr',
        sublabel: 'Bharat Heavy Forgings (₹12 Cr) + Power (₹10 Cr)',
      },
      {
        label: 'Reported FY26 EBITDA',
        value: '₹18.40 Cr',
        sublabel: 'Includes ₹4.30 Cr boost under review',
      },
      {
        label: 'ADT-4 Reporting Gate',
        value: '₹1.00 Cr',
        sublabel: 'Sec. 143(12) & Rule 13 (2d / 45d / 15d)',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Do not assume an offshore shell stops offshore. Trace every SWIFT wire until the last Rupee rests—and cross-check GTL’s own late-January customer inflows against port shipping bills and registry files before taking MD Vikram Malhotra’s word."',
  },

  exhibits: [
    {
      id: 'for-ex-01',
      code: 'EX-01',
      title: 'Bank Statements (Part A): Ghost Traders Pvt. Ltd. & Orion Commodities Traders LLP (Jan 2026)',
      category: 'Bank Statements',
      date: '31 January 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Traces GTL’s ₹50.00 Cr loan drawdown (`SCB-WC-500`) to legitimate vendors (₹12.00 Cr Bharat Heavy Forgings + ₹10.00 Cr Western Power = ₹22.00 Cr) and Tier-1 shell Orion Commodities (₹28.00 Cr via `HNB-214`), which retained ₹0.50 Cr and wired ₹27.50 Cr (`MUB-604`) to Meridian Offshore Holdings, while GTL also booked ₹11.80 Cr (`SW-9104` + `SW-9118`) from Saffron Global Trading.',
      summary:
        'January 2026 bank ledger extracts with exact UTR/SWIFT codes for Ghost Traders Pvt. Ltd. and Tier-1 supplier Orion Commodities.',
      unitNote: 'Amounts in ₹ Crore. All opening/closing running balances reconcile.',
      columns: [
        { key: 'acct', label: 'Entity & Bank Account', type: 'text', filterable: true },
        { key: 'ref', label: 'Date · UTR / SWIFT', type: 'text', filterable: true },
        { key: 'narration', label: 'Counterparty & Narration', type: 'text' },
        { key: 'flow', label: 'Flow (+Cr / −Dr)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          acct: '1. Ghost Traders Pvt. Ltd. (Horizon Nat. #1104-7820-91)',
          ref: '05 Jan · SCB-WC-500',
          narration: 'State Consortium Bank — Working Capital Tranche Drawdown (Opening Bal ₹1.50 Cr → ₹51.50 Cr)',
          flow: '+₹50.00 Cr',
        },
        {
          acct: '1. Ghost Traders Pvt. Ltd.',
          ref: '06 Jan · UTR HNB-201',
          narration: 'Paid to Bharat Heavy Forgings Ltd. (INV BHF/25-26/4418 Steel Billets · Bal ₹39.50 Cr)',
          flow: '-₹12.00 Cr',
        },
        {
          acct: '1. Ghost Traders Pvt. Ltd.',
          ref: '07 Jan · UTR HNB-205',
          narration: 'Paid to Western Power & Utilities Corp. (INV WPUC/25-26/8820 Power Tariff · Bal ₹29.50 Cr)',
          flow: '-₹10.00 Cr',
        },
        {
          acct: '1. Ghost Traders Pvt. Ltd.',
          ref: '09 Jan · UTR HNB-214',
          narration: 'Paid to Orion Commodities Traders LLP (INV/SHL/25-26/0091 Steel Scrap Lot · Bal ₹1.50 Cr)',
          flow: '-₹28.00 Cr',
        },
        {
          acct: '1. Ghost Traders Pvt. Ltd.',
          ref: '21 Jan · SWIFT SW-9104',
          narration: 'Export Remittance from Saffron Global Trading Pte. Ltd. (Inv GTL/EXP/904 · Bal ₹7.90 Cr)',
          flow: '+₹6.40 Cr',
        },
        {
          acct: '1. Ghost Traders Pvt. Ltd.',
          ref: '24 Jan · SWIFT SW-9118',
          narration: 'Export Remittance from Saffron Global Trading Pte. Ltd. (Inv GTL/EXP/908 · Closing Bal ₹13.30 Cr)',
          flow: '+₹5.40 Cr',
        },
        {
          acct: '2. Orion Commodities Traders LLP (Metro Urban #3012-8840-11)',
          ref: '09 Jan · UTR HNB-214',
          narration: 'Credit from Ghost Traders Pvt. Ltd. (Opening Bal ₹0.05 Cr → ₹28.05 Cr)',
          flow: '+₹28.00 Cr',
        },
        {
          acct: '2. Orion Commodities Traders LLP',
          ref: '10 Jan · SWIFT MUB-604',
          narration: 'Outward Wire to Meridian Offshore Holdings Ltd. ("Imported Pellets Advance" · Closing Bal ₹0.55 Cr · Retained ₹0.50 Cr)',
          flow: '-₹27.50 Cr',
        },
      ],
      footnote:
        'GTL Loan Outflows = ₹12.00 + ₹10.00 + ₹28.00 = ₹50.00 Cr. Orion retained ₹0.50 Cr fee and forwarded ₹27.50 Cr to Meridian Offshore.',
    },
    {
      id: 'for-ex-02',
      code: 'EX-02',
      title: 'Bank Statements (Part B): Meridian Offshore Holdings & Saffron Global Trading (Jan 2026)',
      category: 'Bank Statements',
      date: '31 January 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Completes the cross-border money trail: proves Meridian Offshore wired ₹15.00 Cr (`SW-8812`) to Coastal Realty Escrow for Alibaug Villa Plot #9 and ₹12.00 Cr (`SW-8849`, retaining ₹0.50 Cr fee) to Saffron Global Trading, which wired ₹11.80 Cr (`SW-9104` + `SW-9118`, retaining ₹0.20 Cr fee) straight back to Ghost Traders Pvt. Ltd.',
      summary:
        'Offshore correspondent bank and remittance extracts linking Meridian Offshore (Port Louis) and Saffron Global Trading (Singapore).',
      unitNote: 'Amounts in ₹ Crore equivalent. Compare SWIFT codes directly against EX-01.',
      columns: [
        { key: 'acct', label: 'Offshore Entity & Account', type: 'text', filterable: true },
        { key: 'ref', label: 'Date · SWIFT Ref', type: 'text', filterable: true },
        { key: 'narration', label: 'Counterparty & End-Use Narration', type: 'text' },
        { key: 'flow', label: 'Flow (+Cr / −Dr)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          acct: '3. Meridian Offshore Holdings Ltd. (Port Louis #MU17-MCBL-7820)',
          ref: '10 Jan · SWIFT MUB-604',
          narration: 'Inward Remittance from Orion Commodities Traders LLP (Opening ₹0.00 → ₹27.50 Cr)',
          flow: '+₹27.50 Cr',
        },
        {
          acct: '3. Meridian Offshore Holdings Ltd.',
          ref: '12 Jan · SWIFT SW-8812',
          narration: 'Outward Remittance to Coastal Realty Escrow ("Alibaug Villa Plot #9 Full Settlement" · Bal ₹12.50 Cr)',
          flow: '-₹15.00 Cr',
        },
        {
          acct: '3. Meridian Offshore Holdings Ltd.',
          ref: '14 Jan · SWIFT SW-8849',
          narration: 'Outward Wire to Saffron Global Trading Pte. Ltd. ("Singapore Trade Advance" · Bal ₹0.50 Cr · Retained ₹0.50 Cr)',
          flow: '-₹12.00 Cr',
        },
        {
          acct: '4. Saffron Global Trading Pte. Ltd. (Singapore #SG88-DBSS-3304)',
          ref: '14 Jan · SWIFT SW-8849',
          narration: 'Inward Remittance from Meridian Offshore Holdings Ltd. (Opening ₹0.00 → ₹12.00 Cr)',
          flow: '+₹12.00 Cr',
        },
        {
          acct: '4. Saffron Global Trading Pte. Ltd.',
          ref: '21 Jan · SWIFT SW-9104',
          narration: 'Outward Remittance to Ghost Traders Pvt. Ltd. ("Export Inv GTL/EXP/904" · Bal ₹5.60 Cr)',
          flow: '-₹6.40 Cr',
        },
        {
          acct: '4. Saffron Global Trading Pte. Ltd.',
          ref: '24 Jan · SWIFT SW-9118',
          narration: 'Outward Remittance to Ghost Traders Pvt. Ltd. ("Export Inv GTL/EXP/908" · Bal ₹0.20 Cr · Retained ₹0.20 Cr)',
          flow: '-₹5.40 Cr',
        },
      ],
      footnote:
        'Closing balances retained across intermediaries: ₹0.50 Cr (Orion) + ₹0.50 Cr (Meridian) + ₹0.20 Cr (Saffron) = ₹1.20 Cr. Cross-check counterparty KYC and port dispatch status for SW-8812 and GTL/EXP/904 & 908 in EX-03 and EX-04.',
    },
    {
      id: 'for-ex-03',
      code: 'EX-03',
      title: 'GSTIN Portal, NIC E-Way Bill, Vahan & Nhava Sheva Customs Verification Log',
      category: 'GSTIN & E-Way Records',
      date: '02 February 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Corroborates physical deliveries: validates Bharat Heavy Forgings (24-ton EWB-441028) & Western Power, while exposing Orion Commodities (cancelled GSTIN, two-wheeler Vahan, zero gate pass) AND proving export sales GTL/EXP/904 & 908 to Saffron Global lack any Customs Shipping Bill or E-Way dispatch.',
      summary:
        'Independent verification of purchase and export invoices against GST portal, NIC E-Way Bill logs, Vahan vehicle registry, and port customs.',
      unitNote: 'Verification performed directly on GSTN, NIC E-Way Portal & ICEGATE records.',
      columns: [
        { key: 'invNo', label: 'Invoice / Ref', type: 'text', filterable: true },
        { key: 'party', label: 'Counterparty & Nature', type: 'text', filterable: true },
        { key: 'amtCr', label: 'Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'gstEwb', label: 'GSTIN / E-Way / Customs Finding', type: 'text' },
      ],
      rows: [
        {
          invNo: 'BHF/25-26/4418',
          party: 'Bharat Heavy Forgings Ltd. (Purchase)',
          amtCr: 12.0,
          gstEwb: 'Active GSTIN · GSTR-2B matched · Valid 24-ton truck EWB-441028 & plant weighbridge slip',
        },
        {
          invNo: 'WPUC/25-26/8820',
          party: 'Western Power & Utilities Corp. (Utility)',
          amtCr: 10.0,
          gstEwb: 'Active GSTIN · Industrial electricity bills reconciled to factory meter readings',
        },
        {
          invNo: 'INV/SHL/25-26/0091',
          party: 'Orion Commodities Traders LLP (Purchase)',
          amtCr: 28.0,
          gstEwb: 'RED FLAG: GSTIN suo-motu cancelled Oct 2025; no E-Way Bill; lorry reg MH-04-XX-1102 is a 110cc scooter on Vahan; zero gate pass',
        },
        {
          invNo: 'GTL/EXP/904',
          party: 'Saffron Global Trading Pte. Ltd. (Export Sale)',
          amtCr: 6.4,
          gstEwb: 'RED FLAG: Zero Customs Shipping Bill in ICEGATE, zero port gate pass, and no container bill of lading',
        },
        {
          invNo: 'GTL/EXP/908',
          party: 'Saffron Global Trading Pte. Ltd. (Export Sale)',
          amtCr: 5.4,
          gstEwb: 'RED FLAG: Zero Customs Shipping Bill in ICEGATE, missing E-Way Bill to port, and zero inventory reduction in stock ledger',
        },
      ],
      footnote:
        'Without GTL/EXP/904 (₹6.40 Cr) & 908 (₹5.40 Cr), reported FY26 Revenue falls by ₹11.80 Cr (₹185.00 Cr → ₹173.20 Cr).',
    },
    {
      id: 'for-ex-04',
      code: 'EX-04',
      title: 'MCA / ROC Filings, Offshore Registry & Alibaug Sub-Registrar Property Extracts',
      category: 'Registry Extracts',
      date: '03 February 2026',
      kind: 'document',
      issuer: 'MCA V3 Portal · ACRA/Mauritius Registry · Raigad Sub-Registrar Office',
      referenceNo: 'REG-EXT-2026-GTL',
      isKeyEvidence: true,
      evidenceRationale:
        'Connects common human controllers across all conduits: Orion Commodities is controlled by MD Vikram Malhotra’s former driver at an abandoned warehouse; Alibaug Villa Plot #9 (₹15.00 Cr via `SW-8812`) is registered to MD’s daughter Riya Malhotra; and Saffron Global Trading’s nominee director uses GTL’s family office correspondence email/phone.',
      summary:
        'Corporate registry, offshore beneficial-ownership KYC, and real-estate sale deed extracts for all participating entities.',
      sections: [
        {
          heading: '1. Domestic Suppliers & Conduit Registry Check (MCA / ROC)',
          paragraphs: [
            '• Legitimate Vendors: Bharat Heavy Forgings Ltd. (incorp. 2009, 210 employees on EPFO, ₹142 Cr turnover) and Western Power & Utilities Corp. are independent licensed entities with zero links to Ghost Traders.',
            '• Orion Commodities Traders LLP: Incorporated 18 Nov 2025 with ₹1.00 Lakh capital; designated partner is Suresh Pawar (verified on GTL payroll records as MD Vikram Malhotra’s personal driver until Oct 2025). Registered Bhiwandi tin-shed is locked and vacant.',
          ],
        },
        {
          heading: '2. Property Sale Deed & Offshore KYC Extracts',
          paragraphs: [
            '• Sub-Registrar Raigad (Deed #ALB-2026-901, dated 13 Jan 2026): Coastal Realty Escrow transferred Sea-Facing Villa Plot #9, Alibaug for ₹15.00 Crore settled by SWIFT SW-8812 from Meridian Offshore Holdings Ltd.; sole registered transferee is Ms. Riya Malhotra (daughter of GTL Managing Director Vikram Malhotra).',
            '• ACRA Singapore / Mauritius KYC Note: Meridian Offshore Holdings Ltd. (Port Louis) shares corporate secretary filings with Saffron Global Trading Pte. Ltd. (Singapore); Saffron’s bank KYC correspondence phone (+91-98200-44110) matches Vikram Malhotra’s private family trust office in Nariman Point.',
          ],
        },
      ],
    },
    {
      id: 'for-ex-05',
      code: 'EX-05',
      title: 'Internal Correspondence & Loan Covenant Working Paper (MD & CFO Emails)',
      category: 'Management Correspondence',
      date: '04 February 2026',
      kind: 'email',
      summary:
        'MD Vikram Malhotra explains why he overrode procurement locks for Orion and argues that ₹11.80 Cr returning to GTL proves there is no financial statement fraud.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides direct Fraud Triangle proof under SA 240: ₹16.00 Cr EBITDA loan covenant pressure (Draft EBITDA ₹18.40 Cr includes ₹4.30 Cr boost over ₹14.10 Cr true EBITDA), ERP override opportunity, and MD rationalization.',
      subject: 'Urgent: SCB Loan Covenant & January Orion / Saffron Audit Queries',
      thread: [
        {
          id: 'for-em-01',
          from: 'Vikram Malhotra, Managing Director <v.malhotra@ghosttraders.in>',
          to: 'CFO, Ghost Traders Pvt. Ltd.',
          cc: 'Forensic Audit Team, Deshmukh & Associates',
          timestamp: '04 February 2026, 11:20 IST',
          body: [
            'Team,',
            'Without the two January export realizations (₹6.40 Cr and ₹5.40 Cr, boosting EBITDA by ₹4.30 Cr), our FY 2025–26 EBITDA would sit at ₹14.10 Cr—triggering State Consortium Bank’s ₹16.00 Cr covenant default! That is why we recorded ₹18.40 Cr EBITDA.',
            'I authorized the manual ERP override on INV/SHL/25-26/0091 (₹28.00 Cr) because Orion needed bridge advance, and look—₹11.80 Cr came straight back into our Horizon Bank account before January closed! Let’s reverse the two export bills quietly in Board minutes and keep Form ADT-4 off the table so lenders aren’t spooked.',
            'Vikram Malhotra',
          ],
        },
      ],
    },
    {
      id: 'for-ex-06',
      code: 'EX-06',
      title: 'Statutory Reference Memo — SA 240 & Companies Act Sec. 143(12) Protocol',
      category: 'Statutory Protocol',
      date: '05 February 2026',
      kind: 'document',
      issuer: 'Technical Standards Desk — Deshmukh & Associates',
      referenceNo: 'TECH-SA240-ADT4-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the non-waivable statutory escalation gate under Companies Act Section 143(12) & Rule 13 once officer-committed fraud equals or exceeds ₹1.00 Crore.',
      summary:
        'Firm technical guidance on Fraud Triangle documentation, Board notification timelines, and Central Government Form ADT-4 filing.',
      sections: [
        {
          heading: 'Statutory Escalation Thresholds & Timelines',
          paragraphs: [
            '• Mandatory Central Government Reporting (Sec. 143(12) & Rule 13): Where an auditor has reason to believe an offence of fraud involving ₹1.00 Crore or more is being or has been committed against the company by its officers or employees, the auditor MUST report to the Board/Audit Committee within 2 days of knowledge, await their reply for up to 45 days, and forward the report in Form ADT-4 to the Central Government within 15 days thereafter.',
            '• Non-Waivable Duty: Post-facto reversal of fictitious sales, dismissal of executives, or civil asset recovery efforts do NOT extinguish Form ADT-4 or CARO 2020 fraud reporting duties.',
          ],
        },
      ],
    },
    {
      id: 'for-ex-07',
      code: 'EX-07',
      title: 'Annual Factory Fire-Hydrant & Freight Elevator Safety Inspection Certificate',
      category: 'Routine Facility Compliance',
      date: '19 January 2026',
      kind: 'document',
      issuer: 'Maharashtra Industrial Safety Directorate',
      referenceNo: 'MISD-FIRE-2026-88',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine industrial fire-safety and elevator inspection certificate with zero link to the ₹50.00 Cr loan trail, GSTIN checks, or Saffron round-tripping.',
      summary:
        'Annual statutory pressure test certificate for Bhiwandi warehouse fire hydrants and cargo lifts.',
      sections: [
        {
          heading: 'Safety Test Summary',
          paragraphs: [
            'All 14 hydrant sprinklers and 2 cargo elevators tested at standard operating pressure with zero safety violations.',
          ],
        },
      ],
    },
    {
      id: 'for-ex-08',
      code: 'EX-08',
      title: 'Employee Group Medical Insurance & Corporate Pantry Stationery Voucher Summary',
      category: 'Routine Admin Expenses',
      date: '31 January 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative expense summary (₹0.28 Cr cleanly vouched to insurer policy and stationery GST bills) irrelevant to loan diversion or SA 240 reporting.',
      summary:
        'Monthly HR medical insurance premium and head-office pantry/stationery expense breakdown.',
      unitNote: 'Amounts in ₹ Crore. Fully matched to active GST invoices.',
      columns: [
        { key: 'expense', label: 'Expense Head', type: 'text', filterable: true },
        { key: 'amtCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { expense: 'Staff Mediclaim Renewal (National Insurer)', amtCr: 0.21, note: 'Policy certificate & NEFT receipt verified' },
        { expense: 'Head Office Pantry & Printer Stationery', amtCr: 0.07, note: 'Matched to active GSTIN retail bills' },
      ],
      footnote: 'Routine admin expenditure; unrelated to SCB-WC-500 loan trail.',
    },
  ],

  calculations: [
    {
      id: 'for-calc-01',
      stage: 'risk-materiality',
      title: 'Tier-1 Loan Diversion to Cancelled-GSTIN Shell Vendor (₹ Crore)',
      prompt:
        'From EX-01 and EX-03, calculate the total loan amount disbursed from Ghost Traders’ ₹50.00 Cr facility to the shell supplier with a suo-motu cancelled GSTIN and two-wheeler Vahan record.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 28.00).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 28,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['for-ex-01', 'for-ex-03'],
      solutionSteps:
        'Out of ₹50.00 Cr (`SCB-WC-500`), Bharat Heavy Forgings (₹12.00 Cr) and Western Power (₹10.00 Cr) verify cleanly (= ₹22.00 Cr), leaving ₹28.00 Cr (`UTR HNB-214`) paid to Orion Commodities Traders LLP against cancelled GSTIN & fake E-Way logs.',
      hints: {
        level1: 'Subtract the two verified vendors in EX-01/EX-03 from ₹50.00 Cr (or read `HNB-214`).',
        level2: 'Check `INV/SHL/25-26/0091` to Orion Commodities in EX-01 & EX-03.',
        level3: '₹50.00 Cr − (₹12.00 Cr + ₹10.00 Cr) = ₹28.00 Crore.',
      },
    },
    {
      id: 'for-calc-02',
      stage: 'testing',
      title: 'Unreturned Cash Siphoned into Benami Villa & Shell Conduit Fees (₹ Crore)',
      prompt:
        'Across EX-01, EX-02, and EX-04, sum the offshore wire used for Riya Malhotra’s Alibaug Villa Plot #9 plus all transaction fees retained across Orion, Meridian, and Saffron.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 16.20).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 16.2,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-04'],
      solutionSteps:
        'Alibaug Villa Plot #9 (`SW-8812`) = ₹15.00 Cr. Conduit fees retained = ₹0.50 Cr (Orion) + ₹0.50 Cr (Meridian) + ₹0.20 Cr (Saffron) = ₹1.20 Cr. Total Unreturned Siphoned Funds = ₹15.00 Cr + ₹1.20 Cr = ₹16.20 Crore.',
      hints: {
        level1: 'Add the Coastal Realty Villa wire (`SW-8812`) to the three retained conduit balances in EX-01 & EX-02.',
        level2: 'Unreturned = ₹15.00 Cr + (₹0.50 Cr + ₹0.50 Cr + ₹0.20 Cr).',
        level3: '15.00 + 1.20 = ₹16.20 Crore.',
      },
    },
    {
      id: 'for-calc-03',
      stage: 'testing',
      title: 'Late-January Export Receipts Linked to Offshore Wires (₹ Crore)',
      prompt:
        'Cross-checking EX-01, EX-02, EX-03, and EX-04, calculate the total inward remittance received by Ghost Traders from Saffron Global Trading against export invoices lacking Customs Shipping Bills (`GTL/EXP/904` & `908`).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 11.80).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 11.8,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03'],
      solutionSteps:
        'Saffron Global Trading wired ₹6.40 Cr (`SW-9104` / `GTL/EXP/904`) + ₹5.40 Cr (`SW-9118` / `GTL/EXP/908`) = ₹11.80 Crore back to Ghost Traders (and ₹11.80 + ₹16.20 = ₹28.00 Cr exact Orion reconciliation).',
      hints: {
        level1: 'Sum the two SWIFT credits from Saffron Global Trading on 21 Jan and 24 Jan in EX-01/EX-02.',
        level2: 'Export remittances = `SW-9104` + `SW-9118`.',
        level3: '₹6.40 Cr + ₹5.40 Cr = ₹11.80 Crore.',
      },
    },
    {
      id: 'for-calc-04',
      stage: 'testing',
      title: 'Adjusted Operating EBITDA Excluding Unverified Export Remittances (₹ Crore)',
      prompt:
        'Using Draft EBITDA and the EBITDA impact disclosed in EX-05, calculate Ghost Traders’ adjusted FY 2025–26 Operating EBITDA without the uncorroborated January export invoices to test compliance with the ₹16.00 Cr bank covenant.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 14.10).',
      unitLabel: '₹ Cr',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 14.1,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['for-ex-03', 'for-ex-05'],
      solutionSteps:
        'Draft FY 2025–26 EBITDA (EX-05) = ₹18.40 Cr. Reversing the ₹4.30 Cr EBITDA boost from fake Saffron export invoices (`GTL/EXP/904` & `908`) drops True EBITDA to ₹18.40 Cr − ₹4.30 Cr = ₹14.10 Crore (breaching the ₹16.00 Cr State Consortium Bank covenant).',
      hints: {
        level1: 'Check EX-05 email body for Draft EBITDA and the EBITDA lift from the two January export bills.',
        level2: 'Adjusted EBITDA = Draft EBITDA (₹18.40 Cr) − Unverified Export EBITDA Boost (₹4.30 Cr).',
        level3: '18.40 − 4.30 = ₹14.10 Crore.',
      },
    },
  ],

  decisions: [
    {
      id: 'for-dec-01',
      stage: 'risk-materiality',
      title: 'Separating Genuine Suppliers From Layered Shell Conduits (EX-01..EX-04)',
      context:
        'Ghost Traders disbursed ₹50.00 Cr across three domestic vendors, followed by cross-border SWIFT remittances to Mauritius and Singapore.',
      prompt:
        'Which conclusion accurately classifies the entities across EX-01, EX-02, EX-03, and EX-04?',
      options: [
        {
          id: 'opt-a',
          text: 'BHF (₹12 Cr) and WPUC (₹10 Cr) are genuine; Orion (₹28 Cr, cancelled GSTIN, ex-driver) routed funds to the ₹15 Cr Villa and Saffron.',
        },
        {
          id: 'opt-b',
          text: 'All three domestic vendors (₹50.00 Cr) are shell entities because working-capital loans cannot fund power or steel.',
        },
        {
          id: 'opt-c',
          text: 'Orion Commodities (₹28.00 Cr) is a legitimate import broker because it produced invoice INV/SHL/25-26/0091 and forwarded funds via formal banking SWIFT channels.',
        },
        {
          id: 'opt-d',
          text: 'Only ₹0.50 Cr retained by Orion requires audit investigation since SWIFT wires to Mauritius and Singapore fall outside Indian statutory scope.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03', 'for-ex-04'],
      weight: 1,
      standardReference: 'SA 240, SA 500 & Benami Property Transactions Act',
      debriefExplanation:
        'Corroborating EX-01..EX-04 validates ₹22.00 Cr (`BHF` + `WPUC`) and isolates Orion Commodities (₹28.00 Cr, cancelled GSTIN, scooter Vahan, MD ex-driver) as the Tier-1 conduit feeding Meridian Offshore -> ₹15.00 Cr benami Alibaug Villa + Saffron Global.',
      hints: {
        level1: 'Compare GSTIN, E-Way, and EPFO/MCA records in EX-03 & EX-04 for all three Tier-1 payees.',
        level2: 'Verify which two payees have active GSTINs and real operations vs. cancelled GSTIN / ex-driver links.',
        level3: 'Only Orion Commodities (₹28.00 Cr) is a shell funneling ₹15.00 Cr to Riya Malhotra’s Alibaug Villa & ₹12.00 Cr to Saffron.',
      },
    },
    {
      id: 'for-dec-02',
      stage: 'testing',
      title: 'Cross-Exhibit Discovery — Late-January Export Collections (EX-01, EX-02, EX-03 & EX-04)',
      context:
        'On 21 and 24 Jan 2026, GTL received ₹6.40 Cr (`SW-9104`) and ₹5.40 Cr (`SW-9118`) from Saffron Global Trading Pte. Ltd., lifting EBITDA to ₹18.40 Cr.',
      prompt:
        'What does cross-checking EX-01, EX-02, EX-03, and EX-04 reveal regarding these ₹11.80 Cr receipts?',
      options: [
        {
          id: 'opt-a',
          text: 'Round-tripped fake sales: ₹11.80 Cr returned via Saffron (`SW-9104/9118`, no Shipping Bill) to mask the ₹16 Cr EBITDA breach—reverse.',
        },
        {
          id: 'opt-b',
          text: 'Genuine Singapore export realization: SWIFT credits prove exports occurred, making ICEGATE bills optional.',
        },
        {
          id: 'opt-c',
          text: 'Keep the ₹11.80 Cr recognized as Other Operating Income so EBITDA stays at ₹18.40 Cr above State Consortium Bank’s ₹16.00 Cr covenant.',
        },
        {
          id: 'opt-d',
          text: 'Offset ₹11.80 Cr received from Saffron against Bharat Heavy Forgings’ ₹12.00 Cr raw material purchase instead of adjusting export sales.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03', 'for-ex-04'],
      weight: 1.5,
      standardReference: 'SA 240 (Fraudulent Financial Reporting) & Ind AS 115 / AS 9',
      debriefExplanation:
        'Cross-referencing EX-01, EX-02, EX-03, and EX-04 exposes circular round-tripping: GTL funded Saffron Global via Orion and Meridian Offshore to book ₹11.80 Cr of phantom exports (zero Shipping Bill / E-Way Bill), falsely inflating EBITDA from ₹14.10 Cr to ₹18.40 Cr above the ₹16.00 Cr bank covenant.',
      hints: {
        level1: 'Trace where Saffron Global Trading obtained its ₹12.00 Cr in EX-02, and inspect `GTL/EXP/904 & 908` in EX-03.',
        level2: 'Remember: EX-03 shows zero Shipping Bills in ICEGATE and EX-04 links Saffron’s KYC phone to Vikram Malhotra’s office.',
        level3: 'GTL round-tripped ₹11.80 Cr of its own diverted loan as fake export sales to disguise a ₹14.10 Cr EBITDA covenant breach.',
      },
    },
    {
      id: 'for-dec-03',
      stage: 'confrontation',
      title: 'Refuting MD Vikram Malhotra’s "₹11.80 Cr Came Back" & Quiet Reversal Plea (SA 240)',
      context:
        'In EX-05, MD Vikram Malhotra argues ₹11.80 Cr returned to GTL’s account and asks the audit team to reverse the two export invoices quietly without filing Form ADT-4.',
      dialogue: [
        {
          speaker: 'Vikram Malhotra',
          role: 'Managing Director, Ghost Traders Pvt. Ltd.',
          statement:
            '₹11.80 Crore came right back into our bank before month-end! We’ll quietly reverse the two export bills in Board minutes—just don’t trigger Form ADT-4 and panic State Consortium Bank.',
        },
      ],
      prompt: 'How must the auditor respond under SA 240 and Companies Act Section 143(12)?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject: ₹16.20 Cr stays unreturned and fraud ≥ ₹1 Cr, mandating Sec. 143(12) / Rule 13 Form ADT-4 (2d/45d/15d).',
        },
        {
          id: 'opt-b',
          text: 'Skip Form ADT-4 once the Board agrees to pass a journal entry reversing the ₹11.80 Cr fake export sales before signing the audit report.',
        },
        {
          id: 'opt-c',
          text: 'Accept the ₹11.80 Cr return as complete cure and limit comments to a minor internal control note on Orion’s missing E-Way Bill.',
        },
        {
          id: 'opt-d',
          text: 'Submit Form ADT-4 immediately on Day 1 without notifying Ghost Traders’ Board/Audit Committee first.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['for-ex-04', 'for-ex-05', 'for-ex-06'],
      weight: 1.5,
      standardReference: 'SA 240 & Companies Act Sec. 143(12) / Rule 13 (Form ADT-4)',
      debriefExplanation:
        'Returned funds used to manufacture fake EBITDA prove fraudulent reporting rather than curing fraud, while ₹16.20 Cr stayed siphoned. Under Sec. 143(12) & Rule 13, officer fraud ≥ ₹1.00 Cr triggers mandatory 2-day Board notice -> 45-day reply -> 15-day Form ADT-4 filing regardless of Board remediation.',
      hints: {
        level1: 'Does circular cash return or post-facto reversal cancel SA 240 fraud or Sec. 143(12)?',
        level2: 'Check EX-06 for the 2-day / 45-day / 15-day statutory Form ADT-4 sequence.',
        level3: 'Refuse quiet reversal; refute ₹11.80 Cr round-tripping + ₹16.20 Cr siphoning, and initiate Sec. 143(12) Form ADT-4.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 5 forensic trail items across EX-01..EX-05, separate verified disbursements from exceptions, and document Condition/Criteria/Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'for-smp-01',
        referenceCode: 'HNB-201',
        area: 'Control Supplier',
        description: 'Bharat Heavy Forgings Ltd. (`BHF/25-26/4418`, ₹12.00 Cr)',
        recordedAmountLabel: '₹12.00 Cr',
        vouchingResult:
          'VERIFIED LEGITIMATE: Active GSTIN, GSTR-2B matched, valid 24-ton EWB-441028, factory weighbridge slip, and independent 210-staff EPFO profile (EX-03/04).',
        linkedExhibitId: 'for-ex-03',
        hasException: false,
      },
      {
        id: 'for-smp-02',
        referenceCode: 'HNB-205',
        area: 'Utility Vendor',
        description: 'Western Power & Utilities Corp. (`WPUC/25-26/8820`, ₹10.00 Cr)',
        recordedAmountLabel: '₹10.00 Cr',
        vouchingResult:
          'VERIFIED LEGITIMATE: Active GSTIN and industrial electricity tariffs reconciled cleanly to plant meter readings (EX-03).',
        linkedExhibitId: 'for-ex-03',
        hasException: false,
      },
      {
        id: 'for-smp-03',
        referenceCode: 'HNB-214',
        area: 'Tier-1 Payee Outflow',
        description: 'Orion Commodities Traders LLP (`INV/SHL/25-26/0091`, ₹28.00 Cr)',
        recordedAmountLabel: '₹28.00 Cr',
        vouchingResult:
          'EXCEPTION: Cancelled GSTIN, scooter Vahan registration, zero gate pass, controlled by MD’s ex-driver, and wired ₹27.50 Cr (`MUB-604`) to Mauritius shell (EX-01..04).',
        linkedExhibitId: 'for-ex-03',
        hasException: true,
      },
      {
        id: 'for-smp-04',
        referenceCode: 'SW-8812',
        area: 'Offshore Escrow Remittance',
        description: 'Meridian Offshore → Coastal Realty Escrow (Alibaug Villa Plot #9)',
        recordedAmountLabel: '₹15.00 Cr',
        vouchingResult:
          'EXCEPTION (BENAMI SIPHONING): Deed #ALB-2026-901 proves ₹15.00 Cr settled Villa Plot #9 in name of MD’s daughter Riya Malhotra (EX-02 & EX-04).',
        linkedExhibitId: 'for-ex-04',
        hasException: true,
      },
      {
        id: 'for-smp-05',
        referenceCode: 'SW-9104/18',
        area: 'Export Remittance Verification',
        description: 'Saffron Global Export Receipts (`GTL/EXP/904 & 908`, ₹11.80 Cr)',
        recordedAmountLabel: '₹11.80 Cr',
        vouchingResult:
          'EXCEPTION: Cross-check of EX-02 (`SW-8849` ₹12.00 Cr), EX-03 (zero ICEGATE Shipping Bill / E-Way Bill / stock reduction), and EX-04 (KYC phone linked to MD office) indicates ₹11.80 Cr inward wires (`SW-9104/9118`) lack physical exports.',
        linkedExhibitId: 'for-ex-02',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'for-fnd-01',
        title: 'Finding 1 — Tier-1 Outflow & Offshore Property Acquisition (₹28.00 Cr Trail)',
        prompt:
          'Document the fund trail from Ghost Traders through Orion Commodities and Meridian Offshore to the Alibaug property transfer.',
        conditionPlaceholder: 'Trace HNB-214 (₹28 Cr) → MUB-604 (₹27.50 Cr) → SW-8812 & retained balances...',
        criteriaPlaceholder: 'Cite SA 240, GSTIN/Vahan evidence & Benami Property Act...',
        effectPlaceholder: 'Quantify unreturned cash & fictitious purchase restatement...',
        modelCondition:
          'GTL bypassed ERP locks (`HNB-214`) to wire ₹28.00 Cr to MD ex-driver entity Orion (cancelled GSTIN, scooter Vahan), which wired ₹27.50 Cr (`MUB-604`) to Meridian Offshore; Meridian wired ₹15.00 Cr (`SW-8812`) to buy Alibaug Villa Plot #9 for MD daughter Riya Malhotra, with ₹1.20 Cr lost in conduit fees.',
        modelCriteria:
          'SA 240, SA 500, and Prohibition of Benami Property Transactions Act treat asset siphoning and fictitious supplier invoices as fraud.',
        modelEffect:
          '₹16.20 Cr remains unreturned; write off/restate ₹28.00 Cr fictitious vendor charges and pursue asset attachment/recovery.',
      },
      {
        id: 'for-fnd-02',
        title: 'Finding 2 — Late-January Export Receipts (GTL/EXP/904 & 908) & Covenant Impact',
        prompt:
          'Cross-reference EX-01..EX-05 to document the factual Condition, Criteria, and Financial Statement Effect for the ₹11.80 Cr January export receipts.',
        conditionPlaceholder: 'Cross-reference SWIFT trail (EX-01/EX-02), ICEGATE/E-Way status (EX-03) & KYC links (EX-04)...',
        criteriaPlaceholder: 'Cite SA 240, applicable revenue recognition rules & Sec. 143(12)...',
        effectPlaceholder: 'Quantify revenue adjustment, EBITDA vs. ₹16.00 Cr covenant & statutory escalation...',
        modelCondition:
          'Meridian Offshore wired ₹12.00 Cr (`SW-8849`) to MD-linked Saffron Global, which returned ₹11.80 Cr (`SW-9104/9118`) as export collections (`GTL/EXP/904 & 908`) with zero ICEGATE Shipping Bill, lifting EBITDA from ₹14.10 Cr to ₹18.40 Cr above the ₹16.00 Cr covenant.',
        modelCriteria:
          'SA 240, revenue recognition rules, and Companies Act Sec. 143(12) & Rule 13 require reversal and mandatory Form ADT-4 escalation (≥ ₹1.00 Cr).',
        modelEffect:
          'Reverse ₹11.80 Cr fake sales (disclosing ₹14.10 Cr EBITDA covenant breach), notify Board within 2 days, wait 45 days, and file Form ADT-4 within 15 days.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'for-wq-01',
      title: 'Flow-of-Funds Chart & Factual Findings Memorandum — Ghost Traders Pvt. Ltd.',
      prompt:
        'Draft a formal Flow-of-Funds & Factual Findings Memorandum for the Audit File of Ghost Traders Pvt. Ltd. (SCB-WC-500, ₹50.00 Cr Tranche): (1) Reconcile every Rupee of the ₹50.00 Cr drawdown across all Tier-1, Tier-2, and Tier-3 counterparties in EX-01 & EX-02; (2) Detail your factual corroboration findings across EX-03, EX-04, and EX-05 (including GSTIN/Vahan checks, Deed #ALB-2026-901, `GTL/EXP/904 & 908`, and impact on the ₹16.00 Cr bank EBITDA covenant); and (3) Lay out your SA 240 & Sec. 143(12) Form ADT-4 escalation timeline.',
      guidanceNote:
        'Ensure your ₹50.00 Cr table reconciles every Rupee with exact UTR/SWIFT codes, state the audited EBITDA relative to the ₹16.00 Cr covenant, and quote the statutory Sec. 143(12) & Rule 13 escalation sequence.',
      recommendedWords: '260–380 words',
      modelAnswer: [
        'FORENSIC FLOW-OF-FUNDS & FACTUAL FINDINGS MEMORANDUM — GHOST TRADERS PVT. LTD. (FY 2025–26)',
        '1. End-to-End Reconciliation of ₹50.00 Crore Loan Tranche (`SCB-WC-500`, EX-01 & EX-02):',
        '• Legitimate Disbursements (₹22.00 Cr): ₹12.00 Cr (`HNB-201`) to Bharat Heavy Forgings Ltd. (valid 24-ton EWB-441028 & GSTR-2B) and ₹10.00 Cr (`HNB-205`) to Western Power & Utilities Corp.',
        '• Shell Diversion Outflow (₹28.00 Cr): `UTR HNB-214` paid ₹28.00 Cr to Orion Commodities Traders LLP (cancelled GSTIN, 110cc scooter Vahan, controlled by MD’s ex-driver Suresh Pawar). Orion retained ₹0.50 Cr and wired ₹27.50 Cr (`MUB-604`) to Meridian Offshore Holdings Ltd. (Port Louis).',
        '• Final Allocation of Diverted ₹28.00 Crore: (a) Benami Asset Siphoning — Meridian wired ₹15.00 Cr (`SW-8812`) to Coastal Realty Escrow to acquire Alibaug Villa Plot #9 (Deed #ALB-2026-901) in the name of MD daughter Riya Malhotra; (b) Conduit Fees Retained — ₹1.20 Cr (Orion ₹0.50 + Meridian ₹0.50 + Saffron ₹0.20); Unreturned Cash = ₹16.20 Cr; (c) Circular Round-Trip Sales — Meridian wired ₹12.00 Cr (`SW-8849`) to MD-linked Saffron Global Trading (Singapore), which wired ₹11.80 Cr (`SW-9104` ₹6.40 + `SW-9118` ₹5.40) back to GTL (`GTL/EXP/904 & 908`). Reconciliation: ₹22.00 + ₹15.00 + ₹1.20 + ₹11.80 = ₹50.00 Crore.',
        '2. Factual Findings & Financial Statement Impact (EX-03, EX-04 & EX-05):',
        'Cross-checking EX-01..EX-04 proves `GTL/EXP/904 & 908` had zero ICEGATE Shipping Bills or E-Way Bills. Reversing ₹11.80 Cr fictitious sales lowers FY26 EBITDA by ₹4.30 Cr—from ₹18.40 Cr down to ₹14.10 Cr, exposing breach of State Consortium Bank’s ₹16.00 Cr EBITDA covenant (Fraud Triangle Pressure) alongside MD ERP overrides (Opportunity) and "bridge liquidity" excuses (Rationalization).',
        '3. SA 240 & Statutory Section 143(12) Escalation (EX-06):',
        'Reject MD’s plea for silent Board reversal. Under SA 240 and Companies Act Section 143(12) & Rule 13, officer fraud ≥ ₹1.00 Cr mandates reporting to the Board/Audit Committee within 2 days, allowing 45 days for reply, and filing Form ADT-4 with the Central Government within 15 days thereafter (plus CARO 2020).',
      ],
      keyTerms: [
        { term: '28.00', aliases: ['Orion', 'HNB-214'] },
        { term: '15.00', aliases: ['Alibaug', 'Riya Malhotra', '16.20'] },
        { term: '11.80', aliases: ['Saffron', 'round-trip', 'circular'] },
        { term: '14.10', aliases: ['covenant', '16.00'] },
        { term: 'ADT-4', aliases: ['143(12)', '45 days'] },
      ],
      rubric: [
        {
          id: 'for-r1',
          criterion: 'Complete Rupee-for-Rupee Flow-of-Funds Reconciliation (₹50.00 Cr)',
          detail:
            'Reconciles ₹22.00 Cr genuine (`BHF`+`WPUC`) + ₹28.00 Cr Orion -> ₹15.00 Cr Villa + ₹1.20 Cr shell fees (₹16.20 Cr unreturned) + ₹11.80 Cr Saffron round-trip.',
          maxPoints: 7,
        },
        {
          id: 'for-r2',
          criterion: 'Cross-Exhibit Detection of Round-Tripped Fake Sales (₹11.80 Cr)',
          detail:
            'Links `SW-8849` -> `SW-9104/9118` to zero ICEGATE Shipping Bills and Saffron’s MD KYC phone, reducing EBITDA from ₹18.40 Cr to ₹14.10 Cr (< ₹16.00 Cr covenant).',
          maxPoints: 6,
        },
        {
          id: 'for-r3',
          criterion: 'GSTIN, Vahan, Registry & SA 240 Fraud Triangle Evidence',
          detail:
            'Cites cancelled GSTIN, scooter Vahan, MD ex-driver LLP, Deed #ALB-2026-901, plus Pressure, Opportunity, and Rationalization.',
          maxPoints: 6,
        },
        {
          id: 'for-r4',
          criterion: 'Mandatory Sec. 143(12) & Form ADT-4 Escalation Timeline',
          detail:
            'Rejects quiet reversal and specifies ₹1.00 Cr threshold, 2-day Board notice, 45-day reply, 15-day Form ADT-4 filing, and CARO 2020.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Show the full ₹50.00 Cr cash bridge first, then explain the ₹11.80 Cr Saffron round-trip / ₹14.10 Cr EBITDA breach, and conclude with Form ADT-4.',
        level2:
          'Make sure ₹22.00 + ₹15.00 + ₹1.20 + ₹11.80 = ₹50.00 Cr balances explicitly, and quote 2d / 45d / 15d.',
        level3:
          'Quote ₹28.00 Cr Orion, ₹15.00 Cr Villa, ₹1.20 Cr fees (₹16.20 Cr unreturned), ₹11.80 Cr Saffron, ₹14.10 Cr EBITDA, SA 240, and Sec. 143(12) Form ADT-4.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'for-iss-01',
      title: 'Tier-1 Shell Diversion & Benami Alibaug Villa (₹16.20 Cr Unreturned)',
      summary:
        'Separated ₹22.00 Cr genuine suppliers (`BHF` & `WPUC`) from ₹28.00 Cr paid to Orion Commodities (cancelled GSTIN, scooter Vahan, MD ex-driver) and traced ₹15.00 Cr (`SW-8812`) to Riya Malhotra’s Alibaug Villa plus ₹1.20 Cr conduit fees (= ₹16.20 Cr unreturned).',
      provingExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03', 'for-ex-04'],
      standardReference: 'SA 240, SA 500 & Benami Property Transactions Act',
      detectionCalculationIds: ['for-calc-01', 'for-calc-02'],
      detectionDecisionIds: ['for-dec-01'],
      detectionSampleIds: ['for-smp-01', 'for-smp-02', 'for-smp-03', 'for-smp-04'],
    },
    {
      id: 'for-iss-02',
      title: 'Cross-Exhibit Twist — ₹11.80 Cr Diverted Funds Returned as Fake Export Sales',
      summary:
        'Cross-checked EX-01, EX-02, EX-03, and EX-04 to prove Meridian Offshore wired ₹12.00 Cr (`SW-8849`) to MD-linked Saffron Global, which returned ₹11.80 Cr (`SW-9104/9118`) against zero-Shipping-Bill invoices (`GTL/EXP/904 & 908`) to lift EBITDA from ₹14.10 Cr to ₹18.40 Cr above the ₹16.00 Cr bank covenant.',
      provingExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03', 'for-ex-04'],
      standardReference: 'SA 240 (Fraudulent Financial Reporting) & Ind AS 115 / AS 9',
      detectionCalculationIds: ['for-calc-03', 'for-calc-04'],
      detectionDecisionIds: ['for-dec-02'],
      detectionRequiredExhibitIds: ['for-ex-01', 'for-ex-02', 'for-ex-03', 'for-ex-04'],
      detectionSampleIds: ['for-smp-05'],
    },
    {
      id: 'for-iss-03',
      title: 'Refusing Quiet Reversal & Triggering Sec. 143(12) Form ADT-4',
      summary:
        'Refuted MD Vikram Malhotra’s "cash came back" excuse and quiet-reversal plea (EX-05), enforcing Sec. 143(12) & Rule 13 (≥ ₹1.00 Cr officer fraud: 2-day Board notice -> 45-day reply -> 15-day Form ADT-4 filing) plus CARO 2020 disclosure.',
      provingExhibitIds: ['for-ex-05', 'for-ex-06'],
      standardReference: 'SA 240, Sec. 143(12) & Rule 13 (Form ADT-4) · CARO 2020',
      detectionDecisionIds: ['for-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 'for-fu-01',
      question:
        'Management argues that because ₹11.80 Crore returned into Ghost Traders’ bank account (`SW-9104/9118`) before 31 January 2026, only the remaining net amount concerns the auditor. Evaluate this defence under SA 240.',
      standardReference: 'SA 240 — Financial Statement Fraud vs. Asset Misappropriation',
      suggestedAnswer:
        'The defence fails on both counts. Under SA 240, fraud includes both misappropriation of assets (₹15.00 Cr Alibaug Villa + ₹1.20 Cr conduit fees = ₹16.20 Cr unreturned) AND fraudulent financial reporting. Cycling ₹11.80 Cr of diverted loan funds back as zero-dispatch export sales (`GTL/EXP/904 & 908`) fabricated ₹4.30 Cr of EBITDA to conceal a ₹14.10 Cr breach of the ₹16.00 Cr bank covenant.',
    },
    {
      id: 'for-fu-02',
      question:
        'Which forensic corroboration checks across bank statements, GSTIN/E-Way portals, and registry extracts distinguish genuine supplier Bharat Heavy Forgings from shell conduit Orion Commodities and round-trip buyer Saffron Global?',
      standardReference: 'SA 500 (Reliability of Audit Evidence) & ICAI FAIS',
      suggestedAnswer:
        'Bharat Heavy Forgings showed an active GSTIN matched in GSTR-2B, valid 24-ton truck E-Way Bill (`EWB-441028`), weighbridge slip, and an established 210-employee EPFO filing. By contrast, Orion had a suo-motu cancelled GSTIN, a 110cc scooter Vahan plate, zero gate pass, and an MD ex-driver partner—while Saffron Global showed zero ICEGATE Shipping Bills and shared KYC phone details with the MD’s office.',
    },
    {
      id: 'for-fu-03',
      question:
        'Once Ghost Traders’ Board agrees to pass a journal entry reversing the ₹11.80 Crore fake export invoices, can the auditor skip filing Form ADT-4 under Section 143(12) of the Companies Act, 2013?',
      standardReference: 'Companies Act, 2013 — Sec. 143(12) & Rule 13 (Form ADT-4)',
      suggestedAnswer:
        'No. Section 143(12) & Rule 13 impose a mandatory statutory duty whenever the auditor has reason to believe an officer/employee committed fraud involving ₹1.00 Crore or more. Accounting reversal or executive discipline never waives reporting: the auditor must report to the Board/Audit Committee within 2 days, allow 45 days for reply, and file Form ADT-4 with the Central Government within 15 days thereafter.',
    },
  ],
};
