import type { InterCaseDefinition } from '../types';
import { ENT_LLP_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_LLP_STAGE_3: InterCaseDefinition = {
  id: 'ent-llp-stage-3',
  clientId: 'ent-llp',
  caseCode: 'ENT-LLP-S3',
  mode: 'inter',
  title: 'Stage 3: Contribution Schedule & Solvency Support Audit',
  subtitle:
    'Horizon Bio-Labs Bad Debt (₹14 L), Realisable Deficit (₹5.80 L / 0.74x), Unsupported Form 8 Solvency & SA 570',
  auditType:
    'Limited Liability Partnership Complete Audit (Stage 3 of 4) — Deccan MedTech Solutions LLP (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Form 8 Solvency Support & SA 570',
      penaltyPoints: 3,
      summary:
        'Test whether the Designated Partners’ Form 8 Part A "Able to Pay" solvency statement is backed by realisable assets and cash flows after adjusting for pre-year-end insolvency losses.',
      keyPoints: [
        'Pre-Year-End Insolvency (Adjusting Event): Horizon Bio-Labs entered NCLT CIRP on 18 Mar 2026 with NIL recovery — ₹14.00 L MUST be written off in FY 2025–26, pushing Adjusted Net Loss to −₹17.40 L (and Total Equity down to ₹8.20 L).',
        'Solvency Test (Realisable Current Assets vs 12m Debts): Exclude ₹14.00 L bad debt and ₹4.00 L unvalued IP → ₹16.20 L vs ₹22.00 L = ₹5.80 L working-capital deficit (0.74x Current Ratio).',
        'SA 570 & Unsupported Solvency Declaration: Without committed capital infusion (min ₹5.80 L) or bank restructuring, an unqualified "Able to Pay" tick in Form 8 Part A is unsupported.',
      ],
      references: [
        'LLP Act, 2008 Sec. 34(2)/(4) — Form 8 Solvency',
        'SA 570 (Going Concern) & AS 4 / Events at Reporting Date',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the cloud hosting bill (EX-06). Focus on Stage 1–2 carry-over (EX-01), Horizon CIRP order (EX-02), Debt Schedule (EX-03), and Draft Form 8 email (EX-04).',
        level2: 'Notice Horizon’s NCLT order is dated 18 Mar 2026 — before year-end 31 Mar 2026!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Compare Total 12-Month Liabilities (₹22.00 L) against Realisable Current Assets (Cash + Good Rec + Inv + Genuine Vendor Adv) in EX-03.',
        level2: 'Deficit = 22.00 − (2.20 + 7.00 + 5.00 + 2.00).',
        level3: 'Working-Capital Solvency Deficit = ₹5.80 Lakhs (Current Ratio 0.74x!).',
      },
      testing: {
        level1: 'Add Horizon Bio-Labs bad debt (₹14.00 L) to Stage 2’s pre-bad-debt Operating Loss (−₹3.40 L).',
        level2: 'Total Net Loss = 3.40 + 14.00. Enter as a positive loss figure.',
        level3: 'Adjusted FY 2025–26 Net Loss = ₹17.40 Lakhs (eroding Net Partners’ Equity to ₹8.20 Lakhs!).',
      },
      confrontation: {
        level1: 'Can DPs sign an unqualified "Able to Pay" declaration with ₹5.80 L working-capital deficit, ₹3 L overdue GST/PF, and zero capital commitment?',
        level2: 'Check EX-05 regarding Form 8 Sec. 34(4) risks and SA 570 Material Uncertainty.',
        level3: 'Reject DPs’ request: require ₹14.00 L write-off, refuse unsupported "Able to Pay" endorsement, and trigger SA 570 Material Uncertainty disclosure.',
      },
      'written-report': {
        level1: 'Reconcile Contribution Schedule (₹28 L committed vs ₹24 L paid), Bad Debt (₹14 L), Loss (−₹17.40 L), and Solvency Deficit (₹5.80 L / 0.74x).',
        level2: 'Verify Adjusted Balance Sheet identity: Assets ₹40.20 L = Equity ₹8.20 L + Liabilities ₹32.00 L.',
        level3: 'State clear funding condition needed to cure Form 8 solvency (e.g., Rohan paying ₹4 L unpaid + ₹1.8 L fresh cash = ₹5.80 L+ or bank moratorium).',
      },
    },
  },

  briefing: {
    clientName: 'M/s Deccan MedTech Solutions LLP',
    entityProfile: 'Limited Liability Partnership · Stages 1–2 Carry-Over Applied · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Contribution Schedule & Solvency Support',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'LLP Act, 2008 Sec. 34(2)/(4) — Form 8 Solvency Statement',
      'SA 570 (Going Concern) & Events Existing at Year-End',
      'Stages 1–2 Verified Figures (₹24 L Paid-Up; ₹2 L Vendor Adv; −₹3.40 L Loss)',
    ],
    background: [
      'Carrying forward Stages 1 and 2, Verified Paid-Up Contribution stands at ₹24.00 L (₹4.00 L unpaid), Vendor Advances dropped to ₹2.00 L, Customer Advances to ₹2.00 L, and Operating Loss sits at −₹3.40 L with only ₹2.20 L Cash.',
      'Now Designated Partners Ananya & Rohan have ticked "ABLE TO PAY" on Draft Form 8 Part A without cash-flow support — while Trade Receivables carry ₹14.00 L due from *Horizon Bio-Labs*!',
      'Audit EX-01 to EX-06 to uncover the solvency twist, quantify the exact working-capital deficit and adjusted net loss, and evaluate SA 570 implications for Stage 4’s Form 8/11 checks.',
    ],
    objectives: [
      'Verify Horizon Bio-Labs’ 18 March 2026 NCLT CIRP order and record the ₹14.00 L bad debt (Adjusted Net Loss = −₹17.40 L).',
      'Quantify Realisable Current Assets (₹16.20 L) vs 12-Month Liabilities (₹22.00 L) → ₹5.80 L solvency deficit (0.74x).',
      'Reject DPs’ unsupported "Able to Pay" Form 8 declaration & demand written funding/moratorium support.',
      'Lock the Adjusted Balance Sheet (Assets ₹40.20 L = Equity ₹8.20 L + Liabilities ₹32.00 L) entering Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Pre-Bad-Debt Loss (S2)', value: '−₹3.40 Lakhs', sublabel: 'Before ₹14 L Horizon Check' },
      { label: 'Unverified Receivables', value: '₹21.00 Lakhs', sublabel: '₹14.00 L > 270 Days Overdue' },
      { label: 'Cash & Bank Balance', value: '₹2.20 Lakhs', sublabel: '₹3.00 L GST/PF Already Overdue!' },
      { label: '12-Month Debts', value: '₹22.00 Lakhs', sublabel: 'Bank ₹8 + Payables ₹12 + Adv ₹2' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Here is the core twist of the entire LLP audit! Once you strip out Rohan’s ₹4 L sham IP (Stage 2) and Horizon’s ₹14 L bankrupt debt (Stage 3), the ‘Able to Pay’ solvency statement collapses."',
  },

  exhibits: ENT_LLP_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: '12-Month Working-Capital Solvency Deficit (Shortfall Below Realisable Assets)',
      prompt:
        'Using EX-03, subtract Total Realisable Current Assets (excluding Horizon ₹14 L bad debt & Rohan ₹4 L unvalued IP) from Total 12-Month Liabilities (₹22.00 L) to compute the Solvency Working-Capital Deficit (as a positive figure in ₹ Lakhs).',
      formatHint: 'Enter deficit as a positive number in ₹ Lakhs up to 2 decimal places (e.g., 5.80).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 5.8,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02', 's3-ex-03'],
      solutionSteps:
        'Realisable Current Assets = Cash ₹2.20 + Good Receivables ₹7.00 + Inventory ₹5.00 + Genuine Vendor Advances ₹2.00 = ₹16.20 L. 12-Month Debts = Bank Loan Current Maturity ₹8.00 + Trade Payables/Overdue GST-PF ₹12.00 + Genuine Customer Advance ₹2.00 = ₹22.00 L. Solvency Deficit = ₹22.00 L − ₹16.20 L = ₹5.80 Lakhs (Current Ratio = 0.74x).',
      hints: {
        level1: 'Sum the four realisable Current Assets in EX-03 (2.20 + 7.00 + 5.00 + 2.00) and subtract from ₹22.00 L.',
        level2: '22.00 − 16.20.',
        level3: 'Working-Capital Solvency Deficit = ₹5.80 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Adjusted FY 2025–26 Net Loss (After Horizon Bio-Labs Bad Debt)',
      prompt:
        'Starting from Stage 2’s pre-bad-debt Operating Loss (−₹3.40 L), add the ₹14.00 L Horizon Bio-Labs NCLT CIRP bad debt (EX-02) to compute Deccan MedTech’s Adjusted FY 2025–26 Net Loss (entered as a positive loss amount in ₹ Lakhs).',
      formatHint: 'Enter Adjusted Net Loss as a positive number in ₹ Lakhs up to 2 decimal places (e.g., 17.40).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 17.4,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-01', 's3-ex-02'],
      solutionSteps:
        'Pre-Bad-Debt Operating Loss (Stage 2) = ₹3.40 L + Horizon Bio-Labs Bad Debt (CIRP 18 Mar 2026) = ₹14.00 L → Adjusted Net Loss = ₹17.40 Lakhs (eroding Net Partners’ Equity to ₹24.00 + ₹4.00 − ₹2.40 − ₹17.40 = ₹8.20 Lakhs!).',
      hints: {
        level1: 'Combine Stage 2 Operating Loss (₹3.40 L) with Horizon Bio-Labs’ uncollectible balance (₹14.00 L).',
        level2: '3.40 + 14.00.',
        level3: 'Adjusted FY 2025–26 Net Loss = ₹17.40 Lakhs (Net Loss −₹17.40 L).',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting for Horizon Bio-Labs Insolvency (18 March 2026) (EX-02)',
      context:
        'Horizon Bio-Labs owes ₹14.00 L (> 270 days overdue) and entered NCLT liquidation/CIRP on 18 March 2026 with NIL estimated recovery for operational creditors.',
      prompt: 'How must the ₹14.00 L Horizon Bio-Labs receivable be treated at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: 'Write off / provide full ₹14.00 L bad debt in FY 2025–26 (existing insolvency event before 31 Mar 2026), cutting realisable receivables to ₹7.00 L and raising Adjusted Net Loss to −₹17.40 L.',
        },
        {
          id: 'opt-b',
          text: 'Keep all ₹14.00 L as a "good" Current Asset and disclose NCLT proceedings only in a one-line footnote pending final liquidation in 2027.',
        },
        {
          id: 'opt-c',
          text: 'Provide only 10% (₹1.40 L) as general doubtful-debt reserve while treating ₹12.60 L as liquid working capital in Form 8.',
        },
        {
          id: 'opt-d',
          text: 'Transfer ₹14.00 L from Trade Receivables to Intangible Assets ("Litigation Claim Asset") so Form 8 solvency ratios remain positive.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1,
      standardReference: 'Year-End Valuation & Adjusting Events (CIRP 18 Mar 2026)',
      debriefExplanation:
        'Horizon Bio-Labs’ NCLT admission occurred on 18 March 2026 — before year-end — with RP notice estimating NIL recovery. Providing ₹14.00 L is mandatory, lowering realisable receivables to ₹7.00 L and Adjusted Net Loss to −₹17.40 L.',
      hints: {
        level1: 'Check the date of the NCLT order in EX-02 (18 Mar 2026 vs 31 Mar 2026) and RP’s recovery estimate.',
        level2: 'NIL estimated recovery means 100% write-off/provision of ₹14.00 L.',
        level3: 'Select providing full ₹14.00 L bad debt → good receivables ₹7.00 L & Adjusted Net Loss −₹17.40 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Evaluating the Draft Form 8 "Able to Pay" Solvency Declaration (EX-03 & EX-04)',
      context:
        'Realisable Current Assets = ₹16.20 L vs 12-Month Liabilities = ₹22.00 L (₹5.80 L deficit; Current Ratio 0.74x; Cash ₹2.20 L; ₹3.00 L GST/PF overdue; no committed funding).',
      prompt: 'Is the Designated Partners’ "Able to Pay" solvency statement in Draft Form 8 supported?',
      options: [
        {
          id: 'opt-c',
          text: 'No — unsupported! ₹5.80 L working-capital deficit (0.74x), ₹3.00 L overdue GST/PF, and zero binding capital infusion/moratorium create SA 570 Material Uncertainty and Sec. 34(4) solvency-declaration risk.',
        },
        {
          id: 'opt-a',
          text: 'Yes — fully supported because Total Assets (₹40.20 L including fixed diagnostic equipment) exceed Total Liabilities (₹32.00 L) by ₹8.20 L.',
        },
        {
          id: 'opt-b',
          text: 'Yes — supported because DPs can sell the LLP’s ₹4.00 L unvalued IP contribution (JV-04) inside 30 days to settle GST/PF.',
        },
        {
          id: 'opt-d',
          text: 'Partially supported — omit Form 8 Part A entirely until FY 2026–27 sales recover, with zero audit reporting.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.5,
      standardReference: 'LLP Act Sec. 34(2)/(4) & SA 570 Going Concern',
      debriefExplanation:
        'Solvency in Form 8 tests ability to pay debts AS THEY BECOME DUE (cash & realisable current assets vs 12-month liabilities = 0.74x, ₹5.80 L shortfall, overdue GST/PF!), NOT fixed-asset liquidation value! Without committed cash infusion or bank restructuring, "Able to Pay" is unsupported.',
      hints: {
        level1: 'Distinguish balance-sheet net worth (₹8.20 L including machines) from cash/current-asset ability to pay ₹22.00 L due < 12 months.',
        level2: 'Check whether ₹3.00 L overdue statutory GST/PF and ₹5.80 L deficit trigger SA 570.',
        level3: 'Select No — unsupported! Triggers SA 570 Material Uncertainty & Sec. 34(4) warning.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — DPs Demand Leaving Horizon Unprovided & Suppressing Going Concern Warning',
      context:
        'In EX-04, Ananya & Rohan refuse to provide ₹14.00 L bad debt, refuse any cash infusion pledge, and demand zero going-concern warning to appease Deccan Mercantile Bank.',
      dialogue: [
        {
          speaker: 'Ananya Rao & Rohan Deshmukh',
          role: 'Designated Partners',
          statement:
            'Keep Horizon ₹14.00 L as collectible and leave out any going-concern warning so our bank doesn’t freeze the ₹18.00 L Term Loan!',
        },
      ],
      prompt: 'How must the statutory auditor respond under SA 570 and LLP Act Sec. 34?',
      options: [
        {
          id: 'opt-d',
          text: 'Refuse firmly: require ₹14.00 L bad-debt write-off, refuse to validate an unsupported "Able to Pay" Form 8 declaration, and include SA 570 Material Uncertainty disclosure (plus SA 705 modification if unadjusted).',
        },
        {
          id: 'opt-a',
          text: 'Suppress the going-concern warning inside the audit report so Deccan Mercantile Bank maintains credit lines while whispering risks verbally to Kiran Nair.',
        },
        {
          id: 'opt-b',
          text: 'Accept leaving Horizon unprovided if DPs promise to collect ₹14.00 L or pay ₹2.00 L of GST arrears before October.',
        },
        {
          id: 'opt-c',
          text: 'Issue a clean Unmodified Report with a private unsigned side letter regarding Form 8 solvency risks.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-03', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 570, SA 705 & LLP Act Sec. 34(4)',
      debriefExplanation:
        'Concealing insolvency facts to prevent a lending bank from freezing credit lines directly misleads users! Require the ₹14.00 L adjustment, warn DPs of unsupported Form 8 solvency penalties, and report SA 570 (+ SA 705 if unadjusted) transparently in Stage 4.',
      hints: {
        level1: 'Can an auditor suppress Material Uncertainty Related to Going Concern just to protect a bank loan?',
        level2: 'Check both required actions: bad-debt adjustment (₹14.00 L) AND Form 8 / SA 570 honesty.',
        level3: 'Refuse firmly: require ₹14 L write-off, reject unsupported Form 8 solvency, and prepare SA 570/705 reporting.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Memo — Contribution Schedule & Solvency Support Evaluation',
      prompt:
        'Draft a concise Stage 3 Solvency & Contribution Memo confirming: (1) Contribution Schedule reconciliation (₹28.00 L Form 3 vs ₹24.00 L Paid-Up); (2) Horizon Bio-Labs ₹14.00 L bad debt & Adjusted Net Loss (−₹17.40 L); (3) Exact Solvency Deficit (₹16.20 L vs ₹22.00 L = ₹5.80 L shortfall, 0.74x); and (4) Required remedial action before signing Form 8 Part A.',
      guidanceNote:
        'Include Adjusted Balance Sheet check (Assets ₹40.20 L = Equity ₹8.20 L + Liabilities ₹32.00 L), overdue ₹3.00 L GST/PF, why JV-04 & Horizon are excluded, minimum ₹5.80 L funding/moratorium remedy, and SA 570 / Sec. 34(4) markers.',
      recommendedWords: '170–240 words',
      minWordCount: 118,
      modelAnswer: [
        'STAGE 3 CONTRIBUTION & SOLVENCY EVALUATION MEMO — DECCAN MEDTECH SOLUTIONS LLP',
        '1. Contribution Schedule: Form 3 Committed = ₹28.00 L; Verified Paid-Up = ₹24.00 L (Ananya ₹12 L, Rohan ₹6 L, Kiran ₹6 L); Unpaid = ₹4.00 L (Rohan JV-04 unvalued IP excluded). Net Partners’ Equity after ₹4.00 L Opening Reserves, ₹2.40 L excess DP drawings, and −₹17.40 L Adjusted Loss = ₹8.20 Lakhs (70% eroded).',
        '2. Receivables & Bad Debt (EX-02): Horizon Bio-Labs (₹14.00 L) entered NCLT CIRP on 18 Mar 2026 with NIL estimated recovery → full ₹14.00 L write-off required, increasing Adjusted Net Loss from −₹3.40 L to −₹17.40 L (good receivables = ₹7.00 L).',
        '3. Solvency Collapse (EX-03/04): Realisable Current Assets = ₹16.20 L (Cash ₹2.20 + Good Rec ₹7.00 + Inv ₹5.00 + Genuine Vendor Adv ₹2.00) vs 12-Month Liabilities = ₹22.00 L (Bank ₹8 + Payables/Overdue GST-PF ₹12 + Adv ₹2) → Deficit ₹5.80 Lakhs (0.74x). Form 8 Part A "Able to Pay" declaration is UNSUPPORTED.',
        '4. Remedy & Stage 4 Impact: DPs must inject minimum ₹5.80 L cash (Rohan ₹4 L unpaid + ₹1.8 L) or secure binding bank loan deferral; otherwise SA 570 Material Uncertainty (and SA 705 if ₹14 L stays unadjusted) applies in Stage 4.',
      ],
      keyTerms: [
        { term: '14.00', aliases: ['Horizon', 'CIRP'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '17.40', aliases: ['8.20', '40.20'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '5.80', aliases: ['16.20', '22.00', '0.74'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'SA 570', aliases: ['Form 8', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Bad Debt Write-Off & Adjusted Equity/Loss Bridge',
          detail: 'Records ₹14.00 L Horizon bad debt, −₹17.40 L Adjusted Net Loss, ₹24.00 L Paid-Up, and ₹8.20 L Net Equity (₹40.20 L BS).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Realisable Current Assets vs 12-Month Debt Math',
          detail: 'Proves ₹16.20 L vs ₹22.00 L = ₹5.80 L deficit (0.74x) excluding Horizon & JV-04, flagging ₹3 L overdue GST/PF.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Form 8 Warning, Funding Remedy & SA 570 Trigger',
          detail: 'Rejects unsupported "Able to Pay" tick, specifies ₹5.80 L infusion / deferral remedy, and marks Sec. 34(4)/SA 570.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Walk through Horizon bad debt (₹14 L), Adjusted Loss (−₹17.40 L), Solvency Deficit (₹5.80 L), and Equity (₹8.20 L).',
        level2: 'Check the exact Balance Sheet balance: Assets ₹40.20 L = Equity ₹8.20 L + Liabilities ₹32.00 L.',
        level3: 'Specify the ₹5.80 L binding funding/moratorium remedy and cite SA 570 + Sec. 34(4).',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Horizon CIRP notice, 12-Month Debt Schedule, Draft Form 8 Solvency Email, and Cloud Hosting Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Horizon Bio-Labs NCLT CIRP (EX-02)',
        description: '₹14.00 L Receivable (> 270 Days) — Admitted to Liquidation 18 Mar 2026',
        recordedAmountLabel: '₹14.00 L Unprovided',
        vouchingResult: 'BAD DEBT EXCEPTION: Pre-year-end insolvency with NIL recovery → full ₹14.00 L write-off; Adjusted Loss = −₹17.40 L.',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Form 8 Part A Solvency Support (EX-03 & EX-04)',
        description: 'DPs Ticked "Able to Pay" vs ₹16.20 L Assets / ₹22.00 L 12-Month Debts',
        recordedAmountLabel: '₹5.80 L Deficit (0.74x)',
        vouchingResult: 'SOLVENCY TWIST EXPOSED: Unsupported "Able to Pay" declaration with ₹3.00 L overdue GST/PF & zero infusion commitment → SA 570 / Sec. 34(4).',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'AWS Cloud Hosting Invoice (EX-06)',
        description: 'Monthly Cloud Server Subscription Bills',
        recordedAmountLabel: '₹0.48 L OpEx',
        vouchingResult: 'Clean comparator: Routine server expense paid cleanly.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Core Twist Finding — Unsupported Form 8 Solvency & ₹5.80 L Deficit',
        prompt: 'Record the core solvency finding carrying into Stage 4 Form 8/11 & Audit Report.',
        modelCondition: 'Draft Form 8 ticks "Able to Pay" ignoring ₹14.00 L Horizon bad debt, ₹4.00 L excluded JV-04 IP, and ₹3.00 L overdue GST/PF.',
        modelCriteria: 'LLP Act Sec. 34(2)/(4) & SA 570 Going Concern.',
        modelEffect: '₹5.80 L working-capital deficit (0.74x), Net Loss −₹17.40 L, Equity ₹8.20 L → unsupported solvency requires SA 570 & Stage 4 Form 8 correction.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Horizon Bio-Labs Pre-Year-End Bad Debt (₹14.00 L) (EX-02)',
      summary: 'Provided full ₹14.00 L bad debt from 18 March 2026 NCLT CIRP order, adjusting Net Loss to −₹17.40 L and Net Equity to ₹8.20 L.',
      provingExhibitIds: ['s3-ex-01', 's3-ex-02'],
      standardReference: 'Year-End Adjusting Events & Receivables Valuation',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-01'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Unsupported Form 8 Solvency Declaration (₹5.80 L Deficit / 0.74x) (EX-03 & EX-04)',
      summary: 'Proved Realisable Current Assets (₹16.20 L) cannot cover 12-Month Liabilities (₹22.00 L), rejecting DPs’ unsupported "Able to Pay" claim.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-04', 's3-ex-05'],
      standardReference: 'LLP Act Sec. 34(2)/(4) & SA 570',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-02', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why does positive Net Worth (₹8.20 L) NOT make the Form 8 Part A "Able to Pay" solvency statement valid?',
      standardReference: 'LLP Act Sec. 34(2) & SA 570',
      suggestedAnswer:
        'Net Worth includes illiquid Fixed Assets (₹24.00 L diagnostic equipment). Solvency under Form 8 assesses ability to pay debts AS THEY FALL DUE in normal operations: ₹16.20 L realisable current assets vs ₹22.00 L 12-month liabilities leaves a ₹5.80 L shortfall (0.74x) with ₹3.00 L overdue GST/PF.',
    },
    {
      id: 's3-fu-02',
      question: 'What concrete evidence would the Designated Partners need to supply in order to support solvency before Form 8 filing?',
      standardReference: 'SA 570 & Form 8 Solvency Verification',
      suggestedAnswer:
        'A realistic 12-month cash-flow forecast backed by either binding, liquid partner capital infusion (minimum ₹5.80 L — e.g. Rohan paying ₹4.00 L unpaid + ₹1.80 L fresh cash) OR executed written lender moratorium/deferral covering the ₹8.00 L Term Loan maturity.',
    },
  ],
};
