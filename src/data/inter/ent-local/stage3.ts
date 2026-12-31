import type { InterCaseDefinition } from '../types';
import { ENT_LOCAL_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_LOCAL_STAGE_3: InterCaseDefinition = {
  id: 'ent-local-stage-3',
  clientId: 'ent-local',
  caseCode: 'ENT-LOCAL-S3',
  mode: 'inter',
  title: 'Stage 3: Grant Utilisation Certificates & Municipal Assets',
  subtitle:
    '₹22.00 L Overstated Water-Supply UC (₹12 L Idle FD + ₹10 L Salary Diversion!) → Adjusted Surplus ₹10.00 L & ₹18 L Untagged Assets',
  auditType:
    'Local Body (Municipality) Complete Audit (Stage 3 of 4) — Indrapura Municipal Council (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Tied Grant UCs & Municipal Asset Registers',
      penaltyPoints: 3,
      summary:
        'A Utilisation Certificate (UC) tells the State Government how public money was actually spent. Certifying idle FDs or diverted staff salaries as "100% utilised" misleads the funder AND inflates municipal surplus!',
      keyPoints: [
        'Overstated UC (EX-02): ₹80.00 L certified − ₹58.00 L eligible spend = ₹22.00 L unspent (₹12 L idle FD + ₹10 L diverted to General salaries!).',
        'Adjusted Surplus: Draft ₹35.00 L − ₹3.00 L cash shortage (Stage 2) − ₹22.00 L deferred grant = ₹10.00 Lakhs!',
        'Assets (EX-03): ₹18.00 L donated hall & lights omitted from register; ₹14.00 L garbage compactor mis-tagged to Water Grant!',
      ],
      references: [
        'NMAM Grant Accounting & Fixed Asset Register Rules',
        'SA 505 Bank Confirmations & DLFA Part-II Reporting',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the ₹0.62 L LED bulb bill (EX-06). Focus on UC Audit (EX-02), Asset Register (EX-03), and Bank Confirmation (EX-04).',
        level2: 'Spot ₹22.00 L overstated UC (₹12 L FD + ₹10 L salary diversion) and ₹18 L omitted civic assets!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Eligible Water-Supply Spend (₹58.00 L) from Certified UC Amount (₹80.00 L) in EX-02.',
        level2: '80.00 − 58.00 (check: 12.00 + 10.00).',
        level3: 'Overstated / Unspent Tied Water-Supply Grant = 22.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Start with Draft Surplus (₹35.00 L) and subtract BOTH Stage 2 Cash Shortage (₹3.00 L) AND Stage 3 Unspent Grant Deferral (₹22.00 L).',
        level2: '35.00 − 3.00 − 22.00.',
        level3: 'Adjusted Consolidated Surplus = 10.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a Municipality sign a "100% utilised" UC just to unlock next year’s grant tranche?',
        level2: 'Check EX-02 & EX-05: NO — ₹12 L sits idle in FD & ₹10 L paid General salaries → MUST issue revised UC & restore ₹10 L!',
        level3: 'Defer ₹22.00 L to Unspent Tied Grant Liability, retract false UC, restore ₹10 L, & fix Asset Register tags!',
      },
      'written-report': {
        level1: 'Cite ₹22 L overstated UC (₹12 L FD + ₹10 L salary diversion), Adjusted Surplus ₹10.00 L & ₹18 L untagged / ₹14 L mis-tagged assets.',
        level2: 'Note clean ₹0.62 L LED bill & SA 505 confirmation of ₹199 L bank/FD total.',
        level3: 'Hand exact ₹652.00 L Adjusted BS & ₹48.00 L total irregularities to Stage 4!',
      },
    },
  },

  briefing: {
    clientName: 'Indrapura Municipal Council',
    entityProfile: 'Stage 3 — Grant Utilisation Certificate & Municipal Asset Register Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Grant Compliance & Fixed Asset Verification',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'NMAM Grant Accounting & Fixed Asset Register Manual',
      'State Urban Development Dept. UC Certification Rules',
      'SA 505 External Bank Confirmations',
    ],
    background: [
      'Following Stage 1’s clue about the February 2026 "100% utilised" UC, vouching proves only ₹58.00 L of the ₹80.00 L Urban Water-Supply Grant was actually spent on eligible pipeline works! ₹12.00 L sits idle in a Treasury FD (confirmed by SA 505!) and ₹10.00 L was diverted to General Fund staff salaries!',
      'Meanwhile, physical verification confirms the prior DLFA warning went unheeded: ₹18.00 L of donated/built civic assets are missing from the Fixed Asset Register, and a ₹14.00 L garbage compactor was wrongly tagged to the Water-Supply Grant!',
      'Defer ₹22.00 L to Unspent Tied Grant Liability (Adjusted Surplus = ₹10.00 L!), demand a revised UC, and prepare Stage 4’s final DLFA report.',
    ],
    objectives: [
      'Quantify Overstated / Unspent Tied Water-Supply Grant = ₹22.00 Lakhs.',
      'Recompute Adjusted Consolidated Surplus = ₹10.00 Lakhs (₹35 − ₹3 − ₹22 L).',
      'Flag ₹10.00 L unauthorized salary diversion & demand ₹10.00 L General Fund restoration.',
      'Flag ₹18.00 L omitted civic assets & re-tag ₹14.00 L garbage compactor.',
    ],
    financialSnapshot: [
      { label: 'Overstated UC', value: '₹22.00 Lakhs', sublabel: '₹12 L FD + ₹10 L salaries!' },
      { label: 'Adjusted Surplus', value: '₹10.00 Lakhs', sublabel: '₹35 − ₹3 − ₹22 L' },
      { label: 'Untagged Assets', value: '₹18.00 Lakhs', sublabel: 'Missing from register' },
      { label: 'Treasury Bank/FDs', value: '₹199.00 Lakhs', sublabel: 'SA 505 confirmed' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Anjali Deshpande: "Signing a 100% UC when ₹12 L sits untouched in an FD and ₹10 L paid staff salaries is a direct false-certification offence. Retract the UC, book the ₹22 L liability, and protect public grant integrity!"',
  },

  exhibits: ENT_LOCAL_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Overstated / Unspent Tied Water-Supply Grant in UC (₹ Lakhs)',
      prompt:
        'Using EX-02, calculate how much of the ₹80.00 L Urban Water-Supply Grant certified in the Feb 2026 UC was NOT spent on eligible water-pipeline works (idle FD + diverted salaries) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 22.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 22.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02'],
      solutionSteps:
        'Certified UC ₹80.00 L − Eligible Water-Supply Spend ₹58.00 L = ₹22.00 Lakhs (Idle FD ₹12.00 L + General Salary Diversion ₹10.00 L)!',
      hints: {
        level1: 'Subtract ₹58.00 L from ₹80.00 L (or add ₹12.00 + ₹10.00).',
        level2: '80.00 − 58.00.',
        level3: 'Overstated / Unspent Tied Grant = 22.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Adjusted Consolidated Municipal Surplus (₹ Lakhs)',
      prompt:
        'Adjust Draft Surplus (₹35.00 L) for BOTH Stage 2’s missing Cash Shortage Loss (₹3.00 L) AND Stage 3’s deferred Unspent Tied Grant (₹22.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 10.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 10.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-02'],
      solutionSteps:
        'Draft Surplus ₹35.00 L − Cash Shortage Loss ₹3.00 L − Unspent Tied Grant Deferred ₹22.00 L = ₹10.00 Lakhs! (Adjusted Income ₹358.00 L − Adjusted Exp ₹348.00 L = ₹10.00 L!)',
      hints: {
        level1: 'Start from ₹35.00 L and subtract ₹3.00 L and ₹22.00 L.',
        level2: '35.00 − 25.00.',
        level3: 'Adjusted Consolidated Surplus = 10.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: 'False 100% UC on ₹80.00 L Tied Water-Supply Grant (EX-02 & EX-04)',
      context:
        'SA 505 proves ₹12.00 L sits idle in a Treasury FD while ₹10.00 L paid General Fund staff salaries — leaving only ₹58.00 L eligible spend.',
      prompt: 'What accounting adjustment and grant-reporting action are required?',
      options: [
        {
          id: 'opt-d',
          text: 'Defer ₹22.00 L out of Income into Unspent Tied Grant Liability (Adjusted Surplus → ₹10.00 L), retract the false Feb 2026 UC with a revised ₹58.00 L UC, require General Fund to restore ₹10.00 L diverted to salaries, and report as Part-II DLFA Para!',
        },
        {
          id: 'opt-a',
          text: 'Leave ₹80.00 L in Income because ₹12 L FD sits in a municipal bank.',
        },
        {
          id: 'opt-b',
          text: 'Defer only ₹12.00 L and accept ₹10.00 L salary diversion as "admin overhead."',
        },
        {
          id: 'opt-c',
          text: 'Sign the 100% UC and promise to spend ₹22 L next year.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'NMAM Grant Rules & UC Integrity',
      debriefExplanation:
        'Neither idle FDs nor diverted General salaries qualify as eligible Water-Supply expenditure! Deferring ₹22.00 L preserves honest fund statements and corrects the false UC filed with the State Dept.',
      hints: {
        level1: 'Are idle FDs and General staff salaries eligible spend on a tied Water-Supply pipeline grant?',
        level2: 'Remember ₹12 L + ₹10 L = ₹22.00 L Unspent Tied Grant Liability!',
        level3: 'Defer ₹22 L, retract Feb UC, restore ₹10 L from General Fund & report as Part-II Para.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: '₹18.00 L Untagged Civic Assets & ₹14.00 L Mis-Tagged Compactor (EX-03)',
      context:
        'Donated community hall & park lights (₹18.00 L) were omitted from the Asset Register despite prior DLFA warnings, while a ₹14.00 L General Fund garbage compactor was tagged to Water-Supply Grant.',
      prompt: 'How must the auditor handle both asset observations?',
      options: [
        {
          id: 'opt-b',
          text: 'Raise a Part-II Asset Control Observation demanding immediate register entry/valuation of ₹18.00 L omitted civic assets (per NMAM) AND re-tag the ₹14.00 L garbage compactor cleanly to the General Fund (never double-counted against Water Grant!).',
        },
        {
          id: 'opt-a',
          text: 'Ignore ₹18.00 L because donated assets cost zero cash.',
        },
        {
          id: 'opt-c',
          text: 'Leave the compactor tagged to Water-Supply Grant so the UC looks higher.',
        },
        {
          id: 'opt-d',
          text: 'Write off the entire ₹340.00 L Infrastructure PPE.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'NMAM Fixed Asset Register Controls',
      debriefExplanation:
        'Even donated assets carry maintenance, custody, and encroachment risks — omitting them breaches NMAM asset tracking! And funding-source tagging prevents double-claiming General Fund purchases under tied grants.',
      hints: {
        level1: 'Why must donated assets still appear in the Municipal Fixed Asset Register?',
        level2: 'Check EX-03: re-tag ₹14 L compactor out of Water-Supply Grant into General Fund.',
        level3: 'Log Part-II para to tag/value ₹18 L omitted assets AND re-tag ₹14 L compactor cleanly.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Accounts Officer Says "Correcting the UC Will Lose Next Year’s Grant!"',
      context:
        'The Accounts Officer pleads that revising the ₹80 L UC down to ₹58 L will delay FY 2026–27 water funding from the State Dept.',
      dialogue: [
        {
          speaker: 'Accounts Officer',
          role: 'Indrapura Municipal Council',
          statement:
            'If we withdraw the 100% UC, the State Dept. will freeze next year’s water tranche! Just let ₹80 L stand since we’ll finish the pipes later.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse firmly — certifying unspent/diverted funds as "utilised" is a false UC punishable by grant recovery & blacklisting! File an accurate ₹58.00 L revised UC, park ₹22.00 L as Unspent Liability, and disclose the diversion transparently.',
        },
        {
          id: 'opt-b',
          text: 'Let ₹80.00 L stand and write an unsigned memo internally.',
        },
        {
          id: 'opt-c',
          text: 'Count the ₹14.00 L General Fund compactor toward Water-Supply UC.',
        },
        {
          id: 'opt-d',
          text: 'Skip mentioning the ₹10.00 L salary diversion.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'Grant UC Integrity & SA 250',
      debriefExplanation:
        'Truthful UCs build long-term credibility with the State Government — falsifying a UC (or padding it with unrelated assets like a garbage compactor) risks clawbacks and criminal accountability.',
      hints: {
        level1: 'What happens if the State Dept. discovers ₹12 L idle FD & ₹10 L salary diversion behind a 100% UC?',
        level2: 'Never pad a tied grant UC with unrelated General Fund equipment!',
        level3: 'Refuse firmly — revise UC to ₹58.00 L, defer ₹22.00 L & disclose the diversion transparently.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — ₹22.00 L Overstated UC & Municipal Assets',
      prompt:
        'Document all Stage 3 findings: (1) ₹80.00 L Water-Supply UC overstated by ₹22.00 L (only ₹58.00 L eligible spend; ₹12.00 L idle FD + ₹10.00 L diverted to General salaries); (2) SA 505 confirmation (₹199.00 L total bank/FD) & deferral to Unspent Tied Grant Liability → Adjusted Surplus = ₹10.00 L (₹35 − ₹3 − ₹22 L); (3) ₹18.00 L omitted civic assets & ₹14.00 L mis-tagged garbage compactor; and (4) Stage 4 ₹652.00 L Adjusted BS handoff.',
      guidanceNote:
        'Cite exact figures (₹80 L, ₹58 L, ₹22 L, ₹12 L, ₹10 L, ₹199 L, ₹10.00 L, ₹18 L, ₹14 L), clean ₹0.62 L LED bill &.',
      recommendedWords: '150–220 words',
      minWordCount: 99,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — GRANT UTILISATION CERTIFICATES & ASSETS',
        '1. False UC & Diversion (EX-02/04): Feb 2026 UC claimed ₹80.00 L utilised, yet only ₹58.00 L eligible pipeline spend occurred. Missing ₹22.00 L = ₹12.00 L idle FD (confirmed in ₹199.00 L SA 505 bank total) + ₹10.00 L diverted to General staff salaries!',
        '2. Accounting Impact: Deferred ₹22.00 L to Unspent Tied Grant Liability (Income ₹380 → ₹358 L). Adjusted Surplus = ₹35.00 − ₹3.00 (Stage 2 shortage) − ₹22.00 = ₹10.00 L! Retract false UC & restore ₹10.00 L from General Fund.',
        '3. Asset Register Controls (EX-03): ₹18.00 L donated hall/lights omitted from Asset Register (tag/value per NMAM); ₹14.00 L General Fund garbage compactor re-tagged out of Water Grant. Clean comparator: ₹0.62 L LED bulb bill verified.',
        '4. Stage 4 Carry-Over: Exact Adjusted BS = ₹652.00 L; total Part-II irregularities = ₹48.00 L (₹14 + ₹12 + ₹22 L)!',
      ],
      keyTerms: [
        { term: '22.00', aliases: ['12.00', '10.00', '58.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '10.00', aliases: ['Surplus', '358', '199.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '18.00', aliases: ['14.00', 'compactor', 'Asset'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '652.00', aliases: ['48.00', 'VERIFY', 'UC'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'UC Reconciliation & Diversion Breakdown',
          detail: 'Quantifies ₹22 L overstated UC (₹12 L idle FD + ₹10 L salary diversion) citing SA 505 confirmation.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Adjusted Surplus & Liability Entry',
          detail: 'Books ₹22 L Unspent Grant Liability → Adjusted Surplus ₹10.00 L (₹35 − ₹3 − ₹22 L).',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Asset Register Controls & Stage 4 Handoff',
          detail: 'Flags ₹18 L untagged & ₹14 L mis-tagged compactor, clean ₹0.62 L bill & hands ₹652 L BS to Stage 4.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹22 L overstated UC (₹12 L FD + ₹10 L salary diversion), Adjusted Surplus ₹10 L & ₹18 L / ₹14 L assets.',
        level2: 'Mention SA 505 ₹199 L bank confirmation & clean ₹0.62 L LED bulb bill.',
        level3: 'Hand exact ₹652.00 L Adjusted BS & ₹48.00 L irregularities into Stage 4!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Water-Supply UC, Asset Register, SA 505 Bank Confirmation, and LED Bulb Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Water-Supply Grant UC (EX-02/04)',
        description: '₹80 L certified vs ₹58 L spend (₹12 L FD + ₹10 L salary diversion)',
        recordedAmountLabel: '₹22.00 L Overstated',
        vouchingResult: 'FALSE UC: Defer ₹22 L to Liability; Surplus → ₹10.00 L; restore ₹10 L from General Fund!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Municipal Asset Register (EX-03)',
        description: '₹18 L omitted donated assets + ₹14 L mis-tagged garbage compactor',
        recordedAmountLabel: 'Control Breach',
        vouchingResult: 'EXCEPTION: Part-II Asset Control Para; re-tag compactor & record omitted assets!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'Ward-3 LED Bulb Bill (EX-06)',
        description: 'Routine street-light maintenance with store inward log',
        recordedAmountLabel: '₹0.62 L Valid',
        vouchingResult: 'Clean comparator: Properly authorized General Fund maintenance.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹22 L False UC & Untagged Municipal Assets',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: '₹80 L UC overstated by ₹22 L (₹12 L FD + ₹10 L salary diversion); ₹18 L untagged & ₹14 L mis-tagged assets.',
        modelCriteria: 'NMAM Grant/Asset Rules & State UC Certification Norms.',
        modelEffect: 'Unspent Liab ₹22 L, Surplus → ₹10 L, Adjusted BS ₹652 L & ₹48 L Part-II irregularities.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹22.00 L Overstated Water-Supply UC & Salary Diversion',
      summary: 'Reconciled SA 505 deposits (₹199 L) to defer ₹22 L unspent grant → Adjusted Surplus ₹10.00 L.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-04'],
      standardReference: 'NMAM Grant Accounting',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: '₹18.00 L Omitted Civic Assets & ₹14.00 L Mis-Tagged Compactor',
      summary: 'Escalated NMAM Asset Register failure & prevented double-counting General Fund equipment in Water Grant.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-05'],
      standardReference: 'NMAM Fixed Asset Rules',
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must ₹12.00 L parked in a Treasury Fixed Deposit be excluded from a Water-Supply Grant Utilisation Certificate?',
      standardReference: 'NMAM / Grant UC Rules',
      suggestedAnswer:
        'A fixed deposit is merely a parking/investment of cash — NOT expenditure on water-supply pipeline works! Until spent on eligible project costs, it remains Unspent Tied Grant Liability.',
    },
    {
      id: 's3-fu-02',
      question: 'Why should donated municipal land and park lights still be entered into the Municipal Fixed Asset Register?',
      standardReference: 'NMAM Asset Register Controls',
      suggestedAnswer:
        'To prevent land encroachment, track ongoing maintenance responsibility, maintain complete stewardship of public property, and comply with NMAM double-entry disclosure.',
    },
  ],
};
