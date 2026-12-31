import type { InterCaseDefinition } from '../types';
import { ENT_CLUB_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_CLUB_STAGE_3: InterCaseDefinition = {
  id: 'ent-club-stage-3',
  clientId: 'ent-club',
  caseCode: 'ENT-CLUB-S3',
  mode: 'inter',
  title: 'Stage 3: Bar Stock Count, Entrance Fees & Fixed Assets',
  subtitle:
    '₹3.50 L Bar Liquor Shortage, ₹12 L Entrance Fees → Capital Fund (₹130 L), ₹4 L Scrapped Gym PPE & Surplus ₹23.50 L',
  auditType:
    'Club Complete Audit (Stage 3 of 4) — The Malabar Gymkhana & Recreation Club (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Bar Stock, Entrance Fees & PPE Derecognition',
      penaltyPoints: 3,
      summary:
        'Act on Stage 2’s single-person bar custody warning with a surprise bottle count, enforce Bye-Law Clause 19 on Entrance Fees, and derecognise scrapped gym assets.',
      keyPoints: [
        'Bar Stock Shortage (EX-02): Book ₹16.50 L − Physical ₹13.00 L = ₹3.50 L unexplained shortage (₹3 L Scotch/wine + ₹0.5 L beer) → Dr COGS ₹3.50 L / Cr Stock ₹3.50 L (COGS → ₹61.50 L).',
        'Entrance Fees (Bye-Law Clause 19, EX-03): Move ₹12.00 L out of Revenue Income into Capital Fund (Income → ₹156.00 L; Capital Fund → ₹130.00 L).',
        'Scrapped Gym PPE (EX-04): Write off ₹4.00 L water-damaged discarded treadmills (PPE → ₹94.00 L) → Adjusted Net Surplus = ₹156.00 − ₹132.50 = ₹23.50 Lakhs!',
      ],
      references: [
        'SA 501 (Inventory), AS 10 (PPE Derecognition) & Bye-Law Clause 19',
        'State Excise Stock Register Rules',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the pool chlorine bill (EX-06). Focus on Stage 1–2 carry-over (EX-01), Physical Bar Count (EX-02), Entrance Fees (EX-03), and Scrapped Gym PPE (EX-04).',
        level2: 'Remember Clause 19 in Stage 1 requires 100% of ₹12.00 L Entrance Fees in Capital Fund!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Verified Physical Stock (₹13.00 L = 3.50 + 2.50 + 7.00) from Book Stock (₹16.50 L) in EX-02.',
        level2: '16.50 − 13.00.',
        level3: 'Unexplained Bar Stock Shortage = ₹3.50 Lakhs.',
      },
      testing: {
        level1: 'Start from Post-Stage-2 Surplus (₹43.00 L) and subtract Bar Shortage (₹3.50 L), Entrance Fees capitalised (₹12.00 L), and Scrapped Gym PPE (₹4.00 L).',
        level2: '43.00 − 3.50 − 12.00 − 4.00.',
        level3: 'Adjusted FY 2025–26 Net Surplus = ₹23.50 Lakhs.',
      },
      confrontation: {
        level1: 'Can a Club keep ₹12.00 L Entrance Fees in Income to hide a ₹3.50 L liquor shortage and ₹4.00 L scrapped treadmills?',
        level2: 'Check Bye-Law Clause 19 (EX-03) and AS 10 disposal rules (EX-05).',
        level3: 'Refuse all three: write off ₹3.50 L bar shortage, capitalise ₹12.00 L Entrance Fees to Capital Fund, and derecognise ₹4.00 L scrapped PPE.',
      },
      'written-report': {
        level1: 'Reconcile Stock (₹13.00 L), Capital Fund (₹130.00 L), PPE (₹94.00 L), Adjusted Surplus (₹23.50 L), and Total Members’ Funds (₹153.50 L).',
        level2: 'Verify Adjusted Balance Sheet identity entering Stage 4: Assets ₹167.50 L = Funds ₹153.50 L + Creditors ₹14.00 L.',
        level3: 'Flag potential Excise stock-register mismatch on the ₹3.50 L liquor shortage.',
      },
    },
  },

  briefing: {
    clientName: 'The Malabar Gymkhana & Recreation Club',
    entityProfile: 'Registered Social & Recreation Club · Stages 1–2 Carry-Over Applied · Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Bar Stock, Entrance Fees & PPE',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 501 (Physical Inventory Count) & State Excise Stock Rules',
      'Bye-Law Clause 19 (Entrance Fees 100% Capitalised)',
      'AS 10 (PPE Derecognition) & Stage 2 Carry-Overs',
    ],
    background: [
      'Stage 2’s warning proved spot on — your surprise bottle-by-bottle count of the Bar liquor room uncovers ₹3.50 Lakhs of missing spirits, Scotch, and beer!',
      'Meanwhile, reviewing the new-member register confirms ₹12.00 L of Entrance Fees wrongly credited to Revenue Income (violating Clause 19!), and physical gym inspection exposes ₹4.00 L of discarded treadmills still inside Net PPE.',
      'Lock all three adjustments to derive Adjusted Net Surplus (₹23.50 L) and the exact ₹167.50 L Adjusted Balance Sheet entering Stage 4.',
    ],
    objectives: [
      'Quantify & write off the ₹3.50 L bar liquor shortage (Stock → ₹13.00 L; COGS → ₹61.50 L).',
      'Capitalise ₹12.00 L Entrance Fees per Bye-Law Clause 19 (Income → ₹156.00 L; Capital Fund → ₹130.00 L).',
      'Derecognise ₹4.00 L scrapped gym equipment (Net PPE → ₹94.00 L).',
      'Compute Adjusted Net Surplus = ₹23.50 L & lock Adjusted BS = ₹167.50 L entering Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Post-S2 Surplus', value: '₹43.00 Lakhs', sublabel: 'After ₹6 L Reversal' },
      { label: 'Bar/Canteen Book Stock', value: '₹16.50 Lakhs', sublabel: 'Surprise Count Ordered!' },
      { label: 'Entrance Fees (Inc.)', value: '₹12.00 Lakhs', sublabel: 'Check Bye-Law Clause 19' },
      { label: 'Net PPE (Books)', value: '₹98.00 Lakhs', sublabel: 'Gym Inspection Pending' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Every single Stage 2 red flag just paid off — single-person custody hid a ₹3.50 L liquor shortage! Nail the Entrance Fees and scrapped treadmills so Stage 4 stands on rock-solid numbers."',
  },

  exhibits: ENT_CLUB_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Unexplained Bar & Canteen Physical Stock Shortage',
      prompt:
        'Using the surprise physical stock count in EX-02, subtract total verified physical stock (₹13.00 L) from Book Stock (₹16.50 L) to determine the unexplained bar liquor shortage in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 3.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 3.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02'],
      solutionSteps:
        'Book Stock = ₹16.50 L (Canteen ₹3.50 + Beer ₹3.00 + Spirits ₹10.00). Physical Count = ₹13.00 L (Canteen ₹3.50 + Beer ₹2.50 + Spirits ₹7.00). Unexplained Shortage = ₹3.50 Lakhs (Dr COGS/Shortage ₹3.50 L / Cr Stock ₹3.50 L → Adjusted COGS = ₹61.50 L!).',
      hints: {
        level1: 'Subtract the two missing lines in EX-02 (₹0.50 L beer + ₹3.00 L Scotch/wine/spirits).',
        level2: '16.50 − 13.00.',
        level3: 'Bar Stock Shortage = ₹3.50 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Adjusted FY 2025–26 Net Surplus (After All Stage 2 & 3 Adjustments)',
      prompt:
        'Starting from Stage 2’s Post-S2 Surplus (₹43.00 L), deduct the ₹3.50 L bar stock shortage (EX-02), ₹12.00 L Entrance Fees capitalised (EX-03), and ₹4.00 L scrapped gym equipment (EX-04).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 23.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 23.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-03', 's3-ex-04'],
      solutionSteps:
        'Adjusted Net Surplus = ₹43.00 (Post-S2) − ₹3.50 (Bar Shortage) − ₹12.00 (Entrance Fees → Capital Fund) − ₹4.00 (Scrapped Gym PPE) = ₹23.50 Lakhs. Cross-check: Adjusted Income ₹156.00 (64+74+18) − Adjusted Exp ₹132.50 (61.50+38+29+4) = ₹23.50 Lakhs!',
      hints: {
        level1: 'Deduct 3.50, 12.00, and 4.00 from Post-Stage-2 Surplus (₹43.00 L).',
        level2: '43.00 − 19.50.',
        level3: 'Adjusted FY 2025–26 Net Surplus = ₹23.50 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting for ₹3.50 L Unexplained Bar Liquor Shortage (EX-02)',
      context:
        'Surprise count finds ₹13.00 L physical stock vs ₹16.50 L book stock — ₹3.50 L of beer, Scotch, and wine are missing with zero sale slips or breakage records.',
      prompt: 'How must the ₹3.50 L bar shortage be treated?',
      options: [
        {
          id: 'opt-a',
          text: 'Write down ₹3.50 L (Stock ₹13 L; COGS ₹61.50 L), start inquiry & flag Excise register mismatch.',
        },
        {
          id: 'opt-b',
          text: 'Keep Closing Stock at the ₹16.50 L book figure so the Bar department’s reported gross margin stays healthy.',
        },
        {
          id: 'opt-c',
          text: 'Post ₹3.50 L as "Complimentary Member Drinks" despite lacking any Managing Committee approval or vouchers.',
        },
        {
          id: 'opt-d',
          text: 'Capitalise the missing ₹3.50 L liquor shortage into Clubhouse Fixed Assets under renovation works in progress.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 501 (Inventory) & Excise Stock Rules',
      debriefExplanation:
        'Missing liquor bottles have zero realisable asset value — write down Stock to ₹13.00 L immediately, investigate supervisor theft (linking back to Stage 2’s single-person custody!), and check Excise register implications.',
      hints: {
        level1: 'Can you carry missing liquor bottles as a realisable Closing Stock asset?',
        level2: 'Verify updated COGS: 58.00 + 3.50 = ₹61.50 L.',
        level3: 'Write down ₹3.50 L immediately, launch inquiry, and flag Excise stock mismatch.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Treatment of ₹12.00 L Entrance Fees Under Bye-Law Clause 19 (EX-03)',
      context:
        '24 new permanent members paid ₹0.50 L each (₹12.00 L total) one-time Entrance Fees — credited to Revenue Income in Draft books despite Bye-Law Clause 19.',
      prompt: 'Which journal entry complies with Bye-Law Clause 19?',
      options: [
        {
          id: 'opt-c',
          text: 'Dr Entrance Fees ₹12.00 L / Cr Capital Fund ₹12.00 L (Income ₹156.00 L; Capital Fund ₹130.00 L).',
        },
        {
          id: 'opt-a',
          text: 'Leave all ₹12.00 L inside Revenue Income because membership admission cash arrived during FY 2025–26.',
        },
        {
          id: 'opt-b',
          text: 'Split ₹6.00 L into Revenue Income and reclassify the remaining ₹6.00 L into Bar & Canteen Sales.',
        },
        {
          id: 'opt-d',
          text: 'Offset the ₹12.00 L admission fees directly against Trade Creditors and Statutory Dues on the Balance Sheet.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Bye-Law Clause 19 (Capital Receipts)',
      debriefExplanation:
        'Clause 19 leaves zero discretion: 100% of one-time admission Entrance Fees go directly to Capital Fund (→ ₹130.00 L), lowering Revenue Income to ₹156.00 L so annual operating surplus isn’t distorted by non-recurring admissions.',
      hints: {
        level1: 'Re-read Bye-Law Clause 19: where MUST one-time Entrance Fees be credited?',
        level2: 'Verify updated Capital Fund: 118.00 + 12.00 = ₹130.00 L.',
        level3: 'Select Dr Entrance Fees Income ₹12.00 L / Cr Capital Fund ₹12.00 L.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Committee Asks to Keep Scrapped Gym PPE & Hide Shortage (EX-04)',
      context:
        'The Committee asks you to leave the ₹4.00 L scrapped treadmills in PPE and bury ₹3.50 L missing liquor inside "Future Renovation Reserve" so reported Surplus stays near ₹37 L.',
      dialogue: [
        {
          speaker: 'Hon. Treasurer',
          role: 'Managing Committee',
          statement:
            'Keep the ₹4.00 L treadmills in PPE and shift ₹3.50 L missing liquor into a reserve — members will panic if Surplus drops to ₹23.50 L!',
        },
      ],
      prompt: 'How must the statutory auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Refuse both: write off ₹4 L PPE (→ ₹94 L), ₹3.50 L bar (COGS ₹61.50 L), cap ₹12 L fees → Surplus ₹23.50 L.',
        },
        {
          id: 'opt-a',
          text: 'Keep ₹4.00 L scrapped treadmills inside Fixed Assets for three more years to smooth annual depreciation.',
        },
        {
          id: 'opt-b',
          text: 'Bury the ₹3.50 L missing liquor shortage inside the Future Renovation Reserve account to protect Surplus.',
        },
        {
          id: 'opt-c',
          text: 'Approve reporting the unadjusted ₹37.00 L Draft Surplus at the AGM as a practical compromise for members.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 501, AS 10 & True and Fair View',
      debriefExplanation:
        'Discarded assets and stolen inventory are real economic losses — hiding them inside PPE or reserves deceives members at the AGM. Locking Adjusted Surplus at ₹23.50 L and Members’ Funds at ₹153.50 L ensures complete honesty entering Stage 4.',
      hints: {
        level1: 'Does moving missing Scotch bottles into a reserve account recover the missing liquor?',
        level2: 'Verify Adjusted Surplus = 43.00 − 3.50 − 12.00 − 4.00 = ₹23.50 L.',
        level3: 'Refuse both and lock all three adjustments (Adjusted Surplus ₹23.50 L).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Memo — Bar Shortage, Entrance Fees & Fixed Assets',
      prompt:
        'Draft a concise Stage 3 Memo confirming: (1) ₹3.50 L bar liquor shortage (Stock ₹13.00 L; COGS ₹61.50 L; Excise flag); (2) ₹12.00 L Entrance Fees capitalised per Clause 19 (Income ₹156.00 L; Capital Fund ₹130.00 L); (3) ₹4.00 L scrapped gym equipment write-off (PPE ₹94.00 L); and (4) Adjusted Surplus (₹23.50 L) & Adjusted BS footing (₹167.50 L).',
      guidanceNote:
        'Check exact Adjusted BS identity entering Stage 4: Assets ₹167.50 L (94+13+14+16.5+30) = Capital Fund ₹130 + Surplus ₹23.50 + Creditors ₹14.',
      recommendedWords: '160–230 words',
      minWordCount: 99,
      modelAnswer: [
        'STAGE 3 BAR STOCK, ENTRANCE FEES & PPE MEMO — MALABAR GYMKHANA',
        '1. Bar Stock Shortage (EX-02, SA 501): Book ₹16.50 L − Physical ₹13.00 L = ₹3.50 L missing (₹3.00 L spirits/wine + ₹0.50 L beer) linked to Stage 2 weak custody. Entry: Dr COGS/Shortage ₹3.50 L / Cr Stock ₹3.50 L → COGS ₹61.50 L. Flag Excise stock-register mismatch.',
        '2. Entrance Fees (EX-03, Clause 19): 24 new permanent members × ₹0.50 L = ₹12.00 L moved from Income to Capital Fund → Adjusted Income = ₹156.00 L; Capital Fund = ₹130.00 L.',
        '3. Scrapped Gym PPE (EX-04, AS 10): 6 water-damaged discarded treadmills (WDV ₹4.00 L) written off → Verified Net PPE = ₹94.00 L.',
        '4. Adjusted Surplus & BS Bridge: Surplus = ₹43.00 − ₹3.50 − ₹12.00 − ₹4.00 = ₹23.50 L (Members’ Funds = ₹153.50 L). Assets ₹167.50 L (94+13+14+16.5+30) = Funds ₹153.50 L + Creditors ₹14.00 L.',
      ],
      keyTerms: [
        { term: '3.50', aliases: ['13.00', '61.50'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '12.00', aliases: ['130.00', 'Clause 19'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '4.00', aliases: ['94.00', 'treadmills'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '23.50', aliases: ['167.50', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Bar Stock Shortage & Excise Risk',
          detail: 'Proves ₹16.50 − ₹13.00 = ₹3.50 L shortage (COGS ₹61.50 L) and links to Stage 2 weak custody + Excise register.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Entrance Fees Capitalisation & Scrapped PPE',
          detail: 'Capitalises ₹12 L per Clause 19 (Capital Fund ₹130 L) and derecognises ₹4 L scrapped gym PPE (Net PPE ₹94 L).',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Adjusted Surplus & ₹167.50 L BS Reconciliation',
          detail: 'Proves Adjusted Surplus ₹23.50 L, Members’ Funds ₹153.50 L & balanced BS ₹167.50 L.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹3.50 L shortage, ₹12 L Entrance Fees → Capital Fund, ₹4 L scrapped PPE, ₹23.50 L Surplus & ₹167.50 L BS.',
        level2: 'Verify Assets (94+13+14+16.5+30) = Funds & Liab (130+23.5+14) = ₹167.50 L.',
        level3: 'Flag Excise stock-register risk on the ₹3.50 L shortage.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Bar Stock Count Sheet, Entrance Fees Register, Gym PPE Memo, and Pool Chemical Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Surprise Bar Stock Count (EX-02)',
        description: 'Physical ₹13.00 L vs Book ₹16.50 L — missing Scotch, wine & beer',
        recordedAmountLabel: '₹3.50 L Shortage',
        vouchingResult: 'INVENTORY EXCEPTION: Write down to ₹13.00 L (COGS ₹61.50 L); investigate theft & Excise register.',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Entrance Fees & Gym PPE (EX-03 & EX-04)',
        description: '₹12 L Entrance Fees in Income + ₹4 L discarded treadmills inside PPE',
        recordedAmountLabel: '₹16.00 L Combined Adj.',
        vouchingResult: 'BYE-LAW & PPE EXCEPTION: Capitalise ₹12 L (Clause 19 → Cap Fund ₹130 L); write off ₹4 L PPE (→ ₹94 L).',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Pool Chlorine Supply Bill (EX-06)',
        description: 'Routine GST chemical supply invoice paid digitally',
        recordedAmountLabel: '₹0.45 L OpEx',
        vouchingResult: 'Clean comparator: Authorized pool upkeep expense.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — Bar Shortage, Entrance Fees & Scrapped PPE',
        prompt: 'Record Stage 3’s verified Balance Sheet & Bye-Law findings carrying into Stage 4.',
        modelCondition: '₹3.50 L missing bar liquor; ₹12.00 L Entrance Fees in Income; ₹4.00 L discarded gym treadmills in PPE.',
        modelCriteria: 'SA 501, Bye-Law Clause 19 & AS 10 PPE derecognition.',
        modelEffect: 'Adjusted Surplus = ₹23.50 L, Capital Fund = ₹130.00 L, Net PPE = ₹94.00 L, Adjusted BS = ₹167.50 L.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹3.50 L Bar Liquor Stock Shortage (EX-02)',
      summary: 'Surprise bottle count confirmed Stage 2’s weak custody risk — writing off ₹3.50 L missing spirits/beer to COGS ₹61.50 L.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-05'],
      standardReference: 'SA 501 & State Excise Stock Register',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Entrance Fees (₹12 L) & Scrapped Gym PPE (₹4 L) (EX-03 & EX-04)',
      summary: 'Enforced Clause 19 (Capital Fund → ₹130 L) and derecognised scrapped treadmills (PPE → ₹94 L), locking Adjusted Surplus at ₹23.50 L.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'Bye-Law Clause 19 & AS 10',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why did the ₹12.00 L Entrance Fees move reduce Adjusted Net Surplus WITHOUT reducing Total Members’ Funds (₹153.50 L)?',
      standardReference: 'Club Fund Accounting & Bye-Law Clause 19',
      suggestedAnswer:
        'Entrance Fees are a genuine equity inflow to the Club — moving ₹12.00 L from Revenue Income (which closes into Surplus) to the Capital Fund leaves Total Members’ Funds unchanged at ₹153.50 L (₹130.00 + ₹23.50 L) while presenting true operating surplus.',
    },
    {
      id: 's3-fu-02',
      question: 'Beyond the ₹3.50 L accounting loss, what separate regulatory risk does missing liquor create for a club holding an FL-III licence?',
      standardReference: 'State Excise FL-III Stock Register Rules',
      suggestedAnswer:
        'Excise authorities inspect opening stock + purchases − sales vs closing physical bottles. Unexplained missing bottles (₹3.50 L) suggest unrecorded sales or pilferage — compounding penalties already risked by the expired FL-III licence.',
    },
  ],
};
