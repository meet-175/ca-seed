import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_ETHICS_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Permitted Voluntary Liquidator Fee on Sahyadri Plastics (SIT-01)',
    prompt:
      'Using EX-01 and EX-03 (EL-SP-LIQ), compute the total fee billed by Engagement Partner Tarun Mehta as Voluntary Liquidator of Sahyadri Plastics Pvt. Ltd. at 1.50% of ₹200.00 Lakhs realised asset proceeds.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 3.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 3.0,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03'],
    solutionSteps:
      'EL-SP-LIQ (EX-03) sets Voluntary Liquidator compensation at 1.50% of gross liquidation proceeds realised (₹200.00 Lakhs): 1.50% × ₹200.00 L = ₹3.00 Lakhs, matching EX-01 Fee Ledger. Under Regulation 192 Proviso, percentage fees for a Receiver or Liquidator are exempt from First Schedule Part I Clause (10).',
    hints: {
      level1: 'Multiply the liquidator percentage rate in EX-03 EL-SP-LIQ by total proceeds realised (₹200.00 L).',
      level2: 'Permitted Liquidator Fee = 1.50% × ₹200.00 Lakhs (cross-check EX-01 SIT-01).',
      level3: '0.015 × 200.00 = ₹3.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Single-Group Fee Concentration Percentage — Konkan Infra Group (SIT-08)',
    prompt:
      'From EX-01 and EX-03 (EL-KI-ALL), compute Konkan Infra Holdings Group’s combined billing (Audit ₹14 L + Tax ₹4 L + Valuation/Advisory ₹54 L = ₹72.00 L) as a percentage of total FY 2025–26 practice gross fees (₹160.00 L).',
    formatHint: 'Enter percentage up to 2 decimal places (e.g., 45.00).',
    unitLabel: '%',
    suffix: '%',
    expectedValue: 45.0,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    solutionSteps:
      'Konkan Infra Group Total Fees = ₹14.00 L + ₹4.00 L + ₹54.00 L = ₹72.00 Lakhs. Divided by Total Practice Revenue ₹160.00 Lakhs: (72.00 / 160.00) × 100 = 45.00% (exceeding the 40% Council Guideline cap by 5.00% / ₹8.00 L).',
    hints: {
      level1: 'Verify Konkan Infra Group’s total fee and the firm’s total annual billing at the bottom of EX-01.',
      level2: 'Concentration % = (Konkan Infra Fee ₹72.00 L ÷ Total Firm Fees ₹160.00 L) × 100.',
      level3: '(72 ÷ 160) × 100 = 45.00%.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Total Practice Fees Across All Six Misconduct Engagements (SIT-02, 03, 05, 06, 07, 08)',
    prompt:
      'Exclude the two permitted engagements (SIT-01 Sahyadri Liquidator ₹3.00 L & SIT-04 Narmada Pull-Website ₹6.00 L) and clean SME retainers (₹35.00 L) from EX-01 Total Revenue (₹160.00 L) to calculate total billing across the six misconduct engagements.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 116.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 116.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
    solutionSteps:
      'Misconduct Engagements in EX-01: SIT-02 Vindhya Ceramics (₹15.00 L) + SIT-03 Malwa Forge (₹8.00 L) + SIT-05 Tejas Logistics (₹5.00 L) + SIT-06 Kaveri FinServe (₹12.00 L) + SIT-07 Suryavanshi Exports (₹4.00 L) + SIT-08 Konkan Infra Group (₹72.00 L) = ₹116.00 Lakhs (Check: ₹160.00 L total − ₹44.00 L clean/permitted = ₹116.00 L).',
    hints: {
      level1: 'First confirm which two numbered situations (SIT-01 and SIT-04) are PERMITTED rather than misconduct.',
      level2: 'Sum SIT-02 (15) + SIT-03 (8) + SIT-05 (5) + SIT-06 (12) + SIT-07 (4) + SIT-08 (72), OR subtract ₹44.00 L clean/permitted from ₹160.00 L.',
      level3: '15 + 8 + 5 + 12 + 4 + 72 = ₹116.00 Lakhs.',
    },
  },
];

