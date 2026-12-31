import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_BB_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Verified Drawing Power (DP) for Godavari Castings Pvt. Ltd. (ADV-01)',
    prompt:
      'Using EX-02 (Stock ₹380.00 L less Unpaid Creditors Stock ₹100.00 L, Eligible Debtors ₹120.00 L, and 25% Margin), calculate the Drawing Power (in ₹ Lakhs) for Godavari Castings Pvt. Ltd. (ADV-01).',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 300.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 300.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'Paid Stock = Gross Stock (₹380.00 L) − Unpaid Creditors Stock (₹100.00 L) = ₹280.00 L. Total Eligible Security = Paid Stock (₹280.00 L) + Eligible Trade Debtors (₹120.00 L) = ₹400.00 L. Less 25% Margin (₹100.00 L) → Drawing Power = ₹300.00 Lakhs (75% × ₹400.00 L).',
    hints: {
      level1: 'First deduct Unpaid Creditors Stock (₹100.00 L) from Gross Stock (₹380.00 L) before adding Eligible Debtors.',
      level2: 'Drawing Power = ((Gross Stock − Unpaid Creditors) + Eligible Debtors) × (1 − 0.25 Margin).',
      level3: '((380.00 − 100.00) + 120.00) × 75% = 400.00 × 0.75 = ₹300.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'True Restored Year-End Loan Balance for Godavari Castings After Reversing IBA-3003',
    prompt:
      'Reverse the temporary 30 March 2026 Inter-Branch window-dressing credit (IBA-3003: ₹100.00 L in EX-03, reversed 02 April 2026) back onto ADV-01’s reported 31 March 2026 balance in EX-01 (₹400.00 L) to determine its true year-end outstanding.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 500.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 500.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03'],
    solutionSteps:
      'Reported 31 March 2026 CC Balance (EX-01) = ₹400.00 Lakhs. Adding back the bogus 30 March 2026 Inter-Branch credit IBA-3003 (₹100.00 Lakhs, reversed on 02 April 2026 with no underlying HO remittance) restores True Balance = ₹400.00 L + ₹100.00 L = ₹500.00 Lakhs (₹50 L above ₹450 L Sanctioned Limit & ₹200 L above ₹300 L DP).',
    hints: {
      level1: 'Find the temporary Inter-Branch Suspense entry IBA-3003 in EX-03 and ADV-01’s reported balance in EX-01.',
      level2: 'True Restored Balance = Reported 31 March Balance + Reversed Window-Dressing Credit.',
      level3: '₹400.00 L + ₹100.00 L = ₹500.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Additional NPA Provision Shortfall (MOC) Required on ADV-01 (EX-01, EX-03 & EX-06)',
    prompt:
      'Compute the additional RBI IRAC provision (in ₹ Lakhs) required via MOC on ADV-01’s true ₹500.00 Lakhs Sub-Standard Secured balance (15.00% norm in EX-06) after deducting the ₹1.60 Lakhs Standard provision already booked by the branch.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 73.40).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 73.4,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    solutionSteps:
      'Required Sub-Standard (Secured) Provision (EX-06) = 15.00% × ₹500.00 Lakhs true restored balance = ₹75.00 Lakhs. Less Standard Asset Provision (0.40% × ₹400.00 L) already booked in EX-01 = ₹1.60 Lakhs → Net Additional MOC Provision Shortfall = ₹75.00 L − ₹1.60 L = ₹73.40 Lakhs (4.89× Branch Materiality ₹15.00 L).',
    hints: {
      level1: 'Apply the 15.00% Sub-Standard Secured rate to the TRUE restored balance (₹500.00 L), not ₹400.00 L.',
      level2: 'MOC Provision Shortfall = (15.00% × ₹500.00 L) − Booked Standard Provision (₹1.60 L).',
      level3: '₹75.00 L − ₹1.60 L = ₹73.40 Lakhs.',
    },
  },
];

