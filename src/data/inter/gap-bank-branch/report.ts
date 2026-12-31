import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_BB_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — Bank Branch Statutory Audit & LFAR',
    penaltyPoints: 3,
    summary:
      'Review RBI IRAC NPA triggers, Drawing Power math, Inter-Branch window-dressing checks, HO-held SLR investments, and the strict split between MOC, Main Branch Report, and LFAR.',
    keyPoints: [
      'Drawing Power (DP) & Out-of-Order CC: Paid Stock = Gross Stock − Unpaid Creditors; add Eligible Debtors (< 90 days) and deduct Stipulated Margin % (here (380 − 100 + 120) × 75% = ₹300.00 L). A Cash Credit account overdue > 90 days or continuously exceeding DP is NPA.',
      'Year-End Window-Dressing Prohibited: Temporary Inter-Branch Suspense / clearing credits posted on 30 March and reversed early in April (here IBA-3003 ₹100.00 L) MUST be reversed back to expose true exposure (₹500.00 L) and NPA status.',
      'IRAC Provisioning: Standard General = 0.40%; Sub-Standard (Secured) = 15.00%; Doubtful D1 (1–3 yrs Secured) = 25.00%. Additional MOC Shortfall = Required Provision − Already Booked Provision.',
      'Branch Report + MOC vs LFAR: Cash (if tallied) and Branch proprietary Investments (usually Nil — held at HO Treasury) go into LFAR Sections I & III. LFAR NEVER substitutes for a quantitative MOC or SA 705 Qualified Main Branch Statutory Report.',
    ],
    references: [
      'RBI Master Circular on Prudential Norms on Income Recognition, Asset Classification & Provisioning (IRAC)',
      'ICAI Guidance Note on Audit of Banks & Revised Long Form Audit Report (LFAR) Format',
      'SA 700 / SA 705 (Main Statutory Branch Auditor’s Report & Modifications)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate routine branch admin items (locker rent & Q4 utility bills) from the Loan Sample, Stock Statements, Cash/Inter-Branch Reconciliation, Investments/LFAR format, and Management Emails.',
      level2:
        'Compare ADV-01 Godavari Castings in EX-01 (₹400.00 L Standard) against IBA-3003 in EX-03 (₹100.00 L 30 Mar credit reversed 02 Apr) and Drawing Power in EX-02.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (Locker Rent ₹3.80 L) and EX-08 (Utility Bills ₹1.25 L) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Compute Godavari Castings’ Drawing Power from EX-02 (deduct Unpaid Creditors ₹100 L first, add Debtors ₹120 L, apply 25% margin) and check Cash & HO Investments scope.',
      level2:
        'Paid Stock = 380 − 100 = 280; Eligible Security = 280 + 120 = 400; 75% after 25% margin = DP. Confirm Branch SLR investments sit centrally at HO Treasury.',
      level3:
        'ADV-01 Drawing Power = ₹300.00 Lakhs. Cash (₹48.50 L) is clean; Branch proprietary investments = Nil (HO Treasury); LFAR supplements MOC/Main Report.',
    },
    testing: {
      level1:
        'Restore IBA-3003 (₹100.00 L) onto ADV-01’s ₹400.00 L balance, then compute 15.00% Sub-Standard provision minus booked ₹1.60 L Standard provision.',
      level2:
        'True Balance = 400 + 100 = ₹500.00 L (104 days overdue > ₹300 L DP). Sub-Standard Provision = 15% × 500 = ₹75.00 L.',
      level3:
        'True Restored Balance = ₹500.00 Lakhs; Additional MOC Provision Shortfall = ₹73.40 Lakhs (75.00 − 1.60). Report ADV-03 (135d stock delay) & ₹4.20 L aged IBA in LFAR.',
    },
    confrontation: {
      level1:
        'Test Branch Manager Deshpande’s 31 March CBS snapshot excuse and Credit Head Gokhale’s LFAR-only suppression demand against EX-06.',
      level2:
        'Can a 30 March credit reversed 02 April prevent NPA downgrade? Can LFAR replace an MOC or a Qualified Main Branch Report when ₹73.40 L > ₹15 L Materiality?',
      level3:
        'Reject both pushbacks: pass MOC restoring ADV-01 to ₹500 L (+₹73.40 L provision), qualify Main Branch Report if unadjusted, and disclose full issues in LFAR.',
    },
    'written-report': {
      level1:
        'Organise your deliverable cleanly into Part 1 (LFAR Answers across Sec. I Cash, Sec. II Inter-Branch, Sec. III Investments, Sec. IV Advances) and Part 2 (Main Statutory Branch Report + MOC).',
      level2:
        'Cite exact verified numbers: Cash ₹48.50 L (< ₹50 L limit), HO Investments Nil (₹14 L collateral intact), IBA-3003 ₹100 L + ₹4.20 L aged IBA, ADV-01 ₹500 L / DP ₹300 L / MOC ₹73.40 L, and ADV-03 135-day stock delay.',
      level3:
        'Specify Qualified Opinion under SA 705 in the Main Branch Report if the ₹73.40 L MOC remains unadjusted (> ₹15.00 L Materiality), plus notes.',
    },
  },
};

