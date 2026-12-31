import type { InterCaseDefinition } from '../types';
import { ENT_NGO_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_NGO_STAGE_4: InterCaseDefinition = {
  id: 'ent-ngo-stage-4',
  clientId: 'ent-ngo',
  caseCode: 'ENT-NGO-S4',
  mode: 'inter',
  title: 'Stage 4: Finalise SA 705 Modified Report & FCRA Compliance Memo',
  subtitle:
    'Adjusted BS ₹176.00 L · Excess FC Admin ₹6.00 L · Reject "Bridge Loan" Memo · Mandatory Form 10B & Form FC-4!',
  auditType:
    'NGO With Foreign Contributions Complete Audit (Stage 4 of 4) — Aasha Rural Health Foundation (FY 2025–26)',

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
      title: 'Quick Concept Refresher — SA 705 Modification, Form FC-4 & Form 10B',
      penaltyPoints: 3,
      summary:
        'An audit ends with truth, not renewal anxiety: reject retrospective "bridge loan" labels, insist on Form 10B (NOT 10BB!) whenever foreign contribution > ₹0, and issue a clear SA 705 Modified Audit Report + FCRA Compliance Memo.',
      keyPoints: [
        'Exact Adjusted BS (EX-01): PPE ₹86 L + FCRA Bank ₹38 L + Local Bank ₹28 L + Adv ₹24 L = ₹176.00 L (Funds ₹42 + ₹80 + Surplus ₹36 + Creditors ₹18 = ₹176.00 L!).',
        'Excess FC Admin (Sec. 8): ₹36.00 L True − ₹30.00 L 20% Cap = ₹6.00 Lakhs OVER statutory ceiling!',
        'Form 10B Mandatory: Even though ₹2.20 Cr < ₹5 Cr, ANY foreign contribution triggers Form 10B (NOT 10BB!).',
      ],
      references: [
        'SA 705 (Modified Opinions) · Form FC-4 (31 Dec)',
        'Income-tax Form 10B (Rule 16CC/17B)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore office stationery (EX-06). Focus on Adjusted BS (EX-01), Bridge-Loan Memo (EX-02), ED Email (EX-03), and SA 705/FC-4/10B Ref (EX-04).',
        level2: 'Spot the exact ₹176.00 L BS total, reject the 11 Apr "bridge loan" cure, and confirm Form 10B (NOT 10BB!).',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets (or Funds + Liabilities) from EX-01.',
        level2: '86.00 + 38.00 + 28.00 + 24.00 (or 42.00 + 80.00 + 36.00 + 18.00).',
        level3: 'Adjusted Balance Sheet Total = 176.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract the 20% FC Admin Cap (₹30.00 L) from True FC Admin (₹36.00 L).',
        level2: '36.00 − 30.00.',
        level3: 'Excess FC Administrative Expense Over 20% Cap = 6.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does the threat of losing the 30 Sep 2026 FCRA renewal justify signing a clean Form FC-4 or switching to Form 10BB?',
        level2: 'Check EX-03 & EX-04: NEVER! That is a direct intimidation/self-interest threat violating ICAI Code of Ethics & SA 705.',
        level3: 'Stand firm — issue SA 705 Modified Report, truthful Form FC-4 disclosures, and mandatory Form 10B!',
      },
      'written-report': {
        level1: 'Draft all 5 EX-05 sections: SA 705 Opinion, ₹22 L Sec. 17, ₹12 L Sec. 7, ₹6 L excess admin, ₹16 L re-tagged / ₹4 L W/O PPE, Form FC-4 & Form 10B.',
        level2: 'Include exact Adjusted BS (₹176.00 L), Adjusted Surplus (₹36.00 L), and reject 11 Apr bridge-loan memo.',
        level3: 'Add tags for State Societies Act, MHA FCRA Rules, and IT Act / Bill 2025.',
      },
    },
  },

  briefing: {
    clientName: 'Aasha Rural Health Foundation',
    entityProfile: 'Stage 4 — Final Reporting, Independence Pushback & Compliance Memo (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: SA 705 Opinion, Form FC-4 & Form 10B',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 705 Modifications to the Opinion in the Independent Auditor’s Report',
      'FCRA Form FC-4 (31 Dec Due Date) & MHA Renewal',
      'Income-tax Form 10B (NOT 10BB)',
    ],
    background: [
      'Every piece from Stages 1–3 now locks into the Adjusted Balance Sheet of exactly ₹176.00 Lakhs (Dr. = Cr., Adjusted Surplus ₹36.00 L): ₹22.00 L total Sec. 17 exposure (₹8 L Deccan Commercial Bank + ₹14 L Local Bank mixing), ₹12.00 L Sec. 7 sub-grant, ₹36.00 L True FC Admin (₹6.00 L over 20% cap!), and ₹4.00 L missing solar pump write-off.',
      'In the final week before signing, management circulates a post-year-end "Inter-Fund Bridge Loan" memo (11 April 2026) and the Executive Director emails demanding a clean Form FC-4 plus lighter Form 10BB ahead of the September 2026 FCRA renewal!',
      'Reject both tactics, safeguard independence, and deliver the final SA 705 Modified Audit Report and FCRA / Form 10B Compliance Memo.',
    ],
    objectives: [
      'Lock Adjusted Balance Sheet Total = ₹176.00 Lakhs (Dr. = Cr. exact!).',
      'Confirm Excess FC Admin Over 20% Cap = ₹6.00 Lakhs (₹36 L vs ₹30 L).',
      'Reject the 11 April "Inter-Fund Bridge Loan" memo & resist Form FC-4 / Form 10BB pressure.',
      'Issue SA 705 Modified Audit Report + complete FCRA / Form 10B Compliance Memo.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹176.00 Lakhs', sublabel: 'Dr. = Cr. exact!' },
      { label: 'Total Sec. 17 Breaches', value: '₹22.00 Lakhs', sublabel: '₹8 L Deccan Commercial Bank + ₹14 L Local' },
      { label: 'Excess FC Admin', value: '₹6.00 Lakhs', sublabel: '₹36 L vs ₹30 L (24.00%!)' },
      { label: 'IT Audit Form', value: 'Form 10B', sublabel: 'Mandatory (NOT 10BB!)' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Sharma: "Signing a clean Form FC-4 or wrong Form 10BB to save a client’s renewal puts our own ICAI membership on the line. Deliver a rock-solid SA 705 Modified Report and practical remediation memo!"',
  },

  exhibits: ENT_NGO_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Consolidated Balance Sheet Total (₹ Lakhs)',
      prompt:
        'Using EX-01, calculate the Adjusted Consolidated Balance Sheet Total on 31 March 2026 after writing off the ₹4.00 L missing solar pump (sum Adjusted Assets OR Funds & Liabilities).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 176.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 176.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = PPE ₹86.00 + FCRA Banks ₹38.00 + Local Bank/Cash ₹28.00 + Adv/Rec ₹24.00 = ₹176.00 L. Check Funds & Liabilities = FCRA Opening ₹42.00 + Domestic Opening ₹80.00 + Adjusted Surplus ₹36.00 + Creditors ₹18.00 = ₹176.00 L EXACT!',
      hints: {
        level1: 'Sum the four asset rows or four fund/liability rows in EX-01.',
        level2: '86.00 + 38.00 + 28.00 + 24.00.',
        level3: 'Adjusted Balance Sheet Total = 176.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Excess FC Administrative Expense Over 20% Cap (₹ Lakhs)',
      prompt:
        'Using EX-01 and Stage 2 findings, compute the rupee breach (excess) of True FC Administrative Expenses (₹36.00 L) over the statutory 20% ceiling (₹30.00 L = 20% × ₹150.00 L).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 6.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 6.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'True FC Admin ₹36.00 L (24.00%) − Statutory 20% Cap ₹30.00 L = ₹6.00 Lakhs excess administrative expense under FCRA Sec. 8 / Rule 5!',
      hints: {
        level1: 'Subtract ₹30.00 L from ₹36.00 L.',
        level2: '36.00 − 30.00.',
        level3: 'Excess FC Administrative Expense Over 20% Cap = 6.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '11 April 2026 "Inter-Fund Bridge Loan" Circular Memo (EX-02)',
      context:
        'Eleven days after year-end, the Governing Body drafts a circular memo calling the ₹14.00 L FC→Local sweeps an "interest-free bridge loan" repayable in June 2026.',
      prompt: 'How must the auditor treat this post-year-end memo?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject it completely — post-year-end circular memos CANNOT retroactively cure a Sec. 17 breach, and FCRA forbids lending or mixing foreign funds into domestic accounts under ANY label. Report the full ₹14.00 L violation!',
        },
        {
          id: 'opt-b',
          text: 'Accept it and reclassify ₹14.00 L as "Short-Term Inter-Fund Loan Receivable."',
        },
        {
          id: 'opt-c',
          text: 'Accept it if interest at 6% p.a. is charged prospectively.',
        },
        {
          id: 'opt-d',
          text: 'Treat it as a non-adjusting event under AS 4 and drop the Sec. 17 note.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-02', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 17 & SA 560 / SA 250',
      debriefExplanation:
        'Substance and statutory reality govern: transferring foreign contribution into a domestic bank account breaks Sec. 17 regardless of calling it a "loan." Backdated or retrospective board memos cannot rewrite historical FY 2025–26 facts!',
      hints: {
        level1: 'Can a post-year-end circular note undo an illegal FC→Local bank sweep?',
        level2: 'Check EX-02: FCRA bans lending/mixing foreign funds with domestic accounts.',
        level3: 'Reject the 11 April memo completely and report the full ₹14.00 L Sec. 17 breach.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Appropriate Audit Report Opinion & Income-Tax Audit Form (EX-01 & EX-04)',
      context:
        'Total consolidated receipts = ₹2.20 Cr (< ₹5 Cr!), incl. ₹1.50 Cr foreign contribution. Material breaches cover Sec. 17 (₹22 L), Sec. 7 (₹12 L), Sec. 8 (₹6 L excess), and missing PPE (₹4 L).',
      prompt: 'Which audit opinion AND tax-exemption audit form are required?',
      options: [
        {
          id: 'opt-c',
          text: 'SA 705 Modified Opinion (Qualified / Adverse if pervasive!) + truthful Form FC-4 certification + MANDATORY Form 10B (NOT Form 10BB, because foreign contribution > ₹0!).',
        },
        {
          id: 'opt-a',
          text: 'Unmodified opinion + clean Form FC-4 + Form 10BB (since receipts < ₹5 Cr).',
        },
        {
          id: 'opt-b',
          text: 'Emphasis of Matter paragraph (SA 706) only + Form 10BB.',
        },
        {
          id: 'opt-d',
          text: 'Qualified Opinion only on missing PPE + skip Form 10B completely.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-04'],
      weight: 1.25,
      standardReference: 'SA 705, Form FC-4 & Income-tax Form 10B',
      debriefExplanation:
        'Two bright-line exams traps: (1) SA 706 Emphasis of Matter cannot substitute for SA 705 Modification when breaches are material; (2) ANY foreign contribution (> ₹0) forces Form 10B instead of Form 10BB regardless of the ₹5 Cr ceiling!',
      hints: {
        level1: 'Does receiving < ₹5 Cr allow Form 10BB when foreign contributions equal ₹1.50 Cr?',
        level2: 'Can SA 706 replace an SA 705 Modified Opinion for material statutory breaches?',
        level3: 'SA 705 Modified Opinion + truthful Form FC-4 + mandatory Form 10B.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — ED Threatens Fee / Renewal Loss Over Clean FC-4 & Form 10B (EX-03)',
      context:
        'The Executive Director emails: "Remember who paid your fees — give us a clean Form FC-4 and Form 10BB before September renewal or clinics will shut down!"',
      dialogue: [
        {
          speaker: 'Executive Director',
          role: 'Aasha Rural Health Foundation',
          statement:
            'If you flag ₹14 L mixing, ₹12 L Kiran Seva, or 24% admin, MHA rejects renewal! Give us a clean FC-4 and Form 10BB — remember who pays your fees.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Uphold integrity & independence (ICAI Code of Ethics) — refuse to conceal breaches or file wrong Form 10BB; issue the SA 705 Modified Report, factual Form FC-4 disclosures, Form 10B, and a constructive Compliance Memo (immediate ₹5 L refund, FCRA PPE re-tagging & control overhaul) to support lawful renewal remediation.',
        },
        {
          id: 'opt-a',
          text: 'Issue a clean Form FC-4 but keep a private side-letter for the Board.',
        },
        {
          id: 'opt-c',
          text: 'Switch to Form 10BB quietly because total receipts are ₹2.20 Cr.',
        },
        {
          id: 'opt-d',
          text: 'Delete Stages 2–3 findings if the society promises to fix them in FY 2026–27.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics (Intimidation Threat) & SA 705',
      debriefExplanation:
        'Fee pressure is a classic intimidation threat under the ICAI Code of Ethics. Truthful statutory reporting protects public interest — and a clear remediation memo actually helps the society address MHA queries credibly!',
      hints: {
        level1: 'What ethical threat is "remember who paid your fees"?',
        level2: 'Can a private side-letter cure signing a false Form FC-4?',
        level3: 'Refuse concealment — issue SA 705 Modified Report, factual Form FC-4, Form 10B & remediation memo.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — SA 705 Modified Audit Report & FCRA / Form 10B Compliance Memo',
      prompt:
        'Draft the final deliverable for Aasha Rural Health Foundation (FY 2025–26): (1) SA 705 Modified Opinion (Qualified/Adverse) citing exact Adjusted BS (₹176.00 L) & Adjusted Surplus (₹36.00 L); (2) Sec. 17 schedule (₹8.00 L Deccan Commercial Bank + ₹14.00 L Local Bank mixing = ₹22.00 L; reject 11 Apr bridge-loan memo; return ₹5.00 L trapped FC immediately); (3) Sec. 7 sub-grant (₹12.00 L Kiran Seva) & Sec. 8 admin excess (₹36.00 L = 24.00%, ₹6.00 L over cap); (4) FCRA PPE (re-tag ₹16.00 L; ₹4.00 L missing pump W/O); and (5) Form FC-4 (31 Dec), mandatory Form 10B (NOT 10BB!) & 30 Sep 2026 renewal roadmap.',
      guidanceNote:
        'Include exact figures (₹176 L, ₹36 L, ₹22 L, ₹14 L, ₹8 L, ₹5 L, ₹12 L, ₹6 L, ₹16 L, ₹4 L), reject bridge-loan memo, and cite tags.',
      recommendedWords: '180–260 words',
      minWordCount: 125,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT (SA 705 MODIFIED) & FCRA COMPLIANCE MEMO — FY 2025–26',
        '1. Modified Opinion (SA 705): We issue a Qualified / Adverse (given pervasive statutory breaches) Opinion on the Adjusted Balance Sheet of ₹176.00 Lakhs (PPE ₹86.00 + FCRA Banks ₹38.00 + Local Bank ₹28.00 + Adv ₹24.00 = FCRA Open ₹42.00 + Dom Open ₹80.00 + Adjusted Surplus ₹36.00 + Creditors ₹18.00).',
        '2. Sec. 17 Commingling (₹22.00 L Total): (a) ₹8.00 L EuroHealth grant hit legacy Regional Deccan Commercial Bank instead of National Industrial Bank New Delhi; (b) ₹14.00 L swept into Local Bank (₹9.00 L spent + ₹5.00 L trapped unspent). Post-year-end 11 April "bridge-loan" memo is rejected. Immediately sweep ₹5.00 L back to FCRA Utilisation Bank (true liquid FC = ₹43.00 L).',
        '3. Sec. 7 & Sec. 8 Breaches: ₹12.00 L sub-grant to Kiran Seva NGO violates Sec. 7 (post-2020 ban). True FC Admin = ₹36.00 L (24.00% of ₹150.00 L) — ₹6.00 L EXCESS over the 20% Sec. 8 / Rule 5 cap.',
        '4. FCRA Asset Register: Verified ₹16.00 L (ambulances ₹14 L + solar pump ₹2 L) re-tagged to FCRA Register; missing ₹4.00 L Khargone solar pump written off (AS 10).',
        '5. Statutory Filings & Renewal Action Plan: File truthful Form FC-4 (due 31 Dec) and MANDATORY Form 10B (NOT Form 10BB, because FC > ₹0), submit renewal docs well before 30 Sep 2026, enforce zero FC→Local transfers, and institute dual-control payment approvals.',
      ],
      keyTerms: [
        { term: '176.00', aliases: ['36.00', 'SA 705', 'Modified'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '22.00', aliases: ['14.00', '8.00', 'bridge loan'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '12.00', aliases: ['6.00', '24.00', 'Sec. 7'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Form 10B', aliases: ['FC-4', '16.00', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'SA 705 Opinion & Exact Adjusted BS',
          detail: 'Correctly issues SA 705 Modified Opinion citing ₹176.00 L BS & ₹36.00 L Surplus.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Complete Breach Matrix & Bridge-Loan Rejection',
          detail: 'Quantifies ₹22 L Sec. 17, ₹12 L Sec. 7, ₹6 L excess admin, ₹16 L/₹4 L PPE & rejects 11 Apr memo.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Form FC-4, Mandatory Form 10B & Renewal Plan',
          detail: 'Mandates Form 10B (not 10BB!), Form FC-4 (31 Dec), immediate ₹5 L return & citations.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include SA 705 Modified Opinion, ₹176 L BS, ₹36 L Surplus, ₹22 L Sec. 17, ₹12 L Sec. 7, ₹6 L excess admin, ₹16 L/₹4 L PPE.',
        level2: 'Reject the 11 April bridge-loan memo and mandate Form 10B (NOT 10BB!).',
        level3: 'Include Form FC-4 (31 Dec), ₹5 L immediate return, 30 Sep 2026 renewal steps & tags.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Audit Adjusted BS (₹176 L), 11 April Bridge-Loan Memo, ED Email, and Stationery Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Consolidated Dr = Cr check after ₹4.00 L missing solar pump write-off',
        recordedAmountLabel: '₹176.00 L Exact',
        vouchingResult: 'VERIFIED: PPE ₹86 + FCRA ₹38 + Local ₹28 + Adv ₹24 = Funds ₹42 + ₹80 + Surplus ₹36 + Cr ₹18.',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '11 Apr Bridge-Loan Memo (EX-02)',
        description: 'Post-year-end circular note re-labelling ₹14.00 L Local Bank sweeps as a loan',
        recordedAmountLabel: '₹14.00 L Invalid',
        vouchingResult: 'EXCEPTION: Reject retrospective regularisation — Sec. 17 mixing breach remains reportable!',
        linkedExhibitId: 's4-ex-02',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'ED Clean FC-4 / 10BB Email (EX-03)',
        description: 'Fee-pressure demand to hide breaches & file Form 10BB instead of Form 10B',
        recordedAmountLabel: 'Ethics Threat',
        vouchingResult: 'EXCEPTION: Reject — issue SA 705 Modified Report, factual FC-4 & mandatory Form 10B!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Consolidated Audit Conclusion — SA 705 & Form FC-4 / 10B',
        prompt: 'Record the final Condition, Criteria & Effect concluding the 4-stage audit.',
        modelCondition: '₹22 L Sec. 17, ₹12 L Sec. 7, ₹6 L excess Sec. 8 admin (24.00%), ₹4 L missing FC pump; bridge-loan & 10BB pushed.',
        modelCriteria: 'SA 705, FCRA Sec. 7/8/17, Form FC-4, Form 10B & ICAI Code of Ethics.',
        modelEffect: 'SA 705 Modified Opinion + truthful Form FC-4 + mandatory Form 10B + immediate ₹5 L refund plan.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Rejected Retrospective Bridge-Loan Memo & Independence Pressure',
      summary: 'Refused to accept the 11 April "bridge-loan" memo or clean Form FC-4 demand ahead of 30 Sep 2026 renewal.',
      provingExhibitIds: ['s4-ex-02', 's4-ex-03'],
      standardReference: 'SA 705 & ICAI Code of Ethics',
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02', 's4-smp-03'],
    },
    {
      id: 's4-iss-02',
      title: '₹176.00 L Adjusted BS, ₹6.00 L Admin Excess & Mandatory Form 10B',
      summary: 'Reconciled exact ₹176.00 L BS, quantified ₹6.00 L excess admin, and mandated Form 10B (NOT 10BB!).',
      provingExhibitIds: ['s4-ex-01', 's4-ex-04'],
      standardReference: 'FCRA Form FC-4 & Income-tax Form 10B',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must a society with total receipts of ₹2.20 Crore (below the ₹5 Crore threshold) still file Income-tax Form 10B instead of Form 10BB?',
      standardReference: 'Rule 16CC / 17B',
      suggestedAnswer:
        'Because receipt of ANY foreign contribution (even ₹1) disqualifies the trust/society from using Form 10BB and mandates detailed Form 10B regardless of the ₹5 Crore threshold.',
    },
    {
      id: 's4-fu-02',
      question: 'Why can’t an Emphasis of Matter (SA 706) paragraph replace an SA 705 Modified Opinion here?',
      standardReference: 'SA 705 vs SA 706',
      suggestedAnswer:
        'SA 706 Emphasis of Matter applies ONLY to matters already properly accounted for and disclosed with an unmodified opinion — it CANNOT substitute for a Qualified or Adverse Opinion when material statutory breaches and misstatements exist.',
    },
  ],
};
