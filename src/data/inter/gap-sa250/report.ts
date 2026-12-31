import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_SA250_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — SA 250 Laws, Non-Compliance & Audit Report Effect',
    penaltyPoints: 3,
    summary:
      'A concise refresher on how SA 250 classifies applicable laws, detects hidden non-compliance through legal fees, and governs communication and audit reporting.',
    keyPoints: [
      'Direct-Effect Laws (SA 250): Laws and regulations generally recognised to have a direct effect on determining material amounts and disclosures in the financial statements (e.g., Income Tax, TDS, CGST/SGST). The auditor must obtain sufficient appropriate audit evidence regarding compliance.',
      'Indirect-Effect Laws (SA 250): Other laws without a direct FS determination effect, where compliance may be fundamental to operating aspects, ability to continue business, or avoiding material penalties (e.g., Pollution Control Board Consents, Factories Act). Procedures are limited to inquiry of management/TCWG and inspecting regulatory correspondence and legal fees.',
      'Provision vs Contingent Disclosure: Confirmed tax/GST demands and probable non-stayed environmental compensation orders must be recognised as provisions (reducing PBT and increasing liabilities)—never buried solely as contingent liability notes or omitted for bank comfort.',
      'Communication & Report Effect: Intentional management non-compliance must be escalated promptly to independent TCWG (Audit Committee). Unadjusted material penalties or misleading notes require an SA 705 Qualified/Adverse Opinion; closure threats to a core unit require a separate SA 570 “Material Uncertainty Related to Going Concern” section (never Emphasis of Matter); and statutory external reporting duties (including Sec 143(12) assessment) must be evaluated with legal advice.',
    ],
    references: [
      'SA 250 — Consideration of Laws and Regulations in an Audit of Financial Statements',
      'SA 501 — Audit Evidence: Litigation and Claims (Legal Fee Inspection & Counsel Inquiry)',
      'SA 570 — Going Concern & SA 705 — Modifications to the Opinion',
      'AS 29 / Ind AS 37 & Section 143(12) Companies Act, 2013',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Do not rely solely on the Company Secretary’s compliance register or Finance’s notice list—check GL 54120 (Legal & Professional Fees) for hidden litigation.',
      level2:
        'Compare Unit-III’s entry in EX-02 ("NIL show-cause or closure notices") with Voucher #LF-219 in EX-03 and Adv. R.K. Malhotra’s reply in EX-05.',
      level3:
        'Flag EX-01, EX-02, EX-03, EX-04, EX-05, and EX-06 as key evidence. Leave EX-07 (routine boiler certificates, ₹0.65 L < CTT) and EX-08 (ISO 9001 invoice, ₹0.90 L < CTT) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Sort the four regulatory domains cleanly into SA 250 direct-effect laws (determining tax/GST balances) versus indirect-effect laws (governing plant operating licences).',
      level2:
        'Income Tax/TDS and CGST orders determine P&L tax charges and liabilities directly; GPCB environmental consents keep Unit-III legally open.',
      level3:
        'Classify TDS (#IT-TDS-2026-14) and GST (#GST-DRC-2026-31) as Direct-Effect Laws, and GPCB pollution / Factories Act rules as Indirect-Effect Laws requiring inquiry and correspondence/legal-fee inspection.',
    },
    testing: {
      level1:
        'Add the two unprovided Direct-Effect demands in EX-01 first, then inspect EX-03 (#LF-219) and EX-05 for the undisclosed GPCB compensation order.',
      level2:
        'Check EX-05: since High Court refused stay on #GPCB-ENV-2026-88, ₹38.00 L is a probable liability alongside ₹26.00 L tax/GST (excluding future ₹42.00 L scrubber capex from past provisions).',
      level3:
        'Omitted Direct-Effect = 14.50 + 11.50 = ₹26.00 L; Total Provisions = 26.00 + 38.00 = ₹64.00 L; Adjusted PBT = 480.00 − 64.00 = ₹416.00 L; Hidden Twist = EX-03 #LF-219 vs EX-02.',
    },
    confrontation: {
      level1:
        'Bank working-capital renewal never permits concealing an active closure notice or omitting ₹64.00 L of probable liabilities.',
      level2:
        'Escalate intentional concealment by Plant Director Desai & CFO Dave directly to Audit Committee Chair Meera Parekh (TCWG), and separate SA 705 modification from SA 570 Going Concern.',
      level3:
        'Reject management suppression; brief Audit Committee Chair Meera Parekh; require ₹64.00 L provisions & Unit-III disclosure or issue an SA 705 Qualified/Adverse Opinion plus separate SA 570 Going Concern assessment and legal-counsel evaluation of external reporting.',
    },
    'written-report': {
      level1:
        'Organise your Non-Compliance Memo into four clear blocks: SA 250 Law Sorting, Hidden #LF-219/#GPCB-ENV-2026-88 Math, Provision vs Disclosure & TCWG Escalation, and Audit Report / External Duties.',
      level2:
        'Quote exact amounts: ₹14.50 L TDS + ₹11.50 L GST = ₹26.00 L Direct-Effect; ₹38.00 L GPCB compensation = ₹64.00 L total provisions; Adjusted PBT = ₹416.00 L; Unit-III = ₹5,400 L (38.03% sales).',
      level3:
        'State SA 705 (Qualified/Adverse if unadjusted), separate SA 570 Material Uncertainty Related to Going Concern (never EOM), TCWG escalation to Meera Parekh, and legal consultation on external/Sec 143(12) duties.',
    },
  },
};

