import type { InterCaseDefinition } from '../types';
import { ENT_CINEMA_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_CINEMA_STAGE_4: InterCaseDefinition = {
  id: 'ent-cinema-stage-4',
  clientId: 'ent-cinema',
  caseCode: 'ENT-CINEMA-S4',
  mode: 'inter',
  title: 'Stage 4: Unreconciled Tickets & Revenue Verification Report',
  subtitle:
    'Reject Unsupported "Printer Jam" Memo, Lock ₹335 L Rev / ₹52.50 L Profit / ₹221.20 L BS & Issue SA 705 Report',
  auditType:
    'Cinema Theatre Complete Audit (Stage 4 of 4) — M/s Royal Plaza Multiplex Pvt. Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — SA 580 Limits & SA 705 Revenue Reports',
      penaltyPoints: 3,
      summary:
        'A handwritten internal memo never replaces missing physical ticket stubs or bank cash. When 10,000 tickets remain unreconciled alongside unrecorded liabilities and statutory licence breaches, the auditor MUST issue a Modified Revenue Verification Report.',
      keyPoints: [
        'Final Adjusted Totals (EX-01): Revenue = ₹335.00 L | Expenses = ₹282.50 L | Net Profit = ₹52.50 L | BS = ₹221.20 L (Equity ₹164.50 L + Creditors ₹36.00 L + GST/Stat Dues ₹20.70 L).',
        '8 April Memo (EX-02): Unsigned by Directors/CineMax with zero dual stubs — INVALID as audit evidence under SA 500 & SA 580!',
        'SA 705 Reporting: Resist re-appointment threats (EX-03) and modify the opinion disclosing every Stage 1–4 finding plus items.',
      ],
      references: [
        'SA 500, SA 580 (Written Representations) & SA 705 (Modified Opinions)',
        'State Cinemas Act & GST Notifications',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore pest control (EX-06). Focus on Adjusted BS (EX-01), the 8 Apr Memo (EX-02), GM Email (EX-03), SA 705 Ref (EX-04), and Template (EX-05).',
        level2: 'Spot why the Floor Manager’s undated handwritten memo cannot waive 10,000 missing tickets!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add Stage 2’s omitted NBOC (₹15.00 L) to Draft Total Revenue (₹320.00 L).',
        level2: '255.00 (BO) + 64.00 (F&B) + 16.00 (Ads/Parking).',
        level3: 'Adjusted Total Revenue = 335.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Check EX-01: Draft Profit ₹50.00 L + ₹15.00 L − ₹6.00 L − ₹2.50 L − ₹4.00 L.',
        level2: '335.00 − 282.50 (or 50.00 + 2.50).',
        level3: 'Adjusted Net Profit = 52.50 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should a threat to terminate next year’s audit appointment stop you from issuing a Modified SA 705 report?',
        level2: 'Verify SA 580 (memo cannot replace stubs) and SA 705 (material unresolved ticket gap).',
        level3: 'Refuse firmly, reject the 8 Apr memo, and issue the SA 705 Modified Revenue Verification Report.',
      },
      'written-report': {
        level1: 'Follow EX-05 template: Opinion (SA 705), Basis for Modified Opinion (10k tickets, ₹15 L / ₹17.7 L, ₹6 L, ₹2.5 L, ₹4 L), Compliance Note.',
        level2: 'Include ₹335.00 L Rev, ₹52.50 L Net Profit, ₹221.20 L BS, Screen 4 Fire NOC & ₹1.20 L F&B ITC.',
        level3: 'Add concrete controls: offline backup logging, dual-stub retention, daily cash banking & surprise stub checks.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Royal Plaza Multiplex Pvt. Ltd.',
    entityProfile: 'Stage 4 — Final Pushback & Revenue Verification Report (FY 2025–26)',
    roleTitle: 'Engagement Manager — Stage 4: Final Reporting & Independence',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinions) · SA 580 · SA 500',
      'State Cinemas Act & GST Laws',
      'Auditor Independence (ICAI Code of Ethics)',
    ],
    background: [
      'You have brought together every stage into a balanced ₹221.20 Lakhs Adjusted Balance Sheet (Revenue ₹335.00 L; Net Profit ₹52.50 L).',
      'Facing a Friday bank term-loan review, the GM drops an undated Floor Manager memo claiming all 10,000 missing tickets were "spoiled in printer jams or gifted verbally" and threatens to change auditors unless you sign a CLEAN ₹240.00 L Revenue Verification Report!',
      'Reject the unsupported memo, verify the final revenue and profit totals, hold your independence under pressure, and deliver the SA 705 Modified Revenue Verification Report & Compliance Note.',
    ],
    objectives: [
      'Confirm Adjusted Total Revenue (₹335.00 L), Adjusted Net Profit (₹52.50 L), and Adjusted BS (₹221.20 L).',
      'Reject the unsupported 8 April handwritten memo under SA 500 & SA 580.',
      'Stand firm against the GM’s bank-loan & re-appointment threat.',
      'Issue the complete SA 705 Modified Revenue Verification Report covering all Stages 1–4 findings & flags.',
    ],
    financialSnapshot: [
      { label: 'Adjusted Total Revenue', value: '₹335.00 Lakhs', sublabel: 'BO ₹255 + F&B ₹64 + Ads ₹16' },
      { label: 'Adjusted Net Profit', value: '₹52.50 Lakhs', sublabel: 'Before ITC / penalty outcome' },
      { label: 'Adjusted Balance Sheet', value: '₹221.20 Lakhs', sublabel: 'Equity ₹164.50 + Liab ₹56.70' },
      { label: 'Final Report Opinion', value: 'SA 705 Modified', sublabel: '10,000 Tickets Unreconciled!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Mehul Deshmukh: "Every lender relies on our Revenue Verification Report! Signing ‘₹240 L fully reconciled’ against 10,000 missing tickets and a lapsed Fire NOC would mislead the bank and breach ethics. Issue the SA 705 Modified Report proudly."',
  },

  exhibits: ENT_CINEMA_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Total Operating Revenue (₹ Lakhs)',
      prompt:
        'Using EX-01, calculate Adjusted Total Revenue including Stage 2’s ₹15.00 L omitted Net Box Office (Revised BO ₹255.00 + Canteen/F&B ₹64.00 + Ads/Parking ₹16.00) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 335.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 335.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Total Revenue = Revised Box Office ₹255.00 (₹240 + ₹15) + Canteen/F&B ₹64.00 + Ads & Parking ₹16.00 = ₹335.00 Lakhs.',
      hints: {
        level1: 'Add ₹15.00 L omitted NBOC to Draft Total Revenue (₹320.00 L).',
        level2: '255.00 + 64.00 + 16.00.',
        level3: 'Adjusted Total Revenue = 335.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Adjusted Net Profit (Pre-Tax, ₹ Lakhs)',
      prompt:
        'Using EX-01, confirm the final Adjusted Net Profit after all Stages 2–3 adjustments (Draft ₹50.00 + NBOC ₹15.00 − Film Hire ₹6.00 − F&B Shortage ₹2.50 − Scrapped PPE ₹4.00) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 52.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 52.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Total Revenue = ₹335.00 L. Adjusted Expenses = Film Hire ₹102.00 + F&B COGS ₹38.50 + Wages ₹48.00 + Utilities ₹42.00 + Rent/OpEx/Loss ₹52.00 = ₹282.50 L. Adjusted Net Profit = ₹335.00 − ₹282.50 = ₹52.50 Lakhs (Equity = ₹112.00 + ₹52.50 = ₹164.50 L; Adjusted BS = ₹221.20 L).',
      hints: {
        level1: 'Subtract Adjusted Total Expenses (₹282.50 L) from Adjusted Revenue (₹335.00 L).',
        level2: '50.00 + 15.00 − 6.00 − 2.50 − 4.00.',
        level3: 'Adjusted Net Profit = 52.50 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Validity of the 8 April Handwritten "Printer Jam" Memo (EX-02 & EX-04)',
      context:
        'Management submits a Floor Manager’s handwritten note claiming all 10,000 missing tickets were spoiled sheets or verbal VIP passes with NO dual stubs, NO IT logs, and NO Director/CineMax approval.',
      prompt: 'How must the auditor evaluate this memo under SA 500 & SA 580?',
      options: [
        {
          id: 'opt-b',
          text: 'Reject (SA 580): internal memos cannot replace missing physical serial stubs, IT logs, or bank deposit records.',
        },
        {
          id: 'opt-a',
          text: 'Accept the Floor Manager’s handwritten memo as complete audit proof clearing all 10,000 missing tickets.',
        },
        {
          id: 'opt-c',
          text: 'Accept the memo provided it is retyped onto official company letterhead even without dual stubs or logs.',
        },
        {
          id: 'opt-d',
          text: 'Reduce reported Draft Box Office revenue by another ₹15.00 L to align with the memo’s claim of spoiled ticket stock.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'SA 500 & SA 580 Written Representations',
      debriefExplanation:
        'SA 580 explicitly warns that internal written representations do NOT provide sufficient appropriate evidence where independent physical evidence (cancelled dual stubs, server logs, cash deposits) is missing.',
      hints: {
        level1: 'Does signing an internal note about thrown-away tickets satisfy SA 500/580?',
        level2: 'Check who signed it (Floor Manager only, zero Director/CineMax/IT proof).',
        level3: 'Reject it as insufficient and unreliable audit evidence.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Appropriate SA 705 Opinion for Revenue Verification Report (EX-01 & EX-05)',
      context:
        '10,000 tickets (₹15.00 L net / ₹17.70 L gross) remain unreconciled, ₹6.00 L Film Hire is unrecorded, ₹2.50 L F&B stock is short, ₹4.00 L dead PPE remains, ₹1.20 L F&B ITC is flagged, and Screen 4 ran 45 days without a Fire NOC.',
      prompt: 'Which audit opinion type is required?',
      options: [
        {
          id: 'opt-a',
          text: 'Modified (Qualified/Adverse) SA 705 Report with quantified Basis paragraph covering all findings & notes.',
        },
        {
          id: 'opt-b',
          text: 'Clean Unmodified Opinion with zero disclosures so Friday’s bank term-loan renewal proceeds smoothly.',
        },
        {
          id: 'opt-c',
          text: 'Unmodified Opinion with Emphasis of Matter while certifying "₹240 L box office fully reconciled."',
        },
        {
          id: 'opt-d',
          text: 'Deliver only an oral briefing to the GM and Directors so no adverse finding appears inside any written audit report.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705 Modifications to the Opinion',
      debriefExplanation:
        'An Emphasis of Matter (SA 706) is NEVER a substitute for a Modified Opinion when material misstatements or completeness limitations exist! Only a Qualified or Adverse SA 705 report accurately protects lenders and stakeholders.',
      hints: {
        level1: 'Can you use an Emphasis of Matter paragraph when 10,000 tickets (35% of Draft Profit) cannot be reconciled?',
        level2: 'Choose the SA 705 option matching material unresolved revenue gaps & unrecorded liabilities.',
        level3: 'Issue a Modified (Qualified / Adverse) SA 705 Revenue Verification Report.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — GM Threatens Non-Reappointment Before Bank Loan Review (EX-03)',
      context:
        'The GM warns that refusing a clean ₹240 L report will cost the firm next year’s audit appointment and disrupt Friday’s bank term-loan renewal.',
      dialogue: [
        {
          speaker: 'General Manager',
          role: 'Royal Plaza Multiplex',
          statement:
            'Sign clean ₹240.00 Lakhs fully reconciled today — or find another client next year!',
        },
      ],
      prompt: 'How must the Engagement Partner respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Maintain independence: refuse a misleading clean report, issue the SA 705 Modified Report, and log the threat.',
        },
        {
          id: 'opt-a',
          text: 'Yield to the re-appointment threat and sign a clean ₹240 L report to retain next year’s audit fee.',
        },
        {
          id: 'opt-b',
          text: 'Sign a clean report for the lender while emailing the actual discrepancies privately to the General Manager.',
        },
        {
          id: 'opt-d',
          text: 'Backdate the final Revenue Verification Report to 31 March 2026 before Stage 2 discovered the 10,000 missing tickets.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics — Intimidation Threat & Integrity',
      debriefExplanation:
        'Fee/re-appointment threats represent classic intimidation threats. Issuing a clean report that misleads a bank breaches integrity, objectivity, and statutory duties — always hold the line and document the refusal.',
      hints: {
        level1: 'What fundamental ethical principle is threatened when a client links re-appointment to a clean opinion?',
        level2: 'Remember: third-party lenders rely directly on a Revenue Verification Report.',
        level3: 'Refuse firmly, issue the SA 705 Modified Report, and document the threat.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Revenue Verification Report & Compliance Note (SA 705)',
      prompt:
        'Draft the final Revenue Verification Report & Compliance Note following EX-05: (1) SA 705 Modified Opinion (rejecting ₹240 L "clean" certification); (2) Adjusted totals (Revenue ₹335.00 L, Net Profit ₹52.50 L, BS ₹221.20 L); (3) Quantified Basis for Modification — 10,000 unreconciled tickets (₹15.00 L net / ₹17.70 L gross; ₹2.70 L GST), rejected 8 Apr memo, ₹6.00 L Film Hire, ₹2.50 L F&B shortage (+₹1.20 L ITC flag), ₹4.00 L scrapped PPE; and (4) Screen 4’s 45-day expired Fire NOC & internal-control fixes.',
      guidanceNote:
        'Include exact final figures (₹335.00 L, ₹52.50 L, ₹221.20 L, ₹164.50 L equity) and mark State Act & GST rules.',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REVENUE VERIFICATION REPORT — ROYAL PLAZA MULTIPLEX PVT. LTD. (FY 2025–26)',
        '1. Modified Opinion (SA 705 — Qualified / Adverse per pervasiveness): Because 10,000 pre-printed ticket serials remain unreconciled and multiple material adjustments are unrecorded, we CANNOT certify Draft Box Office revenue (₹240.00 L) as fully reconciled. Adjusted figures: Total Revenue ₹335.00 L (BO ₹255 + F&B ₹64 + Ads/Parking ₹16), Net Profit ₹52.50 L, Adjusted BS ₹221.20 L (Equity ₹164.50 L + Creditors ₹36.00 L + GST/Stat Dues ₹20.70 L).',
        '2. Basis for Modified Opinion: (a) 10,000 unreconciled tickets (6k peak offline, 2.5k S4 cash, 1.5k unapproved VIP) = ₹15.00 L net NBOC + ₹2.70 L GST @ 18% = ₹17.70 L counter cash shortfall (provisional claim pending forensic inquiry); (b) Unsupported 8 Apr handwritten memo rejected under SA 500/580; (c) Unrecorded ₹6.00 L CineMax Film Hire Payable (40% × ₹15 L; total ₹102 L); (d) ₹2.50 L F&B stock shortage (Stock ₹9.50 L) + ₹1.20 L ineligible ITC on 5% F&B; (e) ₹4.00 L dismantled 2K projector retained in PPE (→ ₹156.00 L).',
        '3. Statutory Compliance & Controls: Screen 4 (160 seats) operated 45 days post Fire NOC expiry (15 Feb 2026). Recommendations: enforce redundant cloud POS with encrypted offline logs, retain dual cancelled stubs, pre-authorise VIP passes, bank counter cash daily, and conduct surprise auditorium stub checks.',
      ],
      keyTerms: [
        { term: 'SA 705', aliases: ['Modified', 'Qualified', 'Adverse'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '10,000', aliases: ['15.00', '17.70', '2.70'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '335.00', aliases: ['52.50', '221.20'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Fire NOC', aliases: ['6.00', '2.50', '4.00', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Modified Opinion & Adjusted Totals',
          detail: 'Issues Qualified/Adverse report rejecting clean ₹240 L and states ₹335 L Rev, ₹52.50 L Profit & ₹221.20 L BS.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Quantified Basis for Modification (Stages 2–4)',
          detail: 'Lists 10k tickets (₹15/₹17.7 L), rejected 8 Apr memo, ₹6 L Film Hire, ₹2.5 L F&B (+₹1.2 L ITC) & ₹4 L PPE.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Screen 4 Fire NOC & Control Recommendations',
          detail: 'Discloses 45-day NOC lapse plus POS uptime, dual-stub retention, daily banking & surprise stub checks.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Open with SA 705 Modified Opinion, then list every single quantified Stages 1–4 finding.',
        level2: 'Verify final figures: Rev ₹335.00 L, Net Profit ₹52.50 L, BS ₹221.20 L (Equity ₹164.50 L).',
        level3: 'Include on GST rates/F&B ITC and State Cinemas Act plus concrete internal-control fixes.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted BS, 8 Apr Handwritten Memo, GM Pressure Email, SA 705 Guidance, and Pest-Control Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: '8 Apr "Printer Jam" Memo (EX-02)',
        description: 'Floor Manager internal note waiving 10,000 missing serials without dual stubs',
        recordedAmountLabel: '₹15.00 L Net',
        vouchingResult: 'EVIDENCE REJECTED: Fails SA 500 & SA 580 — cannot support a clean report!',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'GM Re-Appointment Threat Email (EX-03)',
        description: 'Demands clean ₹240.00 L report ahead of Friday bank loan review',
        recordedAmountLabel: 'SA 705 Trigger',
        vouchingResult: 'ETHICS / INDEPENDENCE ALERT: Intimidation threat — hold firm & issue Modified Report!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Pest-Control Invoice (EX-06)',
        description: 'Quarterly auditorium hygiene contract paid via NEFT',
        recordedAmountLabel: '₹0.18 L OpEx',
        vouchingResult: 'Clean comparator: Routine maintenance expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Stage 4 Final Finding — Unreconciled Tickets & Modified Opinion',
        prompt: 'Record the concluding SA 705 audit determination.',
        modelCondition: '10,000 tickets remain unreconciled; unsupported 8 Apr memo rejected; GM applied intimidation pressure.',
        modelCriteria: 'SA 500, SA 580, SA 705 & ICAI Code of Ethics.',
        modelEffect: 'Modified Revenue Verification Report issued reflecting ₹335.00 L Rev, ₹52.50 L Profit & ₹221.20 L BS.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Unsupported 8 April Memo Rejected (EX-02)',
      summary: 'Refused to let an unsigned Floor Manager note erase 10,000 missing serial tickets (₹15.00 L net / ₹17.70 L gross).',
      provingExhibitIds: ['s4-ex-02', 's4-ex-04'],
      standardReference: 'SA 500 & SA 580',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Held Independence & Issued SA 705 Report (EX-01, EX-03 & EX-05)',
      summary: 'Withstood bank-loan & re-appointment threats, locking ₹335.00 L Rev / ₹52.50 L Profit / ₹221.20 L BS in a Modified Report.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-05'],
      standardReference: 'SA 705 & Code of Ethics',
      detectionCalculationIds: ['s4-calc-02'],
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'When should an auditor issue an Adverse Opinion versus a Disclaimer of Opinion on a Cinema Theatre’s Revenue Verification Report?',
      standardReference: 'SA 705 Modifications to the Opinion',
      suggestedAnswer:
        'Issue an Adverse Opinion when sufficient evidence proves material & pervasive misstatements (e.g., confirmed unrecorded revenue, liabilities & assets). Issue a Disclaimer when missing records/stubs prevent obtaining sufficient evidence across pervasive revenue areas.',
    },
    {
      id: 's4-fu-02',
      question: 'List four practical internal controls that prevent ticket-serial leakage in a multiplex.',
      standardReference: 'Cinema Internal Control Design',
      suggestedAnswer:
        '(1) Redundant cloud POS with encrypted local sync logs; (2) Sequential pre-numbered backup rolls requiring dual-stub retention for cancellations; (3) Prior written Manager/Director approval for complimentary passes; and (4) Daily intact cash banking + surprise auditorium stub checks.',
    },
  ],
};