export const GAP_BB_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Nashik Branch LFAR Responses (Sec. I–IV) & Statutory Branch Audit Report + MOC',
    prompt:
      'Complete the statutory deliverables for Narmada National Bank Ltd. — Nashik Industrial Main Branch (0418) as at 31 March 2026: (1) Draft specific LFAR Clause Responses covering Cash, Inter-Branch Accounts, Investments, and Advances; and (2) Draft the Main Statutory Branch Auditor’s Report Opinion/Basis section together with the Memorandum of Changes (MOC) assuming branch management resists the adjustment.',
    guidanceNote:
      'Include: (1) LFAR Sec. I Cash (₹48.50 L tallied cleanly within ₹50.00 L limit); (2) LFAR Sec. II Inter-Branch (4 aged entries ₹4.20 L > 6 months PLUS IBA-3003 ₹100.00 L window-dressing); (3) LFAR Sec. III Investments (Nil proprietary investments—managed at Mumbai HO Treasury; ₹14.00 L pledged NSCs verified); (4) LFAR Sec. IV Advances (ADV-01 Sub-Standard downgrade & ADV-03 135-day overdue stock statement); and (5) MOC (+₹100.00 L advances restoration to ₹14,300 L; +₹73.40 L provision shortfall) + SA 705 Qualified Main Branch Report if unadjusted.',
    recommendedWords: '250–350 words',
    minWordCount: 175,
    modelAnswer: [
      'PART 1 — LONG FORM AUDIT REPORT (LFAR) CLAUSE RESPONSES (NASHIK BRANCH 0418)',
      '• Section I (Cash): Physical vault and ATM cash verified on 31 March 2026 tallied exactly with GL at ₹48.50 Lakhs and remained within the ₹50.00 Lakhs cash retention limit.',
      '• Section II (Inter-Branch Accounts): Observed four legacy unreconciled entries > 6 months aggregating ₹4.20 Lakhs. Further detected temporary entry IBA-3003 (₹100.00 Lakhs credited 30 March 2026 to ADV-01 without HO backing and reversed 02 April 2026) requiring audit reversal.',
      '• Section III (Investments): Proprietary SLR/Non-SLR bank investments held at Branch = Nil (managed centrally at Mumbai Head Office Treasury). Pledged customer NSC/KVP collateral scripts aggregating ₹14.00 Lakhs were physically verified intact.',
      '• Section IV (Advances): (a) ADV-01 Godavari Castings Pvt. Ltd. (CC): Ignoring IBA-3003 window-dressing reveals true balance ₹500.00 Lakhs against verified Drawing Power ₹300.00 Lakhs (EX-02), overdue 104 days since 17 Dec 2025—downgraded from Standard (₹1.60 L prov) to Sub-Standard Secured (15% = ₹75.00 L; MOC shortfall ₹73.40 Lakhs); (b) ADV-03 Sahyadri Packaging (₹180.00 L): Stock statements overdue 135 days.',
      'PART 2 — MEMORANDUM OF CHANGES (MOC) & MAIN STATUTORY BRANCH AUDIT REPORT',
      'MOC Summary: Increase Advances (ADV-01) by ₹100.00 L (Total Branch Advances ₹14,200 L → ₹14,300 L); reclassify ₹500.00 L to Sub-Standard NPA; record ₹73.40 Lakhs additional NPA provision.',
      'Main Independent Branch Auditor’s Report (Qualified Opinion — If MOC Unadjusted): Except for the effects of non-recognition of ₹73.40 Lakhs NPA provision (> Branch Materiality ₹15.00 L) and ₹100.00 Lakhs temporary inter-branch understatement in ADV-01 contrary to RBI IRAC Norms, the Branch returns give a true and fair view.',
    ],
    keyTerms: [
      { term: '48.50', aliases: ['Cash', '50.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'IBA-3003', aliases: ['4.20', 'Inter-Branch'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'Head Office', aliases: ['HO Treasury', 'Nil', '14.00'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: '300.00', aliases: ['Drawing Power'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: '500.00', aliases: ['Godavari', 'Sub-Standard'], rubricPointId: 'r-04', minOccurrences: 1 },
      { term: '73.40', aliases: ['75.00', '1.60', 'MOC'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: '135', aliases: ['Sahyadri', 'ADV-03'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'Qualified', aliases: ['SA 705', 'IRAC'], rubricPointId: 'r-03', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'LFAR Section IV Advances (ADV-01 Window-Dressing & ADV-03 Stock Delay)',
        detail:
          'Documents ADV-01 downgrade to Sub-Standard (₹500 L vs ₹300 L DP, 104d overdue) after reversing IBA-3003 and flags ADV-03 135-day stock delay.',
        maxPoints: 3,
      },
      {
        id: 'r-02',
        criterion: 'LFAR Sections I–III (Cash, Inter-Branch & HO Investments)',
        detail:
          'Confirms clean ₹48.50 L cash, Nil proprietary branch investments (HO Treasury; ₹14 L collateral), and flags IBA-3003 + ₹4.20 L aged inter-branch items.',
        maxPoints: 2,
      },
      {
        id: 'r-03',
        criterion: 'MOC Adjustment & Main Statutory Branch Report Modification',
        detail:
          'Issues ₹73.40 L / ₹100 L MOC and specifies Qualified Opinion under SA 705 in Main Branch Report if unadjusted (rejecting LFAR-only suppression).',
        maxPoints: 3,
      },
      {
        id: 'r-04',
        criterion: 'Reconciled Figures & Discipline',
        detail:
          'Accurately uses ₹300.00 L DP, ₹500.00 L true loan, ₹73.40 L shortfall, ₹14,300 L adjusted advances, and marks RBI/LFAR nuances.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'Cover all four LFAR pillars (Cash, Inter-Branch, Investments, Advances) in Part 1, then draft the MOC + Statutory Branch Report in Part 2.',
      level2:
        'Check every verified number: Cash ₹48.50 L, HO Investments Nil, IBA-3003 ₹100 L + ₹4.20 L aged, DP ₹300 L, Restored ADV-01 ₹500 L, MOC ₹73.40 L, ADV-03 135 days.',
      level3:
        'State clearly that LFAR cannot replace an MOC or a Qualified Main Branch Report under SA 705 when ₹73.40 L exceeds ₹15.00 L Materiality.',
    },
  },
];

export const GAP_BB_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — IBA-3003 Inter-Branch Parking Hiding ADV-01 NPA (EX-01 + EX-03)',
    summary:
      'Cross-referencing EX-01 (ADV-01 ₹400 L Standard) with EX-03 (IBA-3003 ₹100 L parked 30 March / reversed 02 April) exposed ₹500.00 L true exposure overdue 104 days against ₹300.00 L Drawing Power (EX-02), requiring Sub-Standard NPA downgrade (+₹73.40 L MOC).',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-02'],
    standardReference: 'RBI IRAC Norms (Out-of-Order CC & Window-Dressing Ban)',
    detectionCalculationIds: ['calc-01', 'calc-02', 'calc-03'],
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-02',
    title: 'Cash Verification, HO-Managed Investments & Aged Inter-Branch Items (EX-03 + EX-04)',
    summary:
      'Verified Cash (₹48.50 L < ₹50 L limit) cleanly, noted Branch proprietary investments = Nil (held at HO Treasury; ₹14.00 L pledged collateral verified), and flagged ₹4.20 L aged inter-branch items (> 6 months) for LFAR.',
    provingExhibitIds: ['ex-03', 'ex-04'],
    standardReference: 'Bank Branch Audit LFAR Sections I, II & III',
    detectionDecisionIds: ['dec-01'],
    detectionSampleIds: ['smp-04'],
  },
  {
    id: 'iss-03',
    title: 'Overdue Stock Statement Monitoring Defect on Sahyadri Packaging (ADV-03)',
    summary:
      'Identified ADV-03’s 135-day overdue stock statement (> 3 months LFAR trigger) alongside clean D1/Standard accounts (ADV-02 ₹250 L @ 25%, ADV-04 & ADV-05).',
    provingExhibitIds: ['ex-01', 'ex-02'],
    standardReference: 'LFAR Section IV (Advances DP & Stock Statement Monitoring)',
    detectionSampleIds: ['smp-03', 'smp-05'],
  },
  {
    id: 'iss-04',
    title: 'Refuting LFAR-Only Suppression — MOC & Qualified Statutory Branch Report (EX-05 + EX-06)',
    summary:
      'Rejected Regional Credit Head Gokhale’s request to suppress MOC/Statutory Report edits: LFAR cannot replace an MOC (+₹73.40 L provision / +₹100 L advances) or SA 705 Qualified Main Branch Report.',
    provingExhibitIds: ['ex-05', 'ex-06'],
    standardReference: 'Bank Branch MOC Protocol & SA 705',
    detectionDecisionIds: ['dec-04'],
  },
];

export const GAP_BB_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'How do you compute Drawing Power (DP) for Godavari Castings Pvt. Ltd. (ADV-01), and why is Unpaid Creditors Stock deducted first?',
    standardReference: 'RBI IRAC Norms & Bank Credit Monitoring',
    suggestedAnswer:
      'Drawing Power is calculated only on paid-for security: Gross Stock (₹380.00 L) less Unpaid Sundry Creditors Stock (₹100.00 L) = Paid Stock ₹280.00 L, plus Eligible Trade Debtors (< 90 days, ₹120.00 L) = ₹400.00 L. Deducting the stipulated 25% margin (₹100.00 L) leaves ₹300.00 Lakhs DP—preventing the bank from lending against inventory already financed by suppliers.',
  },
  {
    id: 'fu-02',
    question:
      'Explain why entry IBA-3003 (₹100.00 L on 30 March 2026) failed to keep Godavari Castings classified as a Standard Asset.',
    standardReference: 'RBI IRAC Substance-Over-Form & Window-Dressing Ban',
    suggestedAnswer:
      'RBI IRAC norms prohibit temporary year-end credits or inter-branch suspense transfers reversed in early April ("evergreening / window-dressing"). Because IBA-3003 lacked any HO remittance and reversed on 02 April 2026, ADV-01’s true year-end balance remained ₹500.00 L (> ₹300 L DP and 104 days overdue since 17 Dec 2025), requiring Sub-Standard Secured NPA classification (15% = ₹75.00 L; +₹73.40 L MOC shortfall).',
  },
  {
    id: 'fu-03',
    question:
      'What is the statutory relationship between the Long Form Audit Report (LFAR), Memorandum of Changes (MOC), and Main Independent Branch Auditor’s Report?',
    standardReference: 'ICAI Bank Branch Audit Reporting & SA 705',
    suggestedAnswer:
      'An MOC transmits quantitative branch adjustments (here +₹100.00 L ADV-01 restoration and +₹73.40 L NPA provision) for Head Office bank-wide consolidation. LFAR is an internal long-form report to Bank Management/RBI and NEVER substitutes for an MOC or for modifying the Main Independent Branch Auditor’s Report (Qualified Opinion under SA 705 if ₹73.40 L > ₹15.00 L Branch Materiality goes unadjusted).',
  },
];
