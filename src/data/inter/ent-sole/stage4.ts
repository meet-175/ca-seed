import type { InterCaseDefinition } from '../types';
import { ENT_SOLE_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_SOLE_STAGE_4: InterCaseDefinition = {
  id: 'ent-sole-stage-4',
  clientId: 'ent-sole',
  caseCode: 'ENT-SOLE-S4',
  mode: 'inter',
  title: 'Stage 4: Proprietor Asks to Hide Loan; Final Report',
  subtitle:
    'Adjusted BS (₹116.00 L), Capital (₹69.00 L), Form 3CD Sec. 269SS Refusal, SA 705 Report & Management Points',
  auditType:
    'Sole Proprietorship Complete Audit (Stage 4 of 4) — M/s Konkan Spice & Specialty Foods (FY 2025–26)',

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
      title: 'Quick Concept Refresher — SA 705, Form 3CB–3CD & Management Points',
      penaltyPoints: 3,
      summary:
        'Consolidate all Stage 1–3 adjustments into the exact ₹116.00 L Adjusted Balance Sheet, refuse Mr. Kulkarni’s demand to conceal personal loans and cash sales, and deliver a firm SA 705 Modified Report + Management Points Letter.',
      keyPoints: [
        'Final Adjusted Balance Sheet (₹116.00 L): Assets = PPE ₹36 + Stock ₹36 + Debtors ₹21 + Sahyadri ₹14 + Co-op ₹3 + Cash ₹6 = ₹116.00 L = Capital ₹69.00 L + Liabilities ₹47.00 L (₹24 + ₹7 + ₹16).',
        'Why Adverse Opinion (SA 705): Refusing adjustments understates Profit by ₹34.60 L (₹16 vs ₹50.60 L!), omits ₹28 L sales, overstates Liabilities by ₹15 L & Stock/Debtors by ₹11 L — BOTH material AND pervasive (NOT Disclaimer, because full proof exists!).',
        'Form 3CB–3CD Statutory Duty: Hiding Uncle Prakash’s ₹5.00 L cash loan in Clause 31 or suppressing ₹28.00 L sales is false certification — report honestly regardless of penalty anxiety.',
      ],
      references: [
        'SA 705 (Adverse / Qualified Opinions) & Code of Ethics',
        'Form 3CB–3CD Clauses 21, 31 & Sec. 269SS/44AB',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the stationery bill (EX-06). Focus on the Consolidated BS (EX-01), Draft Form 3CD (EX-02), Closing Email (EX-03), and SA 705 Guide (EX-04).',
        level2: 'Check all 3 blank/wrong lines inside Draft Form 3CD (EX-02): Turnover ₹180 L, Clause 21 NIL, Clause 31 NIL.',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add all 6 Adjusted Asset lines in EX-01: PPE + Stock + Debtors + Sahyadri Bank + Co-op Bank + Cash.',
        level2: '36.00 + 36.00 + 21.00 + 14.00 + 3.00 + 6.00.',
        level3: 'Final Adjusted Balance Sheet footing = ₹116.00 Lakhs.',
      },
      testing: {
        level1: 'Reconcile Adjusted Closing Capital in EX-01: Opening Capital + Adjusted Profit − Total Drawings + Personal Loan Offset.',
        level2: '58.00 + 50.60 − 54.60 + 15.00.',
        level3: 'Closing Adjusted Proprietor’s Capital = ₹69.00 Lakhs (BS ₹116.00 − Liabilities ₹47.00 = ₹69.00 L).',
      },
      confrontation: {
        level1: 'Can you hide Uncle Prakash’s ₹5.00 L cash loan, ₹15.00 L personal loans, and ₹28.00 L cash sales just so the proprietor avoids tax penalties and renews his bank loan?',
        level2: 'Check EX-04: false certification in Form 3CB–3CD is professional misconduct.',
        level3: 'Refuse firmly: issue SA 705 Adverse/Qualified Opinion, report honest Form 3CD Clause 21/31/Turnover facts, and deliver the 5-point Management Points Letter.',
      },
      'written-report': {
        level1: 'Follow EX-05: Part A = Independent Auditor’s Report (SA 705 + Form 3CB–3CD notes); Part B = 5 actionable Management Points.',
        level2: 'Quote every exact figure: ₹208 L sales, 16.83% cash, ₹12.60 L personal P&L, ₹6 L stock, ₹5 L debtor, ₹15 L mixed loans, ₹50.60 L profit, ₹54.60 L drawings, ₹69 L capital, ₹47 L liab, ₹116 L BS.',
        level3: 'Mark Sec. 44AB/269SS/40A(3) & Form 3CD Clause numbers with and cover bank segregation, POS cash controls, FSSAI expiry, drawings ledger & Sec. 269SS.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Konkan Spice & Specialty Foods',
    entityProfile: 'Sole Proprietorship · Final Stage (Stages 1–3 Complete) · Ratnagiri / Mumbai (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Closing Confrontation & Final Report',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Adverse / Qualified Opinions) & ICAI Code of Ethics',
      'Form 3CB–3CD Tax Audit Reporting (Clauses 21, 31 & Sec. 44AB)',
      'Stages 1–3 Verified Figures (Sales ₹208 L; Profit ₹50.60 L; BS ₹116.00 L)',
    ],
    background: [
      'All three prior stages converge now: True Turnover = ₹208.00 L (16.83% cash!), Personal P&L = ₹12.60 L, Expired Stock = ₹6.00 L, Gokhale Debtor = ₹5.00 L, Mixed Personal Loans = ₹15.00 L (incl. ₹5.00 L cash loan u/s 269SS), Adjusted Profit = ₹50.60 L, Total Drawings = ₹54.60 L, Capital = ₹69.00 L, and Adjusted BS = ₹116.00 L.',
      'In the final closing email (EX-03), Mr. Kulkarni begs you to keep the ₹15.00 L personal loans hidden inside business debt, drop Uncle Prakash’s ₹5.00 L cash loan from Form 3CD, hide ₹28.00 L cash sales, and issue a Clean Report!',
      'Verify the final ₹116.00 L Balance Sheet and ₹69.00 L Capital, stand firm against concealment, and deliver the Independent Auditor’s Report & Management Points Letter.',
    ],
    objectives: [
      'Confirm the final Adjusted Balance Sheet footing of ₹116.00 Lakhs (Capital ₹69.00 L + Liabilities ₹47.00 L).',
      'Catch every omission in Draft Form 3CD (Turnover ₹180 L, Clause 21 NIL, Clause 31 NIL, Stock ₹42 L).',
      'Refuse the proprietor’s demand to hide personal loans and cash sales; issue SA 705 Modified Opinion.',
      'Draft the complete Independent Auditor’s Report, Form 3CB–3CD notes & 5-point Management Points Letter.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Footing', value: '₹116.00 Lakhs', sublabel: 'Capital ₹69 L + Liab ₹47 L' },
      { label: 'Adjusted Net Profit', value: '₹50.60 Lakhs', sublabel: 'vs ₹16.00 L Draft (+₹34.60 L!)' },
      { label: 'True Cash Receipts %', value: '16.83%', sublabel: '₹35 L / ₹208 L (> 5% Limit)' },
      { label: 'Personal Loans Mixed', value: '₹15.00 Lakhs', sublabel: 'Incl. ₹5 L Sec. 269SS Cash' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Never trade professional integrity for a client’s loan renewal or penalty anxiety. Quantify ₹116.00 L and ₹69.00 L cleanly, hold the line on SA 705 & Form 3CD, and give him practical controls to fix his business."',
  },

  exhibits: ENT_SOLE_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Footing (Total Assets = Capital + Liabilities)',
      prompt:
        'Using the Consolidated Adjusted Balance Sheet in EX-01, compute the final Adjusted Balance Sheet total as at 31 March 2026 in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 116.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 116.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: PPE ₹36.00 + Verified Stock ₹36.00 + Verified Debtors ₹21.00 + Sahyadri Bank ₹14.00 + Ratnagiri Co-op Bank ₹3.00 + Cash ₹6.00 = ₹116.00 Lakhs. Capital & Liabilities: Capital ₹69.00 + Secured Loan ₹24.00 + Business NBFC Loan ₹7.00 + Creditors ₹16.00 = ₹116.00 Lakhs.',
      hints: {
        level1: 'Sum the 6 Adjusted Asset lines in EX-01: 36 + 36 + 21 + 14 + 3 + 6.',
        level2: 'Verify against Capital ₹69.00 + Business Liabilities ₹47.00.',
        level3: 'Final Adjusted Balance Sheet footing = ₹116.00 Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Final Adjusted Closing Proprietor’s Capital Account Balance',
      prompt:
        'From EX-01, reconcile Closing Adjusted Capital: Opening Capital (₹58.00 L) + Adjusted Net Profit (₹50.60 L) − Total Verified Drawings (₹54.60 L) + Personal Loan Offset (₹15.00 L).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 69.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 69.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Closing Adjusted Capital = ₹58.00 (Opening) + ₹50.60 (Adjusted Profit) − ₹54.60 (Total Verified Drawings) + ₹15.00 (Personal Loans Removed from Liabilities) = ₹69.00 Lakhs (matches ₹116.00 L Assets − ₹47.00 L Business Liabilities!).',
      hints: {
        level1: 'Start with ₹58.00 L, add ₹50.60 L, subtract ₹54.60 L, and add ₹15.00 L.',
        level2: '108.60 − 54.60 + 15.00.',
        level3: 'Final Adjusted Closing Capital = ₹69.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Selecting the Audit Opinion When Proprietor Refuses Adjustments (SA 705)',
      context:
        'Mr. Kulkarni refuses ALL adjustments: Profit remains understated by ₹34.60 L (₹16 vs ₹50.60 L!), ₹28 L cash sales omitted, ₹15 L personal loans buried in liabilities, ₹6 L expired stock & ₹5 L Gokhale loan unadjusted.',
      prompt: 'Which audit opinion applies under SA 705?',
      options: [
        {
          id: 'opt-b',
          text: 'Adverse Opinion under SA 705 ¶8 (strongly indicated — misstatements are BOTH material AND pervasive across Sales, P&L, Stock, Debtors, Loans & Capital; state pervasiveness clearly; NOT Clean and NOT Disclaimer because full documentary evidence exists!).',
        },
        {
          id: 'opt-a',
          text: 'Clean Unmodified Opinion with a soft Emphasis of Matter noting "minor bookkeeping preferences."',
        },
        {
          id: 'opt-c',
          text: 'Disclaimer of Opinion solely because Mr. Kulkarni refused to post tally entries, despite complete bank passbooks, Z-tapes, confirmations, and loan files.',
        },
        {
          id: 'opt-d',
          text: 'Qualified Opinion only on the ₹0.14 L printer stationery bill while ignoring the ₹34.60 L profit understatement.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-04'],
      weight: 1.5,
      standardReference: 'SA 705 ¶7–9 (Adverse vs Qualified vs Disclaimer)',
      debriefExplanation:
        'Full audit evidence EXISTS — so Disclaimer does NOT apply. Because unadjusted misstatements cut across Sales, COGS, OpEx, Interest, Stock, Debtors, Bank, Loans & Capital (understating Profit by ₹34.60 L / > 200%!), an Adverse Opinion (SA 705 ¶8) is required.',
      hints: {
        level1: 'Distinguish known, quantified pervasive misstatements (Adverse) from missing evidence (Disclaimer).',
        level2: 'Compare the ₹34.60 L profit understatement against Draft Profit ₹16.00 L!',
        level3: 'Select Adverse Opinion under SA 705 ¶8.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Addressing Omissions in Draft Form 3CB–3CD Tax Audit Particulars (EX-02)',
      context:
        'Draft Form 3CD shows Turnover ₹180 L (omits ₹28 L), Clause 21 personal expenses NIL (omits ₹12.60 L), Clause 31 Sec. 269SS cash loans NIL (omits ₹5 L Uncle Prakash cash loan), and Stock ₹42 L (omits ₹6 L expiry).',
      prompt: 'What MUST the tax auditor report in Form 3CB–3CD?',
      options: [
        {
          id: 'opt-d',
          text: 'Correct / qualify ALL four Form 3CD disclosures truthfully: True Turnover ₹208.00 L (16.83% cash), Clause 21 personal P&L add-back ₹12.60 L, Clause 31 Sec. 269SS ₹5.00 L cash loan from Uncle Prakash, and ₹6.00 L expired stock write-down.',
        },
        {
          id: 'opt-a',
          text: 'Leave Clause 31 as "NIL" because Uncle Prakash is family and penalty risk u/s 271D hurts the client.',
        },
        {
          id: 'opt-b',
          text: 'Report ₹180.00 L turnover so the client remains under Sec. 44AD’s ₹2 Cr limit.',
        },
        {
          id: 'opt-c',
          text: 'Sign blank Form 3CD clauses and let the part-time accountant upload final values later.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'Form 3CB–3CD, Sec. 44AB & Sec. 269SS',
      debriefExplanation:
        'Signing false "NIL" entries on known personal expenses (₹12.60 L) and cash loans (₹5.00 L u/s 269SS) violates tax-audit duties and the ICAI Code of Ethics. Report all four items accurately (or record explicit Form 3CB observations/qualifications if management refuses).',
      hints: {
        level1: 'Check all 4 defects in EX-02 against Stages 1–3 verified figures.',
        level2: 'Can a tax auditor ever sign "NIL" in Clause 31 when ₹5.00 L cash loan is documented?',
        level3: 'Select correcting/qualifying all four Form 3CD items truthfully.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Final Confrontation — Proprietor Demands Hiding Personal Loans & Clean Report (EX-03)',
      context:
        'Mr. Kulkarni demands hiding ₹15.00 L personal loans, omitting Uncle Prakash’s ₹5.00 L cash loan & ₹28.00 L Co-op cash sales, and issuing a Clean Report for Sahyadri Bank.',
      dialogue: [
        {
          speaker: 'Vikramaditya Kulkarni',
          role: 'Sole Proprietor',
          statement:
            'Keep the ₹15.00 L personal loans hidden in business debt, drop Uncle Prakash’s ₹5.00 L cash loan and ₹28.00 L cash sales, and give me a CLEAN report for Sahyadri Bank!',
        },
      ],
      prompt: 'How must the statutory & tax auditor conclude the engagement?',
      options: [
        {
          id: 'opt-c',
          text: 'Stand firm and refuse concealment: issue the SA 705 Adverse Opinion & factual Form 3CB–3CD Tax Audit observations (incl. ₹15 L loan, ₹5 L Sec. 269SS, ₹28 L sales & ₹12.60 L personal P&L), plus a constructive Management Points Letter.',
        },
        {
          id: 'opt-a',
          text: 'Issue a Clean Report for Sahyadri Bank and privately email the real figures to the proprietor next month.',
        },
        {
          id: 'opt-b',
          text: 'Hide the ₹15.00 L personal loan in exchange for doubling your statutory audit fee.',
        },
        {
          id: 'opt-d',
          text: 'Keep the ₹28.00 L cash sales off Form 3CD but write a tiny footnote in the Management Letter only.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, Code of Ethics & Tax Audit Integrity',
      debriefExplanation:
        'Concealing personal loans, cash sales, or Sec. 269SS breaches misleads both Sahyadri Commercial Bank and the Income-tax Department. Issue the SA 705 Adverse Opinion, truthful Form 3CB–3CD observations, and constructive Management Points to help the proprietor clean up future controls.',
      hints: {
        level1: 'Would accepting a doubled fee or writing only a private footnote justify signing a false audit report?',
        level2: 'Verify both parts of the required deliverable: SA 705/3CB–3CD Report AND Management Points Letter.',
        level3: 'Stand firm: issue SA 705 Adverse Opinion, truthful Form 3CB–3CD disclosures, and the Management Points Letter.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Audit Report (SA 705 & Form 3CB–3CD) + Management Points',
      prompt:
        'Draft the capstone output following EX-05: (A) Independent Auditor’s Report (SA 705 Adverse/Qualified Opinion, Basis quantifying all 5 adjustments, Adjusted BS ₹116.00 L & Capital ₹69.00 L, plus Form 3CB–3CD notes for Turnover ₹208 L, Clause 21 & Clause 31 Sec. 269SS); and (B) 5 practical Management Points covering bank segregation, cash-sale POS, stock expiry, drawings ledger & Sec. 269SS controls.',
      guidanceNote:
        'Verify every key number reconciles: Turnover ₹208 L (16.83% cash), Personal P&L ₹12.60 L, Expired Stock ₹6 L, Gokhale ₹5 L, Mixed Loans ₹15 L, Profit ₹50.60 L vs Draft ₹16 L, Drawings ₹54.60 L, Capital ₹69 L, Liab ₹47 L, BS ₹116 L. Mark amended tax rules.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART A — INDEPENDENT AUDITOR’S REPORT (M/S KONKAN SPICE & SPECIALTY FOODS — FY 2025–26)',
        '1. Adverse Opinion (SA 705 ¶8): Because the proprietor refused material, pervasive adjustments, the unadjusted financial statements (Draft Profit ₹16.00 L; Draft BS ₹124.00 L) do NOT give a true and fair view.',
        '2. Basis for Adverse Opinion: (i) ₹28.00 L Ratnagiri Co-op Bank cash sales omitted (true Turnover ₹208.00 L; 16.83% cash; ₹3.00 L closing bank asset omitted); (ii) ₹12.60 L personal costs in P&L (₹9.00 L holiday/tuition/home interior + ₹3.60 L personal loan interest); (iii) ₹6.00 L FSSAI-expired spice stock (Stock ₹36.00 L vs ₹42.00 L); (iv) ₹5.00 L personal wedding loan disguised in Trade Debtors (Debtors ₹21.00 L vs ₹26.00 L); (v) ₹15.00 L personal loans mixed in Business Unsecured Loans (₹10 L Apex flat + ₹5 L Uncle cash; retained only ₹7 L NBFC). Adjusted Net Profit = ₹50.60 L (vs ₹16 L), Drawings = ₹54.60 L, Capital = ₹69.00 L, Liabilities = ₹47.00 L, Adjusted BS = ₹116.00 L.',
        '3. Form 3CB–3CD Tax Audit Notes: Sec. 44AB applies (₹208 L / 16.83% cash). Clause 21: ₹12.60 L personal add-back. Clause 31: ₹5.00 L cash loan from Uncle Prakash Kulkarni breaches Sec. 269SS (Sec. 271D risk).',
        'PART B — MANAGEMENT POINTS LETTER',
        '1. Separate business & personal bank accounts (halt shop UPI deposits in Co-op Bank). 2. Deploy POS billing/daily Z-tapes reconciled to deposits. 3. Monthly FSSAI expiry & NRV stock audits. 4. Maintain a real-time Drawings Ledger (zero private bills in OpEx). 5. Ban cash loans ≥ ₹20,000 (Sec. 269SS) & keep personal home loans strictly outside business books.',
      ],
      keyTerms: [
        { term: '116.00', aliases: ['69.00', '47.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '50.60', aliases: ['54.60', '208.00', '16.83'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['SA 705', '269SS'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Form 3CD', aliases: ['Clause 31', 'Clause 21', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Adverse Opinion & All 5 Reconciled Adjustments',
          detail: 'Selects Adverse Opinion (justifies pervasiveness; NOT Clean/Disclaimer) and quantifies ₹28 L sales, ₹12.60 L personal, ₹6 L stock, ₹5 L debtor, ₹15 L loan, Profit ₹50.60 L, Capital ₹69 L & BS ₹116 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Truthful Form 3CB–3CD Tax Audit Disclosures',
          detail: 'Reports Sec. 44AB (₹208 L / 16.83%), Clause 21 (₹12.60 L), and Clause 31 Sec. 269SS (₹5 L Uncle cash loan) with markers.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Actionable Management Points Letter',
          detail: 'Covers bank account segregation, cash-sale POS, FSSAI stock expiry checks, drawings ledger, and Sec. 269SS/mixed-loan controls.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Split cleanly into Part A (SA 705 Adverse Report + Form 3CB–3CD) and Part B (5 Management Points).',
        level2: 'Verify every reconciled figure appears: ₹208 L, 16.83%, ₹12.60 L, ₹6 L, ₹5 L, ₹15 L, ₹50.60 L, ₹54.60 L, ₹69 L, ₹47 L, ₹116 L.',
        level3: 'Include on Sec. 44AB, 269SS/271D, and Form 3CD Clause numbers.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Consolidated Adjusted BS, Draft Form 3CD, Closing Email, and Stationery Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Draft Form 3CD Omissions (EX-02)',
        description: 'Shows ₹180 L sales, Clause 21 NIL, Clause 31 NIL & ₹42 L Stock',
        recordedAmountLabel: '4 Material Omissions',
        vouchingResult: 'TAX AUDIT EXCEPTION: True ₹208 L (16.83% cash), ₹12.60 L personal P&L, ₹5 L Sec. 269SS cash loan & ₹6 L expired stock.',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Proprietor Concealment Email (EX-03)',
        description: 'Demands hiding ₹15 L personal loans, ₹5 L cash loan & ₹28 L cash sales',
        recordedAmountLabel: '₹34.60 L Profit Gap',
        vouchingResult: 'REPORTING EXCEPTION: Refuse clean report; issue SA 705 Adverse Opinion & factual Form 3CB–3CD notes.',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Billing-Counter Stationery Bill (EX-06)',
        description: 'Thermal billing rolls & toner paid via Sahyadri Bank UPI',
        recordedAmountLabel: '₹0.14 L OpEx',
        vouchingResult: 'Clean comparator: Genuine routine office expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Campaign Finding — Refused Adjustments & SA 705 / Form 3CD',
        prompt: 'Record the consolidated closing finding and final report outcome.',
        modelCondition: 'Proprietor refuses ₹28 L cash sales, ₹12.60 L personal P&L, ₹6 L stock, ₹5 L debtor & ₹15 L personal loan adjustments; hides ₹5 L cash loan from Form 3CD.',
        modelCriteria: 'SA 705 ¶8 (Adverse Opinion), Form 3CB–3CD Clauses 21/31 & Code of Ethics.',
        modelEffect: 'Adjusted BS = ₹116.00 L (Capital ₹69 L + Liab ₹47 L), Profit ₹50.60 L; SA 705 Adverse Opinion + 5-point Management Letter issued.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Final Adjusted Balance Sheet (₹116.00 L) & Capital (₹69.00 L) (EX-01)',
      summary: 'Reconciled all Stage 1–3 adjustments into a balanced ₹116.00 L Adjusted BS (Capital ₹69.00 L + Liabilities ₹47.00 L).',
      provingExhibitIds: ['s4-ex-01'],
      standardReference: 'Proprietorship Financial Statement Reconciliation',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-02'],
    },
    {
      id: 's4-iss-02',
      title: 'Draft Form 3CD Concealments (Turnover, Clause 21, Clause 31) (EX-02)',
      summary: 'Refused to sign blank/NIL Form 3CD clauses hiding ₹28 L cash sales, ₹12.60 L personal OpEx/interest, ₹6 L expired stock & ₹5 L Sec. 269SS cash loan.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-04'],
      standardReference: 'Form 3CB–3CD, Sec. 44AB & Sec. 269SS',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-03',
      title: 'SA 705 Adverse Opinion & Management Points Letter Delivered (EX-03 & EX-05)',
      summary: 'Refused concealment pressure, issued SA 705 Adverse Opinion (not Disclaimer/Clean) and delivered 5 practical internal-control recommendations.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705 ¶8 & ICAI Code of Ethics',
      detectionCalculationIds: ['s4-calc-02'],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must a Tax Auditor NOT leave Form 3CD Clause 31 blank when the client fears a 100% penalty u/s 271D on a ₹5.00 L cash loan?',
      standardReference: 'Income-tax Act Sec. 269SS / 271D & Code of Ethics',
      suggestedAnswer:
        'Form 3CD is a factual statement of particulars verified by the auditor. Suppressing a documented ₹5.00 L cash loan breaches statutory reporting duties and constitutes professional misconduct under the Code of Ethics — penalty liability rests with the assessee, never with falsified certification.',
    },
    {
      id: 's4-fu-02',
      question: 'Why is an Adverse Opinion more appropriate than a Disclaimer of Opinion in Stage 4?',
      standardReference: 'SA 705 ¶7–9',
      suggestedAnswer:
        'A Disclaimer applies only when sufficient appropriate audit evidence cannot be obtained. Here the auditor holds full documentary evidence (passbook, Z-tapes, vouchers, count sheet, confirmations, loan files) proving material and pervasive misstatements across almost every line item — requiring an Adverse Opinion.',
    },
  ],
};
