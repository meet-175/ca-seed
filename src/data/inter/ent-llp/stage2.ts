import type { InterCaseDefinition } from '../types';
import { ENT_LLP_S2_EXHIBITS } from './stage2-exhibits';

export const ENT_LLP_STAGE_2: InterCaseDefinition = {
  id: 'ent-llp-stage-2',
  clientId: 'ent-llp',
  caseCode: 'ENT-LLP-S2',
  mode: 'inter',
  title: 'Stage 2: Vouching Contributions & Partner Payments',
  subtitle:
    'Unvalued Non-Cash IP (₹4 L), Paid-Up Contribution (₹24 L), Excess DP Remuneration (₹2 L) & Interest (₹0.40 L)',
  auditType:
    'Limited Liability Partnership Complete Audit (Stage 2 of 4) — Deccan MedTech Solutions LLP (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Rule 23(2) Non-Cash Contributions & DP Payouts',
      penaltyPoints: 3,
      summary:
        'Check bank proof for every partner contribution, enforce independent valuation on non-cash IP, and cap DP payouts strictly to LLP Agreement terms.',
      keyPoints: [
        'Non-Cash Contribution (Rule 23(2)): Know-how/IP contributed by a partner MUST be valued independently by a practising CA/CMA/panel valuer and disclosed in Form 3 & accounts. Unvalued self-credits (JV-04 ₹4.00 L) remain unpaid contribution obligations.',
        'Interest on Paid-Up Contribution: Under Clause 7 (10% p.a.), interest applies ONLY on verified paid-up capital (₹24.00 L → ₹2.40 L max), NOT on unpaid commitments (₹0.40 L excess on Rohan’s ₹4.00 L).',
        'Agreement Remuneration Cap: Working DPs cannot exceed ₹6.00 L + ₹4.00 L = ₹10.00 L without a Supplementary Agreement (₹2.00 L excess). Check Sec. 40(b) loss-year cap separately for tax computation.',
      ],
      references: [
        'LLP Act, 2008 Sec. 32–33 & LLP Rules, 2009 Rule 23(2)',
        'LLP Agreement Clauses 7–8 & Income-tax Sec. 40(b)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore field technician cab receipts (EX-06). Focus on Stage 1 carry-over (EX-01), Bank Contribution Receipts vs JV-04 (EX-02), Payout Ledger (EX-03), and Rohan’s email (EX-04).',
        level2: 'Notice JV-04 (₹4.00 L unvalued IP) sits inside Vendor/IP Advances (₹6.00 L → only ₹2.00 L genuine vendor advances!).',
        level3: 'Flag EX-01 through EX-05 as key evidence; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Sum verified bank transfers in EX-02 (excluding JV-04 unvalued IP).',
        level2: 'Ananya (₹12.00 L) + Rohan bank (₹6.00 L) + Kiran (₹6.00 L).',
        level3: 'Actual Paid-Up Bank Contribution = ₹24.00 Lakhs (leaving ₹4.00 L unpaid from Rohan).',
      },
      testing: {
        level1: 'Compare paid Remuneration (₹12.00 L) vs Clause 8 cap (₹10.00 L) AND paid Interest (₹2.80 L) vs 10% on verified ₹24.00 L paid-up capital.',
        level2: 'Excess Remuneration = 12.00 − 10.00 = ₹2.00 L. Excess Interest = 2.80 − 2.40 = ₹0.40 L.',
        level3: 'Total Excess Partner Payments = ₹2.40 Lakhs (reducing operating loss from −₹5.80 L to −₹3.40 L while debiting ₹2.40 L to DP excess drawings!).',
      },
      confrontation: {
        level1: 'Can a partner self-value his own software script (JV-04) without a Rule 23(2) valuer certificate, or exceed Deed caps by claiming "LLP flexibility"?',
        level2: 'Check EX-05 Rules 23(2) and Clauses 7–8.',
        level3: 'Reject Rohan completely: Paid-Up Contribution = ₹24.00 L (₹4.00 L unpaid obligation), reverse ₹2.40 L excess DP payments from P&L, and flag liquidity risk for Stage 3.',
      },
      'written-report': {
        level1: 'Reconcile Contribution (₹28 L Form 3 vs ₹24 L paid-up; ₹4 L unpaid) and Excess DP Payments (₹2.00 L remun + ₹0.40 L interest = ₹2.40 L).',
        level2: 'Show updated pre-bad-debt Operating Loss = −₹3.40 L (44 − 35 − 10 − 2.40) and Genuine Vendor Advances = ₹2.00 L.',
        level3: 'Highlight carried-over Stage 3 warning: cash is ₹2.20 L and ₹4.00 L unpaid IP CANNOT support Form 8 solvency.',
      },
    },
  },

  briefing: {
    clientName: 'M/s Deccan MedTech Solutions LLP',
    entityProfile: 'Limited Liability Partnership · Stage 1 Carry-Over Applied · Pune (FY 2025–26)',
    roleTitle: 'Audit Senior — Stage 2: Contributions & Partner Payments Vouching',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'LLP Act, 2008 Sec. 32–33 & Rule 23(2) Independent Valuation',
      'LLP Agreement Clauses 7 & 8 (10% Paid-Up Interest; ₹10.00 L DP Remuneration)',
      'Income-tax Act Sec. 40(b)',
    ],
    background: [
      'Stage 1 confirmed mandatory Rule 24(8) statutory audit, True Turnover of ₹44.00 L (reducing Draft Loss to −₹5.80 L), and a ₹4.00 L gap between Form 3 Contribution (₹28.00 L) and claimed bank receipts (₹24.00 L).',
      'Now vouch every rupee of partner contributions against bank statements and inspect the ₹12.00 L DP Remuneration and ₹2.80 L Interest paid via bank during FY 2025–26.',
      'Examine EX-01 to EX-06 to expose the sham non-cash IP entry (JV-04), disallow excess partner payments, and prepare verified figures for Stage 3’s Solvency audit.',
    ],
    objectives: [
      'Verify actual cash/bank Paid-Up Contribution (₹24.00 L) and remove ₹4.00 L unvalued IP (JV-04) from Vendor/IP Advances.',
      'Quantify excess DP Remuneration (₹2.00 L) and excess Interest on unpaid contribution (₹0.40 L) = ₹2.40 L total.',
      'Refute Rohan Deshmukh’s self-valuation and "LLP flexibility" email pushback.',
      'Carry forward ₹24.00 L Paid-Up Equity, ₹2.00 L genuine advances, and −₹3.40 L Operating Loss into Stage 3 Solvency testing.',
    ],
    financialSnapshot: [
      { label: 'Post-S1 Draft Loss', value: '−₹5.80 Lakhs', sublabel: '₹44 L Turnover − ₹35 − ₹12 − ₹2.8' },
      { label: 'Form 3 vs Bank Paid', value: '₹28 L vs Check EX-02', sublabel: 'Investigate JV-04 IP Entry' },
      { label: 'DP Remun Paid / Cap', value: '₹12.00 L / ₹10.00 L', sublabel: 'Ananya ₹7.5/6 · Rohan ₹4.5/4' },
      { label: 'Vendor/IP Advances', value: '₹6.00 Lakhs', sublabel: 'Verify Genuine Supplier Deposits' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Arvind Nair: "Self-estimated software know-how is NOT paid-up contribution without a Rule 23(2) valuer report! Removing ₹4.00 L from Vendor/IP Advances also shrinks the Current Assets available to pay creditors in Stage 3."',
  },

  exhibits: ENT_LLP_S2_EXHIBITS,

  calculations: [
    {
      id: 's2-calc-01',
      stage: 'risk-materiality',
      title: 'Actual Verified Paid-Up Bank Contribution (Excluding Unvalued IP JV-04)',
      prompt:
        'Using EX-02, compute Deccan MedTech Solutions LLP’s Actual Paid-Up Bank Contribution (in ₹ Lakhs) verified through bank statements, excluding Rohan Deshmukh’s unvalued ₹4.00 L IP entry.',
      formatHint: 'Enter Paid-Up Contribution in ₹ Lakhs up to 2 decimal places (e.g., 24.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 24.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02'],
      solutionSteps:
        'Ananya Rao (₹12.00 L bank RTGS) + Rohan Deshmukh (₹6.00 L bank transfer; ₹4.00 L JV-04 excluded due to missing Rule 23(2) valuation) + Kiran Nair (₹6.00 L bank NEFT) = ₹24.00 Lakhs Paid-Up Contribution (with ₹4.00 L unpaid obligation remaining).',
      hints: {
        level1: 'Sum the "Verified Bank Paid" column in EX-02.',
        level2: '12.00 + 6.00 + 6.00.',
        level3: 'Actual Paid-Up Contribution = ₹24.00 Lakhs.',
      },
    },
    {
      id: 's2-calc-02',
      stage: 'testing',
      title: 'Total Excess Partner Payments (Remuneration + Interest Over Paid-Up Base)',
      prompt:
        'Using EX-03, calculate the total excess partner payments (in ₹ Lakhs) disbursed above LLP Agreement Clause 7 & Clause 8 limits: excess DP Remuneration (above ₹10.00 L) PLUS excess Interest paid on unpaid ₹4.00 L contribution.',
      formatHint: 'Enter total excess payments in ₹ Lakhs up to 2 decimal places (e.g., 2.40).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 2.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['s2-ex-01', 's2-ex-02', 's2-ex-03'],
      solutionSteps:
        'Excess Remuneration = (₹7.50 − ₹6.00 Ananya) + (₹4.50 − ₹4.00 Rohan) = ₹1.50 + ₹0.50 = ₹2.00 L. Excess Interest = ₹2.80 L booked − ₹2.40 L allowable (10% × ₹24.00 L paid-up) = ₹0.40 L (Rohan). Total Excess Payments = ₹2.00 + ₹0.40 = ₹2.40 Lakhs.',
      hints: {
        level1: 'Subtract Clause 8 caps (₹10.00 L) from paid remuneration (₹12.00 L), then subtract allowable interest (₹2.40 L) from ₹2.80 L.',
        level2: 'Excess = (12.00 − 10.00) + (2.80 − 2.40).',
        level3: '₹2.00 L + ₹0.40 L = ₹2.40 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 's2-dec-01',
      stage: 'risk-materiality',
      title: 'Accounting for Rohan Deshmukh’s Unvalued ₹4.00 L IP Voucher JV-04 (EX-02 & EX-05)',
      context:
        'Rohan credited ₹4.00 L toward his ₹10.00 L committed contribution using internal entry JV-04 parked in Vendor/IP Advances without any independent valuer report.',
      prompt: 'How must JV-04 (₹4.00 L) be treated under the LLP Act & Rules?',
      options: [
        {
          id: 'opt-c',
          text: 'Disallow as paid-up contribution due to missing Rule 23(2) independent valuation; report Paid-Up Contribution as ₹24.00 L (₹4.00 L unpaid obligation) and reduce Vendor/IP Advances from ₹6.00 L to ₹2.00 L.',
        },
        {
          id: 'opt-a',
          text: 'Accept JV-04 at full ₹4.00 L value because Designated Partners have inherent authority to self-certify intangible contributions without valuation.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify ₹4.00 L from Vendor/IP Advances to Goodwill on the Balance Sheet while keeping Paid-Up Contribution at ₹28.00 Lakhs.',
        },
        {
          id: 'opt-d',
          text: 'Leave ₹4.00 L inside Vendor/IP Advances as a liquid Current Asset available for immediate debt repayment in Form 8.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-05'],
      weight: 1,
      standardReference: 'LLP Act Sec. 32 & LLP Rules Rule 23(2)',
      debriefExplanation:
        'Non-cash contribution of IP/know-how MUST be valued by a practising CA, Cost Accountant, or approved valuer (Rule 23(2)). Without valuation, JV-04 cannot discharge Rohan’s contribution or masquerade as a ₹4.00 L liquid asset in Vendor Advances.',
      hints: {
        level1: 'Check EX-05 Section 1 for Rule 23(2) valuation requirements on non-cash contributions.',
        level2: 'Remember: unvalued IP is neither paid-up contribution nor a liquid supplier deposit.',
        level3: 'Select Paid-Up Contribution ₹24.00 L (₹4.00 L unpaid) and genuine Vendor Advances = ₹2.00 L.',
      },
    },
    {
      id: 's2-dec-02',
      stage: 'testing',
      title: 'Evaluating Excess DP Remuneration & Interest Payouts (EX-03 & EX-05)',
      context:
        'DPs drew ₹12.00 L Remuneration (vs ₹10.00 L Agreement cap) and ₹2.80 L Interest (vs ₹2.40 L allowable on ₹24.00 L paid-up).',
      prompt: 'Which audit adjustment accurately records partner payments and updates FY 2025–26 Operating Loss?',
      options: [
        {
          id: 'opt-b',
          text: 'Reverse ₹2.40 L excess (₹2.00 L remun + ₹0.40 L interest) from P&L into excess DP drawings/receivables (Ananya ₹1.50 L + Rohan ₹0.90 L), reducing pre-bad-debt Operating Loss from −₹5.80 L to −₹3.40 L (check Sec. 40(b) separately).',
        },
        {
          id: 'opt-a',
          text: 'Leave all ₹14.80 L partner payments inside P&L expenses because bank transfers were already completed before 31 March 2026.',
        },
        {
          id: 'opt-d',
          text: 'Allow ₹2.00 L extra remuneration via retrospective oral consent while reversing only ₹0.40 L interest on Rohan’s unpaid contribution.',
        },
        {
          id: 'opt-c',
          text: 'Disallow all ₹12.00 L remuneration and all ₹2.80 L interest in Financial Statements purely because the LLP incurred an accounting loss.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['s2-ex-01', 's2-ex-03', 's2-ex-05'],
      weight: 1.5,
      standardReference: 'LLP Agreement Clauses 7–8 & IT Sec. 40(b)',
      debriefExplanation:
        'Agreement limits cap book remuneration at ₹10.00 L and interest on paid-up capital at ₹2.40 L → reversing ₹2.40 L excess (Ananya ₹1.50 L; Rohan ₹0.90 L) into DP excess drawings adjusts Operating Loss from −₹5.80 L to −₹3.40 L (Income-tax Sec. 40(b) loss-year cap is computed separately in the tax return).',
      hints: {
        level1: 'Separate book accounting (LLP Agreement caps ₹10 L & ₹2.40 L) from tax-return Sec. 40(b) disallowances.',
        level2: 'Check each DP’s excess: Ananya (₹1.50 L remun) + Rohan (₹0.50 L remun + ₹0.40 L int = ₹0.90 L).',
        level3: 'Select reversing ₹2.40 L excess to DP drawings/receivables, bringing pre-bad-debt Loss to −₹3.40 L.',
      },
    },
    {
      id: 's2-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Rohan Claims "LLP Flexibility" & Self-Valuation of IP Know-How',
      context:
        'In EX-04, Rohan demands keeping ₹28.00 L paid-up contribution, ₹1.00 L interest, and ₹12.00 L remuneration without independent valuation or deed amendment.',
      dialogue: [
        {
          speaker: 'Rohan Deshmukh',
          role: 'Designated Partner',
          statement:
            'No valuer certificate is needed for my ₹4.00 L script, and LLPs are flexible! Keep ₹28.00 L paid-up contribution and leave all ₹12.00 L salary inside P&L.',
        },
      ],
      prompt: 'How should the statutory auditor respond to Rohan Deshmukh?',
      options: [
        {
          id: 'opt-d',
          text: 'Reject firmly: Rule 23(2) bars self-valued non-cash contributions, and LLP Agreement Clauses 7–8 bind DPs until amended via Form 3; disclose ₹4.00 L unpaid contribution and reverse ₹2.40 L excess payouts.',
        },
        {
          id: 'opt-a',
          text: 'Accept Rohan’s self-valuation if Ananya Rao countersigns an internal memo estimating the script at ₹4.00 Lakhs.',
        },
        {
          id: 'opt-b',
          text: 'Reclassify Rohan’s ₹4.00 L shortfall as an interest-free Loan from LLP and ignore the excess ₹2.00 L remuneration.',
        },
        {
          id: 'opt-c',
          text: 'Drop the audit objection if Rohan promises to pay ₹4.00 L cash before Form 11 filing without disclosing the 31 March shortfall.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s2-ex-02', 's2-ex-03', 's2-ex-04', 's2-ex-05'],
      weight: 1.25,
      standardReference: 'LLP Rule 23(2) & LLP Agreement Governance',
      debriefExplanation:
        'Internal partner memos never substitute for Rule 23(2) independent valuation, and LLP flexibility operates only through a signed Supplementary Agreement filed in Form 3—never by breaching Clauses 7–8 retroactively.',
      hints: {
        level1: 'Does an internal partner countersignature satisfy Rule 23(2) valuation?',
        level2: 'Check whether excess payouts above a written LLP Agreement can stay hidden in P&L.',
        level3: 'Reject Rohan: report ₹24.00 L paid-up (₹4.00 L unpaid) and reverse ₹2.40 L excess payouts.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's2-wq-01',
      title: 'Stage 2 Verification Memo — Paid-Up Contribution & Partner Payments',
      prompt:
        'Draft a concise Stage 2 Vouching Memo confirming: (1) Verified Paid-Up Contribution (₹24.00 L) vs Form 3 (₹28.00 L) and removal of JV-04 (₹4.00 L) from Vendor Advances; (2) Excess DP Remuneration (₹2.00 L) and Interest (₹0.40 L) reversal; and (3) Exact balance carry-forward into Stage 3 Solvency testing.',
      guidanceNote:
        'Cite exact figures: Ananya ₹12 L, Rohan ₹6 L cash (₹4 L unpaid JV-04; genuine Vendor Advances ₹2.00 L), Kiran ₹6 L = ₹24.00 L Paid-Up; ₹2.40 L excess DP payouts (Ananya ₹1.50 L + Rohan ₹0.90 L); Operating Loss −₹3.40 L; and Cash ₹2.20 L + Rule 23(2)/Sec. 40(b) notes.',
      recommendedWords: '170–240 words',
      minWordCount: 117,
      modelAnswer: [
        'STAGE 2 CONTRIBUTION & PARTNER PAYMENTS MEMO — DECCAN MEDTECH SOLUTIONS LLP',
        '1. Contribution Vouching (EX-02/05): Bank transfers verify only ₹24.00 L paid-up (Ananya ₹12.00 L, Rohan ₹6.00 L, Kiran ₹6.00 L) vs ₹28.00 L Form 3 commitment. Entry JV-04 (₹4.00 L unvalued IP) lacks independent CA/CMA/panel valuer certification under Rule 23(2) and is removed from Vendor/IP Advances (genuine deposits = ₹2.00 L), leaving ₹4.00 L unpaid contribution obligation.',
        '2. Excess Partner Payments (EX-03): DP Remuneration exceeded Clause 8 cap (₹12.00 L paid vs ₹10.00 L authorised = ₹2.00 L excess). Interest exceeded Clause 7 paid-up limit (₹2.80 L vs ₹2.40 L at 10% × ₹24.00 L = ₹0.40 L excess). Reversed ₹2.40 L total to DP excess drawings (Ananya ₹1.50 L, Rohan ₹0.90 L). Separate Sec. 40(b) loss-year cap flagged for ITR-5.',
        '3. Updated Figures Entering Stage 3: Pre-bad-debt Operating Loss = −₹3.40 L (₹44 − ₹35 − ₹10 − ₹2.40). Total Current Assets (before bad-debt test) shrink by ₹4.00 L (Vendor Advances now ₹2.00 L), heightening Stage 3 Solvency scrutiny on ₹2.20 L cash.',
      ],
      keyTerms: [
        { term: '24.00', aliases: ['4.00', 'JV-04'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'Rule 23', aliases: ['valuation', 'VERIFY'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '2.00', aliases: ['0.40', '2.40'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: '3.40', aliases: ['2.20', 'Vendor'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Paid-Up Contribution & JV-04 Exclusion',
          detail: 'Proves ₹24.00 L bank paid-up (₹4.00 L unpaid), rejects unvalued IP under Rule 23(2), and trims Vendor Advances to ₹2.00 L.',
          maxPoints: 4,
        },
        {
          id: 'r-02',
          criterion: 'Excess DP Remuneration & Interest Math',
          detail: 'Reverses ₹2.00 L remun + ₹0.40 L interest = ₹2.40 L excess (Ananya ₹1.50 L + Rohan ₹0.90 L) and notes Sec. 40(b).',
          maxPoints: 3,
        },
        {
          id: 'r-03',
          criterion: 'Carry-Forward to Stage 3 Solvency',
          detail: 'States −₹3.40 L updated Operating Loss and explains how dropping ₹4.00 L Vendor Advances weakens Stage 3 liquidity/solvency.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'Cover JV-04 exclusion (₹24 L paid-up; ₹2 L genuine vendor advances) and ₹2.40 L excess DP payouts.',
        level2: 'Show updated pre-bad-debt Loss (−₹3.40 L) and partner split (Ananya ₹1.50 L, Rohan ₹0.90 L).',
        level3: 'Link the lost ₹4.00 L current asset directly to Stage 3’s Form 8 Solvency review.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Vouch Bank Contribution Credits, JV-04 IP Entry, DP Remuneration/Interest Ledger, and Technician Cab Bills.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's2-smp-01',
        referenceCode: 'S2-01',
        area: 'Rohan JV-04 Non-Cash IP (EX-02)',
        description: '₹4.00 L Self-Valued Software Script Parked in Vendor/IP Advances',
        recordedAmountLabel: '₹4.00 L Contribution',
        vouchingResult: 'RULE 23(2) EXCEPTION: Zero independent valuation certificate → Paid-Up = ₹24.00 L (₹4 L unpaid); genuine Vendor Advances = ₹2.00 L.',
        linkedExhibitId: 's2-ex-02',
        hasException: true,
      },
      {
        id: 's2-smp-02',
        referenceCode: 'S2-02',
        area: 'DP Remuneration & Interest Ledger (EX-03)',
        description: '₹12.00 L Remun (vs ₹10 L Cap) & ₹2.80 L Interest (vs ₹2.40 L Paid-Up)',
        recordedAmountLabel: '₹14.80 L Payouts',
        vouchingResult: 'DEED CAP EXCEPTION: ₹2.40 L excess (Ananya ₹1.50 L + Rohan ₹0.90 L) reversed from P&L to DP excess drawings; pre-bad-debt Loss = −₹3.40 L.',
        linkedExhibitId: 's2-ex-03',
        hasException: true,
      },
      {
        id: 's2-smp-03',
        referenceCode: 'S2-03',
        area: 'Technician Local Conveyance (EX-06)',
        description: 'Pune Hospital Service Visits Cab & Auto Receipts',
        recordedAmountLabel: '₹0.65 L OpEx',
        vouchingResult: 'Clean comparator: Bona fide service team conveyance vouched cleanly.',
        linkedExhibitId: 's2-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's2-fnd-01',
        title: 'Carry-Over Finding — ₹24 L Paid-Up Equity & Shrunken Liquid Current Assets',
        prompt: 'Record Stage 2 findings feeding directly into Stage 3’s Form 8 Solvency verification.',
        modelCondition: 'Rohan’s ₹4.00 L IP lacks Rule 23(2) valuation and DPs drew ₹2.40 L above Agreement caps.',
        modelCriteria: 'LLP Rule 23(2), Agreement Clauses 7–8, and Sec. 40(b).',
        modelEffect: 'Paid-Up Contribution drops to ₹24.00 L, Vendor Advances drop to ₹2.00 L, and pre-bad-debt Operating Loss = −₹3.40 L — setting up Stage 3 solvency test.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's2-iss-01',
      title: 'Unvalued Non-Cash Contribution JV-04 Excluded (EX-02 & EX-05)',
      summary: 'Proved actual cash/bank contribution is ₹24.00 L (₹4.00 L unpaid obligation) because JV-04 lacks Rule 23(2) independent valuation.',
      provingExhibitIds: ['s2-ex-02', 's2-ex-05'],
      standardReference: 'LLP Act Sec. 32 & Rule 23(2)',
      detectionCalculationIds: ['s2-calc-01'],
      detectionDecisionIds: ['s2-dec-01', 's2-dec-03'],
      detectionSampleIds: ['s2-smp-01'],
    },
    {
      id: 's2-iss-02',
      title: 'Excess DP Remuneration & Interest Disallowance (₹2.40 L) (EX-03 & EX-04)',
      summary: 'Reversed ₹2.00 L excess remuneration and ₹0.40 L interest on unpaid contribution, updating pre-bad-debt Operating Loss to −₹3.40 L.',
      provingExhibitIds: ['s2-ex-03', 's2-ex-04', 's2-ex-05'],
      standardReference: 'LLP Agreement Clauses 7–8 & IT Sec. 40(b)',
      detectionCalculationIds: ['s2-calc-02'],
      detectionDecisionIds: ['s2-dec-02'],
      detectionSampleIds: ['s2-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's2-fu-01',
      question: 'Who is permitted to value a non-cash intangible contribution under Rule 23(2) of the LLP Rules, 2009?',
      standardReference: 'LLP Rules, 2009 Rule 23(2)',
      suggestedAnswer:
        'A practising Chartered Accountant, practising Cost Accountant, or an approved valuer from the panel maintained by the Central Government. A partner’s self-estimated memo (JV-04) cannot substantiate paid-up contribution.',
    },
    {
      id: 's2-fu-02',
      question: 'How does disallowing ₹4.00 L from Vendor/IP Advances affect Stage 3’s Form 8 Solvency check?',
      standardReference: 'LLP Act Sec. 34(2) & Form 8 Part A',
      suggestedAnswer:
        'It strips ₹4.00 L out of Current Assets (Vendor Advances drops from ₹6.00 L to ₹2.00 L), leaving far less realisable asset cover against the LLP’s ₹22.00 L of 12-month liabilities — exposing solvency fragility in Stage 3.',
    },
  ],
};
