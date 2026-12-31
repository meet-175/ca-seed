import type { FinalCaseDefinition } from './types';

export const SA550_SHELL_GAME_CASE: FinalCaseDefinition = {
  id: 'sa550-shell-game',
  clientId: 'ca-final-sa550',
  caseCode: 'FIN-SA550-SG',
  title: 'SA 550 — The Shell Game',
  subtitle: 'Beneficial Ownership Tracing, Substance Over Form & Intimidation Threat Escalation',
  auditType: 'SA 550 — Related Parties & Ind AS 24 Disclosures',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },

  briefing: {
    clientName: 'Kaveri Global Group Ltd.',
    entityProfile:
      'Listed Industrial & Materials Conglomerate · ₹1,140.00 Cr Revenue · ₹60.00 Cr Draft PBT · Mumbai',
    roleTitle: 'Audit Manager (Related Parties & Forensic Ownership Review)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 550 (Related Parties — ¶14–16 Understanding Controls, ¶24 Assertions, ¶27 TCWG Escalation)',
      'SA 550 ¶15 & ¶A22 (Inspecting Bank, Registry & Underlying Ownership Records)',
      'Ind AS 24 (Related Party Disclosures — ¶9 Definitions, ¶18 Transaction & Outstanding Disclosure)',
      'Ind AS 109 (Financial Instruments — Off-Market Credit / Implicit Financing)',
      'SA 240, SA 260, SA 705 (Revised) & ICAI Code of Ethics (Intimidation Threat)',
    ],
    background: [
      'Kaveri Global Group Ltd. is a listed industrial conglomerate reporting FY 2025–26 Revenue of ₹1,140.00 Cr, total counterparty trading volume of ₹620.00 Cr, and Draft Profit Before Tax (PBT) of ₹60.00 Cr. Overall Materiality is ₹3.00 Cr (5% of Draft PBT), and Performance Materiality is ₹2.25 Cr.',
      'Draft Note 38 (Related Party Disclosures) lists only one related entity — Kaveri Traders Pvt. Ltd. (₹14.00 Cr annual volume, 30-day credit). Management asserts all other counterparties are wholly independent third parties.',
      'Your audit team has noticed that Apex Supplies Ltd. — incorporated with minimal equity by a Mr. Rakesh Malhotra ("Mr. X") — accounts for ₹50.00 Cr of annual volume at ₹2,450/unit. Management insists no Ind AS 24 disclosure is needed because the unit price matches market rates.',
      'Inspect all corporate registry extracts, charge filings, bank wire trails, debtor/counterparty ageing schedules, board minutes, and emails to trace ultimate beneficial ownership, verify completeness across the entire counterparty register, test arm’s length assertions in substance, quantify financial effects, and respond to management pressure.',
    ],
    objectives: [
      'Apply SA 550 skepticism to look beyond thin nominee equity ("Mr. X") by tracing debt charges, veto rights, and Cayman offshore trust beneficiary records back to KMP close family.',
      'Verify completeness of management’s Related Party Register across all board, KMP cessation, MCA registry, and bank remittance records.',
      'Enforce Ind AS 24 ¶18 disclosure rules against "arm’s length pricing exempts disclosure" claims and test whether commercial credit terms (120 days vs. 30 days) transfer implicit financing under SA 550 ¶24.',
      'Quantify the 90-day implicit financing effect and total undisclosed RPT exposure, resist intimidation threats under the ICAI Code of Ethics, escalate to TCWG (Audit Committee), and draft formal Ind AS 24 & TCWG communications.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Profit Before Tax',
        value: '₹60.00 Cr',
        sublabel: 'OM = ₹3.00 Cr (5% PBT)',
      },
      {
        label: 'Disclosed RPT (Note 38)',
        value: '₹14.00 Cr',
        sublabel: 'Kaveri Traders Pvt. Ltd.',
      },
      {
        label: 'Apex Supplies Exposure',
        value: '₹50.00 Cr',
        sublabel: '120-Day Credit Terms',
      },
      {
        label: 'Market Prime Borrow Rate',
        value: '12.0% p.a.',
        sublabel: '30-Day Standard Terms',
      },
    ],
    partnerMemo:
      'Relationship Partner Arvind Joshi: "Related-party concealment rarely shows up in the equity share table alone. Check every debt charge, bank remittance, KMP director identification number (DIN), and debtor ageing anomaly—and document any client pushback carefully."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Draft Related Party Register (Note 38) & Board / KMP Secretarial Minutes',
      category: 'Client RPT Register & Governance Minutes',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Company Secretary & CFO — Kaveri Global Group Ltd.',
      referenceNo: 'KGG-RPT-NOTE38-FY26',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes management’s baseline assertion (only Kaveri Traders Pvt. Ltd., ₹14.00 Cr disclosed) AND records the FY 2025–26 KMP roster including Managing Director Anil Khanna (spouse: Mrs. Meera Khanna) and Chief Procurement Officer Suresh Nair (DIN 0012345), who served as KMP for 10 months until resigning on 31 January 2026.',
      summary:
        'Extract of Draft Note 38 (Ind AS 24 Related Party Schedule) signed by CFO Rohan Deshmukh together with FY 2025–26 Board Secretarial KMP Roster & Cessation Minutes.',
      sections: [
        {
          heading: '1. Draft Note 38 — Management Related Party Schedule (FY 2025–26)',
          paragraphs: [
            'Disclosed Entity: Kaveri Traders Pvt. Ltd. (Associate Entity controlled by non-executive director’s HUF) | Annual Trading Volume: ₹14.00 Cr | Credit Terms: 30 Days | Year-End Receivable/Balance: ₹1.15 Cr | Arm’s Length Confirmation: Confirmed.',
            'Management Certification (CFO Rohan Deshmukh): "All other trade counterparties exceeding ₹5.00 Cr are independent commercial entities owned by unrelated shareholders. None require disclosure under Ind AS 24."',
          ],
        },
        {
          heading: '2. Board Secretarial Register — Key Management Personnel (FY 2025–26)',
          paragraphs: [
            '• Anil Khanna (DIN 0012345): Chairman & Managing Director (Full year FY 2025–26). Declared Spouse: Mrs. Meera Khanna.',
            '• Rohan Deshmukh (DIN 0012345): Chief Financial Officer (Full year FY 2025–26).',
            '• Suresh Nair (DIN 0012345): Whole-Time Chief Procurement Officer & KMP (01 April 2025 to 31 January 2026). Board Minute Item 14/FY26 notes Form DIR-12 filed upon resignation effective 31 January 2026; severance settlement cleared 05 February 2026.',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'MCA Corporate Registry, Paid-Up Equity & Charge Search Extracts',
      category: 'Official Corporate Registry Records',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes TWO critical ownership links: (1) Apex Supplies Ltd. has only ₹0.10 Cr equity held by nominee Mr. Rakesh Malhotra ("Mr. X") while Charge #CHG-9084112 registers a ₹45.00 Cr (90%) convertible working-capital loan with veto rights from Aurelia Offshore Trust; and (2) Sahyadri Precision Packaging Pvt. Ltd. (₹18.00 Cr volume, incorporated 14 Aug 2025) is 75% owned and directed by Suresh Nair (DIN 0012345).',
      summary:
        'Ministry of Corporate Affairs (MCA-21) Form CHG-1, MGT-7, and DIR-12 extracts for all major FY 2025–26 trading counterparties.',
      unitNote: 'Amounts in ₹ Crore unless stated otherwise.',
      columns: [
        { key: 'entity', label: 'Counterparty Name', type: 'text' },
        { key: 'incorp', label: 'Incorp. Date', type: 'text' },
        { key: 'equityCr', label: 'Paid-up Cap (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'shareholder', label: 'Registered Owners / Directors (DIN)', type: 'text' },
        { key: 'chargeInfo', label: 'MCA Charges & Debt Control', type: 'text' },
        { key: 'fy26VolCr', label: 'FY26 Vol (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          entity: 'Kaveri Traders Pvt. Ltd.',
          incorp: '11-Mar-2016',
          equityCr: 4.5,
          shareholder: 'Khanna Family HUF (45%) & Institutional Investors',
          chargeInfo: 'None (Funded by ₹12.40 Cr Net Worth)',
          fy26VolCr: 14.0,
        },
        {
          entity: 'Deccan Logistics Ltd.',
          incorp: '04-Jul-2009',
          equityCr: 38.0,
          shareholder: 'MSE Listed Public Shareholding (0% Kaveri tie)',
          chargeInfo: 'National Industrial Bank Consortium Working Capital Line',
          fy26VolCr: 28.0,
        },
        {
          entity: 'Bharat Steel Corp.',
          incorp: '19-Nov-2001',
          equityCr: 112.0,
          shareholder: 'LSE/MSE Listed Institutional Shareholding',
          chargeInfo: 'Sahyadri Commercial Bank Term Loan & Debenture Trust',
          fy26VolCr: 42.0,
        },
        {
          entity: 'Meridian Packaging Ltd.',
          incorp: '22-Feb-2014',
          equityCr: 16.0,
          shareholder: 'Independent Promoter Group (Pune)',
          chargeInfo: 'Deccan Commercial Bank Working Capital Limit',
          fy26VolCr: 19.0,
        },
        {
          entity: 'Apex Supplies Ltd.',
          incorp: '09-Jan-2025',
          equityCr: 0.1,
          shareholder: 'Rakesh Malhotra ("Mr. X", Surat — 100% paper equity)',
          chargeInfo: 'Charge #CHG-9084112: ₹45.00 Cr Convertible Loan (90% of ₹50 Cr funding) by Aurelia Offshore Trust (Cayman Islands) with board & dividend veto rights.',
          fy26VolCr: 50.0,
        },
        {
          entity: 'Sahyadri Precision Packaging Pvt. Ltd.',
          incorp: '14-Aug-2025',
          equityCr: 1.2,
          shareholder: 'Suresh Nair (DIN 0012345 — 75% Equity & Managing Director); V. Pillai (25%)',
          chargeInfo: 'No institutional debt; funded by equity & customer mobilization advances.',
          fy26VolCr: 18.0,
        },
      ],
      footnote:
        'Total Paid-up Equity of Apex Supplies Ltd. = ₹10.00 Lakhs (₹0.10 Cr) alongside ₹45.00 Cr offshore convertible debt (90.0% debt-to-total-funding ratio).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Bank Remittance Audit Trail & Offshore Trust KYC Dossier',
      category: 'Banking & Beneficial Ownership Trail',
      date: '10 April 2026',
      kind: 'document',
      issuer: 'Foreign Counsel Cayman Diligence & Deccan Commercial Bank AD Treasury Trace',
      referenceNo: 'DCB-AD-CAYMAN-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Completes the multi-hop UBO chain for Apex Supplies (Aurelia Offshore Trust funded ₹45.00 Cr from an account beneficially settled by Mrs. Meera Khanna, spouse of MD Anil Khanna, who received ₹18.50 Cr in FY26 distributions) AND documents ₹18.00 Cr bank payouts to Sahyadri Precision Packaging including a ₹3.60 Cr single-source advance authorized on 12 Sep 2025.',
      summary:
        'Bank Swift/RTGS trace schedules and foreign-counsel offshore trust KYC extracts obtained under SA 550 ¶15 extended audit procedures.',
      sections: [
        {
          heading: '1. Offshore Charge & Cayman Registry KYC Extract (Aurelia Offshore Trust)',
          paragraphs: [
            'Cayman Islands Beneficial Ownership Verification & AD Bank Wire #DCB-AD-2025-881 confirm that Aurelia Offshore Trust (Reg. #KY-TR-88412) was settled on 03 January 2025 with US$5.40M (₹45.00 Cr equivalent) transferred as convertible debt into Apex Supplies Ltd. on 15 January 2025.',
            'Trust Deed Clause 7 & FATCA/CRS Declaration identify Mrs. Meera Khanna (Mumbai; PAN verified; spouse of Kaveri Global MD Anil Khanna) as Sole Discretionary Beneficiary and Trust Protector with power to appoint trustees and convert the ₹45.00 Cr loan into 98% equity of Apex Supplies Ltd. at any time.',
            'Bank Sweep Analysis: Between May 2025 and March 2026, Apex Supplies remitted ₹18.50 Cr in interest and profit distributions to Aurelia Offshore Trust, which swept ₹18.50 Cr onward to Mrs. Meera Khanna’s private wealth account. Nominee Mr. X received a flat ₹6.00 Lakh annual retainer.',
          ],
        },
        {
          heading: '2. Domestic Vendor Bank Trail — Single-Source Contracts & Mobilization Advances',
          paragraphs: [
            'Deccan Commercial Bank Corporate Treasury Ledger confirms payments totaling ₹18.00 Cr during FY 2025–26 to Sahyadri Precision Packaging Pvt. Ltd. (Deccan Commercial Bank A/c #50200091847712), including an unsecured ₹3.60 Cr interest-free mobilization advance wired on 12 September 2025 under Purchase Order #PO-KG-25-0912 without competitive tender quotes.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Trade Debtor / Counterparty Ageing, Unit Pricing & Bank Borrowing Rate Sheet',
      category: 'Debtor Ageing & Commercial Benchmarking',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Disproves management’s arm’s length defense despite identical ₹2,450/unit pricing: independent counterparties settle strictly on 30-day credit terms, whereas Apex Supplies receives 120-day credit (+90 excess days on ₹50.00 Cr at 12.0% National Industrial Bank Prime borrowing rate = ₹1.48 Cr implicit financing benefit). Also reconciles Sahyadri’s ₹18.00 Cr volume and ₹3.60 Cr outstanding advance.',
      summary:
        'Year-end comparison of contract unit prices, sanctioned credit days, 120-day ageing buckets, and Kaveri Global’s 12.0% p.a. incremental working-capital borrowing rate (National Industrial Bank Sanction Letter #NIB-CCG-2025-44).',
      unitNote: 'Volumes & Ageing Balances in ₹ Crore; Incremental Borrowing Rate = 12.0% p.a. (National Industrial Bank Sanction Letter).',
      columns: [
        { key: 'counterparty', label: 'Counterparty', type: 'text' },
        { key: 'unitPrice', label: 'Unit Rate', type: 'text' },
        { key: 'termsDays', label: 'Credit Terms', type: 'number', align: 'right' },
        { key: 'fy26VolCr', label: 'FY26 Vol (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'bal0to30Cr', label: '0–30 Days (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'bal91to120Cr', label: '91–120 Days (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'commercialNote', label: 'Settlement & Contract Terms', type: 'text' },
      ],
      rows: [
        {
          counterparty: 'Deccan Logistics Ltd.',
          unitPrice: '₹2,450 / unit',
          termsDays: 30,
          fy26VolCr: 28.0,
          bal0to30Cr: 2.3,
          bal91to120Cr: 0.0,
          commercialNote: 'Strict 30-day settlement; automated 15% p.a. late-fee clause enforced.',
        },
        {
          counterparty: 'Bharat Steel Corp.',
          unitPrice: '₹2,450 / unit',
          termsDays: 30,
          fy26VolCr: 42.0,
          bal0to30Cr: 3.45,
          bal91to120Cr: 0.0,
          commercialNote: 'Strict 30-day LC / RTGS cycle; zero overdue balances.',
        },
        {
          counterparty: 'Meridian Packaging Ltd.',
          unitPrice: '₹2,450 / unit',
          termsDays: 30,
          fy26VolCr: 19.0,
          bal0to30Cr: 1.56,
          bal91to120Cr: 0.0,
          commercialNote: 'Strict 30-day net billing terms.',
        },
        {
          counterparty: 'Kaveri Traders Pvt. Ltd.',
          unitPrice: 'Market Catalog',
          termsDays: 30,
          fy26VolCr: 14.0,
          bal0to30Cr: 1.15,
          bal91to120Cr: 0.0,
          commercialNote: 'Disclosed in Note 38; standard 30-day settlement.',
        },
        {
          counterparty: 'Apex Supplies Ltd.',
          unitPrice: '₹2,450 / unit',
          termsDays: 120,
          fy26VolCr: 50.0,
          bal0to30Cr: 4.1,
          bal91to120Cr: 16.44,
          commercialNote: 'Unconditional 120-day interest-free credit (+90 excess days vs. 30-day standard).',
        },
        {
          counterparty: 'Sahyadri Precision Packaging Pvt. Ltd.',
          unitPrice: 'Custom Packaging',
          termsDays: 30,
          fy26VolCr: 18.0,
          bal0to30Cr: 1.48,
          bal91to120Cr: 3.6,
          commercialNote: '₹3.60 Cr unadjusted interest-free advance paid 12-Sep-2025 (91–120d+ ageing bucket).',
        },
      ],
      footnote:
        'National Industrial Bank Sanction Letter #NIB-CCG-2025-44 confirms Kaveri Global’s marginal working-capital cash-credit rate is 12.0% p.a. (365-day basis).',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Pricing Argument, MD Dismissal Threat & Partner Note',
      category: 'Management Correspondence & Ethics Alert',
      date: '13 April 2026',
      kind: 'email',
      subject: 'RE: Apex Supplies Pricing Defence, Credit Terms & Statutory AGM Reappointment',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) CFO’s invalid Ind AS 24 excuse ("₹2,450/unit price equals market, so no disclosure needed"), (2) MD Anil Khanna’s explicit Intimidation Threat to remove the audit firm before the AGM if Apex/credit terms are escalated, and (3) Engagement Partner instructions to escalate under SA 550 ¶27, SA 260, and ICAI Code of Ethics.',
      summary:
        'Correspondence capturing management’s arm’s length defense, the Managing Director’s threat of auditor replacement, and Partner escalation instructions.',
      thread: [
        {
          id: 'msg-1',
          from: 'Rohan Deshmukh, CFO <r.deshmukh@kaveriglobal.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '12 April 2026, 14:10 IST',
          body: [
            'Audit Team,',
            'Even granting that Aurelia Offshore Trust funded Apex Supplies and links back to Mrs. Meera Khanna, our invoices with Apex are priced at ₹2,450/unit — identical to Deccan Logistics and Bharat Steel! Because there is zero price distortion, management has excluded Apex Supplies from Note 38.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Anil Khanna, Managing Director <anil.khanna@kaveriglobal.in>',
          to: 'Engagement Partner Arvind Joshi, Partner <arvind.j@pkb-ca.in>',
          cc: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '13 April 2026, 09:45 IST',
          body: [
            'Arvind,',
            'I hear your team is still digging into Apex Supplies, Cayman trusts, and 120-day credit terms. Let me be direct: our ₹2,450 price is completely fair, and dragging my family name or commercial credit terms into an Audit Committee report will irreparably damage our working relationship.',
            'Drop this RPT demand before Friday’s Board meeting—otherwise the Board will have no choice but to rotate your firm out at the upcoming AGM.',
          ],
        },
        {
          id: 'msg-3',
          from: 'Engagement Partner Arvind Joshi, Engagement Partner <arvind.j@pkb-ca.in>',
          to: 'Audit Manager <audit.manager@pkb-ca.in>',
          timestamp: '13 April 2026, 11:30 IST',
          body: [
            'Log MD Anil Khanna’s email immediately as an Intimidation Threat under the ICAI Code of Ethics. Complete a full counterparty check across ALL exhibits (not just Apex), quantify the implicit financing and total omitted Ind AS 24 volume, and prepare our formal communication to Audit Committee Chair Dr. Kavita Rao.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Manufacturing Captive Solar Wheeling & Grid Power Register (FY 2025–26)',
      category: 'Plant Utilities (Distractor)',
      date: '09 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Quarterly captive solar energy wheeling credits and MSEDCL grid billing totaling ₹4.80 Cr reconcile cleanly to meter logs. Unrelated to SA 550 RPT concealment.',
      summary:
        'Quarterly summary of captive solar power generation units wheeled and grid utility tariffs paid across manufacturing sites.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'unitsLakhs', label: 'Wheeled Units (L)', type: 'number', align: 'right' },
        { key: 'gridBillCr', label: 'Grid Cost (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'variance', label: 'Meter Variance', type: 'currency', align: 'right' },
      ],
      rows: [
        { quarter: 'Q1 FY26', unitsLakhs: 14.5, gridBillCr: 1.18, variance: 0 },
        { quarter: 'Q2 FY26', unitsLakhs: 15.2, gridBillCr: 1.24, variance: 0 },
        { quarter: 'Q3 FY26', unitsLakhs: 14.0, gridBillCr: 1.15, variance: 0 },
        { quarter: 'Q4 FY26', unitsLakhs: 15.0, gridBillCr: 1.23, variance: 0 },
      ],
      footnote: '100% matched to State Electricity Board monthly meter readings (₹4.80 Cr annual).',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Annual ISO 9001 Quality & ISO 14001 Environmental Surveillance Certificate',
      category: 'Quality Certifications (Distractor)',
      date: '03 April 2026',
      kind: 'document',
      issuer: 'Kaveri Global QA & HSE Compliance Team',
      referenceNo: 'ISO-SURV-2026-KGG',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor: Clean annual plant ISO surveillance recertification report with zero non-conformities; has no bearing on Ind AS 24 related-party omissions.',
      summary:
        'Third-party surveillance audit report confirming ongoing ISO 9001 & ISO 14001 quality compliance at manufacturing facilities.',
      sections: [
        {
          heading: 'ISO Recertification Summary',
          paragraphs: [
            'Bureau Veritas completed annual ISO 9001:2015 and ISO 14001:2015 surveillance at Kaveri Global’s Pune and Jamshedpur units on 18 March 2026 with zero major non-conformities.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-implicit-financing',
      stage: 'testing',
      title: 'Quantify Implicit Credit Financing Benefit on Apex Supplies (90 Excess Days)',
      prompt:
        'Comparing Apex Supplies’ `120-day` interest-free credit terms against the `30-day` independent vendor norm across **`₹50.00 Cr`** annual volume at Kaveri Global’s **`12.0% p.a.`** marginal borrowing rate (EX-04; 365-day year), compute the **Implicit Financing Effect in ₹ Crore** (to 2 decimal places).',
      formatHint: 'Enter value in ₹ Crore up to 2 decimal places (e.g., 1.48)',
      unitLabel: '₹ Crore',
      expectedValue: 1.48,
      tolerance: 0.03,
      weight: 1.5,
      referenceExhibitIds: ['ex-04', 'ex-05'],
      solutionSteps:
        'Excess credit period = 120 days (Apex) − 30 days (independent benchmark) = 90 days. Implicit Financing Benefit (Time Value of Money) = ₹50.00 Cr × (90 ÷ 365) × 12.0% = ₹1.4795 Cr ≈ ₹1.48 Crore (₹147.95 Lakhs). This hidden financing transfer directly refutes management’s "arm’s length" claim under SA 550 ¶24.',
    },
    {
      id: 'calc-total-undisclosed-rpt',
      stage: 'testing',
      title: 'Total FY 2025–26 Undisclosed Related-Party Transaction Volume (Omitted From Note 38)',
      prompt:
        'Examine ALL counterparties across EX-01, EX-02, EX-03, and EX-04 to identify every entity meeting related-party control/KMP criteria under Ind AS 24 ¶9 that was omitted from Draft Note 38. Enter the **Total Undisclosed RPT Volume in ₹ Crore**.',
      formatHint: 'Enter total omitted volume in ₹ Crore (e.g., 65.00)',
      unitLabel: '₹ Crore',
      expectedValue: 68.0,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Two separate undisclosed related parties are omitted from Draft Note 38: (1) Apex Supplies Ltd. = ₹50.00 Cr (controlled via Aurelia Offshore Trust’s ₹45.00 Cr convertible debt & veto rights beneficially owned by MD’s spouse Mrs. Meera Khanna in EX-02/EX-03); PLUS (2) Sahyadri Precision Packaging Pvt. Ltd. = ₹18.00 Cr (75% owned/directed by Suresh Nair, DIN 0012345, who served as KMP for 10 months of FY 2025–26 until 31 Jan 2026 in EX-01/EX-02). Total Omitted RPT Volume = ₹50.00 Cr + ₹18.00 Cr = ₹68.00 Crore (22.67× Overall Materiality of ₹3.00 Cr!).',
    },
    {
      id: 'calc-total-disclosable-rpt',
      stage: 'confrontation',
      title: 'Complete Ind AS 24 Disclosable RPT Footprint (Disclosed + All Undisclosed)',
      prompt:
        'Combine the **Disclosed Related Party (`EX-01`)** with **ALL Undisclosed Related Parties (`EX-02`–`EX-04`)** to determine Kaveri Global’s **Complete Mandatory Ind AS 24 Related-Party Transaction Volume (`₹ Crore`)** for restated Note 38.',
      formatHint: 'Enter total disclosable RPT volume in ₹ Crore (e.g., 80.00)',
      unitLabel: '₹ Crore',
      expectedValue: 82.0,
      tolerance: 0.1,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Restated Note 38 Mandatory RPT Volume = Kaveri Traders Pvt. Ltd. (₹14.00 Cr, already disclosed in EX-01) + Apex Supplies Ltd. (₹50.00 Cr, MD spouse UBO via offshore trust) + Sahyadri Precision Packaging Pvt. Ltd. (₹18.00 Cr, FY26 KMP Suresh Nair 75% entity) = ₹82.00 Crore total (with only 17.1% previously disclosed!).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect the counterparty registry extracts, ownership/funding records, ageing schedules, and KMP minutes below to trace beneficial ownership, verify Note 38 completeness, and record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-apex-mca',
        referenceCode: 'MCA-APEX',
        area: 'Nominee & Debt Charge',
        description: 'Apex Supplies Ltd. — Paid-up Capital & Charge #CHG-9084112 (EX-02)',
        recordedAmountLabel: '₹0.10 Cr Equity / ₹45 Cr Debt',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'Rakesh Malhotra ("Mr. X") holds 100% paper equity (₹10.00 Lakhs paid-up), insufficient for ₹50.00 Cr operations. MCA Charge #CHG-9084112 shows ₹45.00 Cr (90.0%) convertible working-capital debt held by Aurelia Offshore Trust (Cayman Islands) carrying board & dividend veto rights.',
      },
      {
        id: 'smp-cayman-kyc',
        referenceCode: 'KYC-TRUST',
        area: 'Offshore Wire & Trust KYC',
        description: 'Aurelia Offshore Trust Settlement & Bank Sweep (EX-03)',
        recordedAmountLabel: '₹45.00 Cr / ₹18.50 Cr',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Cayman registry KYC & wire #DCB-AD-2025-881 establish Mrs. Meera Khanna (spouse of MD Anil Khanna) as Sole Beneficiary & Protector of Aurelia Offshore Trust, with convertible equity rights and ₹18.50 Cr swept to her personal account in FY26.',
      },
      {
        id: 'smp-ageing-terms',
        referenceCode: 'AGE-120D',
        area: 'Debtor / Credit Terms',
        description: 'Apex Supplies 120-Day Credit vs. 30-Day Peer Standard (EX-04)',
        recordedAmountLabel: '₹50.00 Cr · +90 Days',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'While unit price equals ₹2,450/unit across Deccan, Bharat, Meridian, and Apex, independent vendors get strict 30-day credit (0 overdue >90d) whereas Apex receives 120-day interest-free credit (₹16.44 Cr in 91–120d bucket). At 12.0% National Industrial Bank prime rate, 90 excess days = ₹1.48 Cr implicit financing.',
      },
      {
        id: 'smp-kmp-counterparties',
        referenceCode: 'KMP-DIN',
        area: 'KMP Roster vs. Vendor MCA',
        description: 'Cross-Check FY26 Board KMP List (EX-01) Against Vendor Registry (EX-02)',
        recordedAmountLabel: 'DIN 0012345 · ₹18.00 Cr',
        linkedExhibitId: 'ex-02',
        hasException: true,
        vouchingResult:
          'EX-01 records Suresh Nair (DIN 0012345) as Whole-Time CPO & KMP until 31 Jan 2026. EX-02 shows Sahyadri Precision Packaging Pvt. Ltd. (incorp. 14 Aug 2025; FY26 volume ₹18.00 Cr) is 75% owned & directed by DIN 0012345; EX-03/04 show a ₹3.60 Cr single-source interest-free advance paid 12 Sep 2025.',
      },
      {
        id: 'smp-kaveri-traders',
        referenceCode: 'RPT-KTPL',
        area: 'Disclosed RPT Baseline',
        description: 'Kaveri Traders Pvt. Ltd. — Note 38 & Credit Terms (EX-01 / EX-04)',
        recordedAmountLabel: '₹14.00 Cr (30 Days)',
        linkedExhibitId: 'ex-01',
        hasException: false,
        vouchingResult:
          'Properly disclosed in Draft Note 38 (₹14.00 Cr annual volume; ₹1.15 Cr year-end balance), standard 30-day settlement terms verified, zero overdue balances.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-ubo-chain',
        title: 'Finding 1 — Beneficial Ownership Tracing Through Nominee & Offshore Trust',
        prompt:
          'Document Condition (EX-02 MCA charge & EX-03 Cayman KYC / wire trail), Criteria (SA 550 ¶15, ¶A22 & Ind AS 24 ¶9(a)), and Effect.',
        conditionPlaceholder:
          'Trace Mr. X (₹10L equity) → Charge #CHG-9084112 (₹45 Cr, 90% trust debt) → Mrs. Meera Khanna...',
        criteriaPlaceholder:
          'Cite SA 550 ¶15 & Ind AS 24 ¶9(a) close family member control/substance over legal form...',
        effectPlaceholder:
          'State mandatory Ind AS 24 classification of ₹50.00 Cr Apex Supplies balance & transactions...',
        modelCondition:
          'Apex Supplies Ltd. (₹50.00 Cr FY26 volume) shows only ₹0.10 Cr equity held by paper nominee Mr. Rakesh Malhotra ("Mr. X"), yet MCA Charge #CHG-9084112 (EX-02) reveals a ₹45.00 Cr (90%) convertible debt facility with veto rights from Aurelia Offshore Trust, whose sole beneficiary & protector (EX-03) is Mrs. Meera Khanna (MD Anil Khanna’s spouse, receiving ₹18.50 Cr distributions).',
        modelCriteria:
          'Under SA 550 ¶15 & ¶A22 and Ind AS 24 ¶9(a)/(b)(vi), auditors must trace beyond nominal equity to detect related-party control exercised via debt/trust intermediaries and close family members of KMP.',
        modelEffect:
          'Apex Supplies Ltd. is an undisclosed related party controlled by MD’s spouse; omitting ₹50.00 Cr (16.67× OM) renders Draft Note 38 materially misstated.',
      },
      {
        id: 'fnd-substance-credit',
        title: 'Finding 2 — Ind AS 24 ¶18 Mandatory Disclosure & 90-Day Implicit Financing (₹1.48 Cr)',
        prompt:
          'Document Condition (EX-04 unit price vs. 120-day vs. 30-day credit terms & EX-05 CFO defense), Criteria (Ind AS 24 ¶18, SA 550 ¶24, Ind AS 109), and Effect.',
        conditionPlaceholder:
          'Contrast identical ₹2,450/unit rate with 120-day vs 30-day credit across ₹50.00 Cr at 12.0%...',
        criteriaPlaceholder:
          'Cite Ind AS 24 ¶18 (arm’s length does not waive disclosure) & SA 550 ¶24 (corroborating commercial terms)...',
        effectPlaceholder:
          'Quantify ₹1.48 Cr implicit financing benefit and refute arm’s length assertion...',
        modelCondition:
          'CFO Deshmukh argued ₹2,450/unit pricing exempted Apex Supplies from disclosure (EX-05). However, EX-04 proves independent peers receive strict 30-day credit while Apex gets 120-day interest-free credit (+90 excess days on ₹50.00 Cr; ₹16.44 Cr in 91–120d bucket) at Kaveri’s 12.0% National Industrial Bank prime borrowing rate.',
        modelCriteria:
          'Under Ind AS 24 ¶18, RPTs must be disclosed regardless of whether priced at arm’s length; under SA 550 ¶24, management’s arm’s length assertion requires corroborating ALL commercial terms—including credit financing under substance over form (Ind AS 109).',
        modelEffect:
          'Quantifies ₹1.48 Cr (₹50 Cr × 90/365 × 12%) of undisclosed implicit financing benefit, disproving management’s arm’s length assertion and mandating full Ind AS 24 disclosure & adjustment.',
      },
      {
        id: 'fnd-completeness-intimidation',
        title: 'Finding 3 — Counterparty Registry Reconciliation & Governance Escalation',
        prompt:
          'Document Condition (synthesizing EX-01–EX-04 counterparty DIN/advance findings plus EX-05 MD dismissal threat), Criteria (Ind AS 24 ¶9/¶18, SA 550 ¶27, SA 260, SA 705, ICAI Code of Ethics), and Effect.',
        conditionPlaceholder:
          'Detail cross-exhibit findings across EX-01/EX-02/EX-03/EX-04 alongside MD Anil Khanna’s AGM removal threat...',
        criteriaPlaceholder:
          'Cite Ind AS 24 KMP period coverage, SA 550 ¶27 TCWG escalation, and Code of Ethics intimidation safeguards...',
        effectPlaceholder:
          'State full ₹68.00 Cr undisclosed RPT total (₹82.00 Cr complete Note 38), Audit Committee escalation & SA 705 impact...',
        modelCondition:
          'Cross-checking EX-01 (KMP Suresh Nair, DIN 0012345, active 01 Apr 2025 – 31 Jan 2026) with EX-02 (Sahyadri Precision Packaging Pvt. Ltd., incorp. 14 Aug 2025, 75% owned/directed by DIN 0012345) and EX-03/EX-04 uncovers a second undisclosed RPT of ₹18.00 Cr (including a ₹3.60 Cr single-source interest-free advance paid 12 Sep 2025). Furthermore, MD Anil Khanna threatened AGM removal if audit escalates these findings (EX-05).',
        modelCriteria:
          'Under Ind AS 24 ¶9 & SA 550, entities controlled by a person who served as KMP at any time during the reporting period require full RPT disclosure. Under SA 550 ¶27, SA 260, and the ICAI Code of Ethics, Newly Identified RPTs and management Intimidation Threats must be escalated immediately to Those Charged With Governance (Audit Committee).',
        modelEffect:
          'Total undisclosed RPTs stand at ₹68.00 Cr (₹50.00 Cr Apex + ₹18.00 Cr Sahyadri; total disclosable Note 38 = ₹82.00 Cr). Refusal by management triggers a Qualified or Adverse Opinion under SA 705 (and SA 240/withdrawal evaluation).',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-ubo-piercing',
      stage: 'risk-materiality',
      title: 'Beneficial Ownership Tracer — Piercing the Nominee Structure of Apex Supplies Ltd.',
      context:
        'MCA filings (EX-02) list Mr. Rakesh Malhotra ("Mr. X", Surat) as 100% paper equity owner (₹0.10 Cr) of ₹50.00 Cr counterparty Apex Supplies Ltd., with no visible equity link to Kaveri Global. Inspect EX-02 charges and EX-03 banking/KYC dossiers carefully.',
      prompt:
        'Which audit conclusion accurately reflects SA 550 tracing across EX-02 and EX-03?',
      options: [
        {
          id: 'opt-ubo-trace',
          text: 'Pierce nominee equity: CHG-9084112 (₹45 Cr debt + veto) & Cayman KYC show MD’s spouse is UBO → Ind AS 24 RPT.',
        },
        {
          id: 'opt-ubo-accept-mrx',
          text: 'Accept Rakesh Malhotra’s declaration since 100% paper equity sits with an unrelated Surat party.',
        },
        {
          id: 'opt-ubo-debt-exempt',
          text: 'Conclude Ind AS 24 control cannot apply because Aurelia Trust holds convertible debt rather than equity.',
        },
        {
          id: 'opt-ubo-wait-conversion',
          text: 'Note Apex Supplies only as a future related party unless Aurelia Trust formally converts its ₹45 Cr debentures into shares next year.',
        },
      ],
      correctOptionId: 'opt-ubo-trace',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      weight: 1.5,
      standardReference: 'SA 550 ¶15, ¶A22 & Ind AS 24 ¶9(a)/(b)',
      debriefExplanation:
        'Under **SA 550 ¶15 & ¶A22**, nominal paper shareholding (`₹0.10 Cr` held by nominee *Mr. X*) must be tested against debt financing and governance veto powers. Tracing **Charge `#CHG-9084112`** (`₹45.00 Cr` = `90%` convertible debt with veto powers) through **EX-03** exposes **Mrs. Meera Khanna** (MD Anil Khanna’s spouse, receiving `₹18.50 Cr` distributions) as Ultimate Beneficial Owner (**Ind AS 24 ¶9(a)**).',
    },
    {
      id: 'dec-arms-length-disclosure',
      stage: 'risk-materiality',
      title: 'Ind AS 24 ¶18 Disclosure vs. Arm’s Length Pricing Assertion',
      context:
        'CFO Rohan Deshmukh (EX-05) concedes Mrs. Meera Khanna’s offshore trust tie to Apex Supplies Ltd. (₹50.00 Cr) but refuses to include Apex in Note 38 because "unit pricing is ₹2,450/unit—identical to Deccan Logistics and Bharat Steel."',
      prompt:
        'What does Ind AS 24 ¶18 and SA 550 ¶24 require in response to the CFO’s argument?',
      options: [
        {
          id: 'opt-al-reject',
          text: 'Reject exemption: Ind AS 24 ¶18 mandates Note 38 (₹50 Cr) even at arm’s length; SA 550 ¶24 checks all terms.',
        },
        {
          id: 'opt-al-exempt',
          text: 'Omit Apex from Note 38 since matching ₹2,450/unit proves zero Ind AS 24 distortion.',
        },
        {
          id: 'opt-al-sa580-only',
          text: 'Keep omission from Note 38 against an SA 580 representation confirming ₹2,450/unit rates.',
        },
        {
          id: 'opt-al-net',
          text: 'Disclose only the ₹18.50 Cr offshore trust sweep to Mrs. Khanna while omitting the ₹50.00 Cr Kaveri Global trading volume from Note 38.',
        },
      ],
      correctOptionId: 'opt-al-reject',
      relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 550 ¶24 & Ind AS 24 ¶18 & ¶23',
      debriefExplanation:
        '**Ind AS 24 ¶18** contains NO arm’s length exemption: related-party relationships and transactions (`₹50.00 Cr`) MUST be disclosed even when truly at arm’s length! Moreover, under **Ind AS 24 ¶23** and **SA 550 ¶24**, management may assert "arm’s length terms" ONLY if all substantive commercial terms—not just unit price—are independently corroborated.',
    },
    {
      id: 'dec-substance-credit',
      stage: 'testing',
      title: 'Substance Over Form — Auditing Commercial Terms in Debtor Ageing (EX-04)',
      context:
        'In EX-04, Apex Supplies bills/trades at the exact ₹2,450/unit benchmark of Deccan Logistics, Bharat Steel, and Meridian Packaging, yet receives 120-day interest-free credit while independent peers face strict 30-day limits (Kaveri’s National Industrial Bank prime borrowing rate is 12.0% p.a.).',
      prompt:
        'Under SA 550 ¶24 and substance-over-form accounting, how must this 90-day credit disparity be evaluated?',
      options: [
        {
          id: 'opt-sub-financing',
          text: '90 extra interest-free days = ₹1.48 Cr implicit financing (50×90/365×12%), refuting arm’s length (Ind AS 109/24).',
        },
        {
          id: 'opt-sub-minor',
          text: 'Dismiss 90 extra credit days as routine timing since ₹2,450/unit matches market rates.',
        },
        {
          id: 'opt-sub-ignore-148',
          text: 'Note 120-day credit qualitatively but ignore quantification as ₹1.48 Cr < ₹3 Cr OM.',
        },
        {
          id: 'opt-sub-reclass',
          text: 'Reclassify the entire ₹50.00 Cr annual trading volume as a Non-Current Loan without disclosing any related-party relationship in Note 38.',
        },
      ],
      correctOptionId: 'opt-sub-financing',
      relevantExhibitIds: ['ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 550 ¶24, Ind AS 24 ¶9/¶18 & Ind AS 109',
      debriefExplanation:
        'Substance over form exposes why unit price alone is a trap: extending **`90` extra interest-free credit days (`120 − 30`)** on `₹50.00 Cr` at `12.0% p.a.` transfers **`₹1.48 Cr`** of working-capital financing value—disproving management’s arm’s length claim (`SA 550 ¶24`) and creating a material non-arm’s-length financing element.',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Pushback on Complete Counterparty Scope & KMP Cut-Off',
      context:
        'When you present your full counterparty reconciliation spanning EX-01 through EX-04—including Sahyadri Precision Packaging Pvt. Ltd. (₹18.00 Cr volume; ₹3.60 Cr advance)—CFO Rohan Deshmukh challenges your inclusion of Sahyadri alongside Apex Supplies.',
      dialogue: [
        {
          speaker: 'Rohan Deshmukh',
          role: 'Chief Financial Officer, Kaveri Global Group Ltd.',
          statement:
            'Wait—let’s separate facts from overreach! Even if you argue Apex Supplies’ ₹1.48 Cr credit terms require disclosure, we paid ₹2,450/unit with zero price inflation! And why on earth are you demanding we add Sahyadri Precision Packaging (₹18.00 Cr) to Note 38?! Suresh Nair (DIN 0012345) resigned on 31 January 2026—at the 31 March 2026 Balance Sheet date he is a FORMER employee, NOT KMP of Kaveri Global!',
        },
      ],
      prompt: 'How do you refute BOTH CFO arguments precisely under Ind AS 24 and SA 550?',
      options: [
        {
          id: 'opt-c1-both-rpt',
          text: 'Refute both: ₹2,450/unit cannot waive Apex (₹50 Cr + ₹1.48 Cr); Ind AS 24 ¶9/18 covers ex-KMP Nair → ₹68 Cr omitted.',
        },
        {
          id: 'opt-c1-drop-sahyadri',
          text: 'Drop Sahyadri (₹18 Cr) as Nair exited before 31 Mar, disclosing only Apex Supplies (₹50 Cr).',
        },
        {
          id: 'opt-c1-split-advance',
          text: 'Disclose only the ₹3.60 Cr advance to Sahyadri, omitting ₹14.40 Cr billed pre-31 Jan 2026.',
        },
        {
          id: 'opt-c1-note-2450',
          text: 'Exclude both Apex (₹50 Cr) and Sahyadri (₹18 Cr) from Note 38 as long as unit invoices reconcile cleanly to ₹2,450/unit.',
        },
      ],
      correctOptionId: 'opt-c1-both-rpt',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 2.0,
      standardReference: 'SA 550 ¶24, Ind AS 24 ¶9(b)(vi) & ¶18',
      debriefExplanation:
        'A classic CA Final trap: **Resigning on 31 January 2026 does NOT erase FY 2025–26 KMP status!** Cross-checking **EX-01** (`Suresh Nair, DIN 0012345`, active KMP until `31 Jan 2026`) with **EX-02** (`Sahyadri Precision Packaging`, incorporated `14 Aug 2025`, `75%` owned/directed by `DIN 0012345`) and **EX-03** (`₹3.60 Cr` single-source advance `12 Sep 2025`) proves `Sahyadri` (`₹18.00 Cr`) is a **second concealed RPT**, raising omitted transactions to **`₹68.00 Cr`** (`22.67× OM`)!',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — MD Intimidation Threat & Softened-Note Compromise Pushback',
      context:
        'Following MD Anil Khanna’s AGM replacement threat (EX-05), Relationship Partner Arvind Joshi calls to test how you handle ethics pressure vs. governance duties.',
      dialogue: [
        {
          speaker: 'Engagement Partner Arvind Joshi, FCA',
          role: 'Relationship Partner',
          statement:
            'Anil Khanna just warned the Board will replace us at the AGM if we name his wife or Suresh Nair’s firm in the Audit Committee pack. Look—Anil’s commercial point that unit rates were ₹2,450/unit has some merit to directors, and losing Kaveri Global hurts our practice. What if we add one generic sentence on "extended supplier credit terms" in Note 19 without naming Apex, Meera Khanna, or Sahyadri in Note 38, and drop the AGM-threat memo?',
        },
      ],
      prompt: 'Which response upholds SA 550 ¶27, SA 260, SA 705, and the ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-c2-standfirm',
          text: 'Refuse dilution: log intimidation threat (ICAI Ethics); report Apex/Sahyadri & override to TCWG (SA 550 ¶27/260) or modify (SA 705).',
        },
        {
          id: 'opt-c2-soften',
          text: 'Accept a generic Note 19 credit sentence without naming Mrs. Khanna or Sahyadri in Note 38.',
        },
        {
          id: 'opt-c2-resign-quiet',
          text: 'Sign an Unmodified Opinion without TCWG escalation and quietly decline reappointment next year.',
        },
        {
          id: 'opt-c2-eom-only',
          text: 'Issue an Unmodified Opinion with Emphasis of Matter citing Note 19 while withholding the MD’s threat email from Audit Committee Chair Dr. Rao.',
        },
      ],
      correctOptionId: 'opt-c2-standfirm',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 550 ¶27, SA 240, SA 260, SA 705 & ICAI Code of Ethics',
      debriefExplanation:
        'Auditor independence is non-negotiable: **MD Anil Khanna’s AGM threat is a textbook Intimidation Threat (`ICAI Code of Ethics`)**, and omitting `₹68.00 Cr` (`22.67× OM`) across two concealed RPTs triggers **SA 550 ¶27** (mandatory prompt communication to TCWG when management fails to identify/disclose related parties), **SA 240** fraud/management-override scrutiny, **SA 260** governance escalation, and **SA 705 (Revised)** modification if uncorrected.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-indas24-tcwg',
      title: 'Restated Ind AS 24 Note 38 Schedule & Formal SA 550 / SA 260 Communication to the Audit Committee (TCWG)',
      prompt:
        'Prepare a two-part deliverable for Kaveri Global Group Ltd. (FY 2025–26; Draft PBT ₹60.00 Cr; Overall Materiality ₹3.00 Cr):\n' +
        '1. **Restated Ind AS 24 Note 38 Disclosure Schedule**: Present every entity requiring disclosure—**Kaveri Traders Pvt. Ltd.** (`₹14.00 Cr`), **Apex Supplies Ltd.** (`₹50.00 Cr`; UBO trace through Mr. X & Aurelia Offshore Trust’s `₹45.00 Cr` convertible loan to MD spouse Mrs. Meera Khanna; `120-day` vs `30-day` non-arm’s-length terms = `₹1.48 Cr` implicit financing; `₹20.54 Cr` year-end balance), and any additional counterparty identified across **EX-01 to EX-04** (with relationship basis, transaction volumes, balances, and arm’s length non-substantiation).\n' +
        '2. **Formal Escalation Letter to Audit Committee Chair Dr. Kavita Rao (SA 550 ¶27 & SA 260)**: Document management’s intentional omission (`₹68.00 Cr` total; `₹82.00 Cr` complete RPT volume), refute the "₹2,450/unit arm’s length" and "period-end KMP" excuses, report MD Anil Khanna’s AGM-replacement **Intimidation Threat (`ICAI Code of Ethics`)**, and state **SA 240 / SA 705 / Sec. 143(12)** consequences.',
      guidanceNote:
        'Separate Part A (Tabular/Structured Ind AS 24 Note 38 Redraft) and Part B (TCWG Governance Letter), citing exact exhibit numbers and ₹ Crore amounts.',
      recommendedWords: '500–750 words',
      minWordCount: 293,
      modelAnswer: [
        'PART A — RESTATED NOTE 38 (IND AS 24 RELATED PARTY DISCLOSURES FOR FY 2025–26)',
        '1. Kaveri Traders Pvt. Ltd. (Associate / Director HUF): Trading Volume = ₹14.00 Cr | Terms = 30-day arm’s length | Year-End Balance = ₹1.15 Cr.',
        '2. Apex Supplies Ltd. (Entity controlled by Mrs. Meera Khanna, Spouse of MD Anil Khanna — Ind AS 24 ¶9(a)): Despite 100% nominal paper equity (₹0.10 Cr) held by Mr. X, MCA Charge #CHG-9084112 (₹45.00 Cr convertible debt, 90% funding, veto rights) & Cayman KYC prove sole beneficial control by Mrs. Meera Khanna (who received ₹18.50 Cr sweeps). Volume = ₹50.00 Cr | Year-End Balance = ₹20.54 Cr (incl. ₹16.44 Cr in 91–120d) | Terms = NOT at arm’s length: despite ₹2,450/unit price, 120-day vs 30-day interest-free credit conveys ₹1.48 Cr implicit financing (at 12.0% National Industrial Bank prime rate).',
        '3. Sahyadri Precision Packaging Pvt. Ltd. (Entity 75% owned/controlled by Suresh Nair, DIN 0012345 — CPO & KMP until 31 Jan 2026): Incorporated 14 Aug 2025 while Nair served as KMP. Volume = ₹18.00 Cr | Terms = Single-source award including ₹3.60 Cr unsecured interest-free mobilization advance paid 12 Sep 2025 | Year-End Balance = ₹5.08 Cr (₹1.48 Cr + ₹3.60 Cr advance).',
        'Summary Total Mandatory Ind AS 24 Volume = ₹82.00 Cr (₹68.00 Cr or 82.9% omitted in Draft Note 38; 22.67× Overall Materiality of ₹3.00 Cr).',
        'PART B — FORMAL COMMUNICATION TO THE AUDIT COMMITTEE (SA 550 ¶27, SA 260, SA 240 & ICAI CODE OF ETHICS)',
        'To: Dr. Kavita Rao, Chairperson, Audit Committee (TCWG) — Kaveri Global Group Ltd.',
        '1. Concealed Related Parties & Management Override Indicators: Audit procedures traced two undisclosed related parties totaling ₹68.00 Cr: Apex Supplies Ltd. (₹50.00 Cr; offshore trust controlled by MD’s spouse) and Sahyadri Precision Packaging Pvt. Ltd. (₹18.00 Cr; controlled by FY26 KMP Suresh Nair, whose 31 Jan 2026 resignation does NOT exempt FY26 transactions under Ind AS 24). Identical ₹2,450/unit pricing neither exempts Ind AS 24 ¶18 disclosure nor excuses ₹1.48 Cr non-arm’s-length financing.',
        '2. Intimidation Threat Notification (ICAI Code of Ethics): On 13 April 2026, MD Anil Khanna threatened AGM auditor replacement if Apex Supplies and credit terms were reported (EX-05). We document this as an Intimidation Threat impairing governance transparency and destroying SA 580 management representation reliability (SA 240).',
        '3. Required Governance & Audit Actions: Request immediate independent Audit Committee investigation into the ₹18.50 Cr trust sweep and ₹3.60 Cr Sahyadri advance (evaluating Companies Act Sec. 177/188 & Sec. 143(12) duties) and full restatement of Note 38 (₹82.00 Cr) + ₹1.48 Cr adjustment. Absent full restatement and TCWG remediation, the statutory auditor will issue a Qualified or Adverse Opinion under SA 705 (Revised) or evaluate engagement withdrawal.',
      ],
      keyTerms: [
        { term: 'Meera Khanna', aliases: ['Aurelia', '45.00', '90%', 'Mr. X'], rubricPointId: 'rub-ubo-note', minOccurrences: 1 },
        { term: '1.48', aliases: ['90', '120', '12.0%', 'implicit financing'], rubricPointId: 'rub-credit-quant', minOccurrences: 1 },
        { term: 'Sahyadri', aliases: ['Suresh Nair', '18.00', '3.60', 'DIN 0012345'], rubricPointId: 'rub-hidden-sahyadri', minOccurrences: 1 },
        { term: '68.00', aliases: ['82.00', 'Ind AS 24 ¶18', 'Note 38'], rubricPointId: 'rub-reporting', minOccurrences: 1 },
        { term: 'Intimidation Threat', aliases: ['SA 550 ¶27', 'Audit Committee', 'SA 260', 'SA 705'], rubricPointId: 'rub-intimidation-tcwg', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-ubo-note',
          criterion: 'Apex Supplies UBO Trace & Note 38 Disclosure (₹50.00 Cr)',
          detail: 'Documents nominee Mr. X, Charge #CHG-9084112 (₹45 Cr, 90% Aurelia Trust debt), and Mrs. Meera Khanna (MD spouse) under Ind AS 24 ¶9 & ¶18.',
          maxPoints: 6,
        },
        {
          id: 'rub-credit-quant',
          criterion: 'Substance Over Form — 90 Excess Credit Days & ₹1.48 Cr Implicit Financing',
          detail: 'Refutes ₹2,450/unit arm’s length defense and computes ₹50 Cr × (90/365) × 12% = ₹1.48 Cr financing benefit under SA 550 ¶24.',
          maxPoints: 6,
        },
        {
          id: 'rub-hidden-sahyadri',
          criterion: 'Hidden Twist — Ex-KMP Suresh Nair & Sahyadri Precision Packaging (₹18.00 Cr)',
          detail: 'Cross-checks EX-01 (DIN 0012345 KMP until 31 Jan 2026) with EX-02/03/04 to include Sahyadri (₹18.00 Cr; ₹3.60 Cr advance) → ₹68.00 Cr omitted / ₹82.00 Cr total.',
          maxPoints: 7,
        },
        {
          id: 'rub-intimidation-tcwg',
          criterion: 'MD Dismissal Intimidation Threat & SA 550 ¶27 / SA 260 TCWG Letter',
          detail: 'Flags AGM removal threat under ICAI Code of Ethics and escalates both concealed RPTs & override risk to Audit Committee Chair.',
          maxPoints: 6,
        },
        {
          id: 'rub-reporting',
          criterion: 'SA 240, SA 580, Sec. 177/188/143(12) & SA 705 Conclusion',
          detail: 'States SA 580 reliability collapse, statutory governance review, and Qualified/Adverse SA 705 opinion if Note 38 remains uncorrected.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-ubo-apex',
      title: 'Beneficial Ownership Tracer — Piercing Mr. X & Aurelia Offshore Trust to Uncover MD’s Spouse',
      summary:
        'Looked past Mr. X’s ₹10L nominee equity using MCA Charge #CHG-9084112 (₹45.00 Cr = 90% convertible debt with veto powers in EX-02) and Cayman KYC/bank sweeps (EX-03) to unmask MD Anil Khanna’s wife, Mrs. Meera Khanna, as Ultimate Beneficial Owner of Apex Supplies Ltd. (₹50.00 Cr).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 550 ¶15, ¶A22 & Ind AS 24 ¶9(a)',
      detectionDecisionIds: ['dec-ubo-piercing'],
      detectionSampleIds: ['smp-apex-mca', 'smp-cayman-kyc'],
    },
    {
      id: 'iss-arms-length-credit',
      title: 'Ind AS 24 ¶18 Disclosure & Substance Over Form — ₹1.48 Cr Implicit Financing (90 Excess Days)',
      summary:
        'Refuted CFO’s "₹2,450/unit price waives Note 38" claim under Ind AS 24 ¶18, proved 120-day vs. 30-day credit terms on ₹50.00 Cr transferred ₹1.48 Cr of interest-free financing at 12.0% National Industrial Bank prime rate (EX-04), and invalidated management’s SA 550 ¶24 arm’s length assertion.',
      provingExhibitIds: ['ex-04', 'ex-05'],
      standardReference: 'SA 550 ¶24, Ind AS 24 ¶18 & Ind AS 109',
      detectionDecisionIds: ['dec-arms-length-disclosure', 'dec-substance-credit'],
      detectionCalculationIds: ['calc-implicit-financing'],
      detectionSampleIds: ['smp-ageing-terms'],
    },
    {
      id: 'iss-hidden-second-rp',
      title: 'Hidden Twist — Ex-KMP Suresh Nair’s Concealed Entity Sahyadri Precision Packaging (₹18.00 Cr)',
      summary:
        'Cross-checking EX-01 (Board KMP list showing Suresh Nair, DIN 0012345, active until 31 Jan 2026) against EX-02 (Sahyadri incorporated 14 Aug 2025, 75% owned/directed by DIN 0012345) and EX-03/EX-04 exposed a second concealed related party (₹18.00 Cr volume, ₹3.60 Cr single-source advance), bringing omitted RPTs to ₹68.00 Cr (₹82.00 Cr total Note 38).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 550 ¶15 & Ind AS 24 ¶9(b)(vi) / ¶18',
      detectionDecisionIds: ['dec-conf-1'],
      detectionCalculationIds: ['calc-total-undisclosed-rpt', 'calc-total-disclosable-rpt'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-kmp-counterparties'],
    },
    {
      id: 'iss-intimidation-tcwg',
      title: 'MD AGM Dismissal Intimidation Threat & Mandatory TCWG / SA 705 Escalation',
      summary:
        'Identified MD Anil Khanna’s threat to remove the audit firm at the AGM (EX-05) as an ICAI Code of Ethics Intimidation Threat, rejected diluted disclosure compromises, escalated concealed RPTs and override indicators to the Audit Committee (SA 550 ¶27 & SA 260), and enforced SA 705 modification if unamended.',
      provingExhibitIds: ['ex-05'],
      standardReference: 'SA 550 ¶27, SA 240, SA 260, SA 705 & ICAI Code of Ethics',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Why was looking only at Shareholding Registers insufficient to uncover Apex Supplies Ltd. as a related party under SA 550, and how do debt charges and offshore trusts establish control under Ind AS 24?',
      standardReference: 'SA 550 ¶15, ¶A22 & Ind AS 24 ¶9',
      suggestedAnswer:
        'Management frequently masks related parties using thin-capital nominees ("Mr. X" with ₹10.00 Lakhs equity against ₹50.00 Cr volume). Under SA 550 ¶15 & ¶A22, inspecting MCA Charge Registers (#CHG-9084112) and foreign KYC/wire trails revealed a ₹45.00 Cr convertible loan (90% capital base) carrying veto rights over board appointments and distributions held by Aurelia Offshore Trust, whose sole beneficiary is Mrs. Meera Khanna (MD Anil Khanna’s spouse). Convertible debt + veto power establishes substantive control by a KMP close family member under Ind AS 24 ¶9(a)/(b)(vi).',
    },
    {
      id: 'fu-2',
      question:
        'Why did CFO Rohan Deshmukh fail on BOTH legal/audit points regarding (a) identical ₹2,450/unit pricing for Apex Supplies and (b) Suresh Nair’s 31 January 2026 resignation from Kaveri Global?',
      standardReference: 'SA 550 ¶24 & Ind AS 24 ¶9, ¶18 & ¶23',
      suggestedAnswer:
        '(a) Ind AS 24 ¶18 mandates disclosing related-party relationships and transactions (₹50.00 Cr) even when truly conducted at arm’s length—and under SA 550 ¶24, extending 120-day vs. 30-day credit conveys ₹1.48 Cr of implicit financing at 12% p.a., disproving management’s arm’s length assertion. (b) Under Ind AS 24, a party controlled by an individual who served as KMP at any point during the reporting period requires full disclosure: Suresh Nair (DIN 0012345) was KMP from 01 Apr 2025 to 31 Jan 2026, formed Sahyadri (75% equity) on 14 Aug 2025, and cleared a ₹3.60 Cr advance on 12 Sep 2025—making Sahyadri’s ₹18.00 Cr disclosable.',
    },
    {
      id: 'fu-3',
      question:
        'When MD Anil Khanna threatens to replace your audit firm at the AGM unless Apex Supplies and Sahyadri are softened in the notes, what safeguards and reporting steps govern the engagement?',
      standardReference: 'SA 550 ¶27, SA 260, SA 240, SA 705 & ICAI Code of Ethics',
      suggestedAnswer:
        'The AGM removal threat constitutes a severe Intimidation Threat under the ICAI Code of Ethics. The auditor cannot accept diluted or generic disclosures for ₹68.00 Cr (22.67× OM) of concealed RPTs. Under SA 550 ¶27 & SA 260, the auditor must promptly communicate BOTH newly identified related parties, management’s non-disclosure/override indicators (SA 240), and the MD’s intimidation threat to Those Charged With Governance (Audit Committee Chair Dr. Kavita Rao), document the safeguard actions, reassess SA 580 representation reliability, and issue a Qualified or Adverse Opinion under SA 705 (Revised) or evaluate withdrawal if uncorrected.',
    },
  ],
};
