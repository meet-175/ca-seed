import type { InterCaseDefinition } from '../types';
import { ENT_FIRM_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_FIRM_STAGE_2: InterCaseDefinition = {
  id: 'ent-firm-stage-2',
  clientId: 'ent-firm',
  caseCode: 'ENT-FIRM-S2',
  mode: 'inter',
  title: 'Stage 2: Drawings, Interest on Capital & Partner Remuneration',
  subtitle:
    'Disguised Personal Drawings (₹4.80 L), Excess Interest (₹11.70 L) & Deed vs Sec. 40(b) Remuneration Ceiling',
  auditType:
    'Partnership Firm Complete Audit (Stage 2 of 4) — Sahyadri Precision Components (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Drawings, Interest & Sec. 40(b) Remuneration',
      penaltyPoints: 3,
      summary:
        'Audit partner appropriations strictly against the executed Deed (Stage 1 carry-over), Sec. 37 statutory interest, and Income-tax Sec. 40(b).',
      keyPoints: [
        'Carry-Over Interest Rates: Raghav & Meera (Active Deed) = 12% max (₹7.20 L each); Retired Suresh Patil (u/s 37) = 6% (₹2.40 L); Undocumented Vikram Joshi = 0%. Total allowable = ₹16.80 L vs ₹28.50 L booked → ₹11.70 L disallowed.',
        'Disguised Drawings (u/s 37(1)): Personal family travel/home renovation (₹4.80 L) booked in OpEx MUST be added back to profit and transferred to Raghav’s Drawings (total Drawings ₹10.30 L; OpEx ₹215.20 L).',
        'Remuneration Limit (Deed vs Sec. 40(b)): Even when Sec. 40(b) Book-Profit slab ceiling is ₹54.60 L (or ₹53.70 L), deduction is capped at the LOWER of Statutory Ceiling OR Written Deed Limit (₹20.00 L) → ₹4.00 L excess disallowed.',
      ],
      references: [
        'Registered Partnership Deed (2021 Clauses 8 & 9) & Sec. 37 Partnership Act',
        'Income-tax Act Sec. 40(b) & Sec. 37(1)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Separate factory electricity/water bills (EX-06) from Stage 1 carry-over rules, Interest schedule, Drawings vouchers, Remuneration email, and Sec. 40(b) guide.',
        level2: 'Notice how Stage 1 changes EX-02: Suresh gets 6% (not 12% or 15%) and Vikram gets 0%. Check ADM-209/284 in EX-03.',
        level3: 'Flag EX-01 through EX-05 as key evidence. Leave EX-06 (MSEDCL utility bills) unflagged.',
      },
      'risk-materiality': {
        level1: 'Compare Book Interest (₹28.50 L) against Permissible Interest (12% on Raghav ₹60 L, 12% on Meera ₹60 L, 6% on Suresh ₹40 L, 0% on Vikram ₹30 L).',
        level2: 'Permissible Interest = 7.20 + 7.20 + 2.40 + 0.00 = ₹16.80 L. Subtract ₹16.80 L from ₹28.50 L.',
        level3: 'Excess Interest Disallowed = ₹11.70 Lakhs.',
      },
      testing: {
        level1: 'Sum ALL three Stage 2 upward profit adjustments: Disguised Personal Drawings (EX-03), Excess Interest (EX-02), and Excess Remuneration over Deed cap (EX-04).',
        level2: 'Add ₹4.80 L (personal travel/renovation) + ₹11.70 L (excess interest) + ₹4.00 L (₹24.00 L − ₹20.00 L Deed cap).',
        level3: 'Total Stage 2 Profit Add-Back = ₹20.50 Lakhs (raising Net Profit from ₹47.50 L to ₹68.00 L; Sec. 40(b) Book Profit = ₹88.00 L).',
      },
      confrontation: {
        level1: 'Test Finance Partner Meera’s three arguments: Sec. 40(b) ₹54.60 L > ₹24 L, verbal 15% interest agreement, and keeping Raghav’s ₹4.80 L trip in OpEx.',
        level2: 'Does a high statutory Sec. 40(b) slab override a lower ₹20.00 L Partnership Deed limit? Can verbal consent raise 12% interest to 15%?',
        level3: 'Reject all three claims: cap interest at ₹16.80 L, cap remuneration at ₹20.00 L Deed limit, and transfer ₹4.80 L to Raghav’s Drawings (+₹20.50 L net profit).',
      },
      'written-report': {
        level1: 'Organise into (1) Drawings & Personal Expenses Vouching, (2) Interest Re-computation (using Stage 1 statuses), and (3) Deed vs Sec. 40(b) Remuneration Test.',
        level2: 'Verify every rupee: Draft Profit ₹47.50 L + ₹4.80 L + ₹11.70 L + ₹4.00 L = ₹68.00 L Adjusted Net Profit (Sec. 40(b) Book Profit = ₹88.00 L).',
        level3: 'Note carried-over impact on Stage 3: Raghav’s total drawings become ₹7.80 L and Current Accounts reverse ₹15.70 L excess appropriations.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Sahyadri Precision Components',
    entityProfile: 'Registered Partnership Firm · Stage 1 Carry-Over Applied · Nashik (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Drawings, Interest & Remuneration Vouching',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Registered Partnership Deed (Clauses 8 & 9) & Sec. 37 Partnership Act',
      'Income-tax Act, 1961 — Sec. 40(b) & Sec. 37(1)',
      'Stage 1 Carried-Over Rulings (Suresh Retired 31 Mar 25; Vikram No Deed)',
    ],
    background: [
      'Applying Stage 1’s binding rulings, Suresh Patil’s ₹40.00 L is a Retired Partner Loan u/s 37 (6% statutory interest), Vikram Joshi’s ₹30.00 L has zero deed authorisation, and only Raghav & Meera (₹60.00 L each) fall under the 2021 Deed’s 12% interest & ₹20.00 L total remuneration clauses.',
      'Draft P&L reports Net Profit ₹47.50 Lakhs after debiting ₹220.00 L OpEx, ₹28.50 L Interest (@ 15% on ₹190 L), and ₹24.00 L Remuneration (₹12 L each). Meanwhile Draft Drawings list ₹5.50 L.',
      'Vouch Drawings, Expenses, Interest, and Remuneration (EX-01 to EX-06) to uncover hidden personal expenses, excess interest/remuneration, and refute Finance Partner Meera’s email.',
    ],
    objectives: [
      'Recompute permissible interest (₹16.80 L) and excess disallowed interest (₹11.70 L) using Stage 1 partner statuses.',
      'Vouch Operating Expenses to expose ₹4.80 L of Raghav Deshpande’s personal holiday & home interior bills.',
      'Apply the lower-of-Deed-or-Sec. 40(b) rule to disallow ₹4.00 L excess remuneration above the ₹20.00 L Deed cap.',
      'Compute Stage 2’s total ₹20.50 L profit add-back (Adjusted Profit ₹68.00 L) carrying into Stage 3 Current Accounts.',
    ],
    financialSnapshot: [
      { label: 'Draft Net Profit (S1)', value: '₹47.50 Lakhs', sublabel: 'Pre-Stage 2 Audit Adjustments' },
      { label: 'Book Interest Debited', value: '₹28.50 Lakhs', sublabel: '15% across ₹190 L (Check 12%/6%/0%)' },
      { label: 'Book Remuneration', value: '₹24.00 Lakhs', sublabel: '₹12 L + ₹12 L vs ₹20 L Deed Cap' },
      { label: 'Recorded Drawings', value: '₹5.50 Lakhs', sublabel: 'Verify OpEx Vouchers ADM-209/284' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Notice how Stage 1 changes everything here: Suresh gets 6% statutory interest u/s 37—NOT 12% or 15%—and Vikram gets 0% without a deed! Watch closely for personal expenses disguised inside Admin Travel & Maintenance too."',
  },

  exhibits: ENT_FIRM_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Excess / Disallowed Partner Interest Above Deed & Sec. 37 Limits',
      prompt:
        'Using Stage 1’s carried-over rules (EX-01 & EX-02), subtract legally permissible interest (12% on Raghav ₹60 L & Meera ₹60 L; 6% u/s 37 on Retired Suresh ₹40 L; 0% on Undocumented Vikram ₹30 L) from Book Interest (₹28.50 L) to find the excess disallowed interest (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 11.70).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 11.7,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02'],
      solutionSteps:
        'Permissible Interest = Raghav (12% × ₹60 L = ₹7.20 L) + Meera (12% × ₹60 L = ₹7.20 L) + Retired Suresh u/s 37 (6% × ₹40 L = ₹2.40 L) + Undocumented Vikram (0% = ₹0.00 L) = ₹16.80 Lakhs. Excess Disallowed Interest = ₹28.50 L − ₹16.80 L = ₹11.70 Lakhs.',
      hints: {
        level1: 'Compute allowable interest partner by partner: 12%, 12%, 6% (retired u/s 37), and 0% (no deed).',
        level2: 'Allowable Interest = 7.20 + 7.20 + 2.40 + 0.00 = ₹16.80 L. Subtract this from Book ₹28.50 L.',
        level3: '₹28.50 L − ₹16.80 L = ₹11.70 Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Total Stage 2 Upward Profit Add-Back (Drawings + Interest + Remuneration)',
      prompt:
        'Sum all three Stage 2 disallowances/add-backs (in ₹ Lakhs): (1) Raghav’s personal expenses hidden in OpEx (EX-03), (2) Excess Interest above Deed/Sec. 37 limits (EX-02), and (3) Excess Remuneration paid above the 2021 Deed Clause 9 cap (EX-04).',
      formatHint: 'Enter combined Stage 2 profit add-back in ₹ Lakhs up to 2 decimal places (e.g., 20.50).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 20.5,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-04'],
      solutionSteps:
        '(1) Personal travel & residential carpentry in OpEx (ADM-209 ₹3.20 L + ADM-284 ₹1.60 L) = ₹4.80 L; (2) Excess Interest = ₹11.70 L; (3) Excess Remuneration above Deed Clause 9 cap (₹24.00 L booked − ₹20.00 L authorised) = ₹4.00 L. Total Add-Back = 4.80 + 11.70 + 4.00 = ₹20.50 Lakhs (Adjusted Net Profit = ₹47.50 L + ₹20.50 L = ₹68.00 Lakhs).',
      hints: {
        level1: 'Add the ₹4.80 L personal OpEx vouchers, ₹11.70 L excess interest, and excess remuneration over the ₹20.00 L Deed cap.',
        level2: 'Remember: Sec. 40(b) allows the LOWER of Statutory ceiling (₹54.60 L) or Deed cap (₹20.00 L), so ₹4.00 L is disallowed.',
        level3: '₹4.80 L + ₹11.70 L + ₹4.00 L = ₹20.50 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Applying Stage 1 Rulings to Interest & Personal Drawings Vouching (EX-01, EX-02 & EX-03)',
      context:
        'Reconcile Book Interest (₹28.50 L) and Admin/Travel Vouchers ADM-209 & ADM-284 (₹4.80 L) against Stage 1 rulings.',
      prompt: 'Which treatment correctly accounts for Partner Interest and Hidden Personal Expenses?',
      options: [
        {
          id: 'opt-c',
          text: 'Allow ₹7.20 L each (12%), Suresh ₹2.40 L (6% u/s 37), Vikram ₹0 (disallow ₹11.70 L); ₹4.80 L to Drawings.',
        },
        {
          id: 'opt-a',
          text: 'Allow 12% across all four accounts (₹22.80 L) and keep ₹3.20 L family travel as business development.',
        },
        {
          id: 'opt-b',
          text: 'Allow 12% on Raghav/Meera/Vikram (₹18 L) and Suresh (₹4.80 L) with verbal partner consent.',
        },
        {
          id: 'opt-d',
          text: 'Disallow all ₹28.50 L Partner Interest outright for exceeding 12%, and treat ₹4.80 L personal bills as deductible staff welfare.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-03'],
      weight: 1,
      standardReference: 'Partnership Deed Cl. 8, Sec. 37 Act 1932 & IT Sec. 37(1)/40(b)',
      debriefExplanation:
        'Stage 1 locks Suresh’s interest at 6% statutory (₹2.40 L) and Vikram’s at 0%, while Clause 8 caps Raghav & Meera at 12% (₹7.20 L each) → ₹16.80 L permissible (₹11.70 L excess). Meanwhile ADM-209 & ADM-284 (₹4.80 L) are strictly personal drawings of Raghav.',
      hints: {
        level1: 'Apply EX-01’s rates (12%, 12%, 6%, 0%) and check ADM-209/284 in EX-03.',
        level2: '6% on Suresh’s ₹40 L = ₹2.40 L; 0% on Vikram’s ₹30 L; ₹4.80 L moves to Drawings.',
        level3: 'Select ₹16.80 L allowable interest (₹11.70 L disallowed) plus moving ₹4.80 L to Raghav’s Drawings.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Testing Remuneration Against Both Deed Cap & Sec. 40(b) Slab (EX-04 & EX-05)',
      context:
        'Sec. 40(b) Book Profit = ₹320.00 L Sales − ₹215.20 L Adjusted OpEx − ₹16.80 L Allowable Interest = ₹88.00 Lakhs (yielding Sec. 40(b) ceiling ₹54.60 L), while 2021 Deed Clause 9 caps remuneration at ₹20.00 L.',
      prompt: 'How much Partner Remuneration is legally & tax-allowable on ₹24.00 Lakhs booked?',
      options: [
        {
          id: 'opt-b',
          text: '₹20.00 L allowable (lower of Deed ₹20 L vs Sec. 40(b) ₹54.60 L); excess ₹4.00 L disallowed.',
        },
        {
          id: 'opt-a',
          text: 'All ₹24.00 L allowable because Sec. 40(b)’s ₹54.60 L cap overrides the older ₹20 L Deed limit.',
        },
        {
          id: 'opt-d',
          text: 'Zero allowable u/s 40(b) since Vikram’s informal admission voids Raghav and Meera’s 2021 Deed rights.',
        },
        {
          id: 'opt-c',
          text: 'Allow ₹20.00 L for Raghav & Meera plus an imputed ₹4.00 L notional salary for newly admitted working partner Vikram Joshi.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-04', 's2-ex-05'],
      weight: 1.5,
      standardReference: 'Income-tax Act Sec. 40(b) & Deed Clause 9',
      debriefExplanation:
        'Section 40(b) imposes a dual cap: allowable remuneration equals the LOWER of the amount expressly authorised in the Partnership Deed (₹20.00 L) OR the statutory Book-Profit slab limit (₹54.60 L). Hence ₹4.00 L (₹24.00 L − ₹20.00 L) is disallowed!',
      hints: {
        level1: 'Check EX-05 Section 1: does Sec. 40(b) allow exceeding a lower written Partnership Deed limit?',
        level2: 'Compare Deed Cap (₹20.00 L) vs Statutory Sec. 40(b) Limit (₹54.60 L): pick the LOWER figure.',
        level3: 'Select ₹20.00 L allowable (₹4.00 L excess disallowed) because Deed Clause 9 limits salary to ₹10 L each.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Finance Partner Meera Insists Verbal Agreement Overrides 2021 Deed & Covers Personal Travel',
      context:
        'In EX-04, Finance Partner Meera Kulkarni insists on keeping 15% Interest (₹28.50 L), ₹24.00 L Remuneration, and Raghav’s ₹4.80 L personal Europe/home bills inside Firm expenses.',
      dialogue: [
        {
          speaker: 'Meera Kulkarni',
          role: 'Finance Partner',
          statement:
            'Our ₹88.00 L Book Profit gives a ₹54.60 L Sec. 40(b) limit—keep ₹24.00 L salary, keep 15% interest via verbal consent, and leave Raghav’s ₹4.80 L travel/home vouchers inside OpEx!',
        },
      ],
      prompt: 'How should the statutory & tax auditor respond to Meera Kulkarni?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject all three: verbal consent cannot override Deed/40(b) 12% or Sec. 37(1) — add back ₹20.50 L (Profit ₹68 L).',
        },
        {
          id: 'opt-a',
          text: 'Accept verbal consent if all four sign a retrospective letter dated 31 March 2026 during the audit.',
        },
        {
          id: 'opt-b',
          text: 'Disallow ₹4.80 L only in the Income-tax return while leaving reported Net Profit untouched at ₹47.50 L.',
        },
        {
          id: 'opt-c',
          text: 'Capitalise Raghav’s ₹4.80 L travel and home carpentry into Firm Fixed Assets (to ₹164.80 L) without adjusting his Current Account.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'Partnership Act, Deed Clauses 8–9 & IT Sec. 37(1)/40(b)',
      debriefExplanation:
        'Oral agreements cannot override a registered Deed ceiling for Sec. 40(b), nor can personal luxury travel/home carpentry be hidden inside business OpEx. Posting ₹20.50 L upward adjustments raises Net Profit to ₹68.00 L and updates Current Accounts cleanly for Stage 3.',
      hints: {
        level1: 'Evaluate each of Meera’s three arguments against Deed Clauses 8/9 and Sec. 37(1)/40(b).',
        level2: 'Notice both financial accounts AND Form 3CD Tax Audit require reversing personal expenses and Deed excesses.',
        level3: 'Reject all three claims and adjust Net Profit by +₹20.50 L to ₹68.00 Lakhs.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Compliance Schedule — Drawings, Interest & Remuneration Adjustments',
      prompt:
        'Prepare a crisp Stage 2 Vouching & Adjustment Schedule verifying: (1) Personal drawings disguised in OpEx; (2) Interest on Capital & Retired Loan re-computation using Stage 1 partner statuses; and (3) Deed vs Sec. 40(b) Remuneration ceiling reconciliation up to Adjusted Net Profit (₹68.00 L).',
      guidanceNote:
        'Show exact breakdown: ₹4.80 L personal drawings (total Drawings ₹10.30 L; OpEx ₹215.20 L); Allowable Interest ₹16.80 L (Raghav ₹7.20 L, Meera ₹7.20 L, Suresh ₹2.40 L u/s 37, Vikram ₹0 → Excess ₹11.70 L); Sec. 40(b) Book Profit ₹88.00 L; Deed Cap ₹20.00 L (< ₹54.60 L) → Excess ₹4.00 L; Total Add-back ₹20.50 L → Adjusted Net Profit ₹68.00 L.',
      recommendedWords: '180–250 words',
      minWordCount: 118,
      modelAnswer: [
        'STAGE 2 APPROPRIATIONS & DRAWINGS SCHEDULE — SAHYADRI PRECISION COMPONENTS',
        '1. Disguised Drawings (EX-03): ADM-209 (₹3.20 L family Europe trip) & ADM-284 (₹1.60 L residential carpentry) = ₹4.80 L removed from OpEx (₹220.00 L → ₹215.20 L) and transferred to Raghav’s Drawings (Raghav total ₹7.80 L; Firm total ₹10.30 L).',
        '2. Interest on Capital & Sec. 37 Loan (Stage 1 Carry-Over, EX-01/02): Permissible = Raghav 12% (₹7.20 L) + Meera 12% (₹7.20 L) + Retired Suresh 6% u/s 37 (₹2.40 L) + Vikram 0% (₹0.00 L, no deed) = ₹16.80 L. Excess over ₹28.50 L booked = ₹11.70 L disallowed.',
        '3. Remuneration vs Sec. 40(b) (EX-04/05): Adjusted Book Profit = ₹320.00 − ₹215.20 − ₹16.80 = ₹88.00 L (Statutory Sec. 40(b) ceiling ₹54.60 L). Because Sec. 40(b) caps deduction at the LOWER of Statutory Ceiling or Written Deed Cap (₹20.00 L), ₹4.00 L (₹24.00 L − ₹20.00 L) is disallowed.',
        '4. Net Profit Reconciliation & Stage 3 Carry-Forward: Draft Net Profit ₹47.50 L + ₹20.50 L (4.80 + 11.70 + 4.00) = ₹68.00 Lakhs Adjusted Net Profit.',
      ],
      keyTerms: [
        { term: '4.80', aliases: ['10.30', '215.20'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '16.80', aliases: ['11.70', '2.40'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '20.00', aliases: ['4.00', '88.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '20.50', aliases: ['68.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '40(b)', aliases: ['Sec. 37', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Disguised Personal Drawings Reclassification',
          detail: 'Identifies ₹4.80 L (ADM-209/284) out of OpEx into Raghav’s Drawings (OpEx ₹215.20 L; Drawings ₹10.30 L).',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Stage 1 Applied Interest & Deed Remuneration Math',
          detail: 'Computes ₹16.80 L allowable / ₹11.70 L excess interest (12%/12%/6%/0%) and ₹20 L deed cap / ₹4 L excess salary.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Reconciled Profit Add-Back & Pushback Refutation',
          detail: 'Reconciles +₹20.50 L add-back to ₹68.00 L Adjusted Profit, rejects Meera’s verbal excuses, and marks flags.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover all three areas: ₹4.80 L personal OpEx, ₹11.70 L excess interest, and ₹4.00 L excess remuneration.',
        level2: 'Verify the exact Profit Bridge: ₹47.50 L + ₹20.50 L = ₹68.00 L Adjusted Net Profit (Book Profit = ₹88.00 L).',
        level3: 'Include Stage 1 carry-over rates (12%, 12%, 6% Suresh, 0% Vikram) and note on Sec. 40(b) slabs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Interest Schedule, Drawings/Personal Vouchers, Remuneration Ledger, and Factory Utility bills.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Interest on Capital Schedule (EX-01 & EX-02)',
        description: 'Booked 15% (₹28.50 L) vs Stage 1 Permissible 12%/12%/6%/0%',
        recordedAmountLabel: '₹28.50 L Interest',
        vouchingResult: 'INTEREST EXCEPTION: Permissible interest = ₹16.80 L (7.20 + 7.20 + 2.40 + 0); Excess ₹11.70 L must be reversed.',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'Operating Expenses — ADM-209 & ADM-284 (EX-03)',
        description: 'Europe Family Trip (₹3.20 L) & Home Interior Work (₹1.60 L)',
        recordedAmountLabel: '₹4.80 L in OpEx',
        vouchingResult: 'DRAWINGS EXCEPTION: Personal expenditure of Raghav Deshpande disallowed from OpEx (→ ₹215.20 L) & debited to Raghav Drawings.',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Partner Remuneration vs Clause 9 & Sec. 40(b) (EX-04)',
        description: 'Booked ₹24.00 L (₹12 L each) vs Clause 9 ₹20.00 L Deed Ceiling',
        recordedAmountLabel: '₹24.00 L Remuneration',
        vouchingResult: 'DEED CAP EXCEPTION: Although Sec. 40(b) ceiling is ₹54.60 L, Deed Cap ₹20.00 L governs → ₹4.00 L excess disallowed.',
        linkedExhibitId: 's2-ex-04',
        hasException: true,
      },
      {
        id: 's2-smp-04',
        referenceCode: 'S2-04',
        area: 'MSEDCL Factory Electricity & Water Bills (EX-06)',
        description: '12 Monthly Utility Bills for Nashik Plant Operations',
        recordedAmountLabel: '₹6.20 L OpEx',
        vouchingResult: 'Clean comparator: Bona fide industrial utility bills paid for plant operations.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Carry-Over Finding — ₹20.50 L Net Profit Add-Back & Drawings/Appropriation Updates',
        prompt: 'Record Stage 2 adjustments carrying directly into Stage 3 Current Accounts.',
        modelCondition: 'Draft books charged ₹4.80 L personal OpEx, ₹11.70 L excess interest, and ₹4.00 L excess remuneration above Deed/Sec. 37 limits.',
        modelCriteria: 'Partnership Deed Clauses 8–9, Partnership Act Sec. 37, and IT Act Sec. 37(1)/40(b).',
        modelEffect: 'Add back +₹20.50 L to raise Adjusted Net Profit to ₹68.00 L and update Raghav Drawings (₹7.80 L) & allowable Current A/c credits for Stage 3.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Interest Disallowance Driven by Stage 1 Statuses (EX-01 + EX-02)',
      summary: 'Re-computed permissible interest to ₹16.80 L (Raghav ₹7.20 L, Meera ₹7.20 L, Retired Suresh ₹2.40 L @ 6%, Vikram ₹0) and disallowed ₹11.70 L excess.',
      provingExhibitIds: ['s2-ex-01', 's2-ex-02'],
      standardReference: 'Deed Cl. 8, Partnership Act Sec. 37 & Sec. 40(b)',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Personal Drawings in OpEx (₹4.80 L) & Deed Remuneration Cap (₹4.00 L)',
      summary: 'Uncovered ₹4.80 L personal holiday/home bills inside OpEx, enforced the lower ₹20.00 L Deed cap vs ₹54.60 L Sec. 40(b) ceiling, and raised Adjusted Net Profit to ₹68.00 L.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      standardReference: 'IT Sec. 37(1), Sec. 40(b) & Deed Clause 9',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-02', 's2-smp-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Why was ₹4.00 L remuneration disallowed even though the statutory Sec. 40(b) ceiling (₹54.60 L) exceeded Book Remuneration (₹24.00 L)?',
      standardReference: 'Income-tax Act Sec. 40(b)(v)',
      suggestedAnswer:
        'Under Sec. 40(b), allowable partner remuneration is capped at the LOWER of the statutory Book-Profit slab ceiling (₹54.60 L on ₹88.00 L Book Profit) OR the amount explicitly authorised by the Partnership Deed (Clause 9 = ₹10.00 L each = ₹20.00 L). Verbal partner consent cannot exceed ₹20.00 L.',
    },
    {
      id: 's2-fu-02',
      question: 'How do Stage 2 findings change Stage 3 Capital & Current Account balances?',
      standardReference: 'Partnership Accounting & Sec. 37',
      suggestedAnswer:
        'Raghav’s Current Account absorbs +₹4.80 L extra drawings (total ₹7.80 L) while excess interest (₹11.70 L) and excess remuneration (₹4.00 L) are stripped out of Draft Current Accounts and replaced with Adjusted Net Profit distribution (40:40:20 on ₹68.00 L).',
    },
  ],
};
