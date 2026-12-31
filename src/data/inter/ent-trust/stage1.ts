import type { InterCaseDefinition } from '../types';
import { ENT_TRUST_S1_EXHIBITS } from './stage1-exhibits';

export const ENT_TRUST_STAGE_1: InterCaseDefinition = {
  id: 'ent-trust-stage-1',
  clientId: 'ent-trust',
  caseCode: 'ENT-TRUST-S1',
  mode: 'inter',
  title: 'Stage 1: Deed, Registration, Objects & Exemption Conditions',
  subtitle:
    'Balanced ₹400 L TB, Apparent 88.89% Application PASS, Oral Corpus Clue & Related-Party Flag',
  auditType:
    'Public Charitable Trust Complete Audit (Stage 1 of 4) — Seva Jyoti Public Charitable Trust (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Charitable Trust Deed, 12AB & Form 10BB',
      penaltyPoints: 3,
      summary:
        'A charitable trust audit begins with its Trust Deed, State Public Trusts registration, Sec. 12AB/80G status, Form 10B vs 10BB applicability, and an early screen of the 85% application test.',
      keyPoints: [
        'Draft Illusion (EX-02): Income ₹180.00 L, Claimed Application ₹160.00 L → Draft App % = 88.89% (looks safe above 85%!).',
        'Minutes Red Flags (EX-03): Oral-only ₹20 L "Corpus" credit violates Clause 11 & Sec. 11(1)(d); ₹12 L advance to Trustee’s son’s firm & ₹25 L private debentures violate Clauses 14 & 17!',
        'Form 10B vs 10BB: Trusts ≤ ₹5 Cr income without foreign contribution/business triggers generally use Form 10BB (Rule 16CC/17B).',
      ],
      references: [
        'State Public Trusts Act & Trust Deed',
        'Sec. 11, 12AB, 11(1)(d), 11(5), 13(1)(c)/(d), Form 10B/10BB',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Skip the prior-year acknowledgement (EX-05) and van-tyre invoice (EX-06). Focus on EX-01 through EX-04.',
        level2: 'Spot Item 4 ("oral request" ₹20 L corpus) and Item 7 (son’s firm ₹12 L + private debentures ₹25 L) in EX-03!',
        level3: 'Flag EX-01 through EX-04; leave EX-05 and EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum the three credit income lines in EX-02: Voluntary Donations + Clinic Fees/Grants + FD/Bond Interest.',
        level2: '128.00 + 34.00 + 18.00.',
        level3: 'Draft Total Income = 180.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide Draft Claimed Application (92 + 42 + 26 = ₹160.00 L) by Draft Total Income (₹180.00 L) and multiply by 100.',
        level2: '(160.00 / 180.00) × 100.',
        level3: 'Draft Application Percentage = 88.89%.',
      },
      confrontation: {
        level1: 'Does an oral telephone request qualify a ₹20 L donation as Corpus exempt from the 85% application test?',
        level2: 'Check Deed Clause 11 (EX-01) and Sec. 11(1)(d) — what must be in writing?',
        level3: 'Refuse to skip vouching: mandate Stage 2 corpus/expense vouching and Stage 3 related-party/investment testing.',
      },
      'written-report': {
        level1: 'Cover ₹400 L TB, ₹180 L Income, ₹160 L App (88.89%), Form 10BB selection, and Item 4 & 7 minutes clues.',
        level2: 'Note Clauses 11, 14 & 17 of the Trust Deed and schedule Stages 2–3 testing.',
        level3: 'Mark State Public Trusts Act & Income-tax Act / Finance Act / IT Bill 2025 references.',
      },
    },
  },

  briefing: {
    clientName: 'Seva Jyoti Public Charitable Trust',
    entityProfile: 'Public Charitable Trust · Reg. PTR/E-48219/MUM · Medical Relief (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 1: Deed, Registration & Exemption Scope',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Trust Deed & State Public Trusts Act',
      'Income-tax Sec. 11, 12AB, 11(1)(d) & Form 10B/10BB',
      'SA 315, SA 550 & Charitable Trust Audit Guidance',
    ],
    background: [
      'Seva Jyoti Public Charitable Trust runs free medical camps, rural eye-care clinics, and community kitchens, presenting a balanced ₹400.00 Lakhs Draft Trial Balance, ₹180.00 L Draft Income, and ₹160.00 L Claimed Application (88.89% — looking comfortably above the 85% limit!).',
      'Yet the 12 February 2026 Board Minutes quietly drop two explosive clues: ₹20.00 L credited to Corpus based on an "oral phone request" AND ₹12.00 L interest-free advance released to the Managing Trustee’s son’s firm alongside ₹25.00 L private debentures!',
      'Confirm the Draft baseline and 88.89% percentage, determine Form 10BB vs 10B applicability, and trigger Stages 2–3 forensic verification.',
    ],
    objectives: [
      'Verify balanced ₹400.00 L Draft TB, ₹180.00 L Draft Income, and 88.89% Draft Application %.',
      'Check Deed Clauses 11 (written corpus), 14 (no related-party loans), and 17 (safe investments).',
      'Evaluate Form 10BB vs 10B eligibility (₹1.80 Cr draft income ≤ ₹5 Cr).',
      'Schedule Stage 2 donation/expense vouching and Stage 3 investment/related-party audit.',
    ],
    financialSnapshot: [
      { label: 'Draft Trial Balance', value: '₹400.00 Lakhs', sublabel: 'Dr. = Cr. (31 Mar 2026)' },
      { label: 'Draft Total Income', value: '₹180.00 Lakhs', sublabel: 'Excludes ₹20 L oral corpus!' },
      { label: 'Draft Claimed App %', value: '88.89%', sublabel: '₹160 L / ₹180 L (Apparent Pass)' },
      { label: 'Minutes Red Flags', value: '₹57.00 Lakhs', sublabel: '₹20 L + ₹12 L + ₹25 L clues!' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Kavita Gokhale: "A charitable trust’s draft 88.89% application looks rosy only until you read the minutes! Verify every written corpus direction in Stage 2 and follow the Trustee’s family money in Stage 3!"',
  },

  exhibits: ENT_TRUST_S1_EXHIBITS,

  calculations: [
    {
      id: 's1-calc-01',
      stage: 'risk-materiality',
      title: 'Draft Total Income (Before Undirected Corpus Check)',
      prompt:
        'Using EX-02, sum the three income credits in the Draft Trial Balance (Voluntary Donations + Nominal Clinic Fees & Camp Grants + FD/Bond Interest) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 180.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 180.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Total Income = Voluntary Donations ₹128.00 + Clinic Fees & Camp Grants ₹34.00 + FD & Bond Interest ₹18.00 = ₹180.00 Lakhs (Draft Surplus = ₹180.00 − ₹160.00 = ₹20.00 L).',
      hints: {
        level1: 'Sum the bottom three credit accounts in EX-02 (128 + 34 + 18).',
        level2: '162.00 + 18.00.',
        level3: 'Draft Total Income = 180.00 ₹ Lakhs.',
      },
    },
    {
      id: 's1-calc-02',
      stage: 'testing',
      title: 'Draft Claimed Application Percentage (%)',
      prompt:
        'Using EX-02, calculate Draft Claimed Application Percentage: (Total Draft Application ₹160.00 L ÷ Draft Total Income ₹180.00 L) × 100. Round to 2 decimal places.',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 88.89).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 88.89,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['s1-ex-02'],
      solutionSteps:
        'Draft Application Expenses = ₹92.00 + ₹42.00 + ₹26.00 = ₹160.00 L. Draft Application % = (160.00 / 180.00) × 100 = 88.89% — falsely appearing to pass the 85% requirement by +₹7.00 L (₹160 − ₹153 L)!',
      hints: {
        level1: 'Add the three expense lines (92 + 42 + 26 = 160) and divide by 180.',
        level2: '0.8889 × 100.',
        level3: 'Draft Claimed Application Percentage = 88.89%.',
      },
    },
  ],

  decisions: [
    {
      id: 's1-dec-01',
      stage: 'risk-materiality',
      title: 'Oral "Corpus" Request & Trust Deed Clause 11 (EX-01 & EX-03)',
      context:
        'Board minutes record ₹20.00 L from M/s Sterling Traders was parked directly in Corpus Fund "per oral request over telephone — written letter pending."',
      prompt: 'How must this item be assessed during Stage 1 planning?',
      options: [
        {
          id: 'opt-a',
          text: 'Flag as high-risk for Stage 2 vouching: both Trust Deed Clause 11 and Sec. 11(1)(d) require a specific WRITTEN donor direction — without it, ₹20.00 L shifts into taxable Income and slashes the 85% ratio!',
        },
        {
          id: 'opt-b',
          text: 'Accept the oral telephone confirmation permanently since the Board minuted it.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify all ₹122.00 L Corpus Fund into Voluntary Income without checking donor letters.',
        },
        {
          id: 'opt-d',
          text: 'Ignore it because Draft Application % (88.89%) exceeds 85%.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Trust Deed Clause 11 & Sec. 11(1)(d)',
      debriefExplanation:
        'Under Sec. 11(1)(d) and Deed Clause 11, an oral request cannot turn a general donation into exempt Corpus! Adding ₹20.00 L back to Income directly raises the 85% threshold by ₹17.00 L!',
      hints: {
        level1: 'Read Deed Clause 11 (EX-01): does an oral request count as a valid corpus direction?',
        level2: 'Think what happens to 88.89% if ₹20.00 L shifts from Corpus to Income!',
        level3: 'Flag as high-risk for Stage 2 vouching of written donor letters.',
      },
    },
    {
      id: 's1-dec-02',
      stage: 'testing',
      title: 'Audit Form Selection — Form 10B vs Form 10BB (EX-04)',
      context:
        'Seva Jyoti has ₹1.80 Cr Draft Income (₹2.00 Cr even after ₹20 L corpus adjustment), zero foreign contributions, and zero business undertakings.',
      prompt: 'Which tax-audit report form generally applies under current rules?',
      options: [
        {
          id: 'opt-c',
          text: 'Form 10BB (Rule 16CC/17B) — since total income is ≤ ₹5 Crore with no foreign contribution or commercial business triggers (note: verify Finance Act / IT Bill 2025 form updates!).',
        },
        {
          id: 'opt-a',
          text: 'Form 3CD only, because all trusts use corporate tax-audit forms.',
        },
        {
          id: 'opt-b',
          text: 'No audit report is required because the trust claims exemption under Sec. 11.',
        },
        {
          id: 'opt-d',
          text: 'Form 10B is mandatory strictly whenever total income exceeds ₹1 Crore.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s1-ex-02', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'Rule 16CC / 17B — Form 10B vs 10BB',
      debriefExplanation:
        'Under Rule 16CC/17B, Form 10B applies above ₹5 Cr income (or foreign contribution/business triggers), while trusts like Seva Jyoti (₹1.80–₹2.00 Cr) generally file Form 10BB!',
      hints: {
        level1: 'Check EX-04 for the ₹5 Crore threshold separating Form 10B and Form 10BB.',
        level2: 'Is ₹2.00 Crore below ₹5 Crore with zero foreign/business income?',
        level3: 'Select Form 10BB (Rule 16CC/17B).',
      },
    },
    {
      id: 's1-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Trustee Downplays Related-Party Advance & Debentures (EX-03)',
      context:
        'The Managing Trustee insists Item 7 (₹12 L advance to his son’s firm & ₹25 L private debentures) is "good yield/help for the community" and shouldn’t widen audit scope.',
      dialogue: [
        {
          speaker: 'Managing Trustee',
          role: 'Seva Jyoti Trust',
          statement:
            'We earned 10% on those debentures and my son’s firm moves our eye-camp vans — keep your audit strictly to camp vouchers!',
        },
      ],
      prompt: 'How must the auditor respond?',
      options: [
        {
          id: 'opt-b',
          text: 'Refuse scope limitation: Clauses 14 & 17 plus Sec. 13(1)(c)/(d) & Sec. 11(5) directly threaten tax exemption — schedule full Stage 2 voucher audit & Stage 3 investment/related-party audit.',
        },
        {
          id: 'opt-a',
          text: 'Agree to skip reviewing Loans & Investments since 10% interest helps the trust.',
        },
        {
          id: 'opt-c',
          text: 'Accept the Trustee’s verbal statement that his son is not a "specified person."',
        },
        {
          id: 'opt-d',
          text: 'Net the ₹12 L loan off against Medical Camp expenses so it disappears from Assets.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s1-ex-01', 's1-ex-03', 's1-ex-04'],
      weight: 1.25,
      standardReference: 'SA 550 Related Parties & Sec. 13(1)(c)/(d)',
      debriefExplanation:
        'Trustees’ children and controlled entities are specified persons under Sec. 13(3), and private debentures breach Sec. 11(5)! Scope restriction here would miss grave exemption breaches.',
      hints: {
        level1: 'Read Deed Clauses 14 & 17 (EX-01) alongside Sec. 13(1)(c)/(d) & Sec. 11(5).',
        level2: 'Can a Managing Trustee limit your audit away from loans to his own son?',
        level3: 'Refuse scope limitation and schedule full Stages 2 & 3 testing.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's1-wq-01',
      title: 'Stage 1 Planning Memo — Deed, Form 10BB & Exemption Triggers',
      prompt:
        'Draft a concise Stage 1 Memo covering: (1) Draft TB (₹400 L), Income (₹180 L), Claimed Application (₹160 L = 88.89%) & Surplus (₹20 L); (2) Trust Deed Clauses 11, 14 & 17; (3) Sec. 12AB & Form 10BB applicability (≤ ₹5 Cr, no FCRA); and (4) Stage 2–3 triggers from Board Minutes Items 4 & 7 (₹20 L oral corpus, ₹12 L son’s firm, ₹25 L private debentures).',
      guidanceNote:
        'Include exact figures (₹400 L, ₹180 L, ₹160 L, 88.89%, ₹20 L, ₹12 L, ₹25 L) and mark State Act & Income-tax rules.',
      recommendedWords: '150–220 words',
      minWordCount: 97,
      modelAnswer: [
        'STAGE 1 PLANNING MEMO — SEVA JYOTI PUBLIC CHARITABLE TRUST (FY 2025–26)',
        '1. Draft Financial Baseline (EX-02): Balanced TB = ₹400.00 L. Draft Income = ₹180.00 L (Donations ₹128 + Clinic Fees ₹34 + Interest ₹18); Draft Application = ₹160.00 L → 88.89% apparent PASS (Surplus ₹20.00 L; BS ₹240.00 L).',
        '2. Deed & Tax Framework (EX-01/04): Registered under State Public Trusts Act; active Sec. 12AB/80G. Deed Clause 11 mandates WRITTEN corpus direction; Clause 14 bars loans to Trustees/relatives; Clause 17 mandates safe investments. With income ≤ ₹5 Cr and no FCRA/business triggers, Form 10BB applies.',
        '3. Stages 2–3 Red Flags (EX-03): Item 4 notes ₹20.00 L corpus credit lacks written direction → Stage 2 vouching (+ cash/grant check). Item 7 reveals ₹12.00 L interest-free advance to Trustee’s son’s firm & ₹25.00 L private debentures → Stage 3 Sec. 11(5)/13(1)(c)–(d) audit.',
      ],
      keyTerms: [
        { term: '180.00', aliases: ['88.89', '160.00', '400.00'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Form 10BB', aliases: ['10BB', '5 Cr', '12AB'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'Clause 11', aliases: ['written', '20.00', 'corpus'], rubricPointId: 'r-03', minOccurrences: 1 },
        { term: '13(1)', aliases: ['11(5)', '12.00', '25.00', 'VERIFY'], rubricPointId: 'r-02', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Draft Financial Baseline & 88.89% Calculation',
          detail: 'Reports ₹400 L TB, ₹180 L Income, ₹160 L App (88.89%) & ₹20 L Surplus.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Deed Clauses, Sec. 12AB & Form 10BB',
          detail: 'Cites Clauses 11, 14 & 17, active 12AB, and Form 10BB threshold with.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Stages 2–3 Investigation Plan',
          detail: 'Triggers vouching of ₹20 L oral corpus, ₹12 L related-party loan & ₹25 L debentures.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹400 L TB, ₹180 L Income, 88.89% Draft App %, and Form 10BB.',
        level2: 'Highlight Clauses 11/14/17 and the ₹20 L, ₹12 L, and ₹25 L minutes flags.',
        level3: 'Mark State Public Trusts Act & Finance Act / IT Bill 2025 references.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Review Trust Deed, Board Minutes, Sec. 12AB/10BB Memo, Prior-Year Ack, and Van-Tyre Invoice.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's1-smp-01',
        referenceCode: 'S1-01',
        area: 'Board Minutes Item 4 (EX-03)',
        description: '₹20.00 L donation credited to Corpus per "oral telephone request"',
        recordedAmountLabel: '₹20.00 L Corpus',
        vouchingResult: 'DEED & TAX RED FLAG: Violates Clause 11 & Sec. 11(1)(d) → 100% Stage 2 vouching!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-02',
        referenceCode: 'S1-02',
        area: 'Board Minutes Item 7 (EX-03)',
        description: '₹12.00 L interest-free advance to son’s firm + ₹25.00 L private debentures',
        recordedAmountLabel: '₹37.00 L Risk',
        vouchingResult: 'EXEMPTION RISK: Breaches Clauses 14 & 17 → Stage 3 Sec. 11(5) / 13(1)(c)–(d) audit!',
        linkedExhibitId: 's1-ex-03',
        hasException: true,
      },
      {
        id: 's1-smp-03',
        referenceCode: 'S1-03',
        area: 'Mobile Eye-Camp Van Tyres (EX-06)',
        description: '4 replacement tyres paid via NEFT to unrelated vendor',
        recordedAmountLabel: '₹0.48 L Exp',
        vouchingResult: 'Clean comparator: Routine charitable camp fleet upkeep.',
        linkedExhibitId: 's1-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's1-fnd-01',
        title: 'Stage 1 Finding — Oral Corpus & Related-Party Minutes Flags',
        prompt: 'Record the governance & tax-exemption red flags carrying into Stages 2–3.',
        modelCondition: '₹20 L oral-only corpus credit; ₹12 L advance to Trustee’s son’s firm; ₹25 L private debentures.',
        modelCriteria: 'Trust Deed Clauses 11, 14 & 17; Sec. 11(1)(d), 11(5), 13(1)(c)/(d).',
        modelEffect: 'Mandates full Stage 2 donation/expense vouching and Stage 3 investment/related-party audit.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's1-iss-01',
      title: 'Oral ₹20 L Corpus Credit Clue (EX-01 & EX-03)',
      summary: 'Caught Item 4 oral-only corpus claim threatening to reclassify ₹20 L into Income and collapse the 88.89% ratio.',
      provingExhibitIds: ['s1-ex-01', 's1-ex-03'],
      standardReference: 'Deed Clause 11 & Sec. 11(1)(d)',
      detectionCalculationIds: ['s1-calc-01', 's1-calc-02'],
      detectionDecisionIds: ['s1-dec-01', 's1-dec-02'],
      detectionSampleIds: ['s1-smp-01'],
    },
    {
      id: 's1-iss-02',
      title: 'Related-Party Advance & Private Debentures Trigger (EX-03 & EX-04)',
      summary: 'Refused scope restriction on ₹12 L son’s firm advance and ₹25 L private debentures, scheduling Stage 3 checks.',
      provingExhibitIds: ['s1-ex-03', 's1-ex-04'],
      standardReference: 'Clauses 14/17 & Sec. 13(1)(c)/(d)',
      detectionDecisionIds: ['s1-dec-03'],
      detectionSampleIds: ['s1-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's1-fu-01',
      question: 'When must a charitable trust file Form 10B instead of Form 10BB?',
      standardReference: 'Rule 16CC / 17B',
      suggestedAnswer:
        'Form 10B generally applies when total income exceeds ₹5 Crore, OR the trust receives foreign contributions, OR applies income outside India (other specified triggers). Otherwise Form 10BB applies.',
    },
    {
      id: 's1-fu-02',
      question: 'Why does a Trust Deed audit matter alongside Income-tax exemption verification?',
      standardReference: 'State Public Trusts Act & Fiduciary Duty',
      suggestedAnswer:
        'The Trust Deed defines the trustees’ legal powers; acts breaching Deed limits (such as lending to a trustee’s son or accepting undocumented corpus) breach fiduciary law even before tax penalties apply.',
    },
  ],
};
