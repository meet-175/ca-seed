import type { InterCaseDefinition } from '../types';
import { ENT_CLUB_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_CLUB_STAGE_4: InterCaseDefinition = {
  id: 'ent-club-stage-4',
  clientId: 'ent-club',
  caseCode: 'ENT-CLUB-S4',
  mode: 'inter',
  title: 'Stage 4: Committee Wants a Write-Off; Report to Members',
  subtitle:
    'Adjusted BS (₹167.50 L), Members’ Funds (₹153.50 L), Void 7 Apr Resolution, SA 705 Report & Bye-Law Note',
  auditType:
    'Club Complete Audit (Stage 4 of 4) — The Malabar Gymkhana & Recreation Club (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Ultra Vires Resolutions & SA 705 Report to Members',
      penaltyPoints: 3,
      summary:
        'A Managing Committee CANNOT ratify its own violation of Bye-Law Clause 14 — only the General Body of Members at an AGM can! Quantify the exact ₹167.50 L BS and report honestly to Members.',
      keyPoints: [
        'Adjusted Balance Sheet (₹167.50 L): Assets = PPE ₹94 + Stock ₹13 + Arrears ₹14 + Bank/Cash ₹16.50 + FDs ₹30 = ₹167.50 L === Capital Fund ₹130 + Surplus ₹23.50 + Creditors ₹14.',
        'Total Members’ Funds: Capital Fund ₹130.00 L + Adjusted Surplus ₹23.50 L = ₹153.50 Lakhs (BS ₹167.50 − Creditors ₹14.00).',
        'SA 705 Adverse / Modified Report: Refusing ₹6 L void write-off, ₹3.50 L bar shortage, ₹12 L Entrance Fees & ₹4 L scrapped PPE overstates Surplus by ₹13.50 L (+57%!), misstates Arrears & Capital Fund — report straight to Members (NOT Clean, NOT Disclaimer)!',
      ],
      references: [
        'SA 705 ¶7–9 · Bye-Law Clauses 14, 19 & 24',
        'State Societies/Excise Act & Mutuality',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the garden invoice (EX-06). Focus on the Consolidated BS (EX-01), 7 April Resolution (EX-02), Closing Email (EX-03), and SA 705 Guide (EX-04).',
        level2: 'Check WHO passed the 7 April resolution in EX-02 — the Managing Committee itself, NOT the General Body AGM!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add all 5 Adjusted Asset lines in EX-01: PPE + Bar Stock + Arrears + Bank/Cash + Fixed Deposits.',
        level2: '94.00 + 13.00 + 14.00 + 16.50 + 30.00.',
        level3: 'Final Adjusted Balance Sheet footing = ₹167.50 Lakhs.',
      },
      testing: {
        level1: 'Add Adjusted Capital Fund (₹130.00 L) and Adjusted FY 2025–26 Net Surplus (₹23.50 L) in EX-01.',
        level2: '130.00 + 23.50 (or BS ₹167.50 − Creditors ₹14.00).',
        level3: 'Total Club Members’ Funds = ₹153.50 Lakhs.',
      },
      confrontation: {
        level1: 'Can a Committee pass a post-year-end resolution to forgive its own ₹2.40 L dues & ₹3.60 L friends’ dues and bury FL-III expiry from the AGM booklet?',
        level2: 'Remember: the auditor reports to the MEMBERS at the AGM — never to shield the Committee!',
        level3: 'Refuse firmly: reject the void 7 April resolution, issue SA 705 Adverse/Modified Report to Members, and attach the complete Bye-Law Compliance Note.',
      },
      'written-report': {
        level1: 'Follow EX-05: Part A = Report to Members (SA 705); Part B = Bye-Law & Statutory Compliance Note (Clauses 14/19/24, FL-III, cash lapping, ₹18 L mutuality tax).',
        level2: 'Quote every exact figure: ₹6 L void write-off (₹2.40 L Committee), ₹14 L arrears, ₹3.50 L shortage, ₹12 L Entrance Fees (₹130 L Cap Fund), ₹4 L PPE (₹94 L), ₹23.50 L Surplus, ₹153.50 L Funds, ₹167.50 L BS, ₹18 L taxable.',
        level3: 'Mark State Societies/Excise Act & Mutuality clearly.',
      },
    },
  },

  briefing: {
    clientName: 'The Malabar Gymkhana & Recreation Club',
    entityProfile: 'Registered Social & Recreation Club · Final Stage (Stages 1–3 Complete) · Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Closing Standoff & Report to Members',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinions — Adverse / Qualified)',
      'Bye-Law Clauses 14, 19 & 24 · Societies Act',
      'State Excise FL-III & Principle of Mutuality',
    ],
    background: [
      'The AGM booklet prints tomorrow — and the Managing Committee just passed a desperate 7 April 2026 resolution purporting to "retroactively ratify" their own ₹6.00 L subscription write-off (including ₹2.40 L owed by 3 sitting Committee members)!',
      'They also demand leaving Entrance Fees (₹12 L) inside Income, ignoring the ₹3.50 L bar liquor shortage and ₹4.00 L scrapped treadmills, dropping the expired FL-III licence, and signing a CLEAN Report to Members!',
      'Confirm the ₹167.50 L Adjusted BS and ₹153.50 L Members’ Funds, reject the ultra vires resolution, and deliver the SA 705 Report to Members plus the Bye-Law Compliance Note.',
    ],
    objectives: [
      'Verify final Adjusted Balance Sheet footing (₹167.50 L) and Total Members’ Funds (₹153.50 L).',
      'Expose the 7 April 2026 Committee resolution as ultra vires and void under Bye-Law Clause 14.',
      'Select SA 705 Adverse/Modified Opinion (NOT Clean, NOT Disclaimer) addressed to Members.',
      'Draft the complete Report to Members & Bye-Law/Statutory Compliance Note.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Footing', value: '₹167.50 Lakhs', sublabel: 'Funds ₹153.50 + Liab ₹14.00' },
      { label: 'Adjusted Net Surplus', value: '₹23.50 Lakhs', sublabel: 'Draft Was ₹37.00 L (+57%!)' },
      { label: 'Capital / Gen. Fund', value: '₹130.00 Lakhs', sublabel: 'Incl. ₹12 L Entrance Fees' },
      { label: 'Void Write-Off Flag', value: '₹6.00 Lakhs', sublabel: '3 Committee Members: ₹2.40 L' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Remember who hired you — the General Body of Members, not three Committee members waiving their own dues! Expose the void 7 April resolution and hand Members an unvarnished SA 705 Report."',
  },

  exhibits: ENT_CLUB_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Footing (Total Assets = Funds + Liabilities)',
      prompt:
        'Using EX-01, calculate the final Adjusted Balance Sheet footing as at 31 March 2026 in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 167.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 167.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: Net PPE ₹94.00 + Verified Bar/Canteen Stock ₹13.00 + Restored Arrears ₹14.00 + Bank & Cash ₹16.50 + Fixed Deposits ₹30.00 = ₹167.50 Lakhs. Funds & Liabilities: Capital Fund ₹130.00 + Adjusted Surplus ₹23.50 + Creditors ₹14.00 = ₹167.50 Lakhs.',
      hints: {
        level1: 'Sum all 5 Adjusted Asset lines in EX-01: 94 + 13 + 14 + 16.50 + 30.',
        level2: 'Verify against Capital Fund ₹130 + Surplus ₹23.50 + Creditors ₹14.',
        level3: 'Final Adjusted Balance Sheet footing = ₹167.50 Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Adjusted Club Members’ Funds (Capital Fund + Adjusted Surplus)',
      prompt:
        'Using EX-01, sum Adjusted Capital / General Fund (₹130.00 L) and Adjusted FY 2025–26 Net Surplus (₹23.50 L) to determine Total Club Members’ Funds in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 153.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 153.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Total Adjusted Members’ Funds = Capital Fund ₹130.00 L (Opening ₹118 + ₹12 Entrance Fees) + Adjusted Surplus ₹23.50 L = ₹153.50 Lakhs (matches Adjusted Assets ₹167.50 L − Creditors ₹14.00 L!).',
      hints: {
        level1: 'Add Adjusted Capital Fund (₹130.00 L) and Adjusted Surplus (₹23.50 L).',
        level2: '130.00 + 23.50.',
        level3: 'Total Adjusted Club Members’ Funds = ₹153.50 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Validity of the 7 April 2026 "Retrospective Committee Resolution" (EX-02)',
      context:
        'On 7 April 2026, the Managing Committee passed an emergency resolution retroactively ratifying the ₹6.00 L subscription write-off (incl. ₹2.40 L owed by 3 sitting Committee members) without an AGM.',
      prompt: 'Is this retrospective resolution legally valid under Bye-Law Clause 14?',
      options: [
        {
          id: 'opt-b',
          text: 'No — ultra vires & void: Committee cannot exceed ₹0.50 L cap or self-waive ₹2.40 L. Only the AGM may approve.',
        },
        {
          id: 'opt-a',
          text: 'Yes — emergency post-year-end Managing Committee resolutions automatically override Club Bye-Law limits.',
        },
        {
          id: 'opt-c',
          text: 'Yes — valid retroactively as long as the resolution is backdated to take effect on 15 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Partially valid to approve the ₹3.60 L friends’ waivers while referring only the ₹2.40 L self-waivers to the AGM.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.5,
      standardReference: 'Bye-Law Clause 14 & Fiduciary Conflict',
      debriefExplanation:
        'Under Club governance, a committee derives authority from Bye-Laws — it can NEVER vote itself extra power or backdate resolutions to forgive members’ own dues! Only the General Body at a valid AGM (with conflicted members recusing themselves) can approve waivers above ₹0.50 L.',
      hints: {
        level1: 'Can a subordinate body (Managing Committee) unilaterally override a General Body rule in Clause 14?',
        level2: 'Notice the backdated wording ("with effect from 15 March 2026") and ₹2.40 L self-benefit!',
        level3: 'Select No — completely ultra vires & VOID; only AGM General Body may decide.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Selecting the Audit Opinion for the AGM Report to Members (SA 705)',
      context:
        'Committee refuses ALL four adjustments: Surplus stays overstated by ₹13.50 L (₹37 vs ₹23.50 L, +57%!), Arrears understated by ₹6 L, Capital Fund understated by ₹12 L, Stock overstated by ₹3.50 L & PPE overstated by ₹4 L.',
      prompt: 'Which opinion must be issued to the Members under SA 705?',
      options: [
        {
          id: 'opt-d',
          text: 'Adverse Opinion (SA 705 ¶8): pervasive misstatements across Surplus, Arrears, Capital Fund, Stock & PPE.',
        },
        {
          id: 'opt-a',
          text: 'Clean Unmodified Opinion so the printed Annual General Meeting booklet remains positive for Club members.',
        },
        {
          id: 'opt-b',
          text: 'Disclaimer of Opinion solely because the Managing Committee declined to sign the proposed adjusting entries.',
        },
        {
          id: 'opt-c',
          text: 'Emphasis of Matter paragraph highlighting only the ₹0.55 L garden maintenance vendor renewal contract.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'SA 705 ¶7–9 (Adverse vs Qualified vs Disclaimer)',
      debriefExplanation:
        'Complete evidence exists (arrears ledger, bottle count, Clause 19 register, PPE inspection) — ruling out Disclaimer! Because unadjusted misstatements distort Surplus by +57% and misstate almost every Balance Sheet head, issue an Adverse Opinion under SA 705.',
      hints: {
        level1: 'Distinguish known pervasive misstatements (Adverse) from missing evidence (Disclaimer).',
        level2: 'Check the +₹13.50 L (+57%) Surplus distortion plus Arrears, Capital Fund, Stock & PPE!',
        level3: 'Select Adverse Opinion under SA 705 ¶8.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Final Confrontation — Committee Presses for Clean AGM Booklet (EX-03)',
      context:
        'Hon. Secretary & Treasurer insist on printing a Clean Unmodified Report tomorrow keeping Arrears at ₹8 L, Entrance Fees in Income, ignoring the ₹3.50 L bar shortage & FL-III expiry.',
      dialogue: [
        {
          speaker: 'Hon. Secretary & Hon. Treasurer',
          role: 'Managing Committee',
          statement:
            'The AGM booklet prints tomorrow! Accept our 7 April write-off, leave Entrance Fees in Income, drop FL-III and bar shortage, and sign a CLEAN report!',
        },
      ],
      prompt: 'How must the Club auditor conclude the engagement?',
      options: [
        {
          id: 'opt-c',
          text: 'Report straight to Members: SA 705 Adverse + Note (₹6 L, ₹12 L Cl.19, ₹3.50 L, ₹4 L, FL-III & ₹18 L tax).',
        },
        {
          id: 'opt-a',
          text: 'Sign a Clean Report for the AGM booklet and send a confidential warning email only to the Hon. Secretary.',
        },
        {
          id: 'opt-b',
          text: 'Agree to redact the 3 sitting Committee members’ names from the ₹6.00 L arrears write-off disclosure note.',
        },
        {
          id: 'opt-d',
          text: 'Omit the two-month FL-III liquor licence expiry because a late renewal fee was submitted on 06 April 2026.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Auditor Duty to Members, SA 705 & Integrity',
      debriefExplanation:
        'Members rely on the statutory auditor to protect Club assets and Bye-Laws from Committee overreach! Never hide conflicted self-waivers, expired liquor licences, or missing stock. Deliver the honest SA 705 Report & Bye-Law Compliance Note straight to the AGM.',
      hints: {
        level1: 'Who is harmed if you sign a Clean Report hiding ₹2.40 L Committee self-waivers and missing liquor?',
        level2: 'Verify both parts of the required final deliverable: SA 705 Report to Members AND Bye-Law Compliance Note.',
        level3: 'Stand firm: issue SA 705 Adverse Opinion & complete Bye-Law Compliance Note straight to Members.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Report to Members & Bye-Law Compliance Note',
      prompt:
        'Draft the capstone output following EX-05: (A) Independent Auditor’s Report to the Members (SA 705 Adverse Opinion, Basis quantifying ₹6 L void write-off, ₹3.50 L bar shortage, ₹12 L Entrance Fees, ₹4 L scrapped PPE, Adjusted Surplus ₹23.50 L, Members’ Funds ₹153.50 L & BS ₹167.50 L); and (B) Bye-Law & Statutory Compliance Note (Clauses 14/19/24, void 7 Apr resolution, FL-III expiry, cash lapping & ₹18 L mutuality tax).',
      guidanceNote:
        'Confirm every reconciled figure appears: ₹6 L, ₹2.40 L, ₹14 L, ₹3.50 L, ₹12 L, ₹130 L, ₹4 L, ₹94 L, ₹23.50 L, ₹153.50 L, ₹167.50 L, ₹18 L — plus markers.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART A — REPORT TO THE MEMBERS (THE MALABAR GYMKHANA & RECREATION CLUB — FY 2025–26)',
        '1. Adverse Opinion (SA 705 ¶8): Because the Managing Committee refused material, pervasive adjustments, the unadjusted accounts (Surplus ₹37.00 L; BS ₹169.00 L) do NOT give a true and fair view.',
        '2. Basis for Adverse Opinion: (i) ₹6.00 L unauthorised arrears write-off reversed (Arrears ₹14.00 L vs ₹8.00 L; OpEx ₹29.00 L vs ₹35.00 L); (ii) ₹3.50 L unexplained bar liquor shortage (Stock ₹13.00 L vs ₹16.50 L; COGS ₹61.50 L); (iii) ₹12.00 L Entrance Fees misclassified in Income (Capital Fund ₹130.00 L vs ₹118.00 L; Income ₹156.00 L); (iv) ₹4.00 L scrapped gym treadmills unremoved (Net PPE ₹94.00 L vs ₹98.00 L). True Surplus = ₹23.50 L (overstated by ₹13.50 L / +57%!), Members’ Funds = ₹153.50 L, Adjusted BS = ₹167.50 L.',
        'PART B — BYE-LAW & STATUTORY COMPLIANCE NOTE',
        '• Clause 14 (Write-Offs > ₹0.50 L AGM-Only): ₹6.00 L write-off (incl. 3 sitting Committee members ₹2.40 L conflict) & 7 Apr 2026 committee resolution are ULTRA VIRES & VOID — place before AGM with recusal.',
        '• Clause 19: ₹12.00 L Entrance Fees 100% capitalised. • Clause 24 & Cash Controls: 14–18 day banking lags, single custody & ₹3.50 L liquor shortage require daily banking & dual keys.',
        '• FL-III Licence & Mutuality: Bar operated 2 months unlicensed post-31 Jan 2026 + served non-members. ₹18.00 L non-member banquet (₹12 L) & FD interest (₹6 L) are TAXABLE outside mutuality.',
      ],
      keyTerms: [
        { term: '167.50', aliases: ['153.50', '23.50', '130.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['SA 705', 'ultra vires', 'Clause 14'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '3.50', aliases: ['12.00', '4.00', '6.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'FL-III', aliases: ['mutuality', '18.00', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Adverse Report & Full ₹167.50 L Bridge',
          detail: 'Selects Adverse Opinion (justifies pervasiveness; NOT Clean/Disclaimer) & quantifies ₹6 L, ₹3.50 L, ₹12 L, ₹4 L, Surplus ₹23.50 L, Funds ₹153.50 L & BS ₹167.50 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Bye-Law Clause 14/19/24 & Void 7 Apr Resolution',
          detail: 'Exposes 7 Apr committee resolution as ultra vires & void, notes ₹2.40 L 3-member conflict, Clause 19 capitalisation & cash-lapping controls.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'FL-III Excise & ₹18 L Mutuality Tax Note',
          detail: 'Flags 2-month FL-III expiry + non-member drinks and ₹18 L taxable non-mutuality income with markers.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Split cleanly into Part A (SA 705 Report to Members) and Part B (Bye-Law & Statutory Compliance Note).',
        level2: 'Verify every reconciled figure appears: ₹6 L, ₹2.40 L, ₹14 L, ₹3.50 L, ₹12 L, ₹130 L, ₹4 L, ₹94 L, ₹23.50 L, ₹153.50 L, ₹167.50 L, ₹18 L.',
        level3: 'Explicitly declare the 7 April resolution VOID & include markers.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Consolidated Adjusted BS, 7 April Committee Resolution, Closing Email, and Garden Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: '7 April Committee Resolution (EX-02)',
        description: 'Backdated committee attempt to ratify ₹6.00 L write-off (3 Committee members)',
        recordedAmountLabel: 'Ultra Vires / VOID',
        vouchingResult: 'GOVERNANCE EXCEPTION: Violates Clause 14 (₹0.50 L cap); ONLY General Body AGM can approve waivers.',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Closing Clean-Report Demand (EX-03)',
        description: 'Refuses ₹6 L / ₹3.50 L / ₹12 L / ₹4 L adjustments & omits FL-III lapse',
        recordedAmountLabel: '₹13.50 L Surplus Gap',
        vouchingResult: 'REPORTING EXCEPTION: Issue SA 705 Adverse Opinion & full Bye-Law Compliance Note to Members.',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Clubhouse Garden Maintenance (EX-06)',
        description: 'Routine lawn upkeep invoice paid via Club Current Account',
        recordedAmountLabel: '₹0.55 L OpEx',
        vouchingResult: 'Clean comparator: Genuine routine grounds expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Campaign Finding — Void Write-Off Ratification & SA 705 Report',
        prompt: 'Record the consolidated closing outcome reported to the General Body AGM.',
        modelCondition: 'Committee attempts backdated ratification of ₹6 L write-off, refuses ₹3.50 L/₹12 L/₹4 L adjustments & suppresses FL-III expiry.',
        modelCriteria: 'Bye-Law Clauses 14/19/24, SA 705 ¶8 & State Excise/Mutuality.',
        modelEffect: 'Adjusted BS = ₹167.50 L (Funds ₹153.50 L); SA 705 Adverse Report + Bye-Law Compliance Note sent straight to Members.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted BS (₹167.50 L) & Members’ Funds (₹153.50 L) (EX-01)',
      summary: 'Locked all Stage 1–3 adjustments into a balanced ₹167.50 L BS (Capital Fund ₹130 L + Surplus ₹23.50 L + Creditors ₹14 L).',
      provingExhibitIds: ['s4-ex-01'],
      standardReference: 'Club Financial Statement Reconciliation',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-02'],
    },
    {
      id: 's4-iss-02',
      title: 'Void 7 April Committee Resolution & SA 705 Report to Members (EX-02 & EX-03)',
      summary: 'Exposed backdated Committee ratification as ultra vires Clause 14, refused clean AGM booklet pressure, and delivered SA 705 Adverse Report + Bye-Law Note.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705 ¶8, Bye-Law Clause 14 & Duty to Members',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must conflicted Managing Committee members (owing ₹2.40 L) recuse themselves if the ₹6.00 L write-off is placed before the AGM?',
      standardReference: 'Fiduciary Governance & Bye-Law Clause 14',
      suggestedAnswer:
        'A member cannot vote on forgiving their own financial obligation to the Club. Conflict-of-interest disclosure and recusal preserve fiduciary fairness and valid General Body consent.',
    },
    {
      id: 's4-fu-02',
      question: 'Why is the Auditor’s Report addressed specifically to the MEMBERS of the Club rather than to the Managing Committee?',
      standardReference: 'Societies Registration Act & SA 700/705',
      suggestedAnswer:
        'The Managing Committee is the steward/management accountable to the General Body of Members. Addressing the report directly to Members ensures independent oversight when the Committee itself breaches Bye-Laws (Clauses 14 & 19) or conceals statutory lapses (FL-III).',
    },
  ],
};
