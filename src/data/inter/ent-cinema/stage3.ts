import type { InterCaseDefinition } from '../types';
import { ENT_CINEMA_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_CINEMA_STAGE_3: InterCaseDefinition = {
  id: 'ent-cinema-stage-3',
  clientId: 'ent-cinema',
  caseCode: 'ENT-CINEMA-S3',
  mode: 'inter',
  title: 'Stage 3: Distributor Share, Canteen & Equipment',
  subtitle:
    'Unrecorded ₹6.00 L Film Hire Payable, ₹2.50 L F&B Stock Shortage (+ ITC Flag) & ₹4.00 L Scrapped Projector',
  auditType:
    'Cinema Theatre Complete Audit (Stage 3 of 4) — M/s Royal Plaza Multiplex Pvt. Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Film Hire Accrual, F&B Inventory & PPE',
      penaltyPoints: 3,
      summary:
        'A ticket reconciliation failure cascades straight into Distributor Share Payable, while poor counter controls often hide F&B stock shrinkage and ineligible GST ITC claims.',
      keyPoints: [
        'Distributor Ripple (EX-02): Revised NBOC ₹255.00 L × 40% = ₹102.00 L Film Hire vs ₹96.00 L booked → ₹6.00 L unrecorded liability!',
        'Canteen / F&B (EX-03): Book ₹12.00 L − Physical ₹9.50 L = ₹2.50 L shortage (COGS ₹36 → ₹38.50 L) + flag ₹1.20 L ITC wrongly claimed on 5% F&B.',
        'Scrapped 2K Projector (EX-04): Zero-salvage dismantled unit (₹4.00 L WDV) must be written off (PPE ₹160 → ₹156 L). Utilities ₹42.00 L (EX-05) are clean!',
      ],
      references: [
        'CineMax Clause 8 (40% NBOC) · AS 2 / SA 501 (Inventory)',
        'AS 10 (PPE Derecognition) · 5% Cinema F&B GST w/o ITC',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Skip clean utilities (EX-05) and uniform laundry (EX-06). Focus on EX-01 through EX-04.',
        level2: 'Check the ₹6.00 L extra distributor share, ₹2.50 L F&B shortage + ₹1.20 L ITC flag, and ₹4.00 L scrapped 2K projector.',
        level3: 'Flag EX-01 through EX-04; leave EX-05 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Multiply Stage 2’s omitted Net NBOC (₹15.00 L) by CineMax’s blended 40% revenue-share rate.',
        level2: '15.00 × 0.40 (or 102.00 − 96.00).',
        level3: 'Additional Distributor Share Payable = 6.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract the physical Canteen/F&B stock count (₹9.50 L) from the book balance (₹12.00 L).',
        level2: '12.00 − 9.50.',
        level3: 'Canteen / F&B Stock Shortage = 2.50 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Should you wait for CineMax to send a demand notice before accruing the ₹6.00 L liability, or keep a dead projector inside PPE?',
        level2: 'Apply prudence/accrual (Clause 8 already triggers liability!) and AS 10 derecognition.',
        level3: 'Accrue ₹6.00 L Film Hire, record ₹2.50 L F&B shortage, write off ₹4.00 L projector, and flag ₹1.20 L F&B ITC.',
      },
      'written-report': {
        level1: 'Bridge Draft Profit ₹50.00 L + ₹15.00 L NBOC − ₹6.00 L Film Hire − ₹2.50 L F&B − ₹4.00 L PPE = ₹52.50 L!',
        level2: 'Note clean utilities (₹42.00 L) and flag ₹1.20 L ineligible ITC on 5% F&B.',
        level3: 'State updated Creditors (₹36.00 L), Stock (₹9.50 L), and PPE (₹156.00 L).',
      },
    },
  },

  briefing: {
    clientName: 'M/s Royal Plaza Multiplex Pvt. Ltd.',
    entityProfile: 'Stage 3 — Distributor Share, Canteen Stock, F&B GST & Equipment (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Expenses, Stock & Liabilities',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'AS 2 (Inventory) · AS 10 (PPE Derecognition) · SA 501',
      'CineMax Clause 8 (40% NBOC Distributor Liability)',
      'GST 5% Cinema F&B Without ITC',
    ],
    background: [
      'Stage 2’s 10,000 missing tickets (₹15.00 L net) directly carry forward into Stage 3: under CineMax Clause 8, Royal Plaza owes 40% Film Hire on Revised NBOC (₹255.00 L)!',
      'Expanding substantive checks into areas sharing weak counter controls reveals a ₹2.50 L Canteen/F&B stock shortage (plus ₹1.20 L wrongly claimed ITC on 5% F&B supplies) and a dismantled 2K xenon projector (₹4.00 L WDV) still sitting in PPE.',
      'Quantify the unrecorded Film Hire and F&B shortage, verify clean utilities (₹42.00 L), and derive Adjusted Net Profit (₹52.50 L) ahead of Stage 4’s final confrontation.',
    ],
    objectives: [
      'Accrue ₹6.00 L additional Film Hire Payable (40% × ₹15.00 L omitted NBOC; total ₹102.00 L).',
      'Record ₹2.50 L Canteen/F&B stock shortage (₹12.00 L → ₹9.50 L) and flag ₹1.20 L F&B ITC reversal.',
      'Derecognise the ₹4.00 L scrapped 2K projector (PPE ₹160.00 L → ₹156.00 L).',
      'Confirm Utilities (₹42.00 L) reconcile cleanly and compute Adjusted Net Profit (₹52.50 L).',
    ],
    financialSnapshot: [
      { label: 'Extra Film Hire', value: '+₹6.00 Lakhs', sublabel: '40% × ₹15.00 L missing NBOC' },
      { label: 'F&B Stock Shortage', value: '−₹2.50 Lakhs', sublabel: '₹12.00 L book → ₹9.50 L phys.' },
      { label: 'Scrapped 2K Projector', value: '−₹4.00 Lakhs', sublabel: 'PPE ₹160 L → ₹156 L' },
      { label: 'Adjusted Net Profit', value: '₹52.50 Lakhs', sublabel: '50 + 15 − 6 − 2.5 − 4' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Mehul Deshmukh: "Every Stage 2 ticket gap echoes on the liability side! Never book extra NBOC revenue without accruing the distributor’s 40% share — and notice how our F&B check also caught an ineligible 5% non-ITC claim!"',
  },

  exhibits: ENT_CINEMA_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Additional Distributor Film Hire Payable (40% × Omitted NBOC)',
      prompt:
        'Using EX-02, calculate the unrecorded additional Film Hire / Distributor Share Payable triggered by Stage 2’s ₹15.00 L omitted Net Box Office at the blended 40% rate (in ₹ Lakhs).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 6.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 6.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02'],
      solutionSteps:
        'Revised Film Hire = 40% × ₹255.00 L = ₹102.00 L. Booked Film Hire = 40% × ₹240.00 L = ₹96.00 L. Additional Unrecorded Distributor Share Payable = ₹102.00 − ₹96.00 = ₹6.00 Lakhs (Creditors & Distributor Payable: ₹30.00 → ₹36.00 L).',
      hints: {
        level1: 'Compute 40% of ₹15.00 L (or subtract ₹96.00 L from ₹102.00 L).',
        level2: '15.00 × 0.40.',
        level3: 'Additional Distributor Share Payable = 6.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Canteen / F&B Physical Stock Shortage (₹ Lakhs)',
      prompt:
        'Using EX-03, calculate the Canteen / F&B inventory shortage (Book Stock ₹12.00 L minus Physical Count ₹9.50 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 2.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 2.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Book Stock = ₹12.00 L (Popcorn ₹4.2 + Syrup/Drinks ₹5.0 + Snacks ₹2.8). Physical Count = ₹9.50 L (₹3.3 + ₹3.9 + ₹2.3). Shortage = ₹12.00 − ₹9.50 = ₹2.50 Lakhs (Dr Canteen COGS ₹36.00 → ₹38.50 L; Cr Stock ₹12.00 → ₹9.50 L).',
      hints: {
        level1: 'Subtract the Physical Count total (₹9.50 L) from the Book Value total (₹12.00 L).',
        level2: '12.00 − 9.50.',
        level3: 'Canteen / F&B Stock Shortage = 2.50 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Unrecorded ₹6.00 L CineMax Distributor Share Payable (EX-02)',
      context:
        'Management argues no extra Film Hire should be accrued because "CineMax hasn’t seen the missing ticket rolls or sent a bill yet."',
      prompt: 'How must the ₹6.00 L distributor share be treated?',
      options: [
        {
          id: 'opt-a',
          text: 'Accrue ₹6.00 L Film Hire & Payable (total ₹102 L / Creditors ₹36 L): Cl. 8 triggers liability on unexplained serials.',
        },
        {
          id: 'opt-b',
          text: 'Wait until CineMax discovers the missing ticket rolls during a future distributor audit before accruing any liability.',
        },
        {
          id: 'opt-c',
          text: 'Record only a token ₹1.00 L goodwill provision until management finishes reconciling next year’s film settlements.',
        },
        {
          id: 'opt-d',
          text: 'Offset the entire ₹6.00 L distributor share silently against Lobby Advertising income so Trade Creditors remain unchanged.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-01', 's3-ex-02'],
      weight: 1.25,
      standardReference: 'Accrual Basis, Prudence & AS 29 Liabilities',
      debriefExplanation:
        'An obligation does NOT await a vendor invoice! Under CineMax Clause 8, unexplained serial consumption triggers a contractual 40% liability immediately — ignoring it understates both Film Hire expense and Trade Creditors.',
      hints: {
        level1: 'Does accrual accounting wait for a distributor to discover a breach and issue an invoice?',
        level2: 'Check CineMax Clause 8 obligation arising from Stage 2’s 10,000 missing serials.',
        level3: 'Accrue full ₹6.00 L Film Hire Expense & Distributor Payable.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Canteen Shortage (₹2.50 L) & F&B Input Tax Credit Claim (₹1.20 L) (EX-03)',
      context:
        'Physical F&B stock is ₹2.50 L short AND books claimed ₹1.20 L ITC on syrup/cup invoices despite charging 5% GST without ITC on standalone cinema F&B.',
      prompt: 'Which combined adjustment and tax review is required?',
      options: [
        {
          id: 'opt-c',
          text: 'Write stock to ₹9.50 L (COGS +₹2.50 L → ₹38.50 L), check unbilled F&B, & flag ₹1.20 L ITC (5% non-ITC).',
        },
        {
          id: 'opt-a',
          text: 'Leave Book Stock unchanged at ₹12.00 L and continue claiming full Input Tax Credit on all syrup and cup invoices.',
        },
        {
          id: 'opt-b',
          text: 'Capitalise the ₹2.50 L Canteen inventory shortage into Projection Equipment PPE to avoid lowering reported profit.',
        },
        {
          id: 'opt-d',
          text: 'Ignore the ₹1.20 L ineligible ITC claim because GST output liability already increased by ₹2.70 L from missing tickets.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03'],
      weight: 1.25,
      standardReference: 'AS 2 / SA 501 & 5% Cinema F&B GST Rule',
      debriefExplanation:
        'Inventory must be stated at verified physical count (₹9.50 L), and 5% standalone cinema F&B generally bars ITC claims — offsetting two unrelated GST breaches is invalid!',
      hints: {
        level1: 'Can standalone cinema F&B charged at 5% GST claim Input Tax Credit on syrup/cups?',
        level2: 'Adjust stock down by ₹2.50 L (into COGS) and keep ITC reversal separate.',
        level3: 'Write down stock to ₹9.50 L and flag ₹1.20 L ITC for reversal.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Keeping Dismantled 2K Projector Inside PPE (EX-04)',
      context:
        'The Multiplex GM wants to leave the scrapped 2K projector (₹4.00 L WDV) inside Fixed Assets "in case we use it as spare bolts later."',
      dialogue: [
        {
          speaker: 'General Manager',
          role: 'Royal Plaza Multiplex',
          statement:
            'Don’t write off that ₹4.00 L projector — it’s sitting in our storeroom and gives us nice asset value for the bank!',
        },
      ],
      prompt: 'What is the correct audit response under AS 10?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse: scrapped gear has zero future benefit — derecognise ₹4.00 L now (PPE ₹160 L → ₹156 L; Loss +₹4.00 L).',
        },
        {
          id: 'opt-a',
          text: 'Keep the dismantled 2K projector at full ₹4.00 L WDV inside Fixed Assets to support bank loan covenant ratios.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify the burnt-lens projector into Canteen Inventory at historical cost for potential scrap resale.',
        },
        {
          id: 'opt-d',
          text: 'Retain the scrapped asset and spread its ₹4.00 L carrying value through straight-line depreciation over the next 20 years.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-04'],
      weight: 1.25,
      standardReference: 'AS 10 Property, Plant & Equipment Derecognition',
      debriefExplanation:
        'An asset with no future economic benefit or disposal value MUST be derecognised from PPE (recognising ₹4.00 L loss in P&L) — retaining dead assets solely to impress a lender overstates net worth.',
      hints: {
        level1: 'Does a dismantled projector with a burnt lens and zero resale value meet the asset definition?',
        level2: 'Apply AS 10 derecognition rules.',
        level3: 'Write off ₹4.00 L immediately (PPE → ₹156.00 L; OpEx/Loss +₹4.00 L).',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Note — Distributor Liability, F&B Shortage & PPE Write-Off',
      prompt:
        'Summarise all Stage 3 findings and bridge Draft Profit (₹50.00 L) to Adjusted Net Profit (₹52.50 L): (1) +₹15.00 L omitted NBOC (Stage 2); (2) −₹6.00 L extra CineMax Film Hire Payable (40% × ₹15 L; Creditors → ₹36 L); (3) −₹2.50 L Canteen/F&B shortage (COGS → ₹38.50 L) + ₹1.20 L ineligible F&B ITC flag; (4) −₹4.00 L scrapped 2K projector (PPE → ₹156 L); and (5) clean Utilities (₹42.00 L).',
      guidanceNote:
        'Show the complete profit bridge (50 + 15 − 6 − 2.5 − 4 = ₹52.50 L) and mark F&B 5% non-ITC rule.',
      recommendedWords: '150–220 words',
      minWordCount: 102,
      modelAnswer: [
        'STAGE 3 AUDIT NOTE — DISTRIBUTOR SHARE, CANTEEN & EQUIPMENT',
        '1. Distributor Share Ripple (EX-02): Stage 2’s 10,000 missing tickets (₹15.00 L NBOC) raise Revised NBOC to ₹255.00 L. At 40% blended Film Hire, total liability = ₹102.00 L vs ₹96.00 L booked → accrue +₹6.00 L (Creditors ₹30.00 L → ₹36.00 L).',
        '2. Canteen / F&B Audit (EX-03): Physical count = ₹9.50 L vs ₹12.00 L book → ₹2.50 L shrinkage (COGS ₹36.00 L → ₹38.50 L; revised GP 39.84%). Separately flag ₹1.20 L ITC wrongly availed on standalone 5% F&B supplies.',
        '3. Scrapped Equipment & Utilities (EX-04/05): Derecognise dismantled 2K xenon projector (₹4.00 L WDV; PPE ₹160.00 L → ₹156.00 L; OpEx ₹48.00 L → ₹52.00 L). Utilities (₹42.00 L) tie cleanly to 12 DISCOM bills.',
        '4. Profit Bridge: ₹50.00 L + ₹15.00 L − ₹6.00 L − ₹2.50 L − ₹4.00 L = ₹52.50 L Adjusted Net Profit (before GST ITC/penalty outcome).',
      ],
      keyTerms: [
        { term: '6.00', aliases: ['102.00', '36.00', 'distributor'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '2.50', aliases: ['9.50', '38.50', 'shortage'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '4.00', aliases: ['156.00', 'projector', 'AS 10'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '52.50', aliases: ['ITC', '1.20', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Distributor Share Ripple & Accrual',
          detail: 'Links ₹15 L missing NBOC to ₹6.00 L extra Film Hire (total ₹102 L; Creditors ₹36 L).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Canteen Shortage & F&B ITC Flag',
          detail: 'Records ₹2.50 L shortage (Stock ₹9.50 L) and flags ₹1.20 L ineligible ITC with.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'PPE Write-Off & Complete Profit Bridge',
          detail: 'Writes off ₹4.00 L projector (PPE ₹156 L), notes clean ₹42 L utilities & bridges ₹52.50 L Net Profit.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include ₹6.00 L Film Hire, ₹2.50 L F&B shortage, ₹1.20 L ITC flag, and ₹4.00 L PPE write-off.',
        level2: 'Verify bridge: 50 + 15 − 6 − 2.5 − 4 = ₹52.50 L.',
        level3: 'Mention clean Utilities (₹42.00 L) and mark F&B 5% non-ITC.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Revised Film Hire Schedule, Canteen Stock Count, Scrapped 2K Projector Memo, Utilities, and Laundry Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'CineMax Film Hire Schedule (EX-02)',
        description: '40% × ₹255.00 L Revised NBOC vs ₹96.00 L accrued',
        recordedAmountLabel: '+₹6.00 L Due',
        vouchingResult: 'LIABILITY EXCEPTION: ₹6.00 L unrecorded Distributor Share Payable under Clause 8!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Canteen / F&B Stock & ITC (EX-03)',
        description: 'Book ₹12.00 L vs physical ₹9.50 L + ₹1.20 L ITC on 5% F&B',
        recordedAmountLabel: '−₹2.50 L Stock',
        vouchingResult: 'DUAL EXCEPTION: ₹2.50 L stock shortage + ₹1.20 L ineligible ITC flag.',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'DISCOM Electricity & HVAC (EX-05)',
        description: '12 monthly utility bills averaging ₹3.50 L/month',
        recordedAmountLabel: '₹42.00 L Util.',
        vouchingResult: 'Clean comparator: Matches actual meter invoices 100%.',
        linkedExhibitId: 's3-ex-05',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — Extra Film Hire, F&B Shortage & Scrapped PPE',
        prompt: 'Record the Stage 3 financial adjustments carrying into Stage 4.',
        modelCondition: 'Unrecorded ₹6.00 L Film Hire, ₹2.50 L F&B shortage (+₹1.20 L ITC claim), and ₹4.00 L dismantled 2K projector in PPE.',
        modelCriteria: 'CineMax Clause 8, AS 2 / SA 501, AS 10, 5% Cinema F&B GST non-ITC.',
        modelEffect: 'Adjusted Net Profit = ₹52.50 L (Revenue ₹335.00 L; Exp ₹282.50 L; Adjusted BS ₹221.20 L).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Unrecorded ₹6.00 L Distributor Share Payable (EX-02)',
      summary: 'Carried Stage 2’s 10,000 missing tickets directly into CineMax’s 40% Clause 8 accrual (₹96 L → ₹102 L).',
      provingExhibitIds: ['s3-ex-01', 's3-ex-02'],
      standardReference: 'CineMax Clause 8 & Accrual Basis',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'F&B Stock Shortage (₹2.50 L), ITC Flag & Scrapped Projector (₹4.00 L)',
      summary: 'Wrote down Canteen stock (₹12 → ₹9.50 L), flagged ₹1.20 L F&B ITC, and derecognised ₹4.00 L dead PPE.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04'],
      standardReference: 'AS 2, AS 10 & GST F&B Rules',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must a theatre auditor check the Canteen Gross Profit (GP) margin trend alongside physical stock counts?',
      standardReference: 'SA 520 Analytical Procedures & SA 501',
      suggestedAnswer:
        'A falling GP margin (here 43.75% → 39.84% after ₹2.50 L shortage) signals unbilled cash food sales, staff pilferage, excessive freebies, or unrecorded spoilage — directly corroborating physical stock gaps.',
    },
    {
      id: 's3-fu-02',
      question: 'Under AS 10, how should a dismantled projector with zero resale value be treated in the Balance Sheet?',
      standardReference: 'AS 10 Property, Plant & Equipment',
      suggestedAnswer:
        'Derecognise it immediately from PPE when no future economic benefits are expected from use or disposal, charging the full carrying amount (₹4.00 L) as a loss in the Statement of Profit & Loss.',
    },
  ],
};
