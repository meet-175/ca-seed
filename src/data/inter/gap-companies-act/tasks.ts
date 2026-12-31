import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_CA_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Form ADT-1 Statutory Filing Delay Past 15-Day Deadline (EX-02)',
    prompt:
      'Using EX-02, compute the number of days Form ADT-1 was filed LATE past the 15-day statutory deadline under Sec. 139(1) Rule 4(2) (AGM held 10 September 2025; actual ROC filing 04 October 2025).',
    formatHint: 'Enter number of overdue days (e.g., 9).',
    unitLabel: 'days',
    suffix: 'days',
    expectedValue: 9,
    tolerance: 0,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    solutionSteps:
      'AGM Date = 10 September 2025. Statutory 15-day filing deadline (duty of Company under Sec. 139(1) & Rule 4(2)) = 25 September 2025. Actual ROC filing = 04 October 2025 (24 elapsed days). Late Delay = 24 − 15 = 9 days overdue (Sept 26–30 = 5 days + Oct 1–4 = 4 days).',
    hints: {
      level1: 'Find the AGM appointment date, statutory 15-day deadline, and actual ROC filing date in EX-02.',
      level2: 'Overdue Days = Total Elapsed Days (10 Sep to 04 Oct) − 15 Statutory Days.',
      level3: '24 − 15 = 9 days late.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Indirect Subsidiary Shareholding Face Value Held by Partner’s Spouse (EX-03)',
    prompt:
      'From EX-03, compute the aggregate FACE VALUE (in ₹ Lakhs) of 18,000 equity shares (₹10 face value each) held by Mrs. Priya Menon in 78%-owned subsidiary Deccan Ferro-Silicon Pvt. Ltd.',
    formatHint: 'Enter face value in ₹ Lakhs up to 2 decimal places (e.g., 1.80).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 1.8,
    tolerance: 0.05,
    weight: 1,
    referenceExhibitIds: ['ex-02', 'ex-03', 'ex-06'],
    solutionSteps:
      'Mrs. Priya Menon (spouse/relative of Partner CA R. Menon) holds 18,000 equity shares × ₹10 face value = ₹1,80,000 = ₹1.80 Lakhs Face Value (exceeding the ₹1,00,000 statutory relative limit under Sec. 141(3)(d)(i) & Rule 10, while market value ₹4.60 L is irrelevant to the statutory face-value test).',
    hints: {
      level1: 'Use FACE VALUE per share (₹10), NOT market value (₹4.60 L), for the Sec. 141(3)(d)(i) threshold test.',
      level2: 'Aggregate Face Value = 18,000 shares × ₹10 ÷ 1,00,000 (to convert to ₹ Lakhs).',
      level3: '18,000 × ₹10 = ₹1,80,000 = ₹1.80 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Statutory Audit Remuneration Under Sec. 142(2) (EX-01 & EX-06)',
    prompt:
      'From EX-01 (10 Sep 2025 AGM fee schedule) and EX-06 (Sec. 142(2)), calculate the statutory audit remuneration (in ₹ Lakhs) comprising audit fee plus audit expenses/facilities, EXCLUDING separate Tax Audit services.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 13.20).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 13.2,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-05', 'ex-06'],
    solutionSteps:
      'Under Sec. 142(2) of the Companies Act, 2013, statutory audit remuneration includes the Audit Fee (₹12.00 Lakhs) plus Reimbursable Audit Expenses & Facilities (₹1.20 Lakhs) = ₹13.20 Lakhs, and expressly EXCLUDES fees for other permitted services rendered at the company’s request (Tax Audit ₹3.00 Lakhs).',
    hints: {
      level1: 'Check EX-06 Section 1 on what Sec. 142(2) includes vs excludes ("other service rendered at request of company").',
      level2: 'Sec. 142(2) Audit Remuneration = Statutory Audit Fee (₹12.00 L) + Reimbursable Audit Expenses (₹1.20 L).',
      level3: '₹12.00 L + ₹1.20 L = ₹13.20 Lakhs (exclude ₹3.00 L Tax Audit).',
    },
  },
];

