import type { InterCaseDefinition } from '../types';
import { ENT_MSCS_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_MSCS_STAGE_4: InterCaseDefinition = {
  id: 'ent-mscs-stage-4',
  clientId: 'ent-mscs',
  caseCode: 'ENT-MSCS-S4',
  mode: 'inter',
  title: 'Stage 4: Sec. 73 Audit Report & Reporting to Central Registrar',
  subtitle:
    'Adjusted BS ₹710.00 L · Combined Exposure ₹53.00 L · Reject 16 Apr MRL · Submit Report to Central Registrar!',
  auditType:
    'Multi-State Co-operative Society Complete Audit (Stage 4 of 4) — Sahyadri Interstate Agro & Credit MSCS Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — SA 580 MRL Limits & Central Registrar Reporting',
      penaltyPoints: 3,
      summary:
        'A signed Management Representation Letter (SA 580) NEVER overrides contradictory bank evidence — and an MSCS auditor reports directly to the Central Registrar whenever Sec. 73(2)(b) book entries or Sec. 64 violations surface.',
      keyPoints: [
        'Exact Adjusted BS (EX-01): Loans ₹420 + FDs/G-Secs ₹115 + Vindhya ₹25 + Cash ₹72 + PPE ₹64 + Clearing ₹14 = ₹710.00 L (Share ₹160 + Reserve ₹85 + Educ ₹0.20 + Surplus ₹14.80 + Deposits ₹390 + Cr/Prov ₹60 = ₹710.00 L!).',
        'Total Exposure (EX-02): ₹28.00 L Book-Entry-Only JVs + ₹25.00 L Unauthorized Vindhya Infra Equity = ₹53.00 Lakhs!',
        'Reject 16 Apr MRL (EX-03) & Fee Threat (EX-04): Uphold SA 580, SA 705 & ICAI Code of Ethics!',
      ],
      references: [
        'MSCS Act Sec. 73 / 78 (Central Registrar Reporting)',
        'SA 580 (Written Representations), SA 705 & ICAI Code of Ethics',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the ₹0.09 L postage receipt (EX-06). Focus on Adjusted BS (EX-01), Breach Matrix (EX-02), 16 Apr MRL (EX-03), and Chairman Email (EX-04).',
        level2: 'Spot exact ₹710.00 L BS, ₹53.00 L exposure, invalid SA 580 MRL, and the ₹4.50 L fee-delay threat!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum Adjusted Assets (or Funds & Liabilities) in EX-01.',
        level2: '420 + 115 + 25 + 72 + 64 + 14.',
        level3: 'Final Adjusted Balance Sheet Total = 710.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Add Total Book-Entry-Only JVs (₹28.00 L) and Unauthorized Sec. 64 Equity (₹25.00 L) from EX-02.',
        level2: '28.00 + 25.00.',
        level3: 'Total Book-Entry & Sec. 64 Exposure = 53.00 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does holding back your ₹4.50 L audit fee justify omitting the Central Registrar Special Report?',
        level2: 'Check EX-04: NEVER! That is a textbook intimidation threat under ICAI Code of Ethics!',
        level3: 'Stand firm — reject 16 Apr MRL, issue SA 705 Modified Report & report ₹53.00 L exposure to Central Registrar!',
      },
      'written-report': {
        level1: 'Draft both EX-05 sections: Modified Sec. 73 Report (₹710 L BS, ₹20 L profit, ₹85 L Reserve, ₹0.20 L Educ, ₹14.80 L surplus) + Central Registrar Special Report (₹53 L exposure).',
        level2: 'Reject 16 Apr MRL, cite missing Sec. 70 panel ref & list exit/recovery deadlines.',
        level3: 'Mark post-2023 MSCS Act provisions.',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Interstate Agro & Credit MSCS Ltd.',
    entityProfile: 'Stage 4 — Final Sec. 73 Report, Independence Pushback & Central Registrar Filing (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 4: SA 705 Opinion & Central Registrar Escalation',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'MSCS Act Sec. 70, 73 & 78 — Central Registrar Reporting',
      'SA 580 Written Representations & SA 705 Modified Opinions',
      'ICAI Code of Ethics (Intimidation Threat)',
    ],
    background: [
      'Every Stage 1–3 adjustment now balances to the exact paisa inside the ₹710.00 Lakhs Adjusted Balance Sheet (Reserve ₹85.00 L, Education Fund ₹0.20 L, Unappropriated Surplus ₹14.80 L, Clearing ₹14.00 L, Provisions ₹60.00 L) — exposing ₹53.00 Lakhs of reportable breaches!',
      'Before signing, management hands over a 16 April "Zero Book-Entry Disclosure" representation letter and the Chairman emails threatening to stall your ₹4.50 L audit fee pending "board review" if you escalate to the Central Registrar before their 6-branch Gujarat expansion!',
      'Reject both maneuvers and deliver the final Sec. 73 Modified Audit Report plus Special Compliance Report to the Central Registrar.',
    ],
    objectives: [
      'Lock Final Adjusted Balance Sheet Total = ₹710.00 Lakhs (Dr. = Cr. exact!).',
      'Confirm Combined Book-Entry & Sec. 64 Exposure = ₹53.00 Lakhs.',
      'Reject the invalid 16 April SA 580 MRL & withstand the ₹4.50 L fee-delay threat.',
      'Issue Sec. 73 Modified Audit Report + Special Compliance Report to the Central Registrar.',
    ],
    financialSnapshot: [
      { label: 'Adjusted BS Total', value: '₹710.00 Lakhs', sublabel: 'Dr. = Cr. exact!' },
      { label: 'Reportable Exposure', value: '₹53.00 Lakhs', sublabel: '₹28 L JV + ₹25 L Sec. 64' },
      { label: 'Statutory Reserves', value: '₹85.20 Lakhs', sublabel: '₹85 L Res. + ₹0.20 L Educ.' },
      { label: 'Escalation Target', value: 'Central Registrar', sublabel: 'Mandatory MSCS filing!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Kulkarni: "Fee holds never bend an auditor’s signature. Nail the exact ₹710 L Balance Sheet, reject that hollow MRL, and send the Central Registrar a crystal-clear Special Compliance Report."',
  },

  exhibits: ENT_MSCS_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Final Adjusted Balance Sheet Total (₹ Lakhs)',
      prompt:
        'Using EX-01, verify and enter the Final Adjusted Balance Sheet Total on 31 March 2026 in ₹ Lakhs (sum Adjusted Assets OR Funds & Liabilities).',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 710.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 710.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Adjusted Assets = Loans ₹420 + Permitted FDs/G-Secs ₹115 + Vindhya Shares ₹25 + Cash ₹72 + PPE ₹64 + Clearing ₹14 = ₹710.00 L. Funds & Liab = Share ₹160 + Reserve ₹85 + Educ. Fund ₹0.20 + Unappr. Surplus ₹14.80 + Deposits ₹390 + Creditors/Prov ₹60 = ₹710.00 L EXACT!',
      hints: {
        level1: 'Sum the six asset rows (or six liability/equity rows) in EX-01.',
        level2: '420 + 115 + 25 + 72 + 64 + 14.',
        level3: 'Final Adjusted Balance Sheet Total = 710.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Combined Book-Entry & Sec. 64 Unauthorized Exposure (₹ Lakhs)',
      prompt:
        'Using EX-02, sum Total Book-Entry-Only Transactions (₹28.00 L) and Unauthorized Sec. 64 Equity (₹25.00 L) to be escalated to the Central Registrar.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 53.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 53.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-02'],
      solutionSteps:
        'Book-Entry-Only JVs (JV-904 ₹18.00 L + JV-912 ₹10.00 L = ₹28.00 L) + Unauthorized Vindhya Infra Equity (₹25.00 L) = ₹53.00 Lakhs combined statutory exposure!',
      hints: {
        level1: 'Add ₹28.00 L and ₹25.00 L from EX-02.',
        level2: '28.00 + 25.00.',
        level3: 'Combined Statutory Exposure = 53.00 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '16 April "Zero Book-Entry Disclosure" Representation Letter (EX-03)',
      context:
        'Management submits a draft MRL declaring the ₹28.00 L manual JVs to be "ordinary operational clearing requiring no Sec. 73(2)(b) disclosure."',
      prompt: 'How must the auditor treat this draft representation under SA 580?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject it — under SA 580, written representations NEVER override contradictory audit evidence (₹0 bank movement on JV-904/912!) or relieve the auditor of statutory Sec. 73(2)(b) reporting duties. Report full ₹28.00 L exposure!',
        },
        {
          id: 'opt-a',
          text: 'Accept it and issue a clean Sec. 73(2)(b) answer.',
        },
        {
          id: 'opt-b',
          text: 'Accept it if two additional Directors co-sign it.',
        },
        {
          id: 'opt-d',
          text: 'Drop Stage 2 working papers once the MRL is filed.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-02'],
      weight: 1.25,
      standardReference: 'SA 580 Written Representations & MSCS Sec. 73(2)(b)',
      debriefExplanation:
        'SA 580 explicitly forbids relying on management representations that contradict objective audit evidence! Co-signing an inaccurate letter makes zero legal difference.',
      hints: {
        level1: 'Can a signed Management Representation Letter override ₹0 bank movement?',
        level2: 'Check SA 580: written representations supplement evidence — never replace or contradict it.',
        level3: 'Reject the 16 April MRL completely and report full ₹28.00 L Sec. 73(2)(b) breach.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Audit Opinion & Central Registrar Escalation (EX-01, EX-02 & EX-05)',
      context:
        'Total breaches cover missing Sec. 70 panel confirmation, ₹28.00 L zero-cash book entries, ₹25.00 L unauthorized related-party equity (total ₹53.00 L), and omitted Sec. 63 reserves.',
      prompt: 'Which final reporting package must the auditor issue?',
      options: [
        {
          id: 'opt-a',
          text: 'SA 705 Modified Statutory Audit Report (Sec. 73) on exact ₹710.00 L Adjusted BS (answering Sec. 73(2) inquiries factually!) PLUS a separate Special Compliance Report filed directly with the Central Registrar of Co-operative Societies.',
        },
        {
          id: 'opt-b',
          text: 'Unmodified opinion + verbal note to the Board.',
        },
        {
          id: 'opt-c',
          text: 'SA 706 Emphasis of Matter only (skipping SA 705 modification).',
        },
        {
          id: 'opt-d',
          text: 'Send report ONLY to State Registrar in Maharashtra (ignoring Central Registrar).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 73 / 78 & SA 705',
      debriefExplanation:
        'Multi-State societies report to the CENTRAL Registrar — never just a single State Registrar! Multiple material breaches mandate an SA 705 Modified Report plus a separate Special Compliance Report.',
      hints: {
        level1: 'Which regulator oversees a Multi-State Co-operative Society — State or Central Registrar?',
        level2: 'Remember SA 706 cannot substitute for SA 705 Modification when breaches are material!',
        level3: 'Issue SA 705 Modified Sec. 73 Report + Special Compliance Report to the Central Registrar.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Chairman Threatens to Hold ₹4.50 L Audit Fee (EX-04)',
      context:
        'Chairman emails threatening to freeze the ₹4.50 L audit fee invoice unless Central Registrar escalation is dropped ahead of Gujarat expansion.',
      dialogue: [
        {
          speaker: 'Chairman',
          role: 'Sahyadri Interstate MSCS Ltd.',
          statement:
            'Drop the Central Registrar escalation before our Gujarat expansion — otherwise Accounts will hold your ₹4.50 L audit fee invoice.',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Stand firm against the intimidation threat (ICAI Code of Ethics!) — document the email in audit working papers (SA 230), refuse to alter findings for fee release, and submit BOTH the Modified Sec. 73 Report and Central Registrar Special Report.',
        },
        {
          id: 'opt-a',
          text: 'Delay filing until the Gujarat expansion approval arrives.',
        },
        {
          id: 'opt-c',
          text: 'Remove ₹25 L Vindhya Infra from the report to release ₹4.50 L fees.',
        },
        {
          id: 'opt-d',
          text: 'Sign a clean report with an off-record email warning.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'ICAI Code of Ethics (Intimidation Threat) & SA 230',
      debriefExplanation:
        'Withholding audit fees to silence adverse findings is a severe intimidation threat. Upholding integrity protects interstate depositors and upholds the dignity of the CA profession!',
      hints: {
        level1: 'Can a client’s fee hold ever justify altering a statutory audit opinion?',
        level2: 'Document the threat under SA 230 and refuse suppression!',
        level3: 'Stand firm and submit BOTH the Modified Sec. 73 Report & Central Registrar Special Report.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Sec. 73 Modified Report & Central Registrar Compliance Report',
      prompt:
        'Draft the final deliverable for Sahyadri Interstate MSCS Ltd. (FY 2025–26): (1) SA 705 Modified Statutory Audit Report (Sec. 73) citing exact Adjusted BS (₹710.00 L), Adjusted Profit (₹20.00 L), Reserve Fund (₹85.00 L), Education Fund (₹0.20 L) & Unappropriated Surplus (₹14.80 L); (2) Specific Sec. 70 panel gap & Sec. 73(2)(b) answers on ₹28.00 L zero-cash book entries (JV-904 ₹18 L + JV-912 ₹10 L); (3) Central Registrar Special Report on ₹53.00 L exposure (+ ₹25.00 L Vindhya Infra equity, 35% spouse stake!); and (4) Reject 16 Apr MRL + remediation deadlines.',
      guidanceNote:
        'Cite exact figures (₹710 L, ₹20 L, ₹85 L, ₹0.20 L, ₹14.80 L, ₹53 L, ₹28 L, ₹18 L, ₹10 L, ₹25 L) and tags.',
      recommendedWords: '180–260 words',
      minWordCount: 125,
      modelAnswer: [
        'SEC. 73 MODIFIED AUDIT REPORT & CENTRAL REGISTRAR SPECIAL REPORT — FY 2025–26',
        '1. SA 705 Modified Opinion (Sec. 73): Reporting on the exact Adjusted Balance Sheet of ₹710.00 Lakhs (Loans ₹420 + Permitted FDs/G-Secs ₹115 + Vindhya ₹25 + Cash ₹72 + PPE ₹64 + Clearing ₹14 = Share ₹160 + Reserve ₹85 + Educ. Fund ₹0.20 + Unappr. Surplus ₹14.80 + Deposits ₹390 + Cr/Prov ₹60). Adjusted Profit = ₹20.00 L (after ₹10 L fake JV-912 reversal + ₹10 L Konkan Agro provision).',
        '2. Sec. 70 & Sec. 73(2) Specific Findings: Missing Central Registrar panel confirmation (Sec. 70/70A). Sec. 73(2)(a)–(b): ₹28.00 L zero-cash book-entry transactions — JV-904 (₹18.00 L evergreened cousin loan) + JV-912 (₹10.00 L fictitious clearing interest) — prejudicial to society interests.',
        '3. Central Registrar Special Report (₹53.00 L Exposure): Combines ₹28.00 L book entries + ₹25.00 L unauthorized unlisted Vindhya Infra equity (Sec. 64 & SA 550 undisclosed 35% spousal stake!). Rejected post-year-end 16 Apr MRL (SA 580) & documented fee-delay intimidation threat (SA 230).',
        '4. Remediation Roadmap: Obtain panel ratification, divest ₹25 L Vindhya Infra shares, enforce collateral/recovery on ₹18 L Konkan Agro loan, prohibit manual JV-only loan closures, and remit ₹0.20 L Education Fund (verify post-2023 CRRDF).',
      ],
      keyTerms: [
        { term: '710.00', aliases: ['20.00', 'SA 705', 'Sec. 73'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '53.00', aliases: ['28.00', '25.00', 'Central Registrar'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '85.00', aliases: ['0.20', '14.80', 'Vindhya'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'SA 580', aliases: ['16 Apr', 'MRL', 'VERIFY'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Modified Sec. 73 Report & Exact ₹710 L BS',
          detail: 'Cites SA 705 Modified Opinion, ₹710 L BS, ₹20 L Profit, ₹85 L Reserve, ₹0.20 L Educ. & ₹14.80 L surplus.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: '₹53 L Central Registrar Special Report',
          detail: 'Quantifies ₹28 L book entries + ₹25 L related-party equity + missing Sec. 70 panel ref.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'MRL Rejection, Ethics & Action Plan',
          detail: 'Rejects 16 Apr MRL (SA 580), documents fee threat & lists concrete remediation steps.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Include ₹710 L BS, ₹20 L profit, ₹85 L Reserve, ₹0.20 L Educ., ₹14.80 L surplus, ₹53 L exposure & Sec. 70 gap.',
        level2: 'Reject the 16 April MRL (SA 580) and document the ₹4.50 L fee-delay threat.',
        level3: 'Set clear recovery/divestment actions & add citations for MSCS 2023 Amendment.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Audit Adjusted BS (₹710 L), 16 Apr MRL, Chairman Email, and Postal Stamps Bill.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Adjusted Balance Sheet (EX-01)',
        description: 'Consolidated Dr = Cr check locking Stage 2 & Stage 3 adjustments',
        recordedAmountLabel: '₹710.00 L Exact',
        vouchingResult: 'VERIFIED: Clearing ₹14 L, Prov ₹60 L, Reserve ₹85 L, Educ ₹0.20 L, Surplus ₹14.80 L!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '16 Apr MRL Draft (EX-03)',
        description: 'Draft letter denying Sec. 73(2)(b) book-entry-only disclosure',
        recordedAmountLabel: 'Invalid SA 580',
        vouchingResult: 'EXCEPTION: Cannot override objective zero-cash bank facts — report full ₹28 L JVs!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Chairman Fee-Hold Email (EX-04)',
        description: 'Threat to hold ₹4.50 L audit fee over Central Registrar report',
        recordedAmountLabel: 'Ethics Threat',
        vouchingResult: 'EXCEPTION: Document under SA 230 & file BOTH Modified Report & Special Report!',
        linkedExhibitId: 's4-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Consolidated Finding — Sec. 73 Report & Central Registrar Filing',
        prompt: 'Record the final Condition, Criteria & Effect concluding the 4-stage audit.',
        modelCondition: 'Sec. 70 gap; ₹28 L book entries; ₹25 L related-party equity; ₹5.20 L omitted Sec. 63; invalid MRL.',
        modelCriteria: 'MSCS Act Sec. 63, 64, 70, 73, 78, SA 580, SA 705 & ICAI Code of Ethics.',
        modelEffect: 'Modified Sec. 73 Report + Special Compliance Report to Central Registrar on ₹53.00 L exposure.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: 'Rejected 16 April SA 580 MRL & Fee-Delay Threat',
      summary: 'Refused to suppress Sec. 73(2)(b) disclosures despite contradictory MRL and ₹4.50 L fee hold threat.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'SA 580 & ICAI Code of Ethics',
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02', 's4-smp-03'],
    },
    {
      id: 's4-iss-02',
      title: '₹710.00 L Adjusted BS & ₹53.00 L Central Registrar Report',
      summary: 'Balanced exact ₹710 L BS and escalated ₹53 L combined exposure directly to the Central Registrar.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02'],
      standardReference: 'MSCS Act Sec. 73 / 78',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'To which authority are a Multi-State Co-operative Society’s audit report and serious irregularities submitted?',
      standardReference: 'MSCS Act Sec. 73 / 78',
      suggestedAnswer:
        'To the Central Registrar of Co-operative Societies (Ministry of Cooperation, Govt. of India) — NOT merely a single State Registrar — because the society operates across multiple states.',
    },
    {
      id: 's4-fu-02',
      question: 'Under SA 580, can a Management Representation Letter override documentary evidence proving ₹0.00 cash flow on ₹28.00 L manual JVs?',
      standardReference: 'SA 580 Written Representations',
      suggestedAnswer:
        'No — written representations are never a substitute for sufficient appropriate audit evidence and cannot be relied upon when contradicted by objective evidence such as bank statements.',
    },
  ],
};
