import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA720_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'R&D Spend Unit-Swap Overstatement in Glossy Highlights (EX-02 vs EX-01)',
    prompt:
      'Compare EX-02 Page 4 ("Research, Metallurgy & Precision Testing Investment" stated under ₹ Crores) against EX-01 Note 21 Audited R&D Expenditure to compute the unit-mismatch overstatement in ₹ Crores.',
    formatHint: 'Enter amount in ₹ Crores up to 2 decimal places (e.g., 475.20).',
    unitLabel: '₹ Crores',
    prefix: '₹',
    suffix: 'Crores',
    expectedValue: 475.2,
    tolerance: 0.25,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'Note 21 in EX-01 confirms Audited R&D Spend = ₹4.80 Crores (= ₹480.00 Lakhs). EX-02 Page 4 copied "480.00" into a table explicitly labelled "All Amounts Stated in ₹ Crores", printing ₹480.00 Cr. Overstatement = ₹480.00 Cr − ₹4.80 Cr = ₹475.20 Crores (158.4× Overall Materiality ₹3.00 Cr).',
    hints: {
      level1: 'Check EX-01 Note 21’s ₹ Crores figure vs its ₹ Lakhs parenthetical, then check EX-02 Page 4’s unit header.',
      level2: 'Unit-Swap Overstatement = Glossy Printed R&D (₹ Crores) − Audited Note 21 R&D (₹ Crores).',
      level3: '₹480.00 Cr − ₹4.80 Cr = ₹475.20 Crores.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'Glossy Segment Revenue Sum & Internal Total Mismatch (EX-02 vs EX-01)',
    prompt:
      'Sum the three individual segment lines printed on EX-02 Page 6 (Industrial + Automotive + Export Spares) and subtract the printed Total Revenue / Audited Note 28 Revenue (₹480.00 Cr) to quantify the mismatch in ₹ Crores.',
    formatHint: 'Enter amount in ₹ Crores up to 2 decimal places (e.g., 25.00).',
    unitLabel: '₹ Crores',
    prefix: '₹',
    suffix: 'Crores',
    expectedValue: 25.0,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-02'],
    solutionSteps:
      'EX-02 Page 6 prints Industrial ₹310.00 Cr + Automotive ₹130.00 Cr + Export Spares ₹65.00 Cr = ₹505.00 Cr actual sum, yet prints Total Revenue = ₹480.00 Cr. Meanwhile EX-01 Note 28 shows Audited Export Spares = ₹40.00 Cr. Both the internal cross-foot error and Export Spares inflation equal ₹505.00 Cr − ₹480.00 Cr = ₹25.00 Crores (8.33× OM ₹3.00 Cr).',
    hints: {
      level1: 'Add Industrial, Automotive, and Export Spares on EX-02 Page 6 and compare with the printed Total line.',
      level2: 'Mismatch = (₹310.00 + ₹130.00 + ₹65.00) − ₹480.00 (matching ₹65.00 − ₹40.00 Export difference).',
      level3: '₹505.00 Cr − ₹480.00 Cr = ₹25.00 Crores.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Omitted Short-Term Borrowings in Chairman’s Message & MD&A (EX-03 vs EX-01)',
    prompt:
      'Compare EX-03 ("Total Borrowings reduced to ₹95.00 Crores") against EX-01 Note 14 Audited Total Borrowings to compute the borrowings omitted from the Chairman’s Statement and MD&A.',
    formatHint: 'Enter amount in ₹ Crores up to 2 decimal places (e.g., 35.00).',
    unitLabel: '₹ Crores',
    prefix: '₹',
    suffix: 'Crores',
    expectedValue: 35.0,
    tolerance: 0.1,
    weight: 1,
    referenceExhibitIds: ['ex-01', 'ex-03'],
    solutionSteps:
      'EX-01 Note 14 reports Audited Total Borrowings = ₹130.00 Cr (Long-Term Debt ₹95.00 Cr + Short-Term Borrowings ₹35.00 Cr; actual Debt-to-Equity 0.50:1). EX-03 cites only Long-Term Debt (₹95.00 Cr; 0.37:1), omitting ₹130.00 Cr − ₹95.00 Cr = ₹35.00 Crores (11.67× OM ₹3.00 Cr).',
    hints: {
      level1: 'Find Total Borrowings in EX-01 Note 14 and see which component the Chairman left out in EX-03.',
      level2: 'Omitted Borrowings = Audited Total Borrowings (Note 14) − Borrowings Claimed in Chairman’s Statement.',
      level3: '₹130.00 Cr − ₹95.00 Cr = ₹35.00 Crores.',
    },
  },
];

