import type { InterCaseDefinition } from './types';

export const SPECIALIZED_BANK_NPA_EXTENSION: InterCaseDefinition = {
  id: 'specialized-bank-npa',
  clientId: 'bank-npa',
  caseCode: 'INT-BNK-EXT',
  mode: 'inter',
  title: 'Deccan Co-operative Bank — 20-Account Loan Tape, IRAC & LFAR Audit',
  subtitle:
    'CA Inter Paper 5 · Ch. 9 Audit of Banks · 20 Loan Accounts, Stock Statements, Valuation & RBI IRAC Provisioning',
  auditType: 'Ch. 9 · Bank Branch Statutory Audit (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'Bank Audit Recap — RBI IRAC 90-Day Rules, Provisioning & LFAR',
      penaltyPoints: 3,
      summary:
        'Core CA Inter Paper 5 Ch. 9 rules for identifying Non-Performing Advances (including "out of order" Cash Credit), split Doubtful provisioning, uncollected interest reversal, and Long Form Audit Report (LFAR) reporting.',
      keyPoints: [
        '90-Day Delinquency & Out-of-Order CC Rules: Term loans overdue > 90 days become NPA. Cash Credit / Overdraft accounts are "out of order" if outstanding continuously exceeds sanctioned limit / Drawing Power for > 90 days, or credits in the preceding 90 days do not genuinely cover interest debited (circular or non-genuine entries that do not reduce exposure cannot cure an NPA).',
        'RBI IRAC Provisioning Rates (Commercial Bank Schedule Used in Branch Policy): Standard Assets: 0.40% general (0.25% Agri/SME, 1.00% CRE, 0.75% CRE-RH); Sub-Standard: 15% secured (25% unsecured); Doubtful Secured: D1 (up to 1 yr) 25%, D2 (1–3 yrs) 40%, D3 (>3 yrs) 100%, plus 100% on the Unsecured shortfall; Loss Assets: 100%. (Note: Primary Urban Co-operative Bank circulars specify 20% D1 / 30% D2 unless aligned.)',
        'Stock Statements & Drawing Power: For Cash Credit limits, Drawing Power (DP) must be backed by recent stock statements (stale > 3 months makes DP unverified / triggers irregular status after 90 days).',
        'Income Recognition Reversal: Upon classification as NPA, accrued but uncollected interest must be reversed out of Branch Interest Income and cannot be recognized on accrual basis.',
      ],
      references: [
        'RBI Master Circular — Prudential Norms on Income Recognition, Asset Classification and Provisioning pertaining to Advances (IRAC Norms)',
        'RBI Clarification on Prudential Norms (12 Nov 2021 — Upgradation only on full arrears clearance)',
        'RBI Revised Long Form Audit Report (LFAR) Guidelines',
        'SA 315, SA 320, SA 500 & Banking Regulation Act, 1949 Sec. 29 / Sec. 30',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate locker rent/stationery and staff poster logs from the 20-Account Loan Tape (EX-01), Inward Credit/DPD Log (EX-02), Outward RTGS Scroll (EX-03), Stock Statements & Security Valuations (EX-04), and Branch Manager Emails (EX-05).',
        level2:
          'Compare EX-02 (inward credits resetting DPD on 28 March) with EX-03 (outward RTGS debits on 28 March) and EX-04 (Drawing Power & Valuation shortfalls).',
        level3:
          'Flag EX-01 through EX-05. Leave EX-06 (Locker Rent & Stationery) and EX-07 (Staff Training & KYC Posters) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Apply the 5% SA 320 benchmark in EX-01 to Draft Branch PBT (`₹320.00 Lakhs`).',
        level2:
          'Branch Overall Materiality = 5% × ₹320.00 Lakhs.',
        level3:
          '5% × ₹320.00 Lakhs = ₹16.00 Lakhs.',
      },
      testing: {
        level1:
          'Compute (1) required split Doubtful D2 provision on Vidarbha Textile Exports (`DCB-16`: `₹100 L` secured + `₹80 L` unsecured), (2) total MOC Additional Provision across `DCB-11`, `DCB-14`, `DCB-15`, and `DCB-16`, and (3) total uncollected interest reversal.',
        level2:
          'DCB-16 req = `40%×100 + 100%×80 = ₹120.00 L` (`+₹93.00 L` addl). DCB-11 addl = `27.00−0.72 = ₹26.28 L`. DCB-14 addl = `24.00−0.64 = ₹23.36 L`. DCB-15 addl = `21.00−0.56 = ₹20.44 L`.',
        level3:
          'DCB-16 Total Req = ₹120.00 L; Total Addl Provision = ₹163.08 L; Interest Reversal = ₹14.40 L; Adjusted PBT = ₹320.00 − ₹163.08 − ₹14.40 = ₹142.52 Lakhs.',
      },
      confrontation: {
        level1:
          'Evaluate Branch Manager Kulkarni’s PDC promise on 95-day overdue `DCB-14`, his claim that `28 March` credits cured `DCB-11`, and his plea to handle `DCB-15/16` in Q1 FY27.',
        level2:
          '95 DPD > 90 days mandates Sub-Standard regardless of PDCs; `EX-02 + EX-03` prove `DCB-11` used same-day circular credits; `DCB-15` has 7-month stale stock statements; `DCB-16` has 26 NPA months & `₹100 L` valuation.',
        level3:
          'Issue MOC downgrading all 4 accounts (`+₹163.08 L` provision, `−₹14.40 L` interest) and qualify/report in LFAR if refused.',
      },
      'written-report': {
        level1:
          'Present (1) Asset Classification & MOC Provisioning Schedule (`DCB-11`, `DCB-14`, `DCB-15`, `DCB-16`), (2) Branch PBT & GNPA impact (`₹320.00 L → ₹142.52 L`; GNPA `₹1,000 L → ₹1,480 L`), and (3) Formal LFAR Remarks.',
        level2:
          'Quote exact figures: `₹26.28 L` + `₹23.36 L` + `₹20.44 L` + `₹93.00 L` = `₹163.08 L` additional provision + `₹14.40 L` interest reversal (`₹177.48 L` total hit).',
        level3:
          'Include `DCB-11` same-day `₹12.00 L` circular credit (`28 Mar`), `DCB-14` `95 DPD`, `DCB-15` 7-month stale stock, `DCB-16` `40%/100%` D2 split, `₹142.52 L` PBT, and LFAR escalation.',
      },
    },
  },

  briefing: {
    clientName: 'Deccan Co-operative Bank (Pune Corporate Branch)',
    entityProfile:
      '20 Commercial & Industrial Loan Accounts · ₹4,000.00 Lakhs Total Advances · ₹320.00 Lakhs Draft Branch PBT',
    roleTitle: 'Statutory Branch Audit Senior — Deshmukh & Associates',
    reportingPeriod: 'FY 2025–26 Statutory Branch Audit (As at 31 March 2026)',
    applicableStandards: [
      'RBI Master Circular — Prudential Norms on IRAC Norms (Branch applies Scheduled Commercial Bank Provisioning Schedule)',
      'RBI Clarification on Upgradation of NPAs (12 Nov 2021 — Full Arrears Clearance)',
      'RBI Revised Long Form Audit Report (LFAR) Guidelines',
      'SA 315, SA 320, SA 500 & Banking Regulation Act, 1949 Sec. 29 / Sec. 30',
    ],
    background: [
      'Deshmukh & Associates is conducting the FY 2025–26 Statutory Branch Audit of Deccan Co-operative Bank’s Pune Corporate Branch, which carries 20 commercial, SME, and CRE advances totaling ₹4,000.00 Lakhs (₹40.00 Crore) and Draft Branch PBT of ₹320.00 Lakhs.',
      'In the CBS trial balance as of 31 March 2026, 15 accounts (₹3,000.00 Lakhs) appear as Standard and 5 accounts (₹1,000.00 Lakhs) appear as NPAs, carrying total CBS provisions of ₹433.24 Lakhs. Per Head Office accounting policy circular, the branch computes IRAC provisions using the Commercial Bank schedule (`0.40%` general Standard / `0.25%` Agri-SME / `1.00%` CRE / `0.75%` CRE-RH; `15%` Sub-Standard; `25%/40%/100%` Doubtful Secured + `100%` Unsecured; `100%` Loss).',
      'Audit all 20 loan accounts (`EX-01`) alongside inward credit logs (`EX-02`), outward RTGS remittance scrolls (`EX-03`), stock statements and security valuations (`EX-04`), and Branch Manager emails (`EX-05`) to compute exact MOC adjustments and draft formal LFAR remarks.',
    ],
    objectives: [
      'Compute Branch Overall Materiality (`5%` of Draft PBT) and reconcile the complete 20-account ₹4,000.00 Lakhs advances portfolio.',
      'Cross-verify CBS DPD and Standard classifications against inward credit logs, outward RTGS scrolls, stock statements, and updated valuation reports.',
      'Calculate exact RBI IRAC split Doubtful provisions, additional MOC provisioning, uncollected interest reversals, and Adjusted Branch PBT.',
      'Prepare an Audit MOC Classification Schedule and Formal LFAR Observations resisting Branch Manager window-dressing pleas.',
    ],
    financialSnapshot: [
      {
        label: 'Total Branch Advances',
        value: '₹4,000.00 L',
        sublabel: '20 loan accounts · CBS Held Prov: ₹433.24 L',
      },
      {
        label: 'Draft Branch PBT',
        value: '₹320.00 L',
        sublabel: '5% Materiality Benchmark = ₹16.00 L',
      },
      {
        label: 'CBS Gross NPAs',
        value: '₹1,000.00 L',
        sublabel: '5 accounts (25.00% pre-audit GNPA)',
      },
      {
        label: 'IRAC Provision Rates',
        value: '0.25%–100%',
        sublabel: 'Commercial Bank IRAC schedule adopted',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "CBS DPD counters only reflect raw ledger postings—they never verify whether late-March credits represent genuine arrears clearance, whether Drawing Power is backed by current stock statements, or whether collateral values are up to date. Cross-read every scroll and stock statement before signing the LFAR."',
  },

  exhibits: [
    {
      id: 'bnk-ex-01',
      code: 'EX-01',
      title: 'Complete 20-Account Branch Loan Tape & CBS Provisions (As at 31 March 2026)',
      category: '20 Loan Accounts',
      date: '02 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Master 20-account advances population totaling ₹4,000.00 Lakhs (`₹433.24 L` CBS provisions held) containing 12 clean Standard accounts (`₹2,520 L`, Prov `₹11.32 L`), 4 misclassified accounts (`DCB-11`, `DCB-14`, `DCB-15`, `DCB-16` = `₹660 L`, Prov `₹28.92 L`), and 4 correctly classified NPAs (`DCB-17..20` = `₹820 L`, Prov `₹393.00 L`).',
      summary:
        'Full 20-account CBS loan register showing sanctioned facility, CBS class, balance, CBS collateral value, DPD, NPA months, uncollected interest, and CBS provisions held.',
      unitNote:
        'Amounts in ₹ Lakhs. Branch uses Commercial Bank RBI IRAC rates: Standard (0.25% Agri/SME, 0.40% General, 0.75% CRE-RH, 1.00% CRE), Sub-Std (15% Sec), D1 (25%/100%), D2 (40%/100%), Loss (100%). Branch Materiality = 5% of Draft PBT (₹320.00 L).',
      columns: [
        { key: 'acctNo', label: 'Acct #', type: 'text', filterable: true },
        { key: 'borrower', label: 'Borrower (Facility)', type: 'text', filterable: true },
        { key: 'recordedClass', label: 'CBS Class', type: 'text', filterable: true },
        { key: 'osLakhs', label: 'O/S (₹ L)', type: 'currency', align: 'right' },
        { key: 'secLakhs', label: 'CBS Sec. (₹ L)', type: 'currency', align: 'right' },
        { key: 'dpd', label: 'CBS DPD', type: 'number', align: 'right' },
        { key: 'npaMos', label: 'NPA Mos.', type: 'number', align: 'right' },
        { key: 'uncollInt', label: 'Uncoll. Int', type: 'currency', align: 'right' },
        { key: 'provHeld', label: 'Prov. Held', type: 'currency', align: 'right' },
      ],
      rows: [
        { acctNo: 'DCB-01', borrower: 'Deccan Precision Tools (TL · Gen)', recordedClass: 'Standard', osLakhs: 260, secLakhs: 330, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 1.04 },
        { acctNo: 'DCB-02', borrower: 'Pune Corrugators (CC · Gen)', recordedClass: 'Standard', osLakhs: 240, secLakhs: 300, dpd: 10, npaMos: 0, uncollInt: 0, provHeld: 0.96 },
        { acctNo: 'DCB-03', borrower: 'Khed Dairy Farmers Co-op (TL · SME)', recordedClass: 'Standard', osLakhs: 200, secLakhs: 265, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 0.5 },
        { acctNo: 'DCB-04', borrower: 'Shivaji Tech Plaza (TL · CRE)', recordedClass: 'Standard', osLakhs: 180, secLakhs: 240, dpd: 15, npaMos: 0, uncollInt: 0, provHeld: 1.8 },
        { acctNo: 'DCB-05', borrower: 'Narmada Cold Logistics (CC · Gen)', recordedClass: 'Standard', osLakhs: 220, secLakhs: 280, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 0.88 },
        { acctNo: 'DCB-06', borrower: 'Chakan Auto Gear Works (TL · Gen)', recordedClass: 'Standard', osLakhs: 200, secLakhs: 255, dpd: 18, npaMos: 0, uncollInt: 0, provHeld: 0.8 },
        { acctNo: 'DCB-07', borrower: 'Baramati Agri Exports (TL · Agri/SME)', recordedClass: 'Standard', osLakhs: 160, secLakhs: 215, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 0.4 },
        { acctNo: 'DCB-08', borrower: 'Talegaon Packaging Co. (WC · Gen)', recordedClass: 'Standard', osLakhs: 210, secLakhs: 270, dpd: 24, npaMos: 0, uncollInt: 0, provHeld: 0.84 },
        { acctNo: 'DCB-09', borrower: 'Indrayani Steel Tubes (TL · Gen)', recordedClass: 'Standard', osLakhs: 250, secLakhs: 315, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 1.0 },
        { acctNo: 'DCB-10', borrower: 'Lonavala Polymer Units (CC · Gen)', recordedClass: 'Standard', osLakhs: 200, secLakhs: 255, dpd: 14, npaMos: 0, uncollInt: 0, provHeld: 0.8 },
        { acctNo: 'DCB-11', borrower: 'Konkan Castings Ltd. (CC · Limit ₹175 L)', recordedClass: 'Standard', osLakhs: 180, secLakhs: 210, dpd: 0, npaMos: 0, uncollInt: 5.4, provHeld: 0.72 },
        { acctNo: 'DCB-12', borrower: 'Satara Precision Springs (TL · Gen)', recordedClass: 'Standard', osLakhs: 200, secLakhs: 260, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 0.8 },
        { acctNo: 'DCB-13', borrower: 'Aundh Green Homes (TL · CRE-RH)', recordedClass: 'Standard', osLakhs: 200, secLakhs: 275, dpd: 0, npaMos: 0, uncollInt: 0, provHeld: 1.5 },
        { acctNo: 'DCB-14', borrower: 'Sahyadri Forgings Ltd. (TL · Gen)', recordedClass: 'Standard', osLakhs: 160, secLakhs: 195, dpd: 95, npaMos: 0, uncollInt: 4.8, provHeld: 0.64 },
        { acctNo: 'DCB-15', borrower: 'Mahalaxmi Polyfilms Pvt. Ltd. (CC · Gen)', recordedClass: 'Standard', osLakhs: 140, secLakhs: 165, dpd: 40, npaMos: 0, uncollInt: 4.2, provHeld: 0.56 },
        { acctNo: 'DCB-16', borrower: 'Vidarbha Textile Exports (TL · Gen)', recordedClass: 'Sub-Standard', osLakhs: 180, secLakhs: 210, dpd: 810, npaMos: 26, uncollInt: 0, provHeld: 27.0 },
        { acctNo: 'DCB-17', borrower: 'Panchganga Agro Mills (CC)', recordedClass: 'Sub-Standard', osLakhs: 220, secLakhs: 280, dpd: 185, npaMos: 5, uncollInt: 0, provHeld: 33.0 },
        { acctNo: 'DCB-18', borrower: 'Solapur Spinning Mills (TL · D1 16m)', recordedClass: 'Doubtful (D1)', osLakhs: 240, secLakhs: 200, dpd: 520, npaMos: 16, uncollInt: 0, provHeld: 90.0 },
        { acctNo: 'DCB-19', borrower: 'Wardha Cotton Mills (TL · D2 30m)', recordedClass: 'Doubtful (D2)', osLakhs: 200, secLakhs: 150, dpd: 930, npaMos: 30, uncollInt: 0, provHeld: 110.0 },
        { acctNo: 'DCB-20', borrower: 'Bhima Apparel Trading Co. (WC)', recordedClass: 'Loss', osLakhs: 160, secLakhs: 0, dpd: 1240, npaMos: 40, uncollInt: 0, provHeld: 160.0 },
      ],
      footnote:
        'Total Advances = ₹4,000.00 Lakhs (20 accounts). CBS Recorded Gross NPAs (DCB-16..20) = ₹1,000.00 Lakhs. Total CBS Provisions Held = ₹433.24 Lakhs.',
    },
    {
      id: 'bnk-ex-02',
      code: 'EX-02',
      title: 'Cash Credit Inward Credits & CBS DPD Reset Log (Q4 FY 2025–26)',
      category: 'Transaction History',
      date: '02 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows Konkan Castings Ltd. (`DCB-11`) exceeded its ₹175 L limit for 112 days until a `₹12.00 L` inward credit (`NEFT-IN-8841` from Konkan Allied Works) arrived at `11:15 IST` on 28 March 2026, dropping balance to ₹168.00 L and resetting CBS DPD to `0`.',
      summary:
        'CBS log of inward clearing/NEFT credits posted during March 2026 across Cash Credit accounts showing automatic DPD resets.',
      unitNote: 'Inward credits only; cross-check outward RTGS/disbursement scrolls in EX-03.',
      columns: [
        { key: 'acct', label: 'Account', type: 'text', filterable: true },
        { key: 'dateTime', label: 'Credit Date & Time', type: 'text' },
        { key: 'creditRef', label: 'Inward Ref & Sender', type: 'text' },
        { key: 'amt', label: 'Credit (₹ L)', type: 'currency', align: 'right' },
        { key: 'cbsEffect', label: 'Pre-Credit Balance & CBS DPD Impact', type: 'text' },
      ],
      rows: [
        {
          acct: 'DCB-02 (Pune Corrugators)',
          dateTime: '26 Mar · 14:20 IST',
          creditRef: 'NEFT-IN-7710 · Western Paper Buyers',
          amt: 28.5,
          cbsEffect: 'Routine trade collection; balance ₹268.50 L → ₹240.00 L (DPD remained 10)',
        },
        {
          acct: 'DCB-05 (Narmada Cold Logistics)',
          dateTime: '29 Mar · 10:45 IST',
          creditRef: 'RTGS-IN-7944 · Retail Cold Chains',
          amt: 19.0,
          cbsEffect: 'Routine trade receipt; balance ₹239.00 L → ₹220.00 L (0 DPD)',
        },
        {
          acct: 'DCB-11 (Konkan Castings Ltd.)',
          dateTime: '28 Mar · 11:15 IST',
          creditRef: 'NEFT-IN-8841 · Konkan Allied Works',
          amt: 12.0,
          cbsEffect: 'Prior balance ₹180.00 L (112 days out of order) → ₹168.00 L; CBS auto-reset DPD from 112 to 0',
        },
        {
          acct: 'DCB-14 (Sahyadri Forgings)',
          dateTime: '31 Mar · 16:00 IST',
          creditRef: 'Post-Dated Cheque #44019 (Dated 05 Apr)',
          amt: 0.0,
          cbsEffect: 'Unexpired PDC held in safe custody — zero cash realization by 31 Mar (DPD 95)',
        },
      ],
      footnote:
        'CBS automatically resets DPD whenever a Cash Credit ledger drops below limit intra-day, even if subsequent outward debits occur.',
    },
    {
      id: 'bnk-ex-03',
      code: 'EX-03',
      title: 'Outward RTGS Remittance Scroll & Connected KYC Register (28–31 March 2026)',
      category: 'Transaction History',
      date: '03 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'When paired with EX-02, proves `DCB-11` (`Konkan Castings Ltd.`) wired `₹12.00 L` (`RTGS-OUT-8849`) at `16:40 IST` on the exact same day (28 March) back to sister entity `Konkan Allied Works` (same promoter group & registered address), restoring balance to `₹180.00 L` with zero real recovery.',
      summary:
        'CBS outward high-value RTGS/NEFT debit scroll for late March 2026 paired with borrower group KYC details.',
      unitNote: 'Review beneficiary links and timestamps alongside EX-02 inward credits.',
      columns: [
        { key: 'acct', label: 'Debited Borrower A/c', type: 'text', filterable: true },
        { key: 'dateTime', label: 'Debit Date & Time', type: 'text' },
        { key: 'outRef', label: 'Beneficiary & KYC Link', type: 'text' },
        { key: 'amt', label: 'Debit (₹ L)', type: 'currency', align: 'right' },
        { key: 'closingNote', label: 'Post-Debit Balance', type: 'text' },
      ],
      rows: [
        {
          acct: 'DCB-02 (Pune Corrugators)',
          dateTime: '27 Mar · 12:10 IST',
          outRef: 'RTGS-OUT-8790 · Unrelated Kraft Mill Supplier (GST verified)',
          amt: 14.0,
          closingNote: 'Trade supplier payment; closing balance ₹240.00 L within ₹260.00 L DP',
        },
        {
          acct: 'DCB-11 (Konkan Castings Ltd.)',
          dateTime: '28 Mar · 16:40 IST',
          outRef: 'RTGS-OUT-8849 · Konkan Allied Works (Same promoters & Plot #14 Chinchwad address)',
          amt: 12.0,
          closingNote: 'Balance pushed straight back from ₹168.00 L to ₹180.00 L on 28 Mar closing',
        },
        {
          acct: 'DCB-09 (Indrayani Steel Tubes)',
          dateTime: '30 Mar · 15:05 IST',
          outRef: 'RTGS-OUT-8912 · Maharashtra State Power Utility',
          amt: 9.5,
          closingNote: 'Routine factory power bill payment; balance ₹250.00 L within limit',
        },
      ],
      footnote:
        'Check timestamps on DCB-11 carefully against EX-02 and Drawing Power in EX-04.',
    },
    {
      id: 'bnk-ex-04',
      code: 'EX-04',
      title: 'Stock Statements, Drawing Power & Independent Security Valuation Reports',
      category: 'Stock & Security Values',
      date: '03 April 2026',
      kind: 'document',
      issuer: 'Branch Credit Dept. & M/s Kulkarni & Partners (IBBI Regd. Valuers)',
      referenceNo: 'DCB/PUNE/CRED-VAL/2025-26/04',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes (1) `DCB-11` Drawing Power is only ₹145.00 L (`₹180.00 L` O/S exceeds DP continuously), (2) `DCB-15` (Mahalaxmi Polyfilms) has a 7-month stale stock statement (last submitted Aug 2025 -> Drawing Power NIL for >90 days -> Sub-Standard), and (3) `DCB-16` (Vidarbha Textile Exports) updated security realizable value dropped from ₹210.00 L to ₹100.00 L (`₹80.00 L` unsecured).',
      summary:
        'Physical stock-audit Drawing Power schedules and independent RBI-empanelled valuer reports as at 31 March 2026.',
      sections: [
        {
          heading: '1. Cash Credit Stock Statements & Drawing Power Verification',
          paragraphs: [
            '• Clean CC Accounts (DCB-02, DCB-05, DCB-10): Monthly stock statements submitted up to February/March 2026; Drawing Power exceeds outstanding balance by ≥ 15% margin.',
            '• DCB-11 (Konkan Castings Ltd. — O/S ₹180.00 L): Sanctioned limit ₹175.00 L, but February 2026 verified stock statement yields Drawing Power of only ₹145.00 L (₹35.00 L continuous overdrawing since December 2025).',
            '• DCB-15 (Mahalaxmi Polyfilms Pvt. Ltd. — O/S ₹140.00 L, CBS DPD 40): Last stock statement on file is dated 14 August 2025 (over 7 months stale as at 31 March 2026). Under bank credit policy & RBI IRAC rules, Drawing Power lapses after 3 months of non-submission, leaving the entire ₹140.00 L irregular / out of order for > 90 days. Factory plot collateral has verified value ₹150.00 L.',
          ],
        },
        {
          heading: '2. Empanelled Valuer Reports (Security Realizable Value)',
          paragraphs: [
            '• DCB-16 (Vidarbha Textile Exports — O/S ₹180.00 L, NPA 26 Months): CBS still shows the 2022 sanction valuation of ₹210.00 L. Updated March 2026 valuation by M/s Kulkarni & Partners (IBBI Registered Valuer) certifies realizable distress value of pledged looms & land at ₹100.00 L only (₹80.00 L unsecured shortfall).',
            '• DCB-18 (Solapur Spinning Mills — D1, 16 mos NPA, O/S ₹240.00 L) & DCB-19 (Wardha Cotton Mills — D2, 30 mos NPA, O/S ₹200.00 L): March 2026 valuation reports verify security at ₹200.00 L and ₹150.00 L respectively—matching CBS provisions of ₹90.00 L and ₹110.00 L.',
          ],
        },
      ],
    },
    {
      id: 'bnk-ex-05',
      code: 'EX-05',
      title: 'Branch Manager Correspondence — Ramesh Kulkarni on Q4 Classification',
      category: 'Management Correspondence',
      date: '04 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents Branch Manager Kulkarni’s pressure to keep 95-day overdue `DCB-14` as Standard on a PDC, rely on 28 March credits for `DCB-11`, and postpone `DCB-15`/`DCB-16` adjustments until Q1 FY 2026–27.',
      summary:
        'Email from Branch Manager Ramesh Kulkarni requesting non-downgrade of DCB-14, DCB-11, DCB-15, and DCB-16.',
      subject: 'Draft Branch Balance Sheet — Request to Retain Standard Classification',
      thread: [
        {
          id: 'bnk-em-01',
          from: 'Ramesh Kulkarni, Branch Manager <r.kulkarni@deccancoop.in>',
          to: 'Statutory Audit Team, Deshmukh & Associates',
          timestamp: '04 April 2026, 10:05 IST',
          body: [
            'Dear Audit Team,',
            '1. Sahyadri Forgings (`DCB-14`, ₹160 L): Yes, CBS shows 95 DPD, but they handed us a ₹16.00 L Post-Dated Cheque dated 05 April. Please keep it Standard—otherwise our GNPA shoots up.',
            '2. Konkan Castings (`DCB-11`, ₹180 L): CBS shows DPD 0 because ₹12.00 L was credited on 28 March. What they paid Konkan Allied Works later that afternoon is a separate commercial payment.',
            '3. Mahalaxmi Polyfilms (`DCB-15`) & Vidarbha Textile (`DCB-16`): Let’s mention stale stock statements and the ₹100 L updated valuation softly in Q1 instead of passing a ₹177.48 L MOC hit against our ₹320.00 L Branch PBT!',
            'Ramesh Kulkarni',
          ],
        },
      ],
    },
    {
      id: 'bnk-ex-06',
      code: 'EX-06',
      title: 'Branch Safe-Deposit Locker Rent & Stationery Reconciliation Register',
      category: 'Routine Branch Admin',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine operational reconciliation of 420 safe-deposit lockers (`₹8.40 L` annual rent) and printed cheque-book stationery inventory; zero exceptions and unrelated to loan IRAC classification.',
      summary:
        'Annual safe-deposit locker fee reconciliation and branch security-stationary stock check.',
      unitNote: 'Amounts in ₹ Lakhs. 100% tallied to GL.',
      columns: [
        { key: 'item', label: 'Branch Admin Head', type: 'text' },
        { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { item: '420 Safe-Deposit Lockers Annual Fee', amt: 8.4, status: 'Tallied to GL; zero overdue locker rent > 1 yr' },
        { item: 'Security Stationery (DD / Cheque Leaves)', amt: 1.15, status: 'Physical serial count verified under dual custody' },
      ],
      footnote: 'Routine non-credit admin register; no IRAC impact.',
    },
    {
      id: 'bnk-ex-07',
      code: 'EX-07',
      title: 'Staff KYC Training, Notice-Board Display & Clean-Note Policy Compliance Log',
      category: 'Routine Operational Compliance',
      date: '25 March 2026',
      kind: 'document',
      issuer: 'Deccan Co-operative Bank — Branch Operations & HR Compliance',
      referenceNo: 'DCB/PUNE/OPS/2025-26/Q4',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine HR/customer-service compliance log confirming multilingual grievance notice boards and RBI Clean-Note cash sorting machine checks; irrelevant to advances audit.',
      summary:
        'Quarterly operational compliance certificate covering branch notice displays and teller training.',
      sections: [
        {
          heading: 'Operational Compliance Checklist',
          paragraphs: [
            'All 14 branch staff completed annual KYC-AML e-learning; currency chest note-sorting calibration and customer grievance display boards verified in order.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'bnk-calc-01',
      stage: 'risk-materiality',
      title: 'Branch Overall Materiality (5% of Draft Branch PBT, ₹ Lakhs)',
      prompt:
        'Using Draft Branch PBT (`₹320.00 Lakhs`) and the 5% materiality benchmark noted in EX-01, calculate Overall Materiality for the Pune Corporate Branch audit.',
      formatHint: 'Enter figure in ₹ Lakhs up to 2 decimal places (e.g., 16.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 16,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['bnk-ex-01'],
      solutionSteps:
        'Branch Overall Materiality = 5% × ₹320.00 Lakhs = ₹16.00 Lakhs.',
      hints: {
        level1: 'Multiply Draft Branch PBT (`₹320.00 L`) by 5%.',
        level2: 'OM = 0.05 × 320.00.',
        level3: '5% × 320.00 = ₹16.00 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-02',
      stage: 'testing',
      title: 'Required Split Doubtful (D2) Provision on Vidarbha Textile Exports (`DCB-16`, ₹ Lakhs)',
      prompt:
        'Using EX-01 (`₹180.00 L` O/S, `26` NPA months -> Doubtful D2 1–3 yrs) and EX-04 updated valuation (`₹100.00 L` realizable security), calculate the total RBI IRAC provision required on `DCB-16` under the Commercial Bank schedule.',
      formatHint: 'Enter total required provision in ₹ Lakhs (e.g., 120.00).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 120,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['bnk-ex-01', 'bnk-ex-04'],
      solutionSteps:
        'DCB-16 has 26 NPA months (>12 mos in Sub-Standard -> Doubtful D2: 1–3 yrs). Secured portion (`₹100.00 L`) × 40% = ₹40.00 L. Unsecured shortfall (`₹180.00 − ₹100.00 = ₹80.00 L`) × 100% = ₹80.00 L. Total Required Provision = ₹40.00 + ₹80.00 = ₹120.00 Lakhs (vs. ₹27.00 L held -> +₹93.00 L MOC).',
      hints: {
        level1: 'Split `₹180.00 L` into Secured (`₹100.00 L` from EX-04) and Unsecured (`₹80.00 L`). Apply D2 Commercial Bank rate (`40%` secured, `100%` unsecured).',
        level2: 'Required = (40% × 100.00) + (100% × 80.00).',
        level3: '40.00 + 80.00 = ₹120.00 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-03',
      stage: 'testing',
      title: 'Total Additional MOC Provision Required Across All 4 Misclassified Loans (₹ Lakhs)',
      prompt:
        'Sum the additional MOC provision required (`Required Provision − CBS Provision Held`) across `DCB-11` (`Sub-Standard`), `DCB-14` (`Sub-Standard`), `DCB-15` (`Sub-Standard`), and `DCB-16` (`Doubtful D2`).',
      formatHint: 'Enter figure in ₹ Lakhs up to 2 decimal places (e.g., 163.08).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 163.08,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['bnk-ex-01', 'bnk-ex-02', 'bnk-ex-03', 'bnk-ex-04'],
      solutionSteps:
        'DCB-11: (15%×180 = 27.00) − 0.72 = ₹26.28 L; DCB-14: (15%×160 = 24.00) − 0.64 = ₹23.36 L; DCB-15: (15%×140 = 21.00) − 0.56 = ₹20.44 L; DCB-16: 120.00 − 27.00 = ₹93.00 L. Total Additional MOC Provision = 26.28 + 23.36 + 20.44 + 93.00 = ₹163.08 Lakhs.',
      hints: {
        level1: 'Apply 15% Sub-Standard to DCB-11 (₹180 L), DCB-14 (₹160 L), and DCB-15 (₹140 L), add ₹120 L for DCB-16, and subtract CBS held provisions (`₹0.72 + ₹0.64 + ₹0.56 + ₹27.00 = ₹28.92 L`).',
        level2: 'Required = 27.00 + 24.00 + 21.00 + 120.00 = ₹192.00 L; Held = ₹28.92 L.',
        level3: '192.00 − 28.92 = ₹163.08 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-04',
      stage: 'testing',
      title: 'Adjusted Branch Profit Before Tax After MOC Provision & Interest Reversal (₹ Lakhs)',
      prompt:
        'Starting from Draft Branch PBT (`₹320.00 Lakhs`), deduct the Total Additional MOC Provision (`₹163.08 Lakhs`) AND the total uncollected accrued interest to be reversed on the newly identified NPAs (`DCB-11`, `DCB-14`, `DCB-15` in EX-01).',
      formatHint: 'Enter Adjusted Branch PBT in ₹ Lakhs (e.g., 142.52).',
      unitLabel: '₹ L',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 142.52,
      tolerance: 0.75,
      weight: 1,
      referenceExhibitIds: ['bnk-ex-01', 'bnk-ex-04'],
      solutionSteps:
        'Uncollected Interest Reversal = ₹5.40 L (DCB-11) + ₹4.80 L (DCB-14) + ₹4.20 L (DCB-15) = ₹14.40 Lakhs. Total PBT Reduction = ₹163.08 + ₹14.40 = ₹177.48 Lakhs. Adjusted Branch PBT = ₹320.00 − ₹177.48 = ₹142.52 Lakhs.',
      hints: {
        level1: 'Add uncollected interest in EX-01 for DCB-11 (`5.40`), DCB-14 (`4.80`), and DCB-15 (`4.20`), then subtract both additional provision (`₹163.08 L`) and interest (`₹14.40 L`) from `₹320.00 L`.',
        level2: '320.00 − 163.08 − 14.40.',
        level3: '₹142.52 Lakhs.',
      },
    },
  ],

  decisions: [
    {
      id: 'bnk-dec-01',
      stage: 'risk-materiality',
      title: 'Auditing CBS Classifications Using EX-01 & EX-04 (Stale Stock & Valuation)',
      context:
        'EX-01 shows DCB-14 at 95 DPD (Standard), DCB-15 with 40 CBS DPD (Standard), and DCB-16 at 26 NPA months (Sub-Standard) with ₹210 L CBS security.',
      prompt:
        'Which classification and valuation assessment is accurate under RBI IRAC norms across EX-01 and EX-04?',
      options: [
        {
          id: 'opt-a',
          text: 'Downgrade DCB-14 (95 DPD) & DCB-15 (7m stale stock) to Sub-Std (15%), and DCB-16 (26m, ₹100 L sec) to Doubtful D2 (₹120 L).',
        },
        {
          id: 'opt-b',
          text: 'Leave DCB-15 Standard because CBS shows 40 DPD and stock statements affect DP only after 12 months.',
        },
        {
          id: 'opt-c',
          text: 'Keep DCB-16 in Sub-Standard (15% = ₹27.00 L) until the bank files civil recovery execution in court.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify DCB-18 (D1 16m) and DCB-19 (D2 30m) as Loss Assets even though ₹200 L and ₹150 L collateral values were freshly verified in March 2026.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bnk-ex-01', 'bnk-ex-04'],
      weight: 1,
      standardReference: 'RBI Master Circular on IRAC Norms',
      debriefExplanation:
        '95 DPD (>90 days) triggers Sub-Standard (`DCB-14`); 7-month overdue stock statement voids Drawing Power beyond 90 days (`DCB-15`); and `DCB-16` (`26` NPA months -> >12 mos in Sub-Standard = Doubtful D2) must be provisioned using updated ₹100 L valuation (`40%×100 + 100%×80 = ₹120 L`).',
      hints: {
        level1: 'Check EX-04 sections 1 and 2 for DCB-15 stock date and DCB-16 March 2026 valuation.',
        level2: '26 NPA months exceeds 12 months in Sub-Standard -> D2 (1–3 yrs Doubtful).',
        level3: 'Downgrade DCB-14 & DCB-15 to Sub-Standard (15%), and DCB-16 to D2 (`₹120.00 L`).',
      },
    },
    {
      id: 'bnk-dec-02',
      stage: 'testing',
      title: 'Cross-Exhibit Account Verification — `DCB-11` (Konkan Castings Ltd.)',
      context:
        'EX-01 reports `DCB-11` (`₹180.00 L` O/S vs. `₹175.00 L` limit) as Standard with `0` DPD following a `₹12.00 L` credit on 28 March 2026 (`EX-02`).',
      prompt:
        'What does cross-checking EX-02 (`11:15 IST`), EX-03 (`16:40 IST`), and EX-04 (`₹145.00 L` DP) prove about `DCB-11`?',
      options: [
        {
          id: 'opt-a',
          text: 'Circular same-day ₹12 L credit/debit (`NEFT-IN-8841`/`RTGS-OUT-8849`) on ₹145 L DP: downgrade to Sub-Std (₹27 L prov; reverse ₹5.40 L int).',
        },
        {
          id: 'opt-b',
          text: 'DCB-11 is legitimately Standard at 0 DPD because ₹12.00 L inward NEFT exceeded Q4 interest debited regardless of afternoon RTGS outflows to Konkan Allied Works.',
        },
        {
          id: 'opt-c',
          text: 'Classify DCB-11 as Loss (100% = ₹180.00 L) immediately even though ₹210.00 L collateral covers the loan balance.',
        },
        {
          id: 'opt-d',
          text: 'Apply 0.40% Standard provision plus ₹5.40 L interest accrual since Konkan Allied Works holds a separate borrower code.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bnk-ex-01', 'bnk-ex-02', 'bnk-ex-03', 'bnk-ex-04'],
      weight: 1.5,
      standardReference: 'RBI IRAC Norms (Out-of-Order CC & 12 Nov 2021 Circular)',
      debriefExplanation:
        'Cross-reading EX-02 and EX-03 reveals a same-day circular credit–debit (`11:15 IST` in / `16:40 IST` out to sister entity Konkan Allied Works), leaving `DCB-11` (`₹180 L` vs. `₹145 L` DP) continuously out of order for 112 days—requiring Sub-Standard classification (`₹27.00 L` provision, `+₹26.28 L` MOC, `₹5.40 L` interest reversal).',
      hints: {
        level1: 'Compare the timestamps and counterparty on `DCB-11` between EX-02 (`11:15 IST`) and EX-03 (`16:40 IST`).',
        level2: 'Same ₹12.00 L arrived from Konkan Allied Works and returned to Konkan Allied Works 5 hours later—while DP (`EX-04`) is only ₹145.00 L!',
        level3: 'Downgrade `DCB-11` to Sub-Standard (`₹27.00 L` provision) and reverse `₹5.40 L` uncollected interest.',
      },
    },
    {
      id: 'bnk-dec-03',
      stage: 'confrontation',
      title: 'Refuting Branch Manager Ramesh Kulkarni’s Window-Dressing Requests (EX-05)',
      context:
        'In EX-05, Branch Manager Kulkarni urges keeping DCB-14 Standard on a 05 April PDC, relying on DCB-11’s 28 March reset, and deferring DCB-15/16 MOCs.',
      dialogue: [
        {
          speaker: 'Ramesh Kulkarni',
          role: 'Branch Manager, Pune Corporate Branch',
          statement:
            'Sahyadri gave us a ₹16 L PDC for April 5, Konkan’s CBS says 0 DPD, and passing ₹177.48 L of MOC adjustments will cut our ₹320 L PBT in half! Let’s handle stale stock and valuations quietly next quarter.',
        },
      ],
      prompt: 'What statutory audit response must Deshmukh & Associates enforce?',
      options: [
        {
          id: 'opt-a',
          text: 'Issue MOC downgrading all four (`+₹163.08 L` prov, `−₹14.40 L` int, PBT `₹142.52 L`), report in LFAR, and qualify if refused.',
        },
        {
          id: 'opt-b',
          text: 'Accept the 05 April PDC on `DCB-14` (`95 DPD`) as sufficient to hold Standard status on 31 March.',
        },
        {
          id: 'opt-c',
          text: 'Pass MOC only on `DCB-14` (`+₹23.36 L`) and ignore `DCB-11`, `DCB-15`, and `DCB-16` to avoid depressing Branch PBT.',
        },
        {
          id: 'opt-d',
          text: 'Omit `DCB-11` and `DCB-15` from the LFAR once Branch Manager Kulkarni promises to obtain fresh stock statements in May and regularise DP.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['bnk-ex-02', 'bnk-ex-03', 'bnk-ex-04', 'bnk-ex-05'],
      weight: 1.5,
      standardReference: 'RBI IRAC Norms, RBI LFAR Guidelines & SA 705',
      debriefExplanation:
        'Uncollected PDCs never defer 90-day NPA recognition, same-day circular credits fail RBI genuine-recovery criteria, stale stock (>3 mos) voids Drawing Power, and `₹177.48 L` total PBT impact dwarfs `₹16.00 L` Branch Materiality—requiring full MOC + LFAR reporting (and SA 705 modification if unaccepted).',
      hints: {
        level1: 'Does a post-dated cheque dated 05 April count as cash recovery on 31 March, and can ₹177.48 L vs ₹16.00 L OM be waived?',
        level2: 'All four accounts (`DCB-11`, `14`, `15`, `16`) require MOC restatement + formal LFAR disclosure.',
        level3: 'Issue full MOC (`+₹163.08 L` provision, `−₹14.40 L` interest, Adjusted PBT `₹142.52 L`) and report in LFAR.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 5 loan items across EX-01..EX-05, separate compliant NPAs from misclassified accounts, and document Condition/Criteria/Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'bnk-smp-01',
        referenceCode: 'DCB-19',
        area: 'Doubtful (D2) Verification',
        description: 'Wardha Cotton Mills (`₹200.00 L`, 30m NPA, Verified Sec `₹150.00 L`)',
        recordedAmountLabel: '₹110.00 L Prov',
        vouchingResult:
          'VERIFIED COMPLIANT: 30m NPA (`18m` in Doubtful = D2). Required = `40%×150` (`₹60 L`) + `100%×50` (`₹50 L`) = `₹110.00 L` matching CBS provision (EX-01 & EX-04).',
        linkedExhibitId: 'bnk-ex-01',
        hasException: false,
      },
      {
        id: 'bnk-smp-02',
        referenceCode: 'DCB-14',
        area: '90-Day Delinquency Audit',
        description: 'Sahyadri Forgings Ltd. (`₹160.00 L`, CBS `95 DPD`, Standard)',
        recordedAmountLabel: '₹0.64 L Held',
        vouchingResult:
          'EXCEPTION (95 DPD > 90 DAYS): Post-dated cheque (`05 Apr`) cannot defer NPA. Reclassify to Sub-Standard (`15% = ₹24.00 L`, Addl Prov `+₹23.36 L`, reverse `₹4.80 L` interest).',
        linkedExhibitId: 'bnk-ex-02',
        hasException: true,
      },
      {
        id: 'bnk-smp-03',
        referenceCode: 'DCB-15',
        area: 'Stock Statement & DP Audit',
        description: 'Mahalaxmi Polyfilms (`₹140.00 L`, Last Stock Stmt Aug 2025)',
        recordedAmountLabel: '₹0.56 L Held',
        vouchingResult:
          'EXCEPTION (STALE STOCK > 7 MOS): Drawing Power expired (> 3 mos overdue -> > 90 days irregular). Reclassify to Sub-Standard (`15% = ₹21.00 L`, Addl Prov `+₹20.44 L`, reverse `₹4.20 L` interest).',
        linkedExhibitId: 'bnk-ex-04',
        hasException: true,
      },
      {
        id: 'bnk-smp-04',
        referenceCode: 'DCB-16',
        area: 'D2 Split & Valuation Audit',
        description: 'Vidarbha Textile Exports (`₹180.00 L`, 26m NPA, Valuer `₹100.00 L`)',
        recordedAmountLabel: '₹27.00 L Held',
        vouchingResult:
          'EXCEPTION (UNDER-PROVISIONED D2): 26m NPA is Doubtful D2 (`40%×100 + 100%×80 = ₹120.00 L`). Subtract ₹27.00 L held -> Addl Prov `+₹93.00 L` (EX-01 & EX-04).',
        linkedExhibitId: 'bnk-ex-04',
        hasException: true,
      },
      {
        id: 'bnk-smp-05',
        referenceCode: 'DCB-11',
        area: 'CC Ledger & RTGS Audit',
        description: 'Konkan Castings Ltd. (`₹180.00 L`, CBS `DPD 0`, DP `₹145.00 L`)',
        recordedAmountLabel: '₹0.72 L Held',
        vouchingResult:
          'EXCEPTION (SAME-DAY CREDIT REVERSAL): `EX-02` (`11:15 IST` `₹12.00 L` in) & `EX-03` (`16:40 IST` `₹12.00 L` out to sister firm) masked a 112-day out-of-order CC. Downgrade to Sub-Standard (`₹27.00 L`, `+₹26.28 L` MOC, reverse `₹5.40 L` interest).',
        linkedExhibitId: 'bnk-ex-03',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'bnk-fnd-01',
        title: 'Finding 1 — Delinquency, Stale Stock & Split D2 Provisioning Errors (`DCB-14`, `15`, `16`)',
        prompt:
          'Document the factual Condition, Criteria, and Financial Effect for `DCB-14`, `DCB-15`, and `DCB-16`.',
        conditionPlaceholder: 'Cite `DCB-14` (95 DPD), `DCB-15` (7m stale stock), and `DCB-16` (26m NPA / ₹100 L valuation)...',
        criteriaPlaceholder: 'Cite RBI IRAC 90-day rule, DP stock rules & D2 split rates (`40%/100%`)...',
        effectPlaceholder: 'Quantify `+₹136.80 L` addl provision across these 3 loans + `₹9.00 L` interest reversal...',
        modelCondition:
          '`DCB-14` (95 DPD) & `DCB-15` (Aug 2025 stock statement) remain Standard on CBS (`0.40%`), while `DCB-16` (`26` NPA mos, updated security `₹100.00 L`) remains Sub-Standard (`₹27.00 L`).',
        modelCriteria:
          'RBI IRAC norms classify `>90` DPD and expired-DP CC accounts as Sub-Standard (`15%`) with interest reversal, and >12m NPAs as Doubtful D2 (`40%` secured + `100%` unsecured).',
        modelEffect:
          'Requires `+₹136.80 L` additional provision (`23.36 + 20.44 + 93.00`) and `₹9.00 L` uncollected interest reversal (`4.80 + 4.20`).',
      },
      {
        id: 'bnk-fnd-02',
        title: 'Finding 2 — Late-March Cash Credit Ledger Movements (`DCB-11` Cross-Check)',
        prompt:
          'Cross-reference EX-02, EX-03, and EX-04 on `DCB-11` (`Konkan Castings Ltd.`) to document Condition, Criteria, and Effect.',
        conditionPlaceholder: 'Link EX-02 `11:15 IST` inward credit vs EX-03 `16:40 IST` outward RTGS & EX-04 DP `₹145 L`...',
        criteriaPlaceholder: 'Cite RBI IRAC out-of-order CC & genuine recovery rules...',
        effectPlaceholder: 'Quantify `+₹26.28 L` MOC provision (`₹27.00 − ₹0.72 L`) & `₹5.40 L` interest reversal...',
        modelCondition:
          '`DCB-11` (`₹180.00 L` O/S vs. `₹145.00 L` DP) received `₹12.00 L` from sister entity Konkan Allied Works at `11:15 IST` on 28 Mar (`EX-02`), resetting DPD from 112 to 0, then wired `₹12.00 L` back at `16:40 IST` (`EX-03`).',
        modelCriteria:
          'Under RBI IRAC norms (`12 Nov 2021` clarification), temporary same-day circular credits do not represent genuine arrears clearance; an account out of order `>90` days must be NPA.',
        modelEffect:
          'Downgrade `DCB-11` to Sub-Standard (`+₹26.28 L` addl provision) and reverse `₹5.40 L` accrued interest—bringing total branch MOC PBT hit to `₹177.48 L` (`> ₹16.00 L` OM).',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'bnk-wq-01',
      title: 'Asset Classification MOC Schedule, Provision Working & Formal LFAR Remarks',
      prompt:
        'Prepare the Branch Audit Memorandum of Changes (MOC) and Formal LFAR Observations for Deccan Co-operative Bank (Pune Corporate Branch, FY 2025–26): (1) Summarize required Asset Reclassifications and Provision/Interest adjustments across `DCB-11`, `DCB-14`, `DCB-15`, and `DCB-16` (comparing total PBT impact against `₹16.00 L` Branch OM and showing Adjusted PBT and Audited GNPA); (2) Refute Branch Manager Kulkarni’s classification excuses in EX-05; and (3) Draft crisp LFAR remarks covering NPA detection controls, Cash Credit ledger overrides, stock statement delays, and stale security valuations.',
      guidanceNote:
        'Reconcile all MOC figures cleanly (`+₹163.08 L` Additional Provision + `₹14.40 L` Interest Reversal = `₹177.48 L`; Adjusted PBT `₹142.52 L`; Audited GNPA `₹1,480.00 L` / `37.00%`) and flag `` on RBI circular dates/rates.',
      recommendedWords: '260–380 words',
      modelAnswer: [
        'STATUTORY BRANCH AUDIT MOC & LFAR OBSERVATIONS — DECCAN CO-OPERATIVE BANK (PUNE CORPORATE BRANCH, FY 2025–26)',
        '1. Memorandum of Changes (MOC) — Asset Classification, Provisioning & Income Reversal:',
        '• DCB-11 (Konkan Castings Ltd., ₹180.00 L): Reclassify from Standard (`0.40% = ₹0.72 L`) to Sub-Standard (`15% = ₹27.00 L`). Cross-checking EX-02 (`11:15 IST`) and EX-03 (`16:40 IST`) proves the 28 March `₹12.00 L` credit from sister concern Konkan Allied Works flowed right back out the same day while Drawing Power remained `₹145.00 L` (`112` days out of order). Addl Provision = `+₹26.28 L`; Reverse Uncollected Interest = `₹5.40 L`.',
        '• DCB-14 (Sahyadri Forgings Ltd., ₹160.00 L): Overdue `95` days (`> 90` days RBI IRAC limit). Uncollected `05 April` PDC (`₹16.00 L`) cannot preserve Standard status. Reclassify to Sub-Standard (`15% = ₹24.00 L`, Addl Provision = `+₹23.36 L`; Interest Reversal = `₹4.80 L`).',
        '• DCB-15 (Mahalaxmi Polyfilms Pvt. Ltd., ₹140.00 L): Last stock statement is 7 months stale (Aug 2025), voiding Drawing Power beyond 90 days. Reclassify to Sub-Standard (`15% = ₹21.00 L`, Addl Provision = `+₹20.44 L`; Interest Reversal = `₹4.20 L`).',
        '• DCB-16 (Vidarbha Textile Exports, ₹180.00 L): `26` NPA months -> Doubtful D2 (`1–3` yrs). Using March 2026 valuer security (`₹100.00 L`) under the Commercial Bank schedule: `40% × ₹100.00 L` (`₹40.00 L`) + `100% × ₹80.00 L` unsecured (`₹80.00 L`) = `₹120.00 L` (`+₹93.00 L` over `₹27.00 L` held).',
        '2. Portfolio & Profitability Impact:',
        'Total Additional MOC Provision = `₹163.08 L`; Total Uncollected Interest Reversal = `₹14.40 L`; Combined PBT Hit = `₹177.48 L` (`> ₹16.00 L` Branch OM), lowering Draft PBT from `₹320.00 L` to `₹142.52 L`. Audited Gross NPAs rise from `₹1,000.00 L` (`25.00%`) to `₹1,480.00 L` (`37.00%` of `₹4,000.00 L`).',
        '3. Formal LFAR Remarks:',
        '(a) CBS DPD Masking: Same-day circular credits (`DCB-11`) bypassed CBS NPA triggers—recommend automated same-day reversal alerts and promoter-group KYC flags; (b) Delinquency Override Rejected: Branch pressure to rely on PDCs (`DCB-14`) violates RBI IRAC; (c) Credit Monitoring: Enforce monthly stock-statement DP locks (`DCB-15`) and mandatory periodic IBBI collateral revaluations (`DCB-16`). Issue SA 705 qualification if MOC is rejected.',
      ],
      keyTerms: [
        { term: '163.08', aliases: ['93.00', '26.28', '23.36'] },
        { term: '14.40', aliases: ['177.48', '142.52'] },
        { term: 'DCB-11', aliases: ['same-day', 'Konkan'] },
        { term: 'DCB-14', aliases: ['95', 'PDC', 'Sahyadri'] },
        { term: 'LFAR', aliases: ['1,480', '1480', '37%'] },
      ],
      rubric: [
        {
          id: 'bnk-r1',
          criterion: 'Accurate Classification & MOC Working Across All 4 Accounts (`₹163.08 L`)',
          detail:
            'Computes `DCB-11` (`+₹26.28 L`), `DCB-14` (`+₹23.36 L`), `DCB-15` (`+₹20.44 L`), and `DCB-16` D2 split `40%/100%` (`+₹93.00 L`).',
          maxPoints: 8,
        },
        {
          id: 'bnk-r2',
          criterion: 'Income Recognition Reversal & PBT / GNPA Reconciliation',
          detail:
            'Reverses `₹14.40 L` uncollected interest, reconciles `₹320.00 → ₹142.52 L` PBT vs. `₹16.00 L` OM, and updates GNPA from `₹1,000 L` (`25%`) to `₹1,480 L` (`37%`).',
          maxPoints: 6,
        },
        {
          id: 'bnk-r3',
          criterion: 'Detection & Rebuttal of Same-Day Circular Credit (`DCB-11`) & 95-Day PDC (`DCB-14`)',
          detail:
            'Links `EX-02` (`11:15 IST`) + `EX-03` (`16:40 IST`) + `EX-04` (`₹145 L` DP) and rejects Branch Manager PDC and deferral requests.',
          maxPoints: 6,
        },
        {
          id: 'bnk-r4',
          criterion: 'Actionable Formal LFAR Remarks & SA 705 Reporting Consequence',
          detail:
            'Documents CBS DPD override vulnerability, overdue stock statements (`DCB-15`), stale valuations (`DCB-16`), and SA 705 modification if MOC refused.',
          maxPoints: 5,
        },
      ],
      hints: {
        level1:
          'List each of the 4 MOC accounts (`DCB-11`, `14`, `15`, `16`) with old vs. new class, provision, and interest, then bridge PBT (`₹320 → ₹142.52 L`) and add 3 crisp LFAR points.',
        level2:
          'Check `₹26.28 + ₹23.36 + ₹20.44 + ₹93.00 = ₹163.08 L` and interest reversal `₹5.40 + ₹4.80 + ₹4.20 = ₹14.40 L`.',
        level3:
          'Include `₹163.08 L`, `₹14.40 L`, `₹142.52 L` Adjusted PBT, `₹1,480.00 L` GNPA, `DCB-11` same-day credit, `DCB-14` `95 DPD`, `DCB-15` stale stock, `DCB-16` `40%/100%`, and LFAR.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'bnk-iss-01',
      title: '95-Day Delinquency Override (`DCB-14`) & 7-Month Stale Stock Statement (`DCB-15`)',
      summary:
        'Rejected Branch Manager Kulkarni’s 05 April PDC plea on `DCB-14` (`95 DPD > 90` days -> Sub-Standard `+₹23.36 L` provision, `₹4.80 L` interest reversal) and downgraded `DCB-15` (`7-month` stale stock voiding Drawing Power -> Sub-Standard `+₹20.44 L` provision, `₹4.20 L` interest reversal).',
      provingExhibitIds: ['bnk-ex-01', 'bnk-ex-02', 'bnk-ex-04', 'bnk-ex-05'],
      standardReference: 'RBI Master Circular on IRAC Norms (90-Day & DP Rules)',
      detectionCalculationIds: ['bnk-calc-01', 'bnk-calc-03', 'bnk-calc-04'],
      detectionDecisionIds: ['bnk-dec-01', 'bnk-dec-03'],
      detectionSampleIds: ['bnk-smp-02', 'bnk-smp-03'],
    },
    {
      id: 'bnk-iss-02',
      title: 'Doubtful (D2) Split Provisioning & Obsolete Valuation Shortfall (`DCB-16`)',
      summary:
        'Downgraded `DCB-16` (`26` NPA months -> Doubtful D2 `1–3` yrs) using the March 2026 IBBI valuer report (`₹100.00 L` realizable security vs. `₹180.00 L` O/S -> `40% × 100 + 100% × 80 = ₹120.00 L` required vs. `₹27.00 L` held = `+₹93.00 L` MOC).',
      provingExhibitIds: ['bnk-ex-01', 'bnk-ex-04'],
      standardReference: 'RBI IRAC Split Doubtful Provisioning (Commercial Schedule)',
      detectionCalculationIds: ['bnk-calc-02', 'bnk-calc-03', 'bnk-calc-04'],
      detectionDecisionIds: ['bnk-dec-01'],
      detectionSampleIds: ['bnk-smp-04'],
    },
    {
      id: 'bnk-iss-03',
      title: 'Same-Day Circular Credits Masking Out-of-Order CC (`DCB-11`)',
      summary:
        'Cross-checked EX-02 (`11:15 IST` `₹12.00 L` credit resetting DPD from `112` to `0`), EX-03 (`16:40 IST` `₹12.00 L` outward RTGS back to sister entity Konkan Allied Works), and EX-04 (`₹145.00 L` DP), downgrading `DCB-11` to Sub-Standard (`+₹26.28 L` MOC, `₹5.40 L` interest reversal) and bringing total PBT hit to `₹177.48 L`.',
      provingExhibitIds: ['bnk-ex-01', 'bnk-ex-02', 'bnk-ex-03', 'bnk-ex-04'],
      standardReference: 'RBI IRAC Norms (Out-of-Order CC & 12 Nov 2021 Circular) & LFAR',
      detectionCalculationIds: ['bnk-calc-03', 'bnk-calc-04'],
      detectionDecisionIds: ['bnk-dec-02', 'bnk-dec-03'],
      detectionRequiredExhibitIds: ['bnk-ex-02', 'bnk-ex-03', 'bnk-ex-04'],
      detectionSampleIds: ['bnk-smp-05'],
    },
  ],

  followUpQuestions: [
    {
      id: 'bnk-fu-01',
      question:
        'Why could the statutory auditor NOT rely on CBS DPD = 0 for Konkan Castings Ltd. (`DCB-11`) after seeing the `₹12.00 Lakh` credit on 28 March 2026 in EX-02?',
      standardReference: 'RBI Master Circular on IRAC Norms & Nov 2021 Clarification',
      suggestedAnswer:
        'CBS automatically reset DPD to `0` when `NEFT-IN-8841` (`₹12.00 L` at `11:15 IST`) briefly reduced balance from `₹180.00 L` to `₹168.00 L` below the `₹175.00 L` limit. However, `EX-03` reveals an outward RTGS of the exact `₹12.00 L` back to the same sister entity (`Konkan Allied Works`) at `16:40 IST` the same day, while `EX-04` shows Drawing Power was only `₹145.00 L`. Because zero genuine economic recovery occurred, the account remained continuously out of order (`112` days > `90` days) and had to be downgraded to Sub-Standard with interest reversal.',
    },
    {
      id: 'bnk-fu-02',
      question:
        'Explain how split provisioning works for `DCB-16` (`Vidarbha Textile Exports`, `₹180.00 L` O/S, `26` NPA months, updated valuation `₹100.00 L`) under the RBI Commercial Bank schedule—and note how Urban Co-operative Bank circulars can differ.',
      standardReference: 'RBI IRAC Doubtful Asset Provisioning Norms',
      suggestedAnswer:
        'At `26` months as NPA (`14` months in Doubtful after the initial 12 Sub-Standard months), `DCB-16` falls in Doubtful D2 (`1–3` years). Under the Commercial Bank IRAC schedule adopted by the branch, the `₹100.00 L` realizable security attracts `40%` (`₹40.00 L`) and the `₹80.00 L` unsecured shortfall attracts `100%` (`₹80.00 L`), totalling `₹120.00 L` (`+₹93.00 L` over `₹27.00 L` held). By contrast, standalone Urban Co-operative Bank (UCB) guidelines historically prescribe `20%` (D1) / `30%` (D2) on secured Doubtful portions—making it mandatory to verify the RBI master direction tier applicable to the entity for the audit year ``.',
    },
    {
      id: 'bnk-fu-03',
      question:
        'Branch Manager Kulkarni argues that `DCB-14` (`95 DPD`) has a ₹16.00 L Post-Dated Cheque dated 05 April 2026 and therefore should remain Standard at 31 March. What are the Income Recognition, Asset Classification, and LFAR consequences?',
      standardReference: 'RBI IRAC Norms & Revised LFAR Guidelines',
      suggestedAnswer:
        'Classification follows actual realization as of 31 March—not post-dated cheques or management assurances. Exceeding `90` DPD makes `DCB-14` a Sub-Standard NPA (`15% × ₹160.00 L = ₹24.00 L`, `+₹23.36 L` MOC provision), requires reversal of `₹4.80 L` accrued uncollected interest, and must be reported in the Long Form Audit Report (LFAR) under Advances / NPA identification (`SA 705` modification if management refuses the MOC).',
    },
  ],
};
