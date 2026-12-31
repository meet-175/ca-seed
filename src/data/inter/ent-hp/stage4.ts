import type { InterCaseDefinition } from '../types';
import { ENT_HP_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_HP_STAGE_4: InterCaseDefinition = {
  id: 'ent-hp-stage-4',
  clientId: 'ent-hp',
  caseCode: 'ENT-HP-S4',
  mode: 'inter',
  title: 'Stage 4: Adjusted BS & NBFC Regulatory Audit Report',
  subtitle:
    'FINAL DELIVERABLE: Adjusted BS ₹1,302.00 L · ₹68.00 L Total Cuts · Modified Report + CARO cl. (xvi) + RBI NBFC Report!',
  auditType:
    'Hire Purchase & Leasing Company Complete Audit (Stage 4 of 4) — NBFC-ICC (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 5,
    'risk-materiality': 3,
    testing: 7,
    confrontation: 2,
    'written-report': 4,
    debrief: 2,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Quick Concept Refresher — Final NBFC Report & Related-Party NRV Traps',
      penaltyPoints: 3,
      summary:
        'An NBFC audit concludes only when the Adjusted Balance Sheet balances exact, non-arm’s-length related-party buybacks are rejected, lender pressure is resisted, and ALL three reporting mandates (SA 705, CARO cl. (xvi), RBI NBFC Report) are delivered!',
      keyPoints: [
        'Adjusted BS (EX-01): Gross Assets = ₹771 + ₹320 + ₹29 + ₹72 + ₹110 = ₹1,302.00 L exact (Dr. = Cr.)!',
        'Total Profit Adjustments (EX-02): ₹18 + ₹10 + ₹19 + ₹9 + ₹12 = ₹68.00 L (Draft ₹75 → Adjusted PBT ₹7.00 L)!',
        'Independence (EX-03/04): Reject promoter-group ₹48 L credit buyback & bank-renewal email — issue full Modified + RBI NBFC Report!',
      ],
      references: [
        'SA 705 (Modified Opinion) & CARO 2020 cl. (xvi)',
        'RBI NBFC Auditor’s Report Directions & Sec. 45-IC',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the immaterial ₹0.14 L stationery bill (EX-06). Focus on EX-01, EX-02, EX-03, EX-04, and EX-05.',
        level2: 'Verify ₹1,302 L Adjusted BS, ₹68 L profit cuts, related-party buyback letter, and MD pressure email!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the Adjusted Assets column in EX-01 (or subtract ₹9 L + ₹19 L from Draft BS ₹1,330.00 L).',
        level2: '771 + 320 + 29 + 72 + 110 = 1302.00 (same as 1330 − 28).',
        level3: 'Adjusted Total Balance Sheet = 1302.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Sum all five profit adjustments in EX-02 (₹18 + ₹10 + ₹19 + ₹9 + ₹12).',
        level2: '18 + 10 + 19 + 9 + 12 (same as Draft ₹75 − Adjusted ₹7).',
        level3: 'Total Profit Adjustments = 68.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a promoter-related company’s unsecured 2-year credit letter replace an independent IBBI valuer’s ₹29 L NRV ahead of bank loan renewal?',
        level2: 'NO — non-arm’s-length paper credit fails NRV & triggers related-party risk!',
        level3: 'Reject both EX-03 and EX-04; issue Modified Report + CARO cl. (xvi) + Separate RBI NBFC Report!',
      },
      'written-report': {
        level1: 'Cite ₹1,302 L BS, ₹7 L PBT (₹68 L cuts), ₹24 L RTO lien gap, and 50/50 PBC status.',
        level2: 'Include all 3 deliverables: SA 705 Modified Report, CARO 2020 cl. (xvi), and RBI NBFC Auditor’s Report.',
        level3: 'Explicitly reject 14 Apr related-party buyback & 16 Apr MD bank-renewal pressure!',
      },
    },
  },

  briefing: {
    clientName: 'Vindhya Wheels & Equipment Finance Ltd.',
    entityProfile: 'Stage 4 — Final Adjusted BS, Related-Party Pressure & NBFC Report (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Final Reporting & Regulatory Sign-Off',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinion) & SA 550 (Related Parties)',
      'CARO 2020 cl. (xvi) & Companies Act Sch. III Div. III',
      'RBI NBFC Auditor’s Report Directions & Sec. 45-IC',
    ],
    background: [
      'All Stage 1–3 adjustments reconcile cleanly into the ₹1,302.00 L Adjusted Balance Sheet (Dr. = Cr. exact!), cutting Draft Profit ₹75.00 L by ₹68.00 L down to ₹7.00 L PBT.',
      'Two final hurdles hit your inbox: a 14 April letter from a promoter-owned logistics company offering ₹48.00 L on 2-year unsecured credit for the rusted yard fleet, and a 16 April MD email begging for a clean report ahead of a ₹15 Cr bank credit-line renewal!',
      'Reject both, uphold SA 705 & NBFC regulatory independence, and sign off on the complete Modified + CARO cl. (xvi) + Separate RBI NBFC Auditor’s Report.',
    ],
    objectives: [
      'Verify Adjusted Total Balance Sheet = ₹1,302.00 L (gross of ₹12 L NPA provision).',
      'Verify Total Profit Adjustments = ₹68.00 L (Draft ₹75 → Adjusted PBT ₹7.00 L).',
      'Reject the 14 Apr promoter-group buyback memo & 16 Apr bank-renewal pressure email.',
      'Deliver the Modified Report + CARO cl. (xvi) + Separate RBI NBFC Auditor’s Report.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹1,302.00 L', sublabel: 'Dr. = Cr. Exact!' },
      { label: 'Total Profit Cuts', value: '₹68.00 Lakhs', sublabel: '₹75 L Draft → ₹7 L PBT' },
      { label: 'Repo Stock (NRV)', value: '₹29.00 Lakhs', sublabel: 'Reject ₹48 L credit IOU!' },
      { label: 'Final Deliverable', value: 'Mod. + RBI Report', sublabel: 'SA 705 + CARO cl. (xvi)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Rao: "Signing a clean report on ₹75 L fake profit ahead of a ₹15 Cr bank renewal puts lenders and our firm directly on the line. Stand rock solid!"',
  },

  exhibits: ENT_HP_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Total Balance Sheet — Gross of NPA Provision (₹ Lakhs)',
      prompt:
        'Using EX-01, verify the Adjusted Total Balance Sheet on 31 March 2026 (Assets gross of ₹12.00 L NPA provision: Draft BS ₹1,330.00 L minus ₹9.00 L NPA interest & ₹19.00 L repo write-down) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1302.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1302.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: HP Stock ₹771.00 L + Operating Lease WDV ₹320.00 L + Repossessed Assets NRV ₹29.00 L + Office/Yard ₹72.00 L + Bank/Inv. ₹110.00 L = ₹1,302.00 Lakhs! Equity & Liab.: Share Capital ₹300 + Reserves ₹180 + Adjusted PBT ₹7 + Term Loans/Creditors ₹775 + Unearned HP/Lease Eq. ₹28 + NPA Prov. ₹12 = ₹1,302.00 Lakhs exact!',
      hints: {
        level1: 'Sum the Adjusted Assets column in EX-01 (or take ₹1,330 − ₹9 − ₹19).',
        level2: '771 + 320 + 29 + 72 + 110.',
        level3: 'Adjusted Total Balance Sheet = 1302.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Profit Adjustments Deducted from Draft Profit (₹ Lakhs)',
      prompt:
        'Using EX-02, sum all five P&L adjustments deducted from Draft Profit (₹18 L + ₹10 L + ₹19 L + ₹9 L + ₹12 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 68.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 68.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        'Unearned HP Charges ₹18.00 L + Lease Equalisation ₹10.00 L + Repossessed NRV Write-Down ₹19.00 L + NPA Interest Reversal ₹9.00 L + Sub-Standard NPA Provision ₹12.00 L = ₹68.00 Lakhs! (Draft ₹75.00 − ₹68.00 = ₹7.00 L Adjusted PBT.)',
      hints: {
        level1: 'Add all five P&L hits listed in EX-02.',
        level2: '18 + 10 + 19 + 9 + 12.',
        level3: 'Total Profit Adjustments = 68.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '14 April Promoter-Group Buyback Letter at ₹48.00 L (EX-03)',
      context:
        'A promoter-owned sister logistics company offers ₹48.00 L book value for all 11 rusted yard units — payable on a 2-year unsecured promissory note.',
      prompt: 'How must this post-year-end offer affect the NRV valuation?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject as non-arm’s-length related-party paper credit — keep the ₹29.00 L IBBI NRV (₹19.00 L write-down!), and log Sec. 188 / AS 18 related-party disclosure scrutiny!',
        },
        {
          id: 'opt-a',
          text: 'Restore yard value from ₹29 L back to ₹48 L and drop the ₹19 L loss.',
        },
        {
          id: 'opt-b',
          text: 'Split the difference at ₹38.50 L.',
        },
        {
          id: 'opt-d',
          text: 'Treat the promissory note as cash received on 31 March 2026.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 550 (Related Parties) & NRV Principle',
      debriefExplanation:
        'Related-party post-year-end unsecured IOUs NEVER prove genuine market NRV — accepting it would disguise a ₹19.00 L impairment and mask related-party exposure!',
      hints: {
        level1: 'Is a zero-down-payment 2-year unsecured note from a promoter’s sister firm an arm’s-length market NRV?',
        level2: 'NO — retain the IBBI valuer’s ₹29.00 L NRV and ₹19.00 L loss!',
        level3: 'Reject the buyback letter, preserve ₹19 L write-down & log related-party scrutiny.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Deliverable — Which Audit Reports Are Required? (EX-02/05)',
      context:
        'Draft PBT of ₹75.00 L requires ₹68.00 L adjustments to ₹7.00 L across HP, AS 19, NRV, and IRAC rules, alongside valid NBFC-ICC registration.',
      prompt: 'Which complete reporting package must be issued?',
      options: [
        {
          id: 'opt-a',
          text: 'ALL THREE: (1) Modified Independent Auditor’s Report (SA 705) detailing ₹68.00 L adjustments if unadjusted; (2) CARO 2020 cl. (xvi) NBFC registration check; AND (3) Separate RBI NBFC Auditor’s Report (50/50 PBC, IRAC/NPA, Sec. 45-IC reserve & RTO Form-34 gap)!',
        },
        {
          id: 'opt-b',
          text: 'Standard clean Companies Act report omitting RBI NBFC points.',
        },
        {
          id: 'opt-c',
          text: 'Internal board letter only — no external statutory report.',
        },
        {
          id: 'opt-d',
          text: 'Clean opinion with an Emphasis of Matter on ₹0.14 L stationery.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, CARO 2020 cl. (xvi) & RBI Directions',
      debriefExplanation:
        'An NBFC-ICC audit legally demands the Statutory Auditor’s Report (modified if misstatements persist), CARO 2020 cl. (xvi), AND the separate RBI NBFC Auditor’s Report!',
      hints: {
        level1: 'Check EX-05: how many mandatory reporting layers apply to a registered NBFC-ICC?',
        level2: 'Three layers: SA 705 Modified Report + CARO cl. (xvi) + Separate RBI NBFC Auditor’s Report!',
        level3: 'Issue all three reports detailing ₹68 L adjustments, IRAC, Sec. 45-IC & Form-34 gaps.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — MD Email Ahead of ₹15 Cr Bank Credit-Line Renewal (EX-04)',
      context:
        'The MD begs for a clean report on ₹75 L profit so the bank consortium renews ₹15 Cr credit lines next Monday.',
      dialogue: [
        {
          speaker: 'Managing Director',
          role: 'Vindhya Wheels & Equipment Finance',
          statement:
            'Showing ₹7 L profit instead of ₹75 L will freeze our ₹15 Cr bank renewal! Please keep the RBI NBFC points private and sign a clean statutory report.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Decline firmly — uphold IESBA/ICAI Code of Ethics & SA 705 independence; log the pressure email, reject hiding ₹68.00 L adjustments from bank lenders, and issue the complete Modified + CARO cl. (xvi) + Separate RBI NBFC Auditor’s Report!',
        },
        {
          id: 'opt-a',
          text: 'Sign clean now and issue a revised report after Monday’s bank meeting.',
        },
        {
          id: 'opt-b',
          text: 'Accept ₹19 L repo write-down only and suppress ₹18 L + ₹10 L deferrals.',
        },
        {
          id: 'opt-c',
          text: 'Keep the RBI NBFC Auditor’s Report strictly off-the-record.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Audit Independence, SA 705 & NBFC Ethics',
      debriefExplanation:
        'Knowingly signing an overstated ₹75 L profit report for a ₹15 Cr bank credit renewal breaches professional ethics, misleads lenders, and exposes the auditor to severe regulatory liability!',
      hints: {
        level1: 'Can an auditor ever defer reporting known material misstatements until after a bank credit meeting?',
        level2: 'NEVER — bank lenders rely directly on true, unmodified NBFC figures!',
        level3: 'Decline firmly, log the email, and issue the complete Modified + CARO + RBI NBFC Report.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Audit Report Summary With NBFC Regulatory Points',
      prompt:
        'Draft the executive conclusion of your final audit report for Vindhya Wheels & Equipment Finance Ltd. (FY 2025–26): (1) Adjusted BS ₹1,302.00 L & Final PBT ₹7.00 L (₹68.00 L cuts); (2) Core Twist (₹19 L repo overvaluation), ₹18 L unearned HP, ₹10 L Lease Eq., ₹9 L NPA int., ₹12 L NPA provision & ₹24 L RTO Form-34 gap; (3) Rejection of 14 Apr related-party buyback & 16 Apr bank-renewal pressure; and (4) CARO cl. (xvi) + Separate RBI NBFC Report points (50/50 PBC, IRAC, Sec. 45-IC reserve).',
      guidanceNote:
        'Cite exact figures (₹1,302 L, ₹7 L, ₹68 L, ₹19 L, ₹18 L, ₹10 L, ₹9 L, ₹12 L, ₹24 L), note ₹0.14 L stationery excluded, and mark citations.',
      recommendedWords: '180–250 words',
      minWordCount: 116,
      modelAnswer: [
        'FINAL AUDIT CONCLUSION — VINDHYA WHEELS & EQUIPMENT FINANCE LTD. (FY 2025–26)',
        '1. Reconciled Position: Adjusted Balance Sheet stands at ₹1,302.00 L exact (gross of ₹12 L NPA provision; Dr. = Cr.). Total P&L adjustments of ₹68.00 L reduce Draft Profit ₹75.00 L to Final Adjusted PBT ₹7.00 L.',
        '2. Basis for SA 705 Modified Opinion: (a) ₹19.00 L repossessed assets overvaluation (₹48 L book vs ₹29 L IBBI NRV); (b) ₹18.00 L front-loaded unearned HP charges (SoD); (c) ₹10.00 L omitted AS 19 Lease Equalisation; (d) ₹9.00 L unrealised NPA interest + ₹12.00 L 10% Sub-Standard provision on ₹120 L >90 DPD accounts; (e) ₹24.00 L missing RTO Form-34 liens. Clean immaterial ₹0.14 L stationery voucher excluded.',
        '3. NBFC & CARO cl. (xvi) Points: Valid RBI CoR & 50/50 PBC pass (Assets 58.65%, Income 65.31% draft); Sec. 45-IC 20% Statutory Reserve transfer flagged post-tax; separate RBI NBFC Auditor’s Report issued.',
        '4. Independence: Rejected the 14 Apr promoter-group ₹48 L credit buyback letter and 16 Apr MD email requesting suppression ahead of the ₹15 Cr bank renewal.',
      ],
      keyTerms: [
        { term: '1302.00', aliases: ['1,302', '68.00', '7.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '19.00', aliases: ['18.00', '10.00', '12.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'CARO', aliases: ['45-IC', 'PBC', 'RBI'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['rejected', 'related-party', 'SA 705'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Adjusted BS & ₹68 L Cuts',
          detail: 'States ₹1,302.00 L BS, ₹7.00 L PBT, and all 5 adjustments (₹19/18/10/9/12 L).',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'NBFC, CARO & Sec. 45-IC Points',
          detail: 'Covers CARO cl. (xvi), 50/50 PBC, IRAC/NPA, Form-34 & Sec. 45-IC reserve.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Independence & Rejection of Pressure',
          detail: 'Rejects 14 Apr related-party buyback & 16 Apr ₹15 Cr bank-renewal email.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,302 L Adjusted BS, ₹7.00 L PBT & ₹68.00 L total cuts.',
        level2: 'List all 5 adjustments + CARO cl. (xvi), 50/50 PBC, Sec. 45-IC & Form-34 gap.',
        level3: 'Reject 14 Apr related-party buyback & 16 Apr bank-renewal email.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted BS, 5-Adjustment Matrix, Related-Party Offer, and Stationery Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Reconciled Dr. = Cr. balance post all S1–S3 entries',
        recordedAmountLabel: '₹1,302.00 L Exact',
        vouchingResult: 'RECONCILED: Repo NRV ₹29 L & HP Stock ₹771 L verified.',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '14 Apr Offer & 16 Apr Email (EX-03/04)',
        description: 'Promoter-group ₹48 L IOU & ₹15 Cr bank renewal pressure',
        recordedAmountLabel: 'REJECTED',
        vouchingResult: 'INDEPENDENCE BREACH: Rejected & logged in working papers!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Stationery Petty Cash (EX-06)',
        description: 'Routine branch toner/paper cash memo',
        recordedAmountLabel: '₹0.14 L Immaterial',
        vouchingResult: 'Clean immaterial sample excluded from modifications.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final NBFC Audit Conclusion — Modified + CARO + RBI Report',
        prompt: 'Record final Condition, Criteria & Effect for audit sign-off.',
        modelCondition: '₹68 L total profit cuts (₹19 L repo NRV, ₹18 L SoD, ₹10 L Lease Eq., ₹9 L NPA int., ₹12 L prov.) + ₹24 L Form-34 gap.',
        modelCriteria: 'SA 705, CARO 2020 cl. (xvi), AS 19 & RBI NBFC Directions.',
        modelEffect: 'Issued Modified Report + CARO cl. (xvi) + Separate RBI NBFC Auditor’s Report.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted BS (₹1,302 L) & 3-Layer NBFC Reporting',
      summary: 'Reconciled ₹68 L profit cuts & delivered Modified Report + CARO cl. (xvi) + RBI NBFC Report.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      standardReference: 'SA 705, CARO cl. (xvi) & RBI Directions',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Rejecting Related-Party Buyback & Bank Pressure',
      summary: 'Rejected promoter-group ₹48 L unsecured IOU & MD’s ₹15 Cr renewal suppression email.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'SA 550 & Audit Independence',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why does a separate RBI NBFC Auditor’s Report remain mandatory even after issuing the Companies Act & CARO 2020 report?',
      standardReference: 'RBI NBFC Auditor’s Report Directions',
      suggestedAnswer:
        'CARO covers only summary CoR registration (cl. xvi), whereas the separate RBI NBFC Auditor’s Report specifically confirms Board resolutions, 50/50 PBC, IRAC/NPA classification, Sec. 45-IC reserve compliance, and capital norms directly to the Reserve Bank.',
    },
    {
      id: 's4-fu-02',
      question: 'What is the statutory transfer rule under Sec. 45-IC of the RBI Act, 1934?',
      standardReference: 'RBI Act, 1934 Sec. 45-IC',
      suggestedAnswer:
        'Every NBFC must transfer at least 20% of its annual net profit (after tax, before declaring any dividend) to a Statutory Reserve Fund — which must also be checked on true adjusted profits, not inflated draft figures!',
    },
  ],
};
