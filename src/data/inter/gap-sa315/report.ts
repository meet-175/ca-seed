import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA315_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 315 Identifying & Assessing Risks of Material Misstatement',
    penaltyPoints: 3,
    summary:
      'A concise refresher on connecting entity understanding, process walkthroughs, IT general controls (ITGCs), assertion mapping, and Significant Risk ranking under SA 315.',
    keyPoints: [
      'Understanding the Entity & Analytical Procedures (SA 315): Always connect business objectives/covenants (e.g., bank PBT floors) with analytical flags (e.g., Trade Receivables growing much faster than Revenue).',
      'Walkthroughs & IT General Controls (ITGCs): Walking a transaction from order to GL checks whether controls are designed and implemented. Shared admin passwords and offline Excel side-trackers break control reliability, preventing control reliance under SA 330.',
      'Risk Assessment by Assertion: Map risks precisely—premature consignment billing hits Revenue Occurrence & Cut-Off, Trade Receivables Existence & Valuation, and Inventory Completeness (plus NRV Valuation on seasonal stock).',
      'Significant Risks (SA 315): Risks involving fraud pressure, non-routine schemes, management override, or major judgment require special audit consideration and mandatory direct substantive procedures (cannot be addressed via controls alone).',
    ],
    references: [
      'SA 315 — Identifying and Assessing the Risks of Material Misstatement Through Understanding the Entity and Its Environment',
      'SA 330 — The Auditor’s Responses to Assessed Risks',
      'SA 240 — Presumed Risk in Revenue Recognition & Management Override',
      'AS 9 / Ind AS 115 — Revenue Transfer of Risks, Rewards & Control',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine mill utility/FSSAI invoices from entity briefings, OTC process walkthroughs, draft FS ratios, prior-year findings, sales scheme circulars, and IT control notes.',
      level2:
        'Do not stop at EX-01’s "outright non-returnable sales" claim—match Step 2 of EX-02 (manual March overrides) against Circular #MSCG-Q4-2026 in EX-05.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (routine electricity log ₹3.40 L) and EX-08 (FSSAI/pest AMC ₹0.75 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Compute Overall Materiality from EX-03’s Draft PBT (5% benchmark) and link covenant pressures, debtor days, and open PY-01 ITGC overrides.',
      level2:
        'Check EX-01 (₹580 L covenant), EX-03 (Debtor Days 44.8 → 56.6), and EX-04/EX-06 (shared SALES_ADMIN login + offline Excel).',
      level3:
        'Overall Materiality = 5% × ₹600.00 L = ₹30.00 Lakhs; combine covenant pressure, +53.09% receivables jump, open PY-01 overrides, and Excel scheme tracking.',
    },
    testing: {
      level1:
        'In EX-05, isolate the gross profit (PBT impact) embedded in the ₹200.00 L conditional Q4 scheme invoices where zero retail sell-through occurred.',
      level2:
        'PBT overstatement = Revenue (₹200.00 L) minus 70% COGS (₹140.00 L); then test Adjusted PBT against the ₹580.00 L bank covenant.',
      level3:
        'Scheme PBT Overstatement = 200.00 − 140.00 = ₹60.00 L (2.00× OM); Adjusted PBT = 600.00 − 60.00 = ₹540.00 L (breaches ₹580.00 L covenant); rank Revenue Occurrence/Cut-Off & Debtors Existence/Valuation as Significant Risks.',
    },
    confrontation: {
      level1:
        'Physical delivery challans do not prove economic sale when a secret circular grants 100% 90-day return & pay-on-sell-through rights, and broken ITGCs block control reliance.',
      level2:
        'Check AS 9 / Ind AS 115 transfer of control vs physical dispatch, and check SA 315/330 bans on relying on overridden ERP controls.',
      level3:
        'Reject both pushbacks: reverse ₹200.00 L scheme revenue / ₹60.00 L PBT (zero sell-through), decline control reliance on broken SALES_ADMIN/Excel controls, and apply substantive confirmations & post-year-end return checks.',
    },
    'written-report': {
      level1:
        'Present a structured SA 315 Risk Register by Assertion covering Business/ITGC understanding, #MSCG-Q4-2026 findings, Assertion & Rank table, and Substantive Response.',
      level2:
        'Quote exact numbers: ₹600.00 L Draft PBT, ₹30.00 L OM, ₹200.00 L scheme billing (₹140.00 L COGS, ₹60.00 L PBT), ₹540.00 L Adjusted PBT vs ₹580.00 L covenant, and 44.8 → 56.6 Debtor Days.',
      level3:
        'Map Revenue (Occurrence & Cut-Off = Significant Risk), Trade Receivables (Existence & Valuation = Significant Risk), Inventory (Completeness & NRV Valuation = Moderate/High Risk), prohibit control reliance, and specify confirmations + return checks.',
    },
  },
};

