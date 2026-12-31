import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA705_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Aggregate Unadjusted PBT Overstatement (Matters M-01 to M-05)',
    prompt:
      'Using EX-01 (Schedule of Unadjusted Audit Matters), sum the total FY 2025–26 Profit Before Tax overstatement across all material unadjusted matters (M-01 to M-05), excluding the clearly trivial stationery timing item M-06 (< CTT ₹0.40 L).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 108.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 108.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
    solutionSteps:
      'From EX-01: M-01 Seed NRV (₹24.00 L) + M-02 Insolvent Debtors (₹28.00 L) + M-03 Boiler Repairs Capitalised (₹18.00 L) + M-04 Unbooked Q4 Bank Interest (₹22.00 L) + M-05 Accepted GST DRC-07 Order (₹16.00 L) = ₹108.00 Lakhs aggregate unadjusted PBT overstatement (13.50× Overall Materiality of ₹8.00 L). Trivial M-06 (₹0.25 L < CTT ₹0.40 L) is excluded under SA 450.',
    hints: {
      level1: 'Add PBT overstatements for M-01 through M-05 in EX-01, ignoring M-06 (below CTT).',
      level2: 'Aggregate Misstatement = M-01 + M-02 + M-03 + M-04 + M-05.',
      level3: '24.00 + 28.00 + 18.00 + 22.00 + 16.00 = ₹108.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Aggregate Misstatement as Percentage of Draft Profit Before Tax (%)',
    prompt:
      'Express the aggregate unadjusted misstatement (₹108.00 Lakhs) as a percentage of Godavari Agro-Inputs’ Draft Profit Before Tax in EX-02 (₹160.00 Lakhs) to test quantitative pervasiveness.',
    formatHint: 'Enter percentage up to 2 decimal places without the % sign (e.g., 67.50).',
    unitLabel: '%',
    suffix: '%',
    expectedValue: 67.5,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'Aggregate PBT Overstatement (₹108.00 L) ÷ Draft PBT (₹160.00 L from EX-02) × 100 = 67.50% of reported pre-tax profit, spanning five distinct financial statement captions simultaneously (Inventories, Trade Receivables, PPE, Finance Accruals, Provisions).',
    hints: {
      level1: 'Divide the ₹108.00 L aggregate misstatement by Draft PBT in EX-02 and multiply by 100.',
      level2: '% Distortion = (Aggregate Misstatement ÷ Draft PBT) × 100.',
      level3: '(108.00 ÷ 160.00) × 100 = 67.50%.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (If All 5 Matters Recorded)',
    prompt:
      'Deduct the ₹108.00 Lakhs aggregate unadjusted misstatement from Draft PBT in EX-02 (₹160.00 Lakhs) to determine Godavari Agro-Inputs’ Adjusted Profit Before Tax.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 52.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 52.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'Draft PBT (EX-02) = ₹160.00 Lakhs minus Aggregate Unadjusted Misstatements across M-01..M-05 (₹108.00 Lakhs) = ₹52.00 Lakhs Adjusted PBT (reported Draft PBT is overstated to more than 3× true underlying profit!).',
    hints: {
      level1: 'Subtract the ₹108.00 L aggregate misstatement from Draft PBT in EX-02.',
      level2: 'Adjusted PBT = ₹160.00 L − ₹108.00 L.',
      level3: '160.00 − 108.00 = ₹52.00 Lakhs.',
    },
  },
];