export const GAP_SA720_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Scope of SA 720 "Other Information" & Auditor Objective (EX-02, EX-03, EX-04, EX-07)',
    context:
      'You are reviewing Deccan Precision’s Annual Report package (EX-02 Highlights/Segments, EX-03 Chairman’s Message/MD&A) alongside the standalone Investor Day web release (EX-07) using EX-04.',
    prompt:
      'Which classification accurately defines SA 720 scope and the auditor’s duty on Other Information?',
    options: [
      {
        id: 'opt-c',
        text: 'EX-02 & EX-03 are OI (EX-07 web release is outside SA 720); read & consider OI for inconsistencies with no audit opinion on OI.',
      },
      {
        id: 'opt-a',
        text: 'Only the statutory Board’s Report qualifies as Other Information under SA 720, whereas Glossy Highlights (EX-02), Chairman’s Message (EX-03), and web press release EX-07 are completely excluded as marketing materials.',
      },
      {
        id: 'opt-d',
        text: 'The auditor must perform full substantive vouching procedures over EX-02, EX-03, and EX-07 to express a formal reasonable-assurance audit opinion on the Annual Report highlights.',
      },
      {
        id: 'opt-b',
        text: 'SA 720 covers narrative prose in EX-03 only, excluding numeric summary tables like EX-02.',
      },
    ],
    correctOptionId: 'opt-c',
    relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04', 'ex-07'],
    weight: 1,
    standardReference: 'SA 720 (Scope, Definition of Annual Report & Reading Objective)',
    debriefExplanation:
      'Under SA 720, Other Information encompasses financial and non-financial information included inside an entity’s Annual Report (Glossy Financial Highlights, Segment KPIs, Chairman’s Message, MD&A, and Board’s Report), while standalone press releases posted only on a website (EX-07) fall outside SA 720. The auditor reads and considers OI for material inconsistencies against the FS and audit knowledge (and for internal misstatements) without auditing or giving assurance on OI.',
    hints: {
      level1: 'Check EX-04 Section 1 for what belongs inside the Annual Report vs standalone Investor Day media.',
      level2: 'Does SA 720 require auditing / expressing an assurance opinion on OI, or reading & considering OI?',
      level3: 'Select EX-02 & EX-03 = Other Information, EX-07 = outside SA 720, and auditor reads/considers OI without expressing assurance.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Pinpointing the Hidden Unit & Total Mismatch Across EX-01, EX-02 & EX-03',
    context:
      'You cross-checked EX-02 (Glossy Proof) and EX-03 (Chairman/MD&A) against EX-01 (Audited FS).',
    prompt:
      'Which diagnosis accurately identifies all discrepancies and determines whether the Audited Financial Statements require modification?',
    options: [
      {
        id: 'opt-b',
        text: '3 OI errors (> ₹3 Cr OM): R&D ₹475.20 Cr, segment/Export ₹25 Cr & debt ₹35 Cr; Audited FS (EX-01) stay clean and Unmodified.',
      },
      {
        id: 'opt-a',
        text: 'Export Spares in EX-01 Note 28 (₹40.00 Cr) must be adjusted upward by ₹25.00 Cr to match the glossy Export figure (₹65.00 Cr), and R&D Note 21 must be restated to ₹480.00 Cr, requiring a Qualified Opinion on the Financial Statements.',
      },
      {
        id: 'opt-d',
        text: 'Only the ₹35.00 Cr Short-Term Debt omission in EX-03 is material under SA 720 because ₹480.00 Lakhs equals ₹4.80 Cr mathematically and the Segment table bottom line still prints ₹480.00 Cr.',
      },
      {
        id: 'opt-c',
        text: 'Errors in Glossy Highlights require an SA 705 Qualified Opinion on the FS without an OI section.',
      },
    ],
    correctOptionId: 'opt-b',
    relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
    weight: 1.5,
    standardReference: 'SA 720 (Material Inconsistency in OI vs Audited FS)',
    debriefExplanation:
      'Comparing EX-02 + EX-03 against EX-01 reveals three massive misstatements (> OM ₹3.00 Cr) inside the Glossy Annual Report: (1) ₹475.20 Cr R&D unit-swap overstatement (₹480.00 Lakhs pasted under ₹ Crores), (2) ₹25.00 Cr segment arithmetic/Export error (310+130+65 = ₹505 Cr ≠ ₹480 Cr), and (3) ₹35.00 Cr Short-Term Debt omission in Chairman/MD&A (₹95 Cr vs ₹130 Cr). Crucially, the Audited FS (EX-01) are 100% accurate—so the FS Opinion stays UNMODIFIED while reporting the OI errors.',
    hints: {
      level1: 'Verify which document holds the true audited numbers (EX-01) versus where all three errors sit (EX-02 & EX-03).',
      level2: 'Check whether an error inside Other Information modifies the Financial Statements Opinion when the Audited FS are clean.',
      level3: 'Select the option identifying all 3 OI errors (₹475.20 Cr, ₹25.00 Cr, ₹35.00 Cr) while keeping the Audited FS Opinion Unmodified.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'CFO Pushback 1 — "Glossy Highlights Are Just PR Brochure; Ignore Them Unless Qualifying FS"',
    context:
      'In EX-05, CFO Mehul Kulkarni refuses to re-print Pages 2–6, claiming glossy highlights are agency PR outside statutory FS and questioning why SA 720 applies if the FS Opinion stays Unmodified.',
    dialogue: [
      {
        speaker: 'Mehul Kulkarni',
        role: 'Chief Financial Officer',
        statement:
          'Those Annual Report pages are already at the press—they are just PR agency highlights, not statutory FS! Unless you are qualifying our Financial Statements, leave SA 720 alone.',
      },
    ],
    prompt: 'What is the mandatory SA 720 escalation and reporting action when management refuses to correct OI?',
    options: [
      {
        id: 'opt-d',
        text: 'Reject: escalate to TCWG, keep FS Opinion Unmodified & describe all 3 uncorrected errors in the OI section (or withdraw).',
      },
      {
        id: 'opt-a',
        text: 'Accept CFO Kulkarni’s deadline and remain silent because SA 720 covers only the standalone financial statements and excludes glossy design tables.',
      },
      {
        id: 'opt-b',
        text: 'Modify the Financial Statements Opinion to Qualified under SA 705 even though EX-01 Audited FS contain zero misstatements, without using an Other Information section.',
      },
      {
        id: 'opt-c',
        text: 'Place the three Annual Report errors inside SA 706 Emphasis of Matter as unmodified.',
      },
    ],
    correctOptionId: 'opt-d',
    relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'SA 720 (Management Refusal, TCWG Escalation & OI Section Reporting)',
    debriefExplanation:
      'Under SA 720, Annual Report highlights and Chairman narratives ARE Other Information. When management refuses to fix confirmed material misstatements before the report date, the auditor does NOT modify the FS Opinion (because the FS themselves are true and fair) and does NOT hide them in Emphasis of Matter (which applies only to matters IN the FS). Instead, the auditor communicates to TCWG and explicitly describes the uncorrected material misstatements in the dedicated "Other Information" section (or withdraws if possible under law).',
    hints: {
      level1: 'Check EX-04 Section 2 for the exact escalation steps when management refuses to amend pre-report Other Information.',
      level2: 'Should an uncorrected OI error trigger an SA 705 FS Qualification, an SA 706 EOM, or a report inside the "Other Information" section after TCWG escalation?',
      level3: 'Refuse the excuse: escalate to TCWG, keep FS Opinion Unmodified, and report all 3 uncorrected misstatements in the "Other Information" section.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'CS Pushback 2 — "Omit the OI Section (Pretend Late Delivery) or State Positive Assurance"',
    context:
      'In EX-05, Company Secretary Rohini Deshpande proposes omitting the "Other Information" section entirely by claiming OI wasn’t received yet, OR inserting a sentence expressing an "Unmodified Assurance Opinion" on the Annual Report.',
    dialogue: [
      {
        speaker: 'Rohini Deshpande',
        role: 'Company Secretary',
        statement:
          'To avoid re-printing, drop the "Other Information" section by pretending you haven’t received the Chairman’s Statement yet—or add a line confirming you express an Unmodified Assurance Opinion on our Annual Report.',
      },
    ],
    prompt: 'How must the auditor handle both proposals from the Company Secretary under SA 720?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse both: OI received 14 May pre-sign-off; state NO opinion/assurance on OI & describe all 3 uncorrected errors.',
      },
      {
        id: 'opt-b',
        text: 'Omit the "Other Information" section cleanly if CFO Kulkarni signs a representation promising to fix Pages 4–6 before AGM dispatch next month.',
      },
      {
        id: 'opt-c',
        text: 'Keep the "Other Information" heading but state an Unmodified Limited-Assurance Conclusion over the non-financial highlights while noting only minor arithmetic differences.',
      },
      {
        id: 'opt-d',
        text: 'Allow post-signing submission since SA 720 waives reading pages received after signing.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    weight: 1.25,
    standardReference: 'SA 720 (Mandatory "No Assurance" Disclaimer & Listed Timing Rules)',
    debriefExplanation:
      'CS Deshpande’s proposals violate two core pillars of SA 720: (1) Because EX-02 and EX-03 were already obtained before signing (14 May 2026), omitting them from the report falsifies the factual record—and even for genuine post-report OI in a listed entity audit, SA 720 still requires listing expected OI and reading it when received; (2) SA 720 explicitly forbids expressing any audit opinion or assurance conclusion on OI and mandates an explicit "no opinion / no assurance" disclaimer alongside describing all uncorrected material misstatements.',
    hints: {
      level1: 'Check EX-06 Section 1 and Section 2 on the mandatory disclaimer sentence and listed-entity timing rules.',
      level2: 'Can the auditor ever express an assurance conclusion on OI, or ignore OI already received on 14 May 2026?',
      level3: 'Refuse both: include the "Other Information" section citing OI received pre-sign-off, state NO opinion/assurance is expressed, and describe all 3 uncorrected misstatements.',
    },
  },
];

export const GAP_SA720_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Vouch every figure in the Glossy Annual Report Proof (EX-02), Chairman’s Message & MD&A (EX-03), standalone press release (EX-07), and print voucher (EX-08) against Audited FS (EX-01), then record Condition / Criteria / Effect findings.',
  minSamplesRecommended: 5,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'SMP-01',
      area: 'Glossy R&D Spend (EX-02 p.4)',
      description: 'Year-at-a-Glance R&D Line vs Audited Note 21 (EX-01)',
      recordedAmountLabel: '₹480.00 Cr Printed vs ₹4.80 Cr Audited',
      vouchingResult:
        'SUBTLE UNIT MISMATCH EXCEPTION: Designer pasted ₹480.00 Lakhs directly under "Amounts Stated in ₹ Crores" table header—inflating R&D by ₹475.20 Cr (158.4× OM ₹3.00 Cr; falsely equalling 100% of Revenue).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-02',
      referenceCode: 'SMP-02',
      area: 'Segment Table (EX-02 p.6)',
      description: 'Industrial + Automotive + Export Spares vs Printed Total & Note 28',
      recordedAmountLabel: '₹505.00 Cr Sum vs ₹480.00 Cr Total',
      vouchingResult:
        'INTERNAL TOTAL & EXPORT MISMATCH EXCEPTION: Export Spares printed as ₹65.00 Cr (audited ₹40.00 Cr), making segments sum to ₹505.00 Cr while the Total row prints ₹480.00 Cr (₹25.00 Cr variance = 8.33× OM).',
      linkedExhibitId: 'ex-02',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'SMP-03',
      area: 'Chairman’s Message (EX-03)',
      description: 'Total Borrowings & Debt-Equity Claim vs Audited Note 14 (EX-01)',
      recordedAmountLabel: '₹95.00 Cr Claimed vs ₹130.00 Cr Audited',
      vouchingResult:
        'MATERIAL INCONSISTENCY EXCEPTION: Chairman/MD&A quote only Long-Term Debt (₹95.00 Cr; 0.37:1 D/E), omitting ₹35.00 Cr Short-Term Debt from audited ₹130.00 Cr Total Borrowings (actual D/E 0.50:1).',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'SMP-04',
      area: 'Headline Revenue / PAT (EX-02/03)',
      description: 'Summary Revenue ₹480.00 Cr, PBT ₹60.00 Cr & PAT ₹45.00 Cr',
      recordedAmountLabel: '₹480.00 / ₹60.00 / ₹45.00 Cr',
      vouchingResult:
        'Consistent baseline headlines: Top-line Revenue (₹480.00 Cr), PBT (₹60.00 Cr), and PAT (₹45.00 Cr) agree to EX-01 Audited FS; errors sit in R&D units, Segment breakdown, and Borrowings.',
      linkedExhibitId: 'ex-01',
      hasException: false,
    },
    {
      id: 'smp-05',
      referenceCode: 'SMP-05',
      area: 'Management Pushbacks (EX-05)',
      description: 'CFO / CS Refusal to Correct OI & Request to Omit/Alter Report',
      recordedAmountLabel: 'Pre-Sign-Off Refusal (15 May 2026)',
      vouchingResult:
        'REPORTING ESCALATION TRIGGER: EX-02 and EX-03 were obtained pre-report and management refused revision—triggering TCWG escalation and mandatory disclosure in the "Other Information" section.',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'SMP-06',
      area: 'Website Press Release (EX-07)',
      description: '20 April 2026 Investor Day Media Brief (Outside Annual Report)',
      recordedAmountLabel: 'Rev ₹480.00 Cr · PAT ₹45.00 Cr',
      vouchingResult:
        'Clean scope-boundary comparator: Standalone website press release is outside the Annual Report (non-OI under SA 720) and figures match EX-01.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
    {
      id: 'smp-07',
      referenceCode: 'SMP-07',
      area: 'Print Vendor Invoice (EX-08)',
      description: 'Sahyadri Printworks Annual Report Typesetting Accrual',
      recordedAmountLabel: '₹0.11 Crores (< CTT ₹0.15 Cr)',
      vouchingResult:
        'Clean comparator: Routine expense below CTT (₹0.15 Cr) vouched to GST invoice inside EX-01 Expenses; zero exceptions.',
      linkedExhibitId: 'ex-08',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Hidden Twist: R&D Unit Swap & Segment Total Mismatch (EX-01 + EX-02)',
      prompt:
        'Document the subtle unit swap and arithmetic total error uncovered in the Glossy Annual Report proof.',
      conditionPlaceholder: 'Cite EX-02 p.4 R&D (₹480 Cr vs ₹4.80 Cr) & p.6 segments (₹505 Cr vs ₹480 Cr)...',
      criteriaPlaceholder: 'Cite SA 720 reading duty for FS inconsistencies & internal OI misstatements...',
      effectPlaceholder: 'Quantify ₹475.20 Cr + ₹25.00 Cr OI errors while keeping EX-01 FS Unmodified...',
      modelCondition:
        'EX-02 Page 4 prints R&D as ₹480.00 Cr under ₹ Crores (audited Note 21: ₹4.80 Cr / ₹480.00 Lakhs), and Page 6 prints segments totalling ₹505.00 Cr (Export ₹65.00 Cr vs audited ₹40.00 Cr) alongside a ₹480.00 Cr total.',
      modelCriteria:
        'Under SA 720, the auditor reads OI to identify material inconsistencies with the FS and internal misstatements in OI exceeding Overall Materiality (₹3.00 Cr).',
      modelEffect:
        'Establishes ₹475.20 Cr R&D overstatement and ₹25.00 Cr segment/total mismatch in OI; EX-01 Audited FS remain clean and Unmodified.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Borrowings Omission in Chairman’s Message & MD&A (EX-01 + EX-03)',
      prompt:
        'Document how EX-03 misstates Total Borrowings and Debt-to-Equity against Note 14.',
      conditionPlaceholder: 'Compare EX-03 ₹95.00 Cr (0.37:1) claim with EX-01 Note 14 ₹130.00 Cr (0.50:1)...',
      criteriaPlaceholder: 'Cite SA 720 material inconsistency between OI narrative and audited FS notes...',
      effectPlaceholder: 'Quantify ₹35.00 Cr omitted Short-Term Debt (11.67× OM) requiring correction/disclosure...',
      modelCondition:
        'EX-03 Chairman’s Message and MD&A state Total Borrowings are ₹95.00 Cr (0.37:1 Debt-Equity), omitting ₹35.00 Cr Short-Term Borrowings in Note 14 (actual ₹130.00 Cr; 0.50:1).',
      modelCriteria:
        'SA 720 treats materially understated debt narratives in the Chairman’s Statement and MD&A as material inconsistencies with the Audited Financial Statements.',
      modelEffect:
        'Requires requesting amendment of EX-03 (₹35.00 Cr > OM ₹3.00 Cr) or disclosing the inconsistency in the Auditor’s Report.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — TCWG Escalation & Mandatory "Other Information" Report Action (EX-05 + EX-06)',
      prompt:
        'Document the governance and reporting outcome following CFO/CS refusal to revise the Glossy Proof.',
      conditionPlaceholder: 'Cite EX-05 CFO/CS refusal, late-delivery excuse, and assurance request...',
      criteriaPlaceholder: 'Cite SA 720 TCWG notice, no-assurance disclaimer & pre-report OI misstatement reporting...',
      effectPlaceholder: 'Preserve Unmodified FS Opinion, escalate to TCWG & describe all 3 errors in OI section...',
      modelCondition:
        'In EX-05, management refused to re-print Pages 2–6, asked to omit the OI section by claiming post-sign-off delivery, or requested an Unmodified Assurance Opinion on the Annual Report.',
      modelCriteria:
        'SA 720 requires escalating uncorrected OI misstatements to TCWG, retaining an Unmodified FS Opinion (when FS are clean), stating NO opinion/assurance is expressed on OI, and describing uncorrected misstatements in the "Other Information" section.',
      modelEffect:
        'Retain Unmodified FS Opinion, communicate all 3 misstatements (₹475.20 Cr, ₹25.00 Cr, ₹35.00 Cr) to TCWG, and report them in the "Other Information" section.',
    },
  ],
};