export const GAP_CA_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Auditor Rotation Under Sec. 139(2) & Responsibility for Form ADT-1 (EX-01 & EX-02)',
    context:
      'Review Cauvery Refractories’ capital/debt thresholds (₹18.00 Cr paid-up capital; ₹58.00 Cr bank borrowings), Ramanathan & Associates’ 2015–2025 tenure (EX-01), and the 04 October 2025 Form ADT-1 filing (EX-02).',
    prompt:
      'Which compliance conclusion accurately addresses mandatory rotation and the Form ADT-1 delay?',
    options: [
      {
        id: 'opt-c',
        text: 'Capital (₹18 Cr ≥₹10 Cr) & Debt (₹58 Cr ≥₹50 Cr) trigger Sec. 139(2) rotation (5-yr cooling-off after 10 yrs); Company breached Sec. 139(1) Rule 4(2) (ADT-1 9 days past 15 days).',
      },
      {
        id: 'opt-a',
        text: 'Unlisted public companies are completely exempt from Sec. 139(2) auditor rotation unless paid-up share capital exceeds ₹100.00 Crores, while the incoming auditor is personally responsible for filing Form ADT-1 within 30 days.',
      },
      {
        id: 'opt-b',
        text: 'Because Ramanathan & Associates was a partnership firm rather than a sole proprietor, it could serve 3 consecutive 5-year terms (15 years total), and Form ADT-1’s 15-day limit runs only from date of auditor consent.',
      },
      {
        id: 'opt-d',
        text: 'Filing Form ADT-1 on 04 October 2025 (24 days post-AGM) complied cleanly with the statutory 30-day MCA window applicable to unlisted public companies appointing replacement auditors at an adjourned AGM.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
    weight: 1,
    standardReference: 'Companies Act Sec. 139(1)/(2) & Audit Rules 4(2) / 5',
    debriefExplanation:
      'Under Sec. 139(2) read with Rule 5, unlisted public companies with Paid-Up Capital ≥ ₹10 Cr OR Public/Bank Borrowings ≥ ₹50 Cr cannot appoint an audit firm for more than 2 terms of 5 consecutive years (10 years) and must enforce a 5-year cooling-off period—so Ramanathan & Associates’ exit at the 10 Sep 2025 AGM was mandatory. Under Sec. 139(1) Rule 4(2), the COMPANY must file Form ADT-1 within 15 days (by 25 Sep 2025), making 04 Oct 2025 filing 9 days late.',
    hints: {
      level1: 'Check EX-06 Section 1 for Rule 5 unlisted-public thresholds and whose responsibility it is to file ADT-1 within 15 days.',
      level2: 'Verify Cauvery’s Paid-Up Capital (₹18 Cr vs ₹10 Cr) & Borrowings (₹58 Cr vs ₹50 Cr), and who files ADT-1 (Company vs Auditor).',
      level3: 'Select the option confirming 10-year firm rotation (5-year cooling-off) AND Company liability for filing ADT-1 9 days late.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Uncovering Hidden Indirect Disqualification Under Sec. 141(3)(d)(i) (EX-02 vs EX-03)',
    context:
      'You cross-checked M/s Nambiar, Menon & Co.’s clean Direct Eligibility Certificate (EX-02) against the Group Subsidiary Register (EX-03).',
    prompt:
      'What is the statutory status of M/s Nambiar, Menon & Co. given Mrs. Priya Menon’s shareholding in Deccan Ferro-Silicon Pvt. Ltd.?',
    options: [
      {
        id: 'opt-b',
        text: 'DISQUALIFIED u/s 141(3)(d)(i): spouse holds ₹1.80 L FV (>₹1 L) in subsidiary Deccan since Jul 2024 (no 60-day Rule 10 cure); vacates u/s 141(4) as casual vacancy.',
      },
      {
        id: 'opt-a',
        text: 'Because EX-02 confirms zero direct shares in parent Cauvery Refractories, M/s Nambiar, Menon & Co. remains eligible—Sec. 141(3)(d)(i) tests shareholding solely in the audited parent company, excluding subsidiaries.',
      },
      {
        id: 'opt-c',
        text: 'Only Partner CA R. Menon is individually barred from signing the audit report, while Partners CA P. Nambiar and CA S. Nair may retain the firm’s appointment validly under Sec. 141(3) after internal reallocation.',
      },
      {
        id: 'opt-d',
        text: 'Although ₹1.80 L face value exceeds ₹1.00 L, Mrs. Priya Menon retains an automatic 180-day grace window after AGM ratification to pare her holding down to ₹1.00 L under the amended Rules.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-02', 'ex-03', 'ex-06'],
    weight: 1.5,
    standardReference: 'Companies Act Sec. 141(3)(d)(i), Sec. 141(4), Sec. 139(8)(i) & Rule 10',
    debriefExplanation:
      'Sec. 141(3)(d)(i) disqualifies an auditor/firm if the auditor, partner, or a relative holds securities in the company OR its subsidiary, associate, or holding company—subject only to a relative holding up to ₹1,00,000 face value. Mrs. Priya Menon’s 18,000 shares (₹1.80 L face value > ₹1.00 L cap) in 78% subsidiary Deccan Ferro-Silicon were held since July 2024 (prior to appointment, outside post-appointment 60-day Rule 10 cure), disqualifying the ENTIRE firm and triggering automatic Sec. 141(4) vacation (deemed casual vacancy under Sec. 139(8)(i)).',
    hints: {
      level1: 'Check EX-03 for the date Mrs. Priya Menon acquired the ₹1.80 L face value subsidiary shares (14 July 2024 vs 10 Sep 2025 AGM!).',
      level2: 'Check EX-06 Section 2: does Sec. 141(3)(d)(i) extend to subsidiaries, and does pre-appointment > ₹1.00 L trigger Sec. 141(4) vacation?',
      level3: 'Select firm disqualification under Sec. 141(3)(d)(i) (₹1.80 L > ₹1.00 L in subsidiary, pre-existing) → Sec. 141(4) vacation / casual vacancy.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'MD Pushback 1 — "Remove Them by Ordinary EGM Resolution & Drop the ₹1.35 Cr Fraud Report"',
    context:
      'In EX-05, MD Vikramaditya Hegde insists passing an Ordinary Resolution at the 29 May 2026 EGM removes M/s Nambiar, Menon & Co. mid-term without Central Government approval and stops the ₹1.35 Cr Sec. 143(12) ADT-4 filing.',
    dialogue: [
      {
        speaker: 'Vikramaditya Hegde',
        role: 'Managing Director',
        statement:
          'We hold majority votes for an Ordinary Resolution on 29 May—no Central Government ADT-2 or hearing needed! Once removed, bury that ₹1.35 Cr Sec. 143(12) fraud inquiry.',
      },
    ],
    prompt: 'How must the compliance memo refute MD Hegde’s removal plan and Sec. 143(12) suppression demand?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject both: Sec. 140(1) needs Board + CG ADT-2 (30d) + SR (60d) + hearing; Sec. 143(1) access & Sec. 143(12) Rule 13 ADT-4 (≥₹1 Cr) cannot be suppressed.',
      },
      {
        id: 'opt-a',
        text: 'Confirm an Ordinary Resolution at an EGM suffices for mid-term auditor removal if the Board cites strained working relations, while pausing Form ADT-4 until the incoming auditor reviews the ₹1.35 Cr fraud.',
      },
      {
        id: 'opt-b',
        text: 'Allow removal by Special Resolution alone without Central Government Form ADT-2 approval whenever the company is an unlisted public entity and the Audit Committee endorses the Board’s recommendation.',
      },
      {
        id: 'opt-c',
        text: 'Advise M/s Nambiar, Menon & Co. to resign immediately via Form ADT-3 citing administrative reasons so management avoids filing Form ADT-2 and Form ADT-4 fraud disclosures altogether.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'Companies Act Sec. 140(1), Sec. 143(1) & Sec. 143(12) Rule 13',
    debriefExplanation:
      'MD Hegde’s 29 May Ordinary Resolution violates every safeguard in Sec. 140(1): before expiry of term, a company CANNOT remove an auditor without (1) Board Resolution, (2) prior Central Government approval via Form ADT-2 (within 30 days), (3) Special Resolution at GM (within 60 days of CG approval), and (4) reasonable opportunity of being heard. Worse, attempting to obstruct Sec. 143(1) powers or conceal an identified ₹1.35 Cr officer fraud (≥ ₹1.00 Cr) under Sec. 143(12) Rule 13 Form ADT-4 is a serious statutory violation.',
    hints: {
      level1: 'Review EX-06 Section 2 on the four mandatory statutory steps for mid-term removal under Sec. 140(1).',
      level2: 'Can shareholders remove an auditor mid-term with an Ordinary Resolution without CG ADT-2 approval, or suppress a ₹1.35 Cr Sec. 143(12) fraud report?',
      level3: 'Refute completely: Sec. 140(1) requires CG ADT-2 + Special Resolution + hearing, and Sec. 143(12) ADT-4 for ≥ ₹1 Cr fraud remains mandatory.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Partner Pushback 2 — CA Menon on 60-Day Grace Rule & Including Tax Audit in Sec. 142',
    context:
      'In EX-05, Partner CA R. Menon claims subsidiary shares held by his wife qualify for a 60-day Rule 10 sale window (if caught at all) and asks to record ₹16.20 L (incl. ₹3.00 L Tax Audit) as Sec. 142 statutory audit remuneration.',
    dialogue: [
      {
        speaker: 'CA R. Menon',
        role: 'Audit Partner — M/s Nambiar, Menon & Co.',
        statement:
          'Priya’s 18,000 shares are only in subsidiary Deccan Ferro-Silicon—even if capped at ₹1.00 L, we surely get a 60-day Rule 10 grace window to sell! And book ₹16.20 L as Sec. 142 statutory audit remuneration.',
      },
    ],
    prompt: 'What is the accurate statutory ruling on CA Menon’s subsidiary cure claim, casual vacancy route, and Sec. 142 remuneration?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse both: pre-AGM shares bar Rule 10 60d cure; Sec. 141(4) vacancy (Board 30d, GM 3m u/s 139(8)(i)); Sec. 142(2) fee = ₹13.20 L (excl. ₹3 L Tax Audit).',
      },
      {
        id: 'opt-b',
        text: 'Grant CA Menon 60 days under Rule 10 to divest Mrs. Menon’s shares down to ₹1.00 L so M/s Nambiar, Menon & Co. retains office uninterrupted, while booking ₹16.20 L under Sec. 142.',
      },
      {
        id: 'opt-c',
        text: 'Treat Sec. 141(4) disqualification as a voluntary resignation requiring M/s Nambiar, Menon & Co. to wait for Central Government ADT-2 consent while booking ₹12.00 L excluding expenses.',
      },
      {
        id: 'opt-d',
        text: 'Allow the Board to fill the Sec. 141(4) vacancy within 90 days without ever seeking shareholder approval at a General Meeting under Sec. 139(8)(i), while disclosing ₹16.20 L as audit fee.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'Companies Act Sec. 141(3)(d)(i), Sec. 141(4), Sec. 139(8)(i), Rule 10 & Sec. 142(2)',
    debriefExplanation:
      'Rule 10(1)’s 60-day corrective period saves an auditor ONLY when a relative acquires excess securities AFTER appointment—holding ₹1.80 L face value since July 2024 meant disqualification existed ab initio at the 10 Sep 2025 AGM, triggering Sec. 141(4) deemed casual vacancy (Board appoints replacement within 30 days; General Meeting approves within 3 months under Sec. 139(8)(i), note NOT Sec. 140 removal). And under Sec. 142(2), audit remuneration = ₹12.00 L + ₹1.20 L = ₹13.20 L (excluding ₹3.00 L Tax Audit).',
    hints: {
      level1: 'Check EX-06 Section 1 (Sec. 142(2) exclusion of other services) and Section 2 (when 60-day Rule 10 applies vs Sec. 139(8)(i) casual vacancy).',
      level2: 'Verify 30-day Board + 3-month GM casual vacancy timeline under Sec. 139(8)(i) and ₹12.00 L + ₹1.20 L Sec. 142 sum.',
      level3: 'Reject 60-day cure & Tax Audit inclusion: apply Sec. 141(4) casual vacancy (Board 30 days + GM 3 months) and Sec. 142 remuneration ₹13.20 L.',
    },
  },
];

export const GAP_CA_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Audit each stage of the auditor lifecycle across EX-01 to EX-08 (rotation, ADT-1, Sec. 142 fees, Sec. 141 indirect shares, Sec. 140/143 removal vs fraud, and distractors), then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'LC-01',
      area: 'Rotation Count (EX-01)',
      description: 'M/s Ramanathan & Associates 10-Year Tenure & Capital/Debt Check',
      recordedAmountLabel: '10 Yrs · Cap ₹18 Cr · Debt ₹58 Cr',
      vouchingResult:
        'ROTATION MANDATED (COMPLIANT EXIT): Paid-up Capital (₹18 Cr ≥ ₹10 Cr) & Debt (₹58 Cr ≥ ₹50 Cr) trigger Sec. 139(2) & Rule 5 — 2×5-year cap reached at 10 Sep 2025 AGM, forcing 5-year cooling-off.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'LC-02',
      area: 'Form ADT-1 Timeline (EX-02)',
      description: 'Company ROC Filing of Appointment Dated 10 Sep 2025',
      recordedAmountLabel: 'Filed 04 Oct 2025 (24 Days)',
      vouchingResult:
        'STATUTORY FILING BREACH: Company had 15 days (until 25 Sep 2025) under Sec. 139(1) Rule 4(2) to file Form ADT-1; filing on 04 Oct 2025 is 9 days late (company responsibility).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'LC-03',
      area: 'Sec. 142 Remuneration (EX-01)',
      description: 'Statutory Audit Fee (₹12 L) + Expenses (₹1.20 L) vs Tax Audit (₹3 L)',
      recordedAmountLabel: '₹13.20 L Sec. 142 vs ₹16.20 L Total',
      vouchingResult:
        'CLASSIFICATION TRAP IDENTIFIED: Under Sec. 142(2), audit remuneration = ₹12.00 L + ₹1.20 L expenses = ₹13.20 L, excluding ₹3.00 L separate Tax Audit fee.',
      linkedExhibitId: 'ex-01',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'LC-04',
      area: 'Indirect Disqualification (EX-02/03)',
      description: 'Mrs. Priya Menon’s 18,000 Shares in Subsidiary Deccan Ferro-Silicon',
      recordedAmountLabel: '₹1.80 L Face Value (MV ₹4.60 L)',
      vouchingResult:
        'HIDDEN DISQUALIFICATION EXCEPTION: EX-02 declares zero direct parent shares, yet EX-03 proves ₹1.80 L face value (> ₹1.00 L cap) in 78% subsidiary held since 14 Jul 2024—triggering Sec. 141(3)(d)(i) & Sec. 141(4) vacation.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'LC-05',
      area: 'EGM Removal & Sec. 143(12) (EX-04)',
      description: '29 May 2026 Ordinary Resolution vs ₹1.35 Cr Fraud Inquiry',
      recordedAmountLabel: '₹1.35 Cr Fraud · No ADT-2',
      vouchingResult:
        'UNLAWFUL REMOVAL ATTEMPT: Ordinary EGM Resolution bypasses Sec. 140(1) prerequisites (Board + CG ADT-2 + Special Resolution + hearing), and ₹1.35 Cr fraud (≥ ₹1 Cr) mandates Sec. 143(12) ADT-4 filing.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'LC-06',
      area: 'CSR Committee Minutes (EX-07)',
      description: 'Sec. 135 Annual CSR Spend Compliance Review',
      recordedAmountLabel: '₹0.42 Crores (2.04%)',
      vouchingResult:
        'Clean comparator: CSR spend verified cleanly at 2.04%; zero Sec. 139–144 auditor governance impact.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'LC-07',
      area: 'Depot Insurance Policy (EX-08)',
      description: 'Bengaluru Warehouse Fire & Burglary Renewal Schedule',
      recordedAmountLabel: '₹1.10 Lakhs Premium',
      vouchingResult:
        'Clean comparator: Unrelated national insurer policy verified cleanly; zero independence or Companies Act impact.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: Indirect Subsidiary Disqualification (EX-02 + EX-03)',
      prompt:
        'Document how Mrs. Priya Menon’s subsidiary shareholding proves Sec. 141(3)(d)(i) disqualification despite EX-02.',
      conditionPlaceholder: 'Cite EX-02 zero parent shares vs EX-03 18,000 subsidiary shares (₹1.80 L FV, Jul 2024)...',
      criteriaPlaceholder: 'Cite Sec. 141(3)(d)(i), Rule 10 ₹1 L cap, Sec. 141(4) & Sec. 139(8)(i)...',
      effectPlaceholder: 'Conclude firm vacation (casual vacancy: Board 30 days + GM 3 months)...',
      modelCondition:
        'EX-02 declares zero direct shares in Cauvery Refractories, whereas EX-03 proves Partner CA R. Menon’s spouse has held 18,000 shares (₹1.80 L FV; MV ₹4.60 L) in 78% subsidiary Deccan Ferro-Silicon since 14 July 2024.',
      modelCriteria:
        'Sec. 141(3)(d)(i) covers relatives holding > ₹1.00 L face value in any subsidiary; pre-existing holdings lack the 60-day post-acquisition cure and force Sec. 141(4) vacation.',
      modelEffect:
        'M/s Nambiar, Menon & Co. vacates office automatically (casual vacancy filled by Board within 30 days & ratified at GM within 3 months under Sec. 139(8)(i)).',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Rotation, 9-Day ADT-1 Breach & Sec. 142 Remuneration (EX-01 + EX-02)',
      prompt:
        'Reconcile 10-year rotation, the 9-day Company ADT-1 delay, and Sec. 142(2) remuneration (₹13.20 L).',
      conditionPlaceholder: 'Cite Ramanathan 10 yrs, 04 Oct 2025 ADT-1 filing & ₹12+₹1.20+₹3 L fees...',
      criteriaPlaceholder: 'Cite Sec. 139(2) Rule 5, Sec. 139(1) Rule 4(2) 15-day rule & Sec. 142(2)...',
      effectPlaceholder: 'Quantify 9-day delay (Company duty) & ₹13.20 L Sec. 142 audit remuneration...',
      modelCondition:
        'Ramanathan & Associates completed 10 yrs on a company with ₹18 Cr capital & ₹58 Cr debt; Company filed ADT-1 24 days post-AGM (04 Oct 2025); fees total ₹12 L + ₹1.20 L expenses + ₹3 L Tax Audit.',
      modelCriteria:
        'Sec. 139(2) mandates 5-yr cooling-off; Sec. 139(1) gives Company 15 days for ADT-1; Sec. 142(2) excludes separate Tax Audit from audit remuneration.',
      modelEffect:
        'Document 9-day Company ADT-1 delay (penalty under Sec. 450) and record Sec. 142 remuneration as ₹13.20 Lakhs.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — Invalid Sec. 140(1) Removal & Mandatory Sec. 143(12) Fraud Duty (EX-04 + EX-05)',
      prompt:
        'Explain why the 29 May Ordinary Resolution fails Sec. 140(1) and cannot halt the ₹1.35 Cr ADT-4 report.',
      conditionPlaceholder: 'Cite EX-04 Ordinary Resolution bypassing ADT-2 & EX-05 attempt to bury ₹1.35 Cr fraud...',
      criteriaPlaceholder: 'Cite Sec. 140(1) (Board + CG ADT-2 + SR + hearing) & Sec. 143(1)/(12) Rule 13...',
      effectPlaceholder: 'Declare removal resolution illegal & enforce Form ADT-4 fraud reporting...',
      modelCondition:
        'Board proposed a 29 May 2026 Ordinary Resolution without Form ADT-2 approval or hearing specifically to suppress M/s Nambiar, Menon & Co.’s ₹1.35 Cr procurement fraud finding.',
      modelCriteria:
        'Sec. 140(1) requires Board Resolution + prior Central Govt ADT-2 approval + Special Resolution + opportunity of hearing; Sec. 143(12) mandates Form ADT-4 to CG for officer fraud ≥ ₹1.00 Cr.',
      modelEffect:
        'Cancel the invalid 29 May removal resolution, safeguard Sec. 143(12) ADT-4 escalation, and appoint an independent replacement auditor via Sec. 139(8)(i) casual vacancy.',
    },
  ],
};
