import type {
  CalculationQuestion,
  DecisionQuestion,
  TestingWorkbookConfig,
} from '../types';

export const GAP_SA315_CALCULATIONS: CalculationQuestion[] = [
  {
    id: 'calc-01',
    stage: 'risk-materiality',
    title: 'Overall Materiality (5% of Draft PBT)',
    prompt:
      'Using Draft Profit Before Tax from EX-03 and the engagement planning benchmark (5% of Draft PBT), compute Overall Materiality for Malabar Spice & Consumer Goods Pvt. Ltd.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 30.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 30.0,
    tolerance: 0.3,
    weight: 1,
    referenceExhibitIds: ['ex-03'],
    solutionSteps:
      'Draft PBT (EX-03 Section 1) = ₹600.00 Lakhs. Applying 5% × ₹600.00 Lakhs = ₹30.00 Lakhs Overall Materiality (Performance Materiality = 75% × ₹30.00 L = ₹22.50 Lakhs; Clearly Trivial Threshold = 5% × ₹30.00 L = ₹1.50 Lakhs).',
    hints: {
      level1: 'Find Draft PBT in EX-03 Section 1 and apply the 5% benchmark.',
      level2: 'Overall Materiality = 0.05 × ₹600.00 Lakhs.',
      level3: '5% × 600.00 = ₹30.00 Lakhs.',
    },
  },
  {
    id: 'calc-02',
    stage: 'testing',
    title: 'PBT Overstatement from Undisclosed Q4 Shelf-Fill Scheme (#MSCG-Q4-2026)',
    prompt:
      'Cross-check EX-02 and EX-05 to calculate the FY 2025–26 Profit Before Tax (Gross Margin) overstatement caused by prematurely recognising ₹200.00 Lakhs of conditional Q4 Shelf-Fill billings (#MSC-941..944) where zero retail sell-through occurred by 31 March 2026.',
    formatHint: 'Enter PBT overstatement in ₹ Lakhs up to 2 decimal places (e.g., 60.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 60.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-02', 'ex-05', 'ex-03'],
    solutionSteps:
      'From EX-02 and EX-05: #MSC-941..944 billed ₹200.00 Lakhs under unconditional 90-day 100% return & pay-on-sell-through terms with ₹0.00 retail sell-through by 31 March 2026. Reversing ₹200.00 Lakhs Revenue and restoring ₹140.00 Lakhs (70%) COGS to Inventory eliminates ₹60.00 Lakhs (30% gross margin) of Draft PBT—twice Overall Materiality (₹30.00 L).',
    hints: {
      level1:
        'Use the gross profit (Revenue minus COGS) embedded in the ₹200.00 Lakhs Q4 Shelf-Fill billings from EX-02 / EX-05, not the gross revenue line alone.',
      level2: 'PBT Overstatement = ₹200.00 L Scheme Revenue − ₹140.00 L COGS (or 30% Gross Margin × ₹200.00 L).',
      level3: '200.00 − 140.00 = ₹60.00 Lakhs.',
    },
  },
  {
    id: 'calc-03',
    stage: 'testing',
    title: 'Adjusted FY 2025–26 Profit Before Tax (Covenant Breach Test)',
    prompt:
      'Using Draft PBT from EX-03 (₹600.00 Lakhs) and the Q4 Shelf-Fill Scheme overstatement calculated above, compute Adjusted FY 2025–26 Profit Before Tax after reversing the premature consignment-style sales.',
    formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places (e.g., 540.00).',
    unitLabel: '₹ Lakhs',
    prefix: '₹',
    suffix: 'Lakhs',
    expectedValue: 540.0,
    tolerance: 0.5,
    weight: 1,
    referenceExhibitIds: ['ex-03', 'ex-05', 'ex-01'],
    solutionSteps:
      'Draft PBT (₹600.00 Lakhs) minus Q4 Shelf-Fill Scheme Gross Profit overstatement (₹60.00 Lakhs) = ₹540.00 Lakhs Adjusted PBT. Crucially, this drops earnings ₹40.00 Lakhs below the ₹580.00 Lakhs bank term-loan covenant minimum disclosed in EX-01—explaining management’s acute SA 315 / SA 240 risk incentive.',
    hints: {
      level1: 'Deduct the ₹60.00 L scheme gross profit overstatement from Draft PBT (₹600.00 L).',
      level2: 'Adjusted PBT = ₹600.00 L − ₹60.00 L.',
      level3: '600.00 − 60.00 = ₹540.00 Lakhs (below the ₹580.00 L covenant threshold).',
    },
  },
];

