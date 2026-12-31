import type { InterCaseDefinition } from '../types';
import { ENT_LLP_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_LLP_STAGE_1: InterCaseDefinition = {
  id: 'ent-llp-stage-1',
  clientId: 'ent-llp',
  caseCode: 'ENT-LLP-S1',
  mode: 'inter',
  title: 'Stage 1: LLP Agreement, Small LLP Test & Auditor Appointment',
  subtitle:
    'Form 3 Contribution (₹28 L), Delivered AMC Cut-Off (₹44 L Turnover), Audit Trigger & Rule 24(11) DP Appointment',
  auditType:
    'Limited Liability Partnership Complete Audit (Stage 1 of 4) — Deccan MedTech Solutions LLP (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Small LLP Test, Rule 24(8) & Auditor Appointment',
      penaltyPoints: 3,
      summary:
        'Test Small LLP status and statutory audit applicability using true accrual Turnover and Form 3 Contribution, and verify Designated Partner appointment authority.',
      keyPoints: [
        'Rule 24(8) Statutory Audit Trigger: An LLP MUST be audited if Turnover > ₹40.00 Lakhs OR Contribution > ₹25.00 Lakhs. Check accrual cut-off on Customer Advances before relying on Draft Turnover.',
        'Small LLP (Sec. 2(1)(ta)): Requires BOTH Contribution ≤ ₹25 L AND Turnover ≤ ₹40 L (statutory baseline; subject to notified higher caps). Note: failing EITHER threshold removes Small LLP status.',
        'Auditor Appointment (Rule 24(11)–(12)): Designated Partners (DPs) appoint the auditor first (30 days before FY-end for subsequent years). Non-DP partners may appoint ONLY if DPs fail to do so.',
      ],
      references: [
        'LLP Act, 2008 Sec. 2(1)(ta) & Sec. 34',
        'LLP Rules, 2009 Rule 24(8) & Rule 24(11)–(14)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the pantry coffee machine AMC (EX-06). Inspect EX-01 (Form 3), EX-02 (Draft TB), EX-03 (March AMC Deliveries), EX-04 (Partner Email), and EX-05 (LLP Law).',
        level2: 'Check whether AMC-26-01 (₹3.5 L) and AMC-26-02 (₹2.5 L) inside EX-03 belong in FY 2025–26 Turnover or Customer Advances.',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Add delivered & accepted March 2026 AMC contracts (EX-03) to Draft Turnover (₹38.00 L in EX-02).',
        level2: 'True Turnover = ₹38.00 L + ₹3.50 L + ₹2.50 L.',
        level3: 'True FY 2025–26 Turnover = ₹44.00 Lakhs (> ₹40.00 L Rule 24(8) audit trigger!).',
      },
      testing: {
        level1: 'Read the total Committed Contribution recorded in Form 3 / LLP Agreement (EX-01) and check Rule 24(8) ₹25.00 L threshold.',
        level2: 'Add Ananya (₹12.00 L) + Rohan (₹10.00 L) + Kiran (₹6.00 L).',
        level3: 'Form 3 Committed Contribution = ₹28.00 Lakhs (> ₹25.00 L threshold — confirming mandatory audit even before Turnover check!).',
      },
      confrontation: {
        level1: 'Evaluate Ananya’s Small LLP exemption claim and Kiran Nair’s solo email appointing his cousin.',
        level2: 'Can a non-DP unilaterally appoint an auditor while DPs are in office? Does ₹44 L turnover / ₹28 L contribution allow audit exemption?',
        level3: 'Reject both: enforce mandatory Rule 24(8) audit and require formal appointment by Designated Partners (Ananya & Rohan) rather than Kiran’s cousin email.',
      },
      'written-report': {
        level1: 'Draft the Stage 1 Scope Memo confirming True Turnover (₹44.00 L), Form 3 Contribution (₹28.00 L), Small LLP failure, and invalid solo appointment.',
        level2: 'State exact carried-over instruction for Stage 2: vouch why cash receipts are ₹24.00 L while Form 3 shows ₹28.00 L.',
        level3: 'Include tags on LLP Amendment Act 2021 notified caps and Rule 24(8)/24(11) timelines.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Deccan MedTech Solutions LLP',
    entityProfile: 'Limited Liability Partnership (LLPIN DMO-123) · Pune · FY 2025–26',
    roleTitle: 'Audit Senior — Stage 1: Agreement, Small LLP Test & Appointment',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'LLP Act, 2008 Sec. 2(1)(ta) Small LLP & Sec. 34 Audit',
      'LLP Rules, 2009 Rule 24(8) Thresholds & Rule 24(11)–(14) Appointment',
      'LLP Agreement (10 April 2023) & Form 3 Extract',
    ],
    background: [
      'You are beginning Stage 1 of the 4-stage complete audit of M/s Deccan MedTech Solutions LLP (fictional Pune diagnostic hardware & AMC provider reporting ₹38.00 L Draft Turnover on a ₹108.00 L balanced Trial Balance).',
      'Designated Partner Ananya Rao claims the LLP qualifies as a Small LLP exempt from audit ("₹38 L turnover, ₹24 L cash contribution"), while Non-Designated Partner Kiran Nair unilaterally emailed appointing his cousin as auditor.',
      'Inspect EX-01 to EX-06 to test revenue cut-off, verify Form 3 Contribution, determine auditor appointment validity, and carry forward the ₹4.00 L contribution gap to Stage 2.',
    ],
    objectives: [
      'Reclassify ₹6.00 L completed March 2026 AMC contracts from Customer Advances into Turnover (₹44.00 L).',
      'Verify Form 3 Committed Contribution (₹28.00 L) against the ₹25.00 L Rule 24(8) / Small LLP baseline.',
      'Reject Non-DP Kiran Nair’s solo auditor appointment email under Rule 24(11).',
      'Issue the Stage 1 Audit Basis & Small LLP Memo carrying forward verified figures to Stage 2.',
    ],
    financialSnapshot: [
      { label: 'Draft TB Footing', value: '₹108.00 Lakhs', sublabel: 'Balanced (Dr. = Cr.)' },
      { label: 'Draft / True Turnover', value: '₹38.00 L / Check EX-03', sublabel: '₹8.00 L Customer Advances' },
      { label: 'Form 3 Contribution', value: '₹28.00 Lakhs', sublabel: 'Ananya ₹12 · Rohan ₹10 · Kiran ₹6' },
      { label: 'Cash & Bank Balance', value: '₹2.20 Lakhs', sublabel: 'Watch Solvency in Stage 3!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Always test Customer Advances around 31 March before accepting an LLP’s audit-exemption claim — and check Form 3 contribution, not just cash received! Also note that only ₹2.20 L cash sits in the bank: keep your eye on solvency across Stages 2 to 4."',
  },

  exhibits: ENT_LLP_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'True FY 2025–26 Accrual Turnover (After March AMC Cut-Off)',
      prompt:
        'Using EX-02 (Draft Turnover ₹38.00 L) and EX-03 (Customer Advances breakdown), compute Deccan MedTech Solutions LLP’s True FY 2025–26 Turnover (in ₹ Lakhs) after recognising completed & accepted March 2026 contracts.',
      formatHint: 'Enter True Turnover in ₹ Lakhs up to 2 decimal places (e.g., 44.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 44.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02', 's1-ex-03'],
      solutionSteps:
        'Draft Turnover (EX-02) = ₹38.00 L + Earned AMC-26-01 (₹3.50 L, signed off 21 Mar 2026) + Earned AMC-26-02 (₹2.50 L, accepted 28 Mar 2026) = ₹44.00 Lakhs (> ₹40.00 L Rule 24(8) threshold). Remaining genuine FY27 Customer Advance = ₹2.00 Lakhs.',
      hints: {
        level1: 'Check delivery/sign-off dates in EX-03 to separate FY 2025–26 earned contracts from the FY 2026–27 advance.',
        level2: 'True Turnover = Draft ₹38.00 L + ₹3.50 L + ₹2.50 L.',
        level3: '₹38.00 L + ₹6.00 L = ₹44.00 Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Total Committed Contribution Per Registered LLP Agreement / Form 3',
      prompt:
        'Using EX-01 (Form 3 Extract), enter the total Committed Contribution (in ₹ Lakhs) across all three partners to test against the ₹25.00 L Rule 24(8) statutory audit & Small LLP baseline.',
      formatHint: 'Enter total Committed Contribution in ₹ Lakhs up to 2 decimal places (e.g., 28.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 28.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-01', 's1-ex-05'],
      solutionSteps:
        'Ananya Rao (₹12.00 L) + Rohan Deshmukh (₹10.00 L) + Kiran Nair (₹6.00 L) = ₹28.00 Lakhs (> ₹25.00 L baseline), triggering mandatory audit & creating a ₹4.00 L gap vs Ananya’s "₹24.00 L cash received" claim to investigate in Stage 2.',
      hints: {
        level1: 'Sum the Committed Contribution figures for Ananya, Rohan, and Kiran in EX-01.',
        level2: '12.00 + 10.00 + 6.00.',
        level3: 'Total Form 3 Committed Contribution = ₹28.00 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Small LLP Classification & Mandatory Audit Applicability (EX-01, EX-03 & EX-05)',
      context:
        'True Turnover is ₹44.00 Lakhs and Form 3 Committed Contribution is ₹28.00 Lakhs.',
      prompt: 'Does Deccan MedTech Solutions LLP qualify for Small LLP audit exemption under the LLP Act & Rules?',
      options: [
        {
          id: 'opt-b',
          text: 'No — fails Small LLP baseline (both ₹44.00 L Turnover > ₹40 L AND ₹28.00 L Contribution > ₹25 L) and triggers mandatory statutory audit under Rule 24(8).',
        },
        {
          id: 'opt-a',
          text: 'Yes — qualifies as audit-exempt Small LLP because Draft Turnover printed ₹38.00 L and only ₹24.00 L arrived through bank transfers.',
        },
        {
          id: 'opt-c',
          text: 'Yes — Small LLPs receive an automatic exemption from Rule 24(8) statutory audit whenever there are three or fewer partners.',
        },
        {
          id: 'opt-d',
          text: 'No — audit applies only because the LLP operates in the medical technology sector regardless of turnover or contribution.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-05'],
      weight: 1,
      standardReference: 'LLP Act Sec. 2(1)(ta) & LLP Rules Rule 24(8)',
      debriefExplanation:
        'Under Rule 24(8), exceeding EITHER ₹40.00 L turnover OR ₹25.00 L contribution makes statutory audit compulsory. Here Deccan MedTech breaches BOTH thresholds (₹44.00 L accrual turnover & ₹28.00 L Form 3 contribution), losing Small LLP baseline status.',
      hints: {
        level1: 'Compare True Turnover (₹44 L) and Form 3 Contribution (₹28 L) against the ₹40 L / ₹25 L thresholds in EX-05.',
        level2: 'Remember: failing EITHER threshold triggers mandatory audit under Rule 24(8).',
        level3: 'Select No — fails both thresholds and triggers mandatory statutory audit.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Validity of Kiran Nair’s Unilateral Auditor Appointment Email (EX-01, EX-04 & EX-05)',
      context:
        'Non-Designated Partner Kiran Nair sent a solo email appointing his cousin Engagement Partner Samir Kulkarni as auditor without any Designated Partner resolution.',
      prompt: 'Who holds valid first-instance statutory authority to appoint the LLP’s auditor under Rule 24(11)–(12)?',
      options: [
        {
          id: 'opt-a',
          text: 'The Designated Partners (Ananya Rao & Rohan Deshmukh) hold first authority to appoint the auditor; Kiran’s solo non-DP email is invalid and raises independence concerns.',
        },
        {
          id: 'opt-c',
          text: 'Any individual partner holding at least 20% profit share may unilaterally appoint a relative as statutory auditor by email.',
        },
        {
          id: 'opt-b',
          text: 'The Registrar of Companies (RoC Pune) directly appoints every LLP’s statutory auditor once turnover exceeds ₹40.00 Lakhs.',
        },
        {
          id: 'opt-d',
          text: 'The auditor is elected exclusively by the LLP’s lending bank (Deccan Mercantile Bank) whenever a Term Loan exceeds ₹10.00 Lakhs.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-04', 's1-ex-05'],
      weight: 1.5,
      standardReference: 'LLP Rules, 2009 Rule 24(11)–(14) & Independence Ethics',
      debriefExplanation:
        'Under Rule 24(11)–(12), the Designated Partners appoint the auditor first (partners act ONLY if DPs fail to appoint). Kiran Nair is a Non-Designated Partner acting unilaterally to appoint his cousin — invalid in procedure and impaired in independence.',
      hints: {
        level1: 'Check EX-01 to confirm who is a Designated Partner (DPIN holder) vs Non-Designated Partner.',
        level2: 'Read EX-05 Section 2 on Rule 24(11) appointment order.',
        level3: 'Select Designated Partners (Ananya & Rohan) hold first authority; Kiran’s solo email is invalid.',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Ananya Demands Skipping Formal Audit & Kiran Pushes Cousin Appointment',
      context:
        'In EX-04, Ananya asks to skip formal audit entirely while Kiran demands handing the file to his cousin Engagement Partner Samir Kulkarni.',
      dialogue: [
        {
          speaker: 'Ananya Rao',
          role: 'Designated Partner',
          statement:
            'Skip the formal LLP statutory audit — we only received ₹24.00 L in the bank and booked ₹38.00 L turnover! Otherwise just send our Tally file to Kiran’s cousin.',
        },
      ],
      prompt: 'How must the auditor respond to Ananya Rao and Kiran Nair?',
      options: [
        {
          id: 'opt-d',
          text: 'Refuse both demands: enforce mandatory Rule 24(8) audit (₹44 L turnover & ₹28 L Form 3), require formal independent DP appointment resolution, and flag the ₹4.00 L contribution gap for Stage 2 vouching.',
        },
        {
          id: 'opt-a',
          text: 'Agree to waive formal audit since Ananya signed the email confirming ₹38.00 L Draft Turnover.',
        },
        {
          id: 'opt-b',
          text: 'Keep ₹6.00 L completed March AMCs inside Customer Advances so turnover stays below ₹40.00 L legally.',
        },
        {
          id: 'opt-c',
          text: 'Proceed with joint sign-off between Kiran’s cousin and your firm without informing the Designated Partners.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04', 's1-ex-05'],
      weight: 1.25,
      standardReference: 'LLP Rule 24(8)/(11), SA 210 & Code of Ethics',
      debriefExplanation:
        'Keeping earned March contracts in Customer Advances to dodge audit thresholds is improper revenue deferral. Require mandatory Rule 24(8) audit, proper independent DP appointment, and full vouching of the ₹4.00 L contribution gap in Stage 2.',
      hints: {
        level1: 'Can earned revenue (₹6.00 L) be deferred merely to duck Rule 24(8) audit thresholds?',
        level2: 'Check whether Kiran’s cousin appointment meets Rule 24(11) and independence standards.',
        level3: 'Refuse both: mandate audit, require valid DP appointment, and carry the ₹4.00 L gap to Stage 2.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Small LLP Test, Audit Trigger & Appointment Validity',
      prompt:
        'Draft a concise Stage 1 Audit Basis Memo to Partner Engagement Partner Arvind Nair confirming: (1) True FY 2025–26 Turnover vs Draft (EX-03); (2) Form 3 Contribution (₹28.00 L) vs Ananya’s ₹24.00 L claim; (3) Small LLP failure & mandatory Rule 24(8) audit; and (4) Invalidity of Kiran Nair’s solo appointment plus Stage 2 carry-over steps.',
      guidanceNote:
        'Include exact figures: ₹38.00 L + ₹6.00 L (AMC-26-01 ₹3.5 L + AMC-26-02 ₹2.5 L) = ₹44.00 L Turnover; ₹2.00 L genuine advance; ₹28.00 L Form 3 Contribution vs ₹24.00 L cash claimed (₹4.00 L gap to vouch in Stage 2); Rule 24(11) DP appointment; and flags.',
      recommendedWords: '170–240 words',
      minWordCount: 118,
      modelAnswer: [
        'STAGE 1 AUDIT BASIS & APPOINTMENT MEMO — DECCAN MEDTECH SOLUTIONS LLP (FY 2025–26)',
        '1. True Turnover & Cut-Off (EX-02/03): Two contracts inside Customer Advances (₹8.00 L) — AMC-26-01 (₹3.50 L, signed off 21 Mar 2026) and AMC-26-02 (₹2.50 L, accepted 28 Mar 2026) — were earned before year-end. True FY 2025–26 Turnover = ₹38.00 + ₹6.00 = ₹44.00 Lakhs (leaving ₹2.00 L genuine FY27 advance).',
        '2. Small LLP & Rule 24(8) Audit Trigger: Form 3 Committed Contribution = ₹28.00 L (Ananya ₹12 L, Rohan ₹10 L, Kiran ₹6 L), exceeding the ₹25.00 L baseline; True Turnover (₹44.00 L) exceeds ₹40.00 L. Statutory audit is mandatory (LLP Amendment Act 2021 notified caps marked).',
        '3. Auditor Appointment Defect (EX-04/05): Non-Designated Partner Kiran Nair’s solo email appointing his cousin fails Rule 24(11)–(12) (DPs Ananya & Rohan hold first authority) and compromises independence. Require formal independent DP appointment resolution.',
        '4. Carry-Forward to Stage 2: Investigate the ₹4.00 L gap between Form 3 Contribution (₹28.00 L) and Ananya’s claimed ₹24.00 L bank receipts, and test ₹12.00 L DP remuneration / ₹2.80 L interest against Clauses 7–8.',
      ],
      keyTerms: [
        { term: '44.00', aliases: ['6.00', '38.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '28.00', aliases: ['25.00', 'Form 3'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Rule 24', aliases: ['Small LLP', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Designated Partners', aliases: ['Kiran', 'cousin'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '4.00', aliases: ['24.00', 'Stage 2'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Turnover Cut-Off & Contribution Threshold Math',
          detail: 'Proves ₹44.00 L True Turnover (+₹6 L AMCs) and ₹28.00 L Form 3 Contribution fail Small LLP & trigger Rule 24(8) audit.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Rule 24(11) DP Appointment Authority & Independence',
          detail: 'Rejects Non-DP Kiran Nair’s solo email appointing his cousin and requires valid independent DP appointment.',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Stage 2 Carry-Forward Instructions',
          detail: 'Flags the ₹4.00 L contribution gap (₹28 L vs ₹24 L) and Deed Clauses 7–8 limits for Stage 2 vouching + markers.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover turnover cut-off (₹38 + ₹6 = ₹44 L), Form 3 contribution (₹28 L), Small LLP failure, and Rule 24(11) appointment.',
        level2: 'Mention why Kiran’s cousin email fails both statutory procedure and independence.',
        level3: 'Carry forward the ₹4.00 L contribution gap and ₹2.00 L genuine advance into Stage 2.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Form 3, Draft TB, March AMC Customer Advances, Kiran’s Email, and the Pantry AMC distractor.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Customer Advances Cut-Off (EX-02 & EX-03)',
        description: 'AMC-26-01 (₹3.50 L) & AMC-26-02 (₹2.50 L) Completed Before 31 Mar 2026',
        recordedAmountLabel: '₹8.00 L Customer Adv.',
        vouchingResult: 'REVENUE CUT-OFF EXCEPTION: ₹6.00 L already earned → True Turnover = ₹44.00 L (> ₹40 L Rule 24(8) audit trigger); genuine advance = ₹2.00 L.',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Form 3 Committed Contribution (EX-01)',
        description: 'Ananya ₹12 L + Rohan ₹10 L + Kiran ₹6 L vs Ananya’s ₹24 L Claim',
        recordedAmountLabel: '₹28.00 L Form 3',
        vouchingResult: 'CONTRIBUTION GAP & AUDIT TRIGGER: Exceeds ₹25.00 L Rule 24(8) baseline; ₹4.00 L cash shortfall flagged for Stage 2 vouching.',
        linkedExhibitId: 's1-ex-01',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Auditor Appointment Email (EX-04 & EX-05)',
        description: 'Non-DP Kiran Nair Solo Email Appointing Cousin Engagement Partner Samir Kulkarni',
        recordedAmountLabel: 'Invalid Appointment',
        vouchingResult: 'GOVERNANCE EXCEPTION: Violates Rule 24(11) DP-first appointment authority & ethics independence.',
        linkedExhibitId: 's1-ex-04',
        hasException: true,
      },
      {
        id: 's1-smp-04',
        referenceCode: 'S1-04',
        area: 'Office Pantry Coffee Machine AMC (EX-06)',
        description: 'Annual Pantry Appliance Maintenance Invoice',
        recordedAmountLabel: '₹0.35 L OpEx',
        vouchingResult: 'Clean comparator: Bona fide office maintenance voucher inside OpEx.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Carry-Over Finding — Mandatory Audit, ₹44 L Turnover & ₹4.00 L Contribution Gap',
        prompt: 'Record the Stage 1 findings that govern Stage 2 contribution & partner-payment vouching.',
        modelCondition: 'Earned March AMCs (₹6 L) sat in Customer Advances, Form 3 shows ₹28 L vs ₹24 L claimed cash, and Non-DP Kiran unilaterally appointed his cousin.',
        modelCriteria: 'LLP Act Sec. 2(1)(ta), Rule 24(8) & Rule 24(11)–(14).',
        modelEffect: 'True Turnover = ₹44.00 L (Loss drops to −₹5.80 L), statutory audit is compulsory, DPs must appoint auditor, and Stage 2 must vouch the ₹4.00 L gap.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Revenue Cut-Off & Small LLP Threshold Breach (EX-01, EX-02 & EX-03)',
      summary: 'Reclassified ₹6.00 L completed March AMCs into Turnover (→ ₹44.00 L > ₹40 L) and proved Form 3 Contribution is ₹28.00 L (> ₹25 L).',
      provingExhibitIds: ['s1-ex-01', 's1-ex-02', 's1-ex-03'],
      standardReference: 'LLP Act Sec. 2(1)(ta) & Rule 24(8)',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01'],
      detectionSampleIds: ['s1-smp-01', 's1-smp-02'],
    },
    {
      id: 's1-iss-02',
      title: 'Invalid Non-DP Auditor Appointment & Pushback Refusal (EX-04 & EX-05)',
      summary: 'Rejected Ananya’s exemption claim and Kiran Nair’s solo email appointing his cousin under Rule 24(11) DP-first appointment rules.',
      provingExhibitIds: ['s1-ex-04', 's1-ex-05'],
      standardReference: 'LLP Rules Rule 24(11)–(14) & Code of Ethics',
      detectionDecisionIds: ['s1-dec-02', 's1-dec-03'],
      detectionSampleIds: ['s1-smp-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'Why does Deccan MedTech Solutions LLP fail Small LLP status even if only bank-received contribution (₹24.00 L) were considered?',
      standardReference: 'LLP Act Sec. 2(1)(ta) & Rule 24(8)',
      suggestedAnswer:
        'Small LLP status requires meeting BOTH thresholds simultaneously (baseline ≤ ₹25 L contribution AND ≤ ₹40 L turnover). Once ₹6.00 L delivered March AMCs are restored, True Turnover equals ₹44.00 L (> ₹40 L), triggering mandatory Rule 24(8) audit regardless of cash contribution.',
    },
    {
      id: 's1-fu-02',
      question: 'When can non-designated partners appoint an LLP’s statutory auditor under LLP Rules, 2009?',
      standardReference: 'LLP Rules, 2009 Rule 24(11)–(13)',
      suggestedAnswer:
        'Designated Partners hold first-instance authority to appoint the auditor (at least 30 days before FY-end for subsequent years). Non-designated partners may appoint ONLY if the Designated Partners fail to make the appointment — never via a solo unilateral email naming a relative.',
    },
  ],
};