export const GAP_SA250_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'SA 250 Non-Compliance Memorandum & Independent Auditor’s Report Effect',
    prompt:
      'Draft a formal audit memorandum for Engagement Partner Engagement Partner Arvind Nair and Audit Committee Chair Meera Parekh covering: (1) SA 250 sorting of Narmada Specialty Chemicals’ statutory notices into direct-effect vs indirect-effect laws, (2) discovery of the undisclosed pollution notice via the legal fees ledger and quantified provision adjustments vs disclosure, (3) response to management’s request to conceal Unit-III’s status from TCWG, and (4) impact on the Independent Auditor’s Report and external reporting.',
    guidanceNote:
      'Cite exact exhibit codes (EX-01 to EX-06), reconciled figures (₹480.00 L Draft PBT, ₹26.00 L direct-effect demands, ₹38.00 L GPCB compensation, ₹64.00 L combined provisions, ₹416.00 L Adjusted PBT, Unit-III ₹5,400 L / 38.03% sales), mark doubtful statutory/external reporting rules VERIFY, and never place Going Concern inside Emphasis of Matter.',
    recommendedWords: '180–260 words',
    minWordCount: 125,
    modelAnswer: [
      'MEMORANDUM — SA 250 NON-COMPLIANCE ASSESSMENT & AUDIT REPORT IMPACT',
      'To: Engagement Partner Arvind Nair (Engagement Partner) & Ms. Meera Parekh (Audit Committee Chair, Narmada Specialty Chemicals Pvt. Ltd.)',
      '1. Classification Under SA 250 (Direct vs Indirect Effect Laws): Confirmed demands #IT-TDS-2026-14 (₹14.50 L) and #GST-DRC-2026-31 (₹11.50 L) fall under direct-effect laws governing tax charges and liabilities, requiring sufficient appropriate evidence of compliance. Environmental pollution consents (GPCB) and Factories Act rules (#FAC-IND-2026-09 ₹0.80 L, complied cleanly) are indirect-effect laws fundamental to continuing operations, tested via inquiry, correspondence review, and legal-fee inspection.',
      '2. Cross-Exhibit Discovery (#LF-219) & Provision Adjustments: While EX-02 (Licence Register) and Draft Note 22 claim zero closure orders on Unit-III (whose Consent #CTO-ANK-2021-304 expired 31 Dec 2025), GL 54120 Legal Fees (EX-03 Voucher #LF-219, ₹4.80 L to Adv. R.K. Malhotra) and EX-05 uncovered undisclosed GPCB Order #GPCB-ENV-2026-88. With stay refused on 30 March 2026, the ₹38.00 L compensation is probable. Combined with ₹26.00 L unappealed direct-effect tax/GST demands, the Company must book ₹64.00 Lakhs of provisions (exceeding ₹24.00 L OM by 2.67×)—cutting Draft PBT from ₹480.00 Lakhs to ₹416.00 Lakhs—rather than treating them as contingent footnotes.',
      '3. Rejection of Management Concealment & TCWG Escalation: Plant Director Desai and CFO Dave intentionally ran Unit-III via an effluent bypass and withheld #GPCB-ENV-2026-88 from the Audit Committee (EX-04). Under SA 250, auditors must reject bank-renewal excuses and escalate promptly to independent TCWG (Audit Committee Chair Meera Parekh).',
      '4. Audit Report & External Duties: Unit-III accounts for ₹5,400.00 L (38.03%) of revenue and faces a 30-day shutdown requiring ₹106.00 L cash (₹64.00 L fines + ₹42.00 L ZLD scrubber) against ₹52.00 L cash headroom. If management refuses to book ₹64.00 L provisions and revise false Note 22, issue an SA 705 Qualified or Adverse Opinion (given pervasiveness across PBT and core-plant continuity). If Note 22 honestly discloses Unit-III Going Concern uncertainty, report it in a separate SA 570 “Material Uncertainty Related to Going Concern” section (never Emphasis of Matter). Finally, evaluate legal duties to report intentional statutory non-compliance externally (including Sec 143(12) assessment) after consulting legal counsel.',
    ],
    keyTerms: [
      { term: 'direct-effect', aliases: ['direct effect'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'indirect-effect', aliases: ['indirect effect'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'LF-219', aliases: ['GPCB-ENV-2026-88', 'legal fees'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '64.00', aliases: ['416.00', '38.00', '26.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'provision', aliases: ['provisions'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'Going Concern', aliases: ['SA 570'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: 'SA 705', aliases: ['Qualified', 'Adverse'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'SA 250 Classification: Direct-Effect vs Indirect-Effect Laws',
        detail:
          'Correctly classifies Tax/TDS and GST notices as direct-effect laws and GPCB Pollution Consent / Factories Act rules as indirect-effect laws fundamental to operations.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'Legal-Fee Discovery (#LF-219) & Reconciled Figures',
        detail:
          'Ties EX-02 omission to EX-03 #LF-219 & EX-05 (#GPCB-ENV-2026-88), quantifying ₹26.00 L direct demands, ₹38.00 L GPCB penalty, ₹64.00 L total provisions, and ₹416.00 L Adjusted PBT.',
        maxPoints: 3,
      },
      {
        id: 'r-03',
        criterion: 'Provision vs Contingent Disclosure & Rejection of Concealment',
        detail:
          'Requires Balance Sheet/P&L provisions (not footnote-only disclosure) and rejects management pressure to withhold Unit-III status from Audit Committee Chair.',
        maxPoints: 2,
      },
      {
        id: 'r-04',
        criterion: 'TCWG Escalation, Separate SA 570 Going Concern, SA 705 & External Reporting',
        detail:
          'Specifies prompt TCWG communication, SA 705 Qualified/Adverse impact if uncorrected, separate SA 570 Going Concern section (never EOM), and legal-counsel assessment of external/Sec 143(12) duties.',
        maxPoints: 3,
      },
    ],
    hints: {
      level1:
        'Follow four sections: (1) SA 250 sorting, (2) #LF-219 discovery & ₹26/₹38/₹64/₹416 L numbers, (3) provision + anti-suppression stance, (4) report & external impact.',
      level2:
        'Verify every figure: Draft PBT ₹480.00 L, Direct demands ₹26.00 L, GPCB ₹38.00 L, Total provisions ₹64.00 L, Adjusted PBT ₹416.00 L, Unit-III 38.03% revenue vs ₹52.00 L liquidity.',
      level3:
        'Conclude with TCWG escalation to Meera Parekh, SA 705 Qualified/Adverse opinion if unadjusted, separate SA 570 Going Concern section (never EOM), and legal-counsel evaluation of external reporting duties.',
    },
  },
];

export const GAP_SA250_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Direct-Effect Laws — Unprovided TDS & CGST Demands (₹26.00 Lakhs > ₹24.00 L OM)',
    summary:
      'Classified #IT-TDS-2026-14 (₹14.50 L) and #GST-DRC-2026-31 (₹11.50 L) as direct-effect statutory laws under SA 250 and proved via EX-03 #LF-195 that both are confirmed, non-appealed liabilities omitted from Draft FS.',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-06'],
    standardReference: 'SA 250 (Direct-Effect Laws) & AS 29 / Ind AS 37',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-01', 'smp-02', 'smp-05'],
  },
  {
    id: 'iss-02',
    title: 'Hidden Twist — Undisclosed GPCB Order #GPCB-ENV-2026-88 Found Only in Legal Fees (#LF-219)',
    summary:
      'Cross-checked Company Secretary’s Licence Register (EX-02 claiming zero closure notices) against Legal Fees Ledger Voucher #LF-219 (EX-03) and Adv. Malhotra’s reply (EX-05) to uncover ₹38.00 L probable compensation for running Unit-III unlicensed.',
    provingExhibitIds: ['ex-02', 'ex-03', 'ex-05'],
    standardReference: 'SA 250 (Indirect-Effect Laws & Correspondence/Legal-Fee Review) & SA 501',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02'],
    detectionRequiredExhibitIds: ['ex-02', 'ex-03'],
    detectionSampleIds: ['smp-04', 'smp-06'],
  },
  {
    id: 'iss-03',
    title: 'Intentional Management Concealment & Prompt Escalation to Independent TCWG',
    summary:
      'Refused Plant Director Desai and CFO Dave’s request (EX-04) to conceal Unit-III’s expired consent and #GPCB-ENV-2026-88 from Audit Committee Chair Meera Parekh to protect bank loan renewal.',
    provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
    standardReference: 'SA 250 (Communication of Intentional Non-Compliance with TCWG)',
    detectionDecisionIds: ['dec-03'],
  },
  {
    id: 'iss-04',
    title: 'Audit Report Effect (SA 705 & Separate SA 570 Going Concern) and External Reporting',
    summary:
      'Required ₹64.00 L provisions and truthful Note 22 disclosure, mapped Unit-III’s 30-day shutdown threat (38.03% revenue; ₹106.00 L cash hit vs ₹52.00 L liquidity) to SA 570 / SA 705, and evaluated external reporting duties with legal counsel.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'SA 250, SA 705, SA 570 & Legal-Counsel External Duty Assessment',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_SA250_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'How do the auditor’s responsibilities differ between “direct-effect” laws and “indirect-effect” laws under SA 250?',
    standardReference: 'SA 250',
    suggestedAnswer:
      'For laws having a direct effect on the determination of material amounts and disclosures in the financial statements (such as Income Tax / TDS and GST laws), the auditor must obtain sufficient appropriate audit evidence regarding compliance. For other laws without a direct FS determination effect—where compliance is fundamental to operating aspects, continuing business, or avoiding material penalties (such as environmental consents and factory licences)—the auditor performs specified procedures: inquiring of management and TCWG, and inspecting correspondence with relevant licensing or regulatory authorities (and scanning legal fees for hidden regulatory disputes).',
  },
  {
    id: 'fu-02',
    question:
      'Why is inspecting the General Ledger Legal & Professional Fees account a vital audit procedure under SA 250 and SA 501?',
    standardReference: 'SA 250 & SA 501',
    suggestedAnswer:
      'When management conceals a regulatory show-cause notice or closure order from the official compliance register and Note 22 (as happened with Order #GPCB-ENV-2026-88 in EX-02), the company’s external lawyers still bill fees to defend stay petitions or hearings. Inspecting legal-fee vouchers (such as GL 54120 #LF-219) and sending direct external counsel confirmations (EX-05) uncovers unrecorded non-compliance, litigation, and probable liabilities.',
  },
  {
    id: 'fu-03',
    question:
      'When management refuses to book a material penalty arising from non-compliance or fails to remediate an intentional shutdown-threatening violation, what steps must the auditor take?',
    standardReference: 'SA 250, SA 705 & SA 570',
    suggestedAnswer:
      'First, communicate intentional non-compliance promptly to independent TCWG (Audit Committee). Second, evaluate the impact on the financial statements: if material confirmed penalties or probable compensation orders (like ₹64.00 L here) remain unprovided or Note 22 remains misleading, express a Qualified or Adverse Opinion under SA 705; if the violation creates a Going Concern uncertainty that IS adequately disclosed, present a separate SA 570 “Material Uncertainty Related to Going Concern” section (never an Emphasis of Matter). Third, determine with legal advice whether law or professional ethics requires reporting the non-compliance to an outside authority or withdrawing from the engagement.',
  },
];
