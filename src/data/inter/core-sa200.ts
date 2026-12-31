import type { InterCaseDefinition } from './types';

export const CORE_SA200_CASE: InterCaseDefinition = {
  id: 'core-sa200',
  clientId: 'sa200',
  caseCode: 'INT-SA200-CMP',
  mode: 'inter',
  title: 'SA 200 — The Auditor’s Compass',
  subtitle:
    'Reasonable Assurance, Inherent Limitations, Professional Skepticism & Corroborating Long-Standing Debtors',
  auditType:
    'Statutory Audit Planning, Confirmation & Skepticism Case (SA 200)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — SA 200 (Auditor’s Objectives & Conduct)',
      penaltyPoints: 3,
      summary:
        'A short CA Intermediate recap on Reasonable Assurance, Inherent Limitations, Professional Skepticism, and Professional Judgment.',
      keyPoints: [
        'Reasonable Assurance (Not Absolute): Under SA 200, the auditor obtains reasonable assurance—a high, but not absolute, level of assurance—that the financial statements as a whole are free from material misstatement due to fraud or error. An auditor cannot issue a “100% Accuracy Certificate”.',
        'Three Categories of Inherent Limitations (SA 200): (1) Nature of financial reporting (management estimates and judgment); (2) Nature of audit procedures (practical/legal limits; sampling gives persuasive rather than conclusive evidence); and (3) Need to conduct the audit within a reasonable period and at a reasonable cost (plus sophisticated collusion/fraud concealment). Routine staff typos or general economic downturns are NOT inherent audit limitations.',
        'Professional Skepticism (SA 200): An attitude that includes a questioning mind, being alert to conditions indicating possible misstatement, and a critical assessment of audit evidence. A belief that management or a 20-year customer is honest never removes the need to obtain sufficient appropriate audit evidence.',
        'Professional Judgment (SA 200): Informed decisions about materiality, risk, nature/timing/extent of procedures, and evaluating whether misstatements exceed materiality.',
      ],
      references: [
        'SA 200 — Overall Objectives of the Independent Auditor and the Conduct of an Audit in Accordance with SAs',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 500 — Audit Evidence & SA 505 — External Confirmations',
        'SA 705 — Modifications to the Opinion (if material misstatement remains uncorrected)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate operational engineering logs and staff canteen memos from correspondence, debtor schedules, confirmations, and policy memos.',
        level2:
          'Do not rely on the Managing Director’s email alone—compare the debtor sub-ledger (EX-02) against the External Confirmation & April Bank Realisation schedule (EX-03) and the Credit Policy (EX-04).',
        level3:
          'Flag EX-01 (Engagement Emails), EX-02 (Debtor Sub-Ledger), EX-03 (Confirmations & April Realisations), and EX-04 (Planning & Provision Policy). Leave EX-05 (Canteen/Uniforms) and EX-06 (Maintenance Log) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from Draft PBT in EX-04, and isolate the three genuine categories of SA 200 inherent limitations.',
        level2:
          'Routine clerical typos and market slowdowns do NOT prevent reasonable assurance—they are distractors.',
        level3:
          'Overall Materiality = 5% × ₹12.00 Cr = ₹0.60 Cr. Genuine limitations cover FRF estimates/judgment, selective sampling / persuasive evidence, and timeliness-cost balance / collusion.',
      },
      testing: {
        level1:
          'Inspect both the confirmation reply status and April 2026 bank clearing notes for every customer in EX-03.',
        level2:
          'Check EX-04’s Provision Policy to see what happens when a debtor has both a confirmation dispute and a post-year-end cheque bounce with zero collateral.',
        level3:
          'D-101 Surya Heavy Assemblies (₹5.40 Cr) triggers the 50% specific provision policy = ₹2.70 Cr, cutting Draft PBT from ₹12.00 Cr to ₹9.30 Cr (D-105’s ₹0.15 Cr is only an in-transit timing difference).',
      },
      confrontation: {
        level1:
          'Higher fees never buy a 100% accuracy guarantee, and 20 years of goodwill never replace independent audit evidence.',
        level2:
          'Apply SA 200 Reasonable Assurance to the certificate demand and SA 200 Professional Skepticism to the debtor pushback.',
        level3:
          'Reject the 100% Accuracy Certificate (explain reasonable assurance & inherent limitations) AND enforce the ₹2.70 Cr doubtful-debt provision on D-101 (or modify under SA 705).',
      },
      'written-report': {
        level1:
          'Cover both parts of MD Vikramaditya’s email in a polite, authoritative CA partner-desk reply: (1) Reasonable Assurance & 3 Inherent Limitations, and (2) D-101 Skepticism & ₹2.70 Cr provision.',
        level2:
          'Name the three SA 200 inherent limitations clearly, and cite the exact facts from EX-03 (₹1.40 Cr invoice dispute & ₹1.80 Cr bounced cheques) triggering the 50% (₹2.70 Cr) policy.',
        level3:
          'Structure: (1) Why SA 200 provides reasonable, not absolute, assurance + 3 inherent limitations; (2) Why 20-year loyalty cannot waive SA 200 skepticism + D-101 evidence + ₹2.70 Cr adjustment reducing PBT from ₹12.00 Cr to ₹9.30 Cr.',
      },
    },
  },

  briefing: {
    clientName: 'TechNova Precision Ltd.',
    entityProfile:
      'Fictional Industrial Automation & CNC Components Manufacturer · ₹140.00 Cr Revenue · ₹12.00 Cr Draft PBT · Pune',
    roleTitle: 'Audit Senior — Statutory Engagement Desk (SA 200 Review)',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 200 — Overall Objectives of the Independent Auditor and the Conduct of an Audit',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 500 — Audit Evidence & SA 505 — External Confirmations',
      'SA 540 — Auditing Accounting Estimates & Related Disclosures',
      'SA 705 — Modifications to the Opinion in the Independent Auditor’s Report',
    ],
    background: [
      'Your firm is completing the FY 2025–26 statutory audit of TechNova Precision Ltd., a fictional Pune manufacturer reporting Revenue of ₹140.00 Cr, Draft Profit Before Tax (PBT) of ₹12.00 Cr, and Gross Trade Receivables of ₹24.00 Cr.',
      'Managing Director Vikramaditya Gokhale has sent an urgent email requesting a “100% Accuracy & Fraud-Free Certificate” for TechNova’s Board, and asking the team to waive external confirmations and ageing checks on Surya Heavy Assemblies Pvt. Ltd. (₹5.40 Cr)—a 20-year customer he describes as spotless.',
      'Your planning memorandum sets Overall Materiality at 5% of Draft PBT [Engagement Benchmark]. Alongside the email chain, you have the Debtor Sub-Ledger (EX-02), April 2026 External Confirmations & Bank Realisation Schedule (EX-03), the Planning & Credit Provision Policy Memo (EX-04), and two routine factory schedules.',
      'Review the exhibits critically, verify every debtor balance and subsequent bank collection, address management’s pressure professionally, and draft a formal client reply on reasonable assurance and professional skepticism.',
    ],
    objectives: [
      'Distinguish substantive engagement documents from routine factory administration files.',
      'Apply SA 200 Reasonable Assurance and identify the genuine inherent limitations of an audit versus invalid distractors.',
      'Exercise SA 200 Professional Skepticism by cross-checking debtor sub-ledger claims against external confirmations, April 2026 bank realisations, and company credit policy.',
      'Draft a clear, technically accurate client reply rejecting the 100% certificate demand and addressing the debtor findings.',
    ],
    financialSnapshot: [
      {
        label: 'Revenue / Draft PBT',
        value: '₹140.00 / ₹12.00 Cr',
        sublabel: 'FY 2025–26 Draft Accounts',
      },
      {
        label: 'Gross Trade Debtors',
        value: '₹24.00 Cr',
        sublabel: '5 Major Customers (₹0.00 Cr Prov.)',
      },
      {
        label: '20-Year Legacy Debtor (D-101)',
        value: '₹5.40 Cr',
        sublabel: '22.5% of Total Debtors',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement Benchmark (SA 320)',
      },
    ],
    partnerMemo:
      'Engagement Partner Arvind Nair (Partner): "SA 200 is the compass for every procedure we sign off. Do not promise absolute certainty to please a client, and never let a twenty-year handshake replace bank and confirmation evidence."',
  },

  exhibits: [
    {
      id: 'sa200-ex-01',
      code: 'EX-01',
      title: 'Email Chain: MD’s 100% Accuracy Demand & Waiver Request on Legacy Debtor',
      category: 'Engagement Correspondence',
      date: '21 April 2026',
      kind: 'email',
      subject: 'FY 2025–26 Audit Close — Accuracy Certificate & Surya Heavy Assemblies Confirmation',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes two primary SA 200 issues: MD’s demand for an impermissible “100% Accuracy & Fraud-Free Certificate” (violating Reasonable Assurance) and pressure to waive external confirmation/testing on 20-year customer Surya Heavy Assemblies (threatening Professional Skepticism).',
      summary:
        'Pre-sign-off correspondence between Managing Director Vikramaditya Gokhale, CFO Nandini Seth, and Engagement Partner Engagement Partner Arvind Nair.',
      thread: [
        {
          id: 'sa200-em-1',
          from: 'Vikramaditya Gokhale <v.gokhale@technovaprecision.example>',
          to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
          cc: 'Nandini Seth <cfo@technovaprecision.example>',
          timestamp: '21 April 2026 · 09:40 AM',
          body: [
            'Dear Arvind,',
            'Ahead of next week’s Board meeting, our directors want your audit report accompanied by a written “100% Accuracy & Zero-Fraud Certificate” confirming every rupee in our ₹140.00 Cr revenue and ₹24.00 Cr receivables is mathematically 100% error-free. We are prepared to approve an extra ₹1.50 Lakh fee addendum for this assurance.',
            'Second, please cancel the confirmation follow-up and provision review on Surya Heavy Assemblies Pvt. Ltd. (₹5.40 Cr). They have bought CNC assemblies from us for 20 straight years without a single bad-debt write-off. Pressing them or questioning their April cheques risks offending our oldest buyer.',
          ],
        },
        {
          id: 'sa200-em-2',
          from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
          to: 'Audit Senior <audit.senior@deshmukhca.example>',
          timestamp: '21 April 2026 · 10:15 AM',
          body: [
            'Check the Debtor Sub-Ledger, the April Confirmation & Bank Realisation Log, and our Credit Policy Memo carefully, then prepare our technical position and formal draft reply to Vikramaditya.',
          ],
        },
      ],
    },
    {
      id: 'sa200-ex-02',
      code: 'EX-02',
      title: 'Trade Receivables Sub-Ledger & Credit Controller Summary (31 March 2026)',
      category: 'Debtor File',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows the ₹24.00 Cr reconciled Trade Receivables book, ₹0.00 Cr recorded doubtful provision, Surya Heavy Assemblies’ ₹5.40 Cr balance (Opening ₹1.80 Cr + FY26 Sales ₹4.80 Cr − Cash Collected only ₹1.20 Cr), and management’s note citing “Extended 180-Day Loyalty Terms” and ₹1.80 Cr post-dated cheques deposited in April.',
      summary:
        'Customer-wise breakdown of ₹24.00 Cr gross debtors, FY 2025–26 billings/collections, recorded provisions, and Credit Controller status remarks.',
      unitNote:
        'Amounts in ₹ Crore. Total Gross Trade Receivables = ₹24.00 Cr; Doubtful Debt Provision Recorded = ₹0.00 Cr.',
      columns: [
        { key: 'custCode', label: 'Code', type: 'text' },
        { key: 'customer', label: 'Customer Name', type: 'text', filterable: true },
        { key: 'openingCr', label: 'Op. Bal (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'salesCr', label: 'FY26 Sales (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cashCr', label: 'FY26 Cash Recd', type: 'currency', align: 'right' },
        { key: 'closingCr', label: 'Closing (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'creditNote', label: 'Credit Controller Status (Provision Held)', type: 'text' },
      ],
      rows: [
        {
          custCode: 'D-101',
          customer: 'Surya Heavy Assemblies Pvt. Ltd.',
          openingCr: 1.8,
          salesCr: 4.8,
          cashCr: 1.2,
          closingCr: 5.4,
          creditNote:
            '20-yr account; Extended 180-Day Loyalty Terms; ₹1.80 Cr April cheques deposited; Prov: ₹0.00 Cr',
        },
        {
          custCode: 'D-102',
          customer: 'Meghdoot Industrial Controls',
          openingCr: 2.1,
          salesCr: 18.4,
          cashCr: 13.7,
          closingCr: 6.8,
          creditNote: 'Standard 60-day terms; regular RTGS receipts; Prov: ₹0.00 Cr',
        },
        {
          custCode: 'D-103',
          customer: 'Narmada Logistics Systems',
          openingCr: 1.5,
          salesCr: 12.1,
          cashCr: 9.0,
          closingCr: 4.6,
          creditNote: 'Standard 60-day terms; within credit limit; Prov: ₹0.00 Cr',
        },
        {
          custCode: 'D-104',
          customer: 'Vayu Electricals Ltd.',
          openingCr: 1.4,
          salesCr: 11.8,
          cashCr: 9.0,
          closingCr: 4.2,
          creditNote: 'Approved PSU contractor; steady collections; Prov: ₹0.00 Cr',
        },
        {
          custCode: 'D-105',
          customer: 'Orion Metalworks Pvt. Ltd.',
          openingCr: 0.9,
          salesCr: 8.6,
          cashCr: 6.5,
          closingCr: 3.0,
          creditNote: 'Includes ₹0.15 Cr invoice INV-892 dispatched 30 Mar 2026; Prov: ₹0.00 Cr',
        },
      ],
      footnote:
        'Check Total: Opening ₹7.70 Cr + Sales ₹55.70 Cr − Cash Collected ₹39.40 Cr = Closing Gross Receivables ₹24.00 Cr (Surya cash recovery rate in FY26 fell to 25% of current sales).',
    },
    {
      id: 'sa200-ex-03',
      code: 'EX-03',
      title: 'External Confirmations (SA 505) & April 2026 Bank Realisation Log',
      category: 'External Confirmations',
      date: '20 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial corroborating evidence exposing two opposite outcomes: D-101 Surya Heavy Assemblies formally failed to confirm ₹5.40 Cr (reporting a plant liquidity freeze and ₹1.40 Cr tolerance dispute) AND its ₹1.80 Cr April cheques bounced unpaid on 18 Apr 2026 with zero collateral; meanwhile D-105’s ₹0.15 Cr variance is a verified goods-in-transit timing difference.',
      summary:
        'Independent balance confirmation responses received directly by the audit team alongside April 2026 bank clearing status up to 20 April 2026.',
      unitNote:
        'Amounts in ₹ Crore. Direct third-party confirmations obtained by audit desk under SA 505.',
      columns: [
        { key: 'custCode', label: 'Code', type: 'text' },
        { key: 'customer', label: 'Customer', type: 'text', filterable: true },
        { key: 'confirmedCr', label: 'Confirmed (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'aprRealisedCr', label: 'Apr Cash Cleared', type: 'currency', align: 'right' },
        { key: 'confirmationRemark', label: 'External Reply & Bank Clearing Remarks', type: 'text' },
      ],
      rows: [
        {
          custCode: 'D-101',
          customer: 'Surya Heavy Assemblies Pvt. Ltd.',
          confirmedCr: 0.0,
          aprRealisedCr: 0.0,
          confirmationRemark:
            'UNCONFIRMED / DISPUTED: Customer finance email (20 Apr) cites Pune plant cash-flow freeze, disputes ₹1.40 Cr Feb 2026 invoices for tolerance failure, refuses to confirm ₹5.40 Cr. Both April cheques (₹1.80 Cr) DISHONOURED “Funds Insufficient” on 18 Apr 2026. Collateral: Nil.',
        },
        {
          custCode: 'D-102',
          customer: 'Meghdoot Industrial Controls',
          confirmedCr: 6.8,
          aprRealisedCr: 4.1,
          confirmationRemark:
            'Confirmed identically (₹6.80 Cr); ₹4.10 Cr cleared via NEFT on 12 Apr 2026.',
        },
        {
          custCode: 'D-103',
          customer: 'Narmada Logistics Systems',
          confirmedCr: 4.6,
          aprRealisedCr: 3.2,
          confirmationRemark:
            'Confirmed identically (₹4.60 Cr); ₹3.20 Cr cleared on 14 Apr 2026.',
        },
        {
          custCode: 'D-104',
          customer: 'Vayu Electricals Ltd.',
          confirmedCr: 4.2,
          aprRealisedCr: 2.4,
          confirmationRemark:
            'Confirmed identically (₹4.20 Cr); ₹2.40 Cr cleared on 16 Apr 2026.',
        },
        {
          custCode: 'D-105',
          customer: 'Orion Metalworks Pvt. Ltd.',
          confirmedCr: 2.85,
          aprRealisedCr: 1.5,
          confirmationRemark:
            'Valid Timing Difference: INV-892 (₹0.15 Cr) dispatched 30 Mar 2026 reached buyer warehouse on 02 Apr 2026 (GRN-412 sighted); ₹1.50 Cr cleared cleanly on 15 Apr 2026.',
        },
      ],
      footnote:
        'External confirmation coverage: 100% of the ₹24.00 Cr trade receivables ledger.',
    },
    {
      id: 'sa200-ex-04',
      code: 'EX-04',
      title: 'Planning Memo — SA 320 Materiality Benchmarks & Credit Provision Policy',
      category: 'Audit Planning & Policy',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'Engagement Desk & TechNova Credit Committee',
      referenceNo: 'WP-SA200-PLN-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets Overall Materiality at 5% of ₹12.00 Cr Draft PBT (= ₹0.60 Cr) and documents TechNova’s Board-approved Credit Policy mandating a 50% specific doubtful-debt provision on any unsecured customer exhibiting post-year-end cheque dishonour or confirmation dispute.',
      summary:
        'Audit planning benchmarks, draft earnings summary, and TechNova’s approved Receivables Credit Loss Policy.',
      sections: [
        {
          heading: '1. Financial Summary & Firm Planning Materiality [Engagement Benchmarks]',
          paragraphs: [
            'FY 2025–26 Draft Revenue: ₹140.00 Cr | Draft Operating & Finance Expenses: ₹128.00 Cr | Draft Profit Before Tax (PBT): ₹12.00 Cr.',
            'Firm Audit Methodology Benchmarks (not statutory limits): Overall Materiality (OM) = 5% of Draft PBT; Performance Materiality (PM) = 75% of OM; Clearly Trivial Threshold (CTT) = 5% of OM.',
          ],
        },
        {
          heading: '2. Board-Approved Receivables Provision Policy (Clause 3.4)',
          paragraphs: [
            '“Standard unsecured debtors settled on schedule require zero specific provision unless overdue beyond 180 days without formal credit committee clearance. However, ANY unsecured customer account (regardless of relationship tenure or nominal ageing bucket) exhibiting (a) post-year-end cheque dishonour or (b) written dispute / liquidity freeze notice during confirmation or subsequent collection testing MUST carry a minimum 50% specific provision for doubtful debts, unless backed by an irrevocable bank guarantee.”',
          ],
        },
      ],
    },
    {
      id: 'sa200-ex-05',
      code: 'EX-05',
      title: 'Shop-Floor Canteen Subsidy & Safety Footwear Voucher Extract',
      category: 'Routine Admin Schedule',
      date: '28 March 2026',
      kind: 'document',
      issuer: 'HR & Plant Admin — TechNova Precision Ltd.',
      referenceNo: 'TN-ADM-2026-14',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine administrative distractor: documents ₹0.024 Cr (₹2.40 Lakhs) canteen subsidy and ₹0.015 Cr (₹1.50 Lakhs) safety boots properly expensed inside FY26 payroll/welfare overheads, below CTT.',
      summary:
        'Monthly plant welfare voucher summary for canteen meal coupons and safety footwear procurement.',
      sections: [
        {
          heading: 'Welfare Disbursement Summary',
          paragraphs: [
            'Q4 FY 2025–26 factory canteen subsidy (₹0.024 Cr) and steel-toe safety shoe purchases (₹0.015 Cr) were duly approved by the Plant HR Officer, paid via RTGS, and recorded cleanly in Manufacturing Overheads.',
          ],
        },
      ],
    },
    {
      id: 'sa200-ex-06',
      code: 'EX-06',
      title: 'CNC Spindle Preventive Maintenance Calendar (FY 2025–26)',
      category: 'Operational Engineering Log',
      date: '31 March 2026',
      kind: 'document',
      issuer: 'Plant Maintenance Chief — TechNova Precision Ltd.',
      referenceNo: 'TN-MNT-2026-08',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine engineering distractor: confirms scheduled preventive lubrication across 18 CNC machining centres with zero unplanned downtime. Bears no relation to SA 200 reasonable assurance or trade debtors.',
      summary:
        'Quarterly machinery lubrication and calibration inspection log from the Pune CNC shop floor.',
      sections: [
        {
          heading: 'Calibration Compliance',
          paragraphs: [
            'All 18 CNC milling and turning centres completed Q1–Q4 preventive lubrication checks on schedule with zero unscheduled breakdowns during FY 2025–26.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'sa200-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT)',
      prompt:
        'Using Draft Profit Before Tax and the firm benchmark in EX-04, compute Overall Materiality for TechNova Precision Ltd.’s FY 2025–26 audit.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 0.60).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.6,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['sa200-ex-04'],
      solutionSteps:
        'Draft PBT (EX-04) = ₹140.00 Cr Revenue − ₹128.00 Cr Expenses = ₹12.00 Cr. Applying the engagement benchmark of 5% × ₹12.00 Cr = ₹0.60 Cr Overall Materiality (with PM = 75% × ₹0.60 Cr = ₹0.45 Cr and CTT = ₹0.03 Cr).',
      hints: {
        level1: 'Check Section 1 of EX-04 for Draft PBT and the firm percentage.',
        level2: 'Overall Materiality = 5% × Draft PBT.',
        level3: '0.05 × ₹12.00 Cr = ₹0.60 Cr.',
      },
    },
    {
      id: 'sa200-calc-02',
      stage: 'testing',
      title: 'Required Specific Doubtful-Debt Provision on Unconfirmed Debtors',
      prompt:
        'Cross-check EX-02 (Debtor Sub-Ledger), EX-03 (Confirmations & April Bank Realisation), and EX-04 (Receivables Provision Policy Clause 3.4) to determine which debtor triggers a specific provision and calculate the required provision amount.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 2.7,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      solutionSteps:
        'In EX-03, D-101 Surya Heavy Assemblies (₹5.40 Cr closing balance, Nil collateral) exhibits both an unconfirmed/disputed reply (₹1.40 Cr dispute + Pune plant cash freeze) AND ₹1.80 Cr dishonoured April cheques (“Funds Insufficient”). Under EX-04 Clause 3.4, a minimum 50% specific provision is mandatory: 50% × ₹5.40 Cr = ₹2.70 Cr (vs. ₹0.00 Cr booked in EX-02). D-105’s ₹0.15 Cr difference is a verified 02 Apr GRN timing item requiring zero provision.',
      hints: {
        level1: 'Inspect EX-03 row by row for cheque dishonour, dispute notice, and collateral.',
        level2: 'Apply EX-04 Clause 3.4 (50% specific provision) to the qualifying unsecured customer balance in EX-02.',
        level3: '50% × ₹5.40 Cr (D-101 Surya Heavy Assemblies) = ₹2.70 Cr.',
      },
    },
    {
      id: 'sa200-calc-03',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax (After Specific Debtor Provision)',
      prompt:
        'Using Draft PBT from EX-04 and the specific doubtful-debt provision computed above, calculate TechNova’s Adjusted Profit Before Tax for FY 2025–26.',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places.',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 9.3,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      solutionSteps:
        'Draft PBT (₹12.00 Cr) − Unprovided Specific Doubtful Provision on D-101 (₹2.70 Cr) = ₹9.30 Cr Adjusted PBT (a 22.5% reduction in pre-tax profit, representing 4.5× Overall Materiality of ₹0.60 Cr).',
      hints: {
        level1: 'Deduct the newly identified doubtful-debt expense from Draft PBT in EX-04.',
        level2: 'Adjusted PBT = Draft PBT − Required D-101 Provision.',
        level3: '₹12.00 Cr − ₹2.70 Cr = ₹9.30 Cr.',
      },
    },
  ],

  decisions: [
    {
      id: 'sa200-dec-01',
      stage: 'risk-materiality',
      title: 'Identifying Genuine Inherent Limitations of an Audit (SA 200)',
      context:
        'Before replying to MD Gokhale’s demand for a “100% Accuracy & Zero-Fraud Certificate” (EX-01), separate the true structural inherent limitations under SA 200 from common exam distractors.',
      prompt:
        'Which set accurately identifies the three categories of inherent limitations of an audit under SA 200?',
      options: [
        {
          id: 'opt-a',
          text: 'Nature of financial reporting (management estimates and judgments); nature of audit procedures (selective sampling giving persuasive, not conclusive, evidence); and timely reporting at reasonable cost (plus possible collusion).',
        },
        {
          id: 'opt-b',
          text: 'Routine staff data-entry typos during monthly voucher posting; general macroeconomic downturns and industry price wars; and audit fee budgets agreed below normal firm billing rates during competitive tender negotiations.',
        },
        {
          id: 'opt-c',
          text: 'Nature of financial reporting accounting estimates; routine clerical carelessness during quarter-end closing entries; and unexpected market price volatility reducing recoverable asset valuations after the balance sheet date.',
        },
        {
          id: 'opt-d',
          text: 'Auditor’s lack of statutory power to seek explanations from staff; client refusal to grant read-only access to the trial balance; and absence of direct balance confirmation procedures under Indian Auditing Standards.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa200-ex-01', 'sa200-ex-04'],
      weight: 1,
      standardReference: 'SA 200 (Reasonable Assurance & Inherent Limitations)',
      debriefExplanation:
        'Under SA 200, inherent limitations arise from: (1) the nature of financial reporting (subjective estimates/judgments), (2) the nature of audit procedures (practical/legal limits and selective testing giving persuasive, not conclusive, evidence, including sophisticated fraud/collusion concealment), and (3) timeliness vs. cost of conducting an audit. Routine staff errors and economic downturns are distractors—not SA 200 inherent limitations.',
      hints: {
        level1: 'Filter out items like "routine clerical typos" or "macroeconomic downturns"—those are business/control errors, not structural audit limitations.',
        level2: 'Recall the three SA 200 pillars: Financial Reporting Nature, Audit Procedures Nature (persuasive evidence/collusion), and Timeliness & Cost balance.',
        level3: 'Choose Option A covering reporting estimates, selective sampling/persuasive evidence, and timeliness-cost/collusion.',
      },
    },
    {
      id: 'sa200-dec-02',
      stage: 'testing',
      title: 'Evaluating Confirmation & Subsequent Collection Evidence (D-101 vs. D-105)',
      context:
        'You have examined Trade Receivables (EX-02), External Confirmations & April Bank Clearing (EX-03), and Clause 3.4 Provision Policy (EX-04).',
      prompt:
        'Which audit evaluation accurately interprets the evidence across D-101 Surya Heavy Assemblies and D-105 Orion Metalworks?',
      options: [
        {
          id: 'opt-a',
          text: 'D-105’s ₹0.15 Cr gap is a valid goods-in-transit timing item verified by the 02 Apr GRN (no provision); D-101 shows a confirmation dispute, liquidity freeze, and ₹1.80 Cr bounced April cheques, requiring a ₹2.70 Cr provision (> ₹0.60 Cr OM).',
        },
        {
          id: 'opt-b',
          text: 'Both D-101 and D-105 represent temporary April clearing delays because long-standing industrial customers routinely batch payments across quarter-end, so retaining ₹0.00 Cr doubtful-debt provision across the receivables book stays proper.',
        },
        {
          id: 'opt-c',
          text: 'Only D-105 requires an immediate ₹0.15 Cr bad-debt write-off because the buyer confirmed ₹2.85 Cr instead of ₹3.00 Cr, while D-101 remains ₹0.00 Cr provisioned under management’s 180-day loyalty extension without further adjustments.',
        },
        {
          id: 'opt-d',
          text: 'Record an immediate 100% write-off covering all ₹5.40 Cr due from D-101 plus ₹0.15 Cr on D-105 before closing the audit, overriding EX-04 Clause 3.4’s 50% policy benchmark and ignoring the 02 Apr GRN dispatch proof for Orion Metalworks.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      weight: 1.5,
      standardReference: 'SA 200 (Skepticism), SA 500, SA 505 & SA 540',
      debriefExplanation:
        'Cross-checking EX-02 and EX-03 reveals a critical divergence: D-105’s ₹0.15 Cr difference is cleanly reconciled to goods dispatched 30 March and received 02 April (GRN-412), whereas 20-year debtor D-101 exhibits severe new impairment indicators (unconfirmed balance, ₹1.40 Cr quality dispute, Pune plant freeze, and ₹1.80 Cr bounced April cheques), triggering a material ₹2.70 Cr provision under EX-04 Clause 3.4.',
      hints: {
        level1: 'Compare the confirmation remarks in EX-03 for D-101 vs. D-105 carefully.',
        level2: 'An in-transit invoice verified by GRN-412 is not a bad debt, whereas dishonoured cheques + liquidity freeze + quality dispute trigger Clause 3.4 (50%).',
        level3: 'Select the option treating D-105 (₹0.15 Cr) as a clean timing difference and D-101 as requiring a ₹2.70 Cr provision (> ₹0.60 Cr OM).',
      },
    },
    {
      id: 'sa200-dec-03',
      stage: 'confrontation',
      title: 'Managing Director’s Fee Offer for a “100% Accuracy Certificate”',
      context:
        'In the audit close call, MD Vikramaditya Gokhale pushes again on his email proposal (EX-01), offering ₹1.50 Lakhs extra fee for an absolute guarantee.',
      dialogue: [
        {
          speaker: 'Vikramaditya Gokhale',
          role: 'Managing Director, TechNova Precision Ltd.',
          statement:
            'Look, the Board wants certainty—not textbook caveats like “reasonable assurance”. We will pay an extra ₹1.50 Lakh fee addendum today if your certificate states that our accounts are 100% accurate and completely free from fraud or error.',
        },
      ],
      prompt: 'How must the engagement team respond to the Managing Director’s proposal?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline the 100% Accuracy Certificate regardless of extra fee: under SA 200, inherent limitations prevent obtaining absolute assurance, and certifying 100% accuracy violates Auditing Standards and misleads statement users.',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹1.50 Lakh fee addendum and issue the 100% Accuracy Certificate provided TechNova’s Board executes a formal legal indemnity protecting the engagement partner and firm against any third-party liability claims.',
        },
        {
          id: 'opt-c',
          text: 'Issue a 100% Accuracy Certificate restricted strictly to FY 2025–26 Revenue (₹140.00 Cr) while carving out Trade Receivables (₹24.00 Cr) so the Board receives absolute certainty on top-line sales figures.',
        },
        {
          id: 'opt-d',
          text: 'Approve the request by rewording “reasonable assurance” as “100% assurance subject to materiality” and deploying the extra ₹1.50 Lakh fee to vouch every sales invoice listed in the annual revenue register.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa200-ex-01', 'sa200-ex-04'],
      weight: 1,
      standardReference: 'SA 200 (Reasonable Assurance vs. Absolute Assurance)',
      debriefExplanation:
        'Under SA 200, an audit never provides absolute (100%) assurance—not even for higher fees or extended sampling—because estimates, judgment, persuasive evidence limits, and potential collusion cannot be eliminated. An indemnity or hybrid wording cannot validate a false assurance level.',
      hints: {
        level1: 'Can additional audit fees or client indemnities turn reasonable assurance into absolute assurance?',
        level2: 'Recall SA 200: Inherent limitations mean the auditor is never an insurer or guarantor of 100% accuracy.',
        level3: 'Refuse the 100% Accuracy Certificate regardless of extra fees and uphold SA 200 Reasonable Assurance.',
      },
    },
    {
      id: 'sa200-dec-04',
      stage: 'confrontation',
      title: 'MD Pushback Against Questioning a 20-Year Trusted Customer (D-101)',
      context:
        'When confronted with the April bank returns and confirmation response in EX-03, MD Gokhale dismisses them and asks you to drop the ₹2.70 Cr provision.',
      dialogue: [
        {
          speaker: 'Vikramaditya Gokhale',
          role: 'Managing Director, TechNova Precision Ltd.',
          statement:
            'Surya Heavy Assemblies has been family-level partners with us for 20 years! Sure, two cheques bounced last week, and they queried a February batch, but I personally spoke to their director and he promised to pay. Drop the ₹2.70 Cr provision—trust my word!',
        },
      ],
      prompt: 'What does SA 200 Professional Skepticism mandate in response to MD Gokhale?',
      options: [
        {
          id: 'opt-a',
          text: 'Uphold SA 200 Professional Skepticism: a 20-year history and uncorroborated oral promise never override dishonoured cheques and a dispute reply. Require booking the ₹2.70 Cr provision (PBT ₹9.30 Cr) or modify the opinion under SA 705.',
        },
        {
          id: 'opt-b',
          text: 'Defer to MD Gokhale’s 20-year commercial judgment because preserving management trust and avoiding friction with a legacy buyer overrides external confirmation disputes when the customer promises future settlement.',
        },
        {
          id: 'opt-c',
          text: 'Leave Trade Receivables at ₹24.00 Cr with ₹0.00 Cr provision to avoid reducing Draft PBT below ₹12.00 Cr, and place a brief reassuring paragraph inside Key Audit Matters noting Surya’s long-standing relationship.',
        },
        {
          id: 'opt-d',
          text: 'Adjust only the ₹0.15 Cr Orion Metalworks timing gap in FY 2025–26 accounts and waive any provision on D-101 in exchange for a signed management representation letter confirming full recoverability under SA 580.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['sa200-ex-01', 'sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      weight: 1.5,
      standardReference: 'SA 200 (Professional Skepticism), SA 500 & SA 705',
      debriefExplanation:
        'SA 200 specifically warns auditors against relying on past experience of management’s or counterparties’ honesty when current evidence contradicts it. Uncorroborated oral assurances (or SA 580 representations alone) cannot override dishonoured cheques (₹1.80 Cr) and a formal dispute/cash-freeze reply (EX-03). Since ₹2.70 Cr exceeds Overall Materiality (₹0.60 Cr) by 4.5×, refusing adjustment mandates an SA 705 modification.',
      hints: {
        level1: 'Does SA 200 allow a 20-year track record or oral phone promise to override bounced cheques and an unconfirmed balance?',
        level2: 'Check whether written/oral representations substitute for sufficient appropriate audit evidence when contrary evidence exists.',
        level3: 'Uphold SA 200 skepticism: require the ₹2.70 Cr provision per Clause 3.4 (PBT ₹9.30 Cr), or modify the opinion under SA 705.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select customer confirmation items from TechNova’s ₹24.00 Cr Trade Receivables file to inspect raw third-party confirmation & April bank clearing results, then document structured findings.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 'sa200-smp-01',
        referenceCode: 'D-101',
        area: 'Trade Debtors',
        description: 'Surya Heavy Assemblies Pvt. Ltd. — Direct Confirmation & Realisation',
        recordedAmountLabel: '₹5.40 Cr (₹0.00 Cr Prov.)',
        vouchingResult:
          'EXCEPTION: Confirmation (20 Apr 2026) returned UNCONFIRMED / DISPUTED citing Pune plant liquidity freeze and ₹1.40 Cr Feb 2026 tolerance dispute. Both April cheques (₹1.80 Cr) DISHONOURED “Funds Insufficient” on 18 Apr 2026; collateral = Nil. Triggers Clause 3.4 (50% provision = ₹2.70 Cr vs. ₹0.60 Cr OM).',
        linkedExhibitId: 'sa200-ex-03',
        hasException: true,
      },
      {
        id: 'sa200-smp-02',
        referenceCode: 'D-102',
        area: 'Trade Debtors',
        description: 'Meghdoot Industrial Controls — Direct Confirmation & NEFT Realisation',
        recordedAmountLabel: '₹6.80 Cr',
        vouchingResult:
          'Direct confirmation matches ₹6.80 Cr identically; ₹4.10 Cr settled by NEFT on 12 Apr 2026. Zero exception.',
        linkedExhibitId: 'sa200-ex-03',
        hasException: false,
      },
      {
        id: 'sa200-smp-03',
        referenceCode: 'D-103',
        area: 'Trade Debtors',
        description: 'Narmada Logistics Systems — Direct Confirmation & Realisation',
        recordedAmountLabel: '₹4.60 Cr',
        vouchingResult:
          'Direct confirmation matches ₹4.60 Cr; ₹3.20 Cr cleared on 14 Apr 2026. Zero exception.',
        linkedExhibitId: 'sa200-ex-03',
        hasException: false,
      },
      {
        id: 'sa200-smp-04',
        referenceCode: 'D-105',
        area: 'Trade Debtors (Timing Check)',
        description: 'Orion Metalworks Pvt. Ltd. — Confirmation Variance Check (₹2.85 Cr vs ₹3.00 Cr)',
        recordedAmountLabel: '₹3.00 Cr',
        vouchingResult:
          'Verified ₹0.15 Cr variance relates to INV-892 dispatched 30 Mar 2026 and received at buyer dock on 02 Apr 2026 (GRN-412 inspected); ₹1.50 Cr cleared cleanly on 15 Apr 2026. Valid timing difference; zero misstatement.',
        linkedExhibitId: 'sa200-ex-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'sa200-fnd-01',
        title: 'Finding 1 — Impermissible “100% Accuracy & Fraud-Free Certificate” Demand',
        prompt:
          'Document why TechNova’s request in EX-01 must be declined under SA 200.',
        conditionPlaceholder: 'State MD’s certificate & extra fee offer from EX-01...',
        criteriaPlaceholder: 'Cite SA 200 Reasonable Assurance & 3 Inherent Limitations...',
        effectPlaceholder: 'State impact on engagement terms and formal written reply...',
        modelCondition:
          'MD Vikramaditya Gokhale requested a “100% Accuracy & Zero-Fraud Certificate” covering ₹140.00 Cr revenue and ₹24.00 Cr debtors in exchange for an extra ₹1.50 Lakh fee addendum (EX-01).',
        modelCriteria:
          'Under SA 200, an audit provides reasonable (high, not absolute) assurance because of inherent limitations: management estimates/judgment, persuasive rather than conclusive sampling evidence, and timeliness/cost plus possible fraud collusion.',
        modelEffect:
          'Decline the 100% certificate and extra-fee condition formally in writing to prevent misleading the Board regarding statutory audit scope.',
      },
      {
        id: 'sa200-fnd-02',
        title: 'Finding 2 — Trade Receivables Confirmation & Subsequent Collection Review',
        prompt:
          'Document any material misstatement identified by cross-checking EX-01, EX-02, EX-03, and EX-04 Clause 3.4.',
        conditionPlaceholder: 'State the ledger position vs. confirmation & April bank clearing evidence...',
        criteriaPlaceholder: 'Cite the relevant Auditing Standard and Credit Policy clause...',
        effectPlaceholder: 'Quantify any required adjustment and financial statement impact...',
        modelCondition:
          'EX-01/EX-02 present D-101 Surya Heavy Assemblies (₹5.40 Cr) as a 20-year zero-provision account, whereas EX-03 reveals a ₹1.40 Cr dispute, Pune plant liquidity freeze, Nil collateral, and ₹1.80 Cr dishonoured April cheques.',
        modelCriteria:
          'SA 200 Professional Skepticism requires questioning contradictory evidence regardless of past relationship tenure; EX-04 Clause 3.4 mandates a minimum 50% specific doubtful-debt provision.',
        modelEffect:
          'Unprovided exposure = ₹2.70 Cr (4.5× Overall Materiality of ₹0.60 Cr), lowering Draft PBT from ₹12.00 Cr to ₹9.30 Cr; requires booking adjustment or modifying the opinion under SA 705.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'sa200-wq-01',
      title: 'Formal Client Reply to Managing Director on Reasonable Assurance & Professional Skepticism',
      prompt:
        'Draft a professional reply from the Engagement Team to Managing Director Vikramaditya Gokhale (TechNova Precision Ltd.) addressing BOTH issues raised in EX-01: (1) explaining why an independent statutory audit under SA 200 provides Reasonable Assurance rather than a “100% Accuracy & Fraud-Free Certificate” (identifying the three categories of inherent limitations), and (2) responding to his request to waive external confirmations and provision testing on the 20-year customer (D-101) based on your cross-exhibit audit evidence and company credit policy.',
      guidanceNote:
        'Address both issues diplomatically yet firmly: cite SA 200 Reasonable Assurance, list the 3 genuine inherent limitations, address the fee addendum, and support your debtor conclusion with exact facts from EX-03 and EX-04 Clause 3.4.',
      recommendedWords: '180–270 words',
      minWordCount: 125,
      modelAnswer: [
        'Dear Mr. Gokhale,',
        'Subject: FY 2025–26 Statutory Audit — Scope of Reasonable Assurance & Trade Receivables Review (SA 200)',
        'Thank you for your email of 21 April 2026. Respectfully, we are unable to issue a “100% Accuracy & Zero-Fraud Certificate” or accept the ₹1.50 Lakh fee addendum for absolute assurance. Under Standard on Auditing (SA) 200, an independent audit is designed to obtain reasonable assurance—a high, but not absolute, level of assurance—that the financial statements as a whole are free from material misstatement due to fraud or error.',
        'Absolute certainty cannot be given regardless of audit fees due to three inherent limitations recognised under SA 200: (1) the nature of financial reporting, which relies on management estimates and judgment; (2) the nature of audit procedures, which rely on selective testing and yield persuasive rather than conclusive evidence (and cannot infallibly uncover sophisticated collusion); and (3) the need to complete reporting within a reasonable timeframe and cost.',
        'Regarding Surya Heavy Assemblies Pvt. Ltd. (₹5.40 Crore), SA 200 requires us to maintain professional skepticism—a questioning mind that critically assesses current-year audit evidence regardless of a customer’s 20-year track record or oral assurances. Our direct confirmation (EX-03) reflects an unconfirmed balance with a Pune plant liquidity freeze and a ₹1.40 Crore quality dispute, while ₹1.80 Crore of April 2026 cheques dishonoured due to insufficient funds. Under TechNova’s own Credit Policy (Clause 3.4, 50% rate on unsecured disputed/dishonoured accounts), a specific provision of ₹2.70 Crore is required (exceeding Overall Materiality of ₹0.60 Crore and adjusting Draft PBT from ₹12.00 Crore to ₹9.30 Crore). Kindly arrange for this adjustment prior to sign-off.',
        'Yours sincerely, Engagement Team — Deshmukh & Associates',
      ],
      keyTerms: [
        { term: 'reasonable assurance', aliases: ['not absolute assurance'], rubricPointId: 'sa200-r1', minOccurrences: 1 },
        { term: 'inherent limitations', aliases: ['persuasive'], rubricPointId: 'sa200-r2', minOccurrences: 1 },
        { term: 'SA 200', rubricPointId: 'sa200-r3', minOccurrences: 1 },
        { term: 'professional skepticism', aliases: ['questioning mind'], rubricPointId: 'sa200-r3', minOccurrences: 1 },
        { term: '2.70', aliases: ['2.70 Crore', '2.70 Cr'], rubricPointId: 'sa200-r4', minOccurrences: 1 },
        { term: '9.30', aliases: ['9.30 Crore', '9.30 Cr'], rubricPointId: 'sa200-r4', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'sa200-r1',
          criterion: 'Reasonable vs. Absolute Assurance & Fee Refusal',
          detail:
            'Clearly rejects the 100% Accuracy Certificate and ₹1.50L fee addendum, explaining SA 200 reasonable assurance.',
          maxPoints: 6,
        },
        {
          id: 'sa200-r2',
          criterion: 'Three Genuine Inherent Limitations of an Audit',
          detail:
            'Explains reporting estimates/judgment, audit procedures/persuasive evidence (including collusion), and timeliness/cost balance.',
          maxPoints: 7,
        },
        {
          id: 'sa200-r3',
          criterion: 'SA 200 Professional Skepticism on 20-Year Legacy Debtor',
          detail:
            'Explains why a 20-year relationship and oral assurances do not waive current audit evidence when contrary facts appear.',
          maxPoints: 6,
        },
        {
          id: 'sa200-r4',
          criterion: 'Exact EX-03 Evidence & ₹2.70 Cr Provision Impact (PBT ₹9.30 Cr)',
          detail:
            'Cites the ₹1.40 Cr confirmation dispute / liquidity freeze, ₹1.80 Cr bounced cheques, Clause 3.4 (50%), and ₹2.70 Cr impact (PBT ₹12.00 → ₹9.30 Cr).',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Split your letter into two clear sections matching MD Gokhale’s two emails points: Certificate Demand and Surya Heavy Assemblies.',
        level2:
          'State SA 200 Reasonable Assurance + 3 Inherent Limitations first, then cite EX-03 confirmation dispute + ₹1.80 Cr cheque bounce -> ₹2.70 Cr provision.',
        level3:
          'Key numbers to include: Overall Materiality ₹0.60 Cr, D-101 ₹5.40 Cr × 50% = ₹2.70 Cr provision, Adjusted PBT = ₹9.30 Cr (declining the ₹1.50L fee addendum).',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'sa200-iss-01',
      title: 'Reasonable Assurance vs. 100% Guarantee & Three Genuine Inherent Limitations',
      summary:
        'Rejected MD Gokhale’s demand for a “100% Accuracy & Zero-Fraud Certificate” (and ₹1.50L fee addendum) by separating the three true SA 200 inherent limitations from staff-typo and market-downturn distractors.',
      provingExhibitIds: ['sa200-ex-01', 'sa200-ex-04'],
      standardReference: 'SA 200 (Reasonable Assurance & Inherent Limitations)',
      detectionDecisionIds: ['sa200-dec-01', 'sa200-dec-03'],
    },
    {
      id: 'sa200-iss-02',
      title: 'Cross-Exhibit Twist — 20-Year Debtor D-101 Warning Signs (₹2.70 Cr Provision)',
      summary:
        'Cross-checked EX-02 (Surya ₹5.40 Cr carrying ₹0.00 Cr provision on “loyalty terms”) against EX-03 (disputed ₹1.40 Cr confirmation, plant liquidity freeze, ₹1.80 Cr bounced April cheques) and EX-04 Clause 3.4 (50% policy) to quantify ₹2.70 Cr omitted provision (reducing PBT from ₹12.00 Cr to ₹9.30 Cr).',
      provingExhibitIds: ['sa200-ex-01', 'sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      standardReference: 'SA 200 (Professional Skepticism), SA 500, SA 505 & SA 705',
      detectionCalculationIds: ['sa200-calc-02', 'sa200-calc-03'],
      detectionDecisionIds: ['sa200-dec-02', 'sa200-dec-04'],
      detectionRequiredExhibitIds: ['sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
    },
    {
      id: 'sa200-iss-03',
      title: 'Materiality Application & Valid Timing Difference Separation (D-105)',
      summary:
        'Computed Overall Materiality of ₹0.60 Cr (5% of ₹12.00 Cr Draft PBT) and correctly distinguished D-105 Orion Metalworks’ ₹0.15 Cr goods-in-transit timing item (02 Apr GRN) from D-101’s material impairment.',
      provingExhibitIds: ['sa200-ex-02', 'sa200-ex-03', 'sa200-ex-04'],
      standardReference: 'SA 320 (Materiality) & SA 505 (Confirmations)',
      detectionCalculationIds: ['sa200-calc-01'],
      detectionDecisionIds: ['sa200-dec-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 'sa200-fu-01',
      question:
        'Distinguish between “Reasonable Assurance” and “Absolute Assurance” under SA 200, and explain the three primary sources of inherent limitations of an audit.',
      standardReference: 'SA 200 (Overall Objectives & Inherent Limitations)',
      suggestedAnswer:
        'Reasonable assurance is a high, but not absolute, level of assurance that financial statements as a whole are free from material misstatement due to fraud or error. Absolute assurance cannot be achieved because of: (1) Nature of financial reporting (subjective management estimates and judgments); (2) Nature of audit procedures (selective testing yields persuasive rather than conclusive evidence, plus legal limits and potential collusion/fraud concealment); and (3) Timeliness and cost balance in financial reporting.',
    },
    {
      id: 'sa200-fu-02',
      question:
        'Define “Professional Skepticism” under SA 200. Can an auditor waive external confirmation or specific doubtful-debt testing on a debtor solely because the customer and Managing Director have a spotless 20-year history?',
      standardReference: 'SA 200 (Professional Skepticism) & SA 500',
      suggestedAnswer:
        'Professional skepticism is an attitude that includes a questioning mind, being alert to conditions indicating possible misstatement due to error or fraud, and a critical assessment of audit evidence. SA 200 clearly establishes that a belief in management’s honesty and past integrity (or a customer’s 20-year track record) does NOT relieve the auditor of the need to maintain professional skepticism or allow reliance on uncorroborated oral assurances when objective evidence shows cheque dishonour or confirmation disputes.',
    },
    {
      id: 'sa200-fu-03',
      question:
        'How does an auditor apply Professional Judgment when external confirmation (SA 505) returns a ₹0.15 Cr discrepancy on one customer versus a ₹5.40 Cr disputed/dishonoured balance on another?',
      standardReference: 'SA 200 (Professional Judgment), SA 320 & SA 505',
      suggestedAnswer:
        'Under SA 200 and SA 505, every confirmation exception must be investigated to separate harmless timing differences from genuine misstatements. For D-105 (₹0.15 Cr), inspecting the 02 April GRN proves the dispatch was valid goods-in-transit at 31 March—requiring no adjustment. For D-101 (₹5.40 Cr), dishonoured post-year-end cheques and a plant cash freeze trigger a ₹2.70 Cr provision (> ₹0.60 Cr OM), requiring adjustment or opinion modification under SA 705.',
    },
  ],
};
