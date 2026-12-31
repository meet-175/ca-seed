import type { InterCaseDefinition } from '../types';
import { ENT_NGO_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_NGO_STAGE_2: InterCaseDefinition = {
  id: 'ent-ngo-stage-2',
  clientId: 'ent-ngo',
  caseCode: 'ENT-NGO-S2',
  mode: 'inter',
  title: 'Stage 2: Vouch Foreign Receipts, Sub-Grants & Admin Expenses',
  subtitle:
    '₹12 L Prohibited Sec. 7 Sub-Grant & ₹6 L Disguised HO Admin → True FC Admin ₹36.00 L (24.00% > 20% Cap!)',
  auditType:
    'NGO With Foreign Contributions Complete Audit (Stage 2 of 4) — Aasha Rural Health Foundation (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Sec. 7 Sub-Grant Ban & 20% Admin Cap',
      penaltyPoints: 3,
      summary:
        'Post-2020 FCRA rules draw two bright lines: ZERO sub-grants to other NGOs (even FCRA-registered!) and a strict 20% ceiling on true administrative expenses regardless of how they are labelled in the ledger.',
      keyPoints: [
        'Sec. 7 Breach (EX-02): ₹12.00 L transfer to Kiran Seva NGO is 100% prohibited even though Kiran Seva holds FCRA registration!',
        'Disguised Admin (EX-03): ₹2.4 L HO rent + ₹2.2 L ED honorarium + ₹1.4 L PR fee = ₹6.00 L moved from Direct Field (₹90 → ₹84 L) to Admin (₹30 → ₹36 L)!',
        'Cap Breach: ₹36.00 L ÷ ₹150.00 L = 24.00% — EXCEEDS 20% statutory limit by ₹6.00 L!',
      ],
      references: [
        'FCRA Sec. 7 (Sub-Grant Ban) & Sec. 8 / Rule 5 (20% Admin Cap)',
        'Form FC-4 Reporting Disclosures',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore vaccine cool-boxes (EX-06). Focus on Sub-Grant (EX-02), Disguised Admin (EX-03), and FC Receipts (EX-04).',
        level2: 'Spot ₹12 L Kiran Seva NGO transfer (Sec. 7) & ₹6 L HO costs hidden in Direct Field (₹30 → ₹36 L = 24%)!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add the ₹6.00 L reclassified head-office items (EX-03) to Draft FC Admin (₹30.00 L).',
        level2: '30.00 + 6.00.',
        level3: 'True FC Administrative Expenses = 36.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide True FC Admin (₹36.00 L) by Foreign Contributions Received (₹150.00 L) and multiply by 100.',
        level2: '(36.00 / 150.00) × 100.',
        level3: 'True FC Administrative Expense % = 24.00%.',
      },
      confrontation: {
        level1: 'Does Kiran Seva holding an FCRA certificate legalise the ₹12.00 L sub-grant after the 2020 Amendment?',
        level2: 'Check EX-05: Sec. 7 bans onward FC transfers to ANY NGO with zero exception!',
        level3: 'Flag BOTH the ₹12.00 L Sec. 7 breach AND the 24.00% (₹6 L excess) Sec. 8 breach for Form FC-4 & Compliance Memo.',
      },
      'written-report': {
        level1: 'State ₹150 L receipts (incl. ₹8 L Deccan Commercial Bank), ₹12 L Sec. 7 sub-grant, ₹6 L reclassified admin, ₹36 L (24.00% — ₹6 L excess!).',
        level2: 'Cite clean ₹2.10 L vaccine cool-boxes comparator and mark Sec. 7/8/Rule 5.',
        level3: 'Trigger Stage 3’s trace of FC→Local bank sweeps & FC-funded PPE register!',
      },
    },
  },

  briefing: {
    clientName: 'Aasha Rural Health Foundation',
    entityProfile: 'Stage 2 — Foreign Receipts, Sub-Grants & Admin Cap Audit (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: FCRA Utilisation & Classification',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'FCRA Sec. 7 (Sub-Grant Ban) · Sec. 8 & Rule 5 (20% Cap)',
      'FCRA Sec. 17 Receipts Schedule & Form FC-4',
      'SA 500 Audit Evidence & Substance Over Form',
    ],
    background: [
      'Zero headroom in Stage 1’s 20% admin cap paid off immediately — vouching Direct Field Expenses (₹90.00 L) exposes ₹6.00 L of Head-Office rent, Executive Director honorarium & PR consultancy disguised as village-health field costs!',
      'Meanwhile, ₹12.00 L wired to Kiran Seva NGO violates Sec. 7’s total ban on sub-grants (even to FCRA-registered partners!), and the ₹150.00 L foreign receipts schedule confirms July’s ₹8.00 L EuroHealth grant bypassed National Industrial Bank New Delhi into legacy Deccan Commercial Bank.',
      'Reclassify True FC Admin to ₹36.00 L (24.00%!), document every breach, and advance to Stage 3 to trace the Local Bank sweep & FC-funded assets.',
    ],
    objectives: [
      'Confirm ₹150.00 L FC Receipts (substantiating ₹8.00 L non-SBI Deccan Commercial Bank receipt).',
      'Flag ₹12.00 L Sub-Grant to Kiran Seva NGO as prohibited u/s 7.',
      'Reclassify ₹6.00 L disguised HO costs → True FC Admin ₹36.00 L (24.00%, ₹6.00 L OVER 20% cap!).',
      'Launch Stage 3’s forensic trace of FC→Local bank sweeps & FC fixed assets.',
    ],
    financialSnapshot: [
      { label: 'FC Received', value: '₹150.00 Lakhs', sublabel: 'Incl. ₹8 L Deccan Commercial Bank breach' },
      { label: 'Sec. 7 Sub-Grant', value: '₹12.00 Lakhs', sublabel: 'Kiran Seva NGO — BANNED!' },
      { label: 'True FC Admin', value: '₹36.00 Lakhs', sublabel: '₹30 L + ₹6 L reclassified' },
      { label: 'True FC Admin %', value: '24.00%', sublabel: '₹6.00 L OVER 20% cap!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Ritu Sharma: "Look how classic that is — stuffing ₹6 L of HO rent, ED honorarium & PR fees inside Direct Field just to sit right at 20.00%! Never trust ledger labels; apply Rule 5 rigorously."',
  },

  exhibits: ENT_NGO_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'True FC Administrative Expenses (Rule 5 Basis, ₹ Lakhs)',
      prompt:
        'Using EX-02 and EX-03, add the reclassified head-office admin costs (HO Rent ₹2.40 + ED Honorarium ₹2.20 + PR Consultancy ₹1.40 = ₹6.00 L) to Draft FC Admin (₹30.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 36.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 36.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03'],
      solutionSteps:
        'Draft FC Admin = ₹30.00 L + Reclassified HO costs ₹6.00 L (₹2.40 + ₹2.20 + ₹1.40) = ₹36.00 Lakhs. Direct Field Expenses drop symmetrically from ₹90.00 L → ₹84.00 L (Total FC Expenses unchanged at ₹132.00 L!).',
      hints: {
        level1: 'Sum ₹2.40 + ₹2.20 + ₹1.40 = ₹6.00 L and add to ₹30.00 L.',
        level2: '30.00 + 6.00.',
        level3: 'True FC Administrative Expenses = 36.00 ₹ Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'True FC Administrative Expense Percentage (%)',
      prompt:
        'Using EX-03 and EX-04, divide True FC Admin (₹36.00 L) by Foreign Contributions Received (₹150.00 L) and multiply by 100.',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 24.00).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 24.0,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['s2-ex-03', 's2-ex-04'],
      solutionSteps:
        'True FC Admin % = (₹36.00 L / ₹150.00 L) × 100 = 24.00% — exceeding the statutory 20.00% cap (₹30.00 L) by ₹6.00 Lakhs (4.00 percentage points) under Sec. 8 FCRA!',
      hints: {
        level1: 'Divide ₹36.00 L by ₹150.00 L and multiply by 100.',
        level2: '0.24 × 100.',
        level3: 'True FC Administrative Expense % = 24.00%.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: '₹12.00 L Sub-Grant Paid to FCRA-Registered Kiran Seva NGO (EX-02 & EX-05)',
      context:
        'Management defends transferring ₹12.00 L of foreign funds to Kiran Seva NGO because "Kiran Seva holds its own valid FCRA registration number."',
      prompt: 'Is this sub-grant legally permitted under amended FCRA, 2010?',
      options: [
        {
          id: 'opt-b',
          text: 'No — report as a prohibited Sec. 7 transfer: post-2020 Amendment, onward transfer/sub-granting of foreign contribution to ANY other NGO/person is strictly barred even if the recipient holds FCRA registration!',
        },
        {
          id: 'opt-a',
          text: 'Yes — sub-granting is permitted whenever the recipient holds its own FCRA certificate.',
        },
        {
          id: 'opt-c',
          text: 'Yes — provided it is under 10% of total foreign contributions.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify ₹12.00 L as "Domestic Grants" to remove it from FCRA.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 7 Sub-Grant Prohibition (2020 Amendment)',
      debriefExplanation:
        'Before 2020, transferring FC to another FCRA-registered NGO was permitted; the 2020 Amendment banned ALL sub-grants completely! Classic CA Inter syllabus trap — report in Form FC-4 & Compliance Memo!',
      hints: {
        level1: 'What changed in Section 7 of FCRA with the 2020 Amendment Act?',
        level2: 'Does recipient FCRA registration still exempt sub-grants?',
        level3: 'No — report ₹12.00 L as a prohibited Sec. 7 transfer.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Reclassification of ₹6.00 L HO Costs From Direct Field to Admin (EX-03)',
      context:
        'HO Bhopal rent (₹2.40 L), ED honorarium (₹2.20 L) & PR consultancy (₹1.40 L) were posted to Direct Field Expenses, keeping Draft Admin at 20.00%.',
      prompt: 'How must these items be reported under FCRA Sec. 8 / Rule 5?',
      options: [
        {
          id: 'opt-a',
          text: 'Reclassify all ₹6.00 L to FC Administrative Expenses (Direct ₹90 → ₹84 L; Admin ₹30 → ₹36.00 L = 24.00%), reporting a ₹6.00 L excess breach over the 20% cap in Form FC-4 & Compliance Memo.',
        },
        {
          id: 'opt-b',
          text: 'Leave them in Direct Field Expenses so the Form FC-4 admin ratio stays at 20.00%.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify only HO rent (₹2.40 L) and leave ED honorarium & PR fees in Direct Field.',
        },
        {
          id: 'opt-d',
          text: 'Delete ₹6.00 L from FC expenses and charge Domestic Fund retroactively.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'FCRA Sec. 8 & Rule 5 Admin Expenses',
      debriefExplanation:
        'Under Rule 5, head-office rent, executive honoraria, and PR/fundraising fees are unequivocally Administrative Expenses! Disguising them inside Direct Field misstates Form FC-4.',
      hints: {
        level1: 'Check Rule 5 definitions in EX-05: are HO rent, ED honorarium & PR fees "Direct Field"?',
        level2: 'Remember 36.00 / 150.00 = 24.00% (> 20% statutory ceiling!).',
        level3: 'Reclassify all ₹6.00 L to FC Admin and report the ₹6.00 L excess breach.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Director Says "Prior Years Allowed 50% Admin & Sub-Grants!" (EX-05)',
      context:
        'The Executive Director quotes old pre-2020 rules claiming 50% admin and FC-to-FC sub-grants are normal.',
      dialogue: [
        {
          speaker: 'Executive Director',
          role: 'Aasha Rural Health Foundation',
          statement:
            'Our veteran accountant remembers 50% admin caps and transfers to FCRA partners — why are you flagging 24% and Kiran Seva?',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-c',
          text: 'Politely but firmly cite the FCRA Amendment Act, 2020: admin cap dropped 50% → 20% (Sec. 8) and sub-grants to ANY NGO were banned (Sec. 7) — both breaches MUST be reported accurately.',
        },
        {
          id: 'opt-a',
          text: 'Apply the old 50% limit and pre-2020 sub-grant rules as a courtesy.',
        },
        {
          id: 'opt-b',
          text: 'Compromise halfway at a 35% admin cap.',
        },
        {
          id: 'opt-d',
          text: 'Omit Kiran Seva’s name from Form FC-4.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'FCRA Amendment Act, 2020 (Current Law)',
      debriefExplanation:
        'Auditors must apply the law IN FORCE during FY 2025–26 — never outdated pre-2020 limits! Both Sec. 7 and Sec. 8 breaches must appear cleanly in Form FC-4 and the Compliance Memo.',
      hints: {
        level1: 'What are the POST-2020 limits for FCRA Sec. 7 and Sec. 8?',
        level2: 'Admin dropped from 50% → 20%; sub-grants went from allowed → banned.',
        level3: 'Cite the 2020 Amendment Act and report both breaches accurately.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Working Paper — Sec. 7 Sub-Grant & 24.00% Admin Cap Breach',
      prompt:
        'Summarise all Stage 2 findings: (1) ₹150.00 L FC Receipts schedule confirming ₹8.00 L Deccan Commercial Bank non-SBI breach; (2) ₹12.00 L prohibited Sec. 7 sub-grant to Kiran Seva NGO; (3) ₹6.00 L HO costs reclassified from Direct Field (₹90 → ₹84 L) to Admin (₹30 → ₹36.00 L = 24.00%, ₹6.00 L over 20% cap); and (4) Stage 3 trace of FC→Local sweeps & FC-funded PPE.',
      guidanceNote:
        'Include exact figures (₹150 L, ₹8 L, ₹12 L, ₹6 L, ₹36 L, 24.00%, ₹84 L) and mark FCRA Sec. 7/8/Rule 5.',
      recommendedWords: '150–220 words',
      minWordCount: 93,
      modelAnswer: [
        'STAGE 2 WORKING PAPER — FOREIGN RECEIPTS, SUB-GRANTS & ADMIN CAP',
        '1. Receipts Verification (EX-04): Total FC received = ₹150.00 L (UK ₹92 L + Germany ₹50 L via National Industrial Bank New Delhi; Netherlands ₹8.00 L via legacy Regional Deccan Commercial Bank → Sec. 17 breach!).',
        '2. Prohibited Sub-Grant (EX-02): ₹12.00 L wired to Kiran Seva NGO breaches Sec. 7 (FCRA Amendment 2020) — recipient’s FCRA registration provides zero exemption.',
        '3. Admin Cap Breach (EX-03): Reclassified ₹6.00 L (HO rent ₹2.40 + ED honorarium ₹2.20 + PR ₹1.40) from Direct Field (₹90 → ₹84 L) to Admin (₹30 → ₹36.00 L). True FC Admin = 24.00% (₹6.00 L OVER the 20% Sec. 8 cap). Vaccine cool-boxes (₹2.10 L) verified clean.',
        '4. Stage 3 Carry-Over: Trace all FC→Local bank sweeps inside Domestic Bank (₹28 L) and segregate FC-funded fixed assets inside PPE (₹90 L).',
      ],
      keyTerms: [
        { term: '12.00', aliases: ['Kiran', 'Sec. 7', 'sub-grant'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '36.00', aliases: ['24.00', '24%', '6.00'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '84.00', aliases: ['150.00', '8.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Rule 5', aliases: ['Sec. 8', 'VERIFY', 'Stage 3'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Sec. 7 Sub-Grant & ₹8 L Receipt Confirmation',
          detail: 'Flags ₹12 L Kiran Seva transfer as banned post-2020 & confirms ₹8 L non-SBI receipt in ₹150 L.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Reclassification & 24.00% Admin Cap Breach',
          detail: 'Reclassifies ₹6 L (Direct → ₹84 L; Admin → ₹36 L = 24.00%, ₹6 L excess) citing Sec. 8 / Rule 5.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Comparator & Stage 3 Link',
          detail: 'Notes clean ₹2.10 L cool-boxes & launches Stage 3 sweep trace + FC asset segregation.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹12 L Sec. 7 breach, ₹6 L reclassified HO admin (₹36 L = 24.00% > 20%), and ₹8 L Deccan Commercial Bank receipt.',
        level2: 'Show Direct Field drops ₹90 → ₹84 L; mention clean ₹2.10 L cool-boxes.',
        level3: 'Trigger Stage 3’s FC→Local bank sweep trace & PPE segregation.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Kiran Seva Sub-Grant, Disguised Admin Table, FC Receipts Schedule, and Cool-Boxes Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Kiran Seva Sub-Grant (EX-02)',
        description: '₹12.00 L transferred from FCRA Utilisation Account to partner NGO',
        recordedAmountLabel: '₹12.00 L Breach',
        vouchingResult: 'SEC. 7 VIOLATION: Prohibited onward FC transfer post-2020 Amendment!',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'HO Admin Hidden in Direct Field (EX-03)',
        description: 'HO rent ₹2.4 L + ED honorarium ₹2.2 L + PR fee ₹1.4 L',
        recordedAmountLabel: '₹6.00 L Reclass',
        vouchingResult: 'SEC. 8 / RULE 5 BREACH: True FC Admin rises to ₹36.00 L (24.00% > 20% cap)!',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Vaccine Cool-Boxes (EX-06)',
        description: 'Direct clinic equipment purchased from FCRA Utilisation Account',
        recordedAmountLabel: '₹2.10 L Valid',
        vouchingResult: 'Clean comparator: Genuine direct field programme expense.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Stage 2 Finding — Sec. 7 Sub-Grant & 24.00% Admin Breach',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 3.',
        modelCondition: '₹12 L sub-grant to Kiran Seva NGO; ₹6 L HO admin hidden in Direct Field → ₹36 L (24.00%).',
        modelCriteria: 'FCRA Sec. 7, Sec. 8 & Rule 5.',
        modelEffect: 'Two reportable MHA violations; ₹6 L excess admin; Stage 3 checks sweeps & FC assets.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: '₹12.00 L Prohibited Sec. 7 Sub-Grant (EX-02)',
      summary: 'Rejected the pre-2020 excuse — flagged ₹12 L transfer to FCRA-registered Kiran Seva NGO as banned.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'FCRA Sec. 7',
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: '₹36.00 L True FC Admin (24.00% — ₹6 L Over Cap!)',
      summary: 'Uncovered ₹6 L disguised HO rent/honorarium/PR inside Direct Field, breaking the 20% ceiling.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04'],
      standardReference: 'FCRA Sec. 8 & Rule 5',
      detectionCalculationIds: ['s2-calc-01', 's2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Under the FCRA Amendment Act, 2020, can an FCRA-registered NGO transfer foreign funds to another FCRA-registered NGO for joint project execution?',
      standardReference: 'FCRA Sec. 7',
      suggestedAnswer:
        'No — amended Section 7 strictly prohibits transferring foreign contribution to ANY other person or association, regardless of whether the recipient holds FCRA registration.',
    },
    {
      id: 's2-fu-02',
      question: 'Name three expenses that Rule 5 classifies as Administrative Expenses subject to the 20% cap even if paid for head-office support of field projects.',
      standardReference: 'FCRA Sec. 8 & Rule 5',
      suggestedAnswer:
        '(1) Head-office rent and utilities; (2) Salaries/honoraria of governing body/executive leadership; and (3) External fundraising, PR, or legal/consultancy fees not tied directly to field beneficiary delivery.',
    },
  ],
};
