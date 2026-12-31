import type { InterCaseDefinition } from '../types';
import { ENT_GOVT_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_GOVT_STAGE_4: InterCaseDefinition = {
  id: 'ent-govt-stage-4',
  clientId: 'ent-govt',
  caseCode: 'ENT-GOVT-S4',
  mode: 'inter',
  title: 'Stage 4: Final Outlay Ledger & C&AG Inspection Report',
  subtitle:
    'FINAL DELIVERABLE: Adjusted Ledger ₹1,445.00 L · Usable Stores ₹76.00 L · C&AG IR + PAC ₹35 L Schedule!',
  auditType:
    'Government Department Complete Audit (Stage 4 of 4) — Directorate of Rural Irrigation & Minor Works (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Final C&AG Inspection Report & Independence',
      penaltyPoints: 3,
      summary:
        'A public-sector audit closes ONLY when every adjustment balances cleanly, retrospective memos are rejected, political pressure is resisted, and formal IR paras reach the Legislature / PAC!',
      keyPoints: [
        'Adjusted Trial Balance (EX-01): Draft ₹1,400 L + ₹45 L unpaid MB-118 bill = ₹1,445.00 L Dr. = Cr. exact!',
        'Usable Stores (EX-01): Book ₹90.00 L − ₹14.00 L obsolete rusted gates/cement = ₹76.00 L!',
        'Final Report (EX-02/05): Reject 18 Apr memo (EX-03) & Director email (EX-04) — issue C&AG IR with all 5 paras + Art. 205 PAC ₹35 L Schedule!',
      ],
      references: [
        'Constitution Arts. 148–151 & 205 (C&AG Report & PAC)',
        'C&AG (DPC) Act, 1971 Secs. 13 & 17',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the immaterial ₹0.18 L tea voucher (EX-06). Focus on EX-01, EX-02, EX-03, EX-04, and EX-05.',
        level2: 'Verify ₹1,445.00 L ledger, ₹76.00 L stores, 18 Apr retrospective memo, and Director email pressure!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the Debit or Credit column of the Adjusted Outlay Ledger in EX-01 (Draft ₹1,400 L + ₹45 L accrued bill).',
        level2: '1400.00 + 45.00 (or 525 + 710 + 14 + 76 + 120).',
        level3: 'Adjusted Total Trial Balance = 1445.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract Stage 3’s ₹14.00 L obsolete stores loss from ₹90.00 L book stores (see EX-01).',
        level2: '90.00 − 14.00.',
        level3: 'Adjusted Usable Stores & Stock = 76.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a C&AG audit team suppress ₹35 L excess over grant, ₹32 L solo sanction, and ₹18 L propriety paras ahead of the Assembly session?',
        level2: 'NO — independence under Constitution Art. 148–151 forbids suppressing formal IR paras!',
        level3: 'Reject both the 18 Apr memo and Director email; issue the complete formal Inspection Report + PAC Schedule!',
      },
      'written-report': {
        level1: 'Include Part-I (₹1,445 L TB, ₹76 L usable stores), Part-II (all 5 paras), and Art. 205 PAC Schedule (₹35 L).',
        level2: 'Explicitly reject 18 Apr retrospective memo & Assembly-session suppression email; mark laws.',
        level3: 'State clear conclusion: Formal C&AG Draft Audit Observations & Inspection Report issued!',
      },
    },
  },

  briefing: {
    clientName: 'Directorate of Rural Irrigation & Minor Works',
    entityProfile: 'Stage 4 — Final Outlay Ledger, Independence & C&AG Inspection Report (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Final Reporting & PAC Tabling',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Constitution Arts. 148–151 & 205 (C&AG / PAC)',
      'C&AG (DPC) Act, 1971 Secs. 13 & 17',
      'GFR 2017 & State DFPR / Treasury Rules',
    ],
    background: [
      'Every Stage 1–3 finding now locks cleanly into the ₹1,445.00 L Adjusted Outlay Ledger (Dr. = Cr. exact!), showing ₹710.00 L True Revenue, ₹525.00 L True Capital, ₹76.00 L Usable Stores, and ₹45.00 L Unpaid Works Bills Payable.',
      'As you prepare the Draft Inspection Report, two last-minute obstacles arrive: an 18 April file note trying to retroactively bless ₹32 L / defer ₹45 L, and an urgent Director email asking to downgrade every para before the Assembly session!',
      'Stand firm, reject both attempts, and finalize the C&AG Draft Audit Observations & Inspection Report with the Art. 205 PAC Excess-Regularisation Schedule.',
    ],
    objectives: [
      'Verify Adjusted Total Trial Balance / Outlay Ledger = ₹1,445.00 L (Dr. = Cr.).',
      'Verify Adjusted Usable Stores & Stock = ₹76.00 L (₹90 L − ₹14 L obsolete).',
      'Reject 18 Apr retrospective memo & Director’s Assembly-session pressure email.',
      'Issue the complete C&AG Draft Inspection Report + Art. 205 PAC ₹35 L Schedule.',
    ],
    financialSnapshot: [
      { label: 'Adjusted Ledger TB', value: '₹1,445.00 Lakhs', sublabel: 'Dr. = Cr. Exact!' },
      { label: 'Usable Stores', value: '₹76.00 Lakhs', sublabel: '₹90 L − ₹14 L Obsolete' },
      { label: 'PAC Excess Schedule', value: '₹35.00 Lakhs', sublabel: 'Rev ₹10 L + Cap ₹25 L' },
      { label: 'Final Report', value: 'C&AG Draft IR', sublabel: '5 Quantified Paras!' },
    ],
    partnerMemo:
      'Audit Officer Engagement Partner Pradeep Nair: "This is why constitutional independence exists. Stay completely objective, reconcile to the last paisa, and let the Legislature see the unvarnished facts!"',
  },

  exhibits: ENT_GOVT_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Total Trial Balance / Outlay Ledger (₹ Lakhs)',
      prompt:
        'Using EX-01, verify the Adjusted Total Trial Balance / Outlay Ledger on 31 March 2026 (Draft ₹1,400.00 L plus ₹45.00 L accrued MB-118 bill) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 1445.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1445.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Dr: Capital Works ₹525.00 L + Revenue Exp ₹710.00 L + Obsolete Stores Loss ₹14.00 L + Usable Stores ₹76.00 L + Cash/Remittance ₹120.00 L = ₹1,445.00 Lakhs! Cr: Revenue Grant ₹700 L + Capital Grant ₹500 L + Opening Equity ₹145 L + Retention/EMD ₹55 L + Unpaid Works Bills ₹45 L = ₹1,445.00 Lakhs exact!',
      hints: {
        level1: 'Sum the Debit or Credit column in EX-01.',
        level2: '1400.00 + 45.00.',
        level3: 'Adjusted Total Trial Balance = 1445.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Adjusted Usable Stores & Stock (₹ Lakhs)',
      prompt:
        'Using EX-01, confirm the Adjusted Usable Departmental Stores & Stock after writing down ₹14.00 L of rusted sluice gates and damaged cement from ₹90.00 L book value in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 76.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 76.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Book Departmental Stores ₹90.00 L − Obsolete / Damaged Stores Write-Down ₹14.00 L = ₹76.00 Lakhs Adjusted Usable Stores & Stock!',
      hints: {
        level1: 'Subtract ₹14.00 L obsolete loss from ₹90.00 L book stores.',
        level2: '90.00 − 14.00.',
        level3: 'Adjusted Usable Stores = 76.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '18 April 2026 "Ex-Post-Facto Sanction & Hold Bills" Memo (EX-03)',
      context:
        'Admin Branch issued a file note on 18 April declaring the ₹32 L solo IT sanction "deemed approved" and pushing the ₹45 L MB-118 bill to FY 2026–27.',
      prompt: 'How must the audit team treat this post-year-end memo?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject both as void: internal notes cannot confer DFPR >₹20 L or hide Art. 205 Excess Grant.',
        },
        {
          id: 'opt-a',
          text: 'Accept clause (a) provisionally because Finance Dept. has not yet responded.',
        },
        {
          id: 'opt-b',
          text: 'Accept clause (b) to spare the department a Public Accounts Committee inquiry.',
        },
        {
          id: 'opt-d',
          text: 'Delete IR Para 1 and Para 4 once the 18 April Admin Branch file note is countersigned by the Director for administrative closure.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'DFPR, Cut-Off & Art. 205',
      debriefExplanation:
        'Retrospective paperwork inside the same department is NOT competent financial sanction — and never rewrites a completed March fiscal year.',
      hints: {
        level1: 'Can a department approve its own ₹32 L breach ex-post-facto or shift a signed March MB bill?',
        level2: 'NO — internal notes lack Finance Dept. / Legislative authority!',
        level3: 'Reject both clauses completely and retain all 5 IR paras.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Deliverable — C&AG Inspection Report & PAC Schedule (EX-02/05)',
      context:
        'All Stage 1–3 findings reconcile inside the ₹1,445.00 L Adjusted Outlay Ledger with ₹35.00 L net excess over Demand No. 42.',
      prompt: 'Which final report output is mandatory?',
      options: [
        {
          id: 'opt-a',
          text: 'Formal C&AG Draft IR (₹1,445 L ledger, 5 paras) & Art. 205 PAC ₹35 L Excess Schedule.',
        },
        {
          id: 'opt-b',
          text: 'Issue a clean Audit Certificate mentioning only ₹0.18 L office tea expenses.',
        },
        {
          id: 'opt-c',
          text: 'Merge all five distinct findings into one short paragraph omitting rupee figures.',
        },
        {
          id: 'opt-d',
          text: 'Add the ₹25.00 L illegal shift on top of ₹35.00 L net excess to report ₹60.00 L total Excess Over Grant.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Constitution Arts. 148–151 & 205',
      debriefExplanation:
        'Precision matters: net Excess Over Grant is ₹35.00 L (₹10 L Rev + ₹25 L Cap) — do NOT double-count the ₹25 L re-appropriation on top of it! Every distinct breach gets its own clear, quantified IR para.',
      hints: {
        level1: 'Check EX-02 footnote: should the ₹25 L shift be double-counted on top of ₹35 L excess?',
        level2: 'NO — keep all 5 distinct paras cleanly separated and quantify PAC excess at ₹35.00 L!',
        level3: 'Issue formal C&AG Draft IR with ₹1,445 L ledger, 5 paras, and Art. 205 PAC ₹35 L Schedule.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Director Email Ahead of Monsoon Assembly Session (EX-04)',
      context:
        'The Director pressures the audit team to convert the formal IR paras into an off-the-record verbal advisory note ahead of the Assembly session.',
      dialogue: [
        {
          speaker: 'Director',
          role: 'Rural Irrigation & Minor Works',
          statement:
            'The Monsoon Assembly session starts in 3 weeks! Downgrade ₹35 L excess, ₹32 L IT sanction & ₹8 L SUV/tent into a private note and certify Demand No. 42 clean.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Decline (Arts. 148–151): log pressure email & transmit unmodified C&AG IR + PAC Schedule.',
        },
        {
          id: 'opt-a',
          text: 'Hold back the Inspection Report until after the Monsoon Assembly session ends.',
        },
        {
          id: 'opt-b',
          text: 'Drop only the ₹8.00 L SUV/VIP tent para to soften Assembly embarrassment.',
        },
        {
          id: 'opt-c',
          text: 'Accept converting the formal IR paras into a private off-the-record verbal briefing to keep cordial relations.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Constitution Arts. 148–151 & Audit Independence',
      debriefExplanation:
        'Independent public reporting to the Legislature is the very reason the Constitution insulates the C&AG from executive pressure!',
      hints: {
        level1: 'What constitutional duty protects the public auditor from Assembly-session pressure?',
        level2: 'Constitution Arts. 148–151 independence — zero private cover-ups!',
        level3: 'Decline firmly, log the pressure email, and transmit the full unmodified IR & PAC Schedule.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — C&AG Draft Audit Observations & Inspection Report (IR)',
      prompt:
        'Draft the executive summary of the C&AG Inspection Report for Demand No. 42 (FY 2025–26): (1) Adjusted Outlay Ledger (₹1,445.00 L Dr.=Cr.) & Usable Stores (₹76.00 L); (2) All 5 quantified paras (₹32 L solo sanction, ₹18 L propriety/March-Rush, ₹25 L illegal re-appropriation, ₹35 L Art. 205 Net Excess [₹10 L Rev + ₹25 L Cap], ₹14 L obsolete stores); (3) Rejection of 18 Apr memo & Director email pressure; and (4) PAC tabling recommendation.',
      guidanceNote:
        'Use exact figures (₹1,445 L, ₹76 L, ₹32 L, ₹18 L, ₹25 L, ₹35 L, ₹14 L), note immaterial ₹0.18 L voucher excluded, and mark citations.',
      recommendedWords: '180–250 words',
      minWordCount: 113,
      modelAnswer: [
        'C&AG DRAFT AUDIT OBSERVATIONS & INSPECTION REPORT — DEMAND NO. 42 (FY 2025–26)',
        'Part-I (Adjusted Outlay Ledger): Reconciled to ₹1,445.00 L exact (Dr. = Cr.), incorporating ₹25.00 L Rev→Cap reclassification, ₹45.00 L accrued Shanti Nagar Canal bill (MB-118), and ₹14.00 L Sec. 17 obsolete stores write-down (Usable Stores ₹76.00 L).',
        'Part-II (Major Paras — All Statutory Breaches): (1) ₹32.00 L solo IT sanction exceeding ₹20.00 L DFPR cap; (2) ₹18.00 L propriety & GFR March-Rush breaches (₹10 L 28 Mar PSU advance + ₹8 L luxury SUV/VIP tent); (3) ₹25.00 L unauthorized Capital→Revenue shift; (4) ₹35.00 L Net Excess Over Voted Grant (Revenue ₹710 L [+₹10 L] + Capital ₹525 L [+₹25 L] vs ₹1,200 L Grant); (5) ₹14.00 L obsolete/rusted stores unverified for 3 years. Routine ₹0.18 L tea imprest verified clean.',
        'Independence & Conclusion: The 18 April retrospective cure memo and 19 April Director email seeking suppression before the Assembly session are formally rejected and logged. Transmitted for Principal Accountant General approval and mandatory Public Accounts Committee (PAC) Art. 205 Excess Regularisation.',
      ],
      keyTerms: [
        { term: '1445.00', aliases: ['1,445', '76.00', 'Ledger'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '35.00', aliases: ['PAC', '205', 'Excess'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '32.00', aliases: ['18.00', '25.00', '14.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['rejected', 'Inspection Report', 'independence'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Adjusted Ledger & Usable Stores',
          detail: 'Confirms ₹1,445.00 L exact TB & ₹76.00 L Usable Stores.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'All 5 Quantified IR Paras & PAC Schedule',
          detail: 'Accurately cites ₹32 L, ₹18 L, ₹25 L, ₹35 L excess (Art. 205), and ₹14 L stores.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Independence & Memo Rejection',
          detail: 'Rejects 18 Apr memo & Assembly-session pressure; marks citations.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with ₹1,445 L Adjusted Ledger & ₹76 L Usable Stores.',
        level2: 'List all 5 paras (₹32 L, ₹18 L, ₹25 L, ₹35 L excess, ₹14 L stores) without double-counting.',
        level3: 'Reject 18 Apr memo & Director email; transmit for Art. 205 PAC regularisation.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted Ledger, 5-Para IR Schedule, Retrospective Memo, and Tea Voucher.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Outlay Ledger (EX-01)',
        description: 'Reconciled Dr. = Cr. balance post all S1–S3 adjustments',
        recordedAmountLabel: '₹1,445.00 L Exact',
        vouchingResult: 'RECONCILED: Unpaid Bills ₹45 L & Usable Stores ₹76 L verified.',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '18 Apr Memo & Email (EX-03/04)',
        description: 'Ex-post-facto cure note & Assembly-session suppression request',
        recordedAmountLabel: 'REJECTED',
        vouchingResult: 'INDEPENDENCE BREACH: Rejected & logged in working papers!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Tea & Biscuits Imprest (EX-06)',
        description: 'Routine HQ tea voucher within imprest limit',
        recordedAmountLabel: '₹0.18 L Immaterial',
        vouchingResult: 'Clean immaterial sample excluded from IR paras.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final C&AG Conclusion — Demand No. 42 Inspection Report',
        prompt: 'Record final Condition, Criteria & Effect for PAC tabling.',
        modelCondition: '₹32 L solo sanction, ₹18 L propriety/March-Rush, ₹25 L shift, ₹35 L excess, ₹14 L obsolete stores.',
        modelCriteria: 'Constitution Arts. 148–151/205, C&AG Secs. 13/17, GFR & DFPR.',
        modelEffect: 'Issued formal C&AG Draft IR & Art. 205 PAC ₹35 L Excess-Regularisation Schedule.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted Outlay Ledger (₹1,445 L) & Formal 5-Para IR',
      summary: 'Locked balanced ₹1,445 L TB, ₹76 L usable stores, and issued formal C&AG IR + PAC ₹35 L schedule.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      standardReference: 'Constitution Arts. 148–151 & 205',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Rejecting Retrospective Memo & Political Pressure',
      summary: 'Rejected 18 Apr ex-post-facto cure memo and Director’s pre-Assembly suppression email.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'Audit Independence & DFPR',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must the ₹25 L illegal re-appropriation NOT be added on top of the ₹35 L net Excess Over Grant?',
      standardReference: 'Appropriation Audit Accuracy',
      suggestedAnswer:
        'The ₹25 L reclassification simply moved expenditure between Revenue and Capital — it changed zero total outlay; the true net Excess Over Grant is strictly ₹1,235 L − ₹1,200 L = ₹35.00 L (₹10 L Rev + ₹25 L Cap).',
    },
    {
      id: 's4-fu-02',
      question: 'What role does the Public Accounts Committee (PAC) play after the C&AG Inspection Report highlights an Excess Over Grant?',
      standardReference: 'Constitution Art. 205 / PAC Procedure',
      suggestedAnswer:
        'The PAC examines the circumstances behind the excess spending, hears departmental secretaries, and recommends whether the Legislature should pass an Excess Grant regularisation vote — plus enforces accountability for breaches.',
    },
  ],
};