export const GAP_SA315_DECISIONS: DecisionQuestion[] = [
  {
    id: 'dec-01',
    stage: 'risk-materiality',
    title: 'Understanding Entity Pressures, Analytical Red Flags & IT Control Gaps',
    context:
      'You reviewed Malabar Spice’s Business Briefing (EX-01), Draft Financials (EX-03), Prior-Year Findings (EX-04), and IT Environment Note (EX-06).',
    prompt:
      'Which SA 315 risk synthesis accurately captures the entity’s core risk drivers before walking the Q4 sales scheme?',
    options: [
      {
        id: 'opt-a',
        text: '₹580 L covenant pressure, debtors +53.09% (56.6 days), open PY-01 "SALES_ADMIN" override & offline Excel create high revenue/debtor risk.',
      },
      {
        id: 'opt-b',
        text: 'Because FY 2025–26 Revenue grew 21.21% and Gross Margin remained steady at 30.00%, analytical procedures prove zero risk of misstatement in Trade Receivables or Inventory valuation.',
      },
      {
        id: 'opt-c',
        text: 'Remediation of supplier bank master dual-checks (PY-03) eliminates all IT General Control risks across the Order-to-Cash billing cycle, allowing full reliance on automated Tally postings.',
      },
      {
        id: 'opt-d',
        text: 'Only Coimbatore chilli mill electricity costs (EX-07) and FSSAI renewals (EX-08) qualify as significant risks because manufacturing utilities are variable expenses.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    weight: 1,
    standardReference: 'SA 315 (Understanding the Entity, Analytical Procedures & IT Environment)',
    debriefExplanation:
      'Under SA 315, understanding the entity connects external/financial pressures (the ₹580.00 L bank covenant), analytical anomalies (Receivables jumping +53.09% vs +21.21% revenue growth, pushing Debtor Days from 44.8 to 56.6 days), and internal control/ITGC weaknesses (open PY-01 shared SALES_ADMIN ID bypassing credit locks plus offline Excel tracking in EX-06).',
    hints: {
      level1:
        'Link EX-01’s bank loan covenant, EX-03’s receivables jump, and EX-04/EX-06’s open ITGC override.',
      level2:
        'Check why Debtor Days jumped from 44.8 to 56.6 days while shared SALES_ADMIN logins remained unfixed.',
      level3:
        'Choose the option combining the ₹580 L covenant pressure, 53.09% receivables spike, open PY-01 SALES_ADMIN override, and offline Excel risks.',
    },
  },
  {
    id: 'dec-02',
    stage: 'testing',
    title: 'Uncovering the Hidden Sales Scheme & Ranking Significant Risks by Assertion',
    context:
      'Walking Order-to-Cash (EX-02) led you to #MSCG-Q4-2026 (EX-05), contradicting management’s EX-01 statement of "outright non-returnable sales".',
    prompt:
      'Which risk-register classification correctly maps the undisclosed Q4 Shelf-Fill Scheme by financial statement assertion and significance?',
    options: [
      {
        id: 'opt-a',
        text: 'SIGNIFICANT RISK: Revenue Occurrence/Cut-Off (₹200 L, zero sell-through, ₹60 L PBT > ₹30 L OM), Receivables Valuation/Existence & Inventory Completeness.',
      },
      {
        id: 'opt-b',
        text: 'Rank as LOW RISK affecting only Cash Flow classification, because delivery challans confirm physical dispatch from Kochi warehouse and any 90-day returns belong solely to FY 2026–27.',
      },
      {
        id: 'opt-c',
        text: 'Assign solely to Purchases Completeness and Payroll Accuracy, because promotional discounts are marketing expenses unrelated to revenue Occurrence or debtor Valuation.',
      },
      {
        id: 'opt-d',
        text: 'Treat #MSCG-Q4-2026 as a trivial disclosure note below CTT (₹1.50 L) since 70% COGS was already matched against the ₹200.00 L sales invoices.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-05', 'ex-03'],
    weight: 1.5,
    standardReference: 'SA 315 (Significant Risks, Fraud Revenue Risk & Assertion Mapping)',
    debriefExplanation:
      'SA 315 defines a significant risk as an identified and assessed risk of material misstatement requiring special audit consideration (often tied to non-routine transactions, fraud pressure, or management override). Here, #MSCG-Q4-2026 (#MSC-941..944) carries ₹60.00 L PBT overstatement (2.00× OM) engineered via manual overrides and an off-system circular—creating Significant Risk on Revenue (Occurrence / Cut-Off), Trade Receivables (Existence / Valuation), and Inventory (Completeness for unsold stock sitting with distributors).',
    hints: {
      level1:
        'Check which financial statement assertions are overstated when ₹200.00 L of conditional "pay-on-sell-through" stock is booked as outright March sales.',
      level2:
        'Revenue (Occurrence / Cut-Off), Trade Receivables (Existence / Valuation), Inventory (Completeness)—and check whether ₹60.00 L PBT + fraud/override indicators trigger a Significant Risk.',
      level3:
        'Rank as SIGNIFICANT RISK hitting Revenue Occurrence & Cut-Off (₹200 L / ₹60 L PBT), Receivables Existence/Valuation, and Inventory Completeness.',
    },
  },
  {
    id: 'dec-03',
    stage: 'confrontation',
    title: 'Pushback 1 — VP Sales Claims Signed Delivery Challans Guarantee Revenue Recognition',
    context:
      'Confronted with #MSCG-Q4-2026 (EX-05), VP Sales Raghavendra Menon defends leaving #MSC-941..944 (₹200.00 L) in FY 2025–26 revenue because physical stock left the Kochi factory gate.',
    dialogue: [
      {
        speaker: 'Raghavendra Menon',
        role: 'VP Sales & Commercial',
        statement:
          'Every truck carrying #MSC-941 to #MSC-944 cleared our Kochi gate with signed stockist delivery challans and valid e-way bills before 30 March! Accounting looks at physical dispatch, not internal marketing circulars. Why treat ₹200 Lakhs as a high revenue risk?',
      },
      {
        speaker: 'Engagement Partner Arvind Nair',
        role: 'Engagement Partner',
        statement:
          'Remember what the circular actually promised distributors on returns and payment timing. How do AS 9 / Ind AS 115 and SA 315 answer his argument?',
      },
    ],
    prompt:
      'How should the audit team respond to VP Sales Menon’s delivery-challan argument?',
    options: [
      {
        id: 'opt-a',
        text: 'Reject: under AS 9 / Ind AS 115, 100% 90-day return & zero sell-through mean no transfer of risk/control—₹200 L is consignment stock.',
      },
      {
        id: 'opt-b',
        text: 'Accept physical dispatch as conclusive proof of revenue Occurrence and simply disclose the 90-day return guarantee as a non-adjusting subsequent event without altering ₹600.00 L Draft PBT.',
      },
      {
        id: 'opt-c',
        text: 'Recognise 50% (₹100.00 L) of the scheme invoices arbitrarily in FY 2025–26 so Malabar Spice avoids breaching its ₹580.00 L bank term-loan covenant.',
      },
      {
        id: 'opt-d',
        text: 'Ignore the circular because it was stamped "DO NOT CIRCULATE TO STATUTORY AUDITORS" and stored outside the accounting ERP.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-05', 'ex-02', 'ex-01'],
    weight: 1.5,
    standardReference: 'SA 315, SA 240 & AS 9 / Ind AS 115 (Transfer of Risks/Control)',
    debriefExplanation:
      'Physical dispatch and e-way bills prove movement, not economic sale. Under AS 9 / Ind AS 115, when distributors have an unconditional 100% 90-day return right and pay strictly on retail sell-through—with ₹0.00 sell-through by 31 March—risks/rewards and control remain with Malabar Spice. All ₹200.00 L revenue (₹60.00 L PBT) is prematurely recognised.',
    hints: {
      level1:
        'Does an e-way bill or gate challan transfer economic risks/rewards when the buyer can return 100% unsold goods and owes zero rupees until retail sale?',
      level2:
        'Apply substance over form under AS 9 / Ind AS 115: consignment/conditional sale with zero sell-through by 31 March cannot be booked as outright revenue.',
      level3:
        'Reject the challan claim: zero risk/control transfer under unconditional 90-day pay-on-sell-through terms means ₹200.00 L cannot be recognised.',
    },
  },
  {
    id: 'dec-04',
    stage: 'confrontation',
    title: 'Pushback 2 — CFO Requests Control Reliance Instead of Substantive Testing',
    context:
      'CFO Priya Subramanian argues that Step 4 automated Tally billing controls work reliably and urges the audit team to rely on OTC controls rather than performing heavy substantive procedures on debtors and Q4 schemes.',
    dialogue: [
      {
        speaker: 'Priya Subramanian',
        role: 'Chief Financial Officer',
        statement:
          'Our ERP automatically matches e-way bills to invoices! You do not need external stockist confirmations, subsequent return inspections, or credit-override audits—just test control Step 4 and accept our ₹600.00 Lakh Draft PBT.',
      },
    ],
    prompt:
      'What is the mandatory SA 315 / SA 330 audit response to CFO Subramanian’s control-reliance proposal?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse reliance: broken ITGCs (SALES_ADMIN, Excel) mean HIGH control risk; Significant Risk needs confirmations, return checks & ₹60 L reversal.',
      },
      {
        id: 'opt-b',
        text: 'Rely on Step 4 automated ERP billing controls after getting a verbal promise from VP Sales that the shared SALES_ADMIN password will be changed next financial year.',
      },
      {
        id: 'opt-c',
        text: 'Perform only high-level gross margin percentage checks (30.00% steady GP) and waive external debtor confirmations for #MSC-941..944 to preserve audit efficiency.',
      },
      {
        id: 'opt-d',
        text: 'Test 25 automated invoices from Q1 (April–June 2025) to prove control effectiveness for the entire year and omit testing March 2026 manual overrides.',
      },
    ],
    correctOptionId: 'opt-a',
    relevantExhibitIds: ['ex-02', 'ex-04', 'ex-05', 'ex-06'],
    weight: 1.5,
    standardReference: 'SA 315 (Control Design/Implementation) & SA 330 (Significant Risk Responses)',
    debriefExplanation:
      'Under SA 315, evaluating control design and implementation comes BEFORE deciding whether to rely on controls. Here, open PY-01 shared SALES_ADMIN logins, unlogged March credit overrides (EX-02), and an offline Excel scheme tracker (EX-06) make control risk HIGH—controls are neither properly designed nor operating effectively. Moreover, under SA 330, Significant Risks ALWAYS require substantive procedures directly responsive to the risk (here direct distributor confirmations verifying scheme return rights, post-year-end credit notes/sell-through inspection, and ₹200 L revenue / ₹60 L PBT adjustment or SA 705 qualification).',
    hints: {
      level1:
        'Check EX-02, EX-04 (PY-01), and EX-06: are Malabar Spice’s OTC and ITGCs effective enough to reduce substantive testing?',
      level2:
        'Under SA 315 / SA 330, when ITGCs and credit overrides fail and a Significant Risk exists, control reliance is prohibited—substantive procedures must address the risk directly.',
      level3:
        'Refuse control reliance due to broken ITGC/OTC controls; classify as Significant Risk requiring external confirmations, post-year-end return/sell-through checks, and ₹60.00 L reversal.',
    },
  },
];

export const GAP_SA315_TESTING_WORKBOOK: TestingWorkbookConfig = {
  samplePrompt:
    'Inspect at least 6 business, process-walkthrough, ITGC, and financial items (EX-01 through EX-08) to flag assertion-level risks, uncover #MSCG-Q4-2026, and record 3 Condition / Criteria / Effect workpapers.',
  minSamplesRecommended: 6,
  sampleItems: [
    {
      id: 'smp-01',
      referenceCode: 'OTC-01',
      area: 'Customer Onboarding Control (EX-02)',
      description: 'Step 1: Stockist GSTIN, FSSAI & Master Data Setup',
      recordedAmountLabel: '180 Active Stockists',
      vouchingResult:
        'LOW RISK / EFFECTIVE: Tested onboarding workflow in EX-02; dual verification of GSTIN and FSSAI records confirmed cleanly. Not the source of Q4 scheme misstatement.',
      linkedExhibitId: 'ex-02',
      hasException: false,
    },
    {
      id: 'smp-02',
      referenceCode: 'OTC-02',
      area: 'Credit Override & Open PY-01 (EX-02 / EX-04)',
      description: 'Step 2: Shared "SALES_ADMIN" ID Overriding March Credit Blocks',
      recordedAmountLabel: '4 Invoices = ₹200.00 L',
      vouchingResult:
        'HIGH CONTROL & ITGC RISK: Open PY-01 weakness (EX-04) allowed VP Sales to bypass automated credit locks without audit logs or CFO sign-off for #MSC-941..944—indicating management override & Receivables Valuation risk.',
      linkedExhibitId: 'ex-04',
      hasException: true,
    },
    {
      id: 'smp-03',
      referenceCode: 'OTC-03',
      area: 'Hidden Revenue Scheme (EX-02 + EX-05)',
      description: 'Q4 "Zero-Risk Vishu Shelf-Fill" Circular (#MSCG-Q4-2026) vs EX-01 Claim',
      recordedAmountLabel: '₹200 L Rev · ₹60 L PBT',
      vouchingResult:
        'SIGNIFICANT RISK (HIDDEN TWIST): Contradicts EX-01 ("no returns/schemes"). Grants 100% 90-day unconditional return & pay-on-sell-through rights with ₹0.00 sell-through by 31 Mar. Premature Revenue (Occurrence/Cut-Off), overstated Debtors (Existence/Valuation), understated Inventory (Completeness).',
      linkedExhibitId: 'ex-05',
      hasException: true,
    },
    {
      id: 'smp-04',
      referenceCode: 'ITG-04',
      area: 'Off-System Excel Tracker (EX-06)',
      description: 'Tally Auto-Billing Blind to Offline Sales-Head Side Letters',
      recordedAmountLabel: '100% Outside ERP',
      vouchingResult:
        'CONTROL DESIGN FAILURE: ERP Step 4 posts revenue purely on gate e-way bills while side-letter return guarantees sit in a password-protected Excel file on VP Sales’ laptop. Control reliance is impossible.',
      linkedExhibitId: 'ex-06',
      hasException: true,
    },
    {
      id: 'smp-05',
      referenceCode: 'ANL-05',
      area: 'Analytical Procedures — Debtors & Covenant (EX-03)',
      description: 'Debtors Jump +53.09% (44.8 → 56.6 Days) vs ₹580 L Bank PBT Floor',
      recordedAmountLabel: '₹2,480.00 L Debtors · ₹600 L PBT',
      vouchingResult:
        'SIGNIFICANT ANALYTICAL RISK INDICATOR: Receivables grew 2.5× faster than revenue (+53.09% vs +21.21%) while Draft PBT (₹600 L) barely clears the ₹580 L covenant (Adjusted PBT = ₹540 L breaches covenant!).',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-06',
      referenceCode: 'INV-06',
      area: 'Seasonal Inventory Valuation (EX-03 / EX-04)',
      description: 'PY-02 Festive Spice Gift-Box Obsolescence Risk (Closing ₹1,840 L)',
      recordedAmountLabel: '₹1,840.00 L Closing Stock',
      vouchingResult:
        'MODERATE ASSERTION RISK (VALUATION & COMPLETENESS): Open PY-02 seasonal pack obsolescence risk persists; plus ₹140.00 L COGS tied to un-sold #MSC-941..944 consignment stock must be restored to Closing Inventory.',
      linkedExhibitId: 'ex-03',
      hasException: true,
    },
    {
      id: 'smp-07',
      referenceCode: 'PY-03',
      area: 'Vendor Bank Master Dual-Check (EX-04)',
      description: 'Prior-Year Maker-Checker Control Remediated Since August 2025',
      recordedAmountLabel: '0 Exceptions',
      vouchingResult:
        'CLEAN / REMEDIATED: Maker-checker enforcement on supplier bank updates verified effective since Aug 2025. No current-year exception.',
      linkedExhibitId: 'ex-04',
      hasException: false,
    },
    {
      id: 'smp-08',
      referenceCode: 'DST-08',
      area: 'Mill Power & FSSAI Renewals (EX-07 / EX-08)',
      description: 'Routine Grinding Electricity (₹3.40 L) & FSSAI/Pest AMC (₹0.75 L)',
      recordedAmountLabel: '₹3.40 L & ₹0.75 L',
      vouchingResult:
        'CLEAN DISTRACTORS: Metered utility bills and valid FSSAI/pest-control invoices agreed cleanly with zero assertion or compliance risk.',
      linkedExhibitId: 'ex-07',
      hasException: false,
    },
  ],
  findingSlots: [
    {
      id: 'fnd-01',
      title: 'Finding 1 — Entity Covenant Pressure, Analytical Surge & ITGC Override Gaps',
      prompt:
        'Synthesise entity pressure (EX-01), analytical anomalies (EX-03), open PY-01 (EX-04), and ITGC gaps (EX-06).',
      conditionPlaceholder: 'Cite ₹580 L covenant, 56.6 Debtor Days, open SALES_ADMIN login & Excel tracker...',
      criteriaPlaceholder: 'Cite SA 315 entity understanding, analytical procedures & ITGC evaluation...',
      effectPlaceholder: 'Explain elevated inherent & control risk and prohibition of control reliance...',
      modelCondition:
        'Malabar Spice faces a ₹580.00 L bank PBT floor (EX-01), Trade Receivables rose 53.09% to ₹2,480.00 L (56.6 vs 44.8 days, EX-03), and open PY-01 shared "SALES_ADMIN" IDs plus an off-system Excel scheme file (EX-04, EX-06) bypassed automated credit locks.',
      modelCriteria:
        'SA 315 requires connecting entity incentives, analytical red flags, and ITGC design/implementation failures before assessing Risk of Material Misstatement (RMM).',
      modelEffect:
        'Assesses Control Risk at HIGH across Order-to-Cash, forbidding reliance on automated billing Step 4 and alerting the team to late-March revenue/receivable risk.',
    },
    {
      id: 'fnd-02',
      title: 'Finding 2 — Hidden Twist: Undisclosed Q4 Revenue Scheme (#MSCG-Q4-2026) & ₹60.00 L Impact',
      prompt:
        'Document how EX-02 + EX-05 uncovered the hidden revenue risk and quantify its PBT and covenant impact.',
      conditionPlaceholder: 'Contrast EX-01 "no returns" claim with EX-02 overrides & EX-05 90-day return circular...',
      criteriaPlaceholder: 'Cite SA 315 significant risk & AS 9 / Ind AS 115 risk/control transfer...',
      effectPlaceholder: 'Quantify ₹200 L scheme revenue, ₹60 L PBT overstatement & ₹540 L Adjusted PBT...',
      modelCondition:
        'Although EX-01 claimed outright 30-day non-returnable sales, EX-02 flagged ₹200.00 L overridden March invoices (#MSC-941..944) and EX-05 (#MSCG-Q4-2026) proved unconditional 90-day 100% return & pay-on-sell-through rights with ₹0.00 retail sell-through by 31 March.',
      modelCriteria:
        'Under SA 315, undisclosed non-routine terms triggered by covenant pressure constitute a Significant Risk; under AS 9 / Ind AS 115, revenue cannot be recognised before risks/rewards or control transfer.',
      modelEffect:
        'Draft Revenue is overstated by ₹200.00 Lakhs and Draft PBT by ₹60.00 Lakhs (2.00× OM of ₹30.00 L), lowering Adjusted PBT to ₹540.00 Lakhs and triggering a breach of the ₹580.00 L loan covenant.',
    },
    {
      id: 'fnd-03',
      title: 'Finding 3 — SA 315 Assertion-Level Risk Register & Substantive Audit Response',
      prompt:
        'Map the identified risks to exact financial statement assertions and specify SA 330 substantive procedures.',
      conditionPlaceholder: 'Map Revenue, Trade Receivables & Inventory to exact assertions & risk ranks...',
      criteriaPlaceholder: 'Cite SA 315 assertion framework & SA 330 mandatory substantive response...',
      effectPlaceholder: 'List direct confirmations, post-year-end return checks & ₹60 L reversal...',
      modelCondition:
        'Unrecorded return obligations, uncollected March stockist balances, and unadjusted seasonal/consignment stock affect multiple balance sheet and P&L assertions simultaneously.',
      modelCriteria:
        'SA 315 requires assessing RMM at the assertion level (Significant vs Moderate/Low), and SA 330 mandates direct substantive testing for Significant Risks without control reliance.',
      modelEffect:
        'Rank Significant Risk on Revenue (Occurrence / Cut-Off) and Trade Receivables (Existence / Valuation), Moderate/High on Inventory (Completeness for ₹140 L consigned stock & NRV Valuation per PY-02); send external confirmations noting side agreements, test post-31-March returns/cash receipts, and propose reversing ₹200 L sales / ₹60 L PBT (or SA 705 qualification if refused).',
    },
  ],
};