export const GAP_SA705_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Triaging the Five Matters by Materiality & Audit Evidence Status',
    context:
      'You reviewed EX-01, EX-02, EX-03, EX-04, and EX-07 before deciding which opinion modification applies under SA 705.',
    prompt:
      'Which triage assessment accurately classifies matters M-01 to M-05, M-06, and Payroll (EX-07)?',
    options: [
      {
        id: 'opt-b',
        text: 'M-01..M-05 (₹16–₹28 L) exceed ₹8 L OM with conclusive evidence (EX-03/04, zero scope limit); M-06 (₹0.25 L < CTT) & EX-07 Payroll need no adjustment.',
      },
      {
        id: 'opt-a',
        text: 'M-03 (₹18.00 L) and M-05 (₹16.00 L) are immaterial below 15% of Draft PBT, leaving only M-01, M-02, and M-04 to evaluate for potential opinion modification.',
      },
      {
        id: 'opt-c',
        text: 'Because dealer insolvency notices (M-02) and April GST payment challans (M-05) occurred in cash post-year-end, they represent inability to obtain evidence (scope limitations) rather than confirmed misstatements.',
      },
      {
        id: 'opt-d',
        text: 'Employee payroll of ₹310.00 L (EX-07) belongs in the SA 705 Basis paragraph simply as the largest P&L expense.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-07'],
    weight: 1,
    standardReference: 'SA 705, SA 450 & SA 320 (Materiality & Evidence Sufficiency)',
    debriefExplanation:
      'Every single one of M-01 through M-05 (₹24 L, ₹28 L, ₹18 L, ₹22 L, ₹16 L) individually exceeds Overall Materiality (₹8.00 L), AND all five have conclusive corroborating audit evidence in EX-03 and EX-04 (physical count/feed sale contract, court insolvency orders, boiler maintenance bills, bank confirmation, and DRC-07 order/challan). Hence there is NO scope limitation. M-06 (₹0.25 L < CTT ₹0.40 L) and Payroll (EX-07, 0 exceptions) are excluded cleanly.',
    hints: {
      level1:
        'Check each matter M-01..M-05 against Overall Materiality (₹8.00 L) and check the Evidence Status column in EX-01 alongside EX-03/EX-04.',
      level2:
        'Verify whether ANY of M-01..M-05 lacks audit evidence, and compare M-06 (₹0.25 L) against CTT (₹0.40 L).',
      level3:
        'Select the option confirming M-01..M-05 all exceed OM ₹8.00 L with full evidence (zero scope limitation), while M-06 and EX-07 Payroll are clean.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Evaluating Aggregate Pervasiveness & Selecting the SA 705 Opinion (EX-01 vs EX-02)',
    context:
      'Management refused all adjustments. The 5 proven misstatements total ₹108.00 Lakhs (67.50% of ₹160.00 L Draft PBT; 13.50× OM), simultaneously distorting Inventories, Trade Receivables, PPE, Finance Accruals, and Provisions.',
    prompt:
      'Which opinion under SA 705 is mandatory when evaluating the combined effect of M-01 to M-05?',
    options: [
      {
        id: 'opt-d',
        text: 'ADVERSE OPINION: in aggregate, ₹108 L (67.50% of PBT) across 5 major Balance Sheet & P&L captions is both material and pervasive.',
      },
      {
        id: 'opt-a',
        text: 'Issue a QUALIFIED OPINION ("except for") listing M-01 to M-05 in Basis for Qualified Opinion because individual errors under ₹30.00 L across separate accounts cannot become pervasive by adding them together.',
      },
      {
        id: 'opt-c',
        text: 'Issue a DISCLAIMER OF OPINION ("we do not express an opinion") because five unadjusted discrepancies across Balance Sheet and P&L captions make it impossible to rely on the trial balance.',
      },
      {
        id: 'opt-b',
        text: 'Issue an UNMODIFIED OPINION paired with a Key Audit Matter (SA 701) and Emphasis of Matter (SA 706) warning that true profit is ₹52 L.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 705 (Adverse Opinion — Material & Pervasive in the Aggregate)',
    debriefExplanation:
      'This is the classic SA 705 aggregate-pervasiveness trap: under SA 705, the auditor evaluates whether uncorrected misstatements "individually OR IN THE AGGREGATE" are pervasive. Combined, M-01 to M-05 distort five separate financial statement elements (assets, liabilities, operating costs, finance costs, tax provisions) and wipe out 67.50% of Draft PBT (₹160.00 L → ₹52.00 L). Because sufficient evidence proves actual pervasive misstatement, an Adverse Opinion is mandatory.',
    hints: {
      level1:
        'Check EX-06 Section 1: does SA 705 test pervasiveness strictly item-by-item, or individually AND in the aggregate?',
      level2:
        'Notice that M-01..M-05 cut across 5 major captions AND wipe out 67.50% of Draft PBT—with full audit evidence obtained (so Disclaimer cannot apply).',
      level3:
        'Select ADVERSE OPINION because the aggregate ₹108.00 L (67.50% of PBT) distortion across 5 accounts is both material and pervasive.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "None Exceeds 18% of PBT Alone, So Limit Yourself to a Qualified Opinion"',
    context:
      'In EX-05, CFO Harshvardhan Pawar insists that because each matter sits inside a separate Note (₹16 L–₹28 L), none is pervasive alone, demanding a Qualified Opinion instead of an Adverse Opinion.',
    dialogue: [
      {
        speaker: 'Harshvardhan Pawar',
        role: 'Chief Financial Officer',
        statement:
          'M-01 to M-05 sit in five totally separate Notes and each is only 10% to 17.5% of PBT. You cannot add unrelated errors together to call our accounts pervasive—just give us a Qualified Opinion!',
      },
    ],
    prompt: 'How must the audit team respond to CFO Pawar’s isolated-materiality argument?',
    options: [
      {
        id: 'opt-c',
        text: 'Reject: SA 705 aggregates misstatements across 5 captions (₹108 L = 67.50% PBT), making accounts misleading as a whole—Adverse Opinion.',
      },
      {
        id: 'opt-a',
        text: 'Accept issuing a Qualified Opinion on condition that CFO Pawar signs an SA 580 management representation assuming responsibility for any user confusion caused by the ₹108.00 L overstatement.',
      },
      {
        id: 'opt-b',
        text: 'Compromise by qualifying M-01 and M-02 (the largest two items totalling ₹52.00 L) in Basis for Qualified Opinion while waiving M-03 to M-05 (₹56.00 L) as below 35% of PBT.',
      },
      {
        id: 'opt-d',
        text: 'Issue a Qualified Opinion in the audit report and move the combined ₹108.00 L impact to an Other Matter paragraph (SA 706).',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-05', 'ex-01', 'ex-02', 'ex-06'],
    weight: 1,
    standardReference: 'SA 705 (Aggregate Misstatements & Definition of Pervasive)',
    debriefExplanation:
      'SA 705 expressly defines pervasive effects as those not confined to specific elements/accounts or representing a substantial proportion of the financial statements, and mandates evaluating uncorrected misstatements in the aggregate. Spreading misstatements across 5 major Balance Sheet and P&L lines actually PROVES pervasiveness ("not confined to specific elements") while 67.50% PBT inflation proves substantial proportion—leaving Adverse Opinion unavoidable unless management adjusts.',
    hints: {
      level1:
        'Why does spreading 5 misstatements across Inventory, Debtors, PPE, Finance Accruals, and Provisions actually strengthen—not weaken—the case for pervasiveness?',
      level2:
        'Recall SA 705’s two limbs of pervasiveness: (1) NOT confined to specific elements/accounts, AND (2) substantial proportion (67.50% of PBT).',
      level3:
        'Reject the CFO’s per-item pitch: SA 705 aggregates misstatements across captions (₹108.00 L = 67.50% PBT), mandating an Adverse Opinion.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'MD Pushback 2 — "Issue a Disclaimer of Opinion Instead of Branding Accounts Untrue (Adverse)"',
    context:
      'Managing Director Jayant Kulkarni (EX-05) proposes reframing all five unadjusted items as an inability to complete verification so the firm issues a Disclaimer of Opinion rather than an Adverse Opinion.',
    dialogue: [
      {
        speaker: 'Jayant Kulkarni',
        role: 'Managing Director',
        statement:
          'Don’t brand our financial statements untrue with an Adverse Opinion! Just state you couldn’t finalise verification across those five areas and issue a Disclaimer of Opinion instead.',
      },
    ],
    prompt: 'What is the mandatory SA 705 stance on substituting a Disclaimer of Opinion for an Adverse Opinion?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: Disclaimer applies only to scope limitations; EX-03/04 prove ₹108 L misstatements, so Adverse Opinion + TCWG notice (SA 705) is mandatory.',
      },
      {
        id: 'opt-b',
        text: 'Accept issuing a Disclaimer of Opinion because SA 705 treats Adverse Opinion and Disclaimer of Opinion as interchangeable whenever pervasive uncertainty exceeds 50% of Draft PBT.',
      },
      {
        id: 'opt-c',
        text: 'Issue a combined Disclaimer-and-Qualified Opinion ("Except for M-01..M-05, we express no opinion on remaining captions") to satisfy both the Board and lenders.',
      },
      {
        id: 'opt-d',
        text: 'Withdraw immediately under SA 705 without issuing any report, since withdrawal is mandatory once errors exceed 50% of PBT.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 705 (Adverse vs Disclaimer & Communication with TCWG)',
    debriefExplanation:
      'SA 705 draws an absolute bright line between Adverse and Disclaimer: both involve pervasive effects, BUT Adverse applies when sufficient appropriate audit evidence HAS been obtained proving the financial statements are materially and pervasively misstated, whereas Disclaimer applies strictly to inability to obtain sufficient appropriate audit evidence (scope limitation). Re-labelling proven misstatements (EX-03/EX-04) as a scope-limitation Disclaimer violates SA 705 and misleads users. Also communicate the circumstances and proposed Adverse Opinion wording to TCWG beforehand.',
    hints: {
      level1:
        'What is the critical difference between an Adverse Opinion and a Disclaimer of Opinion under SA 705?',
      level2:
        'Check EX-06 Section 1: did the audit team obtain evidence proving M-01..M-05 are wrong (EX-03/EX-04), or was there a scope limitation?',
      level3:
        'Reject Disclaimer: evidence in EX-03/EX-04 proves actual pervasive misstatements (₹108.00 L), making an Adverse Opinion (+ prior TCWG communication) mandatory.',
    },
  },
];

export const GAP_SA705_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect the five unadjusted matters (M-01 to M-05), trivial M-06, and clean payroll/solar schedules to test evidence sufficiency and aggregate pervasiveness, then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'Inventories NRV (M-01)',
      description: 'Expired Kharif-2024 Hybrid Seed Lots vs Bulk Feed Disposal Value',
      recordedAmountLabel: '₹40.00 L Cost vs ₹16.00 L NRV',
      vouchingResult:
        'PROVEN MISSTATEMENT (+₹24.00 L Overstatement): Physical stock check & signed animal-feed contract prove ₹24.00 L NRV shortfall (3.00× OM ₹8.00 L) under AS 2 / Ind AS 2. Full evidence obtained; unadjusted.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'Trade Receivables (M-02)',
      description: 'Three Insolvent Agro-Dealers (>360 Days, Liquidation Orders)',
      recordedAmountLabel: '₹28.00 L Unprovided Debtors',
      vouchingResult:
        'PROVEN MISSTATEMENT (+₹28.00 L Overstatement): Direct confirmations and District Court / NCLT liquidation orders confirm nil recovery (3.50× OM). Full evidence obtained; unadjusted.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'PPE Repairs (M-03)',
      description: 'Voucher #CAP-814 Annual Boiler Descaling Capitalised Net of Dep.',
      recordedAmountLabel: '₹18.00 L Net Overstatement',
      vouchingResult:
        'PROVEN MISSTATEMENT (+₹18.00 L Overstatement): Vouched vendor tax invoices show routine capacity-maintenance descaling (₹20.00 L − ₹2.00 L dep = ₹18.00 L; 2.25× OM) violating AS 10 / Ind AS 16. Unadjusted.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'Bank Interest Accrual (M-04)',
      description: 'Direct SA 505 Bank Confirmation of Unbooked Q4 CC/WCDL Interest',
      recordedAmountLabel: '₹22.00 L Unrecorded Liability',
      vouchingResult:
        'PROVEN MISSTATEMENT (+₹22.00 L PBT Overstatement): Sahyadri Co-op Bank confirmation verifies ₹22.00 L Q4 interest/penal charges accrued to 31 Mar 2026 (debited 02 Apr; 2.75× OM). Unadjusted.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'GST Demand DRC-07 (M-05)',
      description: 'Accepted ITC Reversal Order Paid via Cash Ledger on 18 Apr 2026',
      recordedAmountLabel: '₹16.00 L Unprovided Statutory Order',
      vouchingResult:
        'PROVEN MISSTATEMENT (+₹16.00 L PBT Overstatement): Form DRC-07 dated 19 Mar 2026 accepted without appeal and paid 18 Apr 2026 (2.00× OM); omitted from Note 18 Provisions. Unadjusted.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'Office Stationery Accrual (M-06)',
      description: 'March Printer Cartridge Timing Variance',
      recordedAmountLabel: '₹0.25 Lakhs (< CTT ₹0.40 L)',
      vouchingResult:
        'Clean / Trivial item: Below Clearly Trivial Threshold (₹0.40 L); properly disregarded from SA 450 & SA 705 aggregation.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'Staff Payroll & EPF (EX-07)',
      description: 'Annual Factory & Head-Office Payroll vs EPFO/ESIC Challans',
      recordedAmountLabel: '₹310.00 Lakhs (EX-07)',
      vouchingResult:
        'Clean comparator: 12/12 monthly payroll advices & statutory ECR challans reconciled with zero exceptions.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'SMP-08',
      area: 'Warehouse Solar Rebate (EX-08)',
      description: 'DISCOM Net-Metering Solar Rooftop Electricity Credit',
      recordedAmountLabel: '₹0.25 Lakhs (< CTT ₹0.40 L)',
      vouchingResult:
        'Clean comparator: Properly credited in cash/power expense; trivial amount (< CTT ₹0.40 L).',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Aggregate Quantitative & Multi-Caption Pervasiveness (₹108.00 L)',
      prompt:
        'Document why M-01 to M-05 must be evaluated in aggregate and why they satisfy both SA 705 pervasiveness tests.',
      conditionPlaceholder: 'Sum M-01..M-05 (₹108.00 L), list the 5 captions, and compare to ₹160.00 L PBT...',
      criteriaPlaceholder: 'Cite SA 705 aggregate evaluation & dual pervasiveness definition...',
      effectPlaceholder: 'Quantify 67.50% PBT distortion (13.50× OM) & Adjusted PBT ₹52.00 L...',
      modelCondition:
        'Management left five separately verified matters unadjusted across Inventories (₹24.00 L), Debtors (₹28.00 L), PPE (₹18.00 L), Bank Accruals (₹22.00 L), and GST Provisions (₹16.00 L), totalling ₹108.00 L against Draft PBT of ₹160.00 L.',
      modelCriteria:
        'SA 705 evaluates uncorrected misstatements individually OR IN THE AGGREGATE; effects are pervasive where they are not confined to specific elements and represent a substantial proportion of the financial statements.',
      modelEffect:
        'Draft PBT is overstated by 67.50% (13.50× OM ₹8.00 L; Adjusted PBT ₹52.00 L) across five core captions, making the financial statements misleading as a whole and triggering an Adverse Opinion.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Evidence Sufficiency Refuting Disclaimer of Opinion (EX-03 & EX-04)',
      prompt:
        'Document why a Disclaimer of Opinion is prohibited even though five captions are distorted.',
      conditionPlaceholder: 'Cite physical stock check, NCLT dealer notices, boiler bills, bank confirm & DRC-07...',
      criteriaPlaceholder: 'Contrast SA 705 criteria for Adverse Opinion vs Disclaimer of Opinion...',
      effectPlaceholder: 'Conclude Adverse Opinion (proven misstatements) rather than Disclaimer (scope limit)...',
      modelCondition:
        'MD Kulkarni requested a Disclaimer of Opinion claiming insufficient comfort, whereas EX-03 and EX-04 contain conclusive external evidence for every rupee of the ₹108.00 L misstatements.',
      modelCriteria:
        'Under SA 705, a Disclaimer applies ONLY when the auditor is unable to obtain sufficient appropriate audit evidence; proven material and pervasive misstatements mandate an Adverse Opinion.',
      modelEffect:
        'Reject the MD’s Disclaimer request—issue an Adverse Opinion ("do not give a true and fair view") paired with a Basis for Adverse Opinion quantifying M-01 through M-05.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Basis for Adverse Opinion Structure & Prior TCWG Communication',
      prompt:
        'Record the mandatory SA 705 reporting layout, placement of Basis section, and governance notice.',
      conditionPlaceholder: 'Note Board refusal to adjust Draft FS and request for Qualified/Disclaimer...',
      criteriaPlaceholder: 'Cite SA 705 Basis placement, exact Adverse wording & TCWG consultation...',
      effectPlaceholder: 'Specify Adverse Opinion + Basis for Adverse Opinion + Sec 143(3) / TCWG link...',
      modelCondition:
        'The Board declined to adjust the ₹108.00 L aggregate misstatements prior to signing the FY 2025–26 audit report.',
      modelCriteria:
        'SA 705 requires placing "Adverse Opinion" first, immediately followed by "Basis for Adverse Opinion" quantifying all unadjusted matters, and communicating proposed wording to TCWG before issuance.',
      modelEffect:
        'Present both paragraphs transparently in the Independent Auditor’s Report and record formal written notice to Those Charged With Governance.',
    },
  ],
};
