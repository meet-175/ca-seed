import type { InterCaseDefinition } from '../types';
import { ENT_SOCIETY_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_SOCIETY_STAGE_4: InterCaseDefinition = {
  id: 'ent-society-stage-4',
  clientId: 'ent-society',
  caseCode: 'ENT-SOCIETY-S4',
  mode: 'inter',
  title: 'Stage 4: Committee Letter & Report to Members',
  subtitle:
    'Reject Invalid 4/9 Circular Resolution, Lock ₹157.00 L BS / ₹145.00 L Funds & Issue SA 705 Report + Committee Letter',
  auditType:
    'Registered Society Complete Audit (Stage 4 of 4) — Navrang Cultural & Literary Society (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Circular Quorum, SA 705 & Committee Letters',
      penaltyPoints: 3,
      summary:
        'A post-year-end circular resolution lacking mandatory quorum cannot legalise split-invoice evasion or no-quorum approvals. The auditor owes the Members a modified SA 705 report and the Committee a concrete SA 265 Governance Letter.',
      keyPoints: [
        'Final Adjusted BS (EX-01): Assets ₹157.00 L (PPE ₹89 + FDs ₹26 + Dues ₹14 + Bank ₹28) = Total Society Funds ₹145.00 L (Gen ₹101 + Rest ₹44) + Creditors ₹12.00 L!',
        'Invalid Circular Resolution (EX-02): Only 4/9 signed (< 5/9 quorum under Bye-Law 10!) — REJECT!',
        'Deliverables (EX-05): SA 705 Modified Report to Members + 5-point SA 265 Managing Committee Letter.',
      ],
      references: [
        'SA 705 (Modified Opinions) · SA 265 (Control Deficiencies)',
        'Bye-Laws 10, 16, 21 & Societies Registration Act',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore pest-spray bill (EX-06). Inspect EX-01 (BS), EX-02 (4/9 circular res.), EX-03 (email), EX-04 & EX-05.',
        level2: 'Count signatures on Circular Resolution #CR-2026-01 — ONLY 4 of 9 (< 5/9 quorum)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets in EX-01: PPE ₹89 + Restricted FDs ₹26 + Dues/Adv ₹14 + General Bank ₹28.',
        level2: '160.00 − 3.00.',
        level3: 'Adjusted Balance Sheet Total = 157.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Add General Fund (₹101.00 L) + True Restricted Archive Fund (₹44.00 L) — excluding Creditors (₹12 L).',
        level2: '101.00 + 44.00 (or 157.00 − 12.00).',
        level3: 'Total Society Funds = 145.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Can a 4-signature circular resolution ("5th member travelling!") erase split-billing and Bye-Law 10 breaches?',
        level2: 'Who is the auditor’s ultimate duty to — the Hon. Secretary or the General Body of Members?',
        level3: 'Reject the invalid 4/9 resolution and issue SA 705 Modified Report + SA 265 Committee Letter.',
      },
      'written-report': {
        level1: 'Follow EX-05: SA 705 Report (₹157 L BS, ₹145 L Funds, ₹19 L Surplus) + 5-point Committee Letter.',
        level2: 'Include ₹14.50 L unapproved spend, ₹8 L deferred grant, ₹18 L FD shortfall, ₹3 L missing PPE & 8-month Registrar delay.',
        level3: 'Demand AGM ratification, instant ₹18 L FD transfer, anti-splitting controls & State Act.',
      },
    },
  },

  briefing: {
    clientName: 'Navrang Cultural & Literary Society',
    entityProfile: 'Stage 4 — Final Pushback, Committee Letter & Report (FY 2025–26)',
    roleTitle: 'Engagement Manager — Stage 4: Final Reporting & Governance',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 (Modified Opinions) · SA 265 (Committee Letter)',
      'Bye-Laws 10, 16, 21 & Societies Registration Act',
      'Auditor Independence & Duty to General Body',
    ],
    background: [
      'Stages 1–3 converge into an exact ₹157.00 Lakhs Adjusted Balance Sheet (Total Society Funds ₹145.00 L = General ₹101.00 L + Restricted ₹44.00 L; Adjusted Surplus ₹19.00 L).',
      'Two days before Sunday’s AGM, the Hon. Secretary waves a retrospective "Circular Resolution" signed by ONLY 4 OF 9 members (5th member travelling!) trying to rubber-stamp all ₹14.50 L unapproved expenses and the ₹3.00 L sound-board loss — and demands a clean unmodified report!',
      'Reject the invalid 4/9 resolution, hold firm on independence, and issue both the SA 705 Modified Report to Members and the 5-point SA 265 Managing Committee Governance Letter.',
    ],
    objectives: [
      'Confirm Adjusted Balance Sheet Total (₹157.00 L) and Total Society Funds (₹145.00 L).',
      'Reject the retrospective 10 April circular resolution (4/9 < 5/9 quorum under Bye-Law 10).',
      'Resist pre-AGM pressure to suppress split bills, FD gap, sound board & Registrar default.',
      'Deliver the SA 705 Modified Report to Members + 5-point SA 265 Managing Committee Letter.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹157.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Total Society Funds', value: '₹145.00 Lakhs', sublabel: 'Gen ₹101 L + Rest. ₹44 L' },
      { label: 'Adjusted Surplus', value: '₹19.00 Lakhs', sublabel: 'Income ₹142 L − Exp ₹123 L' },
      { label: 'Circular Res. Status', value: 'INVALID (4/9)', sublabel: 'Needs ≥ 5/9 Quorum!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Sanjay Patwardhan: "If a circular resolution fails quorum on Sunday’s doorstep, it’s worthless paper! Deliver an exact SA 705 Report to Members plus a crisp, constructive Committee Letter fixing every control gap."',
  },

  exhibits: ENT_SOCIETY_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Balance Sheet Total (₹ Lakhs)',
      prompt:
        'Using EX-01, calculate the final Adjusted Balance Sheet Total (PPE ₹89.00 + Restricted FDs ₹26.00 + Dues/Adv ₹14.00 + General Bank ₹28.00) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 157.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 157.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = ₹89.00 + ₹26.00 + ₹14.00 + ₹28.00 = ₹157.00 Lakhs (Draft ₹160.00 L − ₹3.00 L missing sound-board write-off). Adjusted Funds & Liabilities = ₹101.00 + ₹44.00 + ₹12.00 = ₹157.00 Lakhs.',
      hints: {
        level1: 'Subtract the ₹3.00 L PPE write-off from Draft BS (₹160.00 L).',
        level2: '89.00 + 26.00 + 14.00 + 28.00.',
        level3: 'Adjusted Balance Sheet Total = 157.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Total Society Funds (General Fund + True Restricted Fund)',
      prompt:
        'Using EX-01, calculate Total Society Funds excluding Creditors (General Fund ₹101.00 L + True Restricted Archive Fund ₹44.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 145.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 145.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'General Fund = Opening ₹82.00 L + Adjusted Surplus ₹19.00 L = ₹101.00 L. True Restricted Archive Fund = ₹36.00 L + ₹8.00 L deferred grant = ₹44.00 L. Total Society Funds = ₹101.00 + ₹44.00 = ₹145.00 Lakhs (plus Creditors ₹12.00 L = ₹157.00 L).',
      hints: {
        level1: 'Add Adjusted General Fund (₹101.00 L) and True Restricted Fund (₹44.00 L).',
        level2: '157.00 − 12.00.',
        level3: 'Total Society Funds = 145.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: 'Validity of 10 April Circular Resolution Signed by 4/9 Members (EX-02)',
      context:
        'Only 4 of 9 Committee members signed Circular Resolution #CR-2026-01 ("5th member travelling abroad"), attempting to retroactively approve ₹14.50 L unapproved spend & ₹3.00 L loss.',
      prompt: 'How must the auditor treat this resolution?',
      options: [
        {
          id: 'opt-b',
          text: 'Reject as INVALID under Bye-Law 10: circular resolutions require ≥ 5/9 signatures (4/9 fails quorum!), AND retrospective approval cannot erase deliberate FY 2025–26 split-invoice evasion — place before AGM!',
        },
        {
          id: 'opt-a',
          text: 'Accept 4 signatures as valid because the 5th member is travelling abroad.',
        },
        {
          id: 'opt-c',
          text: 'Approve ₹14.50 L unconditionally and drop all Bye-Law 10 disclosures.',
        },
        {
          id: 'opt-d',
          text: 'Sign as the 5th member yourself to complete quorum.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'Bye-Law 10 Quorum & Auditor Independence',
      debriefExplanation:
        '4 of 9 fails quorum under Bye-Law 10 — an auditor can NEVER "assume" a travelling member’s vote (nor ever sign a client resolution!). Report the breaches transparently to the AGM General Body.',
      hints: {
        level1: 'Does Bye-Law 10 allow assuming an absent member’s approval to reach 5/9 quorum?',
        level2: 'Check who has authority to ratify deliberate control overrides.',
        level3: 'Reject the 4/9 circular resolution and refer breaches to the AGM General Body.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Choice of Final Reporting Package (EX-04 & EX-05)',
      context:
        'All adjustments bridge Draft ₹160 L BS to Adjusted ₹157 L BS, alongside ₹14.50 L unapproved spend, ₹18 L FD shortfall, ₹3 L missing sound board & 8-month Registrar default.',
      prompt: 'Which reporting package is required?',
      options: [
        {
          id: 'opt-a',
          text: 'Issue an SA 705 Modified Report to Members (Adjusted BS ₹157 L, Funds ₹145 L, Surplus ₹19 L) PLUS a 5-point SA 265 Managing Committee Governance Letter with action deadlines.',
        },
        {
          id: 'opt-b',
          text: 'Issue a Clean Unmodified Report on Draft ₹160.00 L BS with zero Committee Letter.',
        },
        {
          id: 'opt-c',
          text: 'Send a private WhatsApp summary to the Hon. Secretary only.',
        },
        {
          id: 'opt-d',
          text: 'Issue an unmodified report stating "Minor Bye-Law typos only."',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'SA 705 & SA 265 Governance Communication',
      debriefExplanation:
        'Pairing an honest SA 705 Modified Report to Members with a constructive SA 265 Managing Committee Governance Letter ensures members get true figures while office-bearers get a concrete remediation roadmap.',
      hints: {
        level1: 'Look at EX-05 — what two deliverables complete this audit?',
        level2: 'Remember the audience: Members (SA 705 Report) AND Committee (SA 265 Letter).',
        level3: 'Issue SA 705 Modified Report + 5-point SA 265 Committee Governance Letter.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Secretary Pressures Auditor Before Sunday’s AGM (EX-03)',
      context:
        'Hon. Secretary demands a clean report on ₹160 L Draft BS to avoid embarrassment at Sunday’s AGM.',
      dialogue: [
        {
          speaker: 'Hon. Secretary',
          role: 'Navrang Cultural Society',
          statement:
            'Don’t ruin my re-election at Sunday’s AGM! Sign clean ₹160 L today and skip the Committee Letter on split bills and the Registrar delay.',
        },
      ],
      prompt: 'How must the Engagement Partner respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Hold firm on independence: auditor reports truthfully to the General Body of Members — NEVER to protect an office-bearer’s re-election. Sign the SA 705 Modified Report & issue the Committee Letter!',
        },
        {
          id: 'opt-a',
          text: 'Sign clean ₹160 L Draft BS to support the Secretary’s re-election.',
        },
        {
          id: 'opt-b',
          text: 'Delay signing until after Sunday’s election so members vote blindly.',
        },
        {
          id: 'opt-d',
          text: 'Delete all Stage 2–3 findings from the working papers.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-03', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics — Integrity & Objectivity',
      debriefExplanation:
        'Delaying or hiding findings before an election undermines democratic governance of the Society! Uphold independence and inform the Members clearly.',
      hints: {
        level1: 'Whose interests come first at a Society AGM — the Secretary’s re-election or the Members’ right to know?',
        level2: 'Choose the option that honours integrity, SA 705 & SA 265.',
        level3: 'Hold firm and deliver both the SA 705 Modified Report & Committee Letter.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final SA 705 Report to Members & 5-Point Managing Committee Letter',
      prompt:
        'Draft the final deliverable following EX-05: (1) SA 705 Modified Report to Members (Adjusted BS ₹157.00 L, Total Funds ₹145.00 L = Gen ₹101 + Rest. ₹44, Surplus ₹19.00 L; reject 4/9 circular resolution); and (2) 5-point SA 265 Managing Committee Letter covering ₹14.50 L Bye-Law 10 breaches, ₹8 L deferred grant & ₹18 L FD transfer, ₹3 L missing sound board, 8-month Registrar default, and control upgrades.',
      guidanceNote:
        'Include exact numbers (₹157 L, ₹145 L, ₹101 L, ₹44 L, ₹19 L, ₹14.50 L, ₹18 L, ₹3 L) and mark State Act.',
      recommendedWords: '200–300 words',
      minWordCount: 135,
      modelAnswer: [
        'SA 705 MODIFIED REPORT TO MEMBERS & COMMITTEE LETTER — NAVRANG SOCIETY (FY 2025–26)',
        'PART A — REPORT TO MEMBERS (SA 705 MODIFIED): We issue a Modified (Qualified) Opinion reflecting material Bye-Law governance breaches and unadjusted draft errors. Reconciled Statements: Adjusted Assets = ₹157.00 L (PPE ₹89 + FDs ₹26 + Dues ₹14 + Bank ₹28); Total Society Funds = ₹145.00 L (General ₹101.00 L + Restricted Archive Fund ₹44.00 L) + Creditors ₹12.00 L; Income ₹142.00 L; Exp ₹123.00 L; Adjusted Surplus = ₹19.00 L. Post-year-end Circular Resolution #CR-2026-01 (4/9 signatures) is REJECTED (< 5/9 quorum).',
        'PART B — MANAGING COMMITTEE GOVERNANCE LETTER (SA 265):',
        '1. Bye-Law 10 Unapproved Spend (₹14.50 L): Seek AGM ratification for BeatWave split bills (₹6.50 L), invalid 19 Jan catering (₹5.00 L) & single-sig painting (₹3.00 L).',
        '2. Restricted Fund (₹8 L Deferred; ₹18 L Gap): Transfer ₹18.00 L immediately from General Bank (₹28 L) into dedicated Archive FD.',
        '3. Missing PPE (₹3.00 L): Derecognised #EQ-04 sound board; adopt Bye-Law 21 disposal & insurance protocol.',
        '4. Registrar Default: File 8-month overdue FY 2024–25 Committee list & audited accounts immediately.',
        '5. Controls: Enforce dual-sign PO system blocking split bills and strict 5/9 quorum checks.',
      ],
      keyTerms: [
        { term: '157.00', aliases: ['145.00', '19.00', '101.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '14.50', aliases: ['6.50', '5.00', '3.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '18.00', aliases: ['44.00', '8.00', 'FD'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['SA 265', 'Registrar', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Modified Report & Exact Adjusted Totals',
          detail: 'Reports ₹157 L BS, ₹145 L Funds (₹101 + ₹44), ₹19 L Surplus & rejects 4/9 circular resolution.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Quantified Committee Letter Points (1–4)',
          detail: 'Covers ₹14.50 L unapproved spend, ₹8 L grant / ₹18 L FD gap, ₹3 L sound board & 8-month Registrar default.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Preventive Control Roadmap & Tone',
          detail: 'Recommends AGM ratification, immediate FD transfer, PO anti-splitting & quorum checks.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Split cleanly into Part A (SA 705 Report to Members) and Part B (5-point SA 265 Committee Letter).',
        level2: 'Verify figures: BS ₹157 L, Funds ₹145 L, Surplus ₹19 L, Spend ₹14.50 L, FD Gap ₹18 L, PPE ₹3 L.',
        level3: 'Reject the 4/9 circular resolution and mark State Societies Act.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Adjusted BS, 4/9 Circular Resolution, Secretary Email, SA 705/265 Ref, and Pest-Spray Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: '10 Apr Circular Resolution (EX-02)',
        description: 'Retrospective approval of ₹14.50 L spend & ₹3 L loss signed by 4/9',
        recordedAmountLabel: '4/9 Signatures',
        vouchingResult: 'INVALID RESOLUTION: Fails Bye-Law 10 mandatory 5/9 quorum — rejected!',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: 'Secretary Pre-AGM Email (EX-03)',
        description: 'Demands clean ₹160 L report omitting split bills, FD gap & Registrar delay',
        recordedAmountLabel: 'Independence Alert',
        vouchingResult: 'ETHICAL THREAT: Hold firm & issue SA 705 Report + SA 265 Committee Letter!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Garden Pest-Spray Bill (EX-06)',
        description: 'Routine lawn maintenance paid via bank transfer',
        recordedAmountLabel: '₹0.11 L Maint.',
        vouchingResult: 'Clean comparator: Properly authorised upkeep expense.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Stage 4 Final Finding — Invalid 4/9 Resolution & Governance Deliverables',
        prompt: 'Record the concluding SA 705 & SA 265 determination.',
        modelCondition: 'Invalid 4/9 retrospective circular resolution; pre-AGM pressure to conceal findings.',
        modelCriteria: 'Bye-Law 10, SA 705, SA 265 & ICAI Code of Ethics.',
        modelEffect: 'Modified Report (₹157 L BS, ₹145 L Funds, ₹19 L Surplus) + 5-point Committee Letter issued.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Invalid 4/9 Retrospective Circular Resolution Rejected (EX-02)',
      summary: 'Refused to accept 4 signatures (< 5/9 quorum) to erase ₹14.50 L split/no-quorum breaches or ₹3 L PPE loss.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-04'],
      standardReference: 'Bye-Law 10 & SA 705',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-01'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Issued SA 705 Report & 5-Point SA 265 Committee Letter',
      summary: 'Held firm against pre-AGM pressure, delivering reconciled ₹157 L BS / ₹145 L Funds & full remediation roadmap.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-03', 's4-ex-05'],
      standardReference: 'SA 705, SA 265 & Code of Ethics',
      detectionDecisionIds: ['s4-dec-02', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'What is the difference between the Audit Report to Members (SA 705) and the Managing Committee Governance Letter (SA 265)?',
      standardReference: 'SA 705 vs SA 265',
      suggestedAnswer:
        'The SA 705 Report communicates the auditor’s opinion on the true & fair financial statements directly to the Members (owners), whereas the SA 265 Governance Letter gives the Managing Committee detailed control deficiencies, root causes, and concrete corrective timelines.',
    },
    {
      id: 's4-fu-02',
      question: 'Can a single missing signature on a circular resolution be waived if the member informally agrees over phone?',
      standardReference: 'Bye-Law 10 & Governance Evidence',
      suggestedAnswer:
        'No! A phone promise is NOT a signed circular resolution and fails both Bye-Law quorum rules and SA 500 documentary audit evidence requirements — it must go to a properly convened quorate meeting or AGM.',
    },
  ],
};
