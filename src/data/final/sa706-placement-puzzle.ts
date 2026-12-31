import type { FinalCaseDefinition } from './types';

export const SA706_PLACEMENT_PUZZLE_CASE: FinalCaseDefinition = {
  id: 'sa706-placement-puzzle',
  clientId: 'ca-final-sa706',
  caseCode: 'FIN-SA706-PP',
  title: 'SA 706 — The Placement Puzzle',
  subtitle:
    'EOM vs. OM Boundaries, Anti-Substitute Rule, KAM Interaction & Statutory Report Placement',
  auditType: 'SA 706 (Revised) — Emphasis of Matter & Other Matter Paragraphs',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 3,
    confrontation: 3,
    'written-report': 6,
    debrief: 3,
  },

  briefing: {
    clientName: 'Vindhya Tech Ltd.',
    entityProfile:
      'LSE/MSE Listed Consolidated Tech Group · ₹840.00 Cr Consolidated Revenue · ₹90.00 Cr PBT · Bengaluru',
    roleTitle: 'Senior Audit Manager (Independent Auditor’s Report Review Desk)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 706 (Revised) (¶6 Anti-Substitute Prohibition, ¶7 Placement After Basis, ¶8 Interaction with KAM, ¶9 Non-Modification Clause)',
      'SA 700 (Revised) (¶23 Opinion First Rule & Structural Order)',
      'SA 701 (Communicating Key Audit Matters in the Independent Auditor’s Report)',
      'SA 705 (Revised) (Modifications Required for Omitted Material Disclosures)',
      'SA 600 (Using the Work of Another Auditor) & SA 710 (Comparative Information — Predecessor Auditor)',
    ],
    background: [
      'Vindhya Tech Ltd. is closing its FY 2025–26 Consolidated Financial Statements (Consolidated Revenue: ₹840.00 Cr; Consolidated PBT: ₹90.00 Cr; Consolidated Total Assets: ₹620.00 Cr; Overall Materiality: ₹4.50 Cr at 5% PBT). The group comprises the parent entity plus two domestic subsidiaries audited by independent component auditors (Mehta & Kulkarni LLP), while FY 2024–25 comparative statements were audited by predecessor firm Rao & Iyer Associates.',
      'CFO Ananya Rao has submitted final draft Notes to the Financial Statements alongside an escalation email proposing multiple special paragraphs in the Independent Auditor’s Report—covering a post-year-end data-centre fire, a depreciation policy change, component audit reliance, predecessor audit history, enterprise revenue recognition, and a pending commercial lawsuit.',
      'Draft report extracts, financial statement footnote schedules, component auditor clearances, external legal confirmations, and administrative compliance records have been placed in the Exhibit Room for your independent review.',
      'Examine every exhibit side by side to determine which matters belong in Emphasis of Matter (EOM), Other Matter (OM), or elsewhere entirely, verify report placement and wording rules under SA 706, handle two rounds of CFO/partner resistance, and draft publication-ready EOM and OM paragraphs.',
    ],
    objectives: [
      'Distinguish strictly between Emphasis of Matter (matters appropriately presented/disclosed in the Financial Statements) and Other Matter (audit-relevant matters outside the Financial Statements).',
      'Cross-check Notes to Financial Statements, legal confirmations, and draft report sections to ensure SA 706 paragraphs are never misused where modification or other reporting rules apply.',
      'Enforce SA 706 ¶6 (Anti-Substitute Rule), ¶7 (placement immediately after Basis for Opinion), and ¶9 (“Our opinion is not modified in respect of this matter.”).',
      'Draft complete, accurate EOM and OM paragraphs integrating verified consolidated subsidiary metrics and predecessor audit details.',
    ],
    financialSnapshot: [
      {
        label: 'Consolidated Revenue',
        value: '₹840.00 Cr',
        sublabel: 'Parent ₹540 Cr + Subs ₹300 Cr',
      },
      {
        label: 'Consolidated PBT / OM',
        value: '₹90.00 Cr / ₹4.50 Cr',
        sublabel: 'OM = 5% of Consolidated PBT',
      },
      {
        label: 'Consolidated Assets',
        value: '₹620.00 Cr',
        sublabel: 'Subs Audited by Component Firm',
      },
      {
        label: 'Data-Centre Fire (Note 32)',
        value: '₹28.00 Cr',
        sublabel: '18 April 2026 Non-Adjusting Event',
      },
    ],
    partnerMemo:
      'Engagement Partner: "An Emphasis of Matter paragraph is one of the most frequently misapplied tools in audit reporting. Never let management treat EOM as a patch for missing footnotes or a second home for matters already handled elsewhere in the report."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Consolidated Financial Statements — Draft Notes Extract (Notes 5, 19, 32 & 34)',
      category: 'Financial Statement Notes',
      date: '14 May 2026',
      kind: 'document',
      issuer: 'Controller’s Office — Vindhya Tech Ltd.',
      referenceNo: 'VTL-FS-NOTES-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves Note 5 (Depreciation change, ₹12.60 Cr retrospective credit) and Note 32 (18 April 2026 data-centre fire, ₹28.00 Cr non-adjusting loss) ARE properly presented inside the FS (valid EOM candidates). Critically, Note 34 lists ONLY a ₹1.20 Cr vendor arbitration—omitting the ₹50.00 Cr ApexCloud lawsuit confirmed in EX-04.',
      summary:
        'Official draft footnote disclosures extracted from Vindhya Tech Ltd.’s FY 2025–26 Consolidated Financial Statements.',
      sections: [
        {
          heading: 'Note 5 — Change in Depreciation Method (Ind AS 8)',
          paragraphs: [
            'Effective 1 April 2025, management changed its depreciation method on high-density cloud servers from Written Down Value (WDV) to Straight-Line Method (SLM) to reflect uniform consumption over a 5-year technical life. Cumulative prior-period impact credited to opening retained earnings = ₹12.60 Cr; current-year FY 2025–26 depreciation charge reduced by ₹3.40 Cr. Full quantitative schedules are presented cleanly in Note 5.',
          ],
        },
        {
          heading: 'Note 19 — Multi-Element Enterprise Revenue Contracts (Ind AS 115)',
          paragraphs: [
            'Total Consolidated Revenue of ₹840.00 Cr includes ₹330.00 Cr from bundled multi-element enterprise cloud implementation and licensing contracts allocated using standalone selling price (SSP) estimates. Capitalized platform architecture stands at ₹68.00 Cr.',
          ],
        },
        {
          heading: 'Note 32 — Events After the Reporting Period: Bengaluru Data-Centre Fire (Ind AS 10)',
          paragraphs: [
            'On 18 April 2026, an electrical fire at the Bengaluru Annex data facility damaged uninsured rack infrastructure with an estimated replacement loss of ₹28.00 Cr. As the event arose subsequent to 31 March 2026, it is classified as a non-adjusting event after the reporting period; carrying values as at 31 March 2026 remain unaffected and full operational contingency plans are disclosed in Note 32.',
          ],
        },
        {
          heading: 'Note 34 — Contingent Liabilities & Pending Litigation',
          paragraphs: [
            '• Pending Commercial Claims: The Company discloses a single pending hardware supplier warranty arbitration totaling ₹1.20 Cr, for which outflow is assessed as possible.',
            '• (No other pending litigation or intellectual-property infringement claims are listed in Note 34 or anywhere in the Financial Statements.)',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Engagement Reporting Close Schedule — Neutral Candidate Matters Register',
      category: 'Audit Reporting Working Papers',
      date: '14 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Summarizes the six reporting items (M-1 to M-6) neutrally across FS Notes vs Outside-FS audit scope, providing the clean factual grid for EOM vs OM sorting and flagging cross-reference requirements to EX-01, EX-03, and EX-04.',
      summary:
        'Unclassified working paper schedule listing six candidate items escalated to the Reporting Review Desk.',
      unitNote: 'Consolidated Revenue = ₹840.00 Cr | Consolidated PBT = ₹90.00 Cr | OM = ₹4.50 Cr | Consolidated Assets = ₹620.00 Cr.',
      columns: [
        { key: 'code', label: 'Item ID', type: 'text' },
        { key: 'matter', label: 'Escalated Reporting Item', type: 'text' },
        { key: 'amountLabel', label: 'Quantified Scope / Amount', type: 'text' },
        { key: 'fsPresence', label: 'FS Presentation / Audit Status', type: 'text' },
      ],
      rows: [
        {
          code: 'M-1',
          matter: 'Post-Year-End Data-Centre Fire (18 April 2026)',
          amountLabel: '₹28.00 Cr Loss (6.22× OM)',
          fsPresence: 'Properly disclosed inside FS Note 32 as non-adjusting event',
        },
        {
          code: 'M-2',
          matter: 'Two Consolidated Subsidiaries Audited by Mehta & Kulkarni LLP',
          amountLabel: '₹186.00 Cr Assets / ₹300.00 Cr Rev',
          fsPresence: 'Audit allocation fact outside FS (SA 600 component reliance)',
        },
        {
          code: 'M-3',
          matter: 'Retrospective Change in Server Depreciation Method',
          amountLabel: '₹12.60 Cr Equity / ₹3.40 Cr P&L',
          fsPresence: 'Properly presented & quantified inside FS Note 5',
        },
        {
          code: 'M-4',
          matter: 'Prior-Year FY 2024–25 Audit by Predecessor Firm',
          amountLabel: 'Unmodified Opinion (21 May 2025)',
          fsPresence: 'Comparative audit history outside FS (Rao & Iyer Associates)',
        },
        {
          code: 'M-5',
          matter: 'Multi-Element Enterprise Turnkey Revenue Allocation',
          amountLabel: '₹330.00 Cr Revenue (Note 19)',
          fsPresence: 'Disclosed in Note 19; cross-check Draft Report EX-03',
        },
        {
          code: 'M-6',
          matter: 'ApexCloud Systems Inc. Patent Infringement Suit',
          amountLabel: '₹50.00 Cr Claim (11.11× OM)',
          fsPresence: 'Pending court suit; cross-check EX-01 Note 34 vs EX-04 Legal Letter',
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Draft Independent Auditor’s Report & Partner KAM Sign-Off Proof',
      category: 'Draft Audit Report',
      date: '15 May 2026',
      kind: 'document',
      issuer: 'Drafting Desk — Deshmukh & Associates, Chartered Accountants',
      referenceNo: 'DA-VTL-DRAFT-706',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-check reveal #1: Section 3 (Key Audit Matters under SA 701) ALREADY selects and fully reports Item M-5 (Note 19 Multi-Element Enterprise Revenue, ₹330.00 Cr) as KAM #1—precluding its duplication in EOM under SA 706 ¶8(b). Also documents CFO’s flawed top-placement redline above Opinion and improper "Except for Note 32 Fire" qualification edit.',
      summary:
        'Current redlined manuscript of Vindhya Tech Ltd.’s Independent Auditor’s Report showing CFO placement/opinion edits alongside locked SA 701 KAM text.',
      sections: [
        {
          heading: '1. CFO Redlined Draft Sequence & Wording Alterations',
          paragraphs: [
            '• Proposed Section 1 (CFO Placement Redline): Emphasis of Matter placed ABOVE Opinion ("We draw attention to Note 32 Fire...").',
            '• Proposed Section 2 — Opinion (CFO Alteration): "In our opinion, except for the possible effects of the Note 32 Data-Centre Fire disclosed in the financial statements, the accompanying consolidated financial statements give a true and fair view..."',
            '• Proposed Section 3 — Basis for Opinion: Standard Unmodified Basis stating compliance with SAs and ICAI Code of Ethics Independence.',
          ],
        },
        {
          heading: '2. Locked Section — Key Audit Matters (SA 701 Signed-Off List)',
          paragraphs: [
            '• KAM #1 (Approved & Locked by Engagement Partner & EQCR): Multi-Element Enterprise Revenue Recognition under Ind AS 115 (Note 19, ₹330.00 Cr). Why: Significant fraud & SSP allocation judgment risk across bundled contracts. How: Tested contract milestones, ITGCs, and sample cut-off vouching with zero uncorrected misstatements.',
            '• Note from CFO on KAM #1: "Can we also add a second EOM paragraph referencing Note 19 Enterprise Revenue right next to Note 32 Fire so readers notice it twice?"',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'External Legal Counsel Confirmation — ApexCloud Systems Inc. Suit',
      category: 'External Legal Evidence',
      date: '13 May 2026',
      kind: 'document',
      issuer: 'Kulkarni & Associates, Advocates & Solicitors',
      referenceNo: 'LEG-VTL-2026-AC50',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-check reveal #2: Proves ApexCloud Systems Inc. filed a ₹50.00 Cr (11.11× OM) patent infringement suit in Feb 2026 with 55%–60% adverse risk. When cross-checked against EX-01 Note 34 (which omits it entirely), proves M-6 is a material omitted disclosure requiring SA 705 Opinion Modification—never an EOM substitute (SA 706 ¶6).',
      summary:
        'Direct legal confirmation detailing active litigation exposure against Vindhya Tech Ltd.',
      sections: [
        {
          heading: '1. Litigation Status & Financial Exposure (ApexCloud Systems Inc. v. Vindhya Tech Ltd.)',
          paragraphs: [
            '• Case Filed: Commercial IP Division, Karnataka High Court (Suit #COM-IP-114/2026, filed 19 February 2026).',
            '• Claimed Damages: ₹50.00 Cr (representing 11.11× Consolidated Overall Materiality of ₹4.50 Cr and 55.56% of Consolidated PBT of ₹90.00 Cr).',
            '• Counsel Assessment: Preliminary injunction hearings indicate 55%–60% probability of an adverse settlement or damages award. Under Ind AS 37, the matter clearly requires balance-sheet provision or prominent contingent-liability disclosure in Note 34 prior to issuing the financial statements.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Thread — CFO Ananya Rao’s Report Requests & Placement Objections',
      category: 'Management Correspondence',
      date: '15 May 2026',
      kind: 'email',
      subject: 'Final Report Edits: EOM for ₹50 Cr Suit, Placement at Top & Note 32 Phrasing',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s direct pushback trying to: (1) substitute an EOM for the omitted ₹50.00 Cr ApexCloud lawsuit instead of amending Note 34 or taking a SA 705 qualification, (2) place EOM above Opinion, and (3) alter the Opinion into Qualified ("except for Note 32 Fire") while stripping the SA 706 ¶9 non-modification clause.',
      summary:
        'Pre-sign-off correspondence between CFO Ananya Rao and the Engagement Team on EOM scope, placement, and Opinion wording.',
      thread: [
        {
          id: 'em-706-1',
          from: 'Ananya Rao <ananya.rao@vindhyatech.in> (CFO)',
          to: 'Audit Manager <audit.manager@deshmukh-ca.in>',
          timestamp: '15 May 2026, 09:30 IST',
          body: [
            'Hi Team,',
            'Before our 4 PM Board Audit Committee call, please lock these four edits in the Independent Auditor’s Report:',
            '1. On ApexCloud (₹50.00 Cr suit): Our Board refuses to add a ₹50.00 Cr lawsuit paragraph to Note 34 before closing next month’s bank facility. Just disclose the ₹50.00 Cr suit inside your Emphasis of Matter paragraph so investors are informed without changing the financial statements.',
            '2. Move the EOM section above the Opinion paragraph as Section 1 so shareholders read Note 32 Fire before anything else.',
            '3. Add Note 19 Enterprise Revenue (₹330.00 Cr) to the EOM section alongside Note 32 Fire.',
            '4. If Note 32 Fire stays in EOM, our general counsel asks that Opinion say "except for the Note 32 Fire" so the auditors don’t sound like they guarantee zero post-year-end impact.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Component Auditor Summary (Mehta & Kulkarni LLP) & Predecessor Audit Record',
      category: 'SA 600 & SA 710 Working Papers',
      date: '12 May 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides exact consolidated proportions audited by component auditors Mehta & Kulkarni LLP (₹186.00 Cr = 30.00% of Consolidated Assets; ₹300.00 Cr = 35.71% of Consolidated Revenue; ₹44.00 Cr net cash flows) and predecessor firm details (Rao & Iyer Associates, Unmodified Opinion dated 21 May 2025) required to draft the Other Matter paragraph.',
      summary:
        'Quantitative breakdown of component entities audited by other auditors and comparative period predecessor audit details.',
      unitNote: 'Consolidated Totals: Total Assets = ₹620.00 Cr | Consolidated Revenue = ₹840.00 Cr | Net Cash Flows = ₹112.00 Cr.',
      columns: [
        { key: 'entity', label: 'Group Component / Period', type: 'text' },
        { key: 'auditor', label: 'Statutory Auditor', type: 'text' },
        { key: 'assetsCr', label: 'Total Assets (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cashFlowCr', label: 'Net Cash Flows (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          entity: 'Vindhya Tech Ltd. (Parent — FY 2025–26)',
          auditor: 'Deshmukh & Associates (Principal Auditor)',
          assetsCr: 434.0,
          revenueCr: 540.0,
          cashFlowCr: 68.0,
        },
        {
          entity: 'Vindhya CloudOps & Edge AI (2 Subs — FY 2025–26)',
          auditor: 'Mehta & Kulkarni LLP (Other Auditors)',
          assetsCr: 186.0,
          revenueCr: 300.0,
          cashFlowCr: 44.0,
        },
        {
          entity: 'Consolidated Group Total (FY 2025–26)',
          auditor: 'Consolidated Financial Statements',
          assetsCr: 620.0,
          revenueCr: 840.0,
          cashFlowCr: 112.0,
        },
      ],
      footnote:
        'Comparative Predecessor Audit Record (SA 710): FY 2024–25 consolidated financial statements were audited by Rao & Iyer Associates, Chartered Accountants, who expressed an Unmodified Opinion dated 21 May 2025.',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Actuarial Gratuity & Statutory Provident Fund Challan Summary (Distractor)',
      category: 'HR Compliance (Distractor)',
      date: '06 May 2026',
      kind: 'document',
      issuer: 'Payroll & Benefits Compliance — Vindhya Tech Ltd.',
      referenceNo: 'VTL-HR-ACT-2026',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine Ind AS 19 gratuity trust actuarial valuation (₹4.20 Cr fully funded, 0% deficit) and clean PF deposit logs; irrelevant to EOM/OM determination.',
      summary:
        'Annual actuarial valuation certificate for employee gratuity obligations and monthly EPFO remittance verification.',
      sections: [
        {
          heading: '1. Gratuity Fund & EPFO Remittance Verification',
          paragraphs: [
            'Defined benefit obligation as at 31 March 2026 = ₹4.20 Cr; Fair Value of LIC Plan Assets = ₹4.20 Cr (net surplus/deficit ₹0.00 Cr). All 12 monthly EPFO challans paid within statutory 15th-of-month due dates.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Bengaluru Campus Cafeteria & Employee Shuttle Fleet Renewal (Distractor)',
      category: 'Admin Contracts (Distractor)',
      date: '03 May 2026',
      kind: 'document',
      issuer: 'Workplace Facilities — Vindhya Tech Ltd.',
      referenceNo: 'VTL-FAC-2026-19',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine operational vendor renewal (₹1.15 Cr annual campus catering/shuttle cost properly expensed); zero impact on SA 706 EOM/OM reporting.',
      summary:
        'Facility operations summary covering employee shuttle bus fleet and cafeteria catering renewals.',
      sections: [
        {
          heading: '1. Facility Contract Renewal Terms',
          paragraphs: [
            'Annual catering and EV shuttle lease contract renewed for ₹1.15 Cr with FreshBite Hospitality and MetroEV Fleet; March 2026 invoices accrued cleanly with zero disputes.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-sa706-sub-assets',
      stage: 'risk-materiality',
      title: 'Component Auditors’ Share of Consolidated Total Assets (%)',
      prompt:
        'Using EX-06, calculate the exact percentage (%) of Vindhya Tech Ltd.’s Consolidated Total Assets (₹620.00 Cr) audited by other component auditors (Mehta & Kulkarni LLP).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 30.00)',
      unitLabel: '% of Consolidated Assets',
      suffix: '%',
      expectedValue: 30.0,
      tolerance: 0.1,
      referenceExhibitIds: ['ex-02', 'ex-06'],
      solutionSteps:
        'Subsidiary Total Assets audited by Mehta & Kulkarni LLP = ₹186.00 Cr; Consolidated Total Assets = ₹620.00 Cr (EX-06). Asset Share = (₹186.00 Cr ÷ ₹620.00 Cr) × 100 = 30.00%.',
    },
    {
      id: 'calc-sa706-sub-revenue',
      stage: 'testing',
      title: 'Component Auditors’ Share of Consolidated Revenue (%)',
      prompt:
        'Using EX-06, calculate the percentage (%) of Consolidated Revenue (₹840.00 Cr) contributed by the two subsidiaries audited by Mehta & Kulkarni LLP.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 35.71)',
      unitLabel: '% of Consolidated Revenue',
      suffix: '%',
      expectedValue: 35.71,
      tolerance: 0.15,
      referenceExhibitIds: ['ex-02', 'ex-06'],
      solutionSteps:
        'Subsidiary Revenue audited by Mehta & Kulkarni LLP = ₹300.00 Cr; Consolidated Revenue = ₹840.00 Cr (EX-06). Revenue Share = (₹300.00 Cr ÷ ₹840.00 Cr) × 100 = 35.71%.',
    },
    {
      id: 'calc-sa706-lawsuit-multiple',
      stage: 'testing',
      title: 'Materiality Multiple of Omitted ApexCloud Lawsuit (₹50.00 Cr)',
      prompt:
        'Cross-checking EX-01, EX-02, and EX-04, calculate how many times the omitted ApexCloud patent claim (₹50.00 Cr) exceeds Consolidated Overall Materiality (₹4.50 Cr).',
      formatHint: 'Enter multiple up to 2 decimal places (e.g., 11.11)',
      unitLabel: '× Overall Materiality',
      suffix: '× OM',
      expectedValue: 11.11,
      tolerance: 0.05,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Omitted ApexCloud Claim = ₹50.00 Cr (EX-04 / omitted from EX-01 Note 34). Consolidated Overall Materiality (5% of ₹90.00 Cr PBT) = ₹4.50 Cr. Multiple = ₹50.00 Cr ÷ ₹4.50 Cr = 11.11× OM.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select each candidate reporting item below to inspect its underlying FS Note verification and draft report cross-checks, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-m1-fire',
        referenceCode: 'ITEM-M1',
        area: 'Post-Year-End Event',
        description: 'Bengaluru Data-Centre Fire (18 April 2026, Note 32)',
        recordedAmountLabel: '₹28.00 Cr Loss (Disclosed Note 32)',
        linkedExhibitId: 'ex-01',
        hasException: false,
        vouchingResult:
          'Verified Note 32 in EX-01: Fire occurred 18 April 2026 (non-adjusting Ind AS 10 event); ₹28.00 Cr damage and contingency plan are properly disclosed in Note 32. Not flagged as a KAM in EX-03.',
      },
      {
        id: 'smp-m2-subs',
        referenceCode: 'ITEM-M2',
        area: 'Component Scope',
        description: 'Two Subsidiaries Audited by Mehta & Kulkarni LLP',
        recordedAmountLabel: '₹186 Cr Assets / ₹300 Cr Rev',
        linkedExhibitId: 'ex-06',
        hasException: false,
        vouchingResult:
          'Verified EX-06: Component auditors Mehta & Kulkarni LLP furnished clean unmodified reports covering ₹186.00 Cr Assets (30.00%), ₹300.00 Cr Revenue (35.71%), and ₹44.00 Cr Net Cash Flows. Fact lies outside FS notes.',
      },
      {
        id: 'smp-m3-dep',
        referenceCode: 'ITEM-M3',
        area: 'Accounting Policy',
        description: 'Depreciation Method Shift WDV → SLM (Note 5)',
        recordedAmountLabel: '₹12.60 Cr Equity / ₹3.40 Cr P&L',
        linkedExhibitId: 'ex-01',
        hasException: false,
        vouchingResult:
          'Verified Note 5 in EX-01: Retrospective Ind AS 8 schedules properly disclose ₹12.60 Cr opening retained earnings credit and ₹3.40 Cr lower current-year depreciation. Not selected as KAM in EX-03.',
      },
      {
        id: 'smp-m5-kam',
        referenceCode: 'ITEM-M5',
        area: 'Enterprise Revenue',
        description: 'Multi-Element Turnkey Revenue (Note 19, ₹330.00 Cr)',
        recordedAmountLabel: '₹330.00 Cr (Already KAM #1)',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-02 vs EX-03: Note 19 Enterprise Revenue (₹330.00 Cr) IS ALREADY locked as KAM #1 in the Key Audit Matters (SA 701) section of EX-03. CFO’s proposal in EX-03/EX-05 to duplicate it in EOM violates SA 706 ¶8(b).',
      },
      {
        id: 'smp-m6-suit',
        referenceCode: 'ITEM-M6',
        area: 'Unrecorded Litigation',
        description: 'ApexCloud Systems Inc. Patent Suit (Legal Letter vs Note 34)',
        recordedAmountLabel: '₹50.00 Cr (Omitted from Note 34)',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'Cross-checked EX-01 Note 34 vs EX-04: Note 34 discloses ONLY a ₹1.20 Cr supplier arbitration, completely omitting the ₹50.00 Cr ApexCloud patent suit (11.11× OM, 55%–60% adverse risk). Cannot be fixed via EOM (SA 706 ¶6)—demands Note 34 amendment or SA 705 modification.',
      },
    ],
    findingSlots: [
      {
        id: 'find-eom-om-boundary',
        title: 'Finding 1 — EOM vs. OM Classification Matrix (M-1 to M-4)',
        prompt:
          'Classify Note 32 Fire (M-1), Note 5 Depreciation Change (M-3), Other Auditors (M-2), and Predecessor Auditor (M-4) under SA 706.',
        conditionPlaceholder: 'Contrast matters disclosed inside FS (Notes 5 & 32) vs outside FS...',
        criteriaPlaceholder: 'Cite SA 706 EOM vs OM criteria and SA 710...',
        effectPlaceholder: 'State exact EOM vs OM classification...',
        modelCondition:
          'Note 32 (18 April 2026 fire, ₹28.00 Cr) and Note 5 (WDV→SLM depreciation change, ₹12.60 Cr) are fully presented in the FS, whereas reliance on Mehta & Kulkarni LLP (₹186.00 Cr Assets / ₹300.00 Cr Rev) and FY 2024–25 audit by Rao & Iyer Associates (21 May 2025) sit outside the FS.',
        modelCriteria:
          'SA 706 reserves Emphasis of Matter (EOM) strictly for fundamental matters appropriately presented/disclosed in the FS, and Other Matter (OM) for matters not disclosed in the FS that aid users’ understanding of the audit.',
        modelEffect:
          'Route M-1 (Note 32) and M-3 (Note 5) to EOM; route M-2 (Other Auditors) and M-4 (Predecessor Auditor) to OM.',
      },
      {
        id: 'find-cross-exhibit-twist',
        title: 'Finding 2 — Cross-Exhibit Conflict on M-5 (KAM) and M-6 (Omitted Lawsuit)',
        prompt:
          'Document both conflicts discovered by cross-checking EX-01, EX-03, and EX-04: why M-6 requires modification unless disclosed and why M-5 cannot appear in EOM.',
        conditionPlaceholder: 'Detail Note 34 omission of ₹50 Cr suit (EX-01 vs EX-04) and KAM #1 duplication (EX-03)...',
        criteriaPlaceholder: 'Cite SA 706 ¶6, SA 706 ¶8(b), and SA 705...',
        effectPlaceholder: 'State mandatory actions on M-5 and M-6...',
        modelCondition:
          'Cross-checking EX-01 Note 34 against EX-04 reveals the ₹50.00 Cr ApexCloud suit (11.11× OM, 55%–60% risk) is completely omitted from the FS Notes; cross-checking EX-02 against EX-03 shows Note 19 Enterprise Revenue (₹330.00 Cr) is already locked as KAM #1.',
        modelCriteria:
          'SA 706 ¶6 / ¶8(a) prohibits using EOM as a substitute for omitted FS disclosures (requiring SA 705 modification if uncorrected), and SA 706 ¶8(b) prohibits placing a matter already determined to be a KAM inside an EOM paragraph.',
        modelEffect:
          'Demand Note 34 amendment for the ₹50.00 Cr ApexCloud suit (or issue SA 705 Qualified/Adverse Opinion), and exclude Note 19 Revenue (M-5) from EOM.',
      },
      {
        id: 'find-placement-clause',
        title: 'Finding 3 — Report Placement & Non-Modification Clause (SA 706 ¶7 & ¶9)',
        prompt:
          'Record the structural placement rule violating CFO’s draft in EX-03/EX-05 and the mandatory non-modification wording required for Note 32 Fire.',
        conditionPlaceholder: 'Identify CFO’s Section 1 above-Opinion placement and "except for Note 32" wording...',
        criteriaPlaceholder: 'Cite SA 700 ¶23 and SA 706 ¶7 & ¶9...',
        effectPlaceholder: 'Specify exact placement after Basis and required statutory phrase...',
        modelCondition:
          'In EX-03 and EX-05, management placed EOM above the Opinion as Section 1 and inserted "except for the possible effects of the Note 32 Fire" into the Opinion.',
        modelCriteria:
          'SA 700 ¶23 requires Opinion as Section 1 followed by Basis for Opinion; SA 706 ¶7 places EOM immediately after Basis for Opinion (unless another rule dictates otherwise), and SA 706 ¶9 mandates stating: "Our opinion is not modified in respect of this matter."',
        modelEffect:
          'Place EOM strictly after Basis for Opinion and retain an Unmodified Opinion on Note 32 Fire/Note 5 Depreciation with the explicit SA 706 ¶9 non-modification statement.',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-eom-om-classifier',
      stage: 'risk-materiality',
      title: 'EOM vs. OM Classification Matrix (Items M-1 through M-4)',
      context:
        'Exhibit EX-02 presents four foundational items alongside FS Notes (EX-01) and Component Records (EX-06): Note 32 Post-Year-End Fire (M-1), Subsidiaries Audited by Mehta & Kulkarni LLP (M-2), Note 5 Depreciation Change (M-3), and Predecessor Audit by Rao & Iyer Associates (M-4).',
      prompt:
        'Applying SA 706 criteria, how must Items M-1 through M-4 be classified between Emphasis of Matter (EOM) and Other Matter (OM)?',
      options: [
        {
          id: 'opt-a',
          text: 'EOM: Note 32 Fire (M-1) & Note 5 Depreciation Change (M-3) [inside FS]; OM: Other Auditors (M-2) & Predecessor Auditor (M-4) [outside FS].',
        },
        {
          id: 'opt-b',
          text: 'EOM: Other Auditors (M-2) & Predecessor Auditor (M-4) [audit scope]; OM: Note 32 Fire (M-1) & Note 5 Depreciation Change (M-3) [events/policies].',
        },
        {
          id: 'opt-c',
          text: 'EOM: Note 32 Fire (M-1), Note 5 Depreciation (M-3) & Other Auditors (M-2); OM: Predecessor Auditor (M-4) only.',
        },
        {
          id: 'opt-d',
          text: 'OM: All four items (M-1 through M-4) belong in Other Matter because the auditor is adding voluntary commentary.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
      standardReference: 'SA 706 ¶7–10 & SA 710',
      debriefExplanation:
        'Golden SA 706 boundary: Emphasis of Matter (EOM) draws attention exclusively to matters already appropriately presented or disclosed IN the Financial Statements (Note 32 Fire and Note 5 Depreciation Change). Other Matter (OM) covers audit-relevant facts NOT presented in the Financial Statements (Mehta & Kulkarni LLP’s subsidiary audits and Rao & Iyer Associates’ prior-year opinion).',
    },

    {
      id: 'dec-cross-exhibit-kam-mod',
      stage: 'testing',
      title: 'Cross-Exhibit Analysis — Item M-5 (Note 19) & Item M-6 (₹50.00 Cr Suit)',
      context:
        'Cross-checking EX-01 (FS Notes), EX-03 (Draft KAM Section), and EX-04 (Legal Counsel Confirmation) reveals two distinct reporting conflicts on Item M-5 (Note 19 Enterprise Revenue, ₹330.00 Cr) and Item M-6 (ApexCloud ₹50.00 Cr patent claim).',
      prompt:
        'What is the exact compliant treatment for Item M-5 and Item M-6 under SA 701, SA 705, and SA 706?',
      options: [
        {
          id: 'opt-a',
          text: 'Item M-5 stays solely in KAM #1 (cannot duplicate in EOM under SA 706 ¶8(b)); Item M-6 is omitted from EX-01 Note 34 and requires Note 34 disclosure or SA 705 modification.',
        },
        {
          id: 'opt-b',
          text: 'Include Item M-5 in both KAM #1 and EOM for emphasis, and disclose Item M-6 inside EOM so the omission from Note 34 is cured cleanly.',
        },
        {
          id: 'opt-c',
          text: 'Remove Item M-5 from KAM #1 so it fits in EOM alongside Note 32 Fire, and treat Item M-6 as an Other Matter outside the financial statements.',
        },
        {
          id: 'opt-d',
          text: 'Combine Item M-5 and Item M-6 inside the Other Matter paragraph because both affect investor expectations regarding ₹840.00 Cr revenue.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 706 ¶6, ¶8(a)–(b) & SA 705',
      debriefExplanation:
        'Cross-checking EX-01 + EX-03 + EX-04 proves two crucial SA 706 prohibitions: (1) Under SA 706 ¶8(b), an EOM CANNOT include a matter already determined to be a Key Audit Matter (Note 19 Enterprise Revenue is already KAM #1 in EX-03); and (2) because the ₹50.00 Cr ApexCloud suit (11.11× OM) is missing from Note 34 (EX-01), EOM cannot substitute for missing FS disclosure—management must amend Note 34 or receive a SA 705 Modified Opinion.',
    },

    {
      id: 'dec-placement-rule',
      stage: 'testing',
      title: 'SA 706 ¶7 Placement & SA 700 ¶23 Structural Hierarchy',
      context:
        'In EX-03 and EX-05, CFO Ananya Rao re-ordered the Independent Auditor’s Report by placing the Emphasis of Matter (Note 32 Fire) above the Opinion section as "Section 1".',
      prompt:
        'Where must the Emphasis of Matter paragraph be positioned in Vindhya Tech Ltd.’s Independent Auditor’s Report under SA 700 and SA 706?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject top placement: place Opinion first (Section 1), Basis for Opinion second (Section 2), and Emphasis of Matter immediately after Basis for Opinion (SA 706 ¶7).',
        },
        {
          id: 'opt-b',
          text: 'Accept placing Emphasis of Matter above Opinion as Section 1 whenever a post-year-end ₹28.00 Cr fire affects asset continuity.',
        },
        {
          id: 'opt-c',
          text: 'Place Emphasis of Matter at the very end of the report after Report on Other Legal and Regulatory Requirements.',
        },
        {
          id: 'opt-d',
          text: 'Merge the Emphasis of Matter text directly inside the Basis for Opinion paragraph as Bullet (d) to save report pages.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-05'],
      standardReference: 'SA 700 ¶23 & SA 706 ¶7',
      debriefExplanation:
        'SA 700 ¶23 mandates that Opinion ALWAYS appears as Section 1, followed immediately by Basis for Opinion as Section 2. Under SA 706 ¶7, when an EOM draws attention to a properly disclosed matter (Note 32 Fire & Note 5 Depreciation), it must be placed in a separate titled section directly after Basis for Opinion (ahead of Key Audit Matters, or contextualized appropriately where KAM applies).',
    },

    {
      id: 'dec-confrontation-substitute',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Ananya Rao’s SA 706 ¶6 Substitute Trap',
      context:
        'During the 15 May close call, CFO Ananya Rao pushes back on your demand regarding the ₹50.00 Cr ApexCloud patent lawsuit omitted from Note 34 (EX-04 & EX-05).',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            '“Adding a ₹50.00 Cr lawsuit footnote into Note 34 right now will stall our bank credit renewal next month. Since your goal as auditors is transparent investor warning, why not keep Note 34 untouched and simply explain the ₹50.00 Cr ApexCloud suit in your Emphasis of Matter paragraph? Investors still read it!”',
        },
      ],
      prompt:
        'How must the Senior Audit Manager respond to CFO Ananya Rao’s proposal under SA 706 ¶6 and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse firmly: SA 706 ¶6 prohibits using EOM as a substitute for omitted FS disclosures; either amend Note 34 properly or accept a Qualified/Adverse Opinion under SA 705.',
        },
        {
          id: 'opt-b',
          text: 'Agree to use EOM for the ₹50.00 Cr suit because disclosing the risk in the auditor’s report fulfills public-interest transparency without delaying bank financing.',
        },
        {
          id: 'opt-c',
          text: 'Disclose the ₹50.00 Cr ApexCloud lawsuit inside the Other Matter paragraph instead of EOM, since it is currently omitted from the financial statements.',
        },
        {
          id: 'opt-d',
          text: 'Keep Note 34 unchanged and include a Key Audit Matter referencing EX-04 legal counsel’s opinion alongside Note 19 Enterprise Revenue.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      standardReference: 'SA 706 ¶6 & SA 705 [Prohibition of Substitute Paragraphs]',
      debriefExplanation:
        'Under SA 706 ¶6 (and ¶8(a)), neither EOM nor OM—nor even KAM—can EVER substitute for management’s failure to present or disclose a material item (11.11× OM) in the Financial Statements. Only if management amends Note 34 properly can the opinion remain Unmodified (with or without EOM/KAM); if Note 34 remains omitted, SA 705 mandates a Qualified or Adverse Opinion.',
    },

    {
      id: 'dec-confrontation-nomod',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Preserving Unmodified Opinion & SA 706 ¶9 Clause',
      context:
        'Management relents and agrees to disclose the ₹50.00 Cr ApexCloud suit cleanly in Note 34 (resolving the SA 705 omission), leaving Note 32 Fire (₹28.00 Cr) and Note 5 Depreciation Change (₹12.60 Cr) as properly disclosed EOM topics. However, CFO and general counsel raise one final wording demand.',
      dialogue: [
        {
          speaker: 'Ananya Rao & General Counsel',
          role: 'Final Report Sign-Off Call',
          statement:
            '“Fine, we disclosed Note 32 Fire, Note 5 Depreciation, and Note 34 Litigation cleanly. But since you insist on spotlighting the ₹28.00 Cr April 18 fire right below Basis for Opinion, shouldn’t the Opinion paragraph read ‘except for the Note 32 Fire’—or at least delete ‘Our opinion is not modified’ so nobody assumes you ignored the fire?”',
        },
      ],
      prompt:
        'Which response enforces SA 706 ¶9 and preserves the integrity of Vindhya Tech Ltd.’s Unmodified Audit Opinion?',
      options: [
        {
          id: 'opt-a',
          text: 'Keep the Opinion strictly Unmodified (no “except for” wording) and retain the mandatory SA 706 ¶9 clause inside EOM: “Our opinion is not modified in respect of this matter.”',
        },
        {
          id: 'opt-b',
          text: 'Change the Opinion to Qualified (“except for Note 32 Fire”) so readers understand the ₹28.00 Cr post-year-end fire loss is material.',
        },
        {
          id: 'opt-c',
          text: 'Keep the Opinion Unmodified, but delete “Our opinion is not modified in respect of this matter” so the EOM reads more seriously.',
        },
        {
          id: 'opt-d',
          text: 'Place “Our opinion is not modified” only inside the Other Matter paragraph for component auditors, omitting it from the Note 32 Fire EOM.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      standardReference: 'SA 706 ¶9 [Mandatory Non-Modification Statement]',
      debriefExplanation:
        'Note 32 properly discloses the 18 April 2026 fire as a non-adjusting Ind AS 10 event, so there is ZERO misstatement or scope limitation. Adding “except for” converts a clean audit into an improper Qualified Opinion. SA 706 ¶9 expressly mandates that every EOM paragraph include the statutory clause: “Our opinion is not modified in respect of this matter.”',
    },
  ],

  writtenQuestions: [
    {
      id: 'written-eom-om-draft',
      title: 'Draft Complete Emphasis of Matter & Other Matter Paragraphs (SA 706)',
      prompt:
        'Assuming management amends Note 34 cleanly before sign-off, draft BOTH publication-ready sections for Vindhya Tech Ltd.’s FY 2025–26 Independent Auditor’s Report: (1) Emphasis of Matter (placed immediately after Basis for Opinion, referencing Note 32 Post-Year-End Data-Centre Fire of ₹28.00 Cr and Note 5 Depreciation Method Change of ₹12.60 Cr, and locking the exact SA 706 ¶9 non-modification sentence); and (2) Other Matter (citing component auditors Mehta & Kulkarni LLP covering ₹186.00 Cr / 30.00% Consolidated Assets, ₹300.00 Cr / 35.71% Consolidated Revenue, and ₹44.00 Cr Net Cash Flows, plus predecessor auditor Rao & Iyer Associates’ Unmodified Opinion dated 21 May 2025). Close with one short note explaining why Item M-5 (Note 19) is excluded from EOM and how Item M-6 (₹50.00 Cr suit) is governed by SA 706 ¶6.',
      guidanceNote:
        'Ensure exact placement indicators, statutory SA 706 ¶9 wording, reconciled component percentages from EX-06, and clear separation between FS-disclosed EOM items and non-FS OM items.',
      recommendedWords: '320–450 words',
      minWordCount: 224,
      modelAnswer: [
        '[REPORT PLACEMENT: Immediately following Section 1 (Opinion) and Section 2 (Basis for Opinion)]',
        'EMPHASIS OF MATTER (SA 706 ¶7 & ¶9)',
        'We draw attention to Note 32 to the accompanying consolidated financial statements, which describes the effects of a fire on 18 April 2026 at the Company’s Bengaluru Annex data facility resulting in an estimated uninsured hardware loss of ₹28.00 Cr, appropriately disclosed as a non-adjusting event after the reporting period. We further draw attention to Note 5 to the consolidated financial statements regarding the retrospective change in the method of depreciation on cloud servers from the Written Down Value method to the Straight-Line Method effective 1 April 2025, resulting in a ₹12.60 Cr cumulative adjustment to opening retained earnings and a ₹3.40 Cr reduction in current-year depreciation expense. Our opinion is not modified in respect of these matters.',
        'OTHER MATTER (SA 706 ¶10 & SA 710)',
        'We did not audit the financial statements of two domestic subsidiaries (Vindhya CloudOps Pvt. Ltd. and Vindhya Edge AI Pvt. Ltd.) included in the consolidated financial statements, whose financial statements reflect total assets of ₹186.00 Cr (30.00% of consolidated total assets of ₹620.00 Cr) as at 31 March 2026, total revenues of ₹300.00 Cr (35.71% of consolidated revenues of ₹840.00 Cr), and net cash inflows of ₹44.00 Cr for the year ended on that date. These financial statements have been audited by other auditors (Mehta & Kulkarni LLP), whose unmodified reports have been furnished to us by management, and our opinion on the consolidated financial statements, insofar as it relates to the amounts and disclosures included in respect of these subsidiaries, is based solely on the reports of the other auditors. Further, the comparative consolidated financial statements for the year ended 31 March 2025 were audited by predecessor auditor Rao & Iyer Associates, Chartered Accountants, who expressed an unmodified opinion dated 21 May 2025. Our opinion is not modified in respect of these matters.',
        'EXCLUDED ITEMS NOTE (SA 706 ¶6 & ¶8(b))',
        'Item M-5 (Note 19 Multi-Element Enterprise Revenue, ₹330.00 Cr) is excluded from EOM because it is already reported as Key Audit Matter #1 under SA 701 (SA 706 ¶8(b)). Item M-6 (₹50.00 Cr ApexCloud suit) cannot be substituted by an EOM under SA 706 ¶6: had management not amended Note 34 prior to issuance, a SA 705 Qualified or Adverse Opinion would have been mandatory.',
      ],
      keyTerms: [
        { term: 'Note 32', aliases: ['28.00 Cr', '18 April 2026'], rubricPointId: 'rub-eom-notes', minOccurrences: 1 },
        { term: 'Note 5', aliases: ['12.60 Cr', 'depreciation'], rubricPointId: 'rub-eom-notes', minOccurrences: 1 },
        { term: 'Our opinion is not modified', aliases: ['not modified in respect of'], rubricPointId: 'rub-eom-placement', minOccurrences: 1 },
        { term: 'Basis for Opinion', aliases: ['immediately after'], rubricPointId: 'rub-eom-placement', minOccurrences: 1 },
        { term: 'Mehta & Kulkarni', aliases: ['other auditors', '186.00', '30.00%'], rubricPointId: 'rub-om-subs', minOccurrences: 1 },
        { term: '300.00', aliases: ['35.71%'], rubricPointId: 'rub-om-subs', minOccurrences: 1 },
        { term: 'Rao & Iyer', aliases: ['21 May 2025', 'predecessor'], rubricPointId: 'rub-om-pred', minOccurrences: 1 },
        { term: 'KAM', aliases: ['Key Audit Matter', 'Note 19'], rubricPointId: 'rub-kam-exclusion', minOccurrences: 1 },
        { term: 'SA 706', aliases: ['SA 706 ¶6', 'SA 705'], rubricPointId: 'rub-sub-trap', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-eom-placement',
          criterion: 'Report Placement & Non-Modification Clause (SA 706 ¶7 & ¶9)',
          detail:
            'Positions EOM immediately after Basis for Opinion (below Opinion) and includes exact “Our opinion is not modified in respect of these matters” wording.',
          maxPoints: 5,
        },
        {
          id: 'rub-eom-notes',
          criterion: 'EOM Content — Note 32 Fire & Note 5 Depreciation (Inside FS)',
          detail:
            'Specifically references Note 32 (₹28.00 Cr post-year-end fire) and Note 5 (₹12.60 Cr / ₹3.40 Cr SLM depreciation policy change).',
          maxPoints: 5,
        },
        {
          id: 'rub-om-subs',
          criterion: 'OM Content — Component Auditors & Quantitative Share',
          detail:
            'Reports Mehta & Kulkarni LLP audits covering ₹186.00 Cr Assets (30.00%), ₹300.00 Cr Revenue (35.71%), and ₹44.00 Cr cash flows.',
          maxPoints: 5,
        },
        {
          id: 'rub-om-pred',
          criterion: 'OM Content — Predecessor Auditor Reference (SA 710)',
          detail:
            'Cites comparative FY 2024–25 audit by Rao & Iyer Associates, Unmodified Opinion, and exact report date 21 May 2025.',
          maxPoints: 5,
        },
        {
          id: 'rub-kam-exclusion',
          criterion: 'Exclusion of Note 19 Enterprise Revenue (KAM Interaction)',
          detail:
            'Explains M-5 cannot be repeated inside EOM because it is already designated as Key Audit Matter #1 (SA 706 ¶8(b)).',
          maxPoints: 5,
        },
        {
          id: 'rub-sub-trap',
          criterion: 'Rejection of ₹50.00 Cr ApexCloud Substitute Trap (SA 706 ¶6)',
          detail:
            'States EOM cannot replace omitted Note 34 disclosure (11.11× OM) and requires Note 34 amendment or SA 705 modification.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'issue-eom-om-sort',
      title: 'EOM vs. OM Boundary Classification (M-1 through M-4)',
      summary:
        'Classified Note 32 Fire (₹28.00 Cr) and Note 5 Depreciation (₹12.60 Cr) as EOM (disclosed in FS) while assigning Component Auditors Mehta & Kulkarni LLP (30.00% Assets / 35.71% Revenue) and Predecessor Auditor Rao & Iyer Associates (21 May 2025) to OM (outside FS).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
      standardReference: 'SA 706 ¶7–10 & SA 710',
      detectionDecisionIds: ['dec-eom-om-classifier'],
      detectionCalculationIds: ['calc-sa706-sub-assets', 'calc-sa706-sub-revenue'],
      detectionSampleIds: ['smp-m1-fire', 'smp-m2-subs', 'smp-m3-dep'],
    },
    {
      id: 'issue-twist-kam-mod',
      title: 'Hidden Cross-Exhibit Conflicts: M-5 (Already KAM #1) & M-6 (Omitted ₹50 Cr Suit)',
      summary:
        'Cross-checking EX-01, EX-03, and EX-04 revealed (i) Note 19 Enterprise Revenue (₹330.00 Cr) is already KAM #1 and cannot appear in EOM, and (ii) the ₹50.00 Cr ApexCloud suit (11.11× OM) is omitted from Note 34 and demands SA 705 modification unless Note 34 is amended.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 706 ¶6, ¶8(a)–(b) & SA 705',
      detectionDecisionIds: ['dec-cross-exhibit-kam-mod', 'dec-confrontation-substitute'],
      detectionCalculationIds: ['calc-sa706-lawsuit-multiple'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-m5-kam', 'smp-m6-suit'],
    },
    {
      id: 'issue-placement-wording',
      title: 'SA 706 ¶7 Placement Order & ¶9 Statutory Non-Modification Clause',
      summary:
        'Rejected placing EOM above Opinion (SA 700 ¶23), positioned EOM immediately after Basis for Opinion (SA 706 ¶7), preserved the Unmodified Opinion against “except for Note 32 Fire” edits, and locked “Our opinion is not modified in respect of this matter.” (SA 706 ¶9).',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-05'],
      standardReference: 'SA 700 ¶23 & SA 706 ¶7, ¶9',
      detectionDecisionIds: ['dec-placement-rule', 'dec-confrontation-nomod'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fq-sa706-1',
      question:
        'How does SA 706 ¶8 govern the mutual relationship between Emphasis of Matter (EOM), Modified Opinions (SA 705), and Key Audit Matters (SA 701)?',
      standardReference: 'SA 706 ¶6 & ¶8(a)–(b)',
      suggestedAnswer:
        'An auditor may include an EOM paragraph ONLY when BOTH conditions hold: (a) the matter would NOT require modifying the opinion under SA 705 (i.e., it is already properly presented/disclosed in the FS, not an omitted ₹50.00 Cr lawsuit), AND (b) where SA 701 applies, the matter has NOT been determined to be a Key Audit Matter to be communicated in the auditor’s report (hence Note 19 Enterprise Revenue cannot sit in EOM once included as KAM #1).',
    },
    {
      id: 'fq-sa706-2',
      question:
        'Why must an EOM paragraph include the exact SA 706 ¶9 disclaimer (“Our opinion is not modified in respect of this matter”) and appear immediately after Basis for Opinion rather than inside Basis or above Opinion?',
      standardReference: 'SA 700 ¶23 & SA 706 ¶7, ¶9',
      suggestedAnswer:
        'Opinion always stands first (SA 700 ¶23) followed by Basis for Opinion. Placing EOM directly after Basis signals supplemental emphasis without diluting Basis. The explicit ¶9 sentence prevents users from misinterpreting an EOM spotlight (e.g., Note 32’s ₹28.00 Cr post-year-end fire) as a covert qualification or modification.',
    },
    {
      id: 'fq-sa706-3',
      question:
        'When an auditor relies on component auditors (SA 600) AND audits comparative statements previously audited by a predecessor firm (SA 710), why do both disclosures belong in an Other Matter paragraph rather than EOM?',
      standardReference: 'SA 706 ¶10, SA 600 & SA 710',
      suggestedAnswer:
        'Neither the identity/scope of component auditors (₹186.00 Cr Assets / ₹300.00 Cr Revenue audited by Mehta & Kulkarni LLP) nor the predecessor auditor’s prior-year opinion (Rao & Iyer Associates, 21 May 2025) is presented or disclosed in the entity’s financial statements. Because EOM applies strictly to items disclosed in the financial statements, audit-scope and comparative-audit facts outside the FS must be reported in an Other Matter (OM) paragraph.',
    },
  ],
};