export const GAP_BB_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Evaluating Cash Custody, Branch Investments Scope & LFAR Purpose (EX-03 & EX-04)',
    context:
      'Before testing the loan sample, review the Physical Vault Cash Sheet (EX-03) and Branch Investments & LFAR Template (EX-04).',
    prompt:
      'Which conclusion accurately evaluates Cash, Branch Investments, and the role of LFAR?',
    options: [
      {
        id: 'opt-b',
        text: 'Cash (₹48.50 L) is within the ₹50 L limit; HO holds SLR investments (Nil on Branch BS; ₹14 L collateral NSCs checked); LFAR supplements—never replaces—MOC or Main Report.',
      },
      {
        id: 'opt-a',
        text: 'The branch auditor must audit the entire bank’s Head Office SLR bond portfolio and mark-to-market HFT/AFS reserves before signing LFAR Section III, regardless of Nil branch investments at the branch.',
      },
      {
        id: 'opt-c',
        text: 'Because Vault Cash of ₹48.50 L sits close to the ₹50.00 L retention limit, the auditor must pass a Cash MOC provision, report a breach in LFAR, and qualify the Main Statutory Branch Audit Report.',
      },
      {
        id: 'opt-d',
        text: 'The Long Form Audit Report (LFAR) legally supersedes the Main Independent Branch Auditor’s Report and removes any need to raise a separate Memorandum of Changes (MOC) for branch-level findings.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-03', 'ex-04', 'ex-06'],
    weight: 1,
    standardReference: 'ICAI Bank Branch Audit Guidance, RBI LFAR & SLR Custody Rules',
    debriefExplanation:
      'In Indian bank branch statutory audits: (1) Vault cash (₹48.50 L) matches GL and lies inside the ₹50.00 L retention limit—zero exception; (2) Proprietary SLR/Non-SLR investments are maintained and audited centrally at Head Office Treasury, so Nashik Branch reports Nil proprietary investments while verifying physical custody of ₹14.00 L pledged collateral scripts; (3) LFAR is an internal long-form report supplementing—never substituting for—the MOC and Statutory Branch Audit Report.',
    hints: {
      level1: 'Check EX-03 Section 1 (Cash tally vs ₹50 L limit) and EX-04 Section 1 (HO Treasury vs Branch collateral scripts).',
      level2: 'Verify EX-06 Section 2: does LFAR replace an MOC or the Main Independent Branch Auditor’s Report?',
      level3: 'Pick Cash clean within limit, Branch proprietary investments Nil (HO Treasury; ₹14 L collateral intact), and LFAR supplements MOC/Main Report.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Exposing IBA-3003 Inter-Branch Window-Dressing & NPA Downgrade (EX-01, EX-02 & EX-03)',
    context:
      'You cross-checked Godavari Castings (ADV-01) and Sahyadri Packaging (ADV-03) against Stock Statements (EX-02) and Inter-Branch Reconciliation (EX-03).',
    prompt:
      'Which diagnosis accurately identifies the hidden advances failure and secondary LFAR exception?',
    options: [
      {
        id: 'opt-c',
        text: 'IBA-3003 (₹100 L) hid ADV-01’s ₹500 L balance (>₹300 L DP, 104 days >90-day NPA), needing Sub-Standard & ₹73.40 L MOC; ADV-03 (135-day stock delay) & ₹4.20 L aged IBA go to LFAR.',
      },
      {
        id: 'opt-a',
        text: 'Because IBA-3003 reduced ADV-01 to ₹400.00 L within its ₹450.00 L limit as at 31 March 2026, ADV-01 remains Standard, while ADV-02 Doubtful D1 requires an extra ₹25.00 L provision MOC adjustment.',
      },
      {
        id: 'opt-d',
        text: 'Only the ₹4.20 L legacy inter-branch entries > 6 months require LFAR reporting because IBA-3003 cleared automatically in CBS on 02 April 2026 without affecting 31 March cash balances or deposits.',
      },
      {
        id: 'opt-b',
        text: 'Because Sahyadri Packaging (ADV-03) delayed its stock statement by 135 days while servicing interest regularly, ADV-03 must be downgraded immediately to Loss Asset with 100% provisioning in MOC.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'RBI Master Circular on IRAC Norms & LFAR Disclosures',
    debriefExplanation:
      'Cross-checking EX-01 + EX-03 proves IBA-3003 (₹100.00 L on 30 March, reversed 02 April) was classic year-end window-dressing hiding ADV-01 Godavari Castings’ true ₹500.00 L balance, 104-day arrears since 17 Dec 2025, and continuous excess over ₹300.00 L DP (EX-02). Reversing IBA-3003 triggers Sub-Standard NPA downgrade (15% × ₹500 L = ₹75.00 L vs ₹1.60 L booked → ₹73.40 L MOC). Meanwhile ADV-02 (D1 25% = ₹62.50 L) is clean, while ADV-03 (135-day stock statement delay) & ₹4.20 L aged inter-branch items require LFAR reporting.',
    hints: {
      level1: 'Trace IBA-3003 in EX-03 back to ADV-01 in EX-01, and check ADV-01’s overdue days (104 days) vs DP (₹300 L) in EX-02.',
      level2: 'Verify ADV-02’s 25% D1 provision (₹62.50 L on ₹250 L = clean) and ADV-03’s 135-day stock statement delay (LFAR defect, NOT 100% Loss Asset).',
      level3: 'Select reversing IBA-3003 (₹100 L) → ADV-01 Sub-Standard NPA (₹73.40 L MOC) plus LFAR comments on ADV-03 & ₹4.20 L aged items.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Branch Manager Pushback 1 — "ADV-01 Balance Was ₹400 L on 31 March; Keep It Standard"',
    context:
      'In EX-05, Branch Manager Sunil Deshpande demands leaving ADV-01 Standard (₹1.60 L provision) because CBS printed ₹400.00 L (< ₹450 L limit) on 31 March, and demands dropping IBA-3003 from the MOC and LFAR.',
    dialogue: [
      {
        speaker: 'Sunil Deshpande',
        role: 'Branch Manager',
        statement:
          'On 31 March CBS shows Godavari Castings at ₹400.00 L inside its ₹450.00 L limit! Keep it Standard at ₹1.60 L provision and leave that 30 March / 02 April inter-branch clearing entry out of MOC and LFAR.',
      },
    ],
    prompt: 'How must the statutory branch auditor respond to Branch Manager Deshpande’s demand?',
    options: [
      {
        id: 'opt-d',
        text: 'Refuse: under RBI IRAC & SA 500, reversed credit IBA-3003 cannot cure a 104-day NPA (>₹300 L DP); raise MOC for ₹500 L Sub-Standard (+₹73.40 L) & report IBA-3003 in LFAR.',
      },
      {
        id: 'opt-a',
        text: 'Accept CBS’s 31 March snapshot balance of ₹400.00 L because RBI IRAC tests only the printed EOD ledger balance and ignores post-year-end April reversals when verifying advances classification.',
      },
      {
        id: 'opt-b',
        text: 'Compromise by computing 15% Sub-Standard provision only on the ₹400.00 L CBS balance (₹60.00 L − ₹1.60 L = ₹58.40 L MOC) without reversing IBA-3003 or adding an LFAR window-dressing observation.',
      },
      {
        id: 'opt-c',
        text: 'Leave ADV-01 Standard if Godavari Castings promises in writing to submit a fresh stock statement showing ₹550.00 L inventory before 15 April and regularises the overdue interest in Q1.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-02', 'ex-03', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'RBI IRAC Window-Dressing Prohibition & SA 500 / SA 560',
    debriefExplanation:
      'RBI IRAC norms explicitly forbid recognizing temporary credits / inter-branch entries posted right before 31 March and reversed in early April ("evergreening / window-dressing"). Both substance-over-form and the 02 April reversal voucher prove the true 31 March liability was ₹500.00 L (104 days overdue & ₹200 L over DP ₹300 L). Therefore, an MOC reclassifying ADV-01 to Sub-Standard NPA (+₹73.40 L provision) and LFAR disclosure of IBA-3003 are non-negotiable.',
    hints: {
      level1: 'Check EX-06 Section 1 on how RBI IRAC treats 30 March credits reversed in early April.',
      level2: 'Should Sub-Standard 15% provisioning apply to ₹400 L (window-dressed) or ₹500 L (restored true exposure)?',
      level3: 'Refuse BM Deshpande: reverse IBA-3003 via MOC (ADV-01 = ₹500 L Sub-Standard, +₹73.40 L provision) and report IBA-3003 in LFAR.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Credit Head Pushback 2 — "Restrict Comments to LFAR Only; Omit MOC & Main Branch Report"',
    context:
      'In EX-05, Regional Credit Head Pallavi Gokhale pressures you to report the ₹73.40 L shortfall and ADV-03 stock-statement delay privately inside LFAR ONLY, suppressing any MOC or Statutory Branch Report modification.',
    dialogue: [
      {
        speaker: 'Pallavi Gokhale',
        role: 'Regional Credit Head',
        statement:
          'Put Godavari Castings (₹73.40 L gap) and Sahyadri’s overdue stock statement privately inside LFAR! Do NOT issue a Memorandum of Changes (MOC) or modify the Main Statutory Branch Audit Report.',
      },
    ],
    prompt: 'What is the mandatory reporting boundary between MOC, Main Statutory Branch Report, and LFAR?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse: LFAR never replaces MOC or Main Report modification; issue ₹73.40 L MOC (>₹15 L) & Qualified Opinion if unadjusted, while detailing ADV-01, ADV-03 & IBA-3003/₹4.20 L in LFAR.',
      },
      {
        id: 'opt-b',
        text: 'Confine both ADV-01 (₹73.40 L shortfall) and ADV-03 to LFAR whenever Head Office Central Statutory Auditors confirm overall bank PBT exceeds branch materiality by a comfortable margin.',
      },
      {
        id: 'opt-c',
        text: 'Issue a clean Unmodified Main Branch Audit Report and append an Emphasis of Matter paragraph pointing readers to the confidential LFAR for NPA provisioning shortfalls and stock statement delays.',
      },
      {
        id: 'opt-d',
        text: 'Waive the MOC if the Branch Manager signs an SA 580 management representation letter agreeing to book the ₹73.40 L NPA provision in Q1 FY 2026–27 instead of adjusting 31 March 2026.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'ICAI Bank Branch Audit Reporting, MOC Protocol & SA 705',
    debriefExplanation:
      'Under Indian bank statutory audit rules: (1) Financial/NPA adjustments at branch level MUST go into a Memorandum of Changes (MOC) so Central Statutory Auditors consolidate them accurately; (2) If branch management rejects the material MOC (here ₹73.40 L vs ₹15.00 L Branch Materiality and ₹100.00 L unadjusted advances reversal), the Main Independent Branch Auditor’s Report MUST be Modified (Qualified Opinion under SA 705)—LFAR can NEVER replace an MOC or Main Report qualification (nor can EOM reference confidential LFAR!).',
    hints: {
      level1: 'Check EX-06 Section 2 on whether LFAR can ever replace an MOC or Main Branch Report modification.',
      level2: 'Compare the ₹73.40 L provision shortfall against Branch Materiality (₹15.00 L): what happens to the Main Branch Report if unadjusted?',
      level3: 'Refuse LFAR-only suppression: raise the ₹73.40 L MOC (+ Qualified Main Branch Report if unadjusted) AND report full details in LFAR.',
    },
  },
];

export const GAP_BB_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Audit the branch advances sample (ADV-01 to ADV-05), Drawing Power schedules, Cash count, Inter-Branch reconciliation, HO-managed Investments custody, and distractors, then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'BB-01',
      area: 'ADV-01 Godavari Castings (EX-01/02)',
      description: 'CC Limit ₹450 L · Reported ₹400 L vs Verified DP ₹300 L & 104-Day Overdue',
      recordedAmountLabel: '₹400.00 L Reported · Prov ₹1.60 L',
      vouchingResult:
        'MAJOR NPA EXCEPTION: DP computes to ₹300.00 L (EX-02); account continuously out of order since 17 Dec 2025 (104 days > 90-day IRAC norm) and inflated/hidden by IBA-3003 → True ₹500.00 L Sub-Standard (₹75.00 L prov reqd; ₹73.40 L MOC shortfall).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'BB-02',
      area: 'Inter-Branch Suspense IBA-3003 (EX-03)',
      description: '30 Mar 2026 ₹100.00 L Credit to ADV-01 Reversed 02 Apr 2026 + ₹4.20 L Aged',
      recordedAmountLabel: '₹100.00 L Parked · ₹4.20 L > 6m',
      vouchingResult:
        'HIDDEN WINDOW-DRESSING EXCEPTION: Zero HO remittance underlay IBA-3003—used purely to drop ADV-01 from ₹500 L to ₹400 L on 31 Mar before 02 Apr reversal; also 4 legacy open entries (₹4.20 L > 6 months) require LFAR disclosure.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'BB-03',
      area: 'ADV-03 Sahyadri Packaging (EX-01/02)',
      description: 'CC Account ₹180.00 L (Interest Regular; Stock Statement 135 Days Overdue)',
      recordedAmountLabel: '₹180.00 L Standard (Prov ₹0.72 L)',
      vouchingResult:
        'LFAR CREDIT MONITORING EXCEPTION: Last stock statement dated 16 Nov 2025 (135 days overdue > 3 months internal & LFAR norm). Mandatory LFAR Clause IV disclosure.',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'BB-04',
      area: 'Cash & Branch Investments (EX-03/04)',
      description: 'Vault Cash ₹48.50 L vs ₹50 L Limit & Proprietary Investments = Nil (HO)',
      recordedAmountLabel: 'Cash ₹48.50 L · Prop Inv ₹0.00 L',
      vouchingResult:
        'Clean verification: Vault & ATM cash tallied 100% (₹48.50 L < ₹50 L limit); bank SLR portfolio is held centrally at Mumbai HO Treasury (Nil at branch); ₹14.00 L pledged NSCs physically verified intact.',
      linkedExhibitId: 'ex-04',
      hasException: false,
    },
    {
      id: 'smp-05',
      referenceCode: 'BB-05',
      area: 'ADV-02, ADV-04 & ADV-05 (EX-01)',
      description: 'Koyna D1 (₹250 L @ 25% = ₹62.50 L), Vindhya TL (₹320 L) & Deccan TL (₹50 L)',
      recordedAmountLabel: '₹620.00 L Sample Clean',
      vouchingResult:
        'Clean sample items: Koyna D1 secured 25% provision (₹62.50 L) verified accurately; Vindhya and Deccan term loans serviced cleanly on due dates.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-06',
      referenceCode: 'BB-06',
      area: 'Safe-Deposit Locker Rent (EX-07)',
      description: '190 Rented Lockers Standing-Mandate Fee Collection',
      recordedAmountLabel: '₹3.80 Lakhs Income',
      vouchingResult:
        'Clean comparator: 100% locker rent reconciled to Branch Other Income GL with zero overdue items.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'BB-07',
      area: 'Q4 Utility & Security Bills (EX-08)',
      description: 'MSEDCL Electricity & Contracted Security Agency Expenses',
      recordedAmountLabel: '₹1.25 Lakhs Admin',
      vouchingResult:
        'Clean comparator: Invoices, GST & TDS verified cleanly; zero IRAC or LFAR relevance.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: IBA-3003 Inter-Branch Parking Hiding ADV-01 NPA (EX-01 + EX-03)',
      prompt:
        'Trace how entry IBA-3003 masked Godavari Castings’ true ₹500.00 L exposure and 104-day NPA status.',
      conditionPlaceholder: 'Cite EX-03 IBA-3003 (₹100 L 30 Mar credit / 02 Apr reversal) & EX-01/EX-02 ₹300 L DP...',
      criteriaPlaceholder: 'Cite RBI IRAC 90-day / out-of-order rules, 15% Sub-Standard norm & window-dressing ban...',
      effectPlaceholder: 'Restore ADV-01 to ₹500.00 L Sub-Standard NPA (+₹73.40 L MOC) & disclose in LFAR...',
      modelCondition:
        'EX-03 reveals entry IBA-3003 (₹100.00 L on 30 Mar 2026, reversed 02 Apr 2026) artificially dropped ADV-01 from ₹500.00 L to ₹400.00 L despite ₹300.00 L DP (EX-02) and 104 days overdue since 17 Dec 2025.',
      modelCriteria:
        'RBI IRAC norms prohibit temporary year-end window-dressing and mandate 15.00% provisioning on Sub-Standard (Secured) advances when > 90 days overdue / out of order.',
      modelEffect:
        'Raise MOC restoring ADV-01 to ₹500.00 L (+₹100 L branch advances = ₹14,300 L) and booking ₹73.40 L additional NPA provision (₹75.00 L − ₹1.60 L).',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — LFAR Answers Across Cash, Inter-Branch, HO Investments & ADV-03 (EX-02/03/04)',
      prompt:
        'Summarise all four LFAR sections accurately including clean items and exceptions.',
      conditionPlaceholder: 'Note Cash ₹48.50 L, HO Investments Nil, ₹4.20 L aged IBA & ADV-03 135-day stock delay...',
      criteriaPlaceholder: 'Cite LFAR Sec. I–IV rules & stock-statement monitoring norms...',
      effectPlaceholder: 'Record clean Cash/Investments + flag IBA-3003, ₹4.20 L aged IBA & ADV-03 in LFAR...',
      modelCondition:
        'Cash tallies at ₹48.50 L (< ₹50 L limit); Branch proprietary investments are Nil (HO Treasury; ₹14 L collateral intact); Inter-Branch has IBA-3003 + ₹4.20 L > 6 months; ADV-03 stock statement is 135 days overdue.',
      modelCriteria:
        'LFAR Sections I–IV require reporting cash/limit compliance, aged/suspense inter-branch entries, HO custody of proprietary SLR investments, and stock-statement delays > 3 months.',
      modelEffect:
        'Populate clean Cash & Investments comments while reporting IBA-3003, ₹4.20 L aged inter-branch items, ADV-01 MOC, and ADV-03 135-day stock delay inside LFAR.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Main Statutory Branch Audit Report + MOC Boundary (EX-05 + EX-06)',
      prompt:
        'Document why Regional Credit Head Gokhale’s LFAR-only request must be rejected.',
      conditionPlaceholder: 'Cite EX-05 request to drop MOC/Main Report modification in favour of private LFAR...',
      criteriaPlaceholder: 'Cite Bank Branch Audit MOC rules & SA 705 (₹73.40 L > ₹15.00 L Branch Materiality)...',
      effectPlaceholder: 'Issue MOC; if unadjusted, express Qualified Opinion in Main Statutory Branch Report...',
      modelCondition:
        'Regional Credit Head Gokhale demanded keeping the ₹73.40 L ADV-01 shortfall and ADV-03 overdue stock statement solely inside LFAR with zero MOC or Main Report modification.',
      modelCriteria:
        'LFAR supplements management governance and NEVER substitutes for a Memorandum of Changes (MOC) or an SA 705 Qualified Opinion on material unadjusted misstatements (> ₹15.00 L Branch Materiality).',
      modelEffect:
        'Submit MOC for ₹73.40 L provision & ₹100 L advances restoration, and issue a Qualified Statutory Branch Audit Report (SA 705) if management refuses adjustment.',
    },
  ],
};
