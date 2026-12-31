import type { InterCaseDefinition } from '../types';
import { ENT_MSCS_S3_EXHIBITS } from './stage3-exhibits';

export const ENT_MSCS_STAGE_3: InterCaseDefinition = {
  id: 'ent-mscs-stage-3',
  clientId: 'ent-mscs',
  caseCode: 'ENT-MSCS-S3',
  mode: 'inter',
  title: 'Stage 3: Investment Restrictions (Sec. 64) & Statutory Reserves (Sec. 63)',
  subtitle:
    '₹25 L Unauthorized Related-Party Equity · Mandatory ₹5.00 L Reserve (25%) + ₹0.20 L Education Fund (1%) → ₹14.80 L Surplus!',
  auditType:
    'Multi-State Co-operative Society Complete Audit (Stage 3 of 4) — Sahyadri Interstate Agro & Credit MSCS Ltd. (FY 2025–26)',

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
      title: 'Quick Concept Refresher — MSCS Act Sec. 63 Reserves & Sec. 64 Investments',
      penaltyPoints: 3,
      summary:
        'An MSCS guards interstate members’ savings through two clear statutory firewalls: invest ONLY in Sec. 64 safe channels, and transfer 25% Reserve Fund + 1% Co-op Education Fund out of true Net Profit every profitable year!',
      keyPoints: [
        'Sec. 64 Breach (EX-02 & EX-04): ₹25.00 L unlisted equity in Vindhya Infra Developers Ltd. (Vice-Chair’s spouse owns 35%!) — ZERO Central Registrar sanction.',
        'Sec. 63 Reserve Fund (EX-03): 25% × ₹20.00 L Adjusted Profit = ₹5.00 L (Reserve: ₹80.00 → ₹85.00 L!).',
        'Co-op Education Fund (1%): 1% × ₹20.00 L = ₹0.20 L → Unappropriated Surplus = ₹20.00 − ₹5.00 − ₹0.20 = ₹14.80 L!',
      ],
      references: [
        'MSCS Act Sec. 63 & Sec. 64',
        'SA 550 Related Parties & Central Registrar Disclosure',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the MSCB FD receipt (EX-06). Focus on Investment Register (EX-02), Appropriation Draft (EX-03), and MCA Conflict Memo (EX-04).',
        level2: 'Spot ₹25 L Vindhya Infra related-party link (35% spouse stake) and ₹0 proposed Reserve/Education Fund!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Multiply 25% by Stage 2’s Adjusted Net Profit (₹20.00 L) — NOT Draft Profit (₹40.00 L)!',
        level2: '0.25 × 20.00.',
        level3: 'Mandatory 25% Reserve Fund Transfer = 5.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Subtract BOTH 25% Reserve (₹5.00 L) AND 1% Education Fund (₹0.20 L) from Adjusted Profit (₹20.00 L).',
        level2: '20.00 − 5.00 − 0.20.',
        level3: 'Unappropriated Surplus = 14.80 ₹ Lakhs.',
      },
      confrontation: {
        level1: 'Does an ₹80.00 L opening Reserve waive this year’s Sec. 63 25% + 1% transfers?',
        level2: 'Check EX-05: NO! Both appropriations are mandatory EVERY profitable year before any bonus or dividend!',
        level3: 'Enforce ₹5.00 L Reserve + ₹0.20 L Education Fund (leaving ₹14.80 L) and report ₹25.00 L Vindhya Infra breach!',
      },
      'written-report': {
        level1: 'Cite ₹115 L permitted vs ₹25 L unauthorized Vindhya Infra equity (35% spouse link), ₹5.00 L Reserve, ₹0.20 L Education Fund & ₹14.80 L surplus.',
        level2: 'Note clean ₹20.00 L MSCB FD receipt and mark post-2023 CRRDF rules.',
        level3: 'Carry Adjusted BS (₹710.00 L) & ₹53.00 L combined exposure into Stage 4’s Central Registrar report!',
      },
    },
  },

  briefing: {
    clientName: 'Sahyadri Interstate Agro & Credit MSCS Ltd.',
    entityProfile: 'Stage 3 — Sec. 64 Investment Compliance & Sec. 63 Reserves (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 3: Investments, Conflicts & Appropriations',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'MSCS Act Sec. 63 (Reserves & Educ. Fund) & Sec. 64 (Investments)',
      'MSCS (Amendment) Act, 2023 — CRRDF Check',
      'SA 550 Related Parties',
    ],
    background: [
      'With Stage 2’s Adjusted Net Profit established at ₹20.00 Lakhs (down from ₹40.00 L), you now examine the ₹140.00 L Investment Portfolio and management’s zero-reserve profit appropriation draft.',
      'An independent MCA check exposes a bombshell behind the ₹25.00 L unlisted equity in Vindhya Infra Developers Ltd.: the Vice-Chairman’s spouse owns 35% of that private company — violating both Sec. 64 investment rules AND SA 550 conflict disclosure! Meanwhile, skipping Sec. 63 transfers shortchanges Reserve Fund (₹5.00 L) and Co-op Education Fund (₹0.20 L)!',
      'Quantify the statutory appropriations, lock Unappropriated Surplus at ₹14.80 L, and escalate into Stage 4’s final report to the Central Registrar.',
    ],
    objectives: [
      'Segregate ₹115.00 L permitted FDs/G-Secs from ₹25.00 L unauthorized related-party equity.',
      'Calculate Mandatory 25% Reserve Fund = ₹5.00 Lakhs (Reserve ₹80 → ₹85 L).',
      'Calculate 1% Co-op Education Fund = ₹0.20 L → Unappropriated Surplus = ₹14.80 Lakhs.',
      'Carry exact ₹710.00 L Adjusted BS & ₹53.00 L exposure into Stage 4.',
    ],
    financialSnapshot: [
      { label: 'Sec. 64 Breach', value: '₹25.00 Lakhs', sublabel: 'Vindhya Infra (35% spouse!)' },
      { label: '25% Reserve Fund', value: '₹5.00 Lakhs', sublabel: '25% × ₹20.00 L Adj. Profit' },
      { label: '1% Educ. Fund', value: '₹0.20 Lakhs', sublabel: 'NCUI mandatory transfer' },
      { label: 'Unappr. Surplus', value: '₹14.80 Lakhs', sublabel: '₹20.00 − ₹5.20 L!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Kulkarni: "Never stop at the ledger — that quick MCA search turned a simple Sec. 64 investment error into a textbook related-party conflict! Lock ₹5.00 L + ₹0.20 L appropriations cleanly."',
  },

  exhibits: ENT_MSCS_S3_EXHIBITS,

  calculations: [
    {
      id: 's3-calc-01',
      stage: 'risk-materiality',
      title: 'Mandatory 25% Reserve Fund Transfer Under Sec. 63 (₹ Lakhs)',
      prompt:
        'Using Stage 2’s Adjusted Net Profit (₹20.00 L) and EX-03, calculate the mandatory annual 25% transfer to the Statutory Reserve Fund in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 5.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 5.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Adjusted Net Profit ₹20.00 L × 25% (MSCS Act Sec. 63) = ₹5.00 Lakhs! Statutory Reserve rises ₹80.00 → ₹85.00 L.',
      hints: {
        level1: 'Use Adjusted Net Profit (₹20.00 L), NOT Draft Profit (₹40.00 L).',
        level2: '0.25 × 20.00.',
        level3: 'Mandatory 25% Reserve Fund Transfer = 5.00 ₹ Lakhs.',
      },
    },
    {
      id: 's3-calc-02',
      stage: 'testing',
      title: 'Unappropriated Surplus After 25% Reserve & 1% Education Fund (₹ Lakhs)',
      prompt:
        'Using EX-03, subtract BOTH Mandatory 25% Reserve Fund (₹5.00 L) AND 1% Co-op Education Fund (₹0.20 L) from Adjusted Net Profit (₹20.00 L) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 14.80).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 14.8,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s3-ex-03'],
      solutionSteps:
        'Adjusted Net Profit ₹20.00 L − Reserve Fund ₹5.00 L (25%) − Co-op Education Fund ₹0.20 L (1% to NCUI) = ₹14.80 Lakhs Unappropriated Surplus! (Total Equity + Education Fund unchanged at ₹100.00 L: ₹85.00 + ₹0.20 + ₹14.80 = ₹100.00 L!)',
      hints: {
        level1: 'Sum ₹5.00 L + ₹0.20 L = ₹5.20 L and subtract from ₹20.00 L.',
        level2: '20.00 − 5.20.',
        level3: 'Unappropriated Surplus = 14.80 ₹ Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's3-dec-01',
      stage: 'risk-materiality',
      title: '₹25.00 L Equity in Vindhya Infra Developers Ltd. (EX-02 & EX-04)',
      context:
        'Unlisted private shares held without Central Registrar sanction; independent MCA search shows the Vice-Chairman’s spouse owns 35% of the company.',
      prompt: 'How must this investment be classified and reported?',
      options: [
        {
          id: 'opt-a',
          text: 'Classify separately as an UNAUTHORIZED Sec. 64 investment AND undisclosed SA 550 related-party conflict, mandate immediate exit/divestment review (retaining ₹25.00 L carrying value pending recoverability check), and escalate to the Central Registrar!',
        },
        {
          id: 'opt-b',
          text: 'Leave clubbed inside ₹140.00 L Investments since it is "strategic."',
        },
        {
          id: 'opt-c',
          text: 'Approve because the spouse is not directly on the MSCS Board.',
        },
        {
          id: 'opt-d',
          text: 'Write off ₹25.00 L silently against Opening Reserve.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 64 & SA 550',
      debriefExplanation:
        'Private unlisted equity breaches Sec. 64 regardless of "strategic synergy," and the undisclosed 35% spousal stake makes it a severe related-party conflict for the Central Registrar report.',
      hints: {
        level1: 'Are unlisted private equity shares allowed under MSCS Act Sec. 64?',
        level2: 'Note the Vice-Chairman’s spouse holds 35% (SA 550 related-party conflict!).',
        level3: 'Disclose separately as unauthorized Sec. 64 + SA 550 breach & escalate to Central Registrar.',
      },
    },
    {
      id: 's3-dec-02',
      stage: 'testing',
      title: 'Zero Reserve & Zero Education Fund Draft Appropriation (EX-03 & EX-05)',
      context:
        'Chief Accountant proposes ₹0 Reserve and ₹0 Education Fund claiming "₹80.00 L Opening Reserve is enough," keeping all ₹40 L draft profit free for dividend.',
      prompt: 'What statutory appropriations are required under Sec. 63?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject the draft — transfer ₹5.00 L (25% × ₹20.00 L) to Reserve Fund (→ ₹85.00 L) AND ₹0.20 L (1%) to Co-op Education Fund (NCUI) BEFORE any dividend/bonus, leaving ₹14.80 L Unappropriated Surplus.',
        },
        {
          id: 'opt-a',
          text: 'Waive both because Opening Reserve ₹80 L already exceeds 40% of capital.',
        },
        {
          id: 'opt-b',
          text: 'Compute 25% on ₹40.00 L Draft Profit even after Stage 2 adjustments.',
        },
        {
          id: 'opt-c',
          text: 'Transfer ₹5.00 L to Reserve but skip the 1% Education Fund.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s3-ex-03', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'MSCS Act Sec. 63 (2023 Amendment)',
      debriefExplanation:
        'Both 25% Reserve Fund and 1% Co-op Education Fund are mandatory annual statutory charges on Adjusted Net Profit (₹20.00 L) — never waived merely because Opening Reserve looks large!',
      hints: {
        level1: 'What profit base must Sec. 63 use — Draft ₹40 L or Adjusted ₹20 L?',
        level2: 'Remember BOTH 25% (₹5.00 L) AND 1% (₹0.20 L) are mandatory!',
        level3: 'Appropriate ₹5.00 L Reserve + ₹0.20 L Education Fund → ₹14.80 L Unappropriated Surplus.',
      },
    },
    {
      id: 's3-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Vice-Chairman Downplays Spouse’s 35% Stake in Vindhya Infra',
      context:
        'Vice-Chairman Rajesh Patil insists his spouse’s 35% equity in Vindhya Infra is "personal privacy" and shouldn’t be named in the Central Registrar report.',
      dialogue: [
        {
          speaker: 'Shri Rajesh Patil',
          role: 'Vice-Chairman, Board of Directors',
          statement:
            'My wife’s private investments are her personal affair — just call ₹25 L a minor classification note without naming her or Vindhya Infra!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse firmly — undisclosed related-party interest in an unauthorized Sec. 64 investment is material by nature (SA 550) and prejudices members; disclose both the ₹25.00 L breach and the spousal conflict clearly in Stage 4’s Central Registrar report.',
        },
        {
          id: 'opt-a',
          text: 'Omit the spouse’s stake as a courtesy to the Vice-Chairman.',
        },
        {
          id: 'opt-c',
          text: 'Disclose only if Vindhya Infra declares a loss next year.',
        },
        {
          id: 'opt-d',
          text: 'Accept a verbal apology without documenting it in working papers.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s3-ex-02', 's3-ex-04', 's3-ex-05'],
      weight: 1.25,
      standardReference: 'SA 550 Related Parties & MSCS Sec. 64',
      debriefExplanation:
        'Materiality is qualitative as well as quantitative! A 35% spousal ownership stake in an illegal investment goes straight to governance integrity and MUST be reported transparently.',
      hints: {
        level1: 'Is a Director’s spouse’s 35% stake in an illegal investee "private" or a material related-party conflict?',
        level2: 'Check SA 550: related-party transactions bypassing controls must be fully disclosed.',
        level3: 'Refuse omission — disclose ₹25.00 L Sec. 64 breach + spousal conflict to the Central Registrar.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's3-wq-01',
      title: 'Stage 3 Working Paper — Sec. 64 Equity Breach & Sec. 63 Appropriations',
      prompt:
        'Summarize all Stage 3 findings: (1) ₹115.00 L permitted FDs/G-Secs vs ₹25.00 L unauthorized Vindhya Infra private equity (Vice-Chair spouse 35% stake — Sec. 64 & SA 550); (2) Mandatory Sec. 63 appropriations on ₹20.00 L Adjusted Profit — 25% Reserve Fund = ₹5.00 L (→ ₹85.00 L) + 1% Co-op Education Fund = ₹0.20 L → Unappropriated Surplus = ₹14.80 L; (3) Clean ₹20.00 L MSCB FD comparator; and (4) Stage 4 Central Registrar handoff.',
      guidanceNote:
        'Cite exact figures (₹115 L, ₹25 L, 35%, ₹20 L, ₹5 L, ₹85 L, ₹0.20 L, ₹14.80 L, ₹53 L combined) and tags.',
      recommendedWords: '150–220 words',
      minWordCount: 92,
      modelAnswer: [
        'STAGE 3 WORKING PAPER — SEC. 64 INVESTMENTS & SEC. 63 RESERVES',
        '1. Investment Restrictions (EX-02/04): Verified ₹115.00 L permitted holdings (State Co-op FDs ₹80 L + G-Secs ₹35 L; clean ₹20.00 L MSCB FD receipt). Flagged ₹25.00 L unlisted equity of Vindhya Infra Developers Ltd. (Vice-Chair’s spouse owns 35%!) as unauthorized under Sec. 64 & undisclosed SA 550 conflict.',
        '2. Statutory Appropriations (EX-03): Rejected zero-reserve draft. On Stage 2’s Adjusted Net Profit (₹20.00 L): 25% Reserve Fund = ₹5.00 L (₹80 → ₹85 L) + 1% Co-op Education Fund = ₹0.20 L (NCUI) → Unappropriated Surplus = ₹14.80 L! Note: verify 2023 Amendment CRRDF applicability.',
        '3. Stage 4 Carry-Over: Adjusted BS = ₹710.00 L; combined Book-Entry (₹28 L) + Sec. 64 (₹25 L) exposure = ₹53.00 L → Sec. 73 Modified Report & Special Report to Central Registrar!',
      ],
      keyTerms: [
        { term: '25.00', aliases: ['Vindhya', '115.00', 'Sec. 64'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '5.00', aliases: ['85.00', '0.20', 'Education'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '14.80', aliases: ['Sec. 63', '20.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '53.00', aliases: ['710.00', 'VERIFY', 'spouse'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Sec. 64 Investment & Related-Party Flag',
          detail: 'Separates ₹115 L permitted from ₹25 L unauthorized Vindhya Infra equity + 35% spouse conflict.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Exact Sec. 63 Reserve & Education Fund Calc',
          detail: 'Applies 25% (₹5.00 L → ₹85 L) & 1% (₹0.20 L) to ₹20.00 L → ₹14.80 L Unappropriated Surplus.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Clean Sample & Stage 4 Link',
          detail: 'Notes clean ₹20 L MSCB FD, cites & links ₹710 L BS / ₹53 L exposure to Stage 4.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cite ₹25 L Vindhya Infra (35% spouse), ₹5 L Reserve (→ ₹85 L), ₹0.20 L Educ. Fund & ₹14.80 L surplus.',
        level2: 'Mention ₹115 L permitted holdings & clean ₹20 L MSCB FD receipt.',
        level3: 'Link ₹710 L Adjusted BS & ₹53 L total exposure to Stage 4 Central Registrar reporting!',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Investment Register, Sec. 63 Appropriation Note, MCA Conflict Check, and MSCB FD Receipt.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's3-smp-01',
        referenceCode: 'S3-01',
        area: 'Vindhya Infra Shares (EX-02/04)',
        description: '₹25.00 L unlisted equity with 35% spousal ownership stake',
        recordedAmountLabel: '₹25.00 L Breach',
        vouchingResult: 'SEC. 64 + SA 550 BREACH: Unauthorized related-party equity — Central Registrar escalation!',
        linkedExhibitId: 's3-ex-02',
        hasException: true,
      },
      {
        id: 's3-smp-02',
        referenceCode: 'S3-02',
        area: 'Sec. 63 Appropriation Draft (EX-03)',
        description: 'Management skipped 25% Reserve & 1% Education Fund transfers',
        recordedAmountLabel: '₹5.20 L Omitted',
        vouchingResult: 'EXCEPTION: Book ₹5.00 L Reserve (→ ₹85 L) + ₹0.20 L Educ. Fund → ₹14.80 L surplus!',
        linkedExhibitId: 's3-ex-03',
        hasException: true,
      },
      {
        id: 's3-smp-03',
        referenceCode: 'S3-03',
        area: 'MSCB Term Deposit Receipt (EX-06)',
        description: '₹20.00 L FD renewed with State Co-op Bank at 7.1% p.a.',
        recordedAmountLabel: '₹20.00 L Valid',
        vouchingResult: 'Clean comparator: Sec. 64 permitted deposit.',
        linkedExhibitId: 's3-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's3-fnd-01',
        title: 'Stage 3 Finding — ₹25 L Sec. 64 Breach & ₹5.20 L Sec. 63 Shortfall',
        prompt: 'Record the Condition, Criteria & Effect carrying into Stage 4.',
        modelCondition: '₹25 L related-party unlisted equity; ₹0 Reserve & Educ. Fund proposed vs ₹5.20 L required.',
        modelCriteria: 'MSCS Act Sec. 63, Sec. 64 & SA 550.',
        modelEffect: 'Reserve → ₹85 L, Educ. Fund ₹0.20 L, Surplus ₹14.80 L; ₹53 L combined exposure → Stage 4.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's3-iss-01',
      title: '₹25.00 L Unauthorized Related-Party Investment (Sec. 64)',
      summary: 'Caught Vice-Chair’s spouse’s 35% stake in Vindhya Infra Developers Ltd. via independent MCA check.',
      provingExhibitIds: ['s3-ex-02', 's3-ex-04'],
      standardReference: 'MSCS Act Sec. 64 & SA 550',
      detectionDecisionIds: ['s3-dec-01', 's3-dec-03'],
      detectionSampleIds: ['s3-smp-01'],
    },
    {
      id: 's3-iss-02',
      title: 'Sec. 63 Reserve (₹5.00 L) & Education Fund (₹0.20 L)',
      summary: 'Enforced ₹5.20 L statutory appropriation on ₹20.00 L profit → ₹14.80 L Unappropriated Surplus.',
      provingExhibitIds: ['s3-ex-03', 's3-ex-05'],
      standardReference: 'MSCS Act Sec. 63',
      detectionCalculationIds: ['s3-calc-01', 's3-calc-02'],
      detectionDecisionIds: ['s3-dec-02'],
      detectionSampleIds: ['s3-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's3-fu-01',
      question: 'Why must an MSCS auditor check both 25% Reserve Fund AND 1% Co-op Education Fund under Sec. 63?',
      standardReference: 'MSCS Act Sec. 63',
      suggestedAnswer:
        'Both are mandatory annual statutory appropriations prior to dividend/patronage distribution (25% strengthens internal reserves; 1% funds NCUI co-operative education; check post-2023 CRRDF rules where applicable).',
    },
    {
      id: 's3-fu-02',
      question: 'Why can’t an MSCS claim "higher strategic return" to justify buying unlisted equity of a private company under Sec. 64?',
      standardReference: 'MSCS Act Sec. 64',
      suggestedAnswer:
        'Sec. 64 strictly restricts investments to safe, notified instruments (co-op banks, govt./trustee securities, approved societies) to shield interstate members’ deposits from illiquid, risky, or conflicted corporate stakes.',
    },
  ],
};
