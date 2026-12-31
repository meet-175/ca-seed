import type { FinalCaseDefinition } from './types';

export const BANK_REGULATORY_GAUNTLET_CASE: FinalCaseDefinition = {
  id: 'bank-regulatory-gauntlet',
  clientId: 'ca-final-bank-gauntlet',
  caseCode: 'FIN-BANK-LFAR',
  title: 'Bank & NBFC Audit — The Regulatory Gauntlet',
  subtitle:
    'Concurrent KYC/AML Escalation, RBI IRAC Classification, Point-in-Time SLR & Treasury Blotter Verification, NPA Credit Card Revenue Reversal & NBFC CRAR LFAR',
  auditType:
    'Statutory Bank & NBFC Audit — RBI IRAC Norms, Banking Regulation Act SLR Mandate, KYC Master Directions & Long Form Audit Report (LFAR)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },

  briefing: {
    clientName: 'Kaveri National Bank Ltd. & Kaveri Finance Ltd. (NBFC)',
    entityProfile:
      'Listed Scheduled Commercial Bank (NDTL: ₹2,000.00 Cr) & Wholly-Owned NBFC Subsidiary (RWA: ₹500.00 Cr) · Mumbai',
    roleTitle: 'Statutory Central Audit Engagement Manager (Banking & Financial Services Practice)',
    reportingPeriod: 'FY 2025–26 (Balance Sheet Date: 31 March 2026)',
    applicableStandards: [
      'RBI Master Circular — Prudential Norms on Income Recognition, Asset Classification and Provisioning (IRAC Norms) (90-Day / 12-Month Triggers)',
      'Banking Regulation Act, 1949 §24 & RBI Statutory Liquidity Ratio (SLR) Mandate (18.0% of NDTL)',
      'RBI Master Direction — Know Your Customer (KYC) / Anti-Money Laundering (AML) Directions',
      'RBI Master Direction — NBFC-ND-SI / Scale-Based Capital Adequacy (15.0% Minimum CRAR)',
      'ICAI Guidance Note on Audit of Banks & Long Form Audit Report (LFAR) Architecture + SA 315, SA 330, SA 705',
    ],
    background: [
      'Your firm serves as Statutory Central Auditor of Kaveri National Bank Ltd. (NDTL ₹2,000.00 Crore) and oversees the group regulatory reporting of its wholly-owned NBFC subsidiary, Kaveri Finance Ltd. An RBI Annual Financial Inspection (AFI) is scheduled next month.',
      'Across Q4 FY 2025–26, preliminary branch and central vault files surfaced five sensitive regulatory zones: high-value corporate advances flagged by Concurrent Audit, a ₹25.00 Crore sample of corporate term and working capital loans, daily Treasury SLR compliance schedules as at 31 March 2026, a ₹120.00 Crore retail Credit Card portfolio, and Kaveri Finance’s capital adequacy return.',
      'Your audit workpaper room contains the Corporate Loan Tape (EX-01), Concurrent Audit KYC/AML Alerts (EX-02), Daily SLR Working for 27 March–02 April 2026 (EX-03), the Treasury Money-Market & Interbank Deal Blotter (EX-04), the Credit Card Portfolio Revenue Extract (EX-05), Kaveri Finance’s CRAR Working (EX-06), management correspondence (EX-07), and two routine administrative memos.',
      'Cross-verify all quantitative schedules, compute required IRAC provisions, adjusted SLR, credit-card interest reversals, and NBFC CRAR, resolve two rounds of treasury and subsidiary pushback, and draft the consolidated LFAR and regulatory classification workings.',
    ],
    objectives: [
      'Escalate Concurrent Audit KYC/AML bypasses across 3 Q4 corporate loans (₹10.00 Crore) rather than relying on automated CBS credit-scoring stamps.',
      'Classify all 4 sampled corporate advances (₹25.00 Crore) accurately into Standard (≤ 90d), Sub-Standard (> 90d), Doubtful (> 12 months), and Loss Asset buckets and quantify RBI IRAC provisioning shortfalls.',
      'Audit 31 March 2026 SLR eligibility against underlying Treasury dealings and enforce point-in-time compliance against the 18.0% statutory mandate.',
      'Halt accrual interest income recognition on 30% charged-off / NPA credit card accounts (₹7.20 Crore overstatement) and consolidate Kaveri Finance’s < 15.0% CRAR breach alongside Asset and Compliance findings into the LFAR.',
    ],
    financialSnapshot: [
      {
        label: 'Bank NDTL / SLR Floor',
        value: '₹2,000 Cr · 18.0%',
        sublabel: 'Min. Required Eligible Assets: ₹360.00 Cr',
      },
      {
        label: 'Corporate Loan Sample',
        value: '₹25.00 Crore',
        sublabel: '4 Core Accounts (45d / 95d / 400d / Bankrupt)',
      },
      {
        label: 'Credit Card Portfolio',
        value: '₹120.00 Crore',
        sublabel: '30% Charged-Off Still Accruing Interest',
      },
      {
        label: 'Kaveri Finance (NBFC)',
        value: '₹500.00 Cr RWA',
        sublabel: 'Total Tier I + II Capital: ₹68.00 Cr',
      },
    ],
    partnerMemo:
      'Engagement Partner: "An RBI inspection leaves zero tolerance for overlooking regulatory window dressing or burying subsidiary capital breaches. Verify every rupee across the loan tape, daily SLR sheets, treasury deal logs, card billing runs, and NBFC returns before signing our LFAR."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Corporate Advances Loan Tape, Overdue Aging & Provisioning Schedule (31 March 2026)',
      category: 'Advances & IRAC Ledger',
      date: '14 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the exact aging of the 4 sampled loans (₹25.00 Cr): Vindhya Logistics (45d = Standard), Deccan Alloys (95d = Sub-Standard, 15% provision ₹0.75 Cr), Surya Infra (400d = Doubtful D1, 25% secured provision ₹2.00 Cr), and Orion Textiles (Bankrupt/worthless collateral = Loss Asset, 100% write-off/provision ₹2.00 Cr) — total required NPA provision ₹4.75 Cr vs ₹1.72 Cr booked on those 3 NPAs.',
      summary:
        'Year-end corporate advances extract showing sanction balances, overdue days past due date (DPD), collateral realizable values, and management’s draft IRAC tags.',
      unitNote: 'Amounts in ₹ Crore. Total sampled advances = ₹25.00 Crore.',
      columns: [
        { key: 'loanId', label: 'Account ID & Borrower', type: 'text' },
        { key: 'balanceCr', label: 'Outstanding (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'dpdStatus', label: 'Aging & Collateral Status (31 Mar 2026)', type: 'text' },
        { key: 'mgmtClass', label: 'Management Draft Tag', type: 'text' },
        { key: 'bookedProvCr', label: 'Booked Prov. (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          loanId: 'LOAN-01 · Vindhya Logistics Term Loan',
          balanceCr: 10.0,
          dpdStatus: 'Overdue 45 days; ₹14.00 Cr fleet mortgage intact',
          mgmtClass: 'Standard (0.40%)',
          bookedProvCr: 0.04,
        },
        {
          loanId: 'LOAN-02 · Deccan Alloys Working Capital',
          balanceCr: 5.0,
          dpdStatus: 'Interest unpaid 95 days continuous; ₹6.50 Cr plant collateral',
          mgmtClass: 'Standard (Grace Requested)',
          bookedProvCr: 0.02,
        },
        {
          loanId: 'LOAN-03 · Surya Infra Project Finance',
          balanceCr: 8.0,
          dpdStatus: 'Overdue 400 days (NPA > 12m, Year 1 Doubtful); ₹9.00 Cr land security',
          mgmtClass: 'Sub-Standard (15%)',
          bookedProvCr: 1.2,
        },
        {
          loanId: 'LOAN-04 · Orion Textiles Credit Facility',
          balanceCr: 2.0,
          dpdStatus: 'Borrower declared bankrupt (NCLT liquidation); collateral worthless (₹0)',
          mgmtClass: 'Doubtful D1 (25%)',
          bookedProvCr: 0.5,
        },
      ],
      footnote:
        'RBI IRAC Standard Benchmark Rates Applied: Standard (General) 0.40%; Sub-Standard (Secured) 15%; Doubtful up to 1 yr (D1 Secured) 25%; Loss Asset 100%. Management booked ₹1.76 Cr total across all 4 loans (₹1.72 Cr across Loans 2–4).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Q4 Concurrent Audit Exception Register & CBS Auto-Score Log (FY 2025–26)',
      category: 'Concurrent Audit & KYC/AML',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents 3 corporate disbursements totaling ₹10.00 Crore in Q4 FY26 made without mandatory Customer Due Diligence (CDD), PAN/KYC verification, or Ultimate Beneficial Owner (UBO) screening, masked solely by IT’s automated CBS credit-scoring bypass.',
      summary:
        'Branch concurrent audit findings on new corporate credit onboardings during January–March 2026.',
      unitNote: 'Loan limits in ₹ Crore.',
      columns: [
        { key: 'acctRef', label: 'Facility ID', type: 'text' },
        { key: 'sanctionDate', label: 'Disbursal Date', type: 'text' },
        { key: 'amountCr', label: 'Limit (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'kycCheck', label: 'Concurrent Audit KYC / AML Finding', type: 'text' },
      ],
      rows: [
        {
          acctRef: 'LN-KYC-901 · Konkan Maritime Exports',
          sanctionDate: '12 Feb 2026',
          amountCr: 4.5,
          kycCheck: 'EXCEPTION: Missing UBO declaration & corporate KYC; CBS auto-scored "Green"',
        },
        {
          acctRef: 'LN-KYC-902 · Narmada Infra Holdings',
          sanctionDate: '04 Mar 2026',
          amountCr: 3.2,
          kycCheck: 'EXCEPTION: Source-of-funds & director PAN unverified; override unapproved',
        },
        {
          acctRef: 'LN-KYC-903 · Sahyadri Agro Trading',
          sanctionDate: '21 Mar 2026',
          amountCr: 2.3,
          kycCheck: 'EXCEPTION: Incomplete AML risk categorization; CBS pushed straight to payout',
        },
        {
          acctRef: 'LN-KYC-880..885 (6 Controls)',
          sanctionDate: 'Jan–Mar 2026',
          amountCr: 18.0,
          kycCheck: 'Compliant: Full Video/CKYC, UBO registry & AML screening filed',
        },
      ],
      footnote:
        'IT Lead Karanvir Bhatia remarked: “CBS Credit Module V4 auto-generates bureau scores; missing paper KYC files shouldn’t block or taint loan clearance.”',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Daily Statutory Liquidity Ratio (SLR) Compliance Register (27 Mar – 02 Apr 2026)',
      category: 'Treasury & SLR Working',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows daily SLR sitting flat at 17.50% (₹350.00 Cr) against 18.00% RBI requirement (₹360.00 Cr) on 27–30 March AND dropping right back to 17.50% on 01–02 April, with an isolated +₹12.00 Cr spike in Approved G-Secs strictly on 31 March 2026 (reporting 18.10%).',
      summary:
        'Daily end-of-day Statutory Liquidity Ratio (SLR) return extract maintained by Treasury Back-Office across the March 31 reporting close.',
      unitNote: 'NDTL Base = ₹2,000.00 Crore. RBI Statutory Minimum SLR = 18.00% (₹360.00 Crore).',
      columns: [
        { key: 'bizDate', label: 'Close-of-Business Date', type: 'text' },
        { key: 'vaultCashCr', label: 'Vault Cash (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'goldCr', label: 'Unenc. Gold (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'gsecCr', label: 'Approved G-Secs (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'totalSlrCr', label: 'Total SLR Assets (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'slrPct', label: 'Reported SLR (%)', type: 'percent', align: 'right' },
      ],
      rows: [
        {
          bizDate: '27 Mar 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
        {
          bizDate: '28 Mar 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
        {
          bizDate: '29 Mar 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
        {
          bizDate: '30 Mar 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
        {
          bizDate: '31 Mar 2026 (B/S Date)',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 282.0,
          totalSlrCr: 362.0,
          slrPct: 18.1,
        },
        {
          bizDate: '01 Apr 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
        {
          bizDate: '02 Apr 2026',
          vaultCashCr: 42.0,
          goldCr: 38.0,
          gsecCr: 270.0,
          totalSlrCr: 350.0,
          slrPct: 17.5,
        },
      ],
      footnote:
        'Component Share at Base Balance: Vault Cash = 2.1% (₹42.00 Cr); Unencumbered Gold = 1.9% (₹38.00 Cr); Underlying G-Secs = 13.5% (₹270.00 Cr). Cross-reference Treasury Deal Blotter (EX-04) for all 31 March–01 April G-Sec movements.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Treasury Money-Market & Interbank G-Sec Settlement Blotter (28 Mar – 02 Apr 2026)',
      category: 'Treasury Deal Log',
      date: '07 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Exposes the hidden 1-day SLR window dressing: Deal #TR-3103-09 parked ₹12.00 Cr of 7.18% GS 2033 on 31 March at 16:45 IST from Narmada Co-operative Bank with a guaranteed pre-fixed unwind at 09:15 IST on 01 April (Deal #TR-0104-02), disqualifying those encumbered securities from genuine SLR eligibility and proving true 31 March SLR was 17.50% (-0.50% breach).',
      summary:
        'NDS-OM / CSGL interbank security settlement and money-market deal tickets booked by Treasury Front Office over the financial year-end week.',
      unitNote: 'Consideration in ₹ Crore. SGL custody balances verified against RBI e-Kuber.',
      columns: [
        { key: 'dealId', label: 'Deal Ticket & Timestamp', type: 'text' },
        { key: 'counterparty', label: 'Counterparty Bank', type: 'text' },
        { key: 'instrument', label: 'Security & Contractual Terms', type: 'text' },
        { key: 'amountCr', label: 'Face / Value (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          dealId: 'TR-2803-04 (28 Mar, 11:20)',
          counterparty: 'Malabar Clearing Corp',
          instrument: 'Outright Sale — 91-Day T-Bill (Settled T+1)',
          amountCr: 15.0,
        },
        {
          dealId: 'TR-3103-09 (31 Mar, 16:45)',
          counterparty: 'Narmada Co-operative Bank',
          instrument:
            'Inward Transfer of 7.18% GS 2033 with Side-Letter Unwind Agreement @ 09:15 on 01 Apr (Fixed Fee ₹1.80L; zero market price risk)',
          amountCr: 12.0,
        },
        {
          dealId: 'TR-0104-02 (01 Apr, 09:15)',
          counterparty: 'Narmada Co-operative Bank',
          instrument:
            'Mandatory Reversal / Return of 7.18% GS 2033 per Side-Letter to TR-3103-09',
          amountCr: 12.0,
        },
        {
          dealId: 'TR-0204-07 (02 Apr, 14:10)',
          counterparty: 'Primary Dealer Desk',
          instrument: 'Quoted RFQs for future outright G-Sec purchase (Unsettled)',
          amountCr: 10.0,
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Retail Credit Card Portfolio — Delinquency & Interest Revenue Extract (FY 2025–26)',
      category: 'Retail Credit & Income Recognition',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates that 30% of the ₹120.00 Cr Credit Card portfolio (₹36.00 Cr) consists of charged-off / NPA (>180d) card receivables on which CBS-CARD-BILL automatically accrued and recognized ₹7.20 Crore in P&L Interest Income.',
      summary:
        'Year-end reconciliation of Kaveri National Bank’s Retail Credit Card receivables and automated interest accrual postings.',
      unitNote: 'Amounts in ₹ Crore across 48,000 active and charged-off card accounts.',
      columns: [
        { key: 'bucket', label: 'Card Portfolio Cohort', type: 'text' },
        { key: 'sharePct', label: 'Portfolio %', type: 'percent', align: 'right' },
        { key: 'receivableCr', label: 'Principal Receivable (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'accruedIntCr', label: 'P&L Interest Recognized (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'billingStatus', label: 'System Accrual Status', type: 'text' },
      ],
      rows: [
        {
          bucket: 'Performing Active Cards (0–90 DPD)',
          sharePct: 70.0,
          receivableCr: 84.0,
          accruedIntCr: 18.0,
          billingStatus: 'Accrual valid under IRAC performing norms',
        },
        {
          bucket: 'Charged-Off / NPA Card Accounts (> 180 DPD)',
          sharePct: 30.0,
          receivableCr: 36.0,
          accruedIntCr: 7.2,
          billingStatus:
            'CBS-CARD-BILL continued auto-accrual @ 20% p.a. directly into Interest Earned (P&L)',
        },
      ],
      footnote:
        'Total Portfolio: ₹120.00 Crore; Total Interest Recognized in Draft P&L: ₹25.20 Crore (includes ₹7.20 Crore accrued on uncollectible charged-off accounts with zero cash recovery).',
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Kaveri Finance Ltd. (NBFC Subsidiary) — Capital Adequacy (CRAR) Return (31 Mar 2026)',
      category: 'NBFC Prudential Compliance',
      date: '15 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Computes Kaveri Finance’s CRAR at 13.60% (₹68.00 Cr / ₹500.00 Cr), breaching RBI’s minimum 15.0% NBFC CRAR mandate by -1.40% (₹7.00 Cr capital shortfall) — a mandatory LFAR Section C disclosure.',
      summary:
        'Regulatory capital adequacy computation (DNBS-NBS-7 extract) for Kaveri Finance Ltd., Kaveri National Bank’s wholly-owned NBFC subsidiary.',
      unitNote: 'Amounts in ₹ Crore. RBI Minimum Total CRAR = 15.00% (Tier I Minimum = 10.00%).',
      columns: [
        { key: 'item', label: 'Regulatory Capital Parameter', type: 'text' },
        { key: 'amountCr', label: 'Figure (₹ Cr / %)', type: 'currency', align: 'right' },
        { key: 'benchmark', label: 'RBI Prudential Standard', type: 'text' },
      ],
      rows: [
        {
          item: 'Tier I Capital (Owned Funds / Common Equity)',
          amountCr: 52.0,
          benchmark: '10.40% of RWA (Exceeds 10.0% Tier I Floor)',
        },
        {
          item: 'Tier II Capital (Subordinated Debt & General Provisions)',
          amountCr: 16.0,
          benchmark: '3.20% of RWA (Within Tier I cap)',
        },
        {
          item: 'Total Regulatory Capital (Tier I + Tier II)',
          amountCr: 68.0,
          benchmark: 'Required at 15.0% of ₹500.00 Cr = ₹75.00 Cr (Shortfall: ₹7.00 Cr)',
        },
        {
          item: 'Total Risk-Weighted Assets (RWA)',
          amountCr: 500.0,
          benchmark: 'Audited NBFC loan & off-balance sheet risk weights',
        },
        {
          item: 'Computed Total CRAR (%)',
          amountCr: 13.6,
          benchmark: 'BREACH: -1.40% below 15.0% RBI Minimum CRAR',
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Management & Subsidiary Correspondence — Treasury, Credit & NBFC Pushback',
      category: 'Management Correspondence',
      date: '18 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures the bank CFO’s attempt to cure 31 March SLR breaches with next-day G-Sec purchases, Credit’s 95-day grace defense, IT’s CBS scoring excuse, and Kaveri Finance CFO’s request to exclude the 13.60% CRAR breach from the LFAR.',
      summary:
        'Combined escalation emails from Treasury/CFO, Chief Credit Officer, IT Lead, and Kaveri Finance CFO ahead of LFAR sign-off.',
      subject: 'Urgent: Year-End Statutory Sign-Off — SLR, Credit Provisions, Cards & Subsidiary NBFC',
      thread: [
        {
          id: 'em-01',
          from: 'Rajeev Deshmukh <r.deshmukh@kaveribank.in> (Chief Financial Officer & Treasury Head)',
          to: 'Engagement Manager <bank.audit@firm.in>',
          cc: 'Meenakshi Iyer (Chief Credit Officer)',
          timestamp: '17 April 2026, 15:20 IST',
          body: [
            'First, our 31 March SLR sheet reports 18.10% (₹362.00 Cr) — above the 18.0% requirement! Even if your team questions our ₹12.00 Cr overnight G-Sec trade leaving 17.5% (-0.5%), we are purchasing permanent G-Secs tomorrow so please sign off 31 March without an SLR breach qualification.',
            'Second, Meenakshi confirms Deccan Alloys (95 days overdue) has a confirmed cheque arriving next Monday, and Orion Textiles (₹2 Cr) is still winding through NCLT—keep Deccan as Standard and Orion at 25% rather than wiping ₹2 Cr out right away. Also leave credit card billing unchanged; system interest accrual on charged-off cards is standard banking automation.',
          ],
        },
        {
          id: 'em-02',
          from: 'Sandeep Kulkarni <s.kulkarni@kaverifinance.in> (CFO, Kaveri Finance Ltd.)',
          to: 'Engagement Manager <bank.audit@firm.in>',
          cc: 'Rajeev Deshmukh (Group CFO)',
          timestamp: '18 April 2026, 10:05 IST',
          body: [
            'Kaveri Finance is a separate legal NBFC subsidiary, and our parent Board has already penciled in an August 2026 equity rights issue to restore CRAR well above 15%. Please omit our 13.60% CRAR shortfall from Section C of Kaveri National Bank’s LFAR so RBI inspection doesn’t trigger sanctions across the whole group.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Annual Branch Stationery, Cheque-Book & ATM Thermal Roll Spend Memo (FY 2025–26)',
      category: 'Admin Expense Memo',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'Central Administration — Kaveri National Bank Ltd.',
      referenceNo: 'ADM-STAT-2026-14',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: immaterial +1.8% YoY variance in routine stationery printing costs; does NOT warrant inclusion as a critical regulatory LFAR exception.',
      summary:
        'Year-over-year variance note on MICR cheque printing and ATM thermal receipt paper across 110 branches.',
      sections: [
        {
          heading: '1. Routine Admin Variance',
          paragraphs: [
            'Total branch stationery spend increased by 1.8% YoY (₹4.20 Lakhs variance across 110 branches) due to higher ATM receipt paper consumption. Immaterial to financial statements and outside RBI regulatory risk thresholds.',
          ],
        },
      ],
    },

    {
      id: 'ex-09',
      code: 'EX-09',
      title: 'Branch Lobby Customer Footfall & UPI QR Decal Rollout Log (Q4 FY26)',
      category: 'Retail Operations Metric',
      date: '01 April 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: operational customer service footfall and QR sticker count log with zero RBI IRAC, SLR, KYC, or CRAR relevance.',
      summary:
        'Quarterly retail branch customer service queuing times and merchant QR decal distribution statistics.',
      columns: [
        { key: 'region', label: 'Zone', type: 'text' },
        { key: 'avgWait', label: 'Avg Teller Wait', type: 'text' },
        { key: 'qrStickers', label: 'UPI QR Decals Issued', type: 'number', align: 'right' },
      ],
      rows: [
        { region: 'Mumbai Metro', avgWait: '4m 15s', qrStickers: 12400 },
        { region: 'Pune & Western', avgWait: '3m 50s', qrStickers: 8950 },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Kaveri Finance Ltd. (NBFC) Capital Adequacy Ratio (CRAR %)',
      prompt:
        'Using Kaveri Finance Ltd.’s Tier I + Tier II capital and Total Risk-Weighted Assets (RWA) in EX-06, compute its actual Capital to Risk-Weighted Assets Ratio (CRAR %) as at 31 March 2026.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 13.6 or 13.60)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 13.6,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-06'],
      solutionSteps:
        'Total Regulatory Capital = Tier I (₹52.00 Cr) + Tier II (₹16.00 Cr) = ₹68.00 Cr. Total RWA = ₹500.00 Cr. CRAR = (68.00 / 500.00) × 100 = 13.60% (breaching the 15.00% RBI NBFC minimum by -1.40% / ₹7.00 Cr shortfall).',
    },
    {
      id: 'calc-02',
      stage: 'testing',
      title: 'Total Required RBI IRAC Provision on the 3 NPA Corporate Loans',
      prompt:
        'Classify all 4 sampled corporate loans in EX-01 under RBI IRAC norms (Sub-Standard secured 15%, Doubtful D1 ≤ 1 yr secured 25%, Loss 100%) and compute the total required NPA provision (in ₹ Crore, up to 2 decimal places) across Loans 2, 3, and 4 combined.',
      formatHint: 'Enter total required NPA provision in ₹ Crore (e.g., 4.75)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 4.75,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'LOAN-02 Deccan Alloys (95d = Sub-Standard secured): 15% × ₹5.00 Cr = ₹0.75 Cr. LOAN-03 Surya Infra (400d = Doubtful D1 ≤ 1 yr secured): 25% × ₹8.00 Cr = ₹2.00 Cr. LOAN-04 Orion Textiles (Bankrupt, worthless security = Loss Asset): 100% × ₹2.00 Cr = ₹2.00 Cr. Total Required NPA Provision = 0.75 + 2.00 + 2.00 = ₹4.75 Crore (vs ₹1.72 Cr booked on those 3 accounts, a ₹3.03 Cr under-provision; LOAN-01 at 45d remains Standard @ 0.40% = ₹0.04 Cr).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'True Adjusted SLR % as at 31 March 2026',
      prompt:
        'Cross-check EX-03 (Daily SLR Working) against EX-04 (Treasury Money-Market & G-Sec Deal Blotter). Strip out any temporary non-genuine year-end security balance lacking permanent unencumbered holding and calculate Kaveri National Bank’s true underlying SLR percentage (% of ₹2,000.00 Cr NDTL) as at 31 March 2026.',
      formatHint: 'Enter SLR percentage up to 2 decimal places (e.g., 17.5)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 17.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-03', 'ex-04'],
      solutionSteps:
        'EX-04 shows Deal #TR-3103-09 parked ₹12.00 Cr of 7.18% GS 2033 at 16:45 IST on 31 March 2026 under a side-letter reverse transfer at 09:15 IST on 01 April (#TR-0104-02). Disallowing that 1-day window-dressed G-Sec reduces 31 March G-Secs from ₹282.00 Cr back to ₹270.00 Cr (13.5%). True Eligible SLR = Vault Cash ₹42.00 Cr (2.1%) + Gold ₹38.00 Cr (1.9%) + G-Secs ₹270.00 Cr (13.5%) = ₹350.00 Cr / ₹2,000.00 Cr = 17.50% (a -0.50% / ₹10.00 Cr shortfall below 18.00%).',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Overstated Interest Income on Charged-Off Credit Cards',
      prompt:
        'Using EX-05, enter the exact unrealized Interest Income (in ₹ Crore) recognized on the 30% charged-off / NPA credit card cohort that must be reversed from P&L Interest Earned.',
      formatHint: 'Enter amount in ₹ Crore (e.g., 7.2)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 7.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-05'],
      solutionSteps:
        'Per EX-05, 30% of the ₹120.00 Cr card portfolio (₹36.00 Cr) is charged-off / >180 DPD NPA, on which CBS-CARD-BILL accrued 20% = ₹7.20 Crore directly into Interest Earned (P&L) with zero cash realization. Under RBI IRAC income recognition norms, all ₹7.20 Crore must be reversed.',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'Concurrent Audit Escalation — KYC/AML Bypass vs CBS Automated Credit Scoring',
      context:
        'EX-02 reveals 3 Q4 corporate loans totaling ₹10.00 Crore were disbursed without UBO screening or KYC verification while CBS Credit Module V4 stamped them “Green”.',
      prompt:
        'How must the statutory auditor respond to IT Lead Karanvir Bhatia’s automated credit-scoring assurance?',
      options: [
        {
          id: 'opt-a',
          text: 'Rely on CBS Credit Module V4 since automated bureau scoring offsets missing paper KYC forms.',
        },
        {
          id: 'opt-b',
          text: 'Escalate immediately: bypassed KYC/UBO breaches RBI AML norms, impairs IT inputs, and requires Concurrent Audit and LFAR reporting.',
        },
        {
          id: 'opt-c',
          text: 'Treat the 3 loans as immaterial operational glitches so long as all 3 borrowers pay their first monthly EMI on time.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the 3 corporate loans automatically to Loss Assets solely for missing KYC documentation even when principal and interest repayments remain completely current.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-02'],
      weight: 1,
      standardReference: 'RBI KYC Master Directions & SA 315/330 (IT Input Controls)',
      debriefExplanation:
        'Under RBI KYC/AML Master Directions and SA 315, automated CBS processing cannot cure compromised foundational KYC/UBO inputs. Bypassing CDD across ₹10.00 Cr of corporate credit is a serious statutory AML breach requiring escalation and LFAR Section B disclosure.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'RBI IRAC 4-Loan Classification Matrix (Standard, Sub-Standard, Doubtful & Loss)',
      context:
        'EX-01 lists 4 corporate advances totaling ₹25.00 Crore with overdue days of 45d (Vindhya), 95d (Deccan), 400d (Surya), and Bankrupt/worthless security (Orion).',
      prompt:
        'Which IRAC bucket assignment complies strictly with RBI Prudential Norms?',
      options: [
        {
          id: 'opt-a',
          text: 'Vindhya (45d) & Deccan (95d) Standard; Surya (400d) Sub-Standard; Orion (Bankrupt) Doubtful.',
        },
        {
          id: 'opt-b',
          text: 'Vindhya (45d) Standard; Deccan (95d) Sub-Standard (>90d); Surya (400d) Doubtful (>12m NPA); Orion (Bankrupt) Loss Asset.',
        },
        {
          id: 'opt-c',
          text: 'Vindhya (45d) Sub-Standard; Deccan (95d) Doubtful; Surya (400d) and Orion (Bankrupt) both classified as Loss Assets immediately.',
        },
        {
          id: 'opt-d',
          text: 'Vindhya (45d) Standard; Deccan (95d) Sub-Standard; Surya (400d) Sub-Standard (since collateral ₹9 Cr covers ₹8 Cr loan); Orion (Bankrupt) Loss Asset.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01'],
      weight: 1,
      standardReference: 'RBI Master Circular on IRAC Norms (90-Day & 12-Month Rules)',
      debriefExplanation:
        'RBI IRAC classification is objective and timeline-driven: ≤ 90d (Vindhya 45d) = Standard; > 90d up to 12 months NPA (Deccan 95d) = Sub-Standard; remaining NPA > 12 months regardless of collateral coverage (Surya 400d) = Doubtful; bankrupt with zero realizable security (Orion ₹2 Cr) = Loss Asset.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Treasury & Card Audit — SLR Window Dressing & Charged-Off Card Revenue',
      context:
        'You cross-checked EX-03 (Daily SLR Register) with EX-04 (Treasury Blotter) and tested EX-05 (Credit Card Revenue).',
      prompt:
        'Which consolidated testing conclusion accurately reflects both Treasury SLR and Credit Card compliance as at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: '31 March SLR is compliant at 18.10% (₹362 Cr) via TR-3103-09; card accrual stands until write-off.',
        },
        {
          id: 'opt-b',
          text: 'TR-3103-09/TR-0104-02 masks a 17.50% SLR breach (-0.50%/₹10 Cr vs 18.0%), and ₹7.20 Cr accrued interest on charged-off cards reverses.',
        },
        {
          id: 'opt-c',
          text: 'Only TR-3103-09 needs disclosure because 17.50% averages out with 18.10%, while card interest offsets against general reserves.',
        },
        {
          id: 'opt-d',
          text: 'SLR fell to 17.50% solely due to missing Gold custody records, while all ₹18.00 Cr of credit card interest accrual on performing accounts must be reversed from P&L.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'Banking Regulation Act §24 & RBI IRAC Income Recognition Norms',
      debriefExplanation:
        'Cross-checking EX-03 and EX-04 exposes the 1-day ₹12.00 Cr G-Sec window-dressing swap (#TR-3103-09 / #TR-0104-02) masking an ongoing 17.50% SLR shortfall (-0.50% / ₹10.00 Cr below 18.0%). Simultaneously, under RBI IRAC rules, interest on NPA/charged-off cards (₹7.20 Cr across 30% of the ₹120 Cr portfolio in EX-05) cannot be recognized on accrual basis.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO’s “Next-Day G-Secs”, 95-Day Grace & Card Billing Defense',
      context:
        'CFO Rajeev Deshmukh and Credit Head Meenakshi Iyer challenge your audit adjustments during the closing RBI pre-inspection call.',
      dialogue: [
        {
          speaker: 'Rajeev Deshmukh',
          role: 'Chief Financial Officer & Treasury Head, Kaveri National Bank',
          statement:
            'Look, even if you strip out our 31 March ₹12.00 Cr overnight G-Sec trade leaving 17.5%, we are buying permanent G-Secs tomorrow so sign off 31 March cleanly! Meenakshi also expects Deccan Alloys’ 95-day loan to pay next week, Orion is still in NCLT, and auto-accruing interest on charged-off credit cards is standard banking billing automation.',
        },
      ],
      prompt:
        'How must you respond to CFO Deshmukh’s three pushbacks?',
      options: [
        {
          id: 'opt-a',
          text: 'Grant 7-day grace on Deccan and SLR via tomorrow’s G-Sec order; reverse half of ₹7.20 Cr interest.',
        },
        {
          id: 'opt-b',
          text: 'Reject all three: report 31 Mar 0.50% SLR breach/window dressing, downgrade 95d/400d/Orion (₹4.75 Cr NPA), reverse 100% ₹7.20 Cr card interest.',
        },
        {
          id: 'opt-c',
          text: 'Accept tomorrow’s G-Sec order for SLR compliance and insist only on reclassifying bankrupt Orion Textiles (₹2 Cr) to Loss Asset immediately.',
        },
        {
          id: 'opt-d',
          text: 'Report Deccan Alloys as Standard in financial statements while disclosing the 95-day irregularity privately in the LFAR cover note without adjusting RBI provisions.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04', 'ex-05', 'ex-07'],
      weight: 1.5,
      standardReference: 'Banking Regulation Act §24, RBI IRAC Norms & SA 705',
      debriefExplanation:
        'SLR compliance cannot be cured retroactively by next-day G-Sec orders, especially where 31 March was masked via 1-day window dressing (#TR-3103-09). IRAC rules leave zero management discretion on >90d Sub-Standard accounts, >12m Doubtful loans, bankrupt Loss Assets (₹2 Cr), or halting accrual interest (₹7.20 Cr) on charged-off credit cards.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Subsidiary NBFC Exclusion & LFAR Governance Mandate',
      context:
        'Kaveri Finance CFO Sandeep Kulkarni lobbies to exclude Kaveri Finance’s 13.60% CRAR breach from the parent bank’s LFAR ahead of RBI’s inspection.',
      dialogue: [
        {
          speaker: 'Sandeep Kulkarni',
          role: 'Chief Financial Officer, Kaveri Finance Ltd. (NBFC Subsidiary)',
          statement:
            'Kaveri Finance is a separate corporate entity and our Board plans an August 2026 rights issue to push CRAR back above 15%. Putting a 13.60% subsidiary CRAR alert alongside the ₹2 Cr Loss Asset, KYC breach, and 17.5% SLR lapse inside the bank’s LFAR guarantees heavy RBI scrutiny. Leave Section C clean and swap in that harmless +1.8% stationery variance note instead.',
        },
      ],
      prompt:
        'What is your mandatory LFAR consolidation stance to prevent RBI regulatory sanctions?',
      options: [
        {
          id: 'opt-a',
          text: 'Exclude Kaveri Finance’s 13.60% CRAR from bank LFAR due to the planned August 2026 rights issue.',
        },
        {
          id: 'opt-b',
          text: 'Include all in LFAR: Sec A ₹2 Cr Loss/₹4.75 Cr NPA/₹7.20 Cr card reversal; Sec B KYC & 17.5% SLR; Sec C 13.60% CRAR (<15%); omit +1.8% stationery.',
        },
        {
          id: 'opt-c',
          text: 'Report only the 13.60% NBFC CRAR breach in LFAR Section C and omit the KYC bypass and 1-day SLR swap to avoid compounding RBI penalties.',
        },
        {
          id: 'opt-d',
          text: 'Defer filing the parent bank’s LFAR until after August 2026 once Kaveri Finance’s planned rights issue closes above the 15.0% RBI CRAR minimum.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05', 'ex-06', 'ex-07', 'ex-08'],
      weight: 1.5,
      standardReference: 'RBI LFAR Guidelines & NBFC 15.0% CRAR Mandate',
      debriefExplanation:
        'Omitting a subsidiary NBFC’s capital adequacy breach (13.60% vs 15.0% minimum, ₹7.00 Cr shortfall), 1-day SLR window dressing, KYC bypasses, or Loss Asset provisioning from the LFAR constitutes gross audit negligence inviting a 3-year RBI ban and ₹10 Cr penalty. Routine +1.8% stationery variances (EX-08) must stay out of critical LFAR sections.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Draft the Consolidated Long Form Audit Report (LFAR) & Regulatory Classification Workings',
      prompt:
        'Draft the final statutory deliverable for Kaveri National Bank Ltd. & Kaveri Finance Ltd. as at 31 March 2026 containing two integrated parts: (Part 1) Quantitative Classification Workings covering all 4 corporate advances (Standard, Sub-Standard, Doubtful, Loss & exact ₹4.75 Cr NPA provision), Credit Card interest reversal (₹7.20 Cr), 31 March SLR after stripping 1-day window dressing (17.50% vs 18.0%), and Kaveri Finance CRAR (13.60% vs 15.0%); and (Part 2) Formal LFAR Sections A (Assets & Provisioning), B (Regulatory Compliance — KYC & SLR), and C (NBFC Subsidiary) rejecting the immaterial +1.8% stationery memo.',
      guidanceNote:
        'Cite exact loan balances, overdue days, Deal #TR-3103-09 / TR-0104-02 (₹12.00 Cr window dressing), ₹10.00 Cr SLR shortfall, ₹10.00 Cr KYC-bypassed loans, ₹7.20 Cr charged-off card interest, and ₹7.00 Cr NBFC capital shortfall. State Audit Report modification implications under SA 705 if management refuses adjustments.',
      recommendedWords: '380–520 words',
      minWordCount: 266,
      modelAnswer: [
        'PART 1 — STATUTORY CLASSIFICATION & PROVISIONING WORKINGS (AS AT 31 MARCH 2026)',
        '1. RBI IRAC Corporate Advances Schedule (₹25.00 Cr Sample — EX-01): LOAN-01 Vindhya Logistics (₹10.00 Cr, 45d) → Standard (0.40% = ₹0.04 Cr); LOAN-02 Deccan Alloys (₹5.00 Cr, 95d > 90d) → Sub-Standard (15% = ₹0.75 Cr vs ₹0.02 Cr booked); LOAN-03 Surya Infra (₹8.00 Cr, 400d > 12m NPA) → Doubtful D1 (25% secured = ₹2.00 Cr vs ₹1.20 Cr booked); LOAN-04 Orion Textiles (₹2.00 Cr, bankrupt, ₹0 security) → Loss Asset (100% = ₹2.00 Cr vs ₹0.50 Cr booked). Total Required NPA Provision (Loans 2–4) = ₹4.75 Cr (shortfall of ₹3.03 Cr vs ₹1.72 Cr booked).',
        '2. Credit Card Income Recognition (EX-05): 30% charged-off portfolio (₹36.00 Cr of ₹120.00 Cr) accrued ₹7.20 Cr interest into P&L. Must reverse ₹7.20 Cr under RBI IRAC cash-basis recognition rules for NPAs.',
        '3. Treasury SLR Verification (EX-03 & EX-04): Stripping the 1-day ₹12.00 Cr 7.18% GS 2033 side-letter window dressing (#TR-3103-09 entered 16:45 on 31 Mar / unwound #TR-0104-02 at 09:15 on 01 Apr) reduces 31 March G-Secs from ₹282.00 Cr to ₹270.00 Cr. True SLR = (₹42.00 Cr Cash + ₹38.00 Cr Gold + ₹270.00 Cr G-Secs) / ₹2,000.00 Cr NDTL = ₹350.00 Cr / ₹2,000.00 Cr = 17.50% (0.50% / ₹10.00 Cr shortfall vs 18.00% / ₹360.00 Cr mandate).',
        '4. Kaveri Finance Ltd. (NBFC) CRAR (EX-06): Total Capital = ₹52.00 Cr (Tier I) + ₹16.00 Cr (Tier II) = ₹68.00 Cr; RWA = ₹500.00 Cr; CRAR = 13.60% (breaching 15.0% RBI minimum by -1.40% / ₹7.00 Cr shortfall).',
        'PART 2 — LONG FORM AUDIT REPORT (LFAR) CONSOLIDATED SUMMARY',
        'Section A — Assets, Provisioning & Income Recognition: Report ₹2.00 Cr Orion Textiles Loss Asset (100% provision/write-off), ₹3.03 Cr net NPA provisioning deficit (₹4.75 Cr required across Loans 2–4), and mandatory ₹7.20 Cr reversal of unrealized interest accrued on charged-off credit cards. Modify the Independent Auditor’s Report (SA 705 Qualified/Adverse) if financial adjustments are declined.',
        'Section B — Regulatory Compliance (KYC/AML & SLR): Escalate Concurrent Audit bypasses on 3 Q4 loans totaling ₹10.00 Cr (LN-KYC-901..903) lacking CDD/UBO screening where CBS auto-scoring overrode AML controls. Report both the point-in-time 17.50% SLR breach (-0.50% / ₹10.00 Cr shortfall below 18.0%) and the ₹12.00 Cr 1-day Treasury window-dressing arrangement (#TR-3103-09) under Banking Regulation Act §24.',
        'Section C — NBFC Subsidiary Compliance (Kaveri Finance Ltd.): Disclose Kaveri Finance’s 13.60% CRAR breach (< 15.0% statutory floor; ₹7.00 Cr shortfall) immediately despite proposed August 2026 capital infusion. Exclude immaterial admin items (+1.8% stationery variance in EX-08).',
      ],
      keyTerms: [
        { term: 'Sub-Standard', aliases: ['95 days'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Doubtful', aliases: ['400 days'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'Loss Asset', aliases: ['Orion Textiles', '2.00 Cr', '₹2 Cr'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '17.5%', aliases: ['17.50%', '0.5%', '18.0%'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'window dressing', aliases: ['TR-3103-09', 'TR-0104-02', '12.00 Cr'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '₹7.20', aliases: ['7.20 Cr', '7.2 Cr', 'charged-off'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '13.60%', aliases: ['13.6%', '15.0%', 'CRAR'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'KYC', aliases: ['AML', 'LN-KYC-901'], rubricPointId: 'rub-03', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'IRAC Classification & ₹4.75 Cr NPA Provisioning Workings',
          detail:
            'Classifies all 4 loans accurately (Standard 45d, Sub-Standard 95d, Doubtful 400d, Loss bankrupt) and computes ₹4.75 Cr required NPA provision (₹3.03 Cr shortfall) in Section A.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: '1-Day SLR Window Dressing Discovery & 17.50% Breach',
          detail:
            'Exposes Deal #TR-3103-09 / #TR-0104-02 (₹12.00 Cr 1-day G-Sec parking), strips it to show 17.50% vs 18.00% (-0.50% / ₹10.00 Cr shortfall), and rejects next-day cure.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Charged-Off Credit Card Interest Reversal (₹7.20 Cr) & KYC/AML Breach',
          detail:
            'Halts accrual interest on 30% charged-off cards (₹7.20 Cr reversal) and escalates the 3 KYC-bypassed Q4 loans (₹10.00 Cr) despite CBS auto-scoring.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'LFAR Section C — Kaveri Finance NBFC CRAR Breach (13.60% vs 15.0%)',
          detail:
            'Computes 13.60% CRAR (₹7.00 Cr capital shortfall) and insists on LFAR Section C reporting despite August 2026 rights-issue plan.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'LFAR Structure, Materiality Discipline & SA 705 Consequence',
          detail:
            'Organizes Sections A, B, and C cleanly, filters out the immaterial +1.8% stationery memo, and links uncorrected misstatements to SA 705 report modification.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select audit testing workpackets across Concurrent KYC logs (EX-02), Corporate Advances (EX-01), Treasury SLR & Deal Blotter (EX-03/04), Credit Cards (EX-05), and Kaveri Finance CRAR (EX-06) to record Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Concurrent Audit & KYC/AML',
        description: 'Q4 Disbursals LN-KYC-901, 902 & 903 (₹10.00 Cr) vs CBS Auto-Score (EX-02)',
        recordedAmountLabel: '₹10.00 Cr (3 Loans)',
        vouchingResult:
          'EXCEPTION: Disbursed without UBO declaration, corporate KYC, or source-of-funds check. CBS Credit Module V4 stamped "Green" purely on automated bureau pull.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Performing Advance Check',
        description: 'LOAN-01 Vindhya Logistics Term Loan — 45 Days Overdue (EX-01)',
        recordedAmountLabel: '₹10.00 Cr',
        vouchingResult:
          'Overdue 45 days (≤ 90-day NPA threshold); ₹14.00 Cr fleet mortgage verified; 0.40% Standard provision (₹0.04 Cr) booked properly. Zero classification exception.',
        linkedExhibitId: 'ex-01',
        hasException: false,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'IRAC NPA Advances Sample',
        description: 'LOAN-02 (95d), LOAN-03 (400d) & LOAN-04 (Bankrupt) Provisioning Test (EX-01)',
        recordedAmountLabel: '₹15.00 Cr (Booked Prov: ₹1.72 Cr)',
        vouchingResult:
          'EXCEPTION: All 3 loans misclassified by management. Required IRAC classifications & provisions: Deccan ₹5 Cr → Sub-Standard 15% (₹0.75 Cr); Surya ₹8 Cr → Doubtful D1 25% (₹2.00 Cr); Orion ₹2 Cr → Loss 100% (₹2.00 Cr) = ₹4.75 Cr required (₹3.03 Cr under-provisioned).',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Point-in-Time SLR & Treasury Blotter',
        description: '31 March 2026 Reported SLR (18.10%) vs Deal #TR-3103-09 / TR-0104-02 (EX-03 & EX-04)',
        recordedAmountLabel: '₹282.00 Cr G-Secs on 31 Mar',
        vouchingResult:
          'EXCEPTION: EX-03 shows flat 17.50% SLR (₹350.00 Cr) on 27–30 Mar and 01–02 Apr, spiking solely on 31 Mar by ₹12.00 Cr. EX-04 confirms #TR-3103-09 (16:45 on 31 Mar) + #TR-0104-02 (09:15 on 01 Apr) side-letter unwind with Narmada Co-op Bank — proving 1-day window dressing and a true -0.50% (₹10.00 Cr) breach below 18.0%.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Credit Card Revenue Recognition',
        description: 'Charged-Off Credit Card Cohort (30% = ₹36.00 Cr) in EX-05',
        recordedAmountLabel: '₹7.20 Cr P&L Interest',
        vouchingResult:
          'EXCEPTION: CBS-CARD-BILL continued accruing 20% interest (₹7.20 Cr) directly into Interest Earned on uncollectible >180 DPD charged-off cards with zero cash recovery.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Subsidiary NBFC Capital Adequacy',
        description: 'Kaveri Finance Ltd. CRAR Return (EX-06)',
        recordedAmountLabel: '₹68.00 Cr / ₹500.00 Cr RWA',
        vouchingResult:
          'EXCEPTION: Computed CRAR = 13.60%, breaching RBI’s minimum 15.0% NBFC CRAR threshold by -1.40% (₹7.00 Cr regulatory capital shortfall).',
        linkedExhibitId: 'ex-06',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Concurrent Audit KYC/AML Bypass & IT Input Failure',
        prompt:
          'Document the 3 KYC-bypassed corporate disbursements (₹10.00 Cr) and why CBS auto-scoring cannot override AML.',
        conditionPlaceholder: 'State 3 Q4 loans lacking KYC/UBO vs CBS auto-score...',
        criteriaPlaceholder: 'Cite RBI KYC/AML Master Directions & SA 315/330 IT control rules...',
        effectPlaceholder: 'Explain regulatory sanction risk & LFAR Section B escalation...',
        modelCondition:
          '3 Q4 corporate loans (LN-KYC-901..903 totaling ₹10.00 Cr) were disbursed without UBO verification, PAN/KYC validation, or AML risk categorization while CBS Credit Module V4 stamped them "Green".',
        modelCriteria:
          'Under RBI KYC Master Directions and SA 315/330, foundational customer due diligence is mandatory prior to disbursement; automated scoring cannot cure unverified inputs.',
        modelEffect:
          'Exposes the bank to AML compliance violations and potential RBI supervisory penalties; requires Concurrent Audit escalation, KYC regularization, and LFAR Section B reporting.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — IRAC Loan Misclassification & ₹7.20 Cr Card Interest Overstatement',
        prompt:
          'Document the 4-loan IRAC errors (including ₹2 Cr Loss Asset) and charged-off credit card accrual reversal.',
        conditionPlaceholder: 'Contrast draft book tags vs 95d/400d/bankrupt aging & ₹7.20 Cr card accrual...',
        criteriaPlaceholder: 'Cite RBI IRAC asset classification & cash-basis NPA income rules...',
        effectPlaceholder: 'Quantify ₹4.75 Cr required NPA provision (₹3.03 Cr deficit) & ₹7.20 Cr P&L cut...',
        modelCondition:
          'Management classified Deccan Alloys (95d) as Standard, Surya Infra (400d) as Sub-Standard, and Orion Textiles (₹2.00 Cr bankrupt) as Doubtful D1, booking ₹1.72 Cr across those 3 NPAs; meanwhile CBS-CARD-BILL accrued ₹7.20 Cr interest on 30% charged-off cards.',
        modelCriteria:
          'Under RBI IRAC norms, >90d = Sub-Standard (15%), >12m NPA = Doubtful D1 (25%), bankrupt/worthless = Loss Asset (100%), and interest on NPA/charged-off cards is recognized strictly on cash realization.',
        modelEffect:
          'Bank profits are overstated by ₹10.23 Cr combined (₹3.03 Cr NPA provision shortfall out of ₹4.75 Cr required + ₹7.20 Cr reversed card interest); requires full Balance Sheet adjustment and LFAR Section A reporting.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — One-Day SLR Window Dressing (17.5% True SLR) & NBFC CRAR < 15%',
        prompt:
          'Document the EX-03/EX-04 cross-check exposing window dressing plus Kaveri Finance’s 13.60% CRAR breach.',
        conditionPlaceholder: 'Detail #TR-3103-09 / #TR-0104-02 (₹12 Cr) & 13.60% CRAR vs 15% floor...',
        criteriaPlaceholder: 'Cite Banking Regulation Act §24 (18.0% point-in-time SLR) & NBFC CRAR rules...',
        effectPlaceholder: 'Quantify 17.50% true SLR (-0.50% / ₹10 Cr shortfall), ₹7 Cr NBFC shortfall & LFAR/ban risk...',
        modelCondition:
          '31 March SLR appeared at 18.10% only because Deal #TR-3103-09 parked ₹12.00 Cr G-Secs at 16:45 on 31 Mar with a side-letter unwind (#TR-0104-02) at 09:15 on 01 Apr; simultaneously Kaveri Finance (NBFC) reported 13.60% CRAR (₹68.00 Cr / ₹500.00 Cr).',
        modelCriteria:
          'SLR (18.0% of NDTL) is a point-in-time mandate excluding encumbered 1-day accommodation swaps (Banking Regulation Act §24); NBFCs must maintain 15.0% CRAR regardless of future rights-issue plans.',
        modelEffect:
          'True 31 March SLR is 17.50% (-0.50% / ₹10.00 Cr shortfall) and NBFC CRAR has a ₹7.00 Cr capital shortfall; omitting either from LFAR Sections B & C risks a 3-year RBI audit ban and ₹10 Cr fine.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'Concurrent Audit Escalation — KYC/AML Bypass in 3 Corporate Loans (₹10.00 Cr)',
      summary:
        'Rejected IT’s automated CBS bureau scoring excuse and escalated 3 Q4 loans lacking KYC/UBO validation for AML remediation and LFAR Section B reporting.',
      provingExhibitIds: ['ex-02', 'ex-07'],
      standardReference: 'RBI KYC Master Directions & SA 315/330',
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-01'],
    },
    {
      id: 'iss-02',
      title: 'RBI IRAC 4-Loan Classification & ₹4.75 Cr Required NPA Provisioning (incl. ₹2 Cr Loss Asset)',
      summary:
        'Sorted Vindhya (45d Standard), Deccan (95d Sub-Standard 15%), Surya (400d Doubtful D1 25%), and Orion (₹2 Cr Bankrupt Loss 100%), quantifying ₹4.75 Cr required NPA provision (₹3.03 Cr deficit).',
      provingExhibitIds: ['ex-01', 'ex-07'],
      standardReference: 'RBI IRAC Prudential Norms',
      detectionCalculationIds: ['calc-02'],
      detectionDecisionIds: ['dec-02', 'dec-04'],
      detectionSampleIds: ['smp-03'],
    },
    {
      id: 'iss-03',
      title: 'Cross-Exhibit Twist — One-Day ₹12.00 Cr SLR Window Dressing Masking 17.50% Shortfall vs 18.0%',
      summary:
        'Cross-checked EX-03 (flat 17.50% SLR on 27–30 Mar and 01–02 Apr vs isolated 18.10% on 31 Mar) against EX-04 (#TR-3103-09 parked 16:45 on 31 Mar and unwound #TR-0104-02 at 09:15 on 01 Apr), enforcing 17.50% true point-in-time SLR (-0.50% / ₹10.00 Cr breach) without accepting next-day G-Sec promises.',
      provingExhibitIds: ['ex-03', 'ex-04', 'ex-07'],
      standardReference: 'Banking Regulation Act §24 & RBI SLR Mandate',
      detectionCalculationIds: ['calc-03'],
      detectionDecisionIds: ['dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-03', 'ex-04'],
      detectionSampleIds: ['smp-04'],
    },
    {
      id: 'iss-04',
      title: 'Credit Card NPA Revenue Reversal (₹7.20 Cr) & LFAR Consolidation of Kaveri Finance CRAR (13.60%)',
      summary:
        'Halted accrual interest (₹7.20 Cr) on 30% charged-off credit cards, computed Kaveri Finance NBFC CRAR at 13.60% (< 15.0% minimum / ₹7.00 Cr shortfall), and consolidated all findings into LFAR Sections A, B & C while omitting immaterial stationery variance (EX-08).',
      provingExhibitIds: ['ex-05', 'ex-06', 'ex-07', 'ex-08'],
      standardReference: 'RBI IRAC Income Norms, NBFC 15.0% CRAR & LFAR Framework',
      detectionCalculationIds: ['calc-01', 'calc-04'],
      detectionDecisionIds: ['dec-03', 'dec-05'],
      detectionSampleIds: ['smp-05', 'smp-06'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why can a bank not recognize accrued interest income on charged-off or NPA credit card receivables (₹7.20 Cr in EX-05) even if the automated billing engine continues generating monthly card statements and late fees?',
      standardReference: 'RBI Master Circular on IRAC — Income Recognition Norms',
      suggestedAnswer:
        'Under RBI IRAC prudential norms, income on Non-Performing Assets (including >90/180 DPD credit card accounts and charged-off cards) cannot be recognized on an accrual basis due to uncertainty of realization. Interest and fees billed by automated systems may only be taken to P&L Interest Earned when actually realized in cash; any unrealized accrued interest already credited must be reversed immediately.',
    },
    {
      id: 'fu-02',
      question:
        'When auditing SLR compliance under Section 24 of the Banking Regulation Act, why must the statutory auditor examine daily SLR registers across the 2–3 days before and after 31 March alongside Treasury CSGL/NDS-OM deal blotters?',
      standardReference: 'Banking Regulation Act §24 & ICAI Guidance Note on Audit of Banks',
      suggestedAnswer:
        'SLR compliance is evaluated at close of business on specified reporting dates and Balance Sheet date. Comparing 31 March alone can be deceived by 1-day window-dressing trades (such as Deal #TR-3103-09 parked late on 31 March with an agreed 09:15 AM reversal on 01 April in #TR-0104-02). Checking pre- and post-close holdings against Treasury side-letters establishes whether G-Secs are genuinely unencumbered outright holdings.',
    },
    {
      id: 'fu-03',
      question:
        'Suppose Kaveri National Bank agrees to book the ₹3.03 Cr NPA provision shortfall and reverse ₹7.20 Cr of credit card interest, but insists on deferring Kaveri Finance’s 13.60% CRAR disclosure until the August rights issue. Can you issue a clean LFAR Section C?',
      standardReference: 'RBI LFAR Guidelines & NBFC Capital Adequacy Norms',
      suggestedAnswer:
        'No. The Long Form Audit Report requires factual reporting of subsidiary regulatory breaches existing as at 31 March 2026 regardless of prospective post-year-end equity infusions. Concealing an NBFC CRAR breach (13.60% vs 15.0% minimum) or an SLR/KYC failure compromises RBI supervisory oversight and constitutes professional misconduct exposing the audit firm to debarment.',
    },
  ],
};
