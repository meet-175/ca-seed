import type { FinalCaseDefinition } from './types';

export const SA560_POST_REPORT_DISCOVERY_CASE: FinalCaseDefinition = {
  id: 'sa560-post-report-discovery',
  clientId: 'ca-final-sa560',
  caseCode: 'FIN-SA560-PRD',
  title: 'SA 560 — The Post-Report Discovery',
  subtitle: 'Subsequent Events Timeline, Dual-Dating Discipline & Reliance Prevention',
  auditType: 'SA 560 — Subsequent Events & Ind AS 10',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },

  briefing: {
    clientName: 'Vindhya Pharma Ltd.',
    entityProfile:
      'Listed Bulk-API & Formulations Manufacturer · ₹680.00 Cr Revenue · ₹50.00 Cr Signed PBT · Hyderabad',
    roleTitle: 'Audit Manager (Subsequent Events & Report Re-Issuance Review)',
    reportingPeriod: 'FY 2025–26 (31 Mar 2026 FS → 15 May Report → 20 Jun AGM)',
    applicableStandards: [
      'SA 560 (Subsequent Events — ¶3 Objectives, ¶6–8 Active Duty, ¶10–12 Post-Report Discovery & Dual-Dating, ¶13 Preventing Reliance)',
      'Ind AS 10 (Events After the Reporting Period — ¶9 Adjusting Events, ¶21 Non-Adjusting Disclosures)',
      'Ind AS 33 (Earnings Per Share — ¶64 Retrospective Share Split Adjustment)',
      'SA 570 (Revised) (Going Concern — Material Uncertainty Assessment)',
      'SA 705 (Revised) & Companies Act, 2013 Sec. 146 (Auditor AGM Rights)',
    ],
    background: [
      'Vindhya Pharma Ltd. is a listed pharmaceutical manufacturer reporting FY 2025–26 Revenue of ₹680.00 Cr, Pre-Event Trial Balance PBT of ₹65.00 Cr, and Signed Audited PBT (15 May 2026) of ₹50.00 Cr. Net Worth stands at ₹152.00 Cr against an National Industrial Bank working-capital covenant floor of ₹140.00 Cr. Overall Materiality is ₹2.50 Cr (5% of ₹50.00 Cr Signed PBT), and Performance Materiality is ₹1.88 Cr.',
      'Between the balance sheet date (31 March 2026) and the Board approval / audit report signing date (15 May 2026), three major items surfaced: a ₹10.00 Cr customer bankruptcy (10 April), a 1:5 equity stock split (20 April), and a ₹5.00 Cr prior-lawsuit settlement (01 May).',
      'Five days AFTER you signed the audit report on 15 May 2026—and 31 days BEFORE the 20 June 2026 AGM public issuance—CFO Ananya Rao alerted the engagement team to a major fire at Unit II API Warehouse (20 May) and later circulated a Draft Note 42 requesting 05 June Dual-Dating across late-May developments.',
      'Inspect the chronological events log, pre-report ledger reconciliations, insurance loss assessor survey, certified High Court docket, and CFO correspondence to classify every subsequent event, separate pre-report facts from post-report events before applying dual-dating, quantify unrecorded financial impacts, and respond if management refuses to amend.',
    ],
    objectives: [
      'Sort pre-report events (10 Apr customer bankruptcy, 20 Apr 1:5 stock split, 01 May lawsuit settlement) cleanly into Adjusting vs. Non-Adjusting under SA 560 ¶3–6 and Ind AS 10 ¶9 / ¶21, reconciling Signed PBT to ₹50.00 Cr.',
      'Execute mandatory SA 560 ¶10 procedures when a material post-report event (20 May ₹50.00 Cr fire) becomes known prior to the 20 June AGM issuance.',
      'Cross-check all insurer and court papers to separate facts that existed on or before 15 May 2026 from brand-new events arising afterwards before applying SA 560 ¶11–12 Dual-Dating.',
      'Enforce SA 560 ¶13 reliance-prevention measures (withdrawing the 15 May report, notifying TCWG, seeking legal advice, and exercising AGM rights) when management threatens to issue unamended financials.',
    ],
    financialSnapshot: [
      {
        label: 'Signed PBT (15 May)',
        value: '₹50.00 Cr',
        sublabel: 'OM = ₹2.50 Cr (5% PBT)',
      },
      {
        label: '15 May Net Worth',
        value: '₹152.00 Cr',
        sublabel: 'National Industrial Bank Floor: ₹140.00 Cr',
      },
      {
        label: '20 May Fire Stock Loss',
        value: '₹50.00 Cr',
        sublabel: 'Gross API Inventory',
      },
      {
        label: 'AGM Issuance Date',
        value: '20 Jun 2026',
        sublabel: 'Report Signed 15 May',
      },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Siddharth Kulkarni: "Two different SA 560 clocks run here—before 15 May and after 15 May. Never sign off on a Dual-Dated note until you have verified every single item inside Draft Note 42 against original insurer surveys and certified court orders."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Chronological Events Log, Governance Dates & Management Draft Note 42',
      category: 'Client Subsequent Events Log & Draft Disclosure',
      date: '03 June 2026',
      kind: 'document',
      issuer: 'CFO & Company Secretary — Vindhya Pharma Ltd.',
      referenceNo: 'VPL-SEC-EVLOG-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets out all governance milestones (31 Mar FS date, 15 May Board Approval & Audit Sign-off, 20 Jun AGM) and shows how management bundled BOTH the 20 May factory fire ("fully insured") and a ₹8.50 Cr High Court effluent order (logged under its 28 May administrative receipt date) into Draft Note 42 as "non-adjusting post-report events" for 05 June Dual-Dating.',
      summary:
        'Master timeline submitted by Company Secretary Vikramaditya Menon and Draft Note 42 prepared by CFO Ananya Rao proposing Dual-Dating as of 05 June 2026.',
      sections: [
        {
          heading: '1. Statutory & Governance Milestone Dates (FY 2025–26)',
          paragraphs: [
            '• Balance Sheet / Financial Statements Date: 31 March 2026 (Pre-event Trial Balance PBT = ₹65.00 Cr; Net Worth = ₹162.00 Cr prior to April/May entries).',
            '• Board of Directors Financial Statement Approval Date: 15 May 2026 (Approved Signed PBT = ₹50.00 Cr; Net Worth = ₹152.00 Cr).',
            '• Original Independent Auditor’s Report Date: 15 May 2026 (Signed & delivered to Company on 15 May 2026; NOT yet issued to public shareholders).',
            '• Proposed Amended Re-Issuance / Dual-Dating Target: 05 June 2026 | Annual General Meeting (Public Issuance Date): 20 June 2026.',
          ],
        },
        {
          heading: '2. Management Events Log (01 April 2026 – 03 June 2026)',
          paragraphs: [
            '• EV-01 (10 April 2026): Major export customer Narmada MedTech Ltd. (₹10.00 Cr receivable as at 31 Mar 2026) admitted into NCLT insolvency proceedings.',
            '• EV-02 (20 April 2026): Board declares a 1:5 equity share split (4.00 Cr shares of ₹10 FV split into 20.00 Cr shares of ₹2 FV; effective record date 26 May 2026).',
            '• EV-03 (01 May 2026): Vindhya Pharma signs ₹5.00 Cr binding consent settlement ending the BioGenix API patent/supply suit filed in October 2025.',
            '• EV-04 (20 May 2026): Accidental short-circuit fire destroys Unit II API Warehouse holding ₹50.00 Cr gross inventory.',
            '• EV-05 (28 May 2026 — Accounts Dept. Receipt Date): Accounts Department receives copy of Telangana High Court order imposing ₹8.50 Cr penalty & effluent remediation obligation in W.P. No. 11402/2025.',
          ],
        },
        {
          heading: '3. Management Draft Note 42 — "Post-15 May Non-Adjusting Subsequent Events"',
          paragraphs: [
            '"Note 42(a): On 20 May 2026, a fire at Unit II damaged ₹50.00 Cr of API inventory. Management confirms the stock is covered under Industrial All-Risk Policy #IAR-2026-8841 with Suraksha General Insurance Co. Ltd., and expects full indemnification with zero material net loss or impact on going concern."',
            '"Note 42(b): Subsequent to 15 May 2026, on 28 May 2026, the Company received an order in W.P. No. 11402/2025 assessing ₹8.50 Cr in effluent remediation penalties. Since this notice was received after audit sign-off, it is disclosed strictly as a non-adjusting note without restating FY 2025–26 Profit Before Tax (₹50.00 Cr)."',
            'CFO Endorsement: "Requesting statutory auditors to retain May 15 and simply Dual-Date Note 42 as of June 5 without re-opening FY 2025–26 balances."',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Pre-Report Subsequent Events Ledger & Signed PBT Reconciliation (31 Mar – 15 May)',
      category: 'General Ledger & Pre-Sign-Off Adjustments',
      date: '15 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms the accounting treatment already booked into the 15 May 2026 signed financials: Narmada MedTech bankruptcy (-₹10.00 Cr) and BioGenix prior lawsuit (-₹5.00 Cr) were properly adjusted before 15 May (reducing PBT from ₹65.00 Cr to ₹50.00 Cr and Net Worth from ₹162.00 Cr to ₹152.00 Cr), while the 20 April 1:5 stock split was treated as Non-Adjusting with EPS note disclosure.',
      summary:
        'Audit schedule reconciling Pre-Event Trial Balance (₹65.00 Cr PBT) to the 15 May 2026 Board-Approved Financial Statements (₹50.00 Cr PBT; ₹152.00 Cr Net Worth).',
      unitNote: 'Amounts in ₹ Crore. National Industrial Bank Working Capital Covenant Minimum Net Worth Floor = ₹140.00 Cr.',
      columns: [
        { key: 'ref', label: 'Ref', type: 'text' },
        { key: 'eventDate', label: 'Event Date', type: 'text' },
        { key: 'particulars', label: 'Event / Transaction Particulars', type: 'text' },
        { key: 'originCondition', label: 'Origin Condition at 31 Mar 2026', type: 'text' },
        { key: 'pbtEffectCr', label: '15 May PBT Adj (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'statusMay15', label: 'Status in 15 May Signed FS', type: 'text' },
      ],
      rows: [
        {
          ref: 'TB-BASE',
          eventDate: '31-Mar-2026',
          particulars: 'Pre-Event Draft Trial Balance Profit Before Tax',
          originCondition: 'Baseline FY 2025–26 Operations (Revenue ₹680.00 Cr)',
          pbtEffectCr: 65.0,
          statusMay15: 'Starting Pre-Adjustment PBT (Pre-Adj Net Worth: ₹162.00 Cr)',
        },
        {
          ref: 'EV-01',
          eventDate: '10-Apr-2026',
          particulars: 'Narmada MedTech Ltd. — NCLT Insolvency Filing',
          originCondition: '₹10.00 Cr overdue export receivable existed at 31 Mar 2026; 180+ days distressed',
          pbtEffectCr: -10.0,
          statusMay15: 'Adjusted pre-sign-off (100% Bad Debt Write-off booked in JV #ADJ-041)',
        },
        {
          ref: 'EV-02',
          eventDate: '20-Apr-2026',
          particulars: '1:5 Equity Stock Split (4.00 Cr → 20.00 Cr shares)',
          originCondition: 'Board resolution passed post-year-end on 20 Apr 2026; no asset/liability impact',
          pbtEffectCr: 0.0,
          statusMay15: 'Non-Adjusting for BS/P&L; Note 29 EPS restated retrospectively (Ind AS 33 ¶64)',
        },
        {
          ref: 'EV-03',
          eventDate: '01-May-2026',
          particulars: 'BioGenix Supply Suit Settlement (Case filed Oct 2025)',
          originCondition: 'Supply breach & lawsuit existed prior to 31 Mar 2026 (₹0 prior accrual)',
          pbtEffectCr: -5.0,
          statusMay15: 'Adjusted pre-sign-off (₹5.00 Cr Provision/Settlement booked in JV #ADJ-048)',
        },
        {
          ref: 'OPS-04',
          eventDate: '14-Apr-2026',
          particulars: 'Routine Boiler Tube Descaling Maintenance (Unit I)',
          originCondition: 'Scheduled April FY 2026–27 preventive shutdown; incurred in new FY',
          pbtEffectCr: 0.0,
          statusMay15: 'Correctly excluded from FY 2025–26 (FY 2026–27 operating expense)',
        },
        {
          ref: 'FS-MAY15',
          eventDate: '15-May-2026',
          particulars: 'Signed Audited Financial Statements (15 May 2026)',
          originCondition: 'Board approved & Auditor signed 15 May 2026 prior to AGM dispatch',
          pbtEffectCr: 50.0,
          statusMay15: 'Signed PBT = ₹50.00 Cr | Net Worth = ₹152.00 Cr (Covenant headroom = ₹12.00 Cr)',
        },
      ],
      footnote:
        'Post-tax Net Worth moved by approx. −₹10.00 Cr net impact from ₹162.00 Cr to ₹152.00 Cr (tax rate ignored on disputed disallowances / simplified to ₹10 Cr + ₹5 Cr tax-shielded to ₹10 Cr net equity reduction per Note 31).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Suraksha General Insurance — Loss Assessor Survey & Policy Sub-Limit Schedule',
      category: 'Independent Insurer & Plant Operations Paper',
      date: '29 May 2026',
      kind: 'document',
      issuer: 'Apex Marine & Fire Surveyors (for Suraksha General Insurance Co. Ltd.)',
      referenceNo: 'SURV-HYD-2026-419',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves TWO critical points: (1) the Unit II electrical fire originated strictly on 20 May 2026 at 02:40 hrs (zero pre-15 May existence—genuine post-report event); AND (2) disproves management’s "zero net loss" claim—gross destroyed stock is ₹50.00 Cr, policy sub-limit is ₹35.00 Cr less ₹3.00 Cr deductible = ₹32.00 Cr max admissible recovery, leaving an ₹18.00 Cr uninsured net loss AND halving export capacity (62% revenue facility down) near National Industrial Bank’s ₹140.00 Cr Net Worth covenant floor.',
      summary:
        'Preliminary fire loss assessment for Policy #IAR-2026-8841 covering the 20 May 2026 Unit II API Warehouse fire.',
      sections: [
        {
          heading: '1. Forensic Incident Timestamp & Root Cause (Unit II API Warehouse)',
          paragraphs: [
            'Forensic Fire Inspection verifies the fire broke out on 20 May 2026 at 02:40 hrs IST following an overnight transformer surge during post-monsoon grid switching. Plant electrical logs confirm normal operations through 19 May 2026; no fire hazard, damage, or impairment existed on or before 15 May 2026.',
            'Physical stock count reconciliation confirms destruction of ₹50.00 Cr gross API inventory (₹18.00 Cr packed export lots awaiting dispatch + ₹32.00 Cr active pharmaceutical safety stock).',
          ],
        },
        {
          heading: '2. Policy #IAR-2026-8841 Indemnity Computation & Uninsured Loss',
          paragraphs: [
            '• Assessed Gross API Inventory Destroyed (20 May 2026): ₹50.00 Cr.',
            '• Contractual Inventory Section Sub-Limit (Schedule B, Endorsement #4): ₹35.00 Cr (Management opted not to enhance sub-limit during FY26 stock buildup).',
            '• Compulsory Excess / Policy Deductible per Occurrence: ₹3.00 Cr.',
            '• Maximum Admissible Insurance Claim Payout (₹35.00 Cr Sub-Limit − ₹3.00 Cr Deductible): ₹32.00 Cr (subject to 6–9 month claim settlement timeline).',
            '• Uninsured Net Inventory Loss Borne by Vindhya Pharma Ltd.: ₹18.00 Cr.',
          ],
        },
        {
          heading: '3. Operational Continuity & National Industrial Bank Debt Covenant Impact (Extract)',
          paragraphs: [
            'Unit II accounts for ₹421.60 Cr (62.0%) of Vindhya Pharma’s ₹680.00 Cr annual revenue. Rebuilding cold-chain API containment is projected at 5–7 months.',
            'National Industrial Bank Working Capital Term Sheet Clause 9.4: "Borrower shall maintain Tangible Net Worth ≥ ₹140.00 Cr at all times and notify Lender within 7 days of any plant shutdown exceeding 30 days; breach entitles Bank to accelerate ₹115.00 Cr working-capital facilities."',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'High Court of Telangana — Certified Judgment Docket & PCB Compliance Order',
      category: 'Certified Court & Regulatory Order',
      date: '11 May 2026',
      kind: 'document',
      issuer: 'Registrar (Judicial), High Court for the State of Telangana — Hyderabad',
      referenceNo: 'W.P. No. 11402/2025 · ORDER-11MAY26',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes the core timing misrepresentation in EX-01 Draft Note 42: although Accounts logged receipt on 28 May 2026, the ₹8.50 Cr High Court penalty stems from January 2026 (pre-balance-sheet) effluent violations AND the Final Decree was pronounced in open court on 11 May 2026 (signed & acknowledged by Company Senior Counsel on 12 May 2026)—FOUR days BEFORE the 15 May 2026 audit report date. This fact existed at the report date and cannot be disguised as a post-report dual-dated footnote.',
      summary:
        'Certified Court Order in Telangana State Pollution Control Board v. Vindhya Pharma Ltd. imposing ₹8.50 Cr statutory penalty & remediation liability.',
      sections: [
        {
          heading: '1. Cause of Action & Pre-Year-End Liability Timeline',
          paragraphs: [
            '• Underlying Violation: Inspection by Telangana State Pollution Control Board (TSPCB) on 18 January 2026 (within FY 2025–26) documented untreated solvent effluent discharge at Unit I exceeding statutory COD limits; Show-Cause Notice issued 09 February 2026.',
            '• Writ Petition & Reserve Status: Vindhya Pharma contested the notice in W.P. No. 11402/2025 without recording any provision in FY 2025–26 accounts (₹0 accrued as of 15 May 2026).',
          ],
        },
        {
          heading: '2. Operative Court Decree Date vs. Client Internal Logging Date',
          paragraphs: [
            '• Date of Pronouncement of Final Judgment & Penalty Order: 11 May 2026 (Hon’ble Division Bench, Hyderabad).',
            '• Decree Quantum: Mandatory environmental remediation compensation and statutory penalty totaling ₹8.50 Cr payable within 45 days.',
            '• Service & Acknowledgment Timestamp: Certified docket copy received and counter-signed in court by Vindhya Pharma’s Senior Standing Counsel, Adv. R. Deshpande, on 12 May 2026 at 16:15 hrs—three days prior to the 15 May 2026 Board approval and audit sign-off.',
            '• Registry Stamp Note: Legal Department forwarded the physical voucher memo to the Accounts Department on 28 May 2026 (logged by CFO as EV-05).',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Post-Sign-Off Email Thread — CFO Ananya Rao, Fire Alert, Dual-Dating & Refusal',
      category: 'Client-Auditor Escalation Correspondence',
      date: '04 June 2026',
      kind: 'email',
      subject: 'URGENT: Unit II Fire, Note 42 Dual-Dating & June 20 AGM Issuance',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents the complete SA 560 ¶10–13 timeline: (1) 20 May alert where CFO threatens to issue 15 May financials despite the fire; (2) 03 June Dual-Dating request lumping Draft Note 42 together without adjustments; and (3) 04 June outright refusal ("If we put this in the financials, the bank will call our loan... We will dispatch the May 15 financials at the June 20 AGM"), forcing SA 560 ¶13 reliance-prevention action.',
      summary:
        'Chronological email correspondence between CFO Ananya Rao and Engagement Partner Engagement Partner Siddharth Kulkarni from 20 May to 04 June 2026.',
      thread: [
        {
          id: 'msg-1',
          from: 'Ananya Rao <ananya.rao@vindhyapharma.in>',
          to: 'Engagement Partner Siddharth Kulkarni <siddharth.k@kulkarnica.in>',
          timestamp: '20 May 2026, 09:42 IST',
          body: [
            'Siddharth,',
            'Emergency heads-up: our Unit II API Warehouse caught fire early this morning. Preliminary stock count shows ₹50.00 Cr inventory lost.',
            'Given you already signed the FY 2025–26 Audit Report on 15 May 2026, our view is your statutory responsibility ended on May 15. We have booked the AGM printing schedule and still intend to issue the 15 May audited financials on 20 June 2026 as-is.',
          ],
        },
        {
          id: 'msg-2',
          from: 'Ananya Rao <ananya.rao@vindhyapharma.in>',
          to: 'Engagement Partner Siddharth Kulkarni <siddharth.k@kulkarnica.in>',
          timestamp: '03 June 2026, 14:15 IST',
          attachmentLabel: 'VPL_Draft_Note42_v2.pdf',
          body: [
            'Per our interim discussion, we have drafted Note 42 covering both the 20 May fire (which we state is insured) and the ₹8.50 Cr pollution court order that Accounts received on 28 May.',
            'Rather than changing any FY 2025–26 numbers or re-doing full subsequent-event procedures, please simply issue a Dual-Dated report ("15 May 2026, except as to Note 42: 05 June 2026") leaving the ₹50.00 Cr PBT and ₹152.00 Cr Net Worth unchanged.',
          ],
        },
        {
          id: 'msg-3',
          from: 'Ananya Rao <ananya.rao@vindhyapharma.in>',
          to: 'Engagement Partner Siddharth Kulkarni <siddharth.k@kulkarnica.in>',
          cc: 'Vikramaditya Menon <cs@vindhyapharma.in>',
          timestamp: '04 June 2026, 17:50 IST',
          body: [
            'Siddharth, your demand to adjust PBT by ₹8.50 Cr for the High Court order AND disclose an ₹18.00 Cr uninsured fire loss plus Going Concern / National Industrial Bank covenant risk in Note 42 is unacceptable.',
            'If we put those numbers and warnings in the financials, National Industrial Bank will call our ₹115.00 Cr working-capital loan under the ₹140.00 Cr Net Worth covenant. We formally refuse to amend the financial statements. We will dispatch the signed 15 May 2026 financials and your 15 May audit report for the 20 June AGM regardless.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Routine CDSCO Bio-Equivalence Filing & HR Leave Policy Circular',
      category: 'Regulatory & HR Routine Correspondence (Distractor)',
      date: '22 April 2026',
      kind: 'document',
      issuer: 'Regulatory Affairs & HR Department — Vindhya Pharma Ltd.',
      referenceNo: 'VPL-RA-HR-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine post-year-end CDSCO tablet dossier renewal (₹0.32 Cr ordinary FY27 filing cost) and standard HR leave carry-forward update—neither constitutes a material subsequent event nor affects FY 2025–26 assertions.',
      summary:
        'Routine regulatory product renewal receipt and internal employee leave carry-forward circular issued in April 2026.',
      sections: [
        {
          heading: '1. CDSCO Generic Tablet Bio-Equivalence Renewal',
          paragraphs: [
            'Routine 5-year renewal submission for Paracetamol- Caffeine Formulation #VP-104 filed on 22 April 2026; statutory renewal fee of ₹0.32 Cr paid in FY 2026–27 with uninterrupted marketing approval.',
          ],
        },
        {
          heading: '2. Annual Privilege Leave Carry-Forward Update',
          paragraphs: [
            'HR Circular #HR-2026-14 confirms continuation of the existing 30-day maximum leave encashment cap for corporate staff; actuarial liability properly valued at 31 March 2026.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Treasury Fixed Deposit Rollover & IEPF Dividend Transfer Schedule',
      category: 'Treasury Cash Management Schedule (Distractor)',
      date: '18 May 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine short-term fixed deposit rollovers at market yields (6.85%–7.10%) and statutory transfer of unclaimed FY 2018–19 dividend to IEPF—fully reconciled and unrelated to SA 560 misstatements.',
      summary:
        'Schedule of routine corporate FD renewals and statutory unclaimed dividend remittance executed across April–May 2026.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'instrument', label: 'Bank / Instrument', type: 'text' },
        { key: 'maturityDate', label: 'Rollover Date', type: 'text' },
        { key: 'principalCr', label: 'Principal (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'rate', label: 'Interest Rate', type: 'text' },
        { key: 'auditNote', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        {
          instrument: 'Deccan Commercial Bank FD #882104',
          maturityDate: '12-Apr-2026',
          principalCr: 8.5,
          rate: '7.05% p.a.',
          auditNote: '90-day routine renewal; confirmed via Deccan Commercial Bank portal.',
        },
        {
          instrument: 'National Industrial Bank Treasury FD #441920',
          maturityDate: '04-May-2026',
          principalCr: 5.5,
          rate: '6.85% p.a.',
          auditNote: '180-day routine renewal; lien-free treasury reserve.',
        },
        {
          instrument: 'IEPF Unclaimed Dividend (FY19)',
          maturityDate: '18-May-2026',
          principalCr: 0.14,
          rate: 'N/A',
          auditNote: 'Statutory Sec. 124 remittance filed on time (Form IEPF-1).',
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-uninsured-fire-loss',
      stage: 'risk-materiality',
      title: 'Net Uninsured Inventory Loss from 20 May 2026 Factory Fire',
      prompt:
        'Using the Suraksha General Insurance survey and policy schedule (EX-03), compute the Net Uninsured Inventory Loss borne by Vindhya Pharma Ltd. from the 20 May 2026 fire (Gross API Inventory Destroyed minus Maximum Admissible Insurance Claim Payout after policy sub-limit and deductible).',
      formatHint: 'Enter net uninsured loss in ₹ Crore up to 2 decimal places (e.g., 18.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 18.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'From EX-03: Gross Destroyed API Inventory = ₹50.00 Cr. Policy #IAR-2026-8841 Inventory Section Sub-Limit = ₹35.00 Cr less Compulsory Deductible of ₹3.00 Cr → Maximum Admissible Insurance Recovery = ₹32.00 Cr. Net Uninsured Inventory Loss = ₹50.00 Cr − ₹32.00 Cr = ₹18.00 Cr (disproving CFO’s "zero net loss" claim in Draft Note 42).',
    },
    {
      id: 'calc-adjusted-pbt-may15',
      stage: 'testing',
      title: 'Restated Profit Before Tax (PBT) as of 15 May 2026 After Pre-Report Court Decree',
      prompt:
        'Cross-check EX-01, EX-02, and EX-04 to identify which unrecorded item actually existed on or before the 15 May 2026 report date and confirms a FY 2025–26 obligation. Subtract that mandatory adjusting item from the 15 May 2026 Signed PBT (₹50.00 Cr) to calculate the Restated FY 2025–26 PBT (exclude the post-15 May non-adjusting fire).',
      formatHint: 'Enter restated PBT in ₹ Crore up to 2 decimal places (e.g., 41.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 41.5,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Signed 15 May 2026 PBT (EX-02) = ₹50.00 Cr (already net of 10 Apr ₹10.00 Cr Narmada write-off and 01 May ₹5.00 Cr BioGenix settlement). Cross-checking EX-01 (EV-05) with EX-04 proves the ₹8.50 Cr High Court effluent decree arose from Jan 2026 violations and was pronounced on 11 May 2026 (prior to 15 May). Adjusting ₹8.50 Cr yields Restated PBT = ₹50.00 Cr − ₹8.50 Cr = ₹41.50 Cr. (The 20 May fire is non-adjusting.)',
    },
    {
      id: 'calc-total-unrecorded-impact',
      stage: 'testing',
      title: 'Combined Unaccounted Financial Exposure (Pre-Report Decree + Net Uninsured Fire Loss)',
      prompt:
        'Compute the total combined pre-tax financial impact omitted/misrepresented across BOTH management’s failure to adjust the pre-15 May High Court decree (EX-04) and its claim of zero uninsured fire loss in Draft Note 42 (EX-03).',
      formatHint: 'Enter combined exposure in ₹ Crore up to 2 decimal places (e.g., 26.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 26.5,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      solutionSteps:
        'Omitted Pre-Report Adjusting High Court Penalty (11 May 2026 decree, EX-04) = ₹8.50 Cr + Net Uninsured Post-Report Fire Inventory Loss (20 May 2026, EX-03) = ₹18.00 Cr → Combined Unaccounted Financial Exposure = ₹26.50 Cr (10.60× Overall Materiality of ₹2.50 Cr, placing ₹152.00 Cr Net Worth in severe danger of breaching National Industrial Bank’s ₹140.00 Cr covenant floor).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select subsequent-event items, insurer surveys, court filings, and correspondence from EX-01 through EX-07 to examine underlying audit evidence before documenting your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-pre-report-timeline',
        referenceCode: 'EV-01 / EV-02 / EV-03',
        area: 'Pre-Report Window (31 Mar – 15 May)',
        description:
          'Vouch 10 Apr Narmada MedTech bankruptcy (₹10.00 Cr), 20 Apr 1:5 Stock Split, and 01 May BioGenix lawsuit settlement (₹5.00 Cr) into 15 May signed trial balance',
        recordedAmountLabel: '₹65.00 Cr → ₹50.00 Cr Signed PBT',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'JV #ADJ-041 (−₹10.00 Cr debtor write-off) and JV #ADJ-048 (−₹5.00 Cr litigation settlement) were posted prior to 15 May 2026 sign-off, reconciling Pre-Event PBT (₹65.00 Cr) to Signed PBT (₹50.00 Cr). 1:5 Stock Split (20 Apr) left BS/P&L unadjusted with Note 29 EPS retrospective restatement.',
      },
      {
        id: 'smp-fire-insurance-survey',
        referenceCode: 'SURV-HYD-2026-419',
        area: '20 May Unit II Fire & Policy Cover',
        description:
          'Inspect Suraksha General Insurance loss assessor survey, electrical timestamp, inventory sub-limit, and National Industrial Bank covenant terms',
        recordedAmountLabel: '₹50.00 Cr Gross Fire Claim Claimed "100% Covered"',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Survey confirms fire started 20 May 2026 at 02:40 hrs (post-report). However, Policy #IAR-2026-8841 caps Inventory at ₹35.00 Cr minus ₹3.00 Cr deductible = ₹32.00 Cr max recovery, leaving ₹18.00 Cr uninsured loss; Unit II represents 62.0% of revenue (₹421.60 Cr) with ₹140.00 Cr National Industrial Bank Net Worth floor.',
      },
      {
        id: 'smp-high-court-docket',
        referenceCode: 'W.P. 11402/2025',
        area: 'Environmental Litigation & Decree Date',
        description:
          'Inspect certified Telangana High Court order and service acknowledgment vs. EX-01 EV-05 log entry (28 May 2026)',
        recordedAmountLabel: '₹8.50 Cr Penalty (Unrecorded; Draft Note 42b)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Underlying TSPCB effluent inspection occurred 18 Jan 2026 (pre-31 Mar). High Court pronounced ₹8.50 Cr final penalty order on 11 May 2026 and Senior Counsel signed receipt on 12 May 2026—BEFORE the 15 May 2026 report date. "28 May 2026" in EX-01 was solely internal voucher forwarding to Accounts.',
      },
      {
        id: 'smp-cfo-issuance-emails',
        referenceCode: 'EM-20MAY-04JUN',
        area: 'Report Issuance & Management Response',
        description:
          'Examine CFO Ananya Rao correspondence covering 20 May alert, 03 Jun Dual-Dating draft, and 04 Jun amendment refusal',
        recordedAmountLabel: '20 Jun 2026 AGM Dispatch',
        linkedExhibitId: 'ex-05',
        hasException: true,
        vouchingResult:
          'CFO confirms 15 May report has NOT yet been issued to shareholders (AGM 20 Jun), demands 05 Jun Dual-Dating without adjusting PBT/Net Worth, and on 04 Jun formally refuses amendment citing National Industrial Bank ₹140.00 Cr loan covenant recall risk—stating Company will dispatch the stale 15 May report anyway.',
      },
      {
        id: 'smp-treasury-fd-distractor',
        referenceCode: 'FD-IEPF-2026',
        area: 'Treasury & Statutory Remittances',
        description:
          'Vouch April–May fixed deposit rollovers (₹14.00 Cr) and IEPF dividend transfer (₹0.14 Cr)',
        recordedAmountLabel: '₹14.14 Cr Routine Rollover',
        linkedExhibitId: 'ex-07',
        hasException: false,
        vouchingResult:
          'Deccan Commercial Bank (₹8.50 Cr at 7.05%) and National Industrial Bank (₹5.50 Cr at 6.85%) FD rollovers and ₹0.14 Cr IEPF Form-1 transfer reconciled cleanly with bank statements; zero SA 560 misstatement or covenant impact.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-timeline-indas10',
        title: 'Finding 1 — Pre-Report Subsequent Events Sorting (31 Mar – 15 May 2026)',
        prompt:
          'Document Condition (EX-01/EX-02 events on 10 Apr, 20 Apr, 01 May), Criteria (SA 560 ¶3–6 & Ind AS 10 ¶9 / ¶21), and Effect on Signed 15 May PBT.',
        conditionPlaceholder:
          'Classify 10 Apr ₹10 Cr bankruptcy, 20 Apr 1:5 split, and 01 May ₹5 Cr lawsuit settlement...',
        criteriaPlaceholder:
          'Cite Ind AS 10 ¶9 (conditions existing at 31 Mar) vs ¶21 & Ind AS 33 ¶64...',
        effectPlaceholder:
          'Confirm reconciliation from ₹65.00 Cr Pre-Event PBT to ₹50.00 Cr Signed PBT...',
        modelCondition:
          'Between 31 March and 15 May 2026, customer Narmada MedTech (₹10.00 Cr debtor at 31 Mar) entered NCLT insolvency on 10 Apr, Board declared a 1:5 stock split on 20 Apr, and Vindhya settled a pre-year-end BioGenix lawsuit for ₹5.00 Cr on 01 May (EX-01, EX-02).',
        modelCriteria:
          'Under SA 560 ¶3–6 and Ind AS 10 ¶9, the 10 Apr bankruptcy and 01 May lawsuit settlement confirm conditions existing at 31 March 2026 and are Adjusting Events; under Ind AS 10 ¶21 & Ind AS 33 ¶64, the 20 Apr 1:5 stock split is Non-Adjusting (EPS retrospectively restated in Note 29).',
        modelEffect:
          'EX-02 confirms JV #ADJ-041 (−₹10.00 Cr) and JV #ADJ-048 (−₹5.00 Cr) properly reconciled Pre-Event PBT (₹65.00 Cr) to Signed 15 May PBT (₹50.00 Cr).',
      },
      {
        id: 'fnd-separate-dates-twist',
        title: 'Finding 2 — Separating Facts Existing at Report Date (11 May) from Post-Report Fire (20 May) Before Dual-Dating',
        prompt:
          'Document Condition (cross-checking EX-01 against EX-03 & EX-04 on both Note 42 items), Criteria (SA 560 ¶10–12, Ind AS 10 ¶9, SA 570), and Effect on Dual-Dating eligibility & restated numbers.',
        conditionPlaceholder:
          'Contrast EX-01 28 May log against EX-04 11 May Court Order (₹8.50 Cr) and EX-03 20 May Fire (₹18.00 Cr uninsured)...',
        criteriaPlaceholder:
          'Explain why pre-15 May facts require adjustment / block narrow Dual-Dating under SA 560 ¶11–12...',
        effectPlaceholder:
          'Quantify Restated PBT ₹41.50 Cr, Uninsured Fire Loss ₹18.00 Cr, Total ₹26.50 Cr impact & SA 570 Going Concern...',
        modelCondition:
          'Draft Note 42 (EX-01) proposes Dual-Dating (May 15, except Note 42: June 5) for two items: (a) 20 May Unit II Fire claimed "fully insured", and (b) ₹8.50 Cr High Court order logged as "28 May receipt". Cross-checking EX-03 proves the fire truly arose on 20 May (after 15 May) but leaves ₹18.00 Cr uninsured loss (₹50.00 Cr − ₹32.00 Cr payout) and threatens 62% export revenue & National Industrial Bank’s ₹140.00 Cr Net Worth covenant. Cross-checking EX-04 proves the ₹8.50 Cr High Court penalty arose from Jan 2026 violations and was decreed on 11 May 2026 (received by counsel 12 May)—existing BEFORE 15 May.',
        modelCriteria:
          'Before applying Dual-Dating under SA 560 ¶12, the auditor must separate facts existing at the report date (11 May decree → Ind AS 10 ¶9 adjusting event rendering 15 May FS misstated; requires SA 560 ¶11 full amendment/re-dating unless pre-15 May FS are adjusted cleanly) from strictly post-15 May events (20 May fire → Non-Adjusting Note 42 + SA 570 MURGC assessment, eligible for Dual-Dating only if procedures after 15 May are restricted solely to that amendment).',
        modelEffect:
          'Restated 15 May PBT falls to ₹41.50 Cr (−₹8.50 Cr Court Decree), and combined unaccounted exposure reaches ₹26.50 Cr (10.60× OM), threatening breach of National Industrial Bank’s ₹140.00 Cr Net Worth covenant and triggering Going Concern (SA 570) disclosure.',
      },
      {
        id: 'fnd-reliance-prevention',
        title: 'Finding 3 — Management Amendment Refusal & SA 560 ¶13 Reliance Prevention',
        prompt:
          'Document Condition (EX-05 04 June CFO refusal ahead of 20 June AGM), Criteria (SA 560 ¶13 & ¶A15–A16, SA 705, Companies Act Sec. 146), and Effect.',
        conditionPlaceholder:
          'Cite CFO 04 June email refusing amendment over National Industrial Bank loan call threat and intending to issue May 15 FS at 20 June AGM...',
        criteriaPlaceholder:
          'Cite SA 560 ¶13(b) when report already delivered to entity but FS not yet issued...',
        effectPlaceholder:
          'Detail withdrawal of May 15 report, TCWG notice, legal counsel, and AGM intervention...',
        modelCondition:
          'On 04 June 2026 (EX-05), CFO Ananya Rao refused to adjust the ₹8.50 Cr decree or disclose the ₹18.00 Cr uninsured fire loss / SA 570 impact, stating Vindhya Pharma will issue the stale 15 May financials and 15 May audit report to shareholders at the 20 June 2026 AGM.',
        modelCriteria:
          'Under SA 560 ¶13(b) & ¶A15–A16, because the 15 May report has already been provided to the entity prior to public issuance, the auditor must formally notify management and TCWG not to issue the FS to third parties and, if management proceeds, take legal/regulatory steps to prevent reliance (including exercising Companies Act Sec. 146 rights at the AGM).',
        modelEffect:
          'Prevents third-party reliance on a materially misstated ₹50.00 Cr PBT / un-disclosed going-concern report ahead of the 20 June 2026 AGM.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-indas10-sorter',
      stage: 'risk-materiality',
      title: 'SA 560 ¶3 & Ind AS 10 Timeline Sorter — Pre-Report Window (31 Mar – 15 May 2026)',
      context:
        'Before examining post-15 May developments, audit the three events recorded between 31 March and 15 May 2026 (EX-01 & EX-02): EV-01 (10 Apr Narmada MedTech bankruptcy, ₹10.00 Cr receivable), EV-02 (20 Apr 1:5 equity stock split), and EV-03 (01 May BioGenix prior lawsuit settlement, ₹5.00 Cr).',
      prompt:
        'Which classification and 15 May PBT reconciliation complies strictly with SA 560 ¶3–6 and Ind AS 10 ¶9 / ¶21?',
      options: [
        {
          id: 'opt-sort-correct',
          text: 'EV-01/EV-03 = Adjusting (Ind AS 10 ¶9; PBT ₹50 Cr); EV-02 split = Non-Adjusting (Ind AS 33 ¶64).',
        },
        {
          id: 'opt-sort-all-adj',
          text: 'Classify all three (including 1:5 split) as Adjusting Events restating Equity at 31 Mar.',
        },
        {
          id: 'opt-sort-split-only',
          text: 'Treat EV-01 and EV-02 as Non-Adjusting, adjusting only ₹5.00 Cr BioGenix against PBT.',
        },
        {
          id: 'opt-sort-none-adj',
          text: 'Treat all three April/May events strictly as FY 2026–27 events under Ind AS 10 ¶21, keeping 15 May PBT at ₹65.00 Cr.',
        },
      ],
      correctOptionId: 'opt-sort-correct',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1.5,
      standardReference: 'SA 560 ¶3–6, Ind AS 10 ¶9 & ¶21 & Ind AS 33 ¶64',
      debriefExplanation:
        'Under **Ind AS 10 ¶9**, `10 Apr` customer bankruptcy (`₹10.00 Cr` receivable existing at `31 Mar`) and `01 May` settlement (`₹5.00 Cr`) of an October 2025 lawsuit are **Adjusting Events** confirming year-end conditions (properly booked in `EX-02`, moving PBT from `₹65.00 Cr` to `₹50.00 Cr`). The `20 Apr` `1:5` equity split arose after `31 Mar` (**Non-Adjusting**, `Ind AS 10 ¶21`) with retrospective EPS presentation (`Ind AS 33 ¶64`).',
    },
    {
      id: 'dec-post-report-duty',
      stage: 'risk-materiality',
      title: 'SA 560 ¶10 Trigger — 20 May ₹50.00 Cr Factory Fire Alert After Report Sign-Off',
      context:
        'On 20 May 2026—five days after you signed the 15 May 2026 audit report, and 31 days before the 20 June 2026 AGM—CFO Ananya Rao notifies you of the ₹50.00 Cr Unit II factory fire (EX-05) and asserts: "Your statutory duty ended on May 15; we will issue the May 15 financials as-is."',
      prompt:
        'What is the auditor’s mandatory obligation upon receiving this alert on 20 May 2026?',
      options: [
        {
          id: 'opt-p10-act',
          text: 'Trigger SA 560 ¶10: brief TCWG, test ₹18 Cr uninsured loss & SA 570 GC, assess Note 42 fixes.',
        },
        {
          id: 'opt-p10-ignore',
          text: 'Accept CFO’s timeline: SA 560 ¶10 ends all auditor duties once signed on 15 May 2026.',
        },
        {
          id: 'opt-p10-adjust-mar31',
          text: 'Write down ₹50 Cr Unit II inventory inside 31 Mar 2026 Balance Sheet (Ind AS 10 ¶9).',
        },
        {
          id: 'opt-p10-next-year',
          text: 'Allow dispatch of unamended 15 May report at the 20 June AGM and defer all Unit II fire audit work to FY 2026–27.',
        },
      ],
      correctOptionId: 'opt-p10-act',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 560 ¶10 & SA 570 (Revised)',
      debriefExplanation:
        'While active subsequent-event procedures cease at the `15 May` report date, **SA 560 ¶10** mandates action if a material fact becomes known *between the report date (`15 May`) and the financial statement issuance date (`20 June AGM`)*. Note also that a `20 May` fire is a **Non-Adjusting Event** (`Ind AS 10 ¶21`) unless it destroys Going Concern (**SA 570**), rather than a `31 March` inventory write-down.',
    },
    {
      id: 'dec-dual-dating-separation',
      stage: 'testing',
      title: 'Separating Pre-Report Facts from Post-Report Events Before Applying Dual-Dating (SA 560 ¶11–12)',
      context:
        'On 03 June 2026 (EX-01 & EX-05), CFO Ananya Rao submits Draft Note 42 requesting you to Dual-Date the report ("15 May 2026, except as to Note 42: 05 June 2026") covering BOTH the 20 May Unit II Fire and the ₹8.50 Cr High Court order (logged in EX-01 as "28 May 2026"), with zero adjustment to the ₹50.00 Cr Signed PBT. Compare EX-01 carefully against EX-03 and EX-04.',
      prompt:
        'Before applying SA 560 ¶12 Dual-Dating, how must you separate facts existing at the 15 May report date from new events arising afterwards?',
      options: [
        {
          id: 'opt-sep-correct',
          text: '11 May order restates FY26 PBT → ₹41.5 Cr (no ¶12 dual-date); only 20 May fire fits Note 42.',
        },
        {
          id: 'opt-sep-dual-both',
          text: 'Dual-date both the 20 May fire and ₹8.50 Cr Court Order with no PBT adjustment since Accounts got it 28 May.',
        },
        {
          id: 'opt-sep-redate-all-no-adj',
          text: 'Move the single report date to 05 June 2026 while keeping ₹50.00 Cr PBT unchanged.',
        },
        {
          id: 'opt-sep-dual-for-court-only',
          text: 'Dual-date only the ₹8.50 Cr High Court order as of 05 June 2026 and defer the 20 May fire loss until final insurer claim settlement next year.',
        },
      ],
      correctOptionId: 'opt-sep-correct',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 560 ¶10–12 & ¶A14, Ind AS 10 ¶9',
      debriefExplanation:
        'This tests the critical **SA 560 ¶11–12** separation rule: **Dual-Dating (`May 15, except Note 42: June 5`)** is ONLY valid for genuine **post-report amendments** when procedures after `15 May` are restricted to that note (`SA 560 ¶12`). Because **EX-04** proves the `₹8.50 Cr` High Court decree was pronounced on **`11 May 2026`** (before `15 May`) for Jan 2026 violations, leaving it unadjusted renders the `15 May` baseline itself materially misstated (`₹50.00 Cr → ₹41.50 Cr` PBT)—disqualifying narrow note-only Dual-Dating until the pre-report misstatement is corrected and full post-report legal completeness (`SA 560 ¶11`) is verified.',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Pushback on Dual-Dating Scope & Insurance Coverage',
      context:
        'During the 04 June audit resolution meeting, CFO Ananya Rao challenges your rejection of Draft Note 42 using two seemingly pragmatic arguments.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Pharma Ltd.',
          statement:
            'Be practical! First, SA 560 ¶12 explicitly allows Dual-Dating ("15 May, except Note 42: 05 June") specifically so auditors don’t have to re-audit the whole company over late disclosures—and our Accounts Department didn’t even receive the ₹8.50 Cr court order voucher until 28 May! Second, our Unit II fire policy is valid with ₹35.00 Cr cover, so you’re exaggerating by demanding an ₹18.00 Cr uninsured loss and Going Concern warning in Note 42!',
        },
      ],
      prompt: 'How do you dismantle BOTH CFO arguments precisely using EX-03 and EX-04?',
      options: [
        {
          id: 'opt-c1-refute-both',
          text: '11 May decree → restate PBT ₹41.5 Cr (no ¶12 mask); ₹50−₹32 Cr cover = ₹18 Cr loss + SA 570.',
        },
        {
          id: 'opt-c1-concede-note42',
          text: 'Use 28 May voucher receipt as event date and dual-date Draft Note 42 without adjusting PBT.',
        },
        {
          id: 'opt-c1-adjust-fire-ignore-court',
          text: 'Drop the ₹8.50 Cr penalty adjustment and instead write down ₹18 Cr fire loss at 31 Mar 2026.',
        },
        {
          id: 'opt-c1-sign-june5-eom',
          text: 'Issue an Unmodified report dated 15 May 2026 with an Emphasis of Matter noting ₹35 Cr policy cover, pushing the penalty to Q1 FY27.',
        },
      ],
      correctOptionId: 'opt-c1-refute-both',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 560 ¶10–12, Ind AS 10 ¶9 & SA 570',
      debriefExplanation:
        'A two-pronged CFO trap: internal accounting forwarding (`28 May` in `EX-01`) never overrides the judicial pronouncement date (`11 May` in `EX-04`, pre-`15 May`), and a `₹35.00 Cr` policy sub-limit minus `₹3.00 Cr` deductible (`₹32.00 Cr` payout) still leaves **`₹18.00 Cr`** (`7.20× OM`) uninsured alongside a `62%` capacity outage threatening National Industrial Bank’s `₹140.00 Cr` Net Worth floor.',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Management Refuses Amendment & Dispatch Threat Ahead of 20 June AGM',
      context:
        'Following CFO Ananya Rao’s 04 June email (EX-05) flatly refusing any amendment over National Industrial Bank loan-call fears and declaring Vindhya will dispatch the 15 May financials to shareholders for the 20 June AGM, Engagement Partner Engagement Partner Siddharth Kulkarni tests your final SA 560 ¶13 judgment.',
      dialogue: [
        {
          speaker: 'Engagement Partner Siddharth Kulkarni, FCA',
          role: 'Engagement Partner',
          statement:
            'Ananya just doubled down: the Board won’t amend PBT by ₹8.50 Cr or disclose the ₹18.00 Cr uninsured fire / covenant risk. Look—we already handed over our signed report on 15 May 2026 before any of this blew up. Can’t we simply send a private resignation letter to Management tonight and wash our hands of what they present to shareholders at the 20 June AGM?',
        },
      ],
      prompt: 'Which course of action is mandatory under SA 560 ¶13 when management refuses to amend?',
      options: [
        {
          id: 'opt-c2-prevent-reliance',
          text: 'SA 560 ¶13(b): warn TCWG not to issue 15 May FS; legal aid & Sec. 146 AGM rights.',
        },
        {
          id: 'opt-c2-quiet-resign',
          text: 'Send a confidential resignation email without alerting TCWG or shareholders.',
        },
        {
          id: 'opt-c2-allow-agm',
          text: 'Allow 15 May FS at the 20 June AGM and send an SA 706 letter afterwards in July.',
        },
        {
          id: 'opt-c2-modify-silently',
          text: 'File a replacement Qualified Opinion dated 15 May 2026 internally without notifying TCWG or blocking dispatch to the AGM.',
        },
      ],
      correctOptionId: 'opt-c2-prevent-reliance',
      relevantExhibitIds: ['ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 560 ¶13(b), ¶A15–A16 & Companies Act Sec. 146',
      debriefExplanation:
        'Under **SA 560 ¶13(b) & ¶A15–A16**, once the `15 May` audit report has already been delivered to the entity before public issuance (`20 June AGM`), the auditor CANNOT quietly resign and let third parties rely on a stale, materially misstated (`₹26.50 Cr` unaccounted impact) report! You must formally **instruct Management and TCWG not to issue** the `15 May` FS, seek **legal advice**, and exercise statutory **AGM attendance/speaking rights (`Sec. 146`)** to actively prevent third-party reliance.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa560-memo-wording',
      title: 'Event-by-Event SA 560 Memorandum & Dual-Dated / Reliance-Prevention Audit Report Wording',
      prompt:
        'Draft a comprehensive two-part deliverable for Vindhya Pharma Ltd. (FY 2025–26; Signed 15 May PBT ₹50.00 Cr; Materiality ₹2.50 Cr; National Industrial Bank Net Worth Floor ₹140.00 Cr):\n' +
        '1. **Part A — Event-by-Event Subsequent Events Memorandum**: Evaluate every timeline item (`10 Apr` ₹10.00 Cr bankruptcy, `20 Apr` 1:5 stock split, `01 May` ₹5.00 Cr lawsuit settlement, `11 May` ₹8.50 Cr High Court decree logged `28 May`, and `20 May` ₹50.00 Cr / ₹18.00 Cr net uninsured factory fire). Explicitly explain why facts existing at `15 May` (`11 May` High Court decree → Restated PBT `₹41.50 Cr`) MUST be separated from strictly post-report events (`20 May` fire) *before* applying Dual-Dating, plus the `SA 570` National Industrial Bank covenant / Going Concern consequence (`₹26.50 Cr` total exposure).\n' +
        '2. **Part B — Exact Report Dating & Statutory Intervention Wording**: Provide (i) the exact **SA 560 ¶12 Dual-Dating wording** (`"15 May 2026, except as to Note 42..."`) applicable *strictly* if pre-`15 May` adjustments are resolved and procedures after `15 May` are restricted solely to Note 42, AND (ii) the mandatory **SA 560 ¶13(b) Withdrawal & Reliance-Prevention Notice** to Management/TCWG and the `20 June` AGM given CFO Ananya Rao’s 04 June refusal.',
      guidanceNote:
        'Structure clearly into Part A (Chronological Analysis & Pre/Post-Report Separation) and Part B (Dual-Dated Clause + SA 560 ¶13 Withdrawal/AGM Notice), citing exact dates, ₹ Crore amounts, and SA/Ind AS references.',
      recommendedWords: '500–750 words',
      minWordCount: 350,
      modelAnswer: [
        'PART A — EVENT-BY-EVENT SA 560 & IND AS 10 SUBSEQUENT EVENTS MEMORANDUM (VINDHYA PHARMA LTD., FY 2025–26)',
        '1. Pre-Report Adjusting & Non-Adjusting Events (31 Mar – 15 May 2026): Under SA 560 ¶3–6 and Ind AS 10 ¶9, the 10 April customer bankruptcy (Narmada MedTech, ₹10.00 Cr debtor at 31 Mar) and 01 May settlement of the Oct 2025 BioGenix suit (₹5.00 Cr) are Adjusting Events properly recorded in EX-02, reducing Pre-Event PBT from ₹65.00 Cr to ₹50.00 Cr (Signed Net Worth ₹152.00 Cr). The 20 April 1:5 equity stock split is a Non-Adjusting Event (Ind AS 10 ¶21) with retrospective EPS restatement in Note 29 (Ind AS 33 ¶64).',
        '2. Mandatory Separation of Pre-Report Facts vs. Post-Report Events Before Dual-Dating: Management’s Draft Note 42 (EX-01) improperly bundles two events for 05 June Dual-Dating:',
        '• 11 May 2026 High Court Effluent Decree (₹8.50 Cr — EX-04): Despite Accounts logging receipt on 28 May, W.P. No. 11402/2025 arose from Jan 2026 violations and was decreed in open court on 11 May 2026 (counter-signed by counsel 12 May)—BEFORE the 15 May audit report date. This is an Adjusting Event (Ind AS 10 ¶9) requiring restatement of FY 2025–26 PBT from ₹50.00 Cr to ₹41.50 Cr. Because this fact existed at 15 May, narrow Note 42 Dual-Dating under SA 560 ¶12 CANNOT be used to leave 15 May financial statements unadjusted; full SA 560 ¶11 re-audit/re-dating to 05 June applies unless pre-report misstatements are corrected.',
        '• 20 May 2026 Unit II API Fire (₹50.00 Cr Gross / ₹18.00 Cr Uninsured Net Loss — EX-03): Arising strictly after 15 May, this is a genuine Non-Adjusting post-report event under SA 560 ¶10. However, Policy #IAR-2026-8841 caps inventory recovery at ₹32.00 Cr (₹35.00 Cr sub-limit − ₹3.00 Cr deductible), leaving ₹18.00 Cr uninsured loss alongside a 62% export revenue outage. Combined exposure of ₹26.50 Cr (10.60× OM of ₹2.50 Cr) threatens National Industrial Bank’s ₹140.00 Cr Net Worth covenant, requiring Note 42 & SA 570 Material Uncertainty Related to Going Concern (MURGC) evaluation.',
        'PART B — REPORT DATING WORDING & SA 560 ¶13 RELIANCE-PREVENTION NOTICE',
        '1. Permitted SA 560 ¶12 Dual-Dating Clause (Applicable ONLY after pre-15 May ₹8.50 Cr adjustment/audit completion and when post-15 May procedures are restricted strictly to Note 42):',
        '"Date of Independent Auditor’s Report: 15 May 2026, except as to Note 42 (Post-Report Unit II Factory Fire & Going Concern Evaluation), as to which the date is 05 June 2026." (Accompanied by SA 570 MURGC section immediately following Basis for Opinion.)',
        '2. Mandatory SA 560 ¶13(b) Reliance-Prevention Notice (Upon Management’s 04 June Refusal):',
        '"To the Board of Directors & Audit Committee (TCWG) of Vindhya Pharma Ltd.: Because Management has refused to restate the pre-report ₹8.50 Cr High Court obligation (11 May 2026) and amend disclosures for the ₹18.00 Cr uninsured Unit II fire loss and associated National Industrial Bank covenant / SA 570 uncertainty, we formally withdraw authority and instruct Management and TCWG NOT to issue the 15 May 2026 audited financial statements or our 15 May 2026 Independent Auditor’s Report to shareholders at the 20 June 2026 AGM or any lender/regulator. Pursuant to SA 560 ¶13(b) & ¶A15–A16 and Section 146 of the Companies Act, 2013, if the unamended statements are dispatched, we will immediately seek legal remedies, notify regulatory authorities, and address shareholders directly at the 20 June 2026 AGM to prevent reliance on our 15 May 2026 report."',
      ],
      keyTerms: [
        { term: '41.50', aliases: ['8.50', '11 May', 'W.P. No. 11402'], rubricPointId: 'rub-pre-report-sorting', minOccurrences: 1 },
        { term: '18.00', aliases: ['32.00', '35.00', '26.50'], rubricPointId: 'rub-sa560-p13-notice', minOccurrences: 1 },
        { term: 'Dual-Date', aliases: ['15 May 2026, except', 'Note 42', '05 June', 'SA 560 ¶12'], rubricPointId: 'rub-hidden-separation', minOccurrences: 1 },
        { term: 'Going Concern', aliases: ['SA 570', '140.00', 'covenant', 'MURGC'], rubricPointId: 'rub-fire-insurance-gc', minOccurrences: 1 },
        { term: 'prevent reliance', aliases: ['SA 560 ¶13', 'withdraw', '20 June AGM', 'Sec. 146'], rubricPointId: 'rub-dual-dating-clause', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-pre-report-sorting',
          criterion: 'Pre-Report Events Sorting (10 Apr, 20 Apr, 01 May) & Signed PBT Reconciliation',
          detail: 'Correctly separates Adjusting (₹10.00 Cr bankruptcy, ₹5.00 Cr suit) vs Non-Adjusting (1:5 split, Ind AS 33 EPS) reconciling ₹65.00 Cr → ₹50.00 Cr.',
          maxPoints: 5,
        },
        {
          id: 'rub-hidden-separation',
          criterion: 'Mandatory Separation: Pre-Report 11 May Decree (₹8.50 Cr) vs. Post-Report 20 May Fire',
          detail: 'Uses EX-04 to prove ₹8.50 Cr High Court order existed on 11 May (pre-15 May) → restates PBT to ₹41.50 Cr and blocks Note 42-only Dual-Dating while unadjusted.',
          maxPoints: 8,
        },
        {
          id: 'rub-fire-insurance-gc',
          criterion: '20 May Fire Net Uninsured Loss (₹18.00 Cr) & SA 570 Covenant Impact (₹26.50 Cr)',
          detail: 'Quantifies ₹50.00 Cr − ₹32.00 Cr insurance = ₹18.00 Cr uninsured loss, 62% export revenue impact, and National Industrial Bank ₹140.00 Cr Net Worth covenant / SA 570 MURGC trigger.',
          maxPoints: 6,
        },
        {
          id: 'rub-dual-dating-clause',
          criterion: 'Exact SA 560 ¶12 Dual-Dating Wording & Scope Restriction Condition',
          detail: 'Drafts valid "15 May 2026, except as to Note 42, which is as of 05 June 2026" wording strictly conditioned on resolved pre-report items and Note 42-only procedures.',
          maxPoints: 5,
        },
        {
          id: 'rub-sa560-p13-notice',
          criterion: 'SA 560 ¶13(b) Withdrawal & Reliance-Prevention Notice (TCWG, Legal, 20 June AGM)',
          detail: 'Instructs Management/TCWG not to issue 15 May FS, engages legal counsel/regulators, and invokes Companies Act Sec. 146 AGM rights ahead of 20 June.',
          maxPoints: 6,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-pre-report-sorting',
      title: 'SA 560 ¶3–6 & Ind AS 10 Timeline Sorting (31 Mar → 15 May Reconciliation)',
      summary:
        'Classified the 10 April ₹10.00 Cr Narmada MedTech bankruptcy and 01 May ₹5.00 Cr BioGenix settlement as Adjusting Events confirming 31 March conditions (reconciling ₹65.00 Cr → ₹50.00 Cr Signed PBT in EX-02), and the 20 April 1:5 stock split as Non-Adjusting (with Note 29 EPS retrospective restatement).',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 560 ¶3–6, Ind AS 10 ¶9 / ¶21 & Ind AS 33 ¶64',
      detectionDecisionIds: ['dec-indas10-sorter'],
      detectionSampleIds: ['smp-pre-report-timeline'],
    },
    {
      id: 'iss-post-report-fire-covenant',
      title: '20 May Factory Fire — SA 560 ¶10 Investigation, ₹18.00 Cr Uninsured Loss & SA 570 Going Concern',
      summary:
        'Rejected CFO’s claim that duty ended on 15 May (SA 560 ¶10) and proved via Suraksha General Insurance Survey (EX-03) that ₹50.00 Cr inventory loss less ₹32.00 Cr admissible recovery (₹35.00 Cr cap − ₹3.00 Cr deductible) leaves ₹18.00 Cr uninsured loss alongside a 62% revenue outage threatening National Industrial Bank’s ₹140.00 Cr Net Worth covenant.',
      provingExhibitIds: ['ex-03', 'ex-05'],
      standardReference: 'SA 560 ¶10 & SA 570 (Revised)',
      detectionDecisionIds: ['dec-post-report-duty', 'dec-conf-1'],
      detectionCalculationIds: ['calc-uninsured-fire-loss'],
      detectionSampleIds: ['smp-fire-insurance-survey'],
    },
    {
      id: 'iss-hidden-separation-twist',
      title: 'Hidden Cross-Exhibit Twist — Separating Pre-Report 11 May Decree (₹8.50 Cr) from Post-Report Fire Before Dual-Dating',
      summary:
        'Cross-checking EX-01 (Events Log citing "28 May receipt" in Draft Note 42) against EX-04 (Certified Telangana High Court Docket) exposed that the ₹8.50 Cr effluent penalty arose from Jan 2026 violations and was decreed on 11 May 2026 (counter-signed 12 May)—BEFORE the 15 May report date. Adjusting it lowers PBT to ₹41.50 Cr (combined exposure ₹26.50 Cr) and prevents disguising pre-report misstatements inside a narrow SA 560 ¶12 Dual-Dated footnote.',
      provingExhibitIds: ['ex-01', 'ex-04'],
      standardReference: 'SA 560 ¶10–12 & ¶A14, Ind AS 10 ¶9',
      detectionDecisionIds: ['dec-dual-dating-separation', 'dec-conf-1'],
      detectionCalculationIds: ['calc-adjusted-pbt-may15', 'calc-total-unrecorded-impact'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-04'],
      detectionSampleIds: ['smp-high-court-docket'],
    },
    {
      id: 'iss-reliance-prevention',
      title: 'Management Amendment Refusal — SA 560 ¶13 Withdrawal & 20 June AGM Reliance Prevention',
      summary:
        'Responded to CFO Ananya Rao’s 04 June refusal to amend (EX-05) by refusing passive resignation, formally instructing Management and TCWG not to issue the stale 15 May report, seeking legal advice, and invoking Sec. 146 statutory rights at the 20 June AGM under SA 560 ¶13(b).',
      provingExhibitIds: ['ex-05'],
      standardReference: 'SA 560 ¶13(b), ¶A15–A16 & Companies Act Sec. 146',
      detectionDecisionIds: ['dec-conf-2'],
      detectionSampleIds: ['smp-cfo-issuance-emails'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Why must an auditor carefully separate facts that existed at the report date (15 May) from events that arose afterwards (20 May) before applying SA 560 ¶12 Dual-Dating?',
      standardReference: 'SA 560 ¶11–12 & ¶A14',
      suggestedAnswer:
        'Dual-Dating ("15 May 2026, except as to Note 42: 05 June 2026") limits the auditor’s subsequent-event procedures between 15 May and 05 June solely to the specific post-report amendment, preserving 15 May as the anchor for all other assertions. However, if a fact—such as the 11 May High Court ₹8.50 Cr penalty decree from Jan 2026 violations—already existed on or before 15 May, the 15 May financial statements (₹50.00 Cr PBT) and 15 May audit conclusion were already materially misstated. Leaving that pre-report omission inside a non-adjusting dual-dated note misleads users and breaches SA 560 ¶11; pre-report misstatements must be adjusted and audited before narrow Dual-Dating can validly apply to a pure post-report event like the 20 May fire.',
    },
    {
      id: 'fu-2',
      question:
        'How does a post-report Non-Adjusting Event like the 20 May factory fire (₹50.00 Cr gross / ₹18.00 Cr uninsured loss) escalate into an SA 570 Going Concern trigger even though the fire occurred after 31 March?',
      standardReference: 'Ind AS 10 ¶14–16 & SA 570 (Revised)',
      suggestedAnswer:
        'Normally events occurring after 31 March (like a 20 May electrical fire) are Non-Adjusting under Ind AS 10 ¶21. However, Ind AS 10 ¶14 creates an absolute exception: an entity shall NOT prepare its financial statements on a going concern basis if management determines after the reporting period either that it intends to liquidate or cease trading, or that it has no realistic alternative but to do so. Here, Unit II generates 62% of Vindhya Pharma’s revenue (₹421.60 Cr), insurance leaves ₹18.00 Cr uninsured, and combined exposure (₹26.50 Cr) threatens to breach National Industrial Bank’s ₹140.00 Cr Net Worth covenant and trigger a ₹115.00 Cr loan call—requiring SA 570 evaluation and Going Concern / MURGC disclosures.',
    },
    {
      id: 'fu-3',
      question:
        'What specific procedural difference under SA 560 ¶13 governs management’s refusal to amend when (a) the audit report has NOT yet been provided to the entity vs. (b) the report HAS already been provided on 15 May prior to the 20 June AGM?',
      standardReference: 'SA 560 ¶13(a)–(b) & ¶A15–A16',
      suggestedAnswer:
        'Under SA 560 ¶13(a), if the auditor’s report has NOT yet been provided to the entity, the auditor shall modify the opinion as required by SA 705 (Qualified or Adverse) and then provide the modified report. Under SA 560 ¶13(b), because Vindhya Pharma already received the signed 15 May report prior to AGM dispatch (20 June), the auditor cannot simply alter a file copy: the auditor must notify management and TCWG NOT to issue the financial statements to third parties before amendments are made, and—if management nevertheless issues them—take appropriate legal and statutory action (such as Companies Act Sec. 146 intervention at the 20 June AGM) to prevent third-party reliance on the 15 May report.',
    },
  ],
};