export const GAP_SA315_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 315 Assertion-Level Audit Risk Register & Planned Substantive Response',
    prompt:
      'Prepare an SA 315 Risk Register Memorandum for Engagement Partner Engagement Partner Arvind Nair documenting: (1) business pressures, analytical flags, and ITGC weaknesses at Malabar Spice & Consumer Goods Pvt. Ltd., (2) discovery and quantified impact of the undisclosed Q4 Shelf-Fill Scheme (#MSCG-Q4-2026), (3) risk mapping and ranking by financial statement assertion (Significant vs Moderate/Low), and (4) rejection of control reliance plus planned SA 330 substantive audit procedures.',
    guidanceNote:
      'Cite exact exhibit codes (EX-01 to EX-06), reconciled figures (₹16,000 L revenue, ₹600 L Draft PBT, ₹30 L OM, ₹2,480 L debtors / 56.6 days, ₹200 L scheme / ₹60 L PBT, ₹540 L Adjusted PBT vs ₹580 L covenant), map assertions cleanly, and mark revenue-standard nuances VERIFY.',
    recommendedWords: '190–270 words',
    minWordCount: 133,
    modelAnswer: [
      'SA 315 AUDIT RISK REGISTER — MALABAR SPICE & CONSUMER GOODS PVT. LTD. (FY 2025–26)',
      '1. Entity Understanding, Analytical Red Flags & ITGC Environment: Malabar Spice faces a ₹580.00 Lakh bank term-loan PBT covenant against Draft PBT of ₹600.00 Lakhs (Overall Materiality ₹30.00 L). Trade Receivables jumped 53.09% YoY to ₹2,480.00 Lakhs (56.6 vs 44.8 days, EX-03) vs 21.21% sales growth. Open PY-01 shared "SALES_ADMIN" ERP IDs allowed unlogged March credit overrides (EX-02, EX-04), while Tally billing ignores an offline Excel scheme tracker (EX-06).',
      '2. Hidden Revenue Scheme Discovery (#MSCG-Q4-2026): Although EX-01 claimed outright non-returnable credit sales, cross-checking EX-02 (#MSC-941..944 manual overrides) with EX-05 exposed ₹200.00 Lakhs of March billings carrying 100% 90-day unconditional return and pay-on-sell-through rights, with ₹0.00 retail sell-through at 31 March. Under AS 9 / Ind AS 115, risks/rewards and control did not transfer on gate challans alone—overstating Revenue by ₹200.00 L and Draft PBT by ₹60.00 Lakhs (2.00× OM; Adjusted PBT = ₹540.00 Lakhs, breaching the ₹580.00 L covenant).',
      '3. Risk Register Ranked by Assertion:',
      '• SIGNIFICANT RISK — Revenue from Operations (Occurrence & Cut-Off): Concealed conditional Q4 scheme and management override incentive.',
      '• SIGNIFICANT RISK — Trade Receivables (Existence & Valuation/Allowance): Uncollectible pay-on-sell-through March balances inflating Debtor Days to 56.6 days.',
      '• MODERATE / HIGH RISK — Inventory (Completeness & Valuation/NRV): ₹140.00 L unsold stock with stockists omitted from closing inventory, plus recurring PY-02 seasonal gift-box obsolescence.',
      '• LOW RISK — Purchases/Payroll & Utilities (EX-04 PY-03 remediated; EX-07/08 routine).',
      '4. Control Reliance & Substantive Strategy (SA 330): Control reliance is rejected due to broken ITGCs and overrides. Execute direct substantive procedures: obtain external stockist confirmations covering return side-letters, inspect post-year-end sell-through/credit notes, verify physical consigned inventory, and propose reversing ₹200.00 L revenue / ₹60.00 L PBT (or qualify under SA 705 if unadjusted).',
    ],
    keyTerms: [
      { term: 'Occurrence', aliases: ['Cut-Off', 'Cut-off'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Valuation', aliases: ['Existence', 'Completeness'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Significant Risk', aliases: ['significant risk'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'MSCG-Q4-2026', aliases: ['Shelf-Fill', '90-day'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '60.00', aliases: ['200.00', '540.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'SALES_ADMIN', aliases: ['ITGC', 'override'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'substantive', aliases: ['control reliance'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Business Pressures, Analytical Flags & ITGC Gaps',
        detail:
          'Links ₹580 L bank covenant, 53.09% receivables spike (56.6 days), open PY-01 SALES_ADMIN login, and off-system Excel scheme tracker.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Undisclosed Q4 Scheme Discovery (#MSCG-Q4-2026) & Reconciled Math',
        detail:
          'Connects EX-02 overrides to EX-05 circular, showing ₹200.00 L conditional sales, ₹60.00 L PBT overstatement (> ₹30.00 L OM), and ₹540.00 L Adjusted PBT.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Assertion-Level Risk Register & Significant Risk Ranking',
        detail:
          'Ranks Revenue (Occurrence/Cut-Off) and Receivables (Existence/Valuation) as Significant Risks, plus Inventory (Completeness & NRV Valuation).',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'Rejection of Control Reliance & Substantive Response',
        detail:
          'Refuses delivery-challan/control-reliance claims under AS 9 / Ind AS 115 and SA 330, specifying confirmations, post-year-end return checks, and ₹60.00 L reversal.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Structure cleanly into four parts: Entity/ITGC Drivers, Hidden Q4 Scheme & Numbers, Assertion Risk Register (Ranked), and No-Control-Reliance Substantive Plan.',
      level2:
        'Quote exact numbers: ₹600.00 L Draft PBT, ₹30.00 L OM, ₹580.00 L bank covenant, ₹200.00 L scheme billing, ₹60.00 L PBT overstatement, ₹540.00 L Adjusted PBT, and 56.6 Debtor Days.',
      level3:
        'Explicitly rank Revenue Occurrence/Cut-Off and Receivables Existence/Valuation as Significant Risks, include Inventory Completeness/Valuation, reject control reliance, and list stockist confirmations + post-March return tests.',
    },
  },
];

export const GAP_SA315_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Entity Covenant Pressure, Debtors Analytical Spike & Unresolved ITGC Gaps',
    summary:
      'Connected the ₹580.00 L bank PBT covenant (EX-01), +53.09% Trade Receivables jump (44.8 → 56.6 days, EX-03), open PY-01 shared SALES_ADMIN IDs (EX-04), and offline Excel scheme tracking (EX-06).',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    standardReference: 'SA 315 (Understanding the Entity, Analytical Procedures & IT Environment)',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-02', 'smp-04', 'smp-05'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Undisclosed Q4 Shelf-Fill Scheme (#MSCG-Q4-2026 = ₹60.00 L PBT)',
    summary:
      'Cross-checked EX-02 Order-to-Cash overrides (#MSC-941..944) against EX-05 circular to uncover ₹200.00 L of 90-day pay-on-sell-through stockist billings with zero retail sell-through—overstating PBT by ₹60.00 L (Adjusted PBT ₹540.00 L, breaching covenant).',
    provingExhibitIds: ['ex-02', 'ex-05', 'ex-03'],
    standardReference: 'SA 315 (Significant Risks) & AS 9 / Ind AS 115',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-05'],
    detectionSampleIds: ['smp-03'],
  },
  {
    id: 'iss-03',
    title: 'Assertion-Level Risk Ranking & Rejection of Physical Gate-Challan Argument',
    summary:
      'Mapped Significant Risks to Revenue (Occurrence/Cut-Off) and Trade Receivables (Existence/Valuation) plus Inventory (Completeness & PY-02 NRV Valuation), rejecting VP Sales Menon’s claim that gate challans override 90-day unconditional return terms.',
    provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
    standardReference: 'SA 315 (Assertion Mapping) & AS 9 / Ind AS 115',
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionSampleIds: ['smp-06'],
  },
  {
    id: 'iss-04',
    title: 'Rejection of OTC Control Reliance & Mandatory SA 330 Substantive Strategy',
    summary:
      'Refused CFO Subramanian’s demand to rely on broken Tally billing Step 4 controls given shared SALES_ADMIN overrides and offline Excel tracking, designing substantive confirmations and post-year-end return checks.',
    provingExhibitIds: ['ex-02', 'ex-04', 'ex-06'],
    standardReference: 'SA 315 (Control Design/Implementation) & SA 330 (Significant Risk Responses)',
    detectionDecisionIds: ['dec-04'],
    detectionSampleIds: ['smp-02', 'smp-04'],
  },
];

export const GAP_SA315_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Why does SA 315 require a walkthrough of Order-to-Cash controls and inspection of commercial circulars rather than relying solely on management’s business briefing?',
    standardReference: 'SA 315 (Walkthroughs & Corroboration)',
    suggestedAnswer:
      'Management inquiries alone rarely reveal side letters, manual credit-limit overrides, or off-system promotional guarantees (such as #MSCG-Q4-2026 in EX-05). Performing a walkthrough from order to GL (EX-02) exposes where automated controls were bypassed (SALES_ADMIN) and confirms whether controls actually exist and are implemented as described.',
  },
  {
    id: 'fu-02',
    question:
      'What makes a risk a “Significant Risk” under SA 315, and why can the auditor never respond to one using tests of controls alone?',
    standardReference: 'SA 315 & SA 330',
    suggestedAnswer:
      'A Significant Risk is an assessed risk of material misstatement requiring special audit consideration—commonly arising from fraud risk (revenue recognition), non-routine transactions, management override, or complex estimates. Under SA 330, whenever an assessed risk is a Significant Risk, the auditor MUST perform substantive procedures specifically responsive to that risk (here stockist confirmations, subsequent return/sell-through checks, and ₹60.00 L reversal), and cannot rely on broken IT/OTC controls.',
  },
  {
    id: 'fu-03',
    question:
      'How do analytical procedures performed under SA 315 help detect premature revenue recognition like #MSC-941..944?',
    standardReference: 'SA 315 (Risk Assessment Analytical Procedures)',
    suggestedAnswer:
      'Comparing financial relationships reveals inconsistencies that point toward hidden misstatements: here Trade Receivables grew by +53.09% (from ₹1,620.00 L to ₹2,480.00 L, pushing Debtor Days from 44.8 to 56.6 days) while Revenue grew only +21.21%, signalling slow or conditional Q4 collections despite management claiming standard 30-day outright sales.',
  },
];
