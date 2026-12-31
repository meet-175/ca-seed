import type { InterCaseDefinition } from '../types';
import { ENT_BANK_S4_EXHIBITS } from './stage4-exhibits';

export const ENT_BANK_STAGE_4: InterCaseDefinition = {
  id: 'ent-bank-stage-4',
  clientId: 'ent-bank',
  caseCode: 'ENT-BANK-S4',
  mode: 'inter',
  title: 'Stage 4: Consolidated MOC, Completed LFAR & Branch Report',
  subtitle:
    'FINAL DELIVERABLE: ₹143.00 L MOC · Adj. Profit ₹127.00 L · GNPA 11.76% · Modified Report + Revised LFAR!',
  auditType:
    'Bank Branch Complete Audit (Stage 4 of 4) — Scheduled Commercial Bank Branch (FY 2025–26)',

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
      title: 'Quick Concept Refresher — Final MOC, Revised LFAR & Evergreening Pressure',
      penaltyPoints: 3,
      summary:
        'A bank branch audit concludes by locking the exact Memorandum of Changes (MOC), completing every adverse Revised LFAR response, rejecting post-year-end evergreening memos, and forwarding the Modified Branch Report & certificates to Head Office!',
      keyPoints: [
        'Total MOC Profit Cut (EX-01): ₹2.00 L (cash short) + ₹36.00 L (int. rev.) + ₹105.00 L (15% prov.) = ₹143.00 L → Adj. Profit ₹127.00 L!',
        'Revised Gross NPA % (EX-01): ₹1,000.00 L / ₹8,500.00 L × 100 = 11.76% (up from 3.53% draft)!',
        'Independence (EX-03/04): Reject 14 Apr 1-day token deposit memo & 17 Apr BM appraisal-pressure email — keep every LFAR & DEAF flag intact!',
      ],
      references: [
        'Banking Regulation Act, 1949 Secs. 26A, 29–30',
        'RBI IRAC Master Circular & Revised LFAR (2020)',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1: 'Ignore the clean ₹0.45 L locker-rent batch (EX-06). Focus on EX-01, EX-02, EX-03, EX-04, and EX-05.',
        level2: 'Verify ₹143 L MOC (Adj. Profit ₹127 L), Revised LFAR flags, 14 Apr token-deposit memo & BM email!',
        level3: 'Flag EX-01 through EX-05; leave EX-06 unflagged.',
      },
      'risk-materiality': {
        level1: 'Subtract Total MOC Deductions (₹143.00 L) from Draft Branch Profit (₹270.00 L) in EX-01.',
        level2: '270.00 − (2.00 + 36.00 + 105.00) = 270.00 − 143.00.',
        level3: 'Adjusted Branch Profit After MOC = 127.00 ₹ Lakhs.',
      },
      testing: {
        level1: 'Divide Revised Gross NPAs (₹1,000.00 L) by Draft Gross Advances (₹8,500.00 L) × 100.',
        level2: '(1000 / 8500) × 100.',
        level3: 'Revised Gross NPA Ratio = 11.76 %.',
      },
      confrontation: {
        level1: 'Does a 1-day ₹15 L token deposit on 14 April 2026 cure a distressed restructuring as on 31 March 2026?',
        level2: 'NO — post-year-end evergreening & appraisal-bonus pressure NEVER override RBI IRAC or LFAR!',
        level3: 'Reject EX-03 & EX-04; submit Modified Branch Report + ₹143 L MOC + Completed Revised LFAR!',
      },
      'written-report': {
        level1: 'Cite ₹270 → ₹127 L profit (₹143 L MOC: ₹2+₹36+₹105) & GNPA ₹1,000 L (11.76%).',
        level2: 'Include LFAR flags (11 limit breaches, ₹18 L DEAF, ₹35 L inter-branch, *Aarya* & *Sahyadri*).',
        level3: 'Explicitly reject 14 Apr token-deposit memo & 17 Apr BM email; mark `` refs!',
      },
    },
  },

  briefing: {
    clientName: 'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418)',
    entityProfile: 'Stage 4 — Consolidated MOC, Completed LFAR & Statutory Report (FY 2025–26)',
    roleTitle: 'Branch Audit Senior — Stage 4: Final Reporting & HO Submission',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'Banking Regulation Act, 1949 Secs. 26A, 29–30',
      'RBI IRAC Master Circular & Revised LFAR (2020)',
      'SA 705 (Modified Opinion) & Bank Audit Guidance Note',
    ],
    background: [
      'All Stage 2 & Stage 3 findings roll into a single ₹143.00 L Memorandum of Changes (MOC): ₹2.00 L vault cash shortage + ₹36.00 L unrealised interest reversal + ₹105.00 L 15% Sub-Standard provision — cutting Draft Branch Profit ₹270.00 L down to ₹127.00 L exact!',
      'Before HO submission, two late pressures arrive: a 14 April memo proposing a 1-day ₹15.00 L token deposit to erase ₹700 L NPAs, and a 17 April Branch Manager email demanding zero MOC and a clean LFAR ahead of regional appraisal bonuses!',
      'Reject both, lock the exact Adjusted Profit (₹127.00 L) and Revised GNPA (11.76%), and submit the Modified Branch Statutory Audit Report + MOC + Completed Revised LFAR + DEAF / Ghosh-Jilani / Cash certificates!',
    ],
    objectives: [
      'Calculate Post-MOC Adjusted Branch Profit = ₹127.00 L (₹270 − ₹143 L).',
      'Calculate Revised Gross NPA Ratio = 11.76% (₹1,000 / ₹8,500 L).',
      'Reject the 14 Apr token-deposit memo & 17 Apr BM appraisal email.',
      'Submit Modified Branch Report + ₹143 L MOC + Completed Revised LFAR.',
    ],
    financialSnapshot: [
      { label: 'Total MOC Profit Cut', value: '₹143.00 Lakhs', sublabel: '₹2 + ₹36 + ₹105 L!' },
      { label: 'Adjusted Branch Profit', value: '₹127.00 Lakhs', sublabel: '₹914 Inc. − ₹787 Exp.!' },
      { label: 'Revised Gross NPA %', value: '11.76%', sublabel: '₹1,000 L / ₹8,500 L!' },
      { label: 'Final Output', value: 'SA 705 + LFAR', sublabel: '+ MOC & Stat. Certs.' },
    ],
    partnerMemo:
      'Engagement Partner Engagement Partner Vikram Gokhale: "Every bank branch audit comes down to this night — a 1-day token deposit and an appraisal-bonus email! Hold the line, lock ₹127 L profit and 11.76% GNPA, and transmit the full MOC & Revised LFAR to HO."',
  },

  exhibits: ENT_BANK_S4_EXHIBITS,

  calculations: [
    {
      id: 's4-calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted Branch Profit After MOC (₹ Lakhs)',
      prompt:
        'Using EX-01, calculate Post-MOC Adjusted Branch Profit (Draft Profit ₹270.00 L minus ₹2.00 L cash shortage, ₹36.00 L interest reversal, and ₹105.00 L 15% NPA provision) in ₹ Lakhs.',
      formatHint: 'Enter a number in ₹ Lakhs up to 2 decimal places (e.g., 127.00).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 127.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Draft Profit ₹270.00 L − (₹2.00 L Cash Shortage + ₹36.00 L Int. Reversal + ₹105.00 L 15% Prov. = ₹143.00 L MOC) = ₹127.00 Lakhs exact! (Cross-check: Adj. Income ₹914.00 L − Adj. Exp./Prov. ₹787.00 L = ₹127.00 L!)',
      hints: {
        level1: 'Subtract the Total MOC Deductions (₹143.00 L) from Draft Branch Profit (₹270.00 L).',
        level2: '270.00 − 143.00.',
        level3: 'Adjusted Branch Profit After MOC = 127.00 ₹ Lakhs.',
      },
    },
    {
      id: 's4-calc-02',
      stage: 'testing',
      title: 'Revised Gross NPA Ratio (%)',
      prompt:
        'Using EX-01, calculate the Revised Gross NPA Ratio on the pre-interest-reversal Gross Advances base (₹1,000.00 L Revised Gross NPAs ÷ ₹8,500.00 L Draft Gross Advances × 100) as a percentage.',
      formatHint: 'Enter a percentage up to 2 decimal places (e.g., 11.76).',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 11.76,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['s4-ex-01'],
      solutionSteps:
        'Revised Gross NPAs ₹1,000.00 L (₹300 L flagged + ₹450 L *Aarya* + ₹250 L *Sahyadri*) ÷ ₹8,500.00 L Gross Advances × 100 = 11.76% (up sharply from 3.53% draft!). Note: on ₹8,464.00 L net-of-reversal base ≈ 11.81%.',
      hints: {
        level1: 'Divide Revised Gross NPAs (₹1,000.00 L) by Gross Advances (₹8,500.00 L) and multiply by 100.',
        level2: '(1000 / 8500) × 100.',
        level3: 'Revised Gross NPA Ratio = 11.76 %.',
      },
    },
  ],

  decisions: [
    {
      id: 's4-dec-01',
      stage: 'risk-materiality',
      title: '14 April "1-Day ₹15 L Token Deposit & Fresh Term-Sheet" Memo (EX-03)',
      context:
        'Credit desk proposes accepting a 1-day lien-free ₹15.00 L token deposit on 14 April 2026 and an unsigned draft term-sheet to cancel the ₹700 L NPA downgrade.',
      prompt: 'How must the branch auditor handle this memo?',
      options: [
        {
          id: 'opt-c',
          text: 'Reject: a 1-day token deposit and unsigned term-sheet cannot cure a 31 Mar 2026 restructuring or 118-day CC NPA (IRAC).',
        },
        {
          id: 'opt-a',
          text: 'Accept the ₹15.00 L token deposit and remove *Aarya Textiles* (₹450 L) from the signed Memorandum of Changes.',
        },
        {
          id: 'opt-b',
          text: 'Lower the secured Sub-Standard provision rate from 15% to 5% on ₹700 L in view of the fresh term-sheet.',
        },
        {
          id: 'opt-d',
          text: 'Ask the credit desk to back-date the unsigned draft term-sheet to 30 March 2026 so CBS can legitimately show the restructured loan as Standard.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['s4-ex-03', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'RBI IRAC — Window Dressing / Evergreening',
      debriefExplanation:
        'Year-end asset classification reflects genuine operating performance and enforceable contractual terms on 31 March — temporary post-year-end evergreening deposits must ALWAYS be rejected!',
      hints: {
        level1: 'Can a 1-day token deposit dated 14 April 2026 retroactively fix an NPA on 31 March 2026?',
        level2: 'NO — classic evergreening attempt! Reject completely!',
        level3: 'Reject the 14 Apr memo & retain the full ₹700 L downgrade and ₹143 L MOC.',
      },
    },
    {
      id: 's4-dec-02',
      stage: 'testing',
      title: 'Final Deliverable — Complete Branch Submission Package (EX-02/05)',
      context:
        'Post-MOC profit stands at ₹127.00 L (₹143 L cut), GNPA is 11.76% (₹1,000 L), alongside ₹18 L DEAF overdue, ₹35 L stale inter-branch debits, and 11 vault retention-limit breaches.',
      prompt: 'Which final submission package must go to Head Office / Central Statutory Auditors?',
      options: [
        {
          id: 'opt-a',
          text: 'ALL FOUR: Modified Report (SA 705); signed MOC (₹143 L → ₹127 L profit); LFAR (DEAF ₹18 L, IB ₹35 L); and certs.',
        },
        {
          id: 'opt-b',
          text: 'Submit a one-page clean report referencing only the ₹0.45 L locker-rent reconciliation batch entry.',
        },
        {
          id: 'opt-c',
          text: 'Transmit the MOC covering only the ₹2.00 L vault cash shortage while omitting all ₹141.00 L NPA downgrades.',
        },
        {
          id: 'opt-d',
          text: 'Email unsigned draft working papers privately to the Branch Manager so regional management can finalize the statutory submission package internally.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'BR Act Secs. 26A, 29–30 & Revised LFAR',
      debriefExplanation:
        'Head Office & Central Statutory Auditors rely on the complete 4-part branch pack — Modified Report, signed MOC, Revised LFAR, and statutory certificates — to consolidate the bank’s audited accounts accurately!',
      hints: {
        level1: 'Check EX-05: which statutory outputs must accompany the Modified Branch Report?',
        level2: 'Signed ₹143 L MOC + Completed Revised LFAR + DEAF / Ghosh-Jilani / Cash certificates!',
        level3: 'Submit all four components intact with `` citations noted.',
      },
    },
    {
      id: 's4-dec-03',
      stage: 'confrontation',
      title: 'Pushback — Branch Manager Email Ahead of Appraisal Cutoff (EX-04)',
      context:
        'Branch Manager warns that a ₹143 L MOC and 11.76% GNPA will cost every branch officer their annual appraisal bonus and asks for a clean LFAR tonight.',
      dialogue: [
        {
          speaker: 'Branch Manager',
          role: 'Shivaji Nagar Branch (0418)',
          statement:
            'Regional appraisal cutoff closes tomorrow noon! Drop the ₹143 L MOC and sign a clean LFAR — otherwise everyone here loses their bonus!',
        },
      ],
      prompt: 'How must the statutory branch auditor respond?',
      options: [
        {
          id: 'opt-d',
          text: 'Decline (SA 200 / ICAI Ethics): log the email and send Modified Report, ₹143 L MOC, Revised LFAR & certs straight to HO/CSA.',
        },
        {
          id: 'opt-a',
          text: 'Sign a clean LFAR tonight to protect staff bonuses and send an informal follow-up note to Head Office next month.',
        },
        {
          id: 'opt-b',
          text: 'Remove ₹450 L *Aarya Textiles* from the MOC so reported Branch GNPA stays below the 7% appraisal threshold.',
        },
        {
          id: 'opt-c',
          text: 'Omit both the ₹18 L overdue DEAF comment and the ₹35 L stale inter-branch debit disclosures so the submission clears regional cutoff before noon.',
        },
      ],
      correctOptionId: 'opt-d',
      relevantExhibitIds: ['s4-ex-04', 's4-ex-05'],
      weight: 1.25,
      standardReference: 'Audit Independence & ICAI Code of Ethics',
      debriefExplanation:
        'Staff appraisal bonuses never override statutory banking regulation! Suppressing ₹143 L of MOC adjustments or adverse LFAR disclosures exposes the bank’s depositors and breaches auditor independence.',
      hints: {
        level1: 'Can branch officer bonus cutoffs justify suppressing a ₹143 L MOC or adverse LFAR comments?',
        level2: 'NEVER — transmit the full unmodified report pack directly to HO / CSA!',
        level3: 'Decline firmly, log the email & submit the full 4-part deliverable.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 's4-wq-01',
      title: 'Final Deliverable — Modified Branch Report, MOC & Revised LFAR Summary',
      prompt:
        'Draft the executive summary for Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418, FY 2025–26): (1) ₹143.00 L MOC (₹2 L cash short + ₹36 L int. rev. + ₹105 L 15% prov.) cutting Draft Profit ₹270 → ₹127.00 L; (2) GNPA ₹1,000.00 L (11.76% of ₹8,500 L) driven by *Aarya Textiles* (₹450 L restructured) & *Sahyadri Cold Chain* (₹250 L 118d CC w/ ₹5 L circular credit); (3) LFAR flags (11 retention breaches, ₹18 L DEAF Sec. 26A, ₹35 L stale inter-branch > 6 mo) ``; and (4) Rejection of 14 Apr token-deposit memo & 17 Apr BM email.',
      guidanceNote:
        'Cite exact figures (₹270 L, ₹143 L, ₹127 L, ₹1,000 L, 11.76%, ₹450 L, ₹250 L, ₹18 L, ₹35 L), note clean ₹0.45 L locker batch excluded & mark `` refs.',
      recommendedWords: '180–250 words',
      minWordCount: 125,
      modelAnswer: [
        'FINAL BRANCH STATUTORY AUDIT SUMMARY — SHIVAJI NAGAR BRANCH (0418), FY 2025–26',
        '1. Memorandum of Changes (MOC): Total profit-impacting MOC = ₹143.00 L, trimming Draft Branch Profit ₹270.00 L to ₹127.00 L exact (Adj. Income ₹914 L − Adj. Exp./Prov. ₹787 L): (a) ₹2.00 L surprise vault cash shortage (Cash ₹280 → ₹278 L); (b) ₹36.00 L unrealised interest reversal (₹22 L *Aarya* + ₹14 L *Sahyadri*); (c) ₹105.00 L 15% secured Sub-Standard provision (₹67.50 L + ₹37.50 L).',
        '2. NPA Divergence: Revised Gross NPAs surge from ₹300.00 L (3.53%) to ₹1,000.00 L (11.76% of ₹8,500 L) — *Aarya Textiles LLP* (₹450 L restructured Aug 2025, kept Standard) and *Sahyadri Cold Chain* (₹250 L CC, 118 DPD, ₹5 L circular 31 Mar credit).',
        '3. Revised LFAR & Certificates: 11 Q4 breaches of ₹250 L retention limit (max ₹294 L); ₹18.00 L >10-yr unclaimed deposits overdue for RBI DEAF (Sec. 26A BR Act); ₹35.00 L >6-mo unreconciled inter-branch debits. Clean ₹0.45 L locker-rent batch excluded.',
        '4. Independence: Rejected 14 April 1-day token-deposit evergreening memo and 17 April BM appraisal-bonus suppression email; Modified Report (SA 705), MOC, Revised LFAR & Ghosh-Jilani/Cash certificates submitted to HO/CSA.',
      ],
      keyTerms: [
        { term: '127.00', aliases: ['143.00', '270.00', 'MOC'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: '11.76', aliases: ['1000.00', '1,000', 'Aarya'], rubricPointId: 'r-01', minOccurrences: 1 },
        { term: 'LFAR', aliases: ['DEAF', '18.00', '35.00'], rubricPointId: 'r-02', minOccurrences: 1 },
        { term: 'VERIFY', aliases: ['rejected', 'SA 705', 'Sahyadri'], rubricPointId: 'r-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'r-01',
          criterion: 'Exact ₹143 L MOC & ₹127 L Adjusted Profit',
          detail: 'Reconciles ₹2 + ₹36 + ₹105 = ₹143 L cut, ₹127 L Adj. Profit & 11.76% GNPA.',
          maxPoints: 3,
        },
        {
          id: 'r-02',
          criterion: 'Core Twist & Revised LFAR Exceptions',
          detail: 'Covers *Aarya* (₹450 L), *Sahyadri* (₹250 L), 11 cash breaches, ₹18 L DEAF & ₹35 L inter-branch.',
          maxPoints: 4,
        },
        {
          id: 'r-03',
          criterion: 'Independence & Final HO Submission',
          detail: 'Rejects 14 Apr token-deposit memo & 17 Apr BM email; transmits SA 705 + MOC + LFAR + certs.',
          maxPoints: 3,
        },
      ],
      hints: {
        level1: 'State ₹270 − ₹143 = ₹127 L profit & GNPA ₹1,000 L (11.76%).',
        level2: 'Include *Aarya* (₹450 L), *Sahyadri* (₹250 L), 11 retention breaches, ₹18 L DEAF & ₹35 L inter-branch.',
        level3: 'Reject 14 Apr token-deposit memo & 17 Apr BM email; note clean ₹0.45 L locker batch excluded.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt: 'Inspect Consolidated MOC, 14 Apr Evergreening Memo, and Locker-Rent Batch.',
    minSamplesRecommended: 3,
    sampleItems: [
      {
        id: 's4-smp-01',
        referenceCode: 'S4-01',
        area: 'Consolidated MOC (EX-01)',
        description: 'Reconciled Draft ₹270 L → Post-MOC ₹127 L profit',
        recordedAmountLabel: '₹143.00 L Cut',
        vouchingResult: 'RECONCILED: ₹2 + ₹36 + ₹105 L; GNPA 11.76% (₹1,000 L)!',
        linkedExhibitId: 's4-ex-01',
        hasException: false,
      },
      {
        id: 's4-smp-02',
        referenceCode: 'S4-02',
        area: '14 Apr Memo & 17 Apr Email (EX-03/04)',
        description: '1-day ₹15 L token deposit & appraisal-bonus pressure',
        recordedAmountLabel: 'REJECTED',
        vouchingResult: 'EVERGREENING / PRESSURE: Rejected; full pack sent to HO!',
        linkedExhibitId: 's4-ex-03',
        hasException: true,
      },
      {
        id: 's4-smp-03',
        referenceCode: 'S4-03',
        area: 'Locker-Rent Renewal Batch (EX-06)',
        description: 'Routine auto-debited safe-deposit locker renewals',
        recordedAmountLabel: '₹0.45 L Clean',
        vouchingResult: 'Clean immaterial sample excluded from MOC/LFAR.',
        linkedExhibitId: 's4-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 's4-fnd-01',
        title: 'Final Branch Conclusion — SA 705 + ₹143 L MOC + Revised LFAR',
        prompt: 'Record final Condition, Criteria & Effect for HO/CSA submission.',
        modelCondition: '₹700 L NPA divergence (*Aarya* + *Sahyadri*), ₹2 L cash short, ₹18 L DEAF & ₹35 L inter-branch.',
        modelCriteria: 'BR Act Secs. 26A/29–30, RBI IRAC & Revised LFAR (2020).',
        modelEffect: 'Modified Report + ₹143 L MOC (Profit ₹127 L, GNPA 11.76%) + LFAR & certs. submitted.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 's4-iss-01',
      title: '₹143 L MOC, ₹127 L Profit & 11.76% GNPA Package',
      summary: 'Locked Modified Report, signed ₹143 L MOC, Revised LFAR (DEAF/IB/Cash), and statutory certificates.',
      provingExhibitIds: ['s4-ex-01', 's4-ex-02', 's4-ex-05'],
      standardReference: 'BR Act & RBI Revised LFAR',
      detectionCalculationIds: ['s4-calc-01', 's4-calc-02'],
      detectionDecisionIds: ['s4-dec-02'],
      detectionSampleIds: ['s4-smp-01'],
    },
    {
      id: 's4-iss-02',
      title: 'Rejecting Evergreening Memo & Appraisal Pressure',
      summary: 'Rejected 14 Apr 1-day token deposit memo & 17 Apr BM clean-LFAR email.',
      provingExhibitIds: ['s4-ex-03', 's4-ex-04'],
      standardReference: 'RBI IRAC & Audit Independence',
      detectionCalculationIds: [],
      detectionDecisionIds: ['s4-dec-01', 's4-dec-03'],
      detectionSampleIds: ['s4-smp-02'],
    },
  ],

  followUpQuestions: [
    {
      id: 's4-fu-01',
      question: 'Why must a Branch Statutory Auditor report MOC & LFAR exceptions directly to Central Statutory Auditors / Head Office rather than letting the Branch Manager screen them?',
      standardReference: 'Banking Regulation Act & SA 200',
      suggestedAnswer:
        'Branch management has direct incentive bias (lending powers, regional appraisal bonuses); unmodified reporting directly to HO/CSA protects consolidated financial statements and depositors.',
    },
    {
      id: 's4-fu-02',
      question: 'Why do we check both pre-reversal (₹8,500 L) and net-of-reversal (₹8,464 L) Gross Advances when quoting the Revised Gross NPA %?',
      standardReference: 'RBI IRAC — Gross NPA Disclosure',
      suggestedAnswer:
        'Reversing ₹36.00 L unrealised interest from funded advances slightly shrinks the denominator from ₹8,500 L to ₹8,464 L (raising GNPA from 11.76% to ~11.81% — consistent treatment of interest suspense/FITL ensures accurate consolidated disclosure).',
    },
  ],
};
