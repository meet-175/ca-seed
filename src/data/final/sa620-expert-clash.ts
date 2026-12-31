import type { FinalCaseDefinition } from './types';

export const SA620_EXPERT_CLASH_CASE: FinalCaseDefinition = {
  id: 'sa620-expert-clash',
  clientId: 'ca-final-sa620',
  caseCode: 'FIN-SA620-EC',
  title: 'SA 620 — The Expert Clash',
  subtitle: 'Expert Objectivity Vetting, Source-Data Verification, Market Assumptions & Sole Responsibility',
  auditType: 'SA 620 — Using the Work of an Auditor’s Expert & SA 500 ¶8',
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
    clientName: 'Kaveri Jewels Ltd.',
    entityProfile:
      'Listed Diamond & Jewellery Exporter · ₹540.00 Cr Revenue · ₹60.00 Cr Draft PBT · Surat & Mumbai',
    roleTitle: 'Audit Manager (Specialist Valuation & Inventory NRV Review)',
    reportingPeriod: 'FY 2025–26 (As at 31 March 2026)',
    applicableStandards: [
      'SA 620 (Using the Work of an Auditor’s Expert — ¶3 Sole Responsibility, ¶9 Competence/Objectivity, ¶12 Adequacy & Source Data, ¶14 Report Reference Rules)',
      'SA 500 ¶8 (Evaluating Management’s Expert — Competence, Capabilities & Objectivity)',
      'Ind AS 2 (Inventories — Lower of Cost and Net Realisable Value / Existence)',
      'SA 540 (Auditing Accounting Estimates) & SA 705 (Revised) (Modifications to the Opinion)',
    ],
    background: [
      'Kaveri Jewels Ltd. carries Vault Lot #KJ-01 (Rare Uncut Diamonds) on its 31 March 2026 Balance Sheet at ₹200.00 Cr (out of ₹420.00 Cr Total Assets), supported by a valuation report prepared by management’s renowned gemologist, Mr. Harish Zaveri, FGA. Draft Profit Before Tax (PBT) stands at ₹60.00 Cr, giving Overall Materiality of ₹3.00 Cr (5% of Draft PBT) and Performance Materiality of ₹2.25 Cr.',
      'Mr. Zaveri’s report values 1,500.00 carats at an effective blended rate of ₹13.33 Lakhs/carat (₹200.00 Cr). However, his engagement declaration openly discloses a 15% equity ownership stake in Kaveri Jewels Ltd.',
      'To obtain objective audit evidence, the engagement team commissioned independent Auditor’s Expert Ms. Kavya Sharma, GIA GG, whose initial draft valuation placed the vault at ₹150.00 Cr using ₹10.00 Lakhs/carat.',
      'Inspect both experts’ CVs and engagement letters, the parcel-by-parcel valuation schedules, rough-diamond auction price history, independent weighing and lab-grading sample data, and management correspondence to evaluate expert objectivity, audit source data and pricing assumptions, calculate the evidence-backed adjustment, and address client/partner pushback.',
    ],
    objectives: [
      'Apply SA 620 ¶9 and SA 500 ¶8 to reject a prestigious management expert (Mr. Zaveri) whose open 15% financial interest destroys objectivity, despite 20 years of technical acclaim.',
      'Audit independent Auditor’s Expert Ms. Sharma’s ₹150.00 Cr model under SA 620 ¶12(a)–(c)—refusing blind reliance on an independent valuer.',
      'Cross-check engagement terms, valuation schedules, and independent physical/lab grading outputs to test both market price assumptions (₹10.00L/ct vs. ₹6.00L/ct crash) and underlying source data integrity.',
      'Enforce SA 620 ¶3 and ¶14 sole auditor responsibility by rejecting CFO Ananya Rao’s ₹175.00 Cr "split the difference" proposal, refusing expert blame-shifting in the audit report, and quantifying the exact Ind AS 2 write-down.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Profit Before Tax',
        value: '₹60.00 Cr',
        sublabel: 'OM = ₹3.00 Cr (5% PBT)',
      },
      {
        label: 'Vault Book Value (#KJ-01)',
        value: '₹200.00 Cr',
        sublabel: 'Claimed: 1,500.00 Carats',
      },
      {
        label: 'Ms. Sharma Initial Draft',
        value: '₹150.00 Cr',
        sublabel: 'At ₹10.00 L / Carat',
      },
      {
        label: 'CFO Compromise Pitch',
        value: '₹175.00 Cr',
        sublabel: 'Requested "Split Difference"',
      },
    ],
    partnerMemo:
      'Engagement Partner: "Never confuse technical fame with audit independence, and never treat an independent expert’s report as a black box. Inspect every assumption, trace where the carat weights and grades came from, and determine the true defensible Balance Sheet figure."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Expert CVs, Independence Declarations & Engagement Terms (Zaveri vs. Sharma)',
      category: 'Expert Vetting & Scope Contracts',
      date: '02 April 2026',
      kind: 'document',
      issuer: 'Kaveri Jewels Secretariat & Engagement Partner Audit File',
      referenceNo: 'KJL-EXP-TERMS-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves TWO critical SA 620 facts: (1) Management expert Mr. Harish Zaveri openly holds 15% equity in Kaveri Jewels Ltd. plus a ₹1.20 Cr annual retainer (disqualifying financial self-interest under SA 500 ¶8 / SA 620 ¶9); and (2) Ms. Kavya Sharma is wholly independent (0% financial ties), BUT Clause 3 of her Engagement Terms reveals her parcel weights and diamond grades came directly from Client Schedule #KJ-VLT-2026 without independent physical weighing or gem-lab testing.',
      summary:
        'Curriculum vitae, independence disclosures, and formal engagement scope letters for management’s expert Mr. Harish Zaveri and Auditor’s Expert Ms. Kavya Sharma.',
      sections: [
        {
          heading: '1. Management’s Expert — Mr. Harish Zaveri, FGA (Mumbai)',
          paragraphs: [
            'Credentials: Fellow of the Gemmological Association (20 years rough-diamond experience; former advisor to Antwerp sightholders). Engaged by Kaveri Jewels Ltd. to value Vault Lot #KJ-01 as at 31 March 2026.',
            'Independence Disclosure (Section 4): "Valuer holds 15.0% paid-up equity shares of Kaveri Jewels Ltd. acquired in 2019 (carrying value linked to Company net assets and bank borrowing base) and serves on an annual ₹1.20 Cr advisory retainer."',
          ],
        },
        {
          heading: '2. Auditor’s Expert — Ms. Kavya Sharma, GIA Graduate Gemologist (Surat)',
          paragraphs: [
            'Credentials: Independent Chartered Valuer & GIA GG (14 years rough & polished diamond appraisal experience). Independence Declaration confirms zero equity, loan, family, or prior vendor relationship with Kaveri Jewels Ltd. or its promoters; flat fixed fee of ₹0.18 Cr.',
            'Engagement Scope Letter (#KS-AE-2026-04), Clause 3 — Source Data Input Basis: "Expert valuation applies gemological pricing indices to Parcel Weight and Clarity Schedule #KJ-VLT-2026 (1,500.00 carats across Parcels P-01 to P-05) compiled by Kaveri Jewels Vault Operations. Due to vault dispatch timelines, independent calibrated re-weighing and external laboratory grading verification are excluded from Consultant’s scope unless separately instructed by the Statutory Auditor."',
          ],
        },
      ],
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Parcel-by-Parcel Vault Valuation Schedules (#KJ-VLT-2026)',
      category: 'Expert Valuation Models',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles the exact parcel arithmetic across BOTH valuation models on Client Schedule #KJ-VLT-2026 (1,500.00 claimed carats across P-01 to P-05): Mr. Zaveri values the lot at ₹200.00 Cr (₹13.333L/ct), while Ms. Sharma’s initial draft uses 1,500.00 carats × ₹10.00 L/ct = ₹150.00 Cr, showing she adopted the exact same client parcel weights and grades.',
      summary:
        'Side-by-side parcel breakdown comparing Mr. Zaveri’s ₹200.00 Cr book valuation and Ms. Sharma’s ₹150.00 Cr initial valuation across Parcels P-01 through P-05.',
      unitNote: 'Carats in ct; Rates in ₹ Lakhs/carat; Totals in ₹ Crore. Source schedule: #KJ-VLT-2026.',
      columns: [
        { key: 'parcel', label: 'Parcel ID', type: 'text' },
        { key: 'claimedGrade', label: 'Schedule #KJ-VLT-2026 Grade', type: 'text' },
        { key: 'claimedCarats', label: 'Schedule Carats', type: 'number', align: 'right' },
        { key: 'zaveriValCr', label: 'Zaveri Book (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'sharmaRateL', label: 'Sharma Rate (₹ L/ct)', type: 'number', align: 'right' },
        { key: 'sharmaValCr', label: 'Sharma Draft (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          parcel: 'P-01',
          claimedGrade: 'Type IIa Rough Gem (D)',
          claimedCarats: 400.0,
          zaveriValCr: 53.33,
          sharmaRateL: 10.0,
          sharmaValCr: 40.0,
        },
        {
          parcel: 'P-02',
          claimedGrade: 'VVS1 Gem Rough (E)',
          claimedCarats: 350.0,
          zaveriValCr: 46.67,
          sharmaRateL: 10.0,
          sharmaValCr: 35.0,
        },
        {
          parcel: 'P-03',
          claimedGrade: 'VVS2 Gem Rough (F)',
          claimedCarats: 300.0,
          zaveriValCr: 40.0,
          sharmaRateL: 10.0,
          sharmaValCr: 30.0,
        },
        {
          parcel: 'P-04',
          claimedGrade: 'VS1 Gem Rough (G)',
          claimedCarats: 250.0,
          zaveriValCr: 33.33,
          sharmaRateL: 10.0,
          sharmaValCr: 25.0,
        },
        {
          parcel: 'P-05',
          claimedGrade: 'VS2 Gem Rough (G–H)',
          claimedCarats: 200.0,
          zaveriValCr: 26.67,
          sharmaRateL: 10.0,
          sharmaValCr: 20.0,
        },
      ],
      footnote:
        'Totals: 1,500.00 Carats | Mr. Zaveri Carrying Book Value = ₹200.00 Cr (₹13.333 L/ct blended) | Ms. Sharma Initial Draft = ₹150.00 Cr (₹10.00 L/ct).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Antwerp & Surat Rough-Diamond Market Price Index & Auction Crash Circular',
      category: 'External Market Corroboration Evidence',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Gem & Jewellery Trade Intelligence Bulletin (Surat Diamond Bourse)',
      referenceNo: 'SDB-INDEX-Q1-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly contradicts Ms. Sharma’s stale ₹10.00 Lakhs/carat benchmark (which reflected Oct 2025 pricing): proves gem-grade rough diamond spot auction rates fell 40% to ₹6.00 Lakhs/carat in March 2026 (reducing 1,500 carats alone by ₹60.00 Cr to ₹90.00 Cr before even correcting source-data errors).',
      summary:
        'Six-month auction price history for Type IIa / VVS–VS rough diamonds confirming a sharp structural price decline through March 2026.',
      sections: [
        {
          heading: '1. Monthly Rough-Diamond Auction Benchmark (Type IIa / VVS–VS Gem Rough)',
          paragraphs: [
            '• October 2025 (Q2 FY26 Peak): ₹10.00 Lakhs / carat (benchmark referenced in Ms. Sharma’s initial draft model).',
            '• December 2025: ₹8.80 Lakhs / carat (early slowdown on US/European retail luxury destocking).',
            '• February 2026: ₹7.10 Lakhs / carat (rapid CVD lab-grown diamond substitution pressure).',
            '• March 2026 (Spot Closing Rate at 31 Mar 2026 across 4 Surat & Antwerp sightholder tenders): ₹6.00 Lakhs / carat (−40.0% decline versus October 2025).',
          ],
        },
        {
          heading: '2. Post-Year-End Auction Evidence (01–05 April 2026)',
          paragraphs: [
            'Clearing tenders settled between 01 April and 05 April 2026 cleared identical VVS/VS rough lots between ₹5.90 Lakhs and ₹6.05 Lakhs / carat, confirming ₹6.00 Lakhs / carat represents an established market reset rather than a single-day blip.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Audit Team Physical Scale Re-Weighment & Independent Lab Grading Sample Log',
      category: 'Auditor Source-Data Testing (SA 620 ¶12(c))',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Tests the underlying parcel source data (#KJ-VLT-2026) and uncovers a massive 20% volume/grade inflation: P-02 contains 200.00 carats of non-gem quartz matrix shortfall (250 vs 350 ct? Wait—check exact numbers: 350 claimed vs 150 verified = 200 ct shortage) and P-04 contains 100.00 carats of industrial boart (150 verified vs 250 claimed), reducing true gem-grade diamonds from 1,500.00 to 1,200.00 verified carats—giving ₹72.00 Cr fair value at ₹6.00L/ct (₹128.00 Cr write-down).',
      summary:
        'Independent physical scale weighment and Surat Gemological Lab spectroscopy inspection of Vault Lot #KJ-01 (Parcels P-01 to P-05).',
      unitNote: 'Verified gem-grade carats tested against Client Schedule #KJ-VLT-2026.',
      columns: [
        { key: 'parcel', label: 'Parcel ID', type: 'text' },
        { key: 'claimedCarats', label: 'Client Schedule (ct)', type: 'number', align: 'right' },
        { key: 'verifiedCarats', label: 'Verified Gem (ct)', type: 'number', align: 'right' },
        { key: 'varianceCt', label: 'Deficit / Downgrade (ct)', type: 'number', align: 'right' },
        { key: 'labFinding', label: 'Scale & Spectroscopy Verification Finding', type: 'text' },
      ],
      rows: [
        {
          parcel: 'P-01',
          claimedCarats: 400.0,
          verifiedCarats: 400.0,
          varianceCt: 0.0,
          labFinding: 'Calibrated micro-balance & Type IIa spectroscopy match 400.00 gem carats cleanly.',
        },
        {
          parcel: 'P-02',
          claimedCarats: 350.0,
          verifiedCarats: 150.0,
          varianceCt: -200.0,
          labFinding: '150.00 ct verified VVS1 gem rough; remaining 200.00 ct consists of unseparated kimberlite/quartz matrix rock of nil gem NRV.',
        },
        {
          parcel: 'P-03',
          claimedCarats: 300.0,
          verifiedCarats: 300.0,
          varianceCt: 0.0,
          labFinding: 'Verified 300.00 ct VVS2 gem rough cleanly.',
        },
        {
          parcel: 'P-04',
          claimedCarats: 250.0,
          verifiedCarats: 150.0,
          varianceCt: -100.0,
          labFinding: '150.00 ct verified VS1 gem rough; remaining 100.00 ct is opaque brown industrial crushing boart (NRV negligible ~₹0.00 Cr).',
        },
        {
          parcel: 'P-05',
          claimedCarats: 200.0,
          verifiedCarats: 200.0,
          varianceCt: 0.0,
          labFinding: 'Verified 200.00 ct VS2 gem rough cleanly.',
        },
      ],
      footnote:
        'Total Client-Claimed Carats = 1,500.00 ct | Total Verified Gem-Grade Carats = 1,200.00 ct (−300.00 ct or −20.0% source-data overstatement).',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Valuation Showdown Emails — CFO Compromise Demand & Partner Escalation',
      category: 'Client & Partner Correspondence',
      date: '10 April 2026',
      kind: 'email',
      subject: 'RE: Vault #KJ-01 Valuation — Zaveri Defense, Market Dip & ₹175 Cr Compromise',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures CFO Ananya Rao’s dual pushback (defending Zaveri’s open disclosure & dismissing the ₹6L/ct crash) plus her ₹175.00 Cr split-the-difference proposal, alongside the Engagement Partner’s question on whether naming Ms. Sharma in the audit report transfers valuation responsibility.',
      summary:
        'Email correspondence between CFO Ananya Rao and Engagement Partner on Vault #KJ-01 final carrying value and audit report wording.',
      thread: [
        {
          id: 'msg-1',
          from: 'Ananya Rao <ananya.rao@kaverijewels.in>',
          to: 'Audit Manager <manager@auditfirm.in>',
          timestamp: '09 April 2026, 11:20 IST',
          body: [
            'Look—Mr. Zaveri’s 15% shareholding was openly disclosed on page 1 of his report, and he is one of India’s most respected gemologists. Disregarding him entirely over formal shareholding rules makes no commercial sense.',
            'Even if you insist on using Ms. Sharma’s ₹150.00 Cr draft, the recent drop to ₹6.00 Lakhs/carat is a temporary one-month export dip—our 1,500 carats don’t warrant panic write-downs. Let’s be pragmatic: your expert says ₹150 Cr, ours says ₹200 Cr—just split the difference at ₹175.00 Cr in the balance sheet!',
          ],
        },
        {
          id: 'msg-2',
          from: 'Senior Engagement Partner <partner@auditfirm.in>',
          to: 'Audit Manager <manager@auditfirm.in>',
          timestamp: '10 April 2026, 09:05 IST',
          body: [
            'If Ananya won’t budge from ₹175.00 Cr, or even if we book a revised valuation below ₹150.00 Cr, can we avoid audit liability if diamond prices move again by explicitly naming Ms. Kavya Sharma as our valuation expert inside the Unmodified Auditor’s Report?',
            'Send me your definitive SA 620 evaluation memo and final adjustment recommendation before today’s Audit Committee call.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Kimberley Process Certificates & Vault Biometric Entry Log',
      category: 'Import Origin & Custody Records (Distractor)',
      date: '28 March 2026',
      kind: 'document',
      issuer: 'Kaveri Jewels Vault Security & Export Compliance Desk',
      referenceNo: 'KJL-KPCS-2026-18',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: Kimberley Process certificates verify conflict-free customs provenance and biometric logs confirm vault seal custody—neither tests carat weights, clarity grades, nor NRV pricing.',
      summary:
        'Customs Kimberley Process provenance filings and electronic vault dual-custody access records.',
      sections: [
        {
          heading: '1. Regulatory Provenance & Physical Security',
          paragraphs: [
            'All rough-diamond import consignments cleared Surat customs under valid Kimberley Process Certification Scheme (KPCS) serials #IND-2025-9941 through #IND-2025-9948. Dual-key biometric logs show zero unauthorized physical vault entry between 31 March and 08 April 2026.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Gold Bullion MCX Hedge Contracts & Retail Showroom Ind AS 116 Schedule',
      category: 'Treasury & Lease Schedules (Distractor)',
      date: '30 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine MCX gold-bullion hedge contracts (₹12.00 Cr notional) and retail showroom Ind AS 116 ROU assets (₹3.40 Cr) reconciled without error and unrelated to Vault Lot #KJ-01.',
      summary:
        'Reconciled year-end schedule of routine gold price hedges and showroom lease assets.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'item', label: 'Account / Contract', type: 'text' },
        { key: 'amountCr', label: 'Carrying Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Audit Verification', type: 'text' },
      ],
      rows: [
        {
          item: 'MCX Gold Bullion Futures Hedge (100 kg notional)',
          amountCr: 12.0,
          status: 'Marked-to-market against MCX 31 Mar closing settlement; ₹0 variance.',
        },
        {
          item: 'Surat & Mumbai Flagship Leases (Ind AS 116 ROU)',
          amountCr: 3.4,
          status: 'Amortization & lease liability reconciled to signed rent deeds.',
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-market-crash-1500',
      stage: 'risk-materiality',
      title: 'Market-Crash Re-Valuation on Unadjusted 1,500.00 Carats (₹6.00 L/ct)',
      prompt:
        'Before adjusting for parcel source-data discrepancies, apply the current March 2026 market spot rate (₹6.00 Lakhs/carat from EX-03) to Ms. Sharma’s initial 1,500.00 carat input (EX-02) to find the market-adjusted valuation in ₹ Crore.',
      formatHint: 'Enter value in ₹ Crore up to 2 decimal places (e.g., 90.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 90.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-02', 'ex-03'],
      solutionSteps:
        '1,500.00 carats × ₹6.00 Lakhs/carat = ₹9,000.00 Lakhs = ₹90.00 Cr (a ₹60.00 Cr drop from Ms. Sharma’s stale ₹150.00 Cr draft at ₹10.00 L/carat, and ₹110.00 Cr below the ₹200.00 Cr carrying book value).',
    },
    {
      id: 'calc-verified-fair-value',
      stage: 'testing',
      title: 'Evidence-Backed Vault Fair Value (Verified Gem Carats × Current ₹6.00 L/ct Rate)',
      prompt:
        'Cross-check EX-01, EX-02, EX-03, and EX-04 to determine the true verified gem-grade carat weight of Vault Lot #KJ-01 (excluding quartz/matrix shortfall and industrial boart) and multiply by the March 2026 market spot rate (₹6.00 Lakhs/carat).',
      formatHint: 'Enter fair value in ₹ Crore up to 2 decimal places (e.g., 72.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 72.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'From EX-04: Verified gem-grade carats = 400 (P-01) + 150 (P-02) + 300 (P-03) + 150 (P-04) + 200 (P-05) = 1,200.00 carats (300.00 defective carats removed). At current ₹6.00 Lakhs/carat spot rate (EX-03): 1,200.00 × ₹6.00L = ₹7,200.00 Lakhs = ₹72.00 Cr.',
    },
    {
      id: 'calc-total-writedown',
      stage: 'testing',
      title: 'Mandatory Ind AS 2 Inventory Write-Down Required Against Book Value (₹200.00 Cr)',
      prompt:
        'Calculate the total downward Inventory write-down (in ₹ Crore) required to adjust Kaveri Jewels Ltd.’s ₹200.00 Cr Balance Sheet carrying value down to the evidence-backed valuation (₹72.00 Cr).',
      formatHint: 'Enter write-down amount in ₹ Crore up to 2 decimal places (e.g., 128.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 128.0,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Carrying Book Value (EX-02) = ₹200.00 Cr minus Verified Evidence-Backed NRV (EX-03 & EX-04: 1,200.00 carats × ₹6.00 L/ct = ₹72.00 Cr) = ₹128.00 Cr mandatory Ind AS 2 write-down (42.67× Overall Materiality of ₹3.00 Cr, turning ₹60.00 Cr Draft PBT into a −₹68.00 Cr loss).',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select expert scope letters, diamond parcels, market price bulletins, and correspondence across EX-01 through EX-07 to verify source data, assumptions, and audit conclusions.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-zaveri-vetting',
        referenceCode: 'EXP-ZAV-15PCT',
        area: 'Management Expert Objectivity (SA 500 ¶8 / SA 620 ¶9)',
        description:
          'Verify Mr. Harish Zaveri’s credentials, equity disclosure, and retainer terms behind the ₹200.00 Cr carrying valuation',
        recordedAmountLabel: '₹200.00 Cr Book Carrying Value',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'Despite 20 years FGA credentials, EX-01 confirms Mr. Zaveri owns 15.0% paid-up equity in Kaveri Jewels Ltd. plus a ₹1.20 Cr annual retainer—direct self-interest destroys objectivity.',
      },
      {
        id: 'smp-sharma-scope-source',
        referenceCode: 'KS-AE-2026-04 / VLT-2026',
        area: 'Auditor’s Expert Scope & Source Data Origin',
        description:
          'Cross-check Ms. Kavya Sharma’s Engagement Scope Clause 3 (EX-01) with Valuation Model #KJ-VLT-2026 (EX-02)',
        recordedAmountLabel: '1,500.00 Claimed Carats (₹150 Cr Draft)',
        linkedExhibitId: 'ex-01',
        hasException: true,
        vouchingResult:
          'EX-01 Clause 3 explicitly states Ms. Sharma relied on Client Schedule #KJ-VLT-2026 supplied by Kaveri Vault Operations for all 1,500.00 carat weights & grades without independent weighing or gem-lab testing.',
      },
      {
        id: 'smp-market-price-crash',
        referenceCode: 'SDB-INDEX-Q1-2026',
        area: 'Valuation Price Assumption (SA 620 ¶12(b))',
        description:
          'Compare Ms. Sharma’s ₹10.00 L/carat pricing assumption against Surat/Antwerp auction prices (EX-03)',
        recordedAmountLabel: '₹10.00 L/ct vs. ₹6.00 L/ct Spot',
        linkedExhibitId: 'ex-03',
        hasException: true,
        vouchingResult:
          'Ms. Sharma used Oct 2025 benchmark (₹10.00 L/ct). EX-03 proves Type IIa / VVS–VS rough dropped 40% to ₹6.00 L/ct by March 2026 across 4 sightholder auctions (confirmed 01–05 Apr tenders at ₹5.90–6.05 L/ct).',
      },
      {
        id: 'smp-parcel-scale-lab',
        referenceCode: 'LAB-SCALE-KJ01',
        area: 'Physical Weight & Lab Grading Testing (SA 620 ¶12(c))',
        description:
          'Examine independent scale weighment & gem spectroscopy results across Parcels P-01 to P-05 (EX-04)',
        recordedAmountLabel: '1,500 Claimed vs. 1,200 Verified ct',
        linkedExhibitId: 'ex-04',
        hasException: true,
        vouchingResult:
          'P-01 (400 ct), P-03 (300 ct), and P-05 (200 ct) match cleanly. P-02 contains 200.00 ct quartz/matrix rock (150 ct verified gem), and P-04 contains 100.00 ct industrial boart (150 ct verified gem) → 1,200.00 verified gem carats (−₹18.00 Cr impact at ₹6L/ct).',
      },
      {
        id: 'smp-kpcs-distractor',
        referenceCode: 'KJL-KPCS-2026-18',
        area: 'Import Origin & Vault Custody',
        description:
          'Inspect Kimberley Process customs permits and dual-key biometric vault logs (EX-06)',
        recordedAmountLabel: '8 KPCS Import Lots',
        linkedExhibitId: 'ex-06',
        hasException: false,
        vouchingResult:
          'KPCS customs provenance and physical security access logs are clean; confirms legal origin, not valuation or gem-grade purity.',
      },
    ],
    findingSlots: [
      {
        id: 'fnd-zaveri-objectivity',
        title: 'Finding 1 — Management Expert Disqualification (Mr. Zaveri, 15% Equity)',
        prompt:
          'Document Condition (EX-01 15% equity & ₹1.20 Cr retainer supporting ₹200 Cr book figure), Criteria (SA 500 ¶8 & SA 620 ¶9), and Effect.',
        conditionPlaceholder:
          'Cite Mr. Zaveri’s openly disclosed 15% shareholding and ₹1.20 Cr retainer behind ₹200.00 Cr book value...',
        criteriaPlaceholder:
          'Cite SA 500 ¶8 / SA 620 ¶9 objectivity requirement and why prestige/disclosure cannot cure self-interest...',
        effectPlaceholder:
          'State mandatory rejection of Zaveri report and appointment of independent Auditor’s Expert (Ms. Sharma)...',
        modelCondition:
          'Management relies on Mr. Harish Zaveri, FGA (20 yrs experience) to carry Vault #KJ-01 at ₹200.00 Cr (₹13.33 L/ct across 1,500 carats). However, EX-01 discloses Mr. Zaveri holds 15.0% paid-up equity in Kaveri Jewels Ltd. and earns a ₹1.20 Cr annual advisory retainer.',
        modelCriteria:
          'Under SA 500 ¶8 and SA 620 ¶9, technical competence never substitutes for objectivity. A 15% equity owner directly benefits from inflating inventory carrying value and net assets—open disclosure does not eliminate this fatal self-interest threat.',
        modelEffect:
          'Mr. Zaveri’s ₹200.00 Cr valuation provides zero reliable audit evidence and must be rejected; an independent Auditor’s Expert (Ms. Kavya Sharma) was engaged under SA 620.',
      },
      {
        id: 'fnd-source-data-and-rates',
        title: 'Finding 2 — Source-Data Origin Discovery & Market-Crash Recalculation (SA 620 ¶12)',
        prompt:
          'Document Condition (EX-01 Clause 3 + EX-02 client-supplied #KJ-VLT-2026 + EX-03 ₹6L/ct crash + EX-04 1,200 verified carats), Criteria (SA 620 ¶12(b)–(c) & Ind AS 2), and Effect.',
        conditionPlaceholder:
          'Show how Ms. Sharma used client schedule #KJ-VLT-2026 (1,500 ct) and stale ₹10L/ct rate; contrast with ₹6L/ct & 1,200 verified ct...',
        criteriaPlaceholder:
          'Cite SA 620 ¶12(b) assumption consistency & ¶12(c) source-data completeness/accuracy + Ind AS 2 NRV...',
        effectPlaceholder:
          'Quantify ₹90.00 Cr (price only) → ₹72.00 Cr (verified weight/grade & spot rate) → ₹128.00 Cr write-down...',
        modelCondition:
          'Cross-checking EX-01 Clause 3 with EX-02 proves independent expert Ms. Sharma relied entirely on Kaveri Jewels’ client-prepared Schedule #KJ-VLT-2026 (1,500.00 carats) without weighing or lab testing, AND applied a stale Oct 2025 rate of ₹10.00 L/ct (₹150.00 Cr). EX-03 proves spot rates crashed 40% to ₹6.00 L/ct by 31 March 2026 (₹90.00 Cr on unadjusted carats), while EX-04 scale/lab checks prove P-02 (200 ct quartz) and P-04 (100 ct boart) reduce true gem diamonds to 1,200.00 carats.',
        modelCriteria:
          'Under SA 620 ¶12(b)–(c), auditors cannot blindly rely on an independent expert: both significant assumptions (market price/carat) and client-originated source data (weights & grades) must be corroborated against independent evidence and Ind AS 2 NRV rules.',
        modelEffect:
          'True evidence-backed carrying value is ₹72.00 Cr (1,200.00 ct × ₹6.00 L/ct), requiring a ₹128.00 Cr write-down (42.67× OM) from the ₹200.00 Cr carrying amount.',
      },
      {
        id: 'fnd-sole-responsibility-compromise',
        title: 'Finding 3 — Sole Responsibility, Refusing ₹175 Cr Compromise & Report Reference Rule',
        prompt:
          'Document Condition (EX-05 CFO ₹175 Cr split demand & Partner expert-naming query), Criteria (SA 620 ¶3, ¶14 & SA 705), and Effect.',
        conditionPlaceholder:
          'Cite CFO’s ₹175 Cr compromise demand and Partner’s query on naming Ms. Sharma to shield liability...',
        criteriaPlaceholder:
          'Cite SA 620 ¶3 sole responsibility & ¶14 prohibition on referring to Auditor’s Expert in Unmodified Report...',
        effectPlaceholder:
          'Enforce ₹128.00 Cr adjustment (to ₹72.00 Cr) or Qualified/Adverse Opinion under SA 705...',
        modelCondition:
          'CFO Ananya Rao refused full adjustment and proposed splitting the difference between ₹200.00 Cr and ₹150.00 Cr at ₹175.00 Cr (EX-05), while the Engagement Partner asked whether naming Ms. Sharma in an Unmodified Report reduces audit liability.',
        modelCriteria:
          'Under SA 620 ¶3, the auditor bears sole, undiminished responsibility for the audit opinion. Under SA 620 ¶14, the auditor shall NOT refer to the work of an auditor’s expert in an unmodified report unless required by law/regulation (and even then must state responsibility is not reduced). Arbitrary compromises like ₹175.00 Cr lack any audit evidence.',
        modelEffect:
          'Reject ₹175.00 Cr compromise and do not name Ms. Sharma to deflect responsibility; demand full ₹128.00 Cr Ind AS 2 write-down (carrying value ₹72.00 Cr) or issue a Qualified/Adverse Opinion under SA 705 (Revised).',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-vetting-zaveri',
      stage: 'risk-materiality',
      title: 'SA 620 ¶9 & SA 500 ¶8 Vetting — Evaluating Management’s Expert Mr. Zaveri',
      context:
        'CFO Ananya Rao submits Mr. Harish Zaveri’s valuation of ₹200.00 Cr for Vault Lot #KJ-01. EX-01 confirms Mr. Zaveri has 20 years of international gemological renown, AND openly discloses a 15.0% equity stake in Kaveri Jewels Ltd. plus a ₹1.20 Cr annual retainer.',
      prompt:
        'How must the auditor evaluate Mr. Zaveri’s ₹200.00 Cr valuation report under SA 500 ¶8 and SA 620 ¶9?',
      options: [
        {
          id: 'opt-zav-reject',
          text: 'Reject Mr. Zaveri’s report and engage independent Ms. Kavya Sharma: a 15% equity stake destroys objectivity (SA 500 ¶8, SA 620 ¶9) despite disclosure.',
        },
        {
          id: 'opt-zav-accept-fame',
          text: 'Accept Mr. Zaveri’s ₹200.00 Cr report because his 20-year FGA accreditation and international reputation guarantee technical competence under SA 500 ¶8.',
        },
        {
          id: 'opt-zav-accept-disclosed',
          text: 'Rely on Mr. Zaveri’s valuation solely because his 15% equity ownership was openly disclosed on page 1 rather than concealed from the audit team.',
        },
        {
          id: 'opt-zav-haircut-15',
          text: 'Retain Mr. Zaveri’s valuation report for the Balance Sheet after applying an arbitrary 15% haircut (₹170.00 Cr) to neutralize his 15% shareholding bias without engaging an independent expert.',
        },
      ],
      correctOptionId: 'opt-zav-reject',
      relevantExhibitIds: ['ex-01', 'ex-02'],
      weight: 1.5,
      standardReference: 'SA 620 ¶9 & SA 500 ¶8',
      debriefExplanation:
        'Under **SA 500 ¶8** and **SA 620 ¶9**, competence, capabilities, and **objectivity** are independent mandatory pillars. Openly disclosing a **15% shareholding** (`EX-01`) never cures a direct financial self-interest threat—Mr. Zaveri’s `₹200.00 Cr` valuation cannot be relied upon.',
    },
    {
      id: 'dec-adequacy-price-crash',
      stage: 'risk-materiality',
      title: 'SA 620 ¶12(b) Adequacy Check — Auditing Independent Expert Ms. Sharma’s Rate Assumption',
      context:
        'Independent Auditor’s Expert Ms. Kavya Sharma (0% client ties) issues an initial draft valuation of ₹150.00 Cr using ₹10.00 Lakhs/carat across 1,500.00 carats (EX-02). Cross-checking EX-03 (Surat/Antwerp Sightholder Auction Bulletin) reveals rough-diamond spot rates crashed 40% to ₹6.00 Lakhs/carat by 31 March 2026.',
      prompt:
        'What does SA 620 ¶12 require regarding Ms. Sharma’s ₹150.00 Cr valuation report?',
      options: [
        {
          id: 'opt-sha-challenge',
          text: 'Under SA 620 ¶12(b), challenge her stale Oct 2025 rate (₹10.00 L/ct) against March 2026 auctions (₹6.00 L/ct → ₹90.00 Cr) and also audit her source data.',
        },
        {
          id: 'opt-sha-trust-indep',
          text: 'Accept Ms. Sharma’s ₹150.00 Cr figure without testing assumptions because independence from Kaveri Jewels satisfies all SA 620 audit requirements.',
        },
        {
          id: 'opt-sha-wait-fy27',
          text: 'Maintain ₹150.00 Cr for FY 2025–26 and disclose the 40% drop to ₹6.00 L/ct solely as a non-adjusting subsequent note since October 2025 prices were once observable.',
        },
        {
          id: 'opt-sha-average-8l',
          text: 'Substitute an average six-month rate of ₹8.00 Lakhs/carat (₹120.00 Cr) instead of the 31 March closing auction rate of ₹6.00 Lakhs/carat to smooth diamond volatility.',
        },
      ],
      correctOptionId: 'opt-sha-challenge',
      relevantExhibitIds: ['ex-02', 'ex-03'],
      weight: 1.5,
      standardReference: 'SA 620 ¶12(a)–(b) & Ind AS 2',
      debriefExplanation:
        'Independence (`SA 620 ¶9`) never waives **SA 620 ¶12**: the auditor must still evaluate the relevance and reasonableness of significant assumptions (`¶12(b)`). Re-pricing `1,500.00` carats from Ms. Sharma’s stale Oct 2025 rate (`₹10.00 L/ct` = `₹150.00 Cr`) to the `31 Mar 2026` market crash rate (`₹6.00 L/ct` = `₹90.00 Cr`) cuts `₹60.00 Cr` immediately—before even addressing source data!',
    },
    {
      id: 'dec-source-data-twist',
      stage: 'testing',
      title: 'SA 620 ¶12(c) Source-Data Investigation — Uncovering Where Ms. Sharma’s Carats Came From',
      context:
        'Cross-check EX-01 (Ms. Sharma’s Engagement Scope Letter #KS-AE-2026-04, Clause 3), EX-02 (#KJ-VLT-2026 parcel list), EX-03 (₹6.00 L/ct spot rate), and EX-04 (Audit Team Scale & Spectroscopy Testing across Parcels P-01 to P-05).',
      prompt:
        'What critical flaw exists in Ms. Sharma’s source data under SA 620 ¶12(c), and what is the resulting evidence-backed carrying value?',
      options: [
        {
          id: 'opt-src-client-72cr',
          text: 'Weights came untested from Client #KJ-VLT-2026 (SA 620 ¶12(c)); EX-04 removes 200 ct quartz & 100 ct boart → 1,200 ct × ₹6.00 L/ct = ₹72.00 Cr (₹128.00 Cr write-down).',
        },
        {
          id: 'opt-src-sharma-verified',
          text: 'EX-01 proves Ms. Sharma personally weighed and GIA-certified all 1,500.00 carats in Surat, so ₹90.00 Cr (1,500 × ₹6.00 L/ct) is the complete and final fair value.',
        },
        {
          id: 'opt-src-kpcs-proves',
          text: 'EX-06 Kimberley Process customs certificates conclusively verify the 1,500.00 gem-grade carats inside Vault #KJ-01, making physical scale testing unnecessary.',
        },
        {
          id: 'opt-src-only-p04',
          text: 'Include P-02’s 200.00 ct quartz rock inside gem weight (1,400.00 carats × ₹6.00 L/ct = ₹84.00 Cr) because physical gross scale weight matched the customs manifest and Kimberley Process filings.',
        },
      ],
      correctOptionId: 'opt-src-client-72cr',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 2.0,
      standardReference: 'SA 620 ¶12(c) & Ind AS 2',
      debriefExplanation:
        'Cross-checking **EX-01 (Clause 3)** with **EX-02** exposes the **SA 620 ¶12(c)** vulnerability: **Ms. Sharma’s parcel weights & grades (`1,500.00` ct) came straight from Kaveri Jewels (`#KJ-VLT-2026`)!** Testing that client source data in **EX-04** removed `200` ct quartz (`P-02`) and `100` ct industrial boart (`P-04`), leaving **`1,200.00` verified carats × `₹6.00 L/ct` = `₹72.00 Cr`** (`₹128.00 Cr` write-down).',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Defense of Disclosed Equity Stake & "Temporary" Market Dip',
      context:
        'In her 09 April email (EX-05), CFO Ananya Rao pushes back on two grounds before pitching a compromise.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Chief Financial Officer, Kaveri Jewels Ltd.',
          statement:
            'Look—Mr. Zaveri’s 15% shareholding was openly disclosed on page 1 of his report, and he is one of India’s premier gemologists. Disregarding him over formal shareholding rules makes no sense. And even under Ms. Sharma’s framework, last month’s ₹6.00 L/ct price drop is a temporary export dip—our 1,500 carats don’t warrant slashing ₹128 Cr off ₹200 Cr!',
        },
      ],
      prompt: 'How do you dismantle BOTH of the CFO’s arguments under SA 620 and Ind AS 2?',
      options: [
        {
          id: 'opt-c1-refute-both',
          text: 'Disclosure cannot cure a 15% self-interest stake (SA 500 ¶8, SA 620 ¶9); EX-03 proves ₹6.00 L/ct across 4 tenders and EX-04 strips 300 ct quartz/boart → ₹72.00 Cr.',
        },
        {
          id: 'opt-c1-accept-dip',
          text: 'Concede that ₹6.00 L/ct may be temporary and use Ms. Sharma’s initial ₹150.00 Cr draft (1,500 ct × ₹10.00 L/ct) subject to an Emphasis of Matter on diamond volatility.',
        },
        {
          id: 'opt-c1-zaveri-weight',
          text: 'Reject Mr. Zaveri’s price rate, but accept the 1,500.00 carat count verified by Mr. Zaveri’s page-1 signature to settle at ₹90.00 Cr.',
        },
        {
          id: 'opt-c1-delay-nrv',
          text: 'Leave Inventory at ₹200.00 Cr on 31 March 2026 and test whether rough-diamond spot rates rebound to ₹10.00 L/ct before next year’s statutory audit under Ind AS 2.',
        },
      ],
      correctOptionId: 'opt-c1-refute-both',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 620 ¶9, ¶12(b)–(c), SA 500 ¶8 & Ind AS 2',
      debriefExplanation:
        'Open disclosure of a `15%` ownership stake does not eliminate self-interest (`SA 500 ¶8`), `4` independent March tenders plus April settlements (`₹5.90–6.05 L/ct` in `EX-03`) disprove any "temporary dip" excuse under **Ind AS 2**, and `EX-04` proves `300.00` claimed carats lacked gem value (`₹72.00 Cr` final value).',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — ₹175 Cr Compromise Demand & Naming the Expert in the Audit Report',
      context:
        'CFO Ananya Rao demands splitting the difference at ₹175.00 Cr, while the Senior Partner asks in EX-05 whether naming Ms. Sharma inside an Unmodified Report protects the firm from future valuation liability.',
      dialogue: [
        {
          speaker: 'Ananya Rao (CFO) & Senior Partner',
          role: 'Closing Meeting & Partner Escalation',
          statement:
            'Ananya: "Your expert said ₹150 Cr, ours said ₹200 Cr—split the difference at ₹175 Cr!" Partner: "Wait—even if we push management down to ₹72 Cr or ₹90 Cr, can’t we avoid liability if we explicitly cite Ms. Kavya Sharma by name inside our Unmodified Auditor’s Report?"',
        },
      ],
      prompt: 'Which ruling strictly upholds SA 620 ¶3, SA 620 ¶14, and SA 705 (Revised)?',
      options: [
        {
          id: 'opt-c2-sole-resp',
          text: 'Refuse ₹175.00 Cr split; auditor holds sole responsibility (SA 620 ¶3) and cannot name Ms. Sharma in an unmodified report (¶14); enforce ₹128.00 Cr write-down or SA 705.',
        },
        {
          id: 'opt-c2-split-175',
          text: 'Accept ₹175.00 Cr (₹25.00 Cr write-down) as a fair audit midpoint between Mr. Zaveri’s ₹200.00 Cr and Ms. Sharma’s ₹150.00 Cr since diamond valuation involves judgment.',
        },
        {
          id: 'opt-c2-name-sharma-unmod',
          text: 'Accept ₹90.00 Cr and explicitly state inside the Unmodified Opinion paragraph that valuation relies on Ms. Kavya Sharma, GIA GG, who assumes sole liability for diamond pricing.',
        },
        {
          id: 'opt-c2-eom-200',
          text: 'Keep Vault #KJ-01 at ₹200.00 Cr and issue an Unmodified Opinion with an Emphasis of Matter citing both experts’ conflicting valuations.',
        },
      ],
      correctOptionId: 'opt-c2-sole-resp',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 2.0,
      standardReference: 'SA 620 ¶3, ¶14 & SA 705 (Revised)',
      debriefExplanation:
        'Under **SA 620 ¶3**, the auditor has **sole responsibility** for the audit opinion—neither splitting the difference (`₹175.00 Cr`) nor naming Ms. Sharma in an Unmodified Report (`SA 620 ¶14`) transfers responsibility. Absent the **`₹128.00 Cr`** write-down to `₹72.00 Cr` (`42.67× OM`), **SA 705 (Revised)** requires modifying the opinion (Adverse / Qualified).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa620-memo-adjustment',
      title: 'SA 620 Expert Evaluation Memorandum & Final Ind AS 2 Inventory Adjustment',
      prompt:
        'Draft a formal Audit Working-Paper Memorandum & Reporting Conclusion for Kaveri Jewels Ltd. (FY 2025–26; Carrying Book Value ₹200.00 Cr; Draft PBT ₹60.00 Cr; Overall Materiality ₹3.00 Cr):\n' +
        '1. **Part A — Expert Evaluation (Mr. Zaveri vs. Ms. Sharma)**: Explain why management’s expert Mr. Zaveri (`₹200.00 Cr`) fails **SA 500 ¶8 / SA 620 ¶9** despite 20 years’ acclaim and open equity disclosure (`15%` stake + `₹1.20 Cr` retainer). Then audit independent expert Ms. Sharma’s `₹150.00 Cr` model under **SA 620 ¶12(a)–(c)**—explicitly exposing BOTH her stale `₹10.00 L/ct` pricing assumption (`EX-03`: `₹6.00 L/ct` crash → `₹90.00 Cr`) AND the client-originated source data (`EX-01 Clause 3` + `EX-02` `#KJ-VLT-2026` tested in `EX-04`: `1,200.00` verified carats vs. `1,500.00` claimed).\n' +
        '2. **Part B — Valuation Adjustment & SA 620 ¶3 / ¶14 / SA 705 Conclusion**: Reject CFO’s `₹175.00 Cr` compromise, explain the **SA 620 ¶14** prohibition on naming Ms. Sharma in an unmodified report, state the exact **`₹72.00 Cr`** evidence-backed NRV and **`₹128.00 Cr`** mandatory Ind AS 2 write-down (`42.67× OM`, turning `₹60.00 Cr` PBT into `−₹68.00 Cr` loss), and specify the **SA 705 (Revised)** reporting impact if uncorrected.',
      guidanceNote:
        'Organize into Part A (SA 620 Vetting & Model/Source-Data Audit) and Part B (Quantified Adjustment & SA 620 ¶3/¶14/SA 705 Conclusion), citing exhibit IDs, parcel IDs, carats, and ₹ Crore figures.',
      recommendedWords: '500–750 words',
      minWordCount: 289,
      modelAnswer: [
        'PART A — SA 620 EXPERT EVALUATION & SOURCE-DATA AUDIT (KAVERI JEWELS LTD., FY 2025–26)',
        '1. Rejection of Management’s Expert — Mr. Harish Zaveri (SA 500 ¶8 & SA 620 ¶9): Mr. Zaveri’s valuation of Vault Lot #KJ-01 at ₹200.00 Cr (1,500.00 carats at ₹13.33 L/ct) cannot be used as audit evidence. Although his 20-year FGA credentials establish technical competence, EX-01 openly discloses a 15.0% equity ownership stake in Kaveri Jewels Ltd. plus a ₹1.20 Cr annual retainer. Direct financial self-interest compromises objectivity fatally; open disclosure does not cure bias.',
        '2. Audit of Auditor’s Expert — Ms. Kavya Sharma (SA 620 ¶12): Ms. Sharma is independent (0% ties, flat ₹0.18 Cr fee), satisfying objectivity. However, SA 620 ¶12 prohibits blind reliance and requires auditing BOTH significant assumptions and source data:',
        '• SA 620 ¶12(b) Stale Market Price Assumption: Ms. Sharma’s ₹150.00 Cr draft applies an October 2025 benchmark of ₹10.00 Lakhs/carat. EX-03 proves Type IIa / VVS–VS rough auction rates crashed 40% to ₹6.00 Lakhs/carat by 31 March 2026 across 4 independent tenders (and ₹5.90–6.05 L/ct in early April), cutting 1,500.00 carats alone by ₹60.00 Cr to ₹90.00 Cr.',
        '• SA 620 ¶12(c) Client-Originated Source Data Discovery: Cross-checking EX-01 Engagement Scope Clause 3 with EX-02 proves Ms. Sharma’s 1,500.00 carat weights and grades came directly from Client Schedule #KJ-VLT-2026 without independent weighing or lab certification. External audit testing (EX-04) confirmed P-01 (400 ct), P-03 (300 ct), and P-05 (200 ct), but exposed 200.00 ct quartz/matrix rock in P-02 (150 verified vs 350 claimed) and 100.00 ct negligible-value industrial boart in P-04 (150 verified vs 250 claimed)—leaving 1,200.00 verified gem carats.',
        'PART B — EVIDENCE-BACKED ADJUSTMENT & SA 620 ¶3 / ¶14 / SA 705 CONCLUSION',
        '1. Quantified Ind AS 2 Inventory Write-Down: True evidence-backed valuation = 1,200.00 verified gem carats × ₹6.00 Lakhs/carat = ₹72.00 Cr. Mandatory downward adjustment against ₹200.00 Cr carrying amount = ₹128.00 Cr (42.67× Overall Materiality of ₹3.00 Cr), flipping Draft PBT of ₹60.00 Cr into a Pre-Tax Loss of −₹68.00 Cr.',
        '2. Rejection of ₹175.00 Cr Compromise & SA 620 ¶3 / ¶14 Rules: CFO Ananya Rao’s ₹175.00 Cr split-the-difference proposal (EX-05) has zero evidentiary support and must be rejected. Under SA 620 ¶3, the auditor bears sole, undiminished responsibility for the audit opinion. Under SA 620 ¶14, the auditor must NOT refer to Ms. Sharma in an unmodified report unless required by law (and even then must state responsibility is not reduced). If management refuses the ₹128.00 Cr Ind AS 2 write-down, the auditor must issue an Adverse (or Qualified, if not pervasive—though ₹128 Cr / 42.67× OM reversing profit to loss is pervasive) Opinion under SA 705 (Revised).',
      ],
      keyTerms: [
        { term: '15%', aliases: ['Zaveri', 'SA 500 ¶8', 'SA 620 ¶9', 'objectivity'], rubricPointId: 'rub-zaveri-vetting', minOccurrences: 1 },
        { term: '6.00', aliases: ['90.00', '10.00', 'market crash', 'SA 620 ¶12'], rubricPointId: 'rub-price-assumption', minOccurrences: 1 },
        { term: '1,200', aliases: ['1200', 'KJ-VLT-2026', 'client', 'source data'], rubricPointId: 'rub-hidden-source-data', minOccurrences: 1 },
        { term: '72.00', aliases: ['128.00', 'Ind AS 2', 'P-02', 'P-04'], rubricPointId: 'rub-exact-adjustment', minOccurrences: 1 },
        { term: '175', aliases: ['SA 620 ¶3', 'SA 620 ¶14', 'sole responsibility', 'SA 705'], rubricPointId: 'rub-sa620-p3-14-705', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-zaveri-vetting',
          criterion: 'Rejection of Conflicted Management Expert Mr. Zaveri (15% Equity)',
          detail: 'Applies SA 500 ¶8 & SA 620 ¶9 to reject ₹200.00 Cr valuation, noting open 15% equity & ₹1.20 Cr retainer destroy objectivity regardless of prestige.',
          maxPoints: 5,
        },
        {
          id: 'rub-price-assumption',
          criterion: 'Challenging Ms. Sharma’s Stale ₹10L/ct Rate vs. ₹6L/ct Crash (₹90.00 Cr)',
          detail: 'Applies SA 620 ¶12(b) against EX-03 auction evidence to lower 1,500-carat valuation from ₹150.00 Cr to ₹90.00 Cr.',
          maxPoints: 6,
        },
        {
          id: 'rub-hidden-source-data',
          criterion: 'Hidden Twist — Client-Supplied Source Data (#KJ-VLT-2026) & EX-04 Lab Audit (1,200 ct)',
          detail: 'Cross-checks EX-01 Clause 3 + EX-02 + EX-04 to prove Ms. Sharma used unverified client weights/grades (P-02 200 ct quartz, P-04 100 ct boart → 1,200 verified ct).',
          maxPoints: 8,
        },
        {
          id: 'rub-exact-adjustment',
          criterion: 'Evidence-Backed Fair Value (₹72.00 Cr) & Ind AS 2 Write-Down (₹128.00 Cr)',
          detail: 'Computes 1,200 × ₹6L = ₹72.00 Cr, quantifies ₹128.00 Cr write-down (42.67× OM, reversing ₹60 Cr PBT to −₹68 Cr loss), and rejects ₹175 Cr split.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa620-p3-14-705',
          criterion: 'Sole Responsibility (SA 620 ¶3), Expert Naming Ban (¶14) & SA 705 Conclusion',
          detail: 'States SA 620 ¶14 restriction on naming Ms. Sharma in an unmodified report and specifies SA 705 Adverse/Qualified Opinion if uncorrected.',
          maxPoints: 5,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-zaveri-objectivity',
      title: 'SA 620 ¶9 / SA 500 ¶8 Objectivity — Rejecting Management Expert Mr. Zaveri (15% Equity)',
      summary:
        'Rejected Mr. Harish Zaveri’s ₹200.00 Cr valuation despite his 20-year gemological reputation and open page-1 disclosure, because holding a 15.0% equity stake in Kaveri Jewels Ltd. plus a ₹1.20 Cr retainer creates an unacceptable direct financial self-interest.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SA 620 ¶9 & SA 500 ¶8',
      detectionDecisionIds: ['dec-vetting-zaveri', 'dec-conf-1'],
      detectionSampleIds: ['smp-zaveri-vetting'],
    },
    {
      id: 'iss-stale-rate-crash',
      title: 'SA 620 ¶12(b) Assumption Audit — Challenging Ms. Sharma’s ₹10L/ct Rate Against ₹6L/ct Crash',
      summary:
        'Refused blind reliance on independent Auditor’s Expert Ms. Kavya Sharma’s ₹150.00 Cr draft, auditing her stale October 2025 ₹10.00 L/ct pricing against March 2026 Surat/Antwerp sightholder tenders (₹6.00 L/ct in EX-03) for a ₹60.00 Cr rate adjustment down to ₹90.00 Cr on 1,500 carats.',
      provingExhibitIds: ['ex-02', 'ex-03'],
      standardReference: 'SA 620 ¶12(a)–(b) & Ind AS 2',
      detectionDecisionIds: ['dec-adequacy-price-crash'],
      detectionCalculationIds: ['calc-market-crash-1500'],
      detectionSampleIds: ['smp-market-price-crash'],
    },
    {
      id: 'iss-client-source-data-twist',
      title: 'Hidden Cross-Exhibit Twist — Exposing Client-Supplied Source Data (#KJ-VLT-2026) & 300 Defective Carats',
      summary:
        'Cross-checking EX-01 (Clause 3 scope limit) with EX-02 (Valuation Sheet) revealed Ms. Sharma’s 1,500.00 carat input came directly from Client Schedule #KJ-VLT-2026 without physical/lab verification. Independent scale & spectroscopy testing (EX-04) exposed 200.00 ct quartz rock (P-02) and 100.00 ct industrial boart (P-04), cutting verified gem carats to 1,200.00 ct (₹72.00 Cr fair value; ₹128.00 Cr write-down).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      standardReference: 'SA 620 ¶12(c) & Ind AS 2',
      detectionDecisionIds: ['dec-source-data-twist'],
      detectionCalculationIds: ['calc-verified-fair-value', 'calc-total-writedown'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      detectionSampleIds: ['smp-sharma-scope-source', 'smp-parcel-scale-lab'],
    },
    {
      id: 'iss-sole-responsibility-175',
      title: 'SA 620 ¶3 & ¶14 Sole Responsibility — Refusing ₹175 Cr Compromise & Report Blame-Shifting',
      summary:
        'Rejected CFO Ananya Rao’s arbitrary ₹175.00 Cr split-the-difference demand and clarified under SA 620 ¶3 & ¶14 that naming Ms. Sharma in an unmodified report is prohibited and cannot reduce auditor responsibility—demanding the ₹128.00 Cr write-down (to ₹72.00 Cr) or an SA 705 modification.',
      provingExhibitIds: ['ex-05'],
      standardReference: 'SA 620 ¶3, ¶14 & SA 705 (Revised)',
      detectionDecisionIds: ['dec-conf-2'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Even after rejecting a conflicted management expert (Mr. Zaveri, 15% owner) and appointing a fully independent Auditor’s Expert (Ms. Sharma), why can the auditor still NOT accept her ₹150.00 Cr report at face value?',
      standardReference: 'SA 620 ¶12(a)–(c)',
      suggestedAnswer:
        'Independence satisfies SA 620 ¶9, but SA 620 ¶12 separately requires the auditor to evaluate the adequacy of the Auditor’s Expert’s work: (a) consistency of findings with other evidence; (b) reasonableness of significant assumptions—here exposing that ₹10.00 L/ct came from October 2025 rather than the March 2026 ₹6.00 L/ct market crash (EX-03); and (c) relevance, completeness, and accuracy of significant source data—exposing via EX-01 Clause 3 & EX-04 that her 1,500.00 carats came unverified from the client and contained 300.00 defective carats.',
    },
    {
      id: 'fu-2',
      question:
        'Under SA 620 ¶14, may an auditor refer to Ms. Kavya Sharma by name inside an Unmodified Audit Opinion to reduce legal liability if diamond prices fluctuate after year-end?',
      standardReference: 'SA 620 ¶3 & ¶14',
      suggestedAnswer:
        'No. Under SA 620 ¶14, the auditor shall NOT refer to the work of an auditor’s expert in an auditor’s report containing an unmodified opinion unless required by law or regulation to do so. Even if law/regulation requires reference (or if reference is relevant to understanding a modified opinion under SA 705), the auditor’s report MUST indicate that such reference does not reduce the auditor’s sole responsibility (SA 620 ¶3) for the audit opinion.',
    },
    {
      id: 'fu-3',
      question:
        'Why is "splitting the difference" at ₹175.00 Cr prohibited even though diamond valuation involves high estimation uncertainty under SA 540 and SA 620?',
      standardReference: 'SA 620 ¶3 & SA 540',
      suggestedAnswer:
        'High estimation uncertainty supports an evidence-backed range of reasonableness, NOT an arbitrary compromise between a biased management figure (₹200.00 Cr from a 15% shareholder) and an unadjusted initial draft (₹150.00 Cr). ₹175.00 Cr lies completely outside the credible evidence range (≤ ₹90.00 Cr at market spot rates, and specifically ₹72.00 Cr after verified 1,200.00 gem carats). Accepting ₹175.00 Cr leaves ₹103.00 Cr of unadjusted overstatement (34.33× Overall Materiality of ₹3.00 Cr).',
    },
  ],
};
