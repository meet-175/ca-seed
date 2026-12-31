import type { FinalCaseDefinition } from './types';

export const SA720_GLOSSY_ANNUAL_REPORT_CASE: FinalCaseDefinition = {
  id: 'sa720-glossy-annual-report',
  clientId: 'ca-final-sa720',
  caseCode: 'FIN-SA720-GAR',
  title: 'SA 720 — The Glossy Annual Report',
  subtitle:
    'Other Information Inconsistencies, Audit Knowledge Fact-Checks, Non-GAAP/Unit Traps & Post-Date Review',
  auditType: 'SA 720 (Revised) — The Auditor’s Responsibilities Relating to Other Information',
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
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'LSE/MSE Listed Enterprise Tech & Manufacturing Group · ₹333.30 Cr Audited Revenue · (₹10.00 Cr) Net Loss · Bengaluru',
    roleTitle: 'Engagement Manager (Annual Report Quality & SA 720 Sign-Off Desk)',
    reportingPeriod: 'FY 2025–26 (Report Signing Target: 15 May 2026; Final Print: 15 June 2026)',
    applicableStandards: [
      'SA 720 (Revised) (¶10 Post-Report Timing, ¶14 Material Inconsistency, ¶15 Material Misstatement of Fact, ¶16–19 Resolution Actions, ¶21–22 Reporting Section)',
      'SA 501 (Audit Evidence — Litigation & Claims Confirmation)',
      'SA 250 (Consideration of Laws and Regulations in an Audit of Financial Statements)',
      'SA 560 (Subsequent Events — Facts Becoming Known After Report Date)',
      'Ind AS 1 / Ind AS 37 (Presentation & Contingent Liabilities)',
    ],
    background: [
      'Fieldwork on the Ind AS Financial Statements of Vindhya Tech Ltd. for FY 2025–26 has concluded. Audited Revenue stands at ₹333.30 Cr (+1.2% YoY over FY25’s ₹329.35 Cr), Audited GAAP EBITDA is ₹22.00 Cr, and Audited Net Loss is (₹10.00 Cr) — a sharp reversal from FY 2024–25’s ₹20.00 Cr Net Profit.',
      'Ahead of the 15 May 2026 Board signing deadline, CFO Ananya Rao and the corporate communications agency circulated the printer’s proof of the glossy 20-page (condensed from 100-page) Annual Report alongside a late MD&A KPI revision, noting that marketing finalized the copy and the commercial print run is already queued.',
      'Your file includes the signed Audited Financial Statements extract, the Annual Report proofs, the late MD&A insert, litigation and regulatory notices gathered during SA 501/SA 250 fieldwork, CFO emails, and routine tax/sustainability compliance schedules.',
      'Inspect every document side by side, reconcile all reported and derived figures against the audited trial balance, log formal Condition / Criteria / Effect findings, withstand two rounds of management pushback over printing deadlines and post-report delivery, and draft both a formal TCWG Findings Letter and the SA 720 "Other Information" audit report section.',
    ],
    objectives: [
      'Identify every material inconsistency between narrative/tabular Annual Report claims and the Audited Financial Statements under SA 720 ¶14.',
      'Identify material misstatements of fact in non-financial governance and compliance assertions using audit knowledge obtained under SA 501 and SA 250 (SA 720 ¶15).',
      'Reconcile every metric, unit label, and Non-GAAP performance measure across the Annual Report proof and late MD&A insert against primary Audited Financial Statement schedules.',
      'Enforce SA 720 ¶16–19 resolution duties against printing-press delays and commit to mandatory SA 720 ¶10 post-May 15 reading of final Other Information.',
    ],
    financialSnapshot: [
      {
        label: 'Audited Revenue (Ind AS)',
        value: '₹333.30 Cr',
        sublabel: 'FY25: ₹329.35 Cr (+1.20% YoY)',
      },
      {
        label: 'Audited Net Profit / (Loss)',
        value: '(₹10.00 Cr)',
        sublabel: 'Down from ₹20.00 Cr FY25 Profit',
      },
      {
        label: 'Audited GAAP EBITDA',
        value: '₹22.00 Cr',
        sublabel: 'OM = ₹1.50 Cr (Benchmark)',
      },
      {
        label: 'Target Print / AGM',
        value: '15 May / 15 Jun',
        sublabel: 'Draft Proof vs Final Bound Print',
      },
    ],
    partnerMemo:
      'Engagement Partner: "Investors often read only the Chairman’s Letter, glossy KPI highlights, and MD&A before trading. Verify every number, unit column, non-GAAP bridge, and compliance claim against our audited file—and never treat 15 May signing as an excuse to ignore a 15 June final print."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Signed Audited Financial Statements Extract — Vindhya Tech Ltd. (FY 2025–26)',
      category: 'Audited Financial Statements',
      date: '14 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the immutable Ind AS audited baseline: Revenue = ₹333.30 Cr (+1.20% vs FY25 ₹329.35 Cr), GAAP EBITDA = ₹22.00 Cr, Audited Net Loss = (₹10.00 Cr) down from ₹20.00 Cr profit, Note 18 R&D Outlay = ₹1,850.00 Lakhs (₹18.50 Cr = 5.55% of revenue), and Note 28 contingent disclosures.',
      summary:
        'Audited Statement of Profit & Loss and key statutory footnote disclosures for FY 2025–26 (and FY 2024–25 comparative).',
      unitNote: 'Main Statement in ₹ Crore (unless explicitly marked in ₹ Lakhs). Planning Overall Materiality = ₹1.50 Cr.',
      columns: [
        { key: 'caption', label: 'Audited Line Item / Footnote', type: 'text' },
        { key: 'fy26Cr', label: 'FY 2025–26 Audited (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy25Cr', label: 'FY 2024–25 Audited (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'noteRef', label: 'Notes & Audit Verification', type: 'text' },
      ],
      rows: [
        {
          caption: 'Revenue from Operations',
          fy26Cr: 333.3,
          fy25Cr: 329.35,
          noteRef: '+1.20% YoY growth; all Ind AS 115 cut-off vouched',
        },
        {
          caption: 'GAAP Operating Profit Before D&A (EBITDA)',
          fy26Cr: 22.0,
          fy25Cr: 44.5,
          noteRef: 'Revenue ₹333.30 Cr less Operating Expenses ₹311.30 Cr',
        },
        {
          caption: 'Less: Depreciation & Amortization',
          fy26Cr: 14.0,
          fy25Cr: 13.0,
          noteRef: 'Schedule II / Ind AS 16 verified',
        },
        {
          caption: 'Less: Finance Costs & Recurring Severance / Write-Down',
          fy26Cr: 18.0,
          fy25Cr: 11.5,
          noteRef: 'Finance ₹6.00 Cr + Plant Severance & Write-Down ₹12.00 Cr',
        },
        {
          caption: 'Audited Net Profit / (Loss) After Tax',
          fy26Cr: -10.0,
          fy25Cr: 20.0,
          noteRef: 'Net Loss of (₹10.00 Cr) vs ₹20.00 Cr FY25 Net Profit',
        },
        {
          caption: 'Note 18 — R&D & Cloud Platform Expenditure',
          fy26Cr: 18.5,
          fy25Cr: 16.2,
          noteRef: 'Disclosed in Note 18 as ₹1,850.00 Lakhs (= ₹18.50 Cr, 5.55% of Revenue)',
        },
      ],
      footnote:
        'Note 28 (Contingent Liabilities & Legal Matters): Properly discloses active High Court toxic-waste claim (₹50.00 Cr) and State Pollution Control Board penalty notice (₹4.20 Cr demand). Opinion on Financial Statements is Unmodified.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: '20-Page Glossy Annual Report Proof — Condensed Pages 1–20 Extract',
      category: 'Annual Report Proof (Other Information)',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Corporate Communications & Investor Relations — Vindhya Tech Ltd.',
      referenceNo: 'VTL-AR-PROOF-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains: (1) Page 4 Chairman’s Statement contradictory claims ("Revenue surged by 50% to ₹500 Crore" and "highest profit margins in corporate history") vs ₹333.30 Cr & (₹10.00 Cr) loss; (2) Page 12 R&D table printing ₹1,850.00 under a "₹ in Crore" header (100× Lakhs-to-Crore error vs Note 18’s ₹18.50 Cr); and (3) Page 17 MD&A false claims of "zero pending litigation" & "fully compliant with all environmental regulations".',
      summary:
        'Full narrative and tabular proof of the 20-page Annual Report (Chairman’s Statement, Financial Scorecard, and MD&A Governance sections).',
      sections: [
        {
          heading: 'Pages 1–5 — Letter from the Chairman (Extract, Page 4)',
          paragraphs: [
            '“Dear Shareholders, FY 2025–26 marked a watershed breakthrough in execution excellence. Driven by enterprise cloud contracts, Revenue surged by 50% to ₹500 Crore, delivering the highest profit margins in corporate history. As we broaden our product footprint, we expect steady expansion across global markets during FY 2026–27.”',
          ],
        },
        {
          heading: 'Pages 6–12 — Financial Highlights & Capital Allocation Scorecard (Extract, Page 12, ₹ in Crore)',
          paragraphs: [
            '• Table Header: Key Financial & Innovation Summary (All figures in ₹ Crore unless stated otherwise)',
            '• Total Revenue Reported: ₹333.30 Cr | Total R&D & Cloud Platform Outlay: ₹1,850.00 Cr (R&D Ratio: 5.55% of Revenue) | Plant Headcount Growth: +4.2%.',
            '• Narrative Note: “Our three domestic software and engineering campuses operated at normal staffing levels throughout the year without union stoppages.”',
          ],
        },
        {
          heading: 'Pages 13–20 — Management Discussion & Analysis: Governance & Compliance (Extract, Page 17)',
          paragraphs: [
            '“Vindhya Tech maintains best-in-class corporate governance across every plant. We have zero pending litigation against the company. We are fully compliant with all environmental regulations. Our three domestic software campuses operated at normal staffing levels throughout the year.”',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Late MD&A Revision — Page 19 Non-GAAP KPI Insert (Submitted 14 May 2026)',
      category: 'Late Other Information Revision',
      date: '14 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-03 against EX-01 reveals a hidden Non-GAAP distortion: CFO’s late Page 19 insert headlines "Normalized Core EBITDA = ₹68.00 Cr" (+₹46.00 Cr above GAAP EBITDA of ₹22.00 Cr) by adding back ₹12.00 Cr recurring plant severance PLUS ₹34.00 Cr of unbooked "Projected SaaS Contract Synergy" while omitting any reconciliation table to the (₹10.00 Cr) Audited Net Loss.',
      summary:
        'Last-minute MD&A table added on Page 19 by Investor Relations to highlight "Normalized Core EBITDA" in the glossy investor summary.',
      unitNote: 'Amounts in ₹ Crore. No quantitative bridge to Audited Net Loss (₹10.00 Cr) is printed on Page 19.',
      columns: [
        { key: 'metric', label: 'MD&A Non-GAAP Highlight Component', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'basisNote', label: 'Management Description in Revised Text', type: 'text' },
      ],
      rows: [
        {
          metric: 'GAAP Operating Profit Before D&A (EBITDA)',
          amountCr: 22.0,
          basisNote: 'Matches Audited FS P&L line (EX-01)',
        },
        {
          metric: 'Add-Back 1: Plant Restructuring & Severance Cost',
          amountCr: 12.0,
          basisNote: 'Excluded as "one-time" despite recurring annual headcount churn',
        },
        {
          metric: 'Add-Back 2: Projected Multi-Year SaaS Pipeline Synergy',
          amountCr: 34.0,
          basisNote: 'Forward estimate NOT recognized under Ind AS 115 in Audited FS',
        },
        {
          metric: 'Headline Print KPI: "Normalized Core EBITDA"',
          amountCr: 68.0,
          basisNote: 'Promoted above fold on Pg 19 without GAAP reconciliation',
        },
      ],
      footnote:
        'Editorial note from IR team: "Keep the Normalized Core EBITDA box at ₹68.00 Cr on Pg 19 without printing the -(₹10.00 Cr) net loss bridge beside it so retail investors focus on run-rate cash generation."',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Audit File Knowledge Dossier — SA 501 Litigation & SA 250 Regulatory Notices',
      category: 'Audit Evidence (SA 501 & SA 250)',
      date: '11 May 2026',
      kind: 'document',
      issuer: 'Fieldwork Audit File — Deshmukh & Associates, Chartered Accountants',
      referenceNo: 'DA-VTL-FILE-501-250',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the verified SA 501 (₹50.00 Cr High Court toxic-waste lawsuit confirmed by external counsel) and SA 250 (State Pollution Control Board show-cause & ₹4.20 Cr penalty notice) audit knowledge that directly proves Page 17 MD&A assertions ("zero pending litigation" and "fully compliant with all environmental regulations") are material misstatements of fact under SA 720 ¶15.',
      summary:
        'Summary of corroborated litigation confirmations (SA 501) and environmental regulatory orders (SA 250) in the FY 2025–26 audit file.',
      sections: [
        {
          heading: '1. SA 501 — External Legal Counsel Confirmation (Litigation & Claims)',
          paragraphs: [
            '• Active High Court Proceeding: Suit #ENV-882/2025 before the High Court of Karnataka alleging toxic chemical effluent discharge; plaintiff damages claimed = ₹50.00 Cr (properly disclosed in Audited FS Note 28, directly contradicting Page 17 MD&A claim of "zero pending litigation").',
          ],
        },
        {
          heading: '2. SA 250 — Statutory & Environmental Non-Compliance File',
          paragraphs: [
            '• Regulatory Show-Cause Order: Karnataka State Pollution Control Board issued Order #PCB-SC-2026-19 on 14 February 2026 citing effluent BOD violations at Unit II and imposing a ₹4.20 Cr statutory remediation & penalty notice (disclosed in Note 28, directly contradicting Page 17 MD&A claim of "fully compliant with all environmental regulations").',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — Printing Press Excuse & Post-May 15 Delivery Proposal',
      category: 'Management Correspondence',
      date: '14 May 2026',
      kind: 'email',
      subject: 'RE: Annual Report Print Deadline — Printing Press Locked & June 15 Schedule',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents CFO Ananya Rao’s two SA 720 evasions: (1) insisting auditors accept the flawed proof because the commercial printer already set the plates ("printing press excuse", violating SA 720 ¶16–19), and (2) proposing to hold back final printed Annual Report delivery until 15 June (after the 15 May audit report date) so auditors do not have to read it (violating SA 720 ¶10).',
      summary:
        'Correspondence from CFO Ananya Rao resisting Annual Report revisions and proposing a post-sign-off delivery workaround.',
      thread: [
        {
          id: 'em-720-1',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in> (CFO)',
          to: 'Engagement Partner <partner@deshmukh-ca.in>',
          timestamp: '14 May 2026, 17:10 IST',
          body: [
            'Dear Team,',
            '1. On the draft proof: The glossy 100-page report is already queued at our commercial printing press to meet shareholder mail-out timelines. Stopping the plates over marketing prose in the Chairman’s Statement or MD&A costs ₹18 Lakhs in re-printing fees—besides, your audit opinion covers only the Financial Statements, not marketing pages.',
            '2. Alternatively, if you refuse to sign unless we freeze printing, the Board proposes we sign your clean Ind AS Audit Report tomorrow (15 May 2026) and defer final assembly/delivery of the Annual Report until 15 June 2026. Once you’ve signed on 15 May, SA 720 reading duties are over anyway—correct?',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'FY 2025–26 Statutory TDS Quarterly Return (24Q/26Q) Certificate (Distractor)',
      category: 'Tax Compliance (Distractor)',
      date: '07 May 2026',
      kind: 'document',
      issuer: 'Payroll & Tax Operations — Vindhya Tech Ltd.',
      referenceNo: 'VTL-TDS-FY26-TRACES',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine TRACES TDS quarterly return verification (₹14.80 Cr deducted and deposited timely, zero defaults); irrelevant to SA 720 Other Information inconsistencies.',
      summary:
        'Confirmation of timely statutory TDS remittances across all four quarters of FY 2025–26.',
      sections: [
        {
          heading: '1. TRACES Compliance Verification',
          paragraphs: [
            'All Forms 24Q and 26Q filed prior to due dates; total tax deducted and deposited = ₹14.80 Cr with zero short-deduction or interest notices.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Bengaluru Campus Organic Waste Composting & Cafeteria Report (Distractor)',
      category: 'Campus Operations (Distractor)',
      date: '03 May 2026',
      kind: 'document',
      issuer: 'Workplace Sustainability Team — Vindhya Tech Ltd.',
      referenceNo: 'VTL-CAMP-SUST-26',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine internal cafeteria waste composting brochure (zero financial or legal-compliance contradiction); irrelevant distractor.',
      summary:
        'Operational summary of organic food-waste composting bins across Bengaluru tech campuses.',
      sections: [
        {
          heading: '1. Cafeteria Operations Note',
          paragraphs: [
            'Food waste composters processed 18.4 metric tonnes of kitchen waste into garden mulch across three campuses with zero statutory compliance issues.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-sa720-rev-overstatement',
      stage: 'risk-materiality',
      title: 'Chairman’s Statement Revenue Overstatement (EX-01 vs EX-02)',
      prompt:
        'Comparing the Chairman’s Statement claim in EX-02 Page 4 (“Revenue surged by 50% to ₹500 Crore”) against Audited Revenue in EX-01 (₹333.30 Cr), calculate the exact revenue overstatement (in ₹ Crore).',
      formatHint: 'Enter overstatement in ₹ Crore up to 2 decimal places (e.g., 166.70)',
      unitLabel: '₹ Crore Overstatement',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 166.7,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'Chairman’s Statement Revenue Claim (EX-02 Pg 4) = ₹500.00 Cr. Audited Revenue from Operations (EX-01) = ₹333.30 Cr (+1.20% YoY over FY25’s ₹329.35 Cr). Revenue Overstatement = ₹500.00 Cr − ₹333.30 Cr = ₹166.70 Cr.',
    },
    {
      id: 'calc-sa720-nongaap-gap',
      stage: 'testing',
      title: 'Unreconciled Non-GAAP Core EBITDA Inflation (EX-01 vs EX-03)',
      prompt:
        'Cross-checking EX-01 (Audited GAAP EBITDA of ₹22.00 Cr) against EX-03 Page 19 (MD&A headline "Normalized Core EBITDA of ₹68.00 Cr"), calculate the total Non-GAAP add-back inflation (in ₹ Crore) unsupported by GAAP EBITDA.',
      formatHint: 'Enter inflation amount in ₹ Crore up to 2 decimal places (e.g., 46.00)',
      unitLabel: '₹ Crore Non-GAAP Inflation',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 46.0,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Headline Non-GAAP Core EBITDA (EX-03 Pg 19) = ₹68.00 Cr. Audited GAAP EBITDA (EX-01) = ₹22.00 Cr. Unsupported Inflation = ₹68.00 Cr − ₹22.00 Cr = ₹46.00 Cr (comprising ₹12.00 Cr recurring severance add-back + ₹34.00 Cr unbooked SaaS pipeline synergy).',
    },
    {
      id: 'calc-sa720-unit-inflation',
      stage: 'testing',
      title: 'Lakhs-to-Crore Unit Mismatch on R&D Expenditure (EX-01 vs EX-02 Pg 12)',
      prompt:
        'Cross-checking EX-01 Note 18 (Audited R&D Outlay = ₹1,850.00 Lakhs = ₹18.50 Cr) against EX-02 Page 12 ("R&D Outlay: ₹1,850.00 Cr"), calculate the overstatement error (in ₹ Crore) caused by printing Lakhs under a Crore header.',
      formatHint: 'Enter overstatement error in ₹ Crore up to 2 decimal places (e.g., 1831.50)',
      unitLabel: '₹ Crore Unit Error',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1831.5,
      tolerance: 0.5,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'EX-02 Page 12 Financial Highlights table prints R&D & Cloud Platform Outlay as ₹1,850.00 Cr (mislabeling Note 18’s ₹1,850.00 Lakhs under a "₹ in Crore" column header). True Audited R&D Outlay (EX-01 Note 18) = ₹18.50 Cr (5.55% of ₹333.30 Cr revenue). Unit Overstatement = ₹1,850.00 Cr − ₹18.50 Cr = ₹1,831.50 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select each Annual Report / MD&A excerpt below to compare it against Audited Financial Statements and fieldwork dossiers, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-ar-chair',
        referenceCode: 'AR-PG4',
        area: 'Chairman’s Letter',
        description: '“Revenue surged by 50% to ₹500 Cr” & “highest profit margins in history”',
        recordedAmountLabel: 'Claimed ₹500 Cr / Record Profit',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-02 Pg 4 vs EX-01 Audited FS: Audited Revenue is ₹333.30 Cr (+1.20% YoY, not +50% / ₹500 Cr — overstated by ₹166.70 Cr) and bottom-line is an Audited Net Loss of (₹10.00 Cr), down from ₹20.00 Cr profit in FY25.',
      },
      {
        id: 'smp-ar-mda17',
        referenceCode: 'AR-PG17',
        area: 'MD&A Compliance',
        description: '“Zero pending litigation” & “Fully compliant with all environmental regulations”',
        recordedAmountLabel: 'SA 501 & SA 250 Cross-Check',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-02 Pg 17 vs EX-04 Audit File & EX-01 Note 28: SA 501 external legal counsel confirms active ₹50.00 Cr High Court toxic-waste lawsuit, and SA 250 file holds Karnataka Pollution Control Board Order #PCB-SC-2026-19 imposing a ₹4.20 Cr penalty notice.',
      },
      {
        id: 'smp-ar-unit12',
        referenceCode: 'AR-PG12',
        area: 'Capital Scorecard',
        description: 'Table Line: “Total R&D & Cloud Platform Outlay: ₹1,850.00 Cr”',
        recordedAmountLabel: 'Note 18 = ₹1,850 Lakhs (₹18.50 Cr)',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-02 Pg 12 vs EX-01 Note 18: Audited R&D outlay is ₹1,850.00 Lakhs (₹18.50 Cr = 5.55% of ₹333.30 Cr revenue). Printing 1,850.00 under a "₹ in Crore" column inflates R&D by ₹1,831.50 Cr (100× unit error) and contradicts total revenue.',
      },
      {
        id: 'smp-mda-nongaap',
        referenceCode: 'MD&A-PG19',
        area: 'Late MD&A Revision',
        description: 'Non-GAAP Headline: “Normalized Core EBITDA of ₹68.00 Cr”',
        recordedAmountLabel: 'GAAP EBITDA = ₹22.00 Cr',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-03 Pg 19 vs EX-01: Headline ₹68.00 Cr is ₹46.00 Cr above GAAP EBITDA (₹22.00 Cr) because it adds back ₹12.00 Cr recurring severance plus ₹34.00 Cr of unbooked "Projected SaaS Pipeline Synergy" while hiding any reconciliation to the (₹10.00 Cr) Audited Net Loss.',
      },
      {
        id: 'smp-ar-staff',
        referenceCode: 'AR-PG18',
        area: 'HR Operations',
        description: '“Three domestic campuses operated at normal staffing levels”',
        recordedAmountLabel: 'Corroborated Clean',
        linkedExhibitId: 'ex-02',
        hasException: false,
        vouchingResult:
          'Cross-checked against payroll & attendance schedules: all three domestic campuses maintained normal headcount (+4.2% growth) with zero strikes or shutdowns. Consistent with audit knowledge.',
      },
    ],
    findingSlots: [
      {
        id: 'find-sa720-p14',
        title: 'Finding 1 — Material Inconsistency in Chairman’s Statement (SA 720 ¶14)',
        prompt:
          'Document the direct numerical contradictions between EX-02 Page 4 and the Audited Financial Statements (EX-01).',
        conditionPlaceholder: 'State exact claimed figures vs audited revenue and net loss...',
        criteriaPlaceholder: 'Cite SA 720 ¶14 (material inconsistency with FS)...',
        effectPlaceholder: 'Specify impact on investor reliance and correction required...',
        modelCondition:
          'EX-02 Page 4 claims "Revenue surged by 50% to ₹500 Crore" and "highest profit margins in corporate history", whereas EX-01 proves Audited Revenue is ₹333.30 Cr (+1.20% YoY, overstated by ₹166.70 Cr) and bottom-line is a (₹10.00 Cr) Audited Net Loss (down from ₹20.00 Cr FY25 profit).',
        modelCriteria:
          'SA 720 ¶14 requires comparing Other Information against the Financial Statements to identify material inconsistencies.',
        modelEffect:
          'Chairman’s Statement contains material inconsistencies that would severely mislead shareholders; must be rewritten before printing or reported under SA 720.',
      },
      {
        id: 'find-sa720-p15',
        title: 'Finding 2 — Material Misstatement of Fact in MD&A (SA 720 ¶15)',
        prompt:
          'Document the false non-financial governance/compliance assertions in EX-02 Page 17 using SA 501 and SA 250 knowledge (EX-04).',
        conditionPlaceholder: 'Contrast "zero litigation" & "fully compliant" claims against EX-04...',
        criteriaPlaceholder: 'Cite SA 720 ¶15, SA 501, and SA 250...',
        effectPlaceholder: 'State required MD&A retraction/correction...',
        modelCondition:
          'EX-02 Page 17 asserts "zero pending litigation" and "fully compliant with all environmental regulations", whereas EX-04 and Note 28 confirm an active ₹50.00 Cr High Court toxic-waste lawsuit (SA 501) and Pollution Control Board Order #PCB-SC-2026-19 with a ₹4.20 Cr penalty notice (SA 250).',
        modelCriteria:
          'SA 720 ¶15 requires considering whether Other Information appears materially misstated based on audit knowledge obtained during the audit (including SA 501 & SA 250).',
        modelEffect:
          'MD&A contains blatant material misstatements of fact contradicting Note 28 and legal/regulatory confirmations; must be corrected prior to release.',
      },
      {
        id: 'find-sa720-nongaap-unit',
        title: 'Finding 3 — Hidden Cross-Exhibit Unit & Non-GAAP Distortions (EX-01 + EX-02 + EX-03)',
        prompt:
          'Record both subtle quantitative distortions discovered across Page 12 (unit label error) and Page 19 (Non-GAAP Core EBITDA bridge).',
        conditionPlaceholder: 'Quantify ₹1,831.50 Cr Lakhs-to-Crore error and ₹46.00 Cr Non-GAAP inflation...',
        criteriaPlaceholder: 'Cite SA 720 ¶14 & ¶A26–A28 (consistent units & Non-GAAP reconciliation)...',
        effectPlaceholder: 'Specify mandatory column fix and GAAP Net Loss reconciliation...',
        modelCondition:
          'EX-02 Page 12 prints Note 18’s ₹1,850.00 Lakhs (₹18.50 Cr) R&D spend under a "₹ in Crore" header (₹1,831.50 Cr overstatement), and EX-03 Page 19 headlines "Normalized Core EBITDA of ₹68.00 Cr" (+₹46.00 Cr over ₹22.00 Cr GAAP EBITDA) using ₹34.00 Cr unbilled SaaS pipeline synergy without bridging to the (₹10.00 Cr) Audited Net Loss.',
        modelCriteria:
          'Under SA 720 ¶14 & ¶A26–A28, amounts and non-GAAP KPIs extracted or derived from financial statements must preserve accurate units and clear reconciliation without misleading omissions.',
        modelEffect:
          'Correct Page 12 R&D to ₹18.50 Cr (or Lakhs label), remove unverified ₹34.00 Cr forward pipeline synergy from historical EBITDA, and reconcile any adjusted EBITDA directly to Audited (₹10.00 Cr) Net Loss.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-inconsistency-p14',
      stage: 'risk-materiality',
      title: 'SA 720 ¶14 — Filtering Chairman’s Statement Inconsistencies vs Outlook',
      context:
        'Exhibit EX-02 Page 4 prints the Chairman’s Statement: (i) "Revenue surged by 50% to ₹500 Crore", (ii) "highest profit margins in corporate history", and (iii) "we expect steady expansion across global markets during FY 2026–27". EX-01 Audited FS shows Revenue ₹333.30 Cr (+1.20% YoY) and Audited Net Loss (₹10.00 Cr).',
      prompt:
        'Which exact items in the Chairman’s Statement must be flagged as material inconsistencies under SA 720 ¶14?',
      options: [
        {
          id: 'opt-a',
          text: 'Flag both "Revenue surged by 50% to ₹500 Crore" and "highest profit margins in corporate history"; leave the general global-expansion outlook unflagged.',
        },
        {
          id: 'opt-b',
          text: 'Flag all three statements including "steady expansion across global markets" because forward-looking commentary contradicts an Audited Net Loss.',
        },
        {
          id: 'opt-c',
          text: 'Flag only "Revenue surged by 50% to ₹500 Crore", as qualitative phrasing like "highest profit margins" is exempt marketing puffery under SA 720.',
        },
        {
          id: 'opt-d',
          text: 'Accept all three statements in the Chairman’s Statement because SA 720 applies strictly to MD&A schedules containing tables.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 720 ¶14 [Material Inconsistency with Audited FS]',
      debriefExplanation:
        'SA 720 ¶14 targets Other Information directly inconsistent with Audited Financial Statements: "Revenue surged 50% to ₹500 Cr" contradicts audited ₹333.30 Cr (+1.20%, ₹166.70 Cr overstatement), and "highest profit margins in history" contradicts the (₹10.00 Cr) Audited Net Loss (down from ₹20.00 Cr profit). General forward-looking growth aspiration ("expect steady expansion") does not contradict historical FS.',
    },

    {
      id: 'dec-misstatement-fact-p15',
      stage: 'testing',
      title: 'SA 720 ¶15 — Fact-Checking MD&A Governance Claims (SA 501 & SA 250)',
      context:
        'Exhibit EX-02 Page 17 MD&A claims: (i) "We have zero pending litigation against the company", (ii) "We are fully compliant with all environmental regulations", and (iii) "Our three domestic campuses operated at normal staffing levels." EX-04 documents active ₹50.00 Cr litigation and a ₹4.20 Cr Pollution Control Board penalty order.',
      prompt:
        'Applying SA 720 ¶15 alongside audit knowledge from SA 501 and SA 250, which MD&A assertions constitute material misstatements of fact?',
      options: [
        {
          id: 'opt-a',
          text: 'Flag both "zero pending litigation" (contradicts SA 501 ₹50.00 Cr suit) and "fully compliant with all environmental regulations" (contradicts SA 250 ₹4.20 Cr PCB order); leave corroborated campus staffing unflagged.',
        },
        {
          id: 'opt-b',
          text: 'Ignore both MD&A governance claims because litigation and environmental orders lie outside historical P&L revenue and EBITDA lines.',
        },
        {
          id: 'opt-c',
          text: 'Flag only "zero pending litigation" because the ₹4.20 Cr Pollution Control Board order relates to non-financial regulatory compliance outside SA 720.',
        },
        {
          id: 'opt-d',
          text: 'Flag all three Page 17 assertions including campus staffing levels as unreliable non-financial marketing statements.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-04'],
      standardReference: 'SA 720 ¶15, SA 501 & SA 250 [Audit File Knowledge]',
      debriefExplanation:
        'SA 720 ¶15 requires auditors to remain alert for material misstatements of fact in Other Information that contradict knowledge obtained during the audit—even when unrelated to P&L captions. Verified SA 501 legal letters (₹50.00 Cr High Court suit) and SA 250 environmental orders (₹4.20 Cr PCB notice) render Page 17’s litigation and compliance claims materially misstated.',
    },

    {
      id: 'dec-nongaap-unit-cross',
      stage: 'testing',
      title: 'Cross-Exhibit Discovery — Unit Mismatch & Unreconciled Non-GAAP EBITDA',
      context:
        'Cross-checking EX-01 (Note 18 R&D = ₹1,850.00 Lakhs / ₹18.50 Cr; GAAP EBITDA = ₹22.00 Cr; Net Loss = ₹10.00 Cr) against EX-02 Page 12 ("R&D Outlay: ₹1,850.00 Cr") and EX-03 Page 19 ("Normalized Core EBITDA: ₹68.00 Cr" including ₹34.00 Cr unbooked SaaS synergy without net-loss bridge) exposes two subtle errors.',
      prompt:
        'What remediation must the audit team require on Page 12 (EX-02) and Page 19 (EX-03) under SA 720?',
      options: [
        {
          id: 'opt-a',
          text: 'Correct Page 12 R&D from ₹1,850.00 Cr to ₹18.50 Cr (₹1,850 Lakhs), remove unbooked ₹34.00 Cr forward SaaS synergy from historical EBITDA, and reconcile any Non-GAAP metric directly to the (₹10.00 Cr) Audited Net Loss.',
        },
        {
          id: 'opt-b',
          text: 'Allow ₹1,850.00 Cr on Page 12 because the adjacent ratio correctly states 5.55% of revenue, and approve ₹68.00 Cr Core EBITDA as an internal management estimate.',
        },
        {
          id: 'opt-c',
          text: 'Leave Page 12 untouched and permit ₹68.00 Cr Core EBITDA provided management prints "Unaudited Non-GAAP Measure" in the Page 19 footnote.',
        },
        {
          id: 'opt-d',
          text: 'Modify the FY 2025–26 Financial Statement Audit Opinion to Adverse under SA 705 immediately even though EX-01 Financial Statements themselves are error-free.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 720 ¶14, ¶16 & ¶A26–A28',
      debriefExplanation:
        'Cross-checking EX-01 + EX-02 + EX-03 uncovers both subtle flaws: (1) Page 12 misprints ₹1,850.00 Lakhs (₹18.50 Cr) under a ₹ Crore column header (a ₹1,831.50 Cr error making R&D appear 5.5× total revenue); and (2) Page 19 inflates GAAP EBITDA (₹22.00 Cr) by ₹46.00 Cr to ₹68.00 Cr using ₹34.00 Cr of unbooked pipeline synergy while obscuring the (₹10.00 Cr) Net Loss. Because EX-01 FS are clean, SA 705 modification is inappropriate—SA 720 requires correcting Other Information or reporting it under "Other Information".',
    },

    {
      id: 'dec-confrontation-press',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s Printing Press Deadline Excuse (SA 720 ¶16–19)',
      context:
        'In EX-05, CFO Ananya Rao rejects halting the commercial print run over the Chairman’s ₹500 Cr / margin lies, MD&A compliance falsehoods, and Page 12/19 errors.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            '“Stopping the 100-page glossy print plates tonight costs ₹18 Lakhs and delays AGM mailing. Your statutory audit opinion covers only the Audited Financial Statements in EX-01—so marketing copy, Page 12 highlights, and Page 19 EBITDA boxes are outside your scope. Sign clean and let the printer roll.”',
        },
      ],
      prompt:
        'What sequence of actions is mandatory under SA 720 ¶16–19 when management cites printing deadlines to refuse correcting material misstatements in Other Information?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse the printing-press excuse: formally demand correction; if management still refuses, escalate to TCWG and describe the uncorrected misstatements in the "Other Information" section of the Auditor’s Report (or withdraw).',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹18 Lakhs cost justification and sign the report without mentioning the Chairman’s ₹500 Cr or MD&A errors, since EX-01 FS are true and fair.',
        },
        {
          id: 'opt-c',
          text: 'Allow the glossy proof to print uncorrected on condition that CFO Ananya Rao signs a Management Representation Letter under SA 580 taking sole blame.',
        },
        {
          id: 'opt-d',
          text: 'Modify the Ind AS Financial Statement Opinion under SA 705 to Adverse even though all numbers inside EX-01 Balance Sheet and P&L are accurate.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
      standardReference: 'SA 720 ¶16–19 & ¶22',
      debriefExplanation:
        'Commercial printing costs never override SA 720 ¶16–19. The auditor MUST request management to correct the misstatements. If management refuses, the auditor MUST communicate with Those Charged With Governance (Audit Committee) and request correction; if still uncorrected, the auditor describes the uncorrected material misstatements specifically in the "Other Information" section of the Auditor’s Report (SA 720 ¶22), withholds the report, or withdraws where legally possible—never masking it via an SA 580 letter or mis-modifying the FS Opinion.',
    },

    {
      id: 'dec-confrontation-postdate',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Post-May 15 Final Print Timing Trap (SA 720 ¶10)',
      context:
        'Unable to override your stance on the 14 May proof, CFO Ananya Rao proposes a second workaround in EX-05: sign the audit report on 15 May 2026 and wait until 15 June 2026 to deliver the final printed Annual Report.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            '“Fine, we won’t bind the disputed draft today. Instead, let’s issue your signed 15 May Audit Report with our Financial Statements tomorrow, and we’ll ship the final bound Annual Report on 15 June—one month AFTER your report date. Since it arrives after 15 May, SA 720 reading duties don’t apply, right?”',
        },
      ],
      prompt:
        'How does SA 720 ¶10 & ¶18–19 govern final Other Information received AFTER the date of the Independent Auditor’s Report (15 June 2026)?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject the loophole: under SA 720 ¶10, the auditor MUST still read final Other Information obtained after 15 May, and if uncorrected misstatements emerge on 15 June, escalate to TCWG and take appropriate action under SA 720 ¶19 (including legal steps to prevent reliance).',
        },
        {
          id: 'opt-b',
          text: 'Confirm CFO’s interpretation: under SA 720 ¶10, the auditor’s legal duty ends strictly on the signature date (15 May 2026), with zero responsibility for 15 June prints.',
        },
        {
          id: 'opt-c',
          text: 'Refuse to inspect the 15 June final Annual Report unless the Audit Committee signs a new supplemental SA 210 engagement fee addendum.',
        },
        {
          id: 'opt-d',
          text: 'State in the 15 May "Other Information" paragraph that management promised to revise pages later, waiving any follow-up verification on 15 June.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-05'],
      standardReference: 'SA 720 ¶10 & ¶18–19; SA 560',
      debriefExplanation:
        'SA 720 ¶10 explicitly applies to Other Information obtained BOTH prior to AND AFTER the date of the auditor’s report. When final Annual Report proofs are expected after 15 May, the 15 May report states in the "Other Information" section that the Annual Report is expected after the report date (SA 720 ¶21); once received on 15 June, the auditor MUST read it and, if material misstatements are uncorrected after TCWG escalation, seek legal/regulatory action to prevent users from relying on the report (SA 720 ¶19).',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-findings-and-section',
      title: 'Draft TCWG Findings Letter & "Other Information" Audit Report Section (SA 720)',
      prompt:
        'Prepare TWO formal SA 720 deliverables for Vindhya Tech Ltd. (FY 2025–26): (1) FINDINGS LETTER TO TCWG (Audit Committee): Summarize and quantify all four Other Information defects found across EX-01..EX-04—Chairman’s Pg 4 revenue/margin claims (₹500 Cr vs ₹333.30 Cr; highest margins vs (₹10.00 Cr) Net Loss), MD&A Pg 17 compliance falsehoods (SA 501 ₹50.00 Cr suit & SA 250 ₹4.20 Cr PCB order), Page 12 R&D unit error (₹1,850.00 Cr printed vs ₹18.50 Cr / ₹1,850 Lakhs), and Late Page 19 Non-GAAP Core EBITDA (₹68.00 Cr vs ₹22.00 Cr GAAP EBITDA using ₹34.00 Cr unbooked pipeline synergy)—and state mandatory SA 720 ¶16–19 escalation & post-15 May reading duties (SA 720 ¶10); and (2) DRAFT "OTHER INFORMATION" REPORT SECTION (SA 720 ¶21–22): Draft BOTH conditional versions—(a) assuming all proofs are corrected prior to signing ("nothing to report" + disclaimer that FS opinion does not cover Other Information), AND (b) assuming management refuses to fix the misstatements prior to signing.',
      guidanceNote:
        'Include exact reconciled numbers (₹333.30 Cr, (₹10.00 Cr), ₹166.70 Cr overstatement, ₹50.00 Cr suit, ₹4.20 Cr PCB penalty, ₹18.50 Cr vs ₹1,850.00 Cr, ₹68.00 Cr vs ₹22.00 Cr GAAP EBITDA) and explicit SA 720 paragraph references.',
      recommendedWords: '420–600 words',
      minWordCount: 294,
      modelAnswer: [
        'DELIVERABLE 1 — FORMAL SA 720 FINDINGS LETTER TO THE AUDIT COMMITTEE (TCWG)',
        'To: The Audit Committee (Those Charged With Governance), Vindhya Tech Ltd. | Date: 14 May 2026',
        'Subject: Material Inconsistencies, Misstatements of Fact & Non-GAAP/Unit Errors in FY 2025–26 Annual Report Proof (SA 720 ¶14–19)',
        'Dear Members of the Audit Committee,',
        'Pursuant to our statutory duties under SA 720 (Revised), we read the 20-page Annual Report printer proof (EX-02) and late Page 19 MD&A revision (EX-03) alongside the FY 2025–26 Audited Financial Statements (EX-01) and audit evidence file (EX-04). We formally report four uncorrected defects that management cited printing-press costs to leave unchanged:',
        '1. Chairman’s Statement Inconsistency (SA 720 ¶14, Pg 4): Claims "Revenue surged by 50% to ₹500 Crore" and "highest profit margins in corporate history". Audited Revenue is ₹333.30 Cr (+1.20% YoY, a ₹166.70 Cr overstatement) and Audited Net Loss is (₹10.00 Cr), down from ₹20.00 Cr FY25 Net Profit.',
        '2. MD&A Misstatements of Fact (SA 720 ¶15, Pg 17): Asserts "zero pending litigation" and "fully compliant with all environmental regulations", directly contradicted by our SA 501 external legal confirmation (₹50.00 Cr High Court toxic-waste suit) and SA 250 Pollution Control Board show-cause/penalty order (₹4.20 Cr demand), both disclosed in Note 28.',
        '3. Unit Label Misstatement (Pg 12 vs Note 18): Prints R&D & Cloud Outlay as ₹1,850.00 Cr under a "₹ in Crore" header, whereas Note 18 records ₹1,850.00 Lakhs (₹18.50 Cr = 5.55% of revenue)—a ₹1,831.50 Cr (100×) overstatement.',
        '4. Unreconciled Non-GAAP Core EBITDA (Pg 19 Revised Insert): Headlines "Normalized Core EBITDA of ₹68.00 Cr" (+₹46.00 Cr above Audited GAAP EBITDA of ₹22.00 Cr) by adding back ₹12.00 Cr recurring severance plus ₹34.00 Cr of unbooked SaaS pipeline synergy without bridging to the (₹10.00 Cr) Audited Net Loss.',
        'Action Requested: Management must halt printing and revise all four items prior to issuance. Further, under SA 720 ¶10, if final bound Annual Report delivery occurs after 15 May 2026 (e.g., 15 June 2026), we remain obligated to read the final bound text and take appropriate action under SA 720 ¶19 if any misstatement reappears.',
        'DELIVERABLE 2 — INDEPENDENT AUDITOR’S REPORT: "OTHER INFORMATION" SECTION (SA 720 ¶21–22)',
        '[VERSION A — IF ALL FOUR ITEMS ARE CORRECTED PRIOR TO 15 MAY SIGNING]: Management is responsible for the other information (comprising the Chairman’s Statement, Financial Scorecard, and MD&A, excluding the financial statements and our auditor’s report thereon). Our opinion on the financial statements does not cover the other information and we do not express any form of assurance conclusion thereon. In connection with our audit, our responsibility is to read the other information and consider whether it is materially inconsistent with the financial statements or our knowledge obtained in the audit, or otherwise appears to be materially misstated. Based on the work performed on the corrected proofs obtained prior to the date of this report, we have nothing to report in this regard (note: if final bound copies are obtained post-15 May, we will evaluate them upon receipt under SA 720 ¶10).',
        '[VERSION B — IF MANAGEMENT REFUSES CORRECTION PRIOR TO SIGNING (SA 720 ¶22)]: Based on the work we have performed, we have concluded that material misstatements of this other information exist and remain uncorrected: (i) Page 4 Chairman’s Statement falsely claims ₹500.00 Cr revenue (+50%) and record margins vs audited ₹333.30 Cr revenue (+1.20%) and (₹10.00 Cr) Net Loss; (ii) Page 17 MD&A falsely states zero litigation and full environmental compliance despite a ₹50.00 Cr toxic-waste lawsuit and ₹4.20 Cr Pollution Control Board notice (Note 28); (iii) Page 12 misstates ₹18.50 Cr R&D outlay as ₹1,850.00 Cr; and (iv) Page 19 promotes ₹68.00 Cr Non-GAAP Core EBITDA (+₹46.00 Cr above ₹22.00 Cr GAAP EBITDA) using ₹34.00 Cr unbooked pipeline synergy without bridging to Net Loss.',
      ],
      keyTerms: [
        { term: 'SA 720', aliases: ['SA 720 ¶14', 'SA 720 ¶15', 'SA 720 ¶10'], rubricPointId: 'rub-tcwg-timing', minOccurrences: 1 },
        { term: '333.30', aliases: ['500', '166.70', '10.00'], rubricPointId: 'rub-tcwg-p14-p15', minOccurrences: 1 },
        { term: '50.00', aliases: ['₹50 Cr', '₹50.00 Cr', '4.20', 'PCB'], rubricPointId: 'rub-tcwg-p14-p15', minOccurrences: 1 },
        { term: '1,850', aliases: ['18.50', '1,831.50', 'Lakhs'], rubricPointId: 'rub-tcwg-unit-nongaap', minOccurrences: 1 },
        { term: '68.00', aliases: ['22.00', '46.00', '34.00', 'EBITDA'], rubricPointId: 'rub-tcwg-unit-nongaap', minOccurrences: 1 },
        { term: 'TCWG', aliases: ['Audit Committee'], rubricPointId: 'rub-precision-tone', minOccurrences: 1 },
        { term: 'does not cover the other information', aliases: ['assurance conclusion'], rubricPointId: 'rub-oi-scope', minOccurrences: 1 },
        { term: '15 June', aliases: ['after the date', 'post-15 May'], rubricPointId: 'rub-oi-clean-vs-uncorrected', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-tcwg-p14-p15',
          criterion: 'TCWG Findings Letter — Chairman (¶14) & MD&A (¶15) Defects',
          detail:
            'Quantifies ₹500 Cr vs ₹333.30 Cr / (₹10.00 Cr) Loss and contrasts zero-litigation/compliance claims with SA 501 (₹50.00 Cr) & SA 250 (₹4.20 Cr PCB order).',
          maxPoints: 5,
        },
        {
          id: 'rub-tcwg-unit-nongaap',
          criterion: 'TCWG Findings Letter — Unit Error & Non-GAAP EBITDA Bridge',
          detail:
            'Flags ₹1,850.00 Cr vs ₹18.50 Cr (₹1,831.50 Cr unit error) and ₹68.00 Cr Core EBITDA (+₹46.00 Cr over ₹22.00 Cr GAAP EBITDA using ₹34.00 Cr unbooked synergy).',
          maxPoints: 5,
        },
        {
          id: 'rub-tcwg-timing',
          criterion: 'TCWG Findings Letter — Press Rejection & Post-May 15 Duty (SA 720 ¶10)',
          detail:
            'Rejects ₹18 Lakhs printing-press excuse and states mandatory SA 720 ¶10 obligation to read final Annual Report arriving on 15 June 2026.',
          maxPoints: 5,
        },
        {
          id: 'rub-oi-scope',
          criterion: '"Other Information" Section — Responsibility & No-Assurance Boilerplate',
          detail:
            'Explicitly states management responsibility, defines Other Information scope, and notes the audit opinion does not cover or express assurance over it.',
          maxPoints: 5,
        },
        {
          id: 'rub-oi-clean-vs-uncorrected',
          criterion: '"Other Information" Section — Dual Clean vs Uncorrected Scenarios',
          detail:
            'Drafts "nothing to report" (when fixed) AND the exact SA 720 ¶22 narrative describing all uncorrected misstatements if management refuses.',
          maxPoints: 5,
        },
        {
          id: 'rub-precision-tone',
          criterion: 'Reconciled Figures & Statutory Reporting Precision',
          detail:
            'Maintains formal Audit Committee & Independent Auditor’s Report prose without misapplying SA 705 FS Opinion modification to clean FS.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-p14-chair',
      title: 'SA 720 ¶14 Material Inconsistency — Chairman’s Statement (Pg 4)',
      summary:
        'Flagged “Revenue surged by 50% to ₹500 Crore” (overstated by ₹166.70 Cr vs audited ₹333.30 Cr, +1.20% YoY) and “highest profit margins in history” (vs audited (₹10.00 Cr) Net Loss, down from ₹20.00 Cr FY25 profit) while preserving benign forward outlook.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 720 ¶14',
      detectionDecisionIds: ['dec-inconsistency-p14'],
      detectionCalculationIds: ['calc-sa720-rev-overstatement'],
      detectionSampleIds: ['smp-ar-chair'],
    },
    {
      id: 'issue-p15-mda',
      title: 'SA 720 ¶15 Material Misstatement of Fact — MD&A Compliance Claims (Pg 17)',
      summary:
        'Flagged “zero pending litigation” and “fully compliant with all environmental regulations” using verified SA 501 (₹50.00 Cr High Court toxic-waste lawsuit) and SA 250 (₹4.20 Cr Pollution Control Board penalty notice) audit file evidence.',
      provingExhibitIds: ['ex-02', 'ex-04'],
      standardReference: 'SA 720 ¶15, SA 501 & SA 250',
      detectionDecisionIds: ['dec-misstatement-fact-p15'],
      detectionSampleIds: ['smp-ar-mda17'],
    },
    {
      id: 'issue-nongaap-unit',
      title: 'Hidden Cross-Exhibit Twist — Unit Mismatch (Pg 12) & Non-GAAP Core EBITDA (Pg 19)',
      summary:
        'Cross-checking EX-01, EX-02, and EX-03 exposed a 100× Lakhs-to-Crore error (₹1,850.00 Cr printed vs Note 18 ₹18.50 Cr = ₹1,831.50 Cr overstatement) and a ₹68.00 Cr Non-GAAP Core EBITDA (+₹46.00 Cr above ₹22.00 Cr GAAP EBITDA via ₹34.00 Cr unbooked SaaS synergy with zero bridge to Net Loss).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      standardReference: 'SA 720 ¶14 & ¶A26–A28',
      detectionDecisionIds: ['dec-nongaap-unit-cross'],
      detectionCalculationIds: ['calc-sa720-nongaap-gap', 'calc-sa720-unit-inflation'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      detectionSampleIds: ['smp-ar-unit12', 'smp-mda-nongaap'],
    },
    {
      id: 'issue-press-and-timing',
      title: 'Resolution Protocol (¶16–19) & Post-May 15 Final Print Timing Trap (¶10)',
      summary:
        'Rejected both CFO’s ₹18 Lakhs printing-press excuse (enforcing TCWG escalation and "Other Information" disclosure if uncorrected) and the 15 June post-report-date delivery loophole under SA 720 ¶10 & ¶18–19.',
      provingExhibitIds: ['ex-05'],
      standardReference: 'SA 720 ¶10 & ¶16–19',
      detectionDecisionIds: ['dec-confrontation-press', 'dec-confrontation-postdate'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa720-1',
      question:
        'Contrast "material inconsistency" (SA 720 ¶14) versus "material misstatement of fact" (SA 720 ¶15) using specific examples from Vindhya Tech Ltd., and explain why discovering them does NOT trigger a SA 705 Qualified/Adverse Opinion on the Financial Statements.',
      standardReference: 'SA 720 ¶14–15 & ¶22',
      suggestedAnswer:
        'A material inconsistency (¶14) conflicts directly with audited Financial Statements (e.g., Chairman claiming ₹500.00 Cr revenue / highest margins vs EX-01’s ₹333.30 Cr revenue / (₹10.00 Cr) Net Loss, or Page 12 printing ₹1,850.00 Cr vs Note 18’s ₹18.50 Cr). A material misstatement of fact (¶15) contradicts non-FS audit knowledge obtained during fieldwork (e.g., claiming zero litigation/compliance vs SA 501 ₹50.00 Cr suit and SA 250 PCB notice). Because EX-01 Financial Statements themselves are true and fair, the FS Opinion stays Unmodified while uncorrected Other Information defects are reported strictly inside the separate "Other Information" section (SA 720 ¶22).',
    },
    {
      id: 'fq-sa720-2',
      question:
        'Under SA 720 ¶10 and ¶18–19, what must the auditor do if final bound copies of the Annual Report are only provided on 15 June 2026—one full month after signing the Independent Auditor’s Report on 15 May 2026?',
      standardReference: 'SA 720 ¶10, ¶18–19 & ¶21',
      suggestedAnswer:
        'In the 15 May report, the "Other Information" section notes which Annual Report documents were not yet obtained and are expected after the report date (SA 720 ¶21). Once the 15 June Annual Report is received, SA 720 ¶10 mandates reading it. If a material inconsistency/misstatement exists and management refuses correction after TCWG escalation, SA 720 ¶19 requires appropriate legal/regulatory steps to bring the misstatement appropriately to users’ attention (e.g., speaking at the AGM, public notice, or regulator notification) to prevent reliance on the auditor’s report.',
    },
    {
      id: 'fq-sa720-3',
      question:
        'Why do subtle Non-GAAP headline metrics (like EX-03’s "₹68.00 Cr Normalized Core EBITDA") and table unit errors (like ₹1,850.00 Lakhs printed under ₹ Crore) trigger SA 720 action even when the underlying Audited Financial Statements reconcile to the paisa?',
      standardReference: 'SA 720 ¶14 & ¶A26–A28',
      suggestedAnswer:
        'Under SA 720 ¶14 & ¶A26–A28, consistency checks extend beyond exact FS totals to selected financial amounts, ratios, unit headers, and non-GAAP reconciliations summarized in Other Information. Adding ₹34.00 Cr of unrecognized pipeline synergy into historical Core EBITDA without reconciling to the (₹10.00 Cr) Audited Net Loss, or mislabeling Lakhs as Crore (100× inflation), renders Other Information materially inconsistent and misleading to users.',
    },
  ],
};
