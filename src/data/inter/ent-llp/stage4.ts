import type { InterCaseDefinition } from '../types';
import { ENT_LLP_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_LLP_STAGE_4: InterCaseDefinition = {
  id: 'ent-llp-stage-4',
  clientId: 'ent-llp',
  caseCode: 'ENT-LLP-S4',
  mode: 'inter',
  title: 'Stage 4: Form 8, Form 11 & Final Audit Report',
  subtitle:
    'Adjusted BS (₹40.20 L), Form 11 Errors & 153-Day Delay, Form 8 Solvency Refusal & SA 705/570 Report',
  auditType:
    'Limited Liability Partnership Complete Audit (Stage 4 of 4) — Deccan MedTech Solutions LLP (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Form 11, Form 8, SA 705 & SA 570',
      penaltyPoints: 3,
      summary:
        'Reconcile every carried-over figure into the Adjusted Balance Sheet (₹40.20 L), catch statutory defects and late fees on Forms 11 & 8, and deliver a firm SA 705 Modified Opinion + SA 570 Material Uncertainty report.',
      keyPoints: [
        'Adjusted Balance Sheet Identity: PPE ₹24.00 + Inv ₹5.00 + Good Rec ₹7.00 + Genuine Vendor Adv ₹2.00 + Cash ₹2.20 = ₹40.20 L = Equity ₹8.20 L (24+4−2.4−17.4) + Liabilities ₹32.00 L (10+8+12+2).',
        'Form 11 Due Date Trap: Due 30 May 2026 (NOT 30 Oct!). Filing on 30 Oct 2026 is 153 days late (baseline ₹100/day = ₹15,300), plus Form 11 wrongly lists non-DP Kiran Nair as DP and ₹28 L paid-up!',
        'SA 705 + SA 570 Reporting: When DPs refuse ₹14.00 L Horizon bad debt, ₹4.00 L JV-04 reversal, and funding support, issue a Modified Opinion (Qualified/Adverse — justify pervasiveness!) AND a separate SA 570 Material Uncertainty Related to Going Concern section (never bury in EOM).',
      ],
      references: [
        'LLP Act, 2008 Sec. 34 (Form 8) & Sec. 35 (Form 11)',
        'SA 705 (Modified Opinions) & SA 570 (Going Concern) · ITR-5',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the office electricity/lease bill (EX-06). Focus on the Consolidated Statement (EX-01), Draft Forms 11 & 8 (EX-02), DP Email (EX-03), and Deadlines/SA Guide (EX-04).',
        level2: 'Check Form 11’s planned upload date (30 Oct 2026) vs the statutory due date (30 May 2026) and who is listed as DP!',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the five Adjusted Assets in EX-01: Equipment + Inventory + Good Rec + Genuine Vendor Adv + Cash.',
        level2: '24.00 + 5.00 + 7.00 + 2.00 + 2.20 = Total Equity (₹8.20 L) + Liabilities (₹32.00 L).',
        level3: 'Adjusted Balance Sheet footing = ₹40.20 Lakhs.',
      },
      testing: {
        level1: 'Count calendar days strictly after 30 May 2026 up to and including 30 October 2026.',
        level2: 'May remaining (1) + Jun (30) + Jul (31) + Aug (31) + Sep (30) + Oct (30).',
        level3: 'Form 11 filing delay = 153 days (₹15,300 baseline @ ₹100/day).',
      },
      confrontation: {
        level1: 'Can you issue a clean Unmodified Report when ₹18 L+ of unadjusted misstatements (₹14 L bad debt + ₹4 L sham IP) dwarf ₹8.20 L equity and ₹5.80 L solvency deficit exists?',
        level2: 'Check EX-04 on SA 705 (Modified Opinion) + SA 570 (separate Material Uncertainty section) & Form 11/8 defects.',
        level3: 'Refuse firmly: issue SA 705 Modified Opinion (Adverse/Qualified justified) + SA 570 Material Uncertainty, refuse false Form 8 endorsement, and list Form 3/11/8/ITR-5 corrections.',
      },
      'written-report': {
        level1: 'Follow EX-05: Part A = Independent Auditor’s Report (Opinion, Basis, SA 570, Legal/Rule 24); Part B = Filing Checklist (Forms 3, 8, 11 & ITR-5).',
        level2: 'Quote every exact figure: ₹44 L turnover, ₹24 L paid-up, ₹2.40 L drawings, ₹14 L bad debt, −₹17.40 L loss, ₹8.20 L equity, ₹40.20 L BS, ₹5.80 L deficit (0.74x), 153-day delay.',
        level3: 'Mark amended statutory thresholds, penalties, and tax dates with and explicitly require DP ratification of appointment (Rule 24(11)).',
      },
    },
  },

  briefing: {
    clientName: 'M/s Deccan MedTech Solutions LLP',
    entityProfile: 'Limited Liability Partnership · Final Stage (Stages 1–3 Complete) · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: Form 8, Form 11 & Final Report',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'LLP Act, 2008 Sec. 34 (Form 8) & Sec. 35 (Form 11)',
      'SA 705 (Modifications to the Opinion) & SA 570 (Going Concern)',
      'Rule 24(8)/(11) Audit Mandate · ITR-5 Due 31 Oct',
    ],
    background: [
      'All three prior stages converge now: Verified Turnover = ₹44.00 L (> ₹40 L), Paid-Up Contribution = ₹24.00 L (₹28.00 L committed; ₹4.00 L unpaid Rohan JV-04), Excess DP Drawings = ₹2.40 L, Horizon Bio-Labs Bad Debt = ₹14.00 L, Adjusted Net Loss = −₹17.40 L, Solvency Deficit = ₹5.80 L (0.74x), and Adjusted Balance Sheet = ₹40.20 L.',
      'The client’s compliance consultant has prepared Draft Form 11 & Draft Form 8 riddled with errors — including naming non-DP Kiran Nair as a DP and delaying Form 11 by 153 days to 30 October 2026 — while DPs demand a CLEAN Unmodified Report before tomorrow’s bank meeting!',
      'Audit EX-01 to EX-06, lock the Adjusted Balance Sheet and Form 11 late-day count, withstand final DP pressure, and deliver the Independent Auditor’s Report & LLP Filing Checklist.',
    ],
    objectives: [
      'Confirm the final Adjusted Balance Sheet footing of ₹40.20 Lakhs (Assets = ₹8.20 L Equity + ₹32.00 L Liabilities).',
      'Identify all Form 11, Form 8 & Form 3 defects and calculate the exact Form 11 filing delay (153 days).',
      'Refuse DPs’ demand for a clean report; select SA 705 Modified Opinion + SA 570 Material Uncertainty reporting.',
      'Draft the complete Independent Auditor’s Report and actionable Filing Checklist (Forms 3, 8, 11 & ITR-5).',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Footing', value: '₹40.20 Lakhs', sublabel: 'Equity ₹8.20 L + Liab ₹32.00 L' },
      { label: 'Adjusted Net Loss', value: '−₹17.40 Lakhs', sublabel: 'Turnover ₹44.00 L (S1)' },
      { label: 'Solvency Deficit (S3)', value: '₹5.80 Lakhs', sublabel: 'Current Ratio 0.74x' },
      { label: 'Form 11 Target Date', value: '30 Oct 2026', sublabel: 'Due 30 May 2026!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "This is the signing moment. Reconcile ₹40.20 L, nail every Form 11/8 defect including the 153-day delay, refuse to hide behind a clean opinion, and hand them an airtight SA 705/570 Report + Filing Checklist."',
  },

  exhibits: ENT_LLP_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Footing (Total Assets = Equity + Liabilities)',
      prompt:
        'Using the Consolidated Adjusted Statement in EX-01, compute the exact final Adjusted Balance Sheet total (Assets = Partners’ Equity + Total Liabilities) as at 31 March 2026 in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 40.20).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 40.2,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Assets: PPE ₹24.00 + Inventory ₹5.00 + Good Receivables ₹7.00 (21 − 14) + Genuine Vendor Advances ₹2.00 (6 − 4) + Cash ₹2.20 = ₹40.20 Lakhs. Equity & Liabilities: Equity ₹8.20 (24 + 4 − 2.40 − 17.40) + LT Bank Loan ₹10.00 + ST Bank Loan ₹8.00 + Payables/GST-PF ₹12.00 + Customer Adv ₹2.00 = ₹40.20 Lakhs.',
      hints: {
        level1: 'Add Equipment (24), Inventory (5), Good Receivables (7), Genuine Vendor Adv (2), and Cash (2.20).',
        level2: 'Verify against Equity (8.20) + Liabilities (10 + 8 + 12 + 2 = 32.00).',
        level3: 'Final Adjusted Balance Sheet footing = ₹40.20 Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Draft Form 11 (Annual Return) Filing Delay in Days',
      prompt:
        'Form 11 is statutorily due on 30 May 2026, but the consultant plans to upload it alongside Form 8 on 30 October 2026 (EX-02). Calculate the exact number of days late.',
      formatHint: 'Enter the exact whole number of days late (e.g., 153).',
      unitLabel: 'Days',
      suffix: 'days',
      expectedValue: 153,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02', 's4-ex-04'],
      solutionSteps:
        'Days strictly after 30 May 2026 up to 30 October 2026: May (1 day: 31st) + June (30) + July (31) + August (31) + September (30) + October (30) = 153 days late. At baseline ₹100/day = ₹15,300 additional fee.',
      hints: {
        level1: 'Count remaining days in May after the 30th, then full months June through September, plus 30 days in October.',
        level2: '1 + 30 + 31 + 31 + 30 + 30.',
        level3: 'Form 11 filing delay = 153 days.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'testing',
      title: 'Identifying All Statutory Defects in Draft Form 11 & Form 8 (EX-02)',
      context:
        'The compliance consultant submitted Draft Form 11 (naming Kiran Nair as DP, leaving Rule 24(8) audit tick blank, ₹28 L paid-up, upload 30 Oct 2026) and Draft Form 8 (₹38 L turnover, "ABLE TO PAY" ticked).',
      prompt: 'Which assessment accurately captures the filing defects before upload?',
      options: [
        {
          id: 'opt-b',
          text: 'All four errors must be corrected before filing: (1) remove Kiran Nair as DP (match Form 3); (2) tick Rule 24(8) mandatory audit; (3) report ₹24.00 L paid-up & ₹44.00 L turnover; (4) file Form 11 by 30 May (avoid 153-day delay / ₹15,300+ penalty) & fix unsupported Form 8 solvency.',
        },
        {
          id: 'opt-a',
          text: 'Bundling Form 11 with Form 8 on 30 October 2026 is permitted under LLP Rules with zero late fee since both relate to FY 2025–26.',
        },
        {
          id: 'opt-c',
          text: 'Naming Kiran Nair as DP in Form 11 automatically updates MCA records without filing Form 3 or amending the LLP Agreement.',
        },
        {
          id: 'opt-d',
          text: 'Draft Form 8 Part B may retain ₹38.00 L turnover and ₹28.00 L paid-up because Form 11 and Form 8 are internal compliance summaries.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'LLP Act Sec. 34, 35 & Form 3/8/11 Rules',
      debriefExplanation:
        'Form 11 (due 30 May) and Form 8 (due 30 Oct) have separate deadlines and must reconcile exactly to Form 3 and the audited accounts! Filing Kiran as DP contradicts Form 3, omitting the Rule 24(8) tick misstates audit applicability, and bundling on 30 Oct triggers 153 days of additional fees (baseline ₹15,300).',
      hints: {
        level1: 'Check every mismatch between EX-02, Form 3 (non-DP Kiran, ₹28 L committed), and Stage 1–3 audited figures.',
        level2: 'Verify Form 11 due date (30 May) vs Form 8 due date (30 Oct) — never merge them without incurring late fees.',
        level3: 'Select correcting all four errors: Kiran DP mismatch, audit tick, ₹24 L / ₹44 L figures, 153-day Form 11 delay & Form 8 solvency.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'risk-materiality',
      title: 'Selecting the Appropriate Audit Opinion & Going Concern Section (SA 705 & SA 570)',
      context:
        'DPs refuse to adjust ₹14.00 L Horizon bad debt, ₹4.00 L JV-04 unvalued IP, ₹2.40 L excess DP payout, and ₹6.00 L earned AMC revenue (net misstatements far exceed ₹8.20 L Adjusted Equity!), AND omit going-concern disclosures despite ₹5.80 L deficit (0.74x).',
      prompt: 'Which reporting structure complies with SA 705 and SA 570?',
      options: [
        {
          id: 'opt-d',
          text: 'Issue a Modified Opinion under SA 705 (Adverse Opinion if unadjusted misstatements are pervasive relative to ₹8.20 L equity & ₹40.20 L BS — or Qualified if clearly confined) PLUS a separate Material Uncertainty Related to Going Concern section under SA 570 (never buried in EOM).',
        },
        {
          id: 'opt-a',
          text: 'Issue a Clean Unmodified Opinion with a polite Emphasis of Matter mentioning "routine collection delays at Horizon Bio-Labs."',
        },
        {
          id: 'opt-b',
          text: 'Issue a Disclaimer of Opinion purely because DPs refused to post adjusting entries, even though full documentary proof (CIRP order, bank statements) exists.',
        },
        {
          id: 'opt-c',
          text: 'Issue a Qualified Opinion only on the ₹0.54 L office electricity bill and omit any mention of Horizon Bio-Labs or Form 8 solvency.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.5,
      standardReference: 'SA 705 (Modified Opinions) & SA 570 (Going Concern)',
      debriefExplanation:
        'Disclaimer applies to inability to obtain sufficient appropriate audit evidence — NOT known, quantified refusal to adjust! Here the auditor HAS conclusive evidence (CIRP order, bank proof, LLP Agreement). Issue a Modified Opinion (Adverse strongly indicated as misstatements overwhelm ₹8.20 L equity, or clearly justified Qualified) plus a separate SA 570 Material Uncertainty section (never EOM).',
      hints: {
        level1: 'Distinguish known misstatements (Qualified/Adverse) from missing evidence (Disclaimer).',
        level2: 'Where does Material Uncertainty Related to Going Concern belong under SA 570 — inside EOM or its own separate section?',
        level3: 'Select SA 705 Modified Opinion (Adverse/Qualified) + separate SA 570 Material Uncertainty section.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Final Confrontation — DPs Demand Clean Report Before Bank Board Meeting (EX-03)',
      context:
        'Ananya Rao & Rohan Deshmukh insist on a clean Unmodified Report today to avoid losing the ₹18.00 L bank loan, refuse all adjustments, and tell you to "ignore" Form 11’s errors and 153-day delay.',
      dialogue: [
        {
          speaker: 'Ananya Rao & Rohan Deshmukh',
          role: 'Designated Partners',
          statement:
            'Give us a clean Unmodified Report right now with zero going-concern note! And ignore Form 11 naming Kiran as DP and filing on 30 October — MCA rarely checks!',
        },
      ],
      prompt: 'How must the statutory auditor conclude the engagement?',
      options: [
        {
          id: 'opt-c',
          text: 'Stand firm and refuse: document the refusal in writing, issue the SA 705 Modified Opinion & SA 570 Material Uncertainty warning, refuse to certify an unsupported Form 8 "Able to Pay" declaration, and issue the Form 3/11/8/ITR-5 Filing Checklist flagging the 153-day delay and Rule 24(11) ratification.',
        },
        {
          id: 'opt-a',
          text: 'Sign a clean Unmodified Report for tomorrow’s bank meeting and attach an undated side email listing the real losses next week.',
        },
        {
          id: 'opt-b',
          text: 'Accept hiding Kiran’s DP error and 153-day delay inside Form 11 so long as the DPs sign a personal indemnity letter protecting the auditor.',
        },
        {
          id: 'opt-d',
          text: 'Backdate Form 11 filing approval to 30 May 2026 inside the audit working papers to erase the additional fee penalty.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705, SA 570, LLP Act Sec. 34/35 & Professional Integrity',
      debriefExplanation:
        'Signing a clean report when known misstatements and insolvency exist defrauds the lending bank; backdating or hiding Form 11 defects breaches integrity and LLP Act duties. Issue the honest SA 705/570 Report, refuse unsupported Form 8 endorsement, and deliver the full written Filing Checklist.',
      hints: {
        level1: 'Can a private indemnity letter or undated side email override an auditor’s statutory opinion to Deccan Mercantile Bank?',
        level2: 'Check both parts of the required final output: SA 705/570 Report AND Form 3/11/8/ITR-5 Checklist.',
        level3: 'Stand firm: refuse the clean report, issue SA 705/570 + Form 8 warning, and deliver the complete Filing Checklist.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Independent Auditor’s Report & LLP Filing Checklist',
      prompt:
        'Draft the final capstone output per EX-05: (A) Independent Auditor’s Report (SA 705 Modified Opinion + Basis quantifying all 4 adjustments + separate SA 570 Material Uncertainty Related to Going Concern + Rule 24(11) & Form 8 solvency regulatory notes); and (B) Statutory Filing Checklist covering Form 3, Form 11 (fixing Kiran DP error, audit tick & 153-day delay), Form 8, and ITR-5.',
      guidanceNote:
        'Reconcile all final figures (Turnover ₹44.00 L, Paid-Up ₹24.00 L, Drawings ₹2.40 L, Bad Debt ₹14.00 L, Net Loss −₹17.40 L, Equity ₹8.20 L, BS ₹40.20 L, Deficit ₹5.80 L / 0.74x, Form 11 delay 153 days / ₹15,300 baseline), mark recent amendments, and distinguish SA 570 from EOM.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'PART A — INDEPENDENT AUDITOR’S REPORT (TO THE PARTNERS OF M/S DECCAN MEDTECH SOLUTIONS LLP)',
        '1. Adverse / Qualified Opinion (SA 705 — state & justify pervasiveness): Because management refused to adjust material misstatements affecting multiple lines and overwhelming Net Equity (₹8.20 L), the unadjusted financial statements do NOT give a true and fair view in accordance with applicable standards and LLP Act, 2008.',
        '2. Basis for Modified Opinion: (i) ₹6.00 L earned Mar AMC revenue omitted (true Turnover ₹44.00 L vs ₹38.00 L); (ii) ₹4.00 L Rohan JV-04 unvalued IP recorded without Rule 23(2) valuer (Paid-Up ₹24.00 L vs ₹28.00 L); (iii) ₹2.40 L excess DP payouts (₹2.00 L remun + ₹0.40 L int) expensed instead of drawings; (iv) ₹14.00 L Horizon Bio-Labs NCLT CIRP (18 Mar 2026) bad debt omitted — true Net Loss −₹17.40 L, Equity ₹8.20 L, Adjusted BS ₹40.20 L.',
        '3. Material Uncertainty Related to Going Concern (SA 570 — separate section): Realisable current assets ₹16.20 L vs 12-month liabilities ₹22.00 L leave a ₹5.80 L deficit (0.74x), ₹2.20 L cash, ₹3.00 L overdue GST/PF, and zero committed funding.',
        '4. Other Legal/Regulatory Notes: Rule 24(8) audit mandatory (Turnover ₹44 L; Form 3 ₹28 L). Kiran Nair’s solo appointment violates Rule 24(11) — formal DP ratification needed. Draft Form 8 Part A "Able to Pay" solvency tick is UNSUPPORTED.',
        'PART B — LLP STATUTORY FILING CHECKLIST',
        '• Form 3 (30 days of change): Update only if DPs amend agreement/roles; do not misstate Kiran as DP without executed agreement.',
        '• Form 11 (Due 30 May 2026): Remove Kiran Nair as DP; tick Rule 24(8) audit mandatory; correct paid-up to ₹24.00 L (₹4 L unpaid). Avoid 30 Oct 2026 upload = 153 days late (₹15,300 baseline @ ₹100/day).',
        '• Form 8 (Due 30 Oct 2026): Update Part B to ₹44.00 L turnover & ₹40.20 L BS; remove unqualified "Able to Pay" tick unless minimum ₹5.80 L funding/moratorium executed.',
        '• ITR-5 (Due 31 Oct 2026): Align taxable loss/Sec. 40(b) cap with audited statements.',
      ],
      keyTerms: [
        { term: '40.20', aliases: ['8.20', '17.40'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '153', aliases: ['30 May', '15,300'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Adverse', 'Qualified'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'SA 570', aliases: ['Form 11', 'Form 8', 'Form 3', 'ITR-5', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Modified Opinion & Complete Adjusted Figures Bridge',
          detail: 'Selects Adverse/Qualified Opinion (justifies pervasiveness; NOT Disclaimer/Clean) and reconciles ₹44 L turnover, ₹24 L paid-up, ₹2.40 L excess DP, ₹14 L bad debt, −₹17.40 L loss, ₹8.20 L equity & ₹40.20 L BS.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'SA 570 Separate Going Concern & Regulatory Warnings',
          detail: 'Places ₹5.80 L deficit (0.74x) in a separate SA 570 section (not EOM), flags Rule 24(11) ratification & rejects false Form 8 "Able to Pay" tick.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Actionable Checklist (Forms 3, 8, 11 & ITR-5) + 153-Day Delay',
          detail: 'Fixes Kiran DP error, Rule 24(8) tick, 153-day Form 11 delay (30 May → 30 Oct; ₹15,300 baseline), Form 8 Part A/B, Form 3, and ITR-5 deadline.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Split cleanly into Part A (SA 705/570 Auditor’s Report) and Part B (Form 3, 11, 8, ITR-5 Checklist).',
        level2: 'Verify every key number appears: ₹44 L, ₹24 L, ₹2.40 L, ₹14 L, −₹17.40 L, ₹8.20 L, ₹40.20 L, ₹5.80 L, 153 days.',
        level3: 'Include markers for amended LLP Act caps/Small LLP concession and Sec. 40(b)/ITR-5 dates.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect the Consolidated Adjusted BS, Draft Form 11/8 Extracts, DP Closing Email, and Office Lease/Electricity Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Draft Form 11 Annual Return (EX-02)',
        description: 'Lists Kiran as DP, blank audit tick, ₹28 L paid-up & target date 30 Oct 2026',
        recordedAmountLabel: '153 Days Late',
        vouchingResult: 'MULTI-ERROR EXCEPTION: Wrong DP role vs Form 3, omitted Rule 24(8) tick, ₹4 L overstated paid-up, & 153-day delay (₹15,300 baseline).',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Draft Form 8 Part A & B (EX-02 & EX-03)',
        description: 'Shows ₹38.00 L turnover & ticks "ABLE TO PAY" despite ₹5.80 L deficit',
        recordedAmountLabel: '₹40.20 L Adj BS',
        vouchingResult: 'CRITICAL EXCEPTION: Omits ₹6 L AMC revenue & ₹14 L Horizon bad debt; false solvency tick requires SA 705/570 reporting.',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Office Lease & Electricity Bill (EX-06)',
        description: 'Baner Pune monthly utility receipt & lease renewal acknowledgement',
        recordedAmountLabel: '₹0.54 L OpEx',
        vouchingResult: 'Clean comparator: Routine paid admin expense inside ₹35.00 L OpEx.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Campaign Finding — Form 11/8 Defects & SA 705/570 Reporting',
        prompt: 'Record the consolidated statutory filing defects and final audit report modification.',
        modelCondition: 'Draft Form 11 lists non-DP Kiran, misses audit tick, overstates paid-up (₹28 L), and delays 153 days; Draft Form 8 reports ₹38 L turnover & false "Able to Pay" solvency.',
        modelCriteria: 'LLP Act Sec. 34/35, Rule 24(8)/(11), SA 705 & SA 570.',
        modelEffect: 'Adjusted BS = ₹40.20 L (Equity ₹8.20 L); ₹15,300+ Form 11 fee risk; Modified Opinion (SA 705) + separate SA 570 Material Uncertainty issued.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Adjusted Balance Sheet Reconciliation (₹40.20 L) (EX-01)',
      summary: 'Locked all Stage 1–3 adjustments into a balanced ₹40.20 L Statement (Equity ₹8.20 L + Liabilities ₹32.00 L).',
      provingExhibitIds: ['s4-ex-01'],
      standardReference: 'LLP Act Sec. 34 & Financial Statement Reconciliation',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-02'],
    },
    {
      id: 's4-iss-02',
      title: 'Form 11 Errors, 153-Day Delay & Form 8 False Solvency (EX-02)',
      summary: 'Exposed Kiran DP error, blank Rule 24(8) tick, ₹28 L overstated paid-up, 153-day Form 11 delay (30 May → 30 Oct), and false Form 8 solvency tick.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-04'],
      standardReference: 'LLP Act Sec. 34, 35 & Form 3/8/11 Rules',
      detectionCalculationIds: ['s4-calc-02'],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-03',
      title: 'Refusal of Clean Opinion Demand — SA 705 & SA 570 Issued (EX-03 & EX-05)',
      summary: 'Refused DPs’ clean-report pressure, issuing SA 705 Modified Opinion + separate SA 570 Material Uncertainty section & complete Filing Checklist.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04', 's4-ex-05'],
      standardReference: 'SA 705 & SA 570 Going Concern',
      detectionCalculationIds: ['s4-calc-01'],
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why is a Disclaimer of Opinion inappropriate here despite the Designated Partners refusing to adjust ₹14.00 L bad debt and ₹4.00 L sham IP?',
      standardReference: 'SA 705 ¶7–9',
      suggestedAnswer:
        'A Disclaimer applies only when the auditor is UNABLE to obtain sufficient appropriate audit evidence and the possible effect is pervasive. Here we HAVE conclusive evidence (NCLT CIRP order, bank statements, LLP Agreement) of known misstatements — requiring either a Qualified or Adverse Opinion (not a Disclaimer).',
    },
    {
      id: 's4-fu-02',
      question: 'Why must Form 11 and Form 8 be tracked independently even though both relate to FY 2025–26?',
      standardReference: 'LLP Act Sec. 34 & Sec. 35',
      suggestedAnswer:
        'Form 11 (Annual Return) is due within 60 days of year-end (30 May 2026) and captures partner details/contributions reconciled to Form 3 — whereas Form 8 (Statement of Account & Solvency) is due 30 October 2026. Waiting until 30 Oct to file Form 11 creates a 153-day default and additional fees.',
    },
  ],
};