export const GAP_ETHICS_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Solving the Permitted vs Prohibited Twist Across EX-01, EX-03 & EX-04',
    context:
      'Review EX-01 Fee Ledger entries for SIT-01 (Sahyadri ₹3.00 L), SIT-02 (Vindhya ₹9 L + ₹6 L), and SIT-04 (Narmada ₹6.00 L) against Engagement Letters (EX-03) and Website Text (EX-04).',
    prompt:
      'Which verdict correctly identifies the hidden twist separating permitted acts from misconduct?',
    options: [
      {
        id: 'opt-c',
        text: 'SIT-01 (Liquidator fee) is PERMITTED u/ Reg. 192 Proviso & SIT-04 (Pull site) u/ Cl. 6/7; SIT-02 is prohibited Internal Audit (Sec. 144 / Second Sch. Pt II Cl. 1).',
      },
      {
        id: 'opt-a',
        text: 'SIT-01 (Sahyadri ₹3.00 L) is automatic misconduct under First Schedule Part I Clause (10) because no Chartered Accountant may ever charge percentage fees in any role, whereas SIT-02 is permitted if separate engagement letters exist.',
      },
      {
        id: 'opt-b',
        text: 'SIT-04 (Narmada Pull-Model website) violates Clause (7) because listing partner FCA qualifications online is prohibited publicity, whereas SIT-01 and SIT-02 are both clean commercial contracts.',
      },
      {
        id: 'opt-d',
        text: 'All three situations (SIT-01, SIT-02, and SIT-04) constitute Second Schedule misconduct because liquidator roles, internal audit reviews, and firm websites all compromise independence equally.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'First Sch. Pt I Cl. (6),(7),(10), Reg. 192 Proviso & Sec. 144 / Second Sch. Pt II Cl. (1)',
    debriefExplanation:
      'EX-01 + EX-03 prove both halves of the hidden twist: (1) Although EX-01 labels SIT-01 "1.5% Contingent Billing", EL-SP-LIQ (EX-03) proves CA Mehta acted strictly as Voluntary Liquidator—expressly exempt under Regulation 192 Proviso—so SIT-01 is NOT misconduct; (2) Similarly, SIT-04’s sober Pull-Model website (EX-04 Sec 1) follows ICAI Website Guidelines; (3) Conversely, SIT-02 looks clean as "Process Review" in EX-01, yet EL-VC-IA (EX-03) reveals active Internal Audit for statutory audit client Vindhya Ceramics, violating Sec. 144 / Second Schedule Part II Clause (1).',
    hints: {
      level1: 'Check EX-03 for the exact legal roles behind SIT-01 ("Voluntary Liquidator") and SIT-02 ("Process Review = Internal Audit").',
      level2: 'Check EX-06 for Regulation 192 Proviso exemptions on percentage fees and Section 144 bars on Internal Audit.',
      level3: 'Select SIT-01 & SIT-04 = Permitted; SIT-02 = Misconduct under Sec. 144 / Second Schedule Part II Clause (1).',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Mapping First Schedule (Board of Discipline) vs Second Schedule (Disciplinary Committee)',
    context:
      'Using EX-01, EX-02, EX-03, EX-04, and EX-06, classify SIT-03 (Malwa Forge), SIT-05 (Tejas Logistics), SIT-06 (Kaveri FinServe), SIT-07 (Suryavanshi Exports), and SIT-08 (Konkan Infra) into the right Schedules and forums.',
    prompt:
      'Which Schedule, Clause, and disciplinary-forum classification is accurate across all five remaining breaches?',
    options: [
      {
        id: 'opt-b',
        text: 'First Sch. Pt I (BoD): SIT-03 Cl. (8), SIT-05 Cl. (6)&(7). Second Sch. (DC): SIT-06 Pt II Cl. (1)/Sec. 141(3)(d)(ii), SIT-07 Pt I Cl. (2)&(7), SIT-08 Pt II Cl. (1) (45%>40%).',
      },
      {
        id: 'opt-a',
        text: 'First Schedule Pt I (Board of Discipline): SIT-06 car loan & SIT-07 uncertified report; Second Schedule (Disciplinary Committee): SIT-03 Clause (8) WhatsApp notice & SIT-05 website banner.',
      },
      {
        id: 'opt-d',
        text: 'Because all five engagements earned positive audit fees for the firm, every breach sits inside First Schedule Part I with maximum penalty capped at ₹1,00,000 across all cases regardless of severity.',
      },
      {
        id: 'opt-c',
        text: 'SIT-07 is excused under Second Schedule Clause (2) because the client’s CFO sent a signed Excel sheet, while SIT-08 (45.00% fee share) is exempt unless a single group exceeds 75% of firm billing.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'CA Act 1949 First & Second Schedules, Sec. 21A/21B & Council Guidelines',
    debriefExplanation:
      'Correct forum triage is vital at CA Inter: First Schedule Part I breaches—Clause (8) positive delivery failure (SIT-03) and Clauses (6)&(7) solicitation/advertising (SIT-05)—go to the Board of Discipline (reprimand, fine up to ₹1 L, removal up to 3 months). Second Schedule breaches—Pt II Cl. (1) ₹6.50 L > ₹5 L loan & Sec. 141(3)(d)(ii) (SIT-06), Pt I Cl. (2)&(7) certifying without examination & gross negligence (SIT-07), and Pt II Cl. (1) 45% > 40% fee dependence (SIT-08)—go to the Disciplinary Committee (reprimand, fine up to ₹5 L, permanent/fixed removal).',
    hints: {
      level1: 'Verify in EX-06 which clauses fall under First Schedule Part I (Clauses 6, 7, 8, 10) vs Second Schedule (Part I Cl. 2, 7 & Part II Cl. 1).',
      level2: 'Remember: Board of Discipline hears First Schedule matters; Disciplinary Committee hears Second Schedule matters.',
      level3: 'Match SIT-03 & SIT-05 to First Schedule (Board of Discipline) and SIT-06, SIT-07 & SIT-08 to Second Schedule (Disciplinary Committee).',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Partner Pushback 1 — CA Kulkarni Defends ₹6.50 L Audit-Client Loan & Unconfirmed WhatsApp',
    context:
      'In EX-05, Managing Partner Engagement Partner Rohan Kulkarni demands dismissing SIT-06 because his ₹6.50 L car loan bears market 9.25% interest with zero default, and dismissing SIT-03 because calling + sending an unconfirmed WhatsApp satisfies Clause (8).',
    dialogue: [
      {
        speaker: 'Engagement Partner Rohan Kulkarni',
        role: 'Managing Partner',
        statement:
          'My ₹6.50 L car loan from Kaveri FinServe is at normal 9.25% market rates with no overdue EMI! And Sneha called Joshi & Co. plus sent a WhatsApp for Malwa Forge—drop both charges.',
      },
    ],
    prompt: 'How must the Peer Reviewer rule on CA Kulkarni’s two defenses?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject both: loan >₹5 L breaches Sec. 141(3)(d)(ii) & Second Sch. Pt II Cl. (1) even at market rates; First Sch. Pt I Cl. (8) needs positive delivery proof, not WhatsApp.',
      },
      {
        id: 'opt-a',
        text: 'Drop SIT-06 because Sec. 141(3)(d)(ii) permits partner loans up to ₹25.00 Lakhs from NBFC audit clients when taken at standard commercial interest rates and repaid without default.',
      },
      {
        id: 'opt-b',
        text: 'Drop SIT-03 because an unanswered phone call followed by an unread WhatsApp message shifts burden of proof onto the outgoing auditor under Clause (8) of First Schedule Part I.',
      },
      {
        id: 'opt-c',
        text: 'Reclassify both SIT-06 and SIT-03 as minor First Schedule admonitions requiring only a firm-level warning with zero statutory disqualification or Board of Discipline referral.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-02', 'ex-05', 'ex-06'],
    weight: 1,
    standardReference: 'First Sch. Pt I Cl. (8), Second Sch. Pt II Cl. (1) & Sec. 141(3)(d)(ii)',
    debriefExplanation:
      'Neither commercial loan terms nor informal messaging saves a statutory independence/communication rule: (1) ₹6.50 L exceeds the ₹5.00 L limit (both Sec. 141(3)(d)(ii) Companies Act and ICAI’s updated 2026 indebtedness threshold), disqualifying the auditor regardless of 9.25% market interest; (2) ICAI Council Guidelines on Clause (8) strictly require verifiable positive evidence of written delivery (such as RPAD or confirmed email acknowledgment)—leaving SIT-03 and SIT-06 both sustained as misconduct.',
    hints: {
      level1: 'Test CA Kulkarni’s ₹6.50 L loan against EX-06’s ₹5.00 L threshold and test his WhatsApp against Clause (8) delivery rules.',
      level2: 'Does commercial market interest exempt a ₹6.50 L audit-client loan? Does an unconfirmed WhatsApp count as positive proof of delivery?',
      level3: 'Reject both excuses and uphold Second Sch. Pt II Cl. (1) on SIT-06 and First Sch. Pt I Cl. (8) on SIT-03.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Partner Pushback 2 — CA Mehta Defends Excel Reliance, Dual Letters & Queries Liquidator Fee',
    context:
      'In EX-05, Partner Engagement Partner Tarun Mehta argues CFO Excel reliance excuses SIT-07, separate engagement letters excuse Vindhya Internal Audit (SIT-02), and questions charging his ₹3.00 L Sahyadri Liquidator fee (SIT-01).',
    dialogue: [
      {
        speaker: 'Engagement Partner Tarun Mehta',
        role: 'Audit & Advisory Partner',
        statement:
          'Suryavanshi’s CFO sent a signed Excel sheet (SIT-07), and Vindhya’s Internal Audit had its own separate engagement letter and team (SIT-02)! Plus check Reg. 192 before touching my ₹3.00 L Liquidator fee (SIT-01).',
      },
    ],
    prompt: 'What is the accurate reviewer ruling across CA Mehta’s three arguments (SIT-07, SIT-02 & SIT-01)?',
    options: [
      {
        id: 'opt-a',
        text: 'Uphold SIT-07 (Second Sch. Pt I Cl. 2&7, Excel only) & SIT-02 (Sec. 144 / Second Sch. Pt II Cl. 1, separate letters fail); clear SIT-01 u/ Reg. 192 Proviso.',
      },
      {
        id: 'opt-b',
        text: 'Dismiss all three charges because CFO representations eliminate examination duties under Clause (2) and Chinese-walled teams bypass Section 144 bans on concurrent internal audits.',
      },
      {
        id: 'opt-c',
        text: 'Uphold misconduct across all three situations (SIT-01, SIT-02, and SIT-07) because percentage remuneration as a Company Liquidator is also barred under Clause (10) of First Schedule.',
      },
      {
        id: 'opt-d',
        text: 'Clear SIT-02 Vindhya Internal Audit because Section 144 prohibits only bookkeeping services while allowing quarterly Internal Audit by the statutory auditor under a separate letter.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-05', 'ex-06'],
    weight: 1,
    standardReference: 'Second Sch. Pt I Cl. (2)&(7), Sec. 144, Second Sch. Pt II Cl. (1) & Reg. 192',
    debriefExplanation:
      'CA Mehta is dead wrong on two engagements and right on one: (1) Under Second Schedule Part I Clauses (2) & (7), signing a turnover/net worth certificate solely from a CFO’s WhatsApp Excel without examining underlying books, GST filings, or shipping bills is classic certification without examination and gross negligence; (2) Section 144 explicitly forbids a company’s statutory auditor from providing Internal Audit directly or indirectly—separate letters or teams do not cure it (Second Sch. Pt II Cl. 1); (3) Only SIT-01 (Sahyadri Liquidator 1.50% × ₹200 L = ₹3.00 L) is cleared under Regulation 192 Proviso.',
    hints: {
      level1: 'Check EX-06 on all three: Clause (2)&(7) unexamined certification, Section 144 Internal Audit ban, and Reg. 192 Liquidator proviso.',
      level2: 'Which two charges MUST be upheld despite CA Mehta’s excuses, and which one situation (SIT-01) is legally permitted?',
      level3: 'Uphold Second Sch. misconduct on SIT-07 and SIT-02, and clear ONLY SIT-01 under Regulation 192 Proviso.',
    },
  },
];

export const GAP_ETHICS_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect every practice file (SIT-01 to SIT-08) across EX-01 to EX-06 to separate permitted conduct from First & Second Schedule misconduct, then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SIT-01',
      area: 'Sahyadri Plastics (₹3.00 L)',
      description: '1.50% Voluntary Liquidator Fee vs Clause (10) Percentage Ban',
      recordedAmountLabel: '₹3.00 L (1.50% × ₹200 L)',
      vouchingResult:
        'PERMITTED TWIST (NO MISCONDUCT): Though EX-01 calls it "1.5% Contingent Fee", EL-SP-LIQ (EX-03) confirms CA Mehta is statutory Voluntary Liquidator (not auditor)—expressly exempt under Reg. 192 Proviso.',
      linkedExhibitId: 'ex-03',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'SIT-02',
      area: 'Vindhya Ceramics (₹15.00 L)',
      description: 'Statutory Audit (₹9 L) + Concurrent "Process Review" / Internal Audit (₹6 L)',
      recordedAmountLabel: '₹15.00 Lakhs Combined',
      vouchingResult:
        'MISCONDUCT TWIST (SECOND SCH. PT II CL. 1): Looks fine as two fees in EX-01, yet EL-VC-IA proves "Process Review" is prohibited Internal Audit under Sec. 144 & Sec. 141(3)(i)—Disciplinary Committee jurisdiction.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SIT-03',
      area: 'Malwa Forge (₹8.00 L)',
      description: 'Outgoing Auditor Communication Before Statutory Audit Acceptance',
      recordedAmountLabel: '₹8.00 Lakhs Audit Fee',
      vouchingResult:
        'MISCONDUCT (FIRST SCH. PT I CL. 8): EX-02 shows unanswered call + unconfirmed WhatsApp sent before signing EL-MF-AUD—lacks positive proof of written delivery (RPAD/acknowledged receipt); Board of Discipline.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SIT-04',
      area: 'Narmada Agro (₹6.00 L)',
      description: 'Client Onboarding via Sober "Pull-Model" Firm Website',
      recordedAmountLabel: '₹6.00 Lakhs Audit Fee',
      vouchingResult:
        'PERMITTED (NO MISCONDUCT): EX-04 Sec 1 confirms clean Pull-Model site listing strictly firm address, partner qualifications & factual services with zero client logos or push ads—compliant with Clauses (6)&(7).',
      linkedExhibitId: 'ex-04',
      hasException: false,
    },
    {
      id: 'smp-05',
      referenceCode: 'SIT-05',
      area: 'Tejas Logistics (₹5.00 L)',
      description: 'Unsolicited Brochure Email + Press Page Logos & "No. 1" Banner',
      recordedAmountLabel: '₹5.00 Lakhs Tax Audit',
      vouchingResult:
        'MISCONDUCT (FIRST SCH. PT I CL. 6 & 7): EX-02 cold pitch email violates Cl. (6) solicitation; EX-04 Press Page client-logo banner & "No. 1 Guaranteed" claims violate Cl. (7) advertising—Board of Discipline.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SIT-06',
      area: 'Kaveri FinServe (₹12.00 L)',
      description: 'Partner ₹6.50 L Personal Car Loan From Active NBFC Audit Client',
      recordedAmountLabel: '₹6.50 L Loan (> ₹5 L Cap)',
      vouchingResult:
        'MISCONDUCT (SECOND SCH. PT II CL. 1 & SEC. 141(3)(d)(ii)): ₹6.50 L loan exceeds ₹5.00 L limit despite 9.25% market rate—triggers statutory disqualification & Disciplinary Committee.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'SIT-07',
      area: 'Suryavanshi Exports (₹4.00 L)',
      description: 'Signed ₹84.00 Cr Turnover/Net Worth Certificate Solely on CFO Excel',
      recordedAmountLabel: '₹4.00 L Cert Fee · ₹84 Cr Cert',
      vouchingResult:
        'MISCONDUCT (SECOND SCH. PT I CL. 2 & 7): EX-02 admits zero review of books, GST returns, or shipping bills—constitutes certification without examination & gross negligence before Disciplinary Committee.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-08',
      referenceCode: 'SIT-08',
      area: 'Konkan Infra Group (₹72.00 L)',
      description: 'Single-Group Fee Concentration Across Audit, Tax & Advisory',
      recordedAmountLabel: '45.00% (₹72 L / ₹160 L)',
      vouchingResult:
        'MISCONDUCT (SECOND SCH. PT II CL. 1 — CHAPTER IX): 45.00% gross fee share exceeds the 40% Council Guideline cap by ₹8.00 L without permissible exemption—Disciplinary Committee.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: Clearing SIT-01 (Reg. 192) vs Charging SIT-02 (Sec. 144)',
      prompt:
        'Contrast EX-01 and EX-03 to explain why Sahyadri Plastics is permitted while Vindhya Ceramics is misconduct.',
      conditionPlaceholder: 'Cite EX-01 ledger labels vs EX-03 EL-SP-LIQ & EL-VC-IA actual contract roles...',
      criteriaPlaceholder: 'Cite First Sch. Pt I Cl. (10) / Reg. 192 Proviso vs Sec. 144 & Second Sch. Pt II Cl. (1)...',
      effectPlaceholder: 'Clear SIT-01 (₹3.00 L permitted) and charge SIT-02 (₹15.00 L before Disciplinary Committee)...',
      modelCondition:
        'EX-01 labels SIT-01 "1.5% Contingent Fee" (₹3.00 L) while EL-SP-LIQ proves Voluntary Liquidator role; EX-01 labels SIT-02 "Process Review" (₹6 L + ₹9 L) while EL-VC-IA proves concurrent Internal Audit of a statutory audit client.',
      modelCriteria:
        'Reg. 192 Proviso exempts Liquidator asset-realisation percentage fees from First Sch. Pt I Cl. (10), whereas Sec. 144 prohibits Internal Audit by the statutory auditor under Second Sch. Pt II Cl. (1).',
      modelEffect:
        'SIT-01 (₹3.00 L) is cleared as Permitted; SIT-02 (₹15.00 L) is sustained as Second Schedule misconduct (Disciplinary Committee).',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — First Schedule Breaches: SIT-03 Cl. (8) & SIT-05 Cl. (6)/(7) vs Clean SIT-04',
      prompt:
        'Document the outgoing auditor failure (SIT-03) and prohibited publicity/solicitation (SIT-05) versus permitted SIT-04.',
      conditionPlaceholder: 'Cite EX-02 WhatsApp / cold pitch & EX-04 Press banner vs clean Pull-Model site...',
      criteriaPlaceholder: 'Cite First Sch. Pt I Cl. (8), (6), (7) & Board of Discipline penalties...',
      effectPlaceholder: 'Clear SIT-04 (₹6.00 L) and charge SIT-03 & SIT-05 before Board of Discipline...',
      modelCondition:
        'SIT-03 used an unconfirmed WhatsApp without RPAD/delivery proof; SIT-05 sent cold pitch brochures and displayed client logos/"No. 1" claims; SIT-04 used only a sober Pull-Model info site.',
      modelCriteria:
        'First Schedule Part I Clauses (8), (6) & (7) govern delivery confirmation, non-solicitation, and factual Pull-Model publicity under Board of Discipline.',
      modelEffect:
        'Clear SIT-04 (₹6.00 L); sustain First Schedule misconduct on SIT-03 & SIT-05 (reprimand / fine up to ₹1 L / removal up to 3 months).',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Second Schedule Breaches: SIT-06 (Loan), SIT-07 (Negligence) & SIT-08 (45% Fee)',
      prompt:
        'Document the three remaining Second Schedule charges and total ₹116.00 L tainted billing.',
      conditionPlaceholder: 'Cite ₹6.50 L Kaveri loan, ₹84 Cr unexamined cert & 45.00% Konkan Infra share...',
      criteriaPlaceholder: 'Cite Second Sch. Pt I Cl. (2)&(7), Pt II Cl. (1), Sec. 141(3)(d)(ii), 40% cap & Sec. 21B...',
      effectPlaceholder: 'Sustain Disciplinary Committee charges across ₹116.00 L tainted engagements...',
      modelCondition:
        'CA Kulkarni took a ₹6.50 L loan from NBFC client Kaveri FinServe (SIT-06); CA Mehta certified ₹84.00 Cr turnover without book audit (SIT-07); Konkan Infra accounts for 45.00% (₹72 L / ₹160 L) of fees (SIT-08).',
      modelCriteria:
        'Breaches Second Sch. Pt II Cl. (1) (> ₹5 L indebtedness & 40% fee dependence) and Pt I Cl. (2)&(7) (uncertified examination & gross negligence), heard by Disciplinary Committee.',
      modelEffect:
        'Total misconduct-tainted practice billing equals ₹116.00 L (72.5% of ₹160.00 L), risking reprimand, fine up to ₹5 L, or removal from Register.',
    },
  ],
};
