import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 570 (Revised) — The Final Countdown (Going Concern)
 * Case ID: sa570-final-countdown | ClientId: ca-final-sa570 | Route: /audit-lab/ca-final-sa570
 *
 * Designed for 45-60 minutes of realistic CA Final going-concern audit work.
 * All entities, banks, brokers, and personnel are strictly fictional.
 * Mandatory doctrinal correction: Material Uncertainty Related to Going Concern (MURGC)
 * is a SEPARATE dedicated section of the Independent Auditor's Report under SA 570 (Revised)
 * placed immediately after Basis for Opinion—NEVER an Emphasis of Matter paragraph.
 * Uncertain paragraph numbers, firm benchmarks, and statutory details are marked "VERIFY".
 */
export const SA570_FINAL_COUNTDOWN_CASE: FinalCaseDefinition = {
  id: 'sa570-final-countdown',
  clientId: 'ca-final-sa570',
  caseCode: 'FINAL-A5 · SA 570 (Revised) Going Concern',
  title: 'SA 570 — The Final Countdown',
  subtitle:
    '12-Month Assessment Horizon, Cash-Flow Sensitivity Testing, Evidence Rigor & Separate MURGC Reporting',
  auditType: 'Going Concern Evaluation & Audit Reporting — SA 570 (Revised)',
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
    clientName: 'Vindhya Steel Ltd.',
    entityProfile: 'Listed Alloy & Structural Steel Manufacturer (Ind AS · Schedule III)',
    roleTitle: 'Audit Manager — Deshmukh & Associates (Statutory Auditors)',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (Finalization: May 2026)',
    applicableStandards: [
      'SA 570 (Revised) — Going Concern (¶13, ¶16, ¶21–24)',
      'SA 700 (Revised) — Forming an Opinion & Reporting on Financial Statements',
      'SA 701 — Communicating Key Audit Matters in the Independent Auditor’s Report',
      'SA 705 (Revised) — Modifications to the Opinion',
      'SA 706 (Revised) — Emphasis of Matter & Other Matter Paragraphs',
      'SA 320 & SA 450 — Materiality & Evaluation of Misstatements',
      'Ind AS 1 — Presentation of Financial Statements (Going Concern & Debt Classification)',
    ],
    background: [
      'Vindhya Steel Ltd., a listed steel manufacturer operating mills in Bhilai and Raipur, suffered a severe FY 2025–26 downturn: Draft Revenue fell to ₹680.00 Crore, Draft Net Loss Before Tax hit -₹48.00 Crore, and quarterly operating cash flow deteriorated sharply across FY 2025–26 (Q1 +₹12 Cr, Q2 -₹6 Cr, Q3 -₹18 Cr, Q4 -₹30 Cr; full-year Operating Cash Flow -₹42.00 Crore).',
      'As at 31 March 2026, Vindhya Steel holds ₹600.00 Crore in Total Assets, ₹18.00 Crore in unrestricted cash, and ₹260.00 Crore in senior secured term debt with Deccan Commercial Bank Ltd.—including a ₹55.00 Crore bullet installment maturing on 30 September 2026 and a ₹35.00 Crore working-capital term loan maturing on 31 January 2027.',
      'CFO Suresh Malhotra initially submitted only a 6-month going-concern assessment (April–September 2026) and insisted the company is financially sound based on an informal email from Deccan Commercial Bank, a promoter Letter of Comfort, and an extended 12-month cash forecast showing +₹19.00 Crore closing cash on 31 March 2027. Your audit team must rigorously test every assumption before signing the Independent Auditor’s Report.',
    ],
    objectives: [
      'Examine all exhibits in the Exhibit Room closely, reconcile the 12-month cash flow forecast against loan covenants, bank correspondence, the promoter comfort letter, and corporate property correspondence, flag key audit evidence, and maintain private notes.',
      'Calculate planning materiality for a loss-making capital-intensive entity and enforce SA 570 ¶13’s minimum assessment horizon.',
      'Select substantive going-concern test items, perform cash-flow sensitivity calculations under downside scenarios, and document structured Condition / Criteria / Effect findings.',
      'Handle two rounds of client and reviewer pushback during Confrontation, then draft a Cash-Flow Sensitivity Memo and the exact SA 570 (Revised) reporting section.',
    ],
    financialSnapshot: [
      {
        label: 'FY26 Draft Net Loss (PBT)',
        value: '-₹48.00 Cr',
        sublabel: 'FY26 Operating CF: -₹42.00 Cr',
      },
      {
        label: 'Total Assets (31 Mar 26)',
        value: '₹600.00 Cr',
        sublabel: 'Asset benchmark for SA 320 materiality',
      },
      {
        label: 'Opening Unrestricted Cash',
        value: '₹18.00 Cr',
        sublabel: 'Current Ratio: 0.74× (Covenant ≥ 1.10×)',
      },
      {
        label: '12-Month Debt Maturities',
        value: '₹90.00 Cr',
        sublabel: '₹55 Cr (Sep 26) + ₹35 Cr (Jan 27)',
      },
    ],
    partnerMemo:
      'Partner Memo (CA Madhuri Joshi): Never accept management’s cash flow forecast at face value. Cross-check every single assumed inflow in the 12-month forecast against third-party bank, promoter, and real-estate records before deciding both our sensitivity deficit and the exact SA 570 (Revised) report structure.',
  },
  exhibits: [
    {
      id: 'ex-01-cash-forecast',
      kind: 'table',
      code: 'EX-01',
      title: 'Management’s Extended 12-Month Cash Flow Forecast (April 2026 – March 2027)',
      category: 'Cash Forecast',
      date: '04 May 2026',
      summary:
        'Quarterly 12-month cash flow forecast projecting +₹19.00 Crore closing cash on 31 March 2027 by relying on ₹130.00 Crore of assumed refinancing, asset sale, and promoter inflows.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary quantitative exhibit showing Opening Cash (₹18.00 Cr), 12-month Operating CF (-₹15.00 Cr), Capex & Interest (-₹24.00 Cr), Scheduled Debt Maturities (-₹90.00 Cr) = -₹111.00 Cr pre-plan cash deficit, bridged ONLY by ₹130.00 Cr of unverified inflows: Q2 ₹75.00 Cr Deccan Bank refinancing, Q3 ₹40.00 Cr Raipur Billet Mill sale, and Q4 ₹15.00 Cr Promoter support.',
      unitNote:
        'Ref: VSL/FIN/GC-CF12 (Submitted after auditor requested extension beyond initial Apr–Sep 6-month model) · Amounts in ₹ Crore',
      columns: [
        { key: 'quarter', label: 'Period', type: 'text', align: 'left', filterable: true },
        { key: 'openingCash', label: 'Opening Cash', type: 'currency', align: 'right' },
        { key: 'operatingCf', label: 'Operating CF', type: 'currency', align: 'right' },
        { key: 'capexInterest', label: 'Capex & Int.', type: 'currency', align: 'right' },
        { key: 'debtMaturity', label: 'Debt Maturity', type: 'currency', align: 'right' },
        { key: 'assumedInflow', label: 'Assumed Inflow', type: 'currency', align: 'right' },
        { key: 'closingCash', label: 'Closing Cash', type: 'currency', align: 'right' },
        { key: 'inflowBasis', label: 'Inflow Assumption Basis', type: 'text', align: 'left' },
      ],
      rows: [
        {
          quarter: 'Q1 (Apr–Jun 26)',
          openingCash: 18.0,
          operatingCf: -8.0,
          capexInterest: -6.0,
          debtMaturity: 0.0,
          assumedInflow: 0.0,
          closingCash: 4.0,
          inflowBasis: 'None scheduled',
        },
        {
          quarter: 'Q2 (Jul–Sep 26)',
          openingCash: 4.0,
          operatingCf: -5.0,
          capexInterest: -7.0,
          debtMaturity: -55.0,
          assumedInflow: 75.0,
          closingCash: 12.0,
          inflowBasis: 'Deccan Bank Refinancing (EX-03)',
        },
        {
          quarter: 'Q3 (Oct–Dec 26)',
          openingCash: 12.0,
          operatingCf: -4.0,
          capexInterest: -6.0,
          debtMaturity: 0.0,
          assumedInflow: 40.0,
          closingCash: 42.0,
          inflowBasis: 'Raipur Idle Billet Mill Sale (Nov 26)',
        },
        {
          quarter: 'Q4 (Jan–Mar 27)',
          openingCash: 42.0,
          operatingCf: 2.0,
          capexInterest: -5.0,
          debtMaturity: -35.0,
          assumedInflow: 15.0,
          closingCash: 19.0,
          inflowBasis: 'Vindhya Holdings Promoter Support (EX-04)',
        },
      ],
      footnote:
        '12-Month Totals: Opening Cash ₹18.00 Cr | Operating CF -₹15.00 Cr | Capex & Interest -₹24.00 Cr | Debt Maturities -₹90.00 Cr | Assumed Inflows +₹130.00 Cr | Forecast Closing Cash (31 Mar 2027) +₹19.00 Cr. CFO originally presented only Q1–Q2 (Apr–Sep 2026) citing the Sep 30 bullet maturity. Q3 ₹40.00 Cr inflow assumes net proceeds from divestment of Raipur Idle Billet Mill Land & Shed (Book Value ₹26.00 Cr).',
    },
    {
      id: 'ex-02-covenants-note42',
      kind: 'document',
      code: 'EX-02',
      title: 'Loan Covenant Compliance Schedule, Security Charge & Draft Note 42 (Going Concern)',
      category: 'Loan Covenants',
      date: '03 May 2026',
      issuer: 'Vindhya Steel Ltd. — Treasury & Financial Reporting File (Verified by Audit Team)',
      referenceNo: 'VSL/TREAS/COV-2026-02',
      summary:
        'Documents materiality policy (1% of Total Assets ₹600 Cr), breaches of all 3 Deccan Commercial Bank covenants at 31 March 2026, first mortgage charge over Raipur Mill, and inadequate Draft Note 42.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves (1) SA 320 materiality benchmark for loss-making entity (1% of ₹600.00 Cr Total Assets = ₹6.00 Cr), (2) breach of ALL three bank covenants on 31 Mar 2026 with zero pre-year-end waiver (triggering acceleration/current classification risk under Ind AS 1), (3) Deccan Bank’s first mortgage charge over ALL fixed assets including Raipur Mill, and (4) Draft Note 42’s omission of material uncertainties.',
      sections: [
        {
          heading: '1. Audit Planning Materiality & FY 2025–26 Financial Baseline',
          paragraphs: [
            'Because Vindhya Steel Ltd. incurred a Draft Net Loss Before Tax of -₹48.00 Crore in FY 2025–26, firm materiality policy under SA 320 uses Total Assets as the stable benchmark: Overall Materiality = 1% of Total Assets (₹600.00 Crore) [Firm benchmark — VERIFY]. Performance Materiality = 75% of Overall Materiality; Clearly Trivial Threshold = 5% of Overall Materiality.',
            'Unrestricted Cash & Bank Balances as at 31 March 2026: ₹18.00 Crore (confirmed directly by bankers). Current Assets: ₹111.00 Crore vs. Current Liabilities: ₹150.00 Crore (Net Current Liability position: -₹39.00 Crore).',
          ],
        },
        {
          heading: '2. Deccan Commercial Bank Term Loan (Ref. DCB/TL/2022/908 — ₹260.00 Cr) Covenants & Security',
          paragraphs: [
            'Covenant 1 — Debt Service Coverage Ratio (DSCR): Required ≥ 1.25× | Actual FY 2025–26 = 0.62× (BREACHED).',
            'Covenant 2 — Net Debt / EBITDA: Required ≤ 4.00× | Actual FY 2025–26 = 7.80× (BREACHED).',
            'Covenant 3 — Current Ratio: Required ≥ 1.10× | Actual as at 31 March 2026 = 0.74× (BREACHED).',
            'Waiver & Acceleration Clause: No formal covenant waiver was received on or before 31 March 2026. Clause 14.2 empowers Deccan Commercial Bank to declare an Event of Default and recall the entire ₹260.00 Crore term facility upon covenant breach.',
            'Security Charge Clause 8.1: Term Loan DCB/TL/2022/908 is secured by a first exclusive mortgage and hypothecation over ALL immovable properties and plant assets of Vindhya Steel Ltd., explicitly including the Bhilai plant AND the Raipur Idle Billet Mill land and shed. No mortgaged asset may be sold without Deccan Bank’s prior written No-Objection Certificate (NOC), and disposal proceeds are mandatorily appropriated toward term-loan repayment unless waived in writing.',
          ],
        },
        {
          heading: '3. Management’s Current Draft Note 42 (Going Concern Disclosure — Unamended)',
          paragraphs: [
            'Draft Note 42 reads in full: "During FY 2025–26, the Company experienced temporary industry margin compression. Management has prepared cash flow projections showing positive liquidity and is in routine discussions with its bankers for debt optimization. Accordingly, the financial statements have been prepared on a going concern basis."',
            '[Audit Observation: Draft Note 42 fails to disclose the ₹48.00 Cr net loss, -₹42.00 Cr operating cash outflow, -₹39.00 Cr net current liabilities, breach of all three bank covenants, dependence on unsanctioned ₹75.00 Cr refinancing, non-binding promoter support, and asset-sale uncertainty—nor does it state clearly that a material uncertainty exists that may cast significant doubt on the entity’s ability to continue as a going concern.]',
          ],
        },
      ],
    },
    {
      id: 'ex-03-bank-sanction-draft',
      kind: 'email',
      code: 'EX-03',
      title: 'Email & Unsigned Draft Term Sheet: Deccan Commercial Bank ₹75.00 Cr Refinancing Request',
      category: 'Sanction Drafts',
      date: '02 May 2026',
      subject: 'RE: Vindhya Steel Ltd. — Indicative Discussion on ₹75 Cr Refinancing Proposal',
      summary:
        'Relationship Manager’s informal "looking into it" email paired with an unsigned, non-binding draft term sheet containing unfulfilled conditions precedent.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves under SA 570 ¶16 that management’s Q2 ₹75.00 Cr refinancing inflow lacks binding, reliable audit evidence: the bank email merely says "looking into it", and the draft term sheet is unsigned, non-binding, and conditioned on zero covenant breaches (all 3 are breached!) and ₹25.00 Cr fresh promoter equity.',
      thread: [
        {
          id: 'em-bank-1',
          from: 'Rohan Deshpande <r.deshpande@deccanbank.example> (Relationship Manager, Deccan Commercial Bank)',
          to: 'Suresh Malhotra <cfo@vindhyasteel.example> (CFO, Vindhya Steel Ltd.)',
          timestamp: '02 May 2026 · 17:40 IST',
          attachmentLabel: 'DCB_Indicative_Draft_TermSheet_75Cr_UNSIGNED.pdf',
          body: [
            'Dear Suresh, thanks for sharing your preliminary 6-month funding note. We value our long relationship with Vindhya Steel and are looking into your ₹75.00 Crore refinancing request positively. Our regional team hopes to place an appraisal memo before the Central Credit Committee sometime in August 2026.',
            'Please note this email is purely an operational update and does NOT constitute a credit sanction or commitment by Deccan Commercial Bank. Attached is an illustrative unsigned discussion draft summarizing standard preconditions.',
          ],
        },
        {
          id: 'em-bank-2',
          from: 'Audit Team Note <manager@deshmukhca.example> (Summary of Attached Unsigned Draft Term Sheet)',
          to: 'Engagement File WP-GC-03',
          timestamp: '04 May 2026 · 10:15 IST',
          body: [
            'Inspection of DCB_Indicative_Draft_TermSheet_75Cr_UNSIGNED.pdf confirms watermark "FOR DISCUSSION ONLY — NON-BINDING — NOT A SANCTION LETTER" on every page.',
            'Key Conditions Precedent listed in Clause 9: (i) Formal approval by Central Credit Committee (not yet convened), (ii) No subsisting Event of Default or financial covenant breach under Term Loan DCB/TL/2022/908 (currently ALL 3 covenants are breached per EX-02), and (iii) Upfront infusion of ₹25.00 Crore fresh permanent equity by promoters prior to disbursement (far exceeding the ₹15.00 Cr non-binding comfort letter in EX-04).',
          ],
        },
      ],
    },
    {
      id: 'ex-04-support-letter',
      kind: 'document',
      code: 'EX-04',
      title: 'Promoter Letter of Comfort (Vindhya Holdings Pvt. Ltd.) & Promoter Liquidity Extract',
      category: 'Support Letter',
      date: '01 May 2026',
      issuer: 'Vindhya Holdings Pvt. Ltd. (Promoter Holding Entity) + Audited Balance Sheet Extract',
      referenceNo: 'VHPL/LOC/2026/01',
      summary:
        'Promoter comfort letter indicating non-binding intent to provide up to ₹15.00 Crore in Q4 FY27, paired with promoter financial extract showing only ₹2.40 Crore of unrestricted cash.',
      isKeyEvidence: true,
      evidenceRationale:
        'Under SA 570 ¶16, evaluating a third-party/promoter support letter requires testing BOTH legal enforceability (willingness) AND financial ability: EX-04 fails BOTH tests—the letter expressly disclaims legal binding effect, and Vindhya Holdings holds only ₹2.40 Cr in cash (a ₹12.60 Cr liquidity shortfall against its ₹15.00 Cr stated figure) with ₹82.00 Cr of its own debt.',
      sections: [
        {
          heading: 'Part A — Extract of Letter of Comfort Dated 1 May 2026',
          paragraphs: [
            'To: The Board of Directors, Vindhya Steel Ltd. — "As principal promoter shareholder holding 54% equity in Vindhya Steel Ltd., Vindhya Holdings Pvt. Ltd. expresses its current intention to assist Vindhya Steel Ltd. with up to ₹15.00 Crore of funding during Q4 FY 2026–27 should liquidity needs arise."',
            'Clause 4 (Legal Disclaimer): "This letter represents a statement of present moral intent only, remains subject to prevailing market conditions and future Board discretion of Vindhya Holdings Pvt. Ltd., and shall NOT constitute a legally binding guarantee, enforceable commitment, or irrevocable undertaking."',
          ],
        },
        {
          heading: 'Part B — Audited Financial Extract of Vindhya Holdings Pvt. Ltd. (As at 31 March 2026)',
          paragraphs: [
            'Unrestricted Cash & Bank Balances: ₹2.40 Crore (vs. ₹15.00 Crore assumed in EX-01 Q4 → ₹12.60 Crore liquid cash shortfall).',
            'Other Assets: 54% equity shareholding in Vindhya Steel Ltd. (92% of shares already pledged with Deccan Commercial Bank as collateral security).',
            'External Borrowings of Vindhya Holdings Pvt. Ltd.: ₹82.00 Crore (maturing FY 2027–28); Undrawn Committed Credit Lines: ₹0.00 Crore.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-property-broker-email',
      kind: 'email',
      code: 'EX-05',
      title: 'Email Correspondence: Corporate Office Lease Renewal & Raipur Industrial Property Status',
      category: 'Property & Secretarial',
      date: '06 May 2026',
      subject: 'RE: Mumbai HQ Lease Extension, Municipal Tax & Raipur Billet Mill Mandate Update',
      summary:
        'Routine corporate real-estate email thread covering the Mumbai office lease renewal alongside the external property broker’s status report on the Raipur Idle Billet Mill.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial hidden-twist exhibit: cross-checking EX-05 against EX-01 (Q3 ₹40.00 Cr Raipur sale inflow) and EX-02 (Deccan Bank first mortgage charge) proves the ₹40.00 Cr sale has ZERO active buyers, ZERO LOIs (sole bidder withdrew 28 April), a ₹6.50 Cr electricity lien on title, and NO bank NOC—rendering Q3’s ₹40.00 Cr forecast inflow completely unsubstantiated and pushing closing cash to -₹21.00 Cr even if bank and promoter fund 100%.',
      thread: [
        {
          id: 'em-prop-1',
          from: 'Deepak Kulkarni <cs@vindhyasteel.example> (Company Secretary, Vindhya Steel Ltd.)',
          to: 'Suresh Malhotra <cfo@vindhyasteel.example> (CFO)',
          cc: 'Audit Manager <manager@deshmukhca.example>',
          timestamp: '04 May 2026 · 14:20 IST',
          body: [
            'Dear Suresh, please note Mumbai corporate office lease renewal has been executed at existing rent (₹0.48 Cr p.a., already factored into operating cash flows) and Raipur municipal property tax for FY26 is paid. Forwarding below the status update received from our real-estate mandate broker on the Raipur Billet Mill parcel.',
          ],
        },
        {
          id: 'em-prop-2',
          from: 'Manish Tiwari <m.tiwari@satpurarealty.example> (Director, Satpura Industrial Realty Consultants)',
          to: 'Deepak Kulkarni <cs@vindhyasteel.example>',
          timestamp: '05 May 2026 · 18:05 IST',
          body: [
            'Dear Deepak, updating you on our exclusive divestment mandate for the Raipur Idle Billet Mill Land & Shed (asking price ₹40.00 Crore):',
            '1. Buyer Pipeline: Following the formal withdrawal of our sole interested party (Kalinga Alloys) on 28 April 2026, we currently have ZERO active buyers, ZERO Letters of Intent (LOIs), and ZERO binding or non-binding bids on the table. Local industrial market feedback values the parcel closer to ₹22–25 Crore in a distressed sale.',
            '2. Title & Lender Encumbrances: Kalinga Alloys cited two deal-breakers—(a) an unresolved ₹6.50 Crore Chhattisgarh State Electricity Board arrears lien registered against the land title, and (b) Deccan Commercial Bank’s first mortgage charge (Term Loan DCB/TL/2022/908), for which no Bank NOC for sale has been issued. Even if a future buyer is found, Deccan Bank would require sale proceeds to go directly toward reducing existing term debt rather than company working capital.',
          ],
        },
      ],
    },
    {
      id: 'ex-06-sa570-technical-memo',
      kind: 'document',
      code: 'EX-06',
      title: 'Firm Technical Desk Reference: SA 570 (Revised) Going Concern Reporting Architecture',
      category: 'Technical Reference',
      date: '15 Jan 2026',
      issuer: 'Deshmukh & Associates — National Assurance Quality Desk',
      referenceNo: 'DA/TECH/SA570-2026',
      summary:
        'Standard firm assurance guide summarizing SA 570 (Revised) ¶13 horizon rules, ¶16 evidence rigor, and ¶21–24 audit report structure and placement.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms the mandatory SA 570 (Revised) reporting rules: (1) MURGC is a SEPARATE dedicated section titled "Material Uncertainty Related to Going Concern"—NEVER an Emphasis of Matter paragraph under SA 706 (Revised), (2) it is placed immediately after Basis for Opinion (and before KAM), (3) inadequate disclosure requires Qualified/Adverse Opinion (¶23), and (4) inappropriate going-concern basis requires Adverse Opinion (¶21).',
      sections: [
        {
          heading: '1. Minimum Assessment Horizon (SA 570 ¶13) & Evidence Rigor (SA 570 ¶16)',
          paragraphs: [
            'SA 570 ¶13: If management’s assessment of going concern covers less than 12 months from the date of the financial statements, the auditor MUST request management to extend its assessment period to at least 12 months from that date.',
            'SA 570 ¶16: When events or conditions cast significant doubt on going concern, the auditor must evaluate management’s plans for future actions, test the reliability of underlying cash flow forecast data and assumptions, consider subsequent facts, and request written representations. Informal bank emails, non-binding letters of comfort without verified liquidity, or unsubstantiated asset-sale projections do NOT constitute sufficient appropriate audit evidence.',
          ],
        },
        {
          heading: '2. Audit Reporting Decision Matrix (SA 570 ¶21–24) — Separate MURGC Section vs. EOM',
          paragraphs: [
            'Case A — Going Concern Basis INAPPROPRIATE (SA 570 ¶21): If financial statements are prepared on a going-concern basis when management’s use of that basis is inappropriate (e.g., unavoidable liquidation), the auditor SHALL express an ADVERSE OPINION regardless of footnote disclosure.',
            'Case B — Going Concern Basis Appropriate + Material Uncertainty Exists + ADEQUATE Disclosure (SA 570 ¶22): The auditor SHALL express an UNMODIFIED OPINION and include a SEPARATE SECTION under the heading "Material Uncertainty Related to Going Concern" placed IMMEDIATELY AFTER the "Basis for Opinion" section (and before Key Audit Matters). CRITICAL RULE: Under SA 570 (Revised), this section is NEVER called an "Emphasis of Matter" paragraph—SA 706 (Revised) expressly excludes matters required to be reported under SA 570 ¶22 from Emphasis of Matter.',
            'Case C — Going Concern Basis Appropriate + Material Uncertainty Exists + INADEQUATE Disclosure (SA 570 ¶23): The auditor SHALL express a QUALIFIED OPINION or ADVERSE OPINION under SA 705 (Revised) and explain in the Basis for Qualified/Adverse Opinion section that a material uncertainty exists and the financial statements do not adequately disclose it.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-iso9001',
      kind: 'document',
      code: 'EX-07',
      title: 'ISO 9001:2015 Quality Management System Surveillance Certificate',
      category: 'Plant Operations',
      date: '11 Feb 2026',
      issuer: 'Central India Quality Accreditation Services',
      referenceNo: 'CIQAS/ISO9001/2026/558',
      summary:
        'Routine annual quality management surveillance certificate for Vindhya Steel’s Bhilai rolling mill showing zero non-conformities.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine quality management certification with zero impact on liquidity, debt covenants, or going concern.',
      sections: [
        {
          heading: 'Surveillance Result',
          paragraphs: [
            'Vindhya Steel Ltd.’s Bhilai rolling mill passed annual ISO 9001:2015 surveillance on 9 February 2026 with zero non-conformities. Certificate valid through February 2028.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-canteen-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Bhilai Mill Canteen & Gate Security Vendor Annual Renewal',
      category: 'Administration',
      date: '19 Apr 2026',
      subject: 'FY 2026–27 Canteen & Security Service Contract Renewed (₹0.18 Cr)',
      summary:
        'Routine administrative email confirming ₹0.18 Cr annual canteen and gate security contract renewal already included in Q1–Q4 operating cash flows.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine ₹0.18 Cr admin renewal below the ₹0.30 Cr clearly trivial threshold and already budgeted inside Operating Cash Flow.',
      thread: [
        {
          id: 'em-adm-1',
          from: 'Prashant Verma <admin@vindhyasteel.example> (Plant Administration)',
          to: 'Accounts Payable <ap@vindhyasteel.example>',
          timestamp: '19 Apr 2026 · 12:10 IST',
          body: [
            'Annual canteen catering and gate security contracts at Bhilai Mill have been renewed for FY 2026–27 at ₹0.18 Crore (unchanged from FY26 and already built into operating cash flow estimates).',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-sa570-om',
      stage: 'risk-materiality',
      title: 'Overall Planning Materiality (SA 320 — Loss-Making Entity)',
      prompt:
        'Compute Overall Materiality using the asset benchmark specified in EX-02 (1% of Vindhya Steel Ltd.’s Total Assets of ₹600.00 Crore).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 6.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-covenants-note42'],
      solutionSteps:
        'Because Vindhya Steel incurred a FY26 net loss (-₹48.00 Cr), EX-02 sets SA 320 Overall Materiality at 1% of Total Assets (₹600.00 Cr) = ₹6.00 Crore (Performance Materiality at 75% = ₹4.50 Cr; Clearly Trivial at 5% = ₹0.30 Cr).',
    },
    {
      id: 'calc-sa570-unverified-inflows',
      stage: 'testing',
      title: 'Total Unverified Management Inflows in 12-Month Forecast',
      prompt:
        'Sum ALL unverified / non-binding management financing and asset-sale inflows plugged into the 12-month cash flow forecast (EX-01, EX-03, EX-04, EX-05) in ₹ Crore.',
      formatHint: 'Enter total unverified inflows in ₹ Crore (e.g., 130.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 130.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: [
        'ex-01-cash-forecast',
        'ex-03-bank-sanction-draft',
        'ex-04-support-letter',
        'ex-05-property-broker-email',
      ],
      solutionSteps:
        'Q2 Unsanctioned Deccan Bank refinancing (₹75.00 Cr, EX-03) + Q3 Buyer-less Raipur Billet Mill sale (₹40.00 Cr, EX-05) + Q4 Non-binding Vindhya Holdings comfort letter (₹15.00 Cr, EX-04) = ₹130.00 Crore total unverified inflows.',
    },
    {
      id: 'calc-sa570-sensitivity-raipur',
      stage: 'testing',
      title: 'Sensitivity Case A — 31 Mar 2027 Closing Cash Excluding ONLY the Raipur Asset Sale',
      prompt:
        'Starting from Management’s forecast closing cash on 31 March 2027 (+₹19.00 Cr in EX-01), remove ONLY the unsubstantiated Q3 Raipur Billet Mill sale (assuming Deccan Bank refinancing and promoter support somehow succeed). Enter the resulting signed Closing Cash balance (use a minus sign for a cash deficit).',
      formatHint: 'Enter signed value in ₹ Crore (e.g., -21.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: -21.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-01-cash-forecast', 'ex-05-property-broker-email'],
      solutionSteps:
        'Management Forecast Closing Cash (+₹19.00 Cr) − Unsubstantiated Raipur Mill Sale (₹40.00 Cr, zero buyers & no bank NOC per EX-05) = -₹21.00 Crore cash deficit by 31 March 2027! Even if the bank AND promoter both fund 100%, cash runs out in Q4.',
    },
    {
      id: 'calc-sa570-sensitivity-full',
      stage: 'testing',
      title: 'Full Downside Sensitivity — 31 Mar 2027 Closing Cash Excluding ALL Unverified Inflows',
      prompt:
        'Compute Vindhya Steel’s 31 March 2027 Closing Cash balance if NONE of the ₹130.00 Cr unverified management inflows materialize (Opening Cash ₹18.00 Cr + Operating CF -₹15.00 Cr + Capex/Interest -₹24.00 Cr + Debt Maturities -₹90.00 Cr). Enter signed value.',
      formatHint: 'Enter signed value in ₹ Crore (e.g., -111.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: -111.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: [
        'ex-01-cash-forecast',
        'ex-03-bank-sanction-draft',
        'ex-04-support-letter',
        'ex-05-property-broker-email',
      ],
      solutionSteps:
        'Opening Cash (₹18.00 Cr) − Operating CF Outflow (₹15.00 Cr) − Capex & Interest (₹24.00 Cr) − Scheduled Debt Maturities (₹90.00 Cr) = -₹111.00 Crore (equivalently: +₹19.00 Cr forecast − ₹130.00 Cr unverified inflows = -₹111.00 Crore). Cash turns negative in Q2 (-₹63.00 Cr on 30 Sep 2026).',
    },
    {
      id: 'calc-sa570-promoter-shortfall',
      stage: 'testing',
      title: 'Promoter Comfort Letter Liquid Cash Shortfall (EX-04)',
      prompt:
        'Compare the ₹15.00 Cr funding cited in Vindhya Holdings Pvt. Ltd.’s Letter of Comfort against its audited unrestricted cash balance in EX-04 to compute the promoter’s liquid cash shortfall (in ₹ Crore).',
      formatHint: 'Enter shortfall in ₹ Crore (e.g., 12.60)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 12.6,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-04-support-letter'],
      solutionSteps:
        'Assumed Q4 Promoter Support (₹15.00 Cr) − Vindhya Holdings Unrestricted Cash (₹2.40 Cr, with ₹0.00 Cr undrawn credit lines and 92% equity already pledged, EX-04) = ₹12.60 Crore liquid cash shortfall.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select going-concern audit items below to inspect third-party corroboration and forecast stress results. Then document your Condition, Criteria, and Effect findings in Working Papers WP-T1 through WP-T3.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-raipur-sale',
        referenceCode: 'GC-CF-Q3-SALE',
        area: 'Q3 Asset Disposal Inflow',
        description:
          'Corroboration of ₹40.00 Cr Q3 cash inflow from sale of Raipur Idle Billet Mill (EX-01) against broker status (EX-05) and bank security terms (EX-02).',
        recordedAmountLabel: '₹40.00 Cr (Q3 FY27)',
        vouchingResult:
          'Satpura Industrial Realty email (05 May 2026, EX-05) confirms sole interested bidder (Kalinga Alloys) withdrew on 28 April 2026; currently ZERO active buyers and ZERO LOIs. Further, a ₹6.50 Cr state electricity lien encumbers the title, and Deccan Commercial Bank holds first mortgage charge (EX-02 Clause 8.1) with NO sale NOC—meaning any future sale proceeds would be swept to repay existing term debt rather than funding working capital.',
        linkedExhibitId: 'ex-05-property-broker-email',
        hasException: true,
      },
      {
        id: 'smp-deccan-refi',
        referenceCode: 'GC-CF-Q2-REFI',
        area: 'Q2 Bank Refinancing',
        description:
          'Testing of ₹75.00 Cr Q2 Deccan Commercial Bank refinancing inflow (EX-01) against RM email and draft term sheet (EX-03).',
        recordedAmountLabel: '₹75.00 Cr (Q2 FY27)',
        vouchingResult:
          'RM email merely states "looking into your request positively" and explicitly disclaims any credit sanction. Attached draft term sheet is unsigned, stamped NON-BINDING, and conditioned on Central Credit Committee approval, ZERO covenant breaches (all 3 are currently breached), and ₹25.00 Cr upfront promoter equity.',
        linkedExhibitId: 'ex-03-bank-sanction-draft',
        hasException: true,
      },
      {
        id: 'smp-promoter-loc',
        referenceCode: 'GC-CF-Q4-LOC',
        area: 'Q4 Promoter Support Letter',
        description:
          'Testing of ₹15.00 Cr Vindhya Holdings Letter of Comfort (EX-04) for both legal enforceability and financial ability.',
        recordedAmountLabel: '₹15.00 Cr (Q4 FY27)',
        vouchingResult:
          'Clause 4 expressly states the letter is "moral intent only" and NOT legally binding. Audited balance sheet extract of Vindhya Holdings shows only ₹2.40 Cr unrestricted cash (₹12.60 Cr shortfall), ₹0.00 Cr undrawn credit lines, ₹82.00 Cr external debt, and 92% of its Vindhya Steel shares already pledged.',
        linkedExhibitId: 'ex-04-support-letter',
        hasException: true,
      },
      {
        id: 'smp-covenant-note42',
        referenceCode: 'GC-COV-NOTE42',
        area: 'Debt Covenants & Note 42',
        description:
          'Verification of 31 March 2026 Deccan Bank covenant ratios, waiver status, and adequacy of Draft Note 42 (EX-02).',
        recordedAmountLabel: '₹260.00 Cr Term Loan',
        vouchingResult:
          'All 3 financial covenants breached on 31 March 2026 (DSCR 0.62× vs ≥1.25×; Net Debt/EBITDA 7.80× vs ≤4.00×; Current Ratio 0.74× vs ≥1.10×) with zero pre-year-end waiver—exposing the ₹260.00 Cr term loan to recall/current classification risk under Ind AS 1. Draft Note 42 omits all breaches, liquidity deficits, and material uncertainty language.',
        linkedExhibitId: 'ex-02-covenants-note42',
        hasException: true,
      },
      {
        id: 'smp-opening-cash',
        referenceCode: 'GC-CASH-OPEN',
        area: 'Opening Cash Verification',
        description:
          'Direct bank balance verification of 1 April 2026 unrestricted opening cash balance in EX-01.',
        recordedAmountLabel: '₹18.00 Cr',
        vouchingResult:
          'Agreed to direct bank confirmations from Deccan Commercial Bank and Narmada Commercial Bank and reconciled bank statements as at 31 March 2026. Balances confirmed unrestricted and lien-free. No exception observed.',
        linkedExhibitId: 'ex-02-covenants-note42',
        hasException: false,
      },
      {
        id: 'smp-debt-schedule',
        referenceCode: 'GC-DEBT-MAT',
        area: 'Scheduled Maturities & Interest',
        description:
          'Reconciliation of Q2 (₹55.00 Cr) and Q4 (₹35.00 Cr) scheduled debt maturities and ₹24.00 Cr annual capex/interest in EX-01.',
        recordedAmountLabel: '₹90.00 Cr Debt / ₹24.00 Cr Int.',
        vouchingResult:
          'Scheduled maturities of ₹55.00 Cr (30 Sep 2026) and ₹35.00 Cr (31 Jan 2027) and quarterly interest/maintenance capex outflows agree exactly to loan amortization schedules and approved maintenance purchase orders. No mathematical error observed.',
        linkedExhibitId: 'ex-01-cash-forecast',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-horizon-and-refi',
        title: 'Working Paper WP-T1: 12-Month Assessment Horizon & Unreliable Refinancing / Promoter Support (SA 570 ¶13 & ¶16)',
        prompt:
          'Document Condition, Criteria, and Effect regarding CFO’s initial 6-month cutoff, the informal Deccan Bank email/draft term sheet (₹75 Cr), and Vindhya Holdings’ comfort letter (₹15 Cr).',
        modelCondition:
          'CFO initially restricted going-concern assessment to 6 months (Apr–Sep 2026). Upon extension to 12 months, Q2 relies on an unsanctioned ₹75.00 Cr Deccan Bank refinancing supported only by an informal "looking into it" email and unsigned conditional draft (requiring zero covenant breaches and ₹25 Cr equity), and Q4 relies on a non-binding ₹15.00 Cr comfort letter from Vindhya Holdings, which holds only ₹2.40 Cr cash (₹12.60 Cr shortfall).',
        modelCriteria:
          'SA 570 (Revised) ¶13 requires management’s going-concern assessment to cover at least 12 months from the financial statement date. SA 570 ¶16 requires evaluating the feasibility of management’s plans using reliable, corroborative audit evidence (including legal enforceability and financial ability of third-party support).',
        modelEffect:
          'Neither the ₹75.00 Cr refinancing nor the ₹15.00 Cr comfort letter can be relied upon as committed liquidity; excluding them alongside Q3’s unsubstantiated sale reveals a full-downside 12-month cash deficit of -₹111.00 Cr (turning negative at -₹63.00 Cr in Q2), confirming a Material Uncertainty Related to Going Concern.',
      },
      {
        id: 'finding-raipur-phantom',
        title: 'Working Paper WP-T2: Cash-Flow Forecast Integrity — ₹40.00 Cr Buyer-Less Raipur Mill Sale',
        prompt:
          'Document Condition, Criteria, and Effect for the Q3 ₹40.00 Cr Raipur Idle Billet Mill disposal assumption in EX-01 cross-checked against EX-02 and EX-05.',
        modelCondition:
          'EX-01 assumes ₹40.00 Cr of net cash proceeds in Nov 2026 (Q3) from selling Raipur Idle Billet Mill, whereas broker Satpura Industrial Realty (EX-05) confirms the sole bidder withdrew on 28 April 2026 leaving ZERO active buyers and ZERO LOIs, a ₹6.50 Cr electricity lien clouds title, and Deccan Commercial Bank holds first mortgage charge (EX-02) with NO sale NOC (and would sweep proceeds against term debt).',
        modelCriteria:
          'SA 570 (Revised) ¶16(c) requires the auditor to evaluate the reliability of underlying data and whether there is adequate support for assumptions underlying cash-flow forecasts.',
        modelEffect:
          'Removing ONLY the phantom ₹40.00 Cr Raipur sale swings 31 March 2027 closing cash from +₹19.00 Cr to a -₹21.00 Cr cash deficit (and -₹36.00 Cr if promoter support also fails)—proving that Vindhya Steel faces a severe cash shortfall within 12 months even if Deccan Bank refinances the ₹75.00 Cr loan.',
      },
      {
        id: 'finding-note42-reporting',
        title: 'Working Paper WP-T3: Covenant Breaches, Inadequate Draft Note 42 & Separate MURGC Reporting',
        prompt:
          'Document Condition, Criteria, and Effect for Vindhya Steel’s covenant breaches, Draft Note 42 omission, and required SA 570 (Revised) audit report treatment.',
        modelCondition:
          'Vindhya Steel breached all three Deccan Bank covenants on 31 March 2026 (DSCR 0.62×, Net Debt/EBITDA 7.80×, Current Ratio 0.74×) with zero pre-year-end waiver, yet Draft Note 42 (EX-02) dismisses issues as "temporary industry margin compression" and omits the covenant breaches, financing/sale uncertainties, and explicit material uncertainty disclosure.',
        modelCriteria:
          'Ind AS 1 and SA 570 (Revised) ¶19 & ¶22–23 require adequate disclosure of the principal events/conditions, management’s plans, and the existence of a material uncertainty. If adequately disclosed, SA 570 ¶22 mandates an Unmodified Opinion with a SEPARATE section titled "Material Uncertainty Related to Going Concern" placed immediately after Basis for Opinion (NEVER an Emphasis of Matter). If Note 42 remains inadequate, SA 570 ¶23 mandates a Qualified or Adverse Opinion.',
        modelEffect:
          'Management must expand Note 42 completely before signing; once adequately disclosed, Deshmukh & Associates must include the separate MURGC section immediately after Basis for Opinion (or issue a Qualified/Adverse Opinion under SA 570 ¶23 if management refuses).',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sa570-horizon',
      stage: 'risk-materiality',
      title: 'Going Concern Assessment Horizon (SA 570 ¶13 — 6 Months vs. 12 Months)',
      context:
        'CFO Suresh Malhotra originally submitted only a 6-month cash forecast (April–September 2026), arguing that the ₹55.00 Crore Deccan Bank bullet installment matures on 30 September 2026 and forecasting beyond September is too speculative in a cyclical steel market.',
      prompt:
        'What is the auditor’s mandatory requirement under SA 570 (Revised) ¶13 regarding management’s 6-month assessment period?',
      options: [
        {
          id: 'opt-hor-correct',
          text: 'Reject 6-month cutoff: request management extend assessment to ≥12 months from FS date (to 31 Mar 2027), covering Q3–Q4 burns, ₹40 Cr asset sale, and ₹35 Cr Jan 2027 debt maturity (SA 570 ¶13).',
        },
        {
          id: 'opt-hor-1',
          text: 'Accept the 6-month (April–September 2026) assessment period as sufficient under SA 570 ¶13 because the largest debt maturity (₹55.00 Crore bullet installment) falls due within those six months and steel prices are volatile.',
        },
        {
          id: 'opt-hor-2',
          text: 'Independently prepare your own 12-month management cash-flow forecast without requesting management to extend its assessment, since SA 570 ¶13 places primary responsibility for creating going-concern budgets on the statutory auditor.',
        },
        {
          id: 'opt-hor-3',
          text: 'Require management to extend its going-concern cash-flow forecast to a mandatory minimum of 36 months (through 31 March 2029) to cover the full remaining maturity of Deccan Commercial Bank’s ₹260.00 Crore term loan.',
        },
      ],
      correctOptionId: 'opt-hor-correct',
      relevantExhibitIds: ['ex-01-cash-forecast', 'ex-06-sa570-technical-memo'],
      weight: 1,
      standardReference: 'SA 570 (Revised) ¶13',
      debriefExplanation:
        'Under SA 570 (Revised) ¶13, if management’s assessment of the entity’s ability to continue as a going concern covers LESS than twelve months from the date of the financial statements, the auditor MUST request management to extend its assessment period to at least twelve months from that date. Stopping at 6 months would have completely masked Q3’s buyer-less ₹40.00 Cr Raipur sale and Q4’s ₹35.00 Cr debt maturity.',
    },
    {
      id: 'dec-sa570-evidence-rigor',
      stage: 'testing',
      title: 'Evidence Rigor & Cash-Flow Forecast Evaluation (SA 570 ¶16)',
      context:
        'You have examined all three inflows supporting management’s +₹19.00 Cr forecast closing cash: Q2 ₹75.00 Cr Deccan Bank refinancing (EX-03), Q3 ₹40.00 Cr Raipur Mill sale (EX-05 & EX-02), and Q4 ₹15.00 Cr Vindhya Holdings comfort letter (EX-04).',
      prompt:
        'Which audit evaluation accurately applies SA 570 (Revised) ¶16 to management’s plans and cash-flow forecast?',
      options: [
        {
          id: 'opt-ev-correct',
          text: 'NONE of the ₹130 Cr inflows is binding: reject informal bank email/draft, non-binding comfort letter (₹2.40 Cr cash), & Raipur sale (0 buyers, ₹6.50 Cr lien, no NOC). Material uncertainty exists (-₹21 Cr to -₹111 Cr deficit).',
        },
        {
          id: 'opt-ev-1',
          text: 'Accept the Deccan Bank Relationship Manager’s written email ("looking into it positively") and the Vindhya Holdings Letter of Comfort as sufficient appropriate audit evidence under SA 570 ¶16, and challenge only the ₹40.00 Cr Raipur asset sale.',
        },
        {
          id: 'opt-ev-2',
          text: 'Treat the ₹40.00 Cr Raipur Idle Billet Mill sale as reliable audit evidence because the land has a ₹26.00 Cr audited book value and Board divestment approval, while rejecting only the unsigned Deccan Bank draft term sheet.',
        },
        {
          id: 'opt-ev-3',
          text: 'Conclude that because management’s 12-month forecast projects positive Operating Cash Flow of +₹2.00 Cr in Q4 and +₹19.00 Cr closing cash, no Material Uncertainty exists under SA 570 once management signs a written representation.',
        },
      ],
      correctOptionId: 'opt-ev-correct',
      relevantExhibitIds: [
        'ex-01-cash-forecast',
        'ex-02-covenants-note42',
        'ex-03-bank-sanction-draft',
        'ex-04-support-letter',
        'ex-05-property-broker-email',
      ],
      weight: 1,
      standardReference: 'SA 570 (Revised) ¶16',
      debriefExplanation:
        'Under SA 570 ¶16, every leg of management’s rescue plan fails audit scrutiny: (1) Deccan Bank’s email is explicitly non-binding and the draft term sheet requires zero covenant breaches & ₹25 Cr promoter equity, (2) Vindhya Holdings’ comfort letter is non-binding and shows a ₹12.60 Cr liquid cash shortfall (₹2.40 Cr cash vs. ₹15.00 Cr), and (3) cross-checking EX-01 with EX-05 & EX-02 exposes the hidden twist—the ₹40.00 Cr Raipur sale has ZERO buyers, a ₹6.50 Cr lien, and NO bank NOC. Sensitivity testing confirms a -₹21.00 Cr deficit without the Raipur sale alone and -₹111.00 Cr full downside.',
    },
    {
      id: 'dec-sa570-reporting-matrix',
      stage: 'testing',
      title: 'SA 570 (Revised) ¶21–23 Reporting Matrix & Separate MURGC Section',
      context:
        'Assume Vindhya Steel’s going-concern basis of accounting remains appropriate (operations continue and restructuring negotiations remain active), a Material Uncertainty clearly exists, and management must decide whether to expand inadequate Draft Note 42 (EX-02).',
      prompt:
        'Which reporting matrix accurately states the mandatory SA 570 (Revised) audit report outcomes?',
      options: [
        {
          id: 'opt-rep-correct',
          text: 'Note 42 adequate → Unmodified + SEPARATE "Material Uncertainty Related to Going Concern" section (NOT EoM) after Basis for Opinion (¶22); Note 42 inadequate → Qualified/Adverse (¶23); basis inappropriate → Adverse (¶21).',
        },
        {
          id: 'opt-rep-1',
          text: 'If Note 42 is expanded adequately → Unmodified Opinion + an "Emphasis of Matter — Going Concern" paragraph under SA 706 placed after Key Audit Matters; if Note 42 remains inadequate → Unmodified Opinion with an Other Matter paragraph summarizing the missing facts.',
        },
        {
          id: 'opt-rep-2',
          text: 'Whenever a Material Uncertainty Related to Going Concern exists—even if management expands Note 42 completely—SA 570 (Revised) ¶22 requires expressing a Qualified Opinion ("Except for going concern...") placed before the Basis for Opinion section.',
        },
        {
          id: 'opt-rep-3',
          text: 'If the going-concern basis of accounting is inappropriate (liquidation unavoidable) yet management provides full, transparent footnote disclosure in Note 42, SA 570 (Revised) ¶21 permits an Unmodified Opinion with a Material Uncertainty Related to Going Concern section.',
        },
      ],
      correctOptionId: 'opt-rep-correct',
      relevantExhibitIds: ['ex-02-covenants-note42', 'ex-06-sa570-technical-memo'],
      weight: 1,
      standardReference: 'SA 570 (Revised) ¶21, ¶22 & ¶23 · SA 705 (Revised) · SA 706 (Revised)',
      debriefExplanation:
        'MANDATORY SA 570 (REVISED) DISTINCTION: (1) Under ¶22, when going concern is appropriate and the material uncertainty is adequately disclosed, express an Unmodified Opinion with a SEPARATE dedicated section titled "Material Uncertainty Related to Going Concern"—NEVER call it an Emphasis of Matter paragraph—placed immediately after Basis for Opinion. (2) Under ¶23, if disclosure is inadequate (like Draft Note 42 in EX-02), issue a Qualified or Adverse Opinion. (3) Under ¶21, if the going-concern basis itself is inappropriate, an Adverse Opinion is mandatory regardless of footnote disclosures.',
    },
    {
      id: 'dec-sa570-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ultimatum to Remove MURGC & Rely on Note 42',
      context:
        'You present your cash-flow sensitivity results (-₹21.00 Cr deficit without the buyer-less Raipur sale; -₹111.00 Cr full downside) to CFO Suresh Malhotra ahead of the Board meeting.',
      dialogue: [
        {
          speaker: 'Suresh Malhotra',
          role: 'Chief Financial Officer, Vindhya Steel Ltd.',
          statement:
            '"Think carefully before destroying a 30-year steel company. We are NOT shutting down—our Bhilai mill is producing, Q4 operating cash flow turns positive (+₹2 Crore), and Deccan Bank told us in writing they are reviewing our ₹75 Crore refinancing positively. If you put a scary \'Material Uncertainty Related to Going Concern\' block right at the top of the audit report, it becomes a self-fulfilling prophecy—lenders will freeze our lines tomorrow! Leave Note 42 as drafted and omit the going-concern paragraph from your audit report, or at most add one quiet sentence at the back."',
        },
      ],
      prompt:
        'How should Deshmukh & Associates respond to CFO Suresh Malhotra’s partly reasonable operational argument and ultimatum?',
      options: [
        {
          id: 'opt-c1-correct',
          text: 'Continuing ops keep GC basis appropriate for now, yet refuse to drop/bury MURGC: demand full Note 42 expansion (covenants, ₹75 Cr loan, ₹15 Cr comfort, ₹40 Cr Raipur sale) and retain separate MURGC after Basis for Opinion (else ¶23 Qualified/Adverse).',
        },
        {
          id: 'opt-c1-1',
          text: 'Remove the Material Uncertainty Related to Going Concern section to avoid triggering a self-fulfilling lender freeze, on condition that CFO Suresh Malhotra signs a written representation promising to secure a buyer for Raipur Mill by September 2026.',
        },
        {
          id: 'opt-c1-2',
          text: 'Accept Draft Note 42 as currently written without demanding expansion, and compromise by moving a brief going-concern sentence into the very end of the Report on Other Legal and Regulatory Requirements so lenders are less alarmed.',
        },
        {
          id: 'opt-c1-3',
          text: 'Issue an immediate Adverse Opinion under SA 570 ¶21 regardless of whether management expands Note 42, because any company that incurs a -₹48.00 Crore net loss and breaches debt covenants is legally barred from using the going-concern basis.',
        },
      ],
      correctOptionId: 'opt-c1-correct',
      relevantExhibitIds: [
        'ex-01-cash-forecast',
        'ex-02-covenants-note42',
        'ex-03-bank-sanction-draft',
        'ex-05-property-broker-email',
        'ex-06-sa570-technical-memo',
      ],
      weight: 1,
      standardReference: 'SA 570 (Revised) ¶21, ¶22 & ¶23 · SA 260 (Revised) · Code of Ethics',
      debriefExplanation:
        'CFO Malhotra is partly right on one point: continuing operations and active restructuring mean liquidation is not yet unavoidable, so the going-concern basis can still be used (avoiding a ¶21 Adverse Opinion IF Note 42 is adequately expanded). However, fear of market reaction ("self-fulfilling prophecy") NEVER justifies omitting a mandatory SA 570 ¶22 section or leaving Note 42 misleadingly incomplete. If management refuses to expand Note 42, the auditor must issue a Qualified or Adverse Opinion under SA 570 ¶23.',
    },
    {
      id: 'dec-sa570-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Reviewer Pushback on Calling MURGC an "Emphasis of Matter"',
      context:
        'Following escalation to the Audit Committee, management expands Note 42 to disclose the -₹48.00 Cr loss, -₹42.00 Cr operating cash outflow, all three covenant breaches, unsanctioned ₹75.00 Cr refinancing, non-binding ₹15.00 Cr comfort letter, and the lack of a buyer/NOC for the ₹40.00 Cr Raipur sale—expressly stating that a material uncertainty exists. During final sign-off review, Senior Partner CA Madhuri Joshi questions your report heading and placement.',
      dialogue: [
        {
          speaker: 'CA Madhuri Joshi',
          role: 'Engagement Quality Reviewer, Deshmukh & Associates',
          statement:
            '"Excellent work getting Note 42 fully expanded—now our opinion can remain Unmodified. One formatting point before we print: under our firm’s legacy audit report template, we always reported going-concern uncertainty inside an \'Emphasis of Matter — Going Concern\' paragraph under SA 706 placed right after Key Audit Matters. Since Note 42 is already prominently disclosed, shouldn’t we label this paragraph \'Emphasis of Matter\' and place it after Key Audit Matters for consistency?"',
        },
      ],
      prompt:
        'What is the mandatory heading, classification, and placement under SA 570 (Revised) ¶22?',
      options: [
        {
          id: 'opt-c2-correct',
          text: 'Reject EoM label/placement: under SA 570 (Rev) ¶22, NEVER call it Emphasis of Matter—use a SEPARATE "Material Uncertainty Related to Going Concern" section IMMEDIATELY AFTER Basis for Opinion (before KAM), citing Note 42.',
        },
        {
          id: 'opt-c2-1',
          text: 'Adopt the legacy "Emphasis of Matter — Material Uncertainty Related to Going Concern" heading under SA 706 (Revised) placed after Key Audit Matters, because SA 570 (Revised) treats MURGC as a specialized sub-type of an Emphasis of Matter paragraph.',
        },
        {
          id: 'opt-c2-2',
          text: 'Omit a separate MURGC section altogether and instead describe Vindhya Steel’s going-concern uncertainty strictly inside the Key Audit Matters (SA 701) section, since SA 701 forbids duplicating going-concern matters across two sections.',
        },
        {
          id: 'opt-c2-3',
          text: 'Place the "Material Uncertainty Related to Going Concern" section at the very top of the Independent Auditor’s Report BEFORE the Opinion section so lenders see the going-concern warning before reading the Unmodified Opinion.',
        },
      ],
      correctOptionId: 'opt-c2-correct',
      relevantExhibitIds: ['ex-06-sa570-technical-memo', 'ex-02-covenants-note42'],
      weight: 1,
      standardReference: 'SA 570 (Revised) ¶22 · SA 701 · SA 706 (Revised)',
      debriefExplanation:
        'MANDATORY SA 570 (REVISED) REPORTING RULE: Never call Material Uncertainty Related to Going Concern an Emphasis of Matter! Under SA 570 (Revised) ¶22 (and SA 706 Revised), MURGC is a SEPARATE, standalone section titled "Material Uncertainty Related to Going Concern", placed immediately after "Basis for Opinion" (never before Opinion, never merged into an Emphasis of Matter, and positioned ahead of Key Audit Matters—while SA 701 KAM cross-refers to the MURGC section rather than replacing it).',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-sa570-sensitivity-murgc',
      title:
        'Draft: Cash-Flow Sensitivity Summary Memo + Separate "Material Uncertainty Related to Going Concern" Section',
      prompt:
        'Assume management has now adequately expanded Note 42 to disclose all going-concern events, covenant breaches, and plan uncertainties. Draft two concise, exam-ready deliverables for Vindhya Steel Ltd. (FY 2025–26): (Part A) Cash-Flow Sensitivity Summary quantifying Management’s 12-month forecast (+₹19.00 Cr closing cash), the three unverified inflows (₹75.00 Cr unsanctioned Deccan Bank refinancing, ₹40.00 Cr buyer-less Raipur Mill sale with ₹6.50 Cr lien & no NOC, and ₹15.00 Cr non-binding Vindhya Holdings comfort letter with ₹12.60 Cr liquid cash shortfall = ₹130.00 Cr total), and key downside sensitivities (-₹21.00 Cr excluding Raipur sale alone; -₹36.00 Cr excluding Raipur + promoter; -₹111.00 Cr full downside); and (Part B) the exact Separate "Material Uncertainty Related to Going Concern" section of the Independent Auditor’s Report under SA 570 (Revised) ¶22, explicitly stating its placement immediately after Basis for Opinion, explaining why it is a separate section (NOT an Emphasis of Matter), and noting the ¶23 / ¶21 consequences if Note 42 had remained inadequate or going concern became inappropriate.',
      guidanceNote:
        'Structure clearly into "PART A: 12-MONTH CASH-FLOW SENSITIVITY ANALYSIS" and "PART B: INDEPENDENT AUDITOR’S REPORT — MATERIAL UNCERTAINTY RELATED TO GOING CONCERN" (followed by a brief placement & reporting note). Never call MURGC an Emphasis of Matter!',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART A — 12-MONTH CASH-FLOW SENSITIVITY SUMMARY (APRIL 2026 – MARCH 2027, SA 570 ¶13 & ¶16):',
        'Management’s extended 12-month forecast starts with ₹18.00 Cr unrestricted cash, absorbs -₹15.00 Cr operating cash outflow, -₹24.00 Cr capex/interest, and -₹90.00 Cr scheduled debt maturities (₹55.00 Cr Sep 2026 bullet + ₹35.00 Cr Jan 2027 loan), producing a pre-plan deficit of -₹111.00 Cr. Management projects +₹19.00 Cr closing cash only by inserting ₹130.00 Cr of unverified inflows: (1) ₹75.00 Cr Deccan Commercial Bank refinancing (informal "looking into it" email + unsigned conditional draft requiring zero covenant breaches when DSCR 0.62×, Net Debt/EBITDA 7.80×, and Current Ratio 0.74× are all breached), (2) ₹40.00 Cr Raipur Billet Mill sale (ZERO active buyers/LOIs after sole bidder withdrew on 28 April, ₹6.50 Cr electricity lien, and Deccan Bank first mortgage with no NOC), and (3) ₹15.00 Cr Vindhya Holdings comfort letter (expressly non-binding; promoter holds only ₹2.40 Cr cash, a ₹12.60 Cr shortfall). Sensitivity outcomes as at 31 March 2027: Excluding ONLY the buyer-less Raipur sale → -₹21.00 Cr deficit; excluding Raipur + promoter support → -₹36.00 Cr deficit; excluding all three unverified inflows → -₹111.00 Cr deficit (cash exhausted in Q2 at -₹63.00 Cr). A Material Uncertainty clearly exists.',
        'PART B — SEPARATE REPORT SECTION (PLACED IMMEDIATELY AFTER "BASIS FOR OPINION", BEFORE KEY AUDIT MATTERS):',
        'MATERIAL UNCERTAINTY RELATED TO GOING CONCERN',
        'We draw attention to Note 42 in the financial statements, which indicates that the Company incurred a net loss before tax of ₹48.00 Crore and operating cash outflows of ₹42.00 Crore during the year ended 31 March 2026 and, as of that date, the Company’s current liabilities exceeded its current assets by ₹39.00 Crore (Current Ratio 0.74×) and the Company breached financial covenants under its ₹260.00 Crore senior term loan facility, with ₹90.00 Crore of debt maturing within twelve months whose refinancing, asset disposal, and promoter support plans remain uncommitted. As stated in Note 42, these events or conditions, along with other matters as set forth in Note 42, indicate that a material uncertainty exists that may cast significant doubt on the Company’s ability to continue as a going concern. Our opinion is not modified in respect of this matter.',
        'REPORTING & PLACEMENT NOTE (SA 570 REVISED ¶21–23): Under SA 570 (Revised) ¶22, this is a SEPARATE dedicated section—NEVER an Emphasis of Matter paragraph under SA 706 (Revised)—placed immediately after Basis for Opinion. Had Note 42 remained inadequate, a Qualified or Adverse Opinion would be mandatory under ¶23; if the going-concern basis itself became inappropriate, an Adverse Opinion would be mandatory under ¶21 regardless of disclosure.',
      ],
      keyTerms: [
        { term: 'Material Uncertainty Related to Going Concern', aliases: ['murgc', 'separate section'], rubricPointId: 'rub-sa570-heading-not-eom', minOccurrences: 1 },
        { term: 'Basis for Opinion', aliases: ['after basis for opinion', 'immediately after'], rubricPointId: 'rub-sa570-placement', minOccurrences: 1 },
        { term: 'Note 42', aliases: ['note 42'], rubricPointId: 'rub-sa570-alternatives', minOccurrences: 1 },
        { term: 'not modified', aliases: ['opinion is not modified', 'unmodified opinion'], rubricPointId: 'rub-sa570-murgc-elements', minOccurrences: 1 },
        { term: '-₹21', aliases: ['-21', '21 cr', '21.00', 'deficit of 21'], rubricPointId: 'rub-sa570-sensitivity', minOccurrences: 1 },
        { term: '-₹111', aliases: ['-111', '111 cr', '111.00'], rubricPointId: 'rub-sa570-sensitivity', minOccurrences: 1 },
        { term: '₹40', aliases: ['40 cr', '40.00', 'raipur', 'no buyer', 'zero buyers'], rubricPointId: 'rub-sa570-sensitivity', minOccurrences: 1 },
        { term: 'SA 570', aliases: ['sa570', '¶22', 'para 22'], rubricPointId: 'rub-sa570-heading-not-eom', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa570-sensitivity',
          criterion: 'Cash-Flow Sensitivity Quantification (-₹21 Cr / -₹36 Cr / -₹111 Cr)',
          detail:
            'Quantified the ₹130.00 Cr unverified inflows (₹75 Cr loan, ₹40 Cr buyer-less Raipur sale, ₹15 Cr non-binding comfort letter with ₹12.60 Cr promoter cash gap) and exact downside cash deficits (-₹21.00 Cr excluding Raipur alone; -₹111.00 Cr full downside).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa570-heading-not-eom',
          criterion: 'Exact Separate Section Heading — NEVER Called an Emphasis of Matter',
          detail:
            'Used the exact separate section heading "Material Uncertainty Related to Going Concern" (SA 570 ¶22) and explicitly confirmed it is NOT an Emphasis of Matter paragraph under SA 706 (Revised).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa570-placement',
          criterion: 'Correct Report Placement (Immediately After Basis for Opinion)',
          detail:
            'Specified exact placement immediately after "Basis for Opinion" (and before Key Audit Matters, never before Opinion or buried at the end).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa570-murgc-elements',
          criterion: 'Mandatory SA 570 ¶22 Paragraph Elements Included',
          detail:
            'Drew attention to Note 42, summarized the key financial/covenant indicators (-₹48 Cr loss, -₹39 Cr net current liabilities, covenant breaches, ₹90 Cr maturities), stated that a material uncertainty exists that may cast significant doubt on going concern, and stated "Our opinion is not modified in respect of this matter."',
          maxPoints: 6,
        },
        {
          id: 'rub-sa570-alternatives',
          criterion: 'Distinction From SA 570 ¶23 (Inadequate Disclosure) & ¶21 (Inappropriate Basis)',
          detail:
            'Clearly noted that inadequate Note 42 disclosure mandates a Qualified/Adverse Opinion (¶23) and an inappropriate going-concern basis mandates an Adverse Opinion regardless of disclosure (¶21).',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-sa570-horizon',
      title: '1. Insufficient 6-Month Assessment Horizon Extended to 12 Months (SA 570 ¶13)',
      summary:
        'CFO Suresh Malhotra initially limited the going-concern model to 6 months (Apr–Sep 2026) around the ₹55.00 Cr bullet maturity. Enforcing SA 570 (Revised) ¶13 forced extension to a full 12 months (through 31 March 2027), uncovering Q3’s unsubstantiated ₹40.00 Cr asset sale and Q4’s ₹35.00 Cr debt maturity.',
      provingExhibitIds: ['ex-01-cash-forecast', 'ex-06-sa570-technical-memo'],
      standardReference: 'SA 570 (Revised) ¶13',
      detectionDecisionIds: ['dec-sa570-horizon'],
    },
    {
      id: 'issue-sa570-bank-promoter',
      title: '2. Unreliable Refinancing & Promoter Support Evidence (₹75 Cr Loan + ₹15 Cr Comfort Letter)',
      summary:
        'Deccan Commercial Bank’s "looking into it" email explicitly disclaimed credit commitment and the unsigned draft term sheet required zero covenant breaches (all 3 are breached) plus ₹25.00 Cr equity (EX-03). Vindhya Holdings’ ₹15.00 Cr comfort letter was expressly non-binding and backed by only ₹2.40 Cr unrestricted cash—a ₹12.60 Cr liquid shortfall (EX-04). Neither constitutes reliable audit evidence under SA 570 ¶16.',
      provingExhibitIds: ['ex-03-bank-sanction-draft', 'ex-04-support-letter', 'ex-02-covenants-note42'],
      standardReference: 'SA 570 (Revised) ¶16',
      detectionCalculationIds: ['calc-sa570-unverified-inflows', 'calc-sa570-promoter-shortfall'],
      detectionDecisionIds: ['dec-sa570-evidence-rigor'],
      detectionSampleIds: ['smp-deccan-refi', 'smp-promoter-loc'],
    },
    {
      id: 'issue-sa570-hidden-twist',
      title: '3. Hidden Twist: Forecast Relies on ₹40.00 Cr Raipur Mill Sale With NO Buyer, ₹6.50 Cr Lien & No Bank NOC',
      summary:
        'Cross-checking EX-01 (Q3 +₹40.00 Cr Raipur sale inflow) against EX-05 (Satpura Industrial Realty email confirming sole bidder withdrew 28 April leaving ZERO active buyers/LOIs and a ₹6.50 Cr electricity lien) and EX-02 (Deccan Bank first mortgage charge with no sale NOC) exposes a phantom disposal assumption. Removing ONLY the ₹40.00 Cr Raipur sale flips 31 March 2027 closing cash from +₹19.00 Cr to a -₹21.00 Cr deficit (and -₹111.00 Cr full downside).',
      provingExhibitIds: ['ex-01-cash-forecast', 'ex-02-covenants-note42', 'ex-05-property-broker-email'],
      standardReference: 'SA 570 (Revised) ¶16(c) — Cash-Flow Forecast & Underlying Assumptions',
      detectionCalculationIds: ['calc-sa570-sensitivity-raipur', 'calc-sa570-sensitivity-full'],
      detectionRequiredExhibitIds: ['ex-01-cash-forecast', 'ex-05-property-broker-email'],
      detectionSampleIds: ['smp-raipur-sale'],
    },
    {
      id: 'issue-sa570-covenants-note42',
      title: '4. Triple Loan Covenant Breach & Inadequate Draft Note 42 Disclosure',
      summary:
        'Vindhya Steel breached DSCR (0.62× vs ≥1.25×), Net Debt/EBITDA (7.80× vs ≤4.00×), and Current Ratio (0.74× vs ≥1.10×) on 31 March 2026 with zero pre-year-end waiver, exposing ₹260.00 Cr of term debt to recall/current classification under Ind AS 1. Draft Note 42 omitted these facts and required complete expansion to avoid a Qualified or Adverse Opinion under SA 570 ¶23.',
      provingExhibitIds: ['ex-02-covenants-note42', 'ex-06-sa570-technical-memo'],
      standardReference: 'Ind AS 1 · SA 570 (Revised) ¶19 & ¶23 · SA 705 (Revised)',
      detectionDecisionIds: ['dec-sa570-confrontation-1'],
      detectionSampleIds: ['smp-covenant-note42'],
    },
    {
      id: 'issue-sa570-murgc-not-eom',
      title: '5. Mandatory Reporting Format: Separate "Material Uncertainty Related to Going Concern" Section (NEVER an EOM)',
      summary:
        'Under SA 570 (Revised) ¶22 (and SA 706 Revised), when going concern is appropriate and Note 42 adequately discloses the material uncertainty, the auditor issues an Unmodified Opinion with a SEPARATE dedicated section titled "Material Uncertainty Related to Going Concern" placed immediately after "Basis for Opinion" (and before Key Audit Matters). Calling MURGC an "Emphasis of Matter" paragraph is incorrect under SA 570 (Revised).',
      provingExhibitIds: ['ex-06-sa570-technical-memo', 'ex-02-covenants-note42'],
      standardReference: 'SA 570 (Revised) ¶21–24 · SA 706 (Revised) · SA 701',
      detectionDecisionIds: ['dec-sa570-reporting-matrix', 'dec-sa570-confrontation-2'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa570-1',
      question:
        'Distinguish the exact audit opinion and report structure required under SA 570 (Revised) ¶21, ¶22, and ¶23 across three situations: (a) management’s use of the going-concern basis is inappropriate, (b) going-concern basis is appropriate and material uncertainty is adequately disclosed, and (c) going-concern basis is appropriate but material uncertainty is NOT adequately disclosed.',
      standardReference: 'SA 570 (Revised) ¶21, ¶22 & ¶23 · SA 705 (Revised)',
      suggestedAnswer:
        '(a) Inappropriate going-concern basis (¶21): Express an ADVERSE OPINION regardless of whether the financial statements disclose the inappropriateness. (b) Appropriate basis + adequate disclosure of material uncertainty (¶22): Express an UNMODIFIED OPINION and include a SEPARATE section titled "Material Uncertainty Related to Going Concern" (NOT an Emphasis of Matter) immediately after Basis for Opinion, referencing the disclosure note and stating the opinion is not modified. (c) Appropriate basis + inadequate disclosure of material uncertainty (¶23): Express a QUALIFIED OPINION or ADVERSE OPINION under SA 705 (Revised) and state in Basis for Qualified/Adverse Opinion that a material uncertainty exists and is not adequately disclosed.',
    },
    {
      id: 'fq-sa570-2',
      question:
        'Why is "Material Uncertainty Related to Going Concern" under SA 570 (Revised) NOT an Emphasis of Matter paragraph under SA 706 (Revised), and how should the Key Audit Matters (SA 701) section reference it in a listed company’s audit report?',
      standardReference: 'SA 570 (Revised) ¶22 · SA 706 (Revised) · SA 701',
      suggestedAnswer:
        'SA 570 (Revised) deliberately elevated going-concern material uncertainty out of Emphasis of Matter into its own dedicated, prominently titled section ("Material Uncertainty Related to Going Concern") placed immediately after Basis for Opinion so users cannot miss it. SA 706 (Revised) expressly excludes matters required to be reported under SA 570 ¶22 from Emphasis of Matter. Under SA 701, while a going-concern material uncertainty is by nature a key audit matter, it is NOT described in the Key Audit Matters section itself—instead, the KAM section includes a brief mandatory cross-reference stating "Except for the matter described in the Material Uncertainty Related to Going Concern section, we have determined that there are no other key audit matters..." (or lists other KAMs in addition to referencing the MURGC section).',
    },
    {
      id: 'fq-sa570-3',
      question:
        'Suppose Vindhya Steel secured a binding, unconditional ₹75 Cr bank sanction letter AND closed a binding cash sale of Raipur Mill before 15 May 2026, so after intensive audit judgement ("close call") you conclude NO material uncertainty exists. Should you still include a MURGC section, or how should this "close call" be reported for a listed entity?',
      standardReference: 'SA 570 (Revised) ¶20 · Ind AS 1 · SA 701 (Key Audit Matters)',
      suggestedAnswer:
        'Do NOT include a "Material Uncertainty Related to Going Concern" section if you conclude no material uncertainty exists. Instead, evaluate whether management adequately disclosed the significant judgements made in concluding no material uncertainty exists (required under Ind AS 1 / SA 570 "close call" disclosure expectations), and for a listed entity consider communicating the going-concern "close call" evaluation as a Key Audit Matter under SA 701.',
    },
  ],
};
