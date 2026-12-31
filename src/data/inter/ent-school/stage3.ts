import type { InterCaseDefinition } from '../types';
import { ENT_SCHOOL_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_SCHOOL_STAGE_3: InterCaseDefinition = {
  id: 'ent-school-stage-3',
  clientId: 'ent-school',
  caseCode: 'ENT-SCHOOL-S3',
  mode: 'inter',
  title: 'Stage 3: Fund-Wise Verification (Grants, Endowment & Building)',
  subtitle:
    '₹7 L Unspent Lab Grant (Income ₹187 L), ₹15 L Building Escrow & ₹10 L Sec. 11(5)/13(1)(d) NCD Breach',
  auditType:
    'Educational Institution Complete Audit (Stage 3 of 4) — Nalanda Horizon Public School (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Restricted Funds, Sec. 11(5) & 13(1)(d)',
      penaltyPoints: 3,
      summary:
        'Audit every restricted fund separately: verify specific grant utilisation, reconcile Building Fund CWIP & escrow bank, and test Endowment corpus investments strictly against Sec. 11(5) and Sec. 13(1)(d).',
      keyPoints: [
        'Specific State Lab Grant (EX-02): ₹12.00 L received (refundable if unspent) − ₹5.00 L spent = ₹7.00 L unspent → remove from Income to Current Liability (Adjusted Total Income = ₹187.00 L; Adjusted Surplus = ₹27.00 L!).',
        'Building Fund (EX-03): ₹35.00 L restricted − ₹20.00 L architect-certified CWIP = ₹15.00 L unspent Balance intact inside Escrow Bank.',
        'Endowment Fund Sec. 11(5)/13(1)(d) Breach (EX-04): ₹10.00 L unlisted NCD of trustee’s brother’s realty company violates BOTH Sec. 11(5) & Sec. 13(1)(d)/(3)!',
      ],
      references: [
        'Income-tax Act Sec. 11(1)(d), Sec. 11(5) & Sec. 13(1)(d)/(3)',
        'Grant Utilisation & Trust Deed Clause 14',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the electricity bill (EX-06). Focus on Stage 1–2 carry-over (EX-01), Lab Grant Letter (EX-02), Building Fund (EX-03), and Endowment Investments (EX-04).',
        level2: 'Check the issuer of the ₹10.00 L Unlisted NCD in EX-04 — Deshpande Realty Pvt. Ltd.!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract verified Science Wing CWIP construction spend (₹20.00 L) from total restricted Building Fund (₹35.00 L).',
        level2: '35.00 − 20.00.',
        level3: 'Unspent Restricted Building Fund Balance = ₹15.00 Lakhs.',
      },
      testing: {
        level1: 'Compare Total Endowment Investments (₹52.00 L) against compliant Scheduled Bank FDs (₹30.00 + ₹12.00 = ₹42.00 L) in EX-04.',
        level2: '52.00 − 42.00.',
        level3: 'Non-Compliant Investment u/s 11(5) & 13(1)(d) = ₹10.00 Lakhs (Deshpande Realty NCD).',
      },
      confrontation: {
        level1: 'Does a 9.50% higher interest rate justify parking ₹10.00 L of charitable Endowment Corpus in the trustee’s brother’s unlisted realty company?',
        level2: 'Check EX-05 on Sec. 11(5), Sec. 13(1)(d), and Sec. 115BBI tax consequences.',
        level3: 'Reject the NCD defence: mandate immediate redemption into a Sec. 11(5) mode, defer ₹7.00 L unspent Lab Grant, and report in Stage 4.',
      },
      'written-report': {
        level1: 'Reconcile Unspent Lab Grant (₹7 L → Adjusted Income ₹187 L, Surplus ₹27 L), Building Fund (₹20 L CWIP + ₹15 L Escrow), and Endowment (₹42 L FD + ₹10 L prohibited NCD).',
        level2: 'Verify Adjusted Balance Sheet footing entering Stage 4: Assets ₹240.00 L = Funds & Liabilities ₹240.00 L!',
        level3: 'Flag Sec. 11(5)/13(1)(d) & Sec. 115BBI risk with.',
      },
    },
  },

  briefing: {
    clientName: 'Nalanda Horizon Public School (Vidya Vikas Trust)',
    entityProfile: 'Public Charitable Educational Trust · Stages 1–2 Carry-Over Applied · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Grants, Endowment & Building Fund',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Income-tax Act Sec. 11(1)(d), Sec. 11(5) & Sec. 13(1)(d)',
      'Restricted Grant & Building Fund Accounting (Trust Deed Clause 14)',
      'Stages 1–2 Verified Figures (Fees ₹154 L; Payroll ₹102 L; Surplus ₹34 L)',
    ],
    background: [
      'Carrying forward Stage 2, Fee Income stands at ₹154.00 L (₹24.00 L advance fees deferred), Verified Payroll at ₹102.00 L (₹6.00 L recoverable from trustee), and Surplus at ₹34.00 L.',
      'Now perform fund-wise verification across all three earmarked pools: State Lab Grant (₹12.00 L inside ₹40.00 L Grants Income), Building Fund (₹35.00 L vs ₹20.00 L CWIP), and Endowment Corpus Investments (₹52.00 L)!',
      'Catch the ₹7.00 L unspent refundable grant, confirm ₹15.00 L Building Escrow, expose the ₹10.00 L related-party NCD breach, and lock the exact ₹240.00 L Adjusted Balance Sheet entering Stage 4.',
    ],
    objectives: [
      'Defer ₹7.00 L unspent State Lab Grant out of Income (Adjusted Total Income → ₹187.00 L; Adjusted Surplus → ₹27.00 L).',
      'Reconcile the Building Fund (₹35.00 L = ₹20.00 L CWIP + ₹15.00 L unspent escrow intact).',
      'Expose ₹10.00 L unlisted NCD of trustee’s brother’s firm violating Sec. 11(5) & Sec. 13(1)(d).',
      'Lock the Adjusted Balance Sheet footing (₹240.00 Lakhs) ahead of Stage 4’s 85% Application Test.',
    ],
    financialSnapshot: [
      { label: 'Draft Grants Income', value: '₹40.00 Lakhs', sublabel: 'Incl. ₹12 L Lab Grant' },
      { label: 'Building Fund (Restr.)', value: '₹35.00 Lakhs', sublabel: 'CWIP Recorded ₹20.00 L' },
      { label: 'Endowment Corpus', value: '₹52.00 Lakhs', sublabel: '₹52 L Investments Audit' },
      { label: 'Post-S2 Surplus', value: '₹34.00 Lakhs', sublabel: 'Before ₹7 L Grant Deferral' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Notice how removing ₹7.00 L unspent lab grant brings True Income to ₹187.00 L — wait till you see the 85% test in Stage 4! And nail that ₹10.00 L Deshpande Realty NCD breach."',
  },

  exhibits: ENT_SCHOOL_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Unspent Restricted Building Fund Balance (Science Wing Escrow)',
      prompt:
        'Using EX-03, subtract verified Science Wing CWIP construction expenditure (₹20.00 L) from total restricted Building Fund receipts (₹35.00 L) to determine the unspent balance held in escrow (₹ Lakhs).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 15.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 15.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Unspent Restricted Building Fund = ₹35.00 L (donor receipts restricted to Science Wing) − ₹20.00 L (architect-certified Phase-1 CWIP) = ₹15.00 Lakhs (verified intact in dedicated Sahyadri Bank Escrow #7742).',
      hints: {
        level1: 'Subtract verified CWIP bills (₹20.00 L) from total restricted Building Fund donations (₹35.00 L).',
        level2: '35.00 − 20.00.',
        level3: 'Unspent Restricted Building Fund Balance = ₹15.00 Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Non-Compliant Endowment Investment (Sec. 11(5) / Sec. 13(1)(d) Breach)',
      prompt:
        'Using EX-04, determine the total rupee amount (in ₹ Lakhs) of Endowment Corpus investments violating Sec. 11(5) permitted modes and Sec. 13(1)(d) related-party rules.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 10.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 10.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-04', 's3-ex-05'],
      solutionSteps:
        'Total Endowment Investments = ₹52.00 L. Compliant Scheduled Bank FDs = ₹30.00 L (Sahyadri Bank) + ₹12.00 L (State Bank of Bharat) = ₹42.00 L. Prohibited Non-Compliant Investment = ₹10.00 Lakhs (Unlisted NCD of Deshpande Realty Pvt. Ltd. — trustee’s brother’s company!).',
      hints: {
        level1: 'Separate Scheduled Bank FDs (compliant u/s 11(5)) from the unlisted private-company NCD in EX-04.',
        level2: '52.00 − (30.00 + 12.00).',
        level3: 'Non-Compliant Investment = ₹10.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'Treatment of ₹7.00 L Unspent State Digital Lab Grant (EX-02)',
      context:
        'State grant sanction order gave ₹12.00 L solely for digital science labs (unspent balance refundable). Only ₹5.00 L was spent — yet all ₹12.00 L sits inside Draft Grants Income (₹40.00 L).',
      prompt: 'How must the ₹7.00 L unspent portion be accounted for at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: 'Reclassify ₹7.00 L out of Income to Unspent Restricted Grant Liability (Dr Grants Income ₹7.00 L / Cr Unspent Grant Liability ₹7.00 L) → Adjusted Total Income = ₹187.00 L & Adjusted Surplus = ₹27.00 L!',
        },
        {
          id: 'opt-b',
          text: 'Leave all ₹12.00 L inside current-year unrestricted income despite the mandatory refund clause.',
        },
        {
          id: 'opt-c',
          text: 'Transfer ₹7.00 L to the Managing Trustee’s personal savings account for safekeeping.',
        },
        {
          id: 'opt-d',
          text: 'Record ₹7.00 L as Merit Scholarships even though zero students received it.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Restricted Grant Accounting & Matching Principle',
      debriefExplanation:
        'Because unspent grant funds are refundable under Clause 6 of the sanction order, only ₹5.00 L utilised counts as earned income; ₹7.00 L is a Current Liability — lowering Adjusted Total Income from ₹194.00 L to ₹187.00 L and Adjusted Surplus to ₹27.00 L!',
      hints: {
        level1: 'Check Clause 6 of EX-02: can you recognise ₹7.00 L as revenue if it is refundable to the State Education Dept.?',
        level2: 'Verify Adjusted Income: Fees ₹154.00 + Unrestricted Grants ₹33.00 = ₹187.00 L.',
        level3: 'Select reclassifying ₹7.00 L to Unspent Restricted Grant Liability → Adjusted Surplus ₹27.00 L.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Building Fund Capital Spend vs 85% Application Rule (EX-03)',
      context:
        '₹20.00 L Science Wing CWIP was funded directly from the ₹35.00 L dedicated Restricted Building Fund (leaving ₹15.00 L unspent in escrow).',
      prompt: 'How should the Building Fund be reconciled and treated in Stage 4’s 85% test?',
      options: [
        {
          id: 'opt-b',
          text: 'Verify ₹20.00 L CWIP + ₹15.00 L escrow = ₹35.00 L restricted Building Fund on the Balance Sheet, and DO NOT double-count ₹20.00 L restricted-fund spending against General Unrestricted Income (₹187.00 L) in Stage 4!',
        },
        {
          id: 'opt-a',
          text: 'Add ₹20.00 L CWIP to ₹160.00 L revenue expenditure to claim 96.26% application of General Income.',
        },
        {
          id: 'opt-c',
          text: 'Merge the ₹15.00 L unspent Building Escrow into General Unrestricted Surplus.',
        },
        {
          id: 'opt-d',
          text: 'Write off the entire ₹35.00 L Building Fund as an immediate loss.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Fund Segregation & Sec. 11(1)(a) Application',
      debriefExplanation:
        'Since the ₹35.00 L Building Fund was kept OUTSIDE General Revenue Income (₹187.00 L), spending ₹20.00 L from that restricted fund must also be tracked separately — never double-counted to artificially inflate the 85% test of General Income!',
      hints: {
        level1: 'Ask: was the ₹35.00 L Building Fund included inside the ₹187.00 L income denominator?',
        level2: 'If the receipt wasn’t in General Income, can its spend be claimed as application of General Income?',
        level3: 'Track ₹20 L CWIP + ₹15 L escrow separately on the Balance Sheet without double-counting.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Trustee Defends 9.50% NCD in Brother’s Realty Company (EX-04)',
      context:
        'Mr. Deshpande argues that Deshpande Realty Pvt. Ltd. pays 9.50% interest — higher than bank FDs’ 7.25% — so parking ₹10.00 L of Endowment Corpus there "helps the school earn more!"',
      dialogue: [
        {
          speaker: 'Rajeshwar Deshpande',
          role: 'Managing Trustee',
          statement:
            'My brother’s company pays 9.50% — 2.25% more than bank FDs! That helps our school earn extra income, so don’t report any violation!',
        },
      ],
      prompt: 'How must the auditor evaluate this ₹10.00 L NCD under Sec. 11(5) & Sec. 13(1)(d)?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject the higher-return excuse: unlisted NCDs in a trustee’s brother’s private company breach BOTH Sec. 11(5) permitted modes AND Sec. 13(1)(d)/(3) specified-person bars — demand immediate redemption & disclose in Form 10B/10BB and Audit Report.',
        },
        {
          id: 'opt-a',
          text: 'Approve the NCD purely because 9.50% exceeds 7.25% bank FD rates.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify the ₹10.00 L NCD as "Tuition Fee Receivable" to hide the issuer name.',
        },
        {
          id: 'opt-c',
          text: 'Skip disclosing it because ₹10.00 L is less than half of ₹52.00 L Endowment Corpus.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-04', 's3-ex-05'],
      weight: 1.5,
      standardReference: 'Sec. 11(5), Sec. 13(1)(d)/(3) & Sec. 115BBI',
      debriefExplanation:
        'A higher coupon rate never cures a prohibited investment! Private unlisted NCDs violate Sec. 11(5) and lending to a trustee’s brother’s company directly breaches Sec. 13(1)(d)/(3) — threatening Sec. 11 exemption and special-rate tax u/s 115BBI.',
      hints: {
        level1: 'Does earning 9.50% interest exempt an unlisted private-company NCD from Sec. 11(5) and Sec. 13(1)(d)?',
        level2: 'Check who controls Deshpande Realty Pvt. Ltd. — trustee’s brother!',
        level3: 'Reject the excuse, demand redemption to Sec. 11(5) mode, and disclose in Form 10B/10BB & Audit Report.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Audit Memo — Fund-Wise Verification & Sec. 11(5)/13(1)(d) Report',
      prompt:
        'Draft a concise Stage 3 Fund Verification Memo reconciling: (1) State Digital Lab Grant (₹12 L received − ₹5 L spent = ₹7 L liability; Adjusted Income ₹187.00 L & Surplus ₹27.00 L); (2) Building Fund (₹35 L = ₹20 L CWIP + ₹15 L escrow); (3) Endowment Corpus (₹52 L = ₹42 L FDs + ₹10 L prohibited trustee-brother NCD u/s 11(5)/13(1)(d)); and (4) Adjusted BS footing (₹240.00 L).',
      guidanceNote:
        'Verify BS balance: Assets ₹240.00 L (120+20+52+8+6+34) = Funds & Liabilities ₹240.00 L (82+27+52+35+24+7+13).',
      recommendedWords: '170–240 words',
      minWordCount: 99,
      modelAnswer: [
        'STAGE 3 FUND-WISE VERIFICATION MEMO — NALANDA HORIZON PUBLIC SCHOOL',
        '1. State Digital Lab Grant (EX-02): ₹12.00 L refundable grant − ₹5.00 L verified spend = ₹7.00 L unspent → reclassified from Income to Current Liability. Adjusted Grants/Donations = ₹33.00 L; Adjusted Total Income = ₹187.00 L (₹154 + ₹33); Adjusted Surplus = ₹27.00 L (₹187 − ₹160).',
        '2. Building Fund (EX-03): ₹35.00 L restricted Science Wing receipts = ₹20.00 L architect-certified CWIP + ₹15.00 L unspent balance intact inside Escrow Bank #7742 (tracked separately from General Income 85% test).',
        '3. Endowment Fund & Sec. 11(5)/13(1)(d) Breach (EX-04): ₹52.00 L corpus holds ₹42.00 L compliant Scheduled Bank FDs (₹30 + ₹12 L) plus ₹10.00 L prohibited unlisted NCDs in Deshpande Realty Pvt. Ltd. (trustee’s brother). Immediate redemption & Form 10B/10BB disclosure required.',
        '4. Adjusted BS Check Entering Stage 4: Assets ₹240.00 L (120+20+52+8+6+34) = Funds & Liabilities ₹240.00 L (82+27+52+35+24+7+13).',
      ],
      keyTerms: [
        { term: '187.00', aliases: ['27.00', '7.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '15.00', aliases: ['20.00', '35.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '10.00', aliases: ['11(5)', '13(1)(d)', 'Realty'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '240.00', aliases: ['VERIFY', '115BBI'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Lab Grant Deferral & Adjusted Income/Surplus',
          detail: 'Reclassifies ₹7.00 L unspent Lab Grant to Liability, confirming Adjusted Income ₹187.00 L & Surplus ₹27.00 L.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Building Fund & Escrow Reconciliation',
          detail: 'Reconciles ₹35 L = ₹20 L CWIP + ₹15 L escrow and avoids double-counting against General Income.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Sec. 11(5)/13(1)(d) Breach & ₹240 L BS Check',
          detail: 'Flags ₹10 L Deshpande Realty NCD breach and reconciles Adjusted BS footing = ₹240.00 L.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'State ₹7 L lab grant deferral (→ Income ₹187 L, Surplus ₹27 L), ₹15 L Building escrow, ₹10 L NCD breach, and ₹240 L BS.',
        level2: 'Verify Assets (120+20+52+8+6+34) = Liabilities & Funds (82+27+52+35+24+7+13) = 240.00 L.',
        level3: 'Include on Sec. 11(5), 13(1)(d) & 115BBI.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the State Lab Grant Letter, Building Fund Escrow, Endowment Register, and Electricity Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'State Digital Lab Grant (EX-02)',
        description: '₹12.00 L refundable grant vs ₹5.00 L verified lab spend',
        recordedAmountLabel: '₹7.00 L Unspent',
        vouchingResult: 'GRANT EXCEPTION: Defer ₹7.00 L to Current Liability → Adjusted Income ₹187.00 L; Surplus ₹27.00 L.',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Endowment Investment Register (EX-04)',
        description: '₹10.00 L unlisted NCD in Deshpande Realty Pvt. Ltd. (trustee’s brother)',
        recordedAmountLabel: '₹10.00 L Prohibited',
        vouchingResult: 'SEC. 11(5) / 13(1)(d) BREACH: Immediate divestment & Form 10B/10BB disclosure required.',
        linkedExhibitId: 's3-ex-04',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Campus Electricity Bill (EX-06)',
        description: 'MSEDCL institutional meter paid cleanly via NEFT',
        recordedAmountLabel: '₹1.12 L OpEx',
        vouchingResult: 'Clean comparator: Genuine authorized campus power expense.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — Unspent Lab Grant & Sec. 11(5)/13(1)(d) Breach',
        prompt: 'Record the fund-accounting & investment violations carrying into Stage 4.',
        modelCondition: '₹7.00 L unspent refundable Lab Grant booked in Income; ₹10.00 L Endowment Corpus parked in trustee’s brother’s unlisted NCD.',
        modelCriteria: 'Restricted grant accounting, Trust Deed Clause 14, Sec. 11(5) & Sec. 13(1)(d).',
        modelEffect: 'Adjusted Income = ₹187.00 L, Surplus = ₹27.00 L, BS = ₹240.00 L; tax exemption jeopardised unless remediated & disclosed.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: 'Unspent Refundable Lab Grant (₹7.00 L) & Building Escrow (₹15.00 L)',
      summary: 'Deferred ₹7.00 L unspent grant (Income → ₹187 L; Surplus → ₹27 L) and verified ₹15.00 L Building Fund escrow separate from General Income.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-03'],
      standardReference: 'Restricted Fund Accounting & Trust Deed Clause 14',
      detectionCalculationIds: ['s3-calc-01'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-02'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Prohibited ₹10.00 L Endowment Investment (Sec. 11(5) & 13(1)(d)) (EX-04)',
      summary: 'Caught ₹10.00 L unlisted NCD in Deshpande Realty Pvt. Ltd. (trustee’s brother’s firm), rejecting the 9.50% coupon excuse.',
      provingExhibitIds: ['s3-ex-04', 's3-ex-05'],
      standardReference: 'Sec. 11(5), Sec. 13(1)(d)/(3) & Sec. 115BBI',
      detectionCalculationIds: ['s3-calc-02'],
      detectionDecisionIds: ['s3-dec-03'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why does Sec. 11(1)(d) voluntary corpus exemption NOT protect the ₹10.00 L parked in Deshpande Realty’s unlisted NCD?',
      standardReference: 'Income-tax Act Sec. 11(1)(d) & Sec. 11(5)',
      suggestedAnswer:
        'Voluntary corpus donations retain exemption ONLY while invested strictly in Sec. 11(5) approved modes (such as Scheduled Bank FDs or Government securities). Violating Sec. 11(5) — compounded by a Sec. 13(1)(d) related-party link — forfeits protection and triggers special tax/reporting.',
    },
    {
      id: 's3-fu-02',
      question: 'Why did the ₹15.00 L unspent Building Fund NOT trigger a Form 10 / Sec. 11(2) shortfall calculation in this case?',
      standardReference: 'Fund Accounting vs General Income Sec. 11(2)',
      suggestedAnswer:
        'The ₹35.00 L Building Fund was collected as a dedicated restricted capital construction fund held outside General Revenue Income (₹187.00 L) — so its ₹15.00 L unspent escrow stays tracked inside Restricted Funds rather than creating a shortfall on General Revenue.',
    },
  ],
};
