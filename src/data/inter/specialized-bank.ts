import type { InterCaseDefinition } from './types';

export const SPECIALIZED_BANK_EXTENSION: InterCaseDefinition = {
  id: 'fieldwork-bank',
  clientId: 'fw-bank',
  caseCode: 'INT-BNK-08',
  mode: 'inter',
  title: 'Rajhans Exports Pvt. Ltd. — Cash, BRS & Confirmation Desk',
  subtitle:
    'CA Inter Paper 5 · SA 500 & SA 505 Bank Verification · Cash Books, March/April Cut-Off Statements, BRS & Audit Findings',
  auditType: 'Surat Textile Exporter Cash & Treasury Audit (FY 2025–26)',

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
      title: 'Cash & Bank Audit Refresher — SA 505 Direct Confirmations, Cut-Off BRS & Schedule III',
      penaltyPoints: 3,
      summary:
        'Core CA Intermediate Paper 5 rules for preparing Bank Reconciliations, auditing April cut-off bank statements, maintaining control over SA 505 confirmations, and presenting restricted deposits under Schedule III.',
      keyPoints: [
        'SA 505 Direct Control Over Confirmations: The auditor must maintain independent control over dispatching bank confirmation requests to verified branch addresses and receiving responses directly — never route confirmations through management.',
        'Deposits in Transit & Next-Month Cut-Off Statements: Trace 31 March deposits-in-transit into the 01–15 April cut-off bank statement. Post-year-end pay-in stamps or NSF returns prove year-end cash window dressing.',
        'Inter-Bank Transfer Verification: Compare both legs of inter-bank transfers around 31 March across the disbursing and receiving bank Cash Books and statements to confirm both entries fall in the proper accounting period.',
        'Stale Cheques & Unrecorded Bank Debits: Cheques older than 3 months (RBI validity period) cannot stay as unpresented BRS items and must be written back (Dr Bank / Cr Trade Payables). Actual March bank debits (LC fees/charges) must be booked in FY 2025–26.',
        'Schedule III / Ind AS 7 Cash Equivalents: Fixed deposits with >3 months original maturity (or pledged 100% as margin money/lien against guarantees) are NOT Cash & Cash Equivalents and require earmarked balance reclassification and lien disclosure.',
      ],
      references: [
        'SA 500 — Audit Evidence & SA 505 — External Confirmations',
        'SA 330 — Substantive Procedures & Cut-Off Testing',
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud',
        'Companies Act 2013 — Schedule III Presentation of Cash & Bank Balances',
        'AS 3 / Ind AS 7 — Cash Flow Statements & AS 11 / Ind AS 21 — Foreign Exchange Rates',
        'RBI Directions — 3-Month Cheque Validity Period',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Inspect EX-01 through EX-05 alongside the BRS desk items: compare March Cash Books, BRS summaries, April 01–10 cut-off statements, and SA 505 bank confirmations.',
        level2:
          'Separate the five financial audit packs (EX-01..EX-05) from routine statutory licence/signatory KYC (EX-06) and clean Q4 ECGC/SWIFT fee vouchers (EX-07).',
        level3:
          'Flag EX-01 through EX-05 as key audit evidence. Leave EX-06 and EX-07 unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Planning Materiality as 5% of Draft PBT in EX-01, and identify the mandatory SA 505 procedure when management offers to collect a bank confirmation.',
        level2:
          'Draft PBT is ₹200.00 Lakhs; client-collected PDFs compromise external confirmation independence under SA 505.',
        level3:
          '5% OM = ₹10.00 Lakhs. Dispatch and receive SA 505 bank confirmations directly with the bank branch — never via the CFO.',
      },
      testing: {
        level1:
          'Reconcile every bank Cash Book from EX-02..EX-05: (1) Axis Current net adjustments, (2) combined Sahyadri Commercial Bank Current + Deccan Commercial Bank Current true balance, and (3) final Adjusted Unrestricted Cash & Cash Equivalents.',
        level2:
          'Axis: 34.20 − 22.50 + 6.20. Sahyadri Commercial Bank+Deccan Commercial Bank: compare Cheque #992140 entry dates in EX-03 (31-Mar receipt) vs EX-04 (02-Apr payment). Finally sum Axis + (Sahyadri Commercial Bank+Deccan Commercial Bank) + National Industrial Bank Current (7.55 − 3.15) + EEFC (25.20 + 0.48) + Petty Cash (0.85), excluding National Industrial Bank 24M FD (40.00).',
        level3:
          'Enter ₹17.90 Lakhs (Adjusted Axis), ₹58.20 Lakhs (Adjusted Sahyadri Commercial Bank + Deccan Commercial Bank combined), and ₹107.03 Lakhs (True Unrestricted Cash & Cash Equivalents).',
      },
      confrontation: {
        level1:
          'Compare Cheque #992140 dates across EX-03 and EX-04 and examine the National Industrial Bank FD 24-month lien confirmation in EX-05.',
        level2:
          'Treating Cheque #992140 as "cleared on 01 Apr" or presenting 24-month pledged FDs inside Cash & Cash Equivalents misstates 31 March liquidity.',
        level3:
          'Treat the cross-bank transfer discrepancy as an SA 240 fraud/manipulation indicator requiring expanded 7-day transfer testing & Partner/TCWG escalation, and reclassify the ₹40.00L pledged FD out of Cash & Cash Equivalents.',
      },
      'written-report': {
        level1:
          'Present a full Bank-by-Bank Reconciliation Bridge from ₹184.00L Draft Balance to ₹147.03L Total Cash/Deposits and ₹107.03L Unrestricted Cash & Cash Equivalents.',
        level2:
          'Show all 5 Cash Book adjustments (−₹22.50L, −₹18.00L, +₹6.20L, +₹0.48L, −₹3.15L = net −₹36.97L) plus −₹40.00L FD reclassification (total C&CE reduction ₹76.97L) and −₹2.67L net PBT effect.',
        level3:
          'Include SA 240 escalation for Cheque #992140 across EX-03/EX-04, Trade Receivables/Payables restatements (+₹22.50L / +₹6.20L), and Schedule III lien disclosure.',
      },
    },
  },

  briefing: {
    clientName: 'Rajhans Exports Pvt. Ltd. (Surat Textile Exporter)',
    entityProfile:
      'Cotton & blended fabric exporter · FY 2025–26 Draft Revenue ₹2,400.00 Lakhs · Draft PBT ₹200.00 Lakhs',
    roleTitle: 'Audit Senior — Cash, Bank Reconciliations & SA 505 Confirmations Lead',
    reportingPeriod: 'Year Ended 31 March 2026 (Cash & Treasury Working File)',
    applicableStandards: [
      'SA 500 — Audit Evidence & SA 505 — External Confirmations',
      'SA 330 — Substantive & Cut-Off Testing · SA 240 — Fraud Risk',
      'Schedule III Companies Act 2013 & AS 3 / Ind AS 7 — Cash Equivalents',
      'AS 11 / Ind AS 21 — Foreign Currency Monetary Restatement',
      'RBI Cheque Validity Directions (3 Months)',
    ],
    background: [
      'Rajhans Exports Pvt. Ltd. reports ₹184.00 Lakhs (₹1.84 Crore) under Cash & Cash Equivalents on its Draft 31 March 2026 Balance Sheet across five domestic current accounts/deposits, one USD EEFC account, and Surat head-office petty cash.',
      'Your audit pack includes the Draft Cash & Bank Summary (EX-01), Cash Books, 31 March BRS schedules, 01–10 April cut-off bank statements, and SA 505 direct bank confirmations (EX-02..EX-05), alongside routine secretarial KYC and clean ECGC fee vouchers (EX-06..EX-07).',
      'Prepare the audited Bank Reconciliation schedule across every account, isolate misstatements and reclassifications, and submit a Bank Reconciliation & Audit Findings Note for Engagement Partner Meera Kulkarni.',
    ],
    objectives: [
      'Distinguish material bank/BRS audit exhibits (EX-01..EX-05) from routine corporate compliance logs (EX-06..EX-07).',
      'Compute Planning Materiality (5% of Draft PBT = ₹10.00 Lakhs) and enforce direct auditor control under SA 505.',
      'Trace Cash Books to March statements, April cut-off statements, and confirmations across all banks to reconstruct true Adjusted Cash & Bank Balances.',
      'Draft a complete Bank Reconciliation Bridge quantifying Balance Sheet, P&L, and SA 240 reporting impacts.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue & PBT',
        value: '₹2,400.00 L · ₹200.00 L',
        sublabel: '5% OM = ₹10.00 L · PM = ₹7.50 L',
      },
      {
        label: 'Draft Cash & Cash Equivalents',
        value: '₹184.00 Lakhs (₹1.84 Cr)',
        sublabel: '4 Current + 1 EEFC + 1 FD + Petty Cash',
      },
      {
        label: 'Cut-Off Review Window',
        value: '25 Mar – 10 Apr 2026',
        sublabel: 'March BRS vs. April Bank Statements',
      },
      {
        label: 'National Industrial Bank Term Deposit Encumbrance',
        value: '₹40.00 Lakhs (24 Months)',
        sublabel: 'Direct SA 505 Confirmation Check',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Kulkarni: "Never accept a Bank Reconciliation Statement at face value. Reconcile the Cash Book, March statement, April cut-off statement, and direct SA 505 confirmations together — and compare inter-bank dates across every institution."',
  },

  exhibits: [
    {
      id: 'bnk-ex-01',
      code: 'EX-01',
      title: 'Draft Cash & Cash Equivalents Summary, BRS Totals & Financial Baseline (31 Mar 2026)',
      category: 'Balance Sheet & Treasury Ledger',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Ties all seven Cash & Bank accounts of Rajhans Exports to ₹184.00 Lakhs (₹1.84 Crore) and sets Draft Revenue ₹2,400.00 L / Draft PBT ₹200.00 L (5% OM = ₹10.00 L).',
      summary:
        'Master Draft Note 11 Cash & Cash Equivalents schedule mapped to individual 31 March Cash Book balances and Bank Statement / Confirmation figures.',
      unitNote: 'Amounts in ₹ Lakhs. FY 2025–26 Draft Revenue = ₹2,400.00 L; Draft PBT = ₹200.00 L.',
      columns: [
        { key: 'account', label: 'Account / Instrument', type: 'text', filterable: true },
        { key: 'cashBook', label: 'Draft Cash Book (₹ L)', type: 'currency', align: 'right' },
        { key: 'bankStmt', label: '31-Mar Bank / SA 505 (₹ L)', type: 'currency', align: 'right' },
        { key: 'draftBrs', label: 'Management Draft BRS Composition', type: 'text' },
      ],
      rows: [
        {
          account: 'Meridian Bank Current (#91802004411)',
          cashBook: 34.2,
          bankStmt: 17.9,
          draftBrs: '+Unpresented ₹6.20L (#390114/19) − In-Transit ₹22.50L (#401192)',
        },
        {
          account: 'Sahyadri Commercial Bank Current (#005105007402)',
          cashBook: 39.4,
          bankStmt: 30.8,
          draftBrs: '+Unpresented ₹9.40L (#8821–23) − In-Transit ₹18.00L (#992140)',
        },
        {
          account: 'Deccan Commercial Bank Current (#50200018492)',
          cashBook: 36.8,
          bankStmt: 36.8,
          draftBrs: 'Nil reconciling items reported on 31-Mar BRS',
        },
        {
          account: 'National Industrial Bank Current A/c (#30948112004)',
          cashBook: 7.55,
          bankStmt: 4.4,
          draftBrs: '−Unposted Bank LC Commission Debit ₹3.15L (30-Mar)',
        },
        {
          account: 'Sahyadri Commercial Bank EEFC USD A/c (#005105008819)',
          cashBook: 25.2,
          bankStmt: 25.2,
          draftBrs: 'USD 30,000 @ ₹84.00/USD book rate (Nil BRS items)',
        },
        {
          account: 'National Industrial Bank Term Deposit (#FDR/National Industrial Bank/25/4401)',
          cashBook: 40.0,
          bankStmt: 40.0,
          draftBrs: 'Grouped under Draft Cash & Cash Equivalents (Note 11)',
        },
        {
          account: 'Petty Cash Imprest (Surat HO)',
          cashBook: 0.85,
          bankStmt: 0.85,
          draftBrs: 'Physical count ₹71,200 cash + ₹13,800 approved Mar vouchers',
        },
      ],
      footnote:
        'Total Draft Note 11 Cash & Cash Equivalents = 34.20 + 39.40 + 36.80 + 7.55 + 25.20 + 40.00 + 0.85 = ₹184.00 Lakhs (₹1.84 Crore).',
    },
    {
      id: 'bnk-ex-02',
      code: 'EX-02',
      title: 'Meridian Bank Current (#91802004411) — Cash Book, BRS, Pay-in Stamp & April Statement',
      category: 'Cash Book, BRS & Cut-Off Statement',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves (1) BNK-01 Chq #401192 (₹22.50L) was deposited on 02-Apr-2026 and bounced on 03-Apr-2026 (Cash −₹22.50L, Debtors +₹22.50L), and (2) BNK-04 stale cheques #390114 & #390119 dated 12-Jul-2025 (₹6.20L) must be written back (Bank +₹6.20L, Payables +₹6.20L).',
      summary:
        'Complete late-March Cash Book extract, 31 March unpresented ageing, Meridian Bank 31 March confirmation, and 01–05 April bank statement lines.',
      unitNote: 'Meridian Bank SA 505 Direct Confirmed Balance as on 31-Mar-2026 = ₹17.90 Lakhs.',
      columns: [
        { key: 'source', label: 'Source & Date', type: 'text', filterable: true },
        { key: 'ref', label: 'Instrument / Particulars', type: 'text' },
        { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Clearing / Audit Evidence Detail', type: 'text' },
      ],
      rows: [
        {
          source: 'Cash Book · 28-Mar-2026',
          ref: 'Opening Verified Cash Book Balance',
          amount: 12.8,
          status: 'Agreed to Meridian Bank 28-Mar statement balance (₹12.80 L)',
        },
        {
          source: 'Cash Book · 29-Mar-2026',
          ref: 'NEFT Receipt — Surat Dyeing Mills',
          amount: 4.9,
          status: 'Credited in Meridian Bank Statement on 29-Mar-2026',
        },
        {
          source: 'Cash Book · 30-Mar-2026',
          ref: 'Payment Chq #401188 — Gujarat Yarns',
          amount: -6.0,
          status: 'Debited in Meridian Bank Statement on 30-Mar-2026',
        },
        {
          source: 'Cash Book · 31-Mar-2026',
          ref: 'Deposit Chq #401192 — Surya Textiles',
          amount: 22.5,
          status: 'Shown in Cash Book Closing ₹34.20L & Draft BRS as Deposit-in-Transit',
        },
        {
          source: 'BRS Unpresented Ageing · 12-Jul-2025',
          ref: 'Chq #390114 (₹3.70L) & Chq #390119 (₹2.50L)',
          amount: 6.2,
          status: 'Vendor cheques issued 12-Jul-2025 (262 days old on 31-Mar-2026); unpaid',
        },
        {
          source: 'April Cut-Off Stmt · 02-Apr-2026',
          ref: 'Branch Pay-in Slip Stamp — Chq #401192',
          amount: 22.5,
          status: 'Bank teller stamp & counterfoil confirm physical deposit occurred 02-Apr-2026',
        },
        {
          source: 'April Cut-Off Stmt · 03-Apr-2026',
          ref: 'Inward Clearing Return — Chq #401192',
          amount: -22.5,
          status: 'Returned unpaid on 03-Apr-2026: "FUNDS INSUFFICIENT"',
        },
      ],
      footnote:
        'Reconciliation Proof: Draft Cash Book ₹34.20 L (12.80 + 4.90 − 6.00 + 22.50) + Stale ₹6.20 L − In-Transit ₹22.50 L = ₹17.90 L Bank Statement.',
    },
    {
      id: 'bnk-ex-03',
      code: 'EX-03',
      title: 'Sahyadri Commercial Bank Current (#005105007402) & EEFC USD — Cash Books, April Cut-Off & Confirmations',
      category: 'Cash Books, Cut-Off & SA 505 Confirmations',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) clean clearing of BNK-03 vendor cheques #8821–8823 (₹9.40 L), (2) receipt entry on 31-Mar for Chq #992140 (₹18.00 L from Deccan Commercial Bank, cleared 01-Apr), and (3) BNK-06 EEFC USD 30,000 balance needing closing rate ₹85.60/USD (+₹0.48 L).',
      summary:
        'Sahyadri Commercial Bank Current Cash Book extract, 31-Mar BRS, 01–05 April bank statement movements, and Sahyadri Commercial Bank SA 505 confirmations (INR & EEFC USD).',
      unitNote: 'SA 505 Direct Confirmation (31-Mar-2026): INR Current = ₹30.80 Lakhs; EEFC USD = USD 30,000.00.',
      columns: [
        { key: 'account', label: 'Sahyadri Commercial Bank A/c & Date', type: 'text', filterable: true },
        { key: 'detail', label: 'Entry / Bank Statement Line', type: 'text' },
        { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'clearing', label: 'Statement / Rate Verification', type: 'text' },
      ],
      rows: [
        {
          account: 'INR Current · Cash Book (28-Mar)',
          detail: 'Opening Cash Book Balance (Matches Bank Stmt)',
          amount: 30.8,
          clearing: 'Verified against Sahyadri Commercial Bank 28-Mar bank statement',
        },
        {
          account: 'INR Current · Cash Book (28–30 Mar)',
          detail: 'Vendor Chqs #8821 (₹3.10L), #8822 (₹4.05L), #8823 (₹2.25L)',
          amount: -9.4,
          clearing: 'All 3 cheques cleared smoothly between 02-Apr and 04-Apr-2026',
        },
        {
          account: 'INR Current · Cash Book (31-Mar)',
          detail: 'Receipt Entry — Deccan Commercial Bank Transfer Chq #992140',
          amount: 18.0,
          clearing: 'Shown as Deposit-in-Transit on 31-Mar Sahyadri Commercial Bank BRS (Cash Book = ₹39.40L)',
        },
        {
          account: 'INR Current · April Stmt (01-Apr)',
          detail: 'Inward Clearing Credit — Chq #992140 (Deccan Commercial Bank)',
          amount: 18.0,
          clearing: 'Credited on 01-Apr-2026; compare Deccan Commercial Bank Cash Book & Statement in EX-04',
        },
        {
          account: 'INR Current · April Stmt (02–04 Apr)',
          detail: 'Clearing Debits — Vendor Chqs #8821, #8822, #8823',
          amount: -9.4,
          clearing: 'Debited 02-Apr (₹3.10L), 03-Apr (₹4.05L), 04-Apr (₹2.25L)',
        },
        {
          account: 'EEFC USD (#005105008819) · 31-Mar',
          detail: 'Confirmed Balance: USD 30,000.00 (Book Rate ₹84.00)',
          amount: 25.2,
          clearing: 'RBI / FEDAI 31-Mar-2026 Reference Closing Rate = ₹85.60/USD (₹25.68 L)',
        },
      ],
      footnote:
        'Cross-check ALL inter-bank transfer entries dated 25 Mar – 05 Apr against Deccan Commercial Bank (EX-04).',
    },
    {
      id: 'bnk-ex-04',
      code: 'EX-04',
      title: 'Deccan Commercial Bank Current (#50200018492) — Cash Book, 31-Mar Statement, April Cut-Off & SA 505 Reply',
      category: 'Cash Book, Cut-Off & SA 505 Confirmation',
      date: '06 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows Deccan Commercial Bank Cash Book and Bank Statement both stand at ₹36.80 Lakhs on 31-Mar-2026 with zero BRS items, while Cheque #992140 (₹18.00 L to Sahyadri Commercial Bank) cleared Deccan Commercial Bank on 01-Apr-2026 yet was only recorded in Deccan Commercial Bank Cash Book on 02-Apr-2026 — proving ₹18.00 L cheque kiting across EX-03 and EX-04.',
      summary:
        'Deccan Commercial Bank Cash Book extract from 27 March to 05 April 2026 paired directly with Deccan Commercial Bank Statement lines and direct SA 505 confirmation.',
      unitNote: 'Deccan Commercial Bank Direct SA 505 Confirmed Balance on 31-Mar-2026 = ₹36.80 Lakhs.',
      columns: [
        { key: 'record', label: 'Record & Date', type: 'text', filterable: true },
        { key: 'particulars', label: 'Transaction Particulars', type: 'text' },
        { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
        { key: 'note', label: 'Audit Trail / Statement Posting', type: 'text' },
      ],
      rows: [
        {
          record: 'Deccan Commercial Bank Cash Book · 27-Mar-2026',
          particulars: 'Opening Cash Book & Bank Balance',
          amount: 44.8,
          note: 'Reconciles to Deccan Commercial Bank Statement balance as on 27-Mar-2026',
        },
        {
          record: 'Deccan Commercial Bank Cash Book · 29-Mar-2026',
          particulars: 'NEFT Payment — Export Duty & CHA (UTR HDFCN2608812)',
          amount: -8.0,
          note: 'Cleared Deccan Commercial Bank Statement on 29-Mar-2026',
        },
        {
          record: 'Deccan Commercial Bank 31-Mar Closing · Book & Bank',
          particulars: 'Closing Balance as on 31-Mar-2026',
          amount: 36.8,
          note: 'Deccan Commercial Bank Draft BRS shows ₹0 reconciling items (Book ₹36.80L = SA 505 ₹36.80L)',
        },
        {
          record: 'Deccan Commercial Bank April Stmt · 01-Apr-2026',
          particulars: 'Clearing Debit — Chq #992140 (Payee: Sahyadri Commercial Bank Export A/c)',
          amount: -18.0,
          note: 'Paid by Deccan Commercial Bank on 01-Apr-2026 (Deccan Commercial Bank Statement bal drops to ₹18.80L)',
        },
        {
          record: 'Deccan Commercial Bank Cash Book · 02-Apr-2026',
          particulars: 'Payment Entry — Transfer to Sahyadri Commercial Bank (#992140)',
          amount: -18.0,
          note: 'Recorded in FY 2026–27 Cash Book on 02-Apr-2026',
        },
        {
          record: 'Deccan Commercial Bank April Stmt & Book · 04-Apr',
          particulars: 'NEFT Receipt — LoomCraft EU Export Proceeds',
          amount: 14.5,
          note: 'Properly dated 04-Apr-2026 in both Cash Book and Bank Statement',
        },
      ],
      footnote:
        'Reconciliation check: Inspect Cheque #992140 posting dates side-by-side in Sahyadri Commercial Bank (EX-03) and Deccan Commercial Bank (EX-04).',
    },
    {
      id: 'bnk-ex-05',
      code: 'EX-05',
      title: 'National Industrial Bank Current & FD Confirmations (SA 505) + Petty Cash Count Certificate',
      category: 'Confirmations, Custody & Cash Count',
      date: '06 April 2026',
      kind: 'document',
      isKeyEvidence: true,
      issuer: 'National Industrial Bank (Surat Commercial Branch) & Audit Count Team',
      referenceNo: 'SA505/National Industrial Bank/2026-04 & HO-CASH',
      evidenceRationale:
        'Confirms (1) BNK-08 unrecorded National Industrial Bank 30-Mar LC commission debit ₹3.15L (lowering National Industrial Bank Current from ₹7.55L to ₹4.40L), (2) BNK-05 ₹40.00L National Industrial Bank FD has 24M maturity and 100% BG lien, and (3) BNK-07 Petty Cash ₹0.85L agrees cleanly.',
      summary:
        'Direct SA 505 confirmations from National Industrial Bank for Current A/c #30948112004 and Fixed Deposit #FDR/National Industrial Bank/25/4401, plus 31 March petty cash certificate.',
      sections: [
        {
          heading: '1. National Industrial Bank Current A/c (#30948112004) — Direct SA 505 Reply & March Debit Advice',
          paragraphs: [
            'Draft Cash Book Balance (31-Mar-2026): ₹7.55 Lakhs. Direct National Industrial Bank Confirmation & March Bank Statement Balance (31-Mar-2026): ₹4.40 Lakhs. Difference of ₹3.15 Lakhs represents Q4 Export Letter-of-Credit Commission & SWIFT processing charges debited directly by National Industrial Bank on 30-Mar-2026 and carried on Draft BRS as "Bank debits unposted in Cash Book."',
          ],
        },
        {
          heading: '2. National Industrial Bank Term Deposit (#FDR/National Industrial Bank/25/4401) — Direct SA 505 Confirmation & CFO Email Note',
          paragraphs: [
            'Confirmed Principal: ₹40.00 Lakhs | Deposit Date: 10-Oct-2025 | Tenure: 24 Months (Maturity: 10-Oct-2027) | Interest Rate: 7.10% p.a. | Encumbrance / Lien: 100% Pledged & Lien-marked as margin money against Export Performance Bank Guarantee #National Industrial Bank/25/9914 (₹40.00 Lakhs). Note: Prior to direct dispatch, the CFO offered to hand-deliver a PDF from his branch relationship manager, which the audit team declined under SA 505.',
          ],
        },
        {
          heading: '3. Surat Head Office Petty Cash Count Certificate (31-Mar-2026 · 5:15 PM)',
          paragraphs: [
            'Joint surprise count conducted in cashier’s presence: Currency notes & coins = ₹71,200 | Approved March 28–31 courier, stationery & tea vouchers awaiting replenishment = ₹13,800 | Total Counted = ₹85,000 (₹0.85 Lakhs), agreeing exact to Draft Imprest Ledger.',
          ],
        },
      ],
    },
    {
      id: 'bnk-ex-06',
      code: 'EX-06',
      title: 'Surat Municipal Trade Licence & Authorised Bank Signatory Board Resolution',
      category: 'Secretarial & KYC Records',
      date: '14 January 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'Company Secretary & Surat Municipal Corporation',
      referenceNo: 'RE/BR/2025-26/09',
      evidenceRationale:
        'Routine statutory trade licence renewal and valid bank signatory mandate specimens. Holds no financial misstatement or BRS reconciling impact.',
      summary:
        'Board resolution refreshing authorised bank signatories and valid FY 2025–26 Surat factory trade licence.',
      sections: [
        {
          heading: 'Board Mandate for Cheque & RTGS Signing Limits',
          paragraphs: [
            'Resolution passed 14-Jan-2026 confirming joint authorisation by Managing Director and CFO for payments above ₹5.00 Lakhs across Axis, Sahyadri Commercial Bank, Deccan Commercial Bank, and National Industrial Bank accounts.',
          ],
        },
        {
          heading: 'Surat Municipal Corporation Trade Licence',
          paragraphs: [
            'Valid textile weaving & export office licence renewed until 31-Mar-2027; annual fee ₹24,000 already expensed in Q4.',
          ],
        },
      ],
    },
    {
      id: 'bnk-ex-07',
      code: 'EX-07',
      title: 'Clean Export Packing Credit Utilisation & ECGC Policy Fee Vouchers (Jan–Feb 2026)',
      category: 'Routine Export Compliance Vouchers',
      date: '22 February 2026',
      kind: 'document',
      isKeyEvidence: false,
      issuer: 'ECGC Surat Branch & Export Treasury Desk',
      referenceNo: 'ECGC/SRT/2026/118',
      evidenceRationale:
        'Routine January–February 2026 ECGC shipment premium receipts and settled pre-March SWIFT fee advices properly booked during Q4 with zero 31 March reconciling impact.',
      summary:
        'Paid ECGC credit insurance premium receipts and settled Q4 pre-March export documentation fee vouchers.',
      sections: [
        {
          heading: 'ECGC Whole-Turnover Policy Premium',
          paragraphs: [
            'February 2026 shipment premium ₹1,42,000 paid via Meridian Bank on 22-Feb-2026; cleared bank statement on same date and accounted in Selling & Distribution Expenses.',
          ],
        },
        {
          heading: 'Bank Export Credit Limit Renewal Advice',
          paragraphs: [
            'Routine annual Export Packing Credit limit renewal letter with no outstanding fee arrears as of 31 March 2026.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'bnk-calc-1',
      stage: 'risk-materiality',
      title: 'Calculation 1 — Overall Planning Materiality (5% of Draft PBT)',
      prompt:
        'Using EX-01 (Rajhans Exports Draft Profit Before Tax = ₹200.00 Lakhs), compute Overall Planning Materiality at the 5% benchmark (in ₹ Lakhs).',
      expectedValue: 10.0,
      unitLabel: '₹ Lakhs',
      tolerance: 0.01,
      formatHint: 'Draft PBT × 5%',
      solutionSteps:
        'Draft PBT (EX-01) = ₹200.00 Lakhs. Overall Planning Materiality = 200.00 × 0.05 = ₹10.00 Lakhs (Performance Materiality = ₹7.50 Lakhs).',
      hints: {
        level1: 'Locate Draft PBT in the header/unit note of EX-01.',
        level2: 'Calculate 5% of ₹200.00 Lakhs.',
        level3: '200.00 × 0.05 = 10.00 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-2',
      stage: 'testing',
      title: 'Calculation 2 — Adjusted Meridian Bank Current Balance (31 March 2026)',
      prompt:
        'Prepare the adjusted Meridian Bank Current Cash Book balance from EX-02: start from Draft Cash Book (₹34.20L), adjust for the 02-Apr deposited/bounced receipt (#401192) and the 12-Jul-2025 unpresented cheques (#390114 & #390119), and enter the true audited 31 March balance (in ₹ Lakhs).',
      expectedValue: 17.9,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Draft Cash Book − Bounced/Post-Dated Deposit + Stale Cheque Write-back',
      solutionSteps:
        'Draft Axis Cash Book = ₹34.20 L. Less Chq #401192 deposited 02-Apr & bounced 03-Apr (−₹22.50 L). Add back 8-month stale cheques #390114 & #390119 dated 12-Jul-2025 (+₹6.20 L) -> Adjusted Axis Balance = 34.20 − 22.50 + 6.20 = ₹17.90 Lakhs (reconciling exactly to the 31-Mar SA 505 confirmation).',
      hints: {
        level1: 'Reverse Chq #401192 (EX-02 shows 02-Apr deposit & 03-Apr NSF return) and write back cheques older than 3 months.',
        level2: '34.20 − 22.50 (bounced deposit) + 6.20 (stale cheques).',
        level3: '34.20 − 22.50 + 6.20 = 17.90 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-3',
      stage: 'testing',
      title: 'Calculation 3 — Reconciled Combined Balance: Sahyadri Commercial Bank Current + Deccan Commercial Bank Current',
      prompt:
        'Reconcile Sahyadri Commercial Bank Current (EX-03: Draft Cash Book ₹39.40L) and Deccan Commercial Bank Current (EX-04: Draft Cash Book ₹36.80L) across their Cash Books and April cut-off bank statements. After resolving any inter-bank transfer cut-off discrepancy, compute the true combined closing balance of Sahyadri Commercial Bank Current + Deccan Commercial Bank Current as at 31 March 2026 (in ₹ Lakhs).',
      expectedValue: 58.2,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Draft (Sahyadri Commercial Bank Current + Deccan Commercial Bank Current) ± Inter-Bank Cut-Off Adjustment',
      solutionSteps:
        'Draft Sahyadri Commercial Bank Current (₹39.40 L) + Draft Deccan Commercial Bank Current (₹36.80 L) = ₹76.20 L. Cheque #992140 (₹18.00 L) was credited in Sahyadri Commercial Bank Cash Book on 31-Mar-2026 (EX-03) while Deccan Commercial Bank Cash Book did not deduct it until 02-Apr-2026 (EX-04, cleared 01-Apr-2026), double-counting ₹18.00 L across both banks (cheque kiting). Reversing the ₹18.00 L overlap (Sahyadri Commercial Bank+Deccan Commercial Bank adjusted = 76.20 − 18.00) yields ₹58.20 Lakhs (clean unpresented cheques #8821–8823 of ₹9.40L remain valid timing items).',
      hints: {
        level1: 'Trace Cheque #992140 (₹18.00L) across both EX-03 (Sahyadri Commercial Bank) and EX-04 (Deccan Commercial Bank).',
        level2: 'The same ₹18.00L sits inside Sahyadri Commercial Bank’s ₹39.40L book balance on 31-Mar AND has not yet been deducted from Deccan Commercial Bank’s ₹36.80L book balance on 31-Mar.',
        level3: '39.40 + 36.80 − 18.00 = 58.20 Lakhs.',
      },
    },
    {
      id: 'bnk-calc-4',
      stage: 'testing',
      title: 'Calculation 4 — True Adjusted Unrestricted Cash & Cash Equivalents (Note 11)',
      prompt:
        'Compile Rajhans Exports’ final Adjusted Cash & Cash Equivalents Balance Sheet figure as on 31 March 2026 across Axis Current, Sahyadri Commercial Bank+Deccan Commercial Bank Current, National Industrial Bank Current (after 30-Mar LC commission), Sahyadri Commercial Bank EEFC USD (at ₹85.60/USD closing rate), and Petty Cash — excluding restricted/non-cash-equivalent term deposits (in ₹ Lakhs).',
      expectedValue: 107.03,
      unitLabel: '₹ Lakhs',
      tolerance: 0.05,
      formatHint: 'Adjusted Axis + Adjusted (Sahyadri Commercial Bank+Deccan Commercial Bank) + Adjusted National Industrial Bank + Restated EEFC + Petty Cash',
      solutionSteps:
        'Adjusted Axis Current = ₹17.90 L | Adjusted (Sahyadri Commercial Bank+Deccan Commercial Bank Current) = ₹58.20 L | Adjusted National Industrial Bank Current (₹7.55 L − ₹3.15 L LC commission) = ₹4.40 L | Restated Sahyadri Commercial Bank EEFC (USD 30,000 × ₹85.60 = ₹25.68 L, +₹0.48 L FX gain) = ₹25.68 L | Petty Cash Imprest = ₹0.85 L. Total Unrestricted Cash & Cash Equivalents = 17.90 + 58.20 + 4.40 + 25.68 + 0.85 = ₹107.03 Lakhs (plus ₹40.00 L Pledged National Industrial Bank FD reclassified separately = ₹147.03 L total Cash & Bank vs. ₹184.00 L Draft).',
      hints: {
        level1: 'Sum the five unrestricted cash/current/EEFC/petty-cash balances after adjustments; omit the 24-month pledged National Industrial Bank FD (₹40.00L).',
        level2: '17.90 (Axis) + 58.20 (Sahyadri Commercial Bank+Deccan Commercial Bank) + 4.40 (National Industrial Bank Current) + 25.68 (EEFC @ ₹85.60) + 0.85 (Petty Cash).',
        level3: '17.90 + 58.20 + 4.40 + 25.68 + 0.85 = 107.03 Lakhs.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Review the six Cash & Bank audit tracks drawn from EX-01..EX-05 and BNK-01..BNK-08. Select at least 5 tracks to inspect results and record Condition / Criteria / Effect findings.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'bnk-smp-1',
        referenceCode: 'BNK-01',
        area: 'Axis Deposit-in-Transit Cut-Off',
        description: 'Surya Textiles Chq #401192 on Axis Draft BRS',
        recordedAmountLabel: '₹22.50 L',
        vouchingResult:
          'EX-02 counterfoil/statement proves Chq #401192 was deposited at branch only on 02-Apr-2026 and returned unpaid ("Funds Insufficient") on 03-Apr-2026.',
        linkedExhibitId: 'bnk-ex-02',
        hasException: true,
      },
      {
        id: 'bnk-smp-2',
        referenceCode: 'BNK-02',
        area: 'Inter-Bank Transfer Timing (EX-03 vs EX-04)',
        description: 'Cheque #992140 transferred from Deccan Commercial Bank Current to Sahyadri Commercial Bank Current',
        recordedAmountLabel: '₹18.00 L',
        vouchingResult:
          'EX-03 records +₹18.00L in Sahyadri Commercial Bank Cash Book on 31-Mar-2026 (cleared 01-Apr); EX-04 records −₹18.00L in Deccan Commercial Bank Cash Book only on 02-Apr-2026 despite clearing Deccan Commercial Bank on 01-Apr.',
        linkedExhibitId: 'bnk-ex-04',
        hasException: true,
      },
      {
        id: 'bnk-smp-3',
        referenceCode: 'BNK-04 & BNK-08',
        area: 'Stale Cheques & Unposted Bank Debits',
        description: 'Axis Chqs #390114/19 (12-Jul-2025) & National Industrial Bank 30-Mar LC Commission',
        recordedAmountLabel: '₹6.20 L / ₹3.15 L',
        vouchingResult:
          'Axis BRS carries 262-day-old stale cheques (+₹6.20L Cash & Payables write-back needed). National Industrial Bank debited ₹3.15L Q4 LC charges on 30-Mar left unposted in Cash Book.',
        linkedExhibitId: 'bnk-ex-05',
        hasException: true,
      },
      {
        id: 'bnk-smp-4',
        referenceCode: 'BNK-05',
        area: 'National Industrial Bank Term Deposit Tenure & Lien',
        description: '#FDR/National Industrial Bank/25/4401 (24M, 100% Margin Money for BG #National Industrial Bank/25/9914)',
        recordedAmountLabel: '₹40.00 L',
        vouchingResult:
          'Direct SA 505 confirmation in EX-05 proves 24-month tenure and 100% BG lien; grouped improperly inside Draft Cash & Cash Equivalents without disclosure.',
        linkedExhibitId: 'bnk-ex-05',
        hasException: true,
      },
      {
        id: 'bnk-smp-5',
        referenceCode: 'BNK-06',
        area: 'EEFC USD Monetary Translation',
        description: 'Sahyadri Commercial Bank EEFC USD 30,000 balance @ ₹84.00 book vs. ₹85.60 closing rate',
        recordedAmountLabel: '₹25.20 L (+₹0.48 L)',
        vouchingResult:
          'SA 505 confirms USD 30,000.00; 31-Mar RBI closing rate ₹85.60/USD requires restatement to ₹25.68L (+₹0.48L FX gain under AS 11 / Ind AS 21).',
        linkedExhibitId: 'bnk-ex-03',
        hasException: true,
      },
      {
        id: 'bnk-smp-6',
        referenceCode: 'BNK-03 & BNK-07',
        area: 'Clean Unpresented Cheques & Petty Cash',
        description: 'Sahyadri Commercial Bank Chqs #8821–8823 (₹9.40L) & Surat HO Imprest Box (₹0.85L)',
        recordedAmountLabel: '₹10.25 L',
        vouchingResult:
          'Chqs #8821–8823 cleared cleanly on 02–04 Apr (EX-03). Petty cash notes ₹71,200 + approved Mar vouchers ₹13,800 equal exact ₹85,000 imprest.',
        linkedExhibitId: 'bnk-ex-05',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'bnk-find-1',
        title: 'Finding 1 — Cross-Bank Transfer Cut-Off Comparison (EX-03 vs. EX-04)',
        prompt:
          'Document the Condition, Criteria, and Effect established by comparing Sahyadri Commercial Bank (EX-03) and Deccan Commercial Bank (EX-04) around Cheque #992140.',
        conditionPlaceholder: 'Contrast the Cash Book and statement dates in EX-03 against EX-04...',
        criteriaPlaceholder: 'Cite SA 500, SA 330 Inter-Bank Transfer Cut-off, and SA 240...',
        effectPlaceholder: 'Quantify the Cash & Bank overlap and explain audit escalation...',
        modelCondition:
          'Cheque #992140 (₹18.00 Lakhs) was entered as a Cash Book receipt in Sahyadri Commercial Bank on 31-Mar-2026 (cleared 01-Apr), while the corresponding payment out of Deccan Commercial Bank was withheld from Deccan Commercial Bank’s Cash Book until 02-Apr-2026 (despite clearing Deccan Commercial Bank on 01-Apr).',
        modelCriteria:
          'SA 500 / SA 330 require symmetric year-end cut-off across inter-bank transfers; intentional delay of the disbursing leg triggers SA 240 fraud/override risk.',
        modelEffect:
          'Total Cash & Cash Equivalents on 31-Mar-2026 are overstated by ₹18.00 Lakhs (> ₹10.00L OM). Correcting the cut-off lowers combined Sahyadri Commercial Bank+Deccan Commercial Bank cash from ₹76.20L to ₹58.20L and requires expanded 7-day inter-bank transfer testing and Partner/TCWG escalation.',
      },
      {
        id: 'bnk-find-2',
        title: 'Finding 2 — Combined BRS Adjustments & Schedule III Reclassification',
        prompt:
          'Summarize the net Cash Book adjustments across Axis, National Industrial Bank, and EEFC accounts alongside the National Industrial Bank FD reclassification.',
        conditionPlaceholder: 'List Axis (#401192 & stale cheques), National Industrial Bank LC fees, EEFC rate, and National Industrial Bank FD lien...',
        criteriaPlaceholder: 'Cite RBI 3-month cheque rule, AS 11 / Ind AS 21, and Schedule III / Ind AS 7...',
        effectPlaceholder: 'State total Cash Book adjustment (−₹36.97L) and true Unrestricted Cash (₹107.03L)...',
        modelCondition:
          'Axis holds a 02-Apr bounced deposit (₹22.50L) and 262-day-old stale cheques (₹6.20L); National Industrial Bank omits ₹3.15L 30-Mar LC charges; Sahyadri Commercial Bank EEFC uses ₹84.00 instead of ₹85.60/USD (−₹0.48L); National Industrial Bank ₹40.00L 24-month BG-pledged FD sits in unrestricted Cash Equivalents.',
        modelCriteria:
          'SA 500 cut-off & completeness, RBI 3-month cheque validity, AS 11 / Ind AS 21 closing rate translation, and Schedule III / Ind AS 7 restrictions & lien disclosure.',
        modelEffect:
          'Net Cash Book adjustments total −₹36.97L (bringing total Cash & Deposits from ₹184.00L to ₹147.03L), while reclassifying ₹40.00L pledged FD reduces Unrestricted Cash & Cash Equivalents to ₹107.03L (−₹76.97L BS liquidity overstatement; net direct PBT reduction ₹2.67L).',
      },
    ],
  },

  decisions: [
    {
      id: 'bnk-dec-risk1',
      stage: 'risk-materiality',
      title: 'Risk Call 1 — SA 505 Direct Confirmation Protocol (National Industrial Bank Branch Confirmation)',
      context:
        'For National Industrial Bank Current and National Industrial Bank Term Deposit #FDR/National Industrial Bank/25/4401 (₹40.00 Lakhs), CFO offers to collect the signed balance confirmation personally from his branch relationship manager and email you the PDF.',
      prompt: 'Which procedure complies with SA 505 External Confirmations?',
      options: [
        {
          id: 'br1-a',
          text:
            'Reject client delivery: dispatch SA 505 confirmation requests directly to National Industrial Bank and receive replies directly.',
        },
        {
          id: 'br1-b',
          text:
            'Accept the CFO’s PDF provided it carries a legible National Industrial Bank branch stamp and manager signature.',
        },
        {
          id: 'br1-c',
          text:
            'Rely on the original fixed deposit receipt in Rajhans’ Surat locker instead of sending an SA 505 confirmation.',
        },
        {
          id: 'br1-d',
          text:
            'Allow the CFO to email the request while copying the audit senior in CC so the auditor receives the reply simultaneously.',
        },
      ],
      correctOptionId: 'br1-a',
      relevantExhibitIds: ['bnk-ex-05'],
      debriefExplanation:
        'SA 505 requires the auditor to maintain control over external confirmation requests — including verifying the third party’s address/email, dispatching directly, and receiving the reply directly — so management cannot alter or conceal liens like the ₹40.00L BG pledge.',
      standardReference: 'SA 505 · External Confirmations Control',
      hints: {
        level1: 'Why can’t a branch visit or client-delivered PDF prove whether an FD carries a Bank Guarantee lien?',
        level2: 'SA 505 requires the auditor to control BOTH dispatch and receipt.',
        level3: 'Refuse client-routed delivery; send and receive National Industrial Bank confirmations directly.',
      },
    },
    {
      id: 'bnk-dec-disc1',
      stage: 'confrontation',
      title: 'Discussion 1 — Treasury Head Defends Cheque #992140 Timing Across EX-03 & EX-04',
      context:
        'During the Surat closing meeting, Treasury Controller K. Desai is confronted with Cheque #992140 appearing in Sahyadri Commercial Bank on 31 March (EX-03) and Deccan Commercial Bank only on 2 April (EX-04).',
      dialogue: [
        {
          speaker: 'K. Desai',
          role: 'Treasury Controller',
          statement:
            'Look, Cheque #992140 cleared both Sahyadri Commercial Bank and Deccan Commercial Bank on 1 April 2026 anyway — nobody lost money! And our ₹40 Lakh National Industrial Bank FD earns 7.1% safely inside Rajhans’ name. Leave Cash & Cash Equivalents at ₹1.84 Crore; we’ll adjust the small ₹3.15 Lakh National Industrial Bank fee in April.',
        },
      ],
      prompt: 'What is the required audit response under SA 240, SA 500, and Schedule III / Ind AS 7?',
      options: [
        {
          id: 'bd1-opt-a',
          text:
            'Treat Chq #992140 as SA 240 risk (−₹18 L overlap, escalate), book BRS fixes, and reclassify the ₹40 L BG-pledged FD.',
        },
        {
          id: 'bd1-opt-b',
          text:
            'Accept 01 April clearing on Cheque #992140 as a harmless intra-group timing difference and only require adjustment of the ₹22.50L bounced deposit.',
        },
        {
          id: 'bd1-opt-c',
          text:
            'Keep the ₹40.00L National Industrial Bank FD inside Cash & Cash Equivalents with a Note disclosure, as Rajhans intends to renew it.',
        },
        {
          id: 'bd1-opt-d',
          text:
            'Waive the ₹3.15L National Industrial Bank LC commission and ₹6.20L stale cheques since both sit below ₹7.50L PM.',
        },
      ],
      correctOptionId: 'bd1-opt-a',
      relevantExhibitIds: ['bnk-ex-03', 'bnk-ex-04', 'bnk-ex-05'],
      debriefExplanation:
        'Counting ₹18.00L simultaneously in Sahyadri Commercial Bank and Deccan Commercial Bank on 31 March is cheque kiting — an SA 240 fraud indicator that requires expanded transfer testing and Partner/TCWG communication regardless of 01 April clearing. Meanwhile, a 24-month 100%-pledged FD violates Schedule III / Ind AS 7 Cash Equivalents criteria, and SA 450 requires evaluating aggregate misstatements (total C&CE impact ₹76.97L vs. ₹10.00L OM).',
      standardReference: 'SA 240 · SA 450 · SA 500 · Schedule III / Ind AS 7',
      hints: {
        level1: 'Does clearing on 1 April fix counting the same ₹18.00L in two Cash Books on 31 March?',
        level2: 'Check whether a 24-month 100%-pledged BG margin FD qualifies as Cash & Cash Equivalents under Ind AS 7 / Schedule III.',
        level3: 'Treat Cheque #992140 as SA 240 kiting, adjust all BRS misstatements, and reclassify the ₹40.00L FD out of Cash & Cash Equivalents.',
      },
    },
  ],

  writtenQuestions: [
    {
      id: 'bnk-written-brs',
      title: 'Bank Reconciliation Schedule & Audit Findings Note — Rajhans Exports Pvt. Ltd.',
      prompt:
        'Prepare a formal Bank Reconciliation & Audit Findings Note for Engagement Partner Engagement Partner Meera Kulkarni as on 31 March 2026. Include: (1) Account-by-Account Reconciliation Table bridging Draft Note 11 Cash & Cash Equivalents (₹184.00L) -> Adjusted Cash & Deposits (₹147.03L) -> Unrestricted Cash & Cash Equivalents (₹107.03L); (2) Journal entries / audit adjustments for BNK-01, BNK-02 (cross-bank EX-03 vs EX-04), BNK-04, BNK-05, BNK-06, and BNK-08; and (3) SA 240 / SA 505 / Schedule III governance & reporting actions.',
      guidanceNote:
        'Show exact rupees in ₹ Lakhs, link each adjustment to EX-01..EX-05, distinguish Balance Sheet reclassifications (₹40.00L) from P&L impacts (−₹2.67L net PBT), and address clean items upheld (₹9.40L unpresented cheques & ₹0.85L petty cash).',
      recommendedWords: '240–360 words',
      modelAnswer: [
        'BANK RECONCILIATION SCHEDULE & AUDIT FINDINGS NOTE — RAJHANS EXPORTS PVT. LTD. (31 MAR 2026)',
        '1. Account-by-Account Reconciliation (Overall Materiality ₹10.00L = 5% of ₹200.00L Draft PBT):',
        '- Meridian Bank Current: Draft ₹34.20L − ₹22.50L bounced 02-Apr deposit (#401192, EX-02) + ₹6.20L stale cheques #390114/19 dated 12-Jul-2025 (>3 months RBI validity) = ₹17.90L (agrees to SA 505 confirmation).',
        '- Sahyadri Commercial Bank Current + Deccan Commercial Bank Current: Draft ₹39.40L + ₹36.80L = ₹76.20L. Comparing EX-03 (Sahyadri Commercial Bank booked +₹18.00L Chq #992140 on 31-Mar) vs. EX-04 (Deccan Commercial Bank booked −₹18.00L only on 02-Apr while clearing 01-Apr) proves ₹18.00L inter-bank cheque kiting. Adjusted combined Sahyadri Commercial Bank+Deccan Commercial Bank = ₹58.20L; clean Sahyadri Commercial Bank cheques #8821–8823 (₹9.40L) cleared 02–04 Apr.',
        '- National Industrial Bank Current: Draft ₹7.55L − ₹3.15L unposted 30-Mar LC commission (EX-05) = ₹4.40L (agrees to SA 505).',
        '- Sahyadri Commercial Bank EEFC USD: USD 30,000 × ₹85.60 closing rate (vs ₹84.00 book, EX-03) = ₹25.68L (+₹0.48L AS 11 / Ind AS 21 FX gain).',
        '- Petty Cash Imprest: ₹0.85L (₹71,200 cash + ₹13,800 vouchers, EX-05) — Clean.',
        'Net Cash Book Adjustments = −₹36.97L (−22.50 − 18.00 + 6.20 − 3.15 + 0.48) -> Adjusted Cash & Deposits = ₹147.03L. Reclassifying National Industrial Bank 24M BG-pledged FD (−₹40.00L under Schedule III / Ind AS 7) yields True Unrestricted Cash & Cash Equivalents = ₹107.03L (Total C&CE overstatement = ₹76.97L; Net direct PBT reduction = −₹2.67L to ₹197.33L).',
        '2. Required Journal Entries & SA 240 Governance Actions: Reverse Chq #401192 (Dr Trade Receivables / Cr Meridian Bank ₹22.50L); eliminate kiting overlap (Cr Cash/Bank ₹18.00L); write back stale cheques (Dr Meridian Bank / Cr Trade Payables ₹6.20L); book LC fee (Dr Finance Costs / Cr National Industrial Bank ₹3.15L); restate EEFC (Dr Sahyadri Commercial Bank EEFC / Cr FX Gain ₹0.48L); reclassify ₹40.00L National Industrial Bank FD as Non-Current/Other Earmarked Bank Balance with BG lien disclosure. Escalate Cheque #992140 under SA 240 to Partner & TCWG, expand 7-day transfer testing, and modify opinion under SA 705 if unadjusted.',
      ],
      keyTerms: [
        { term: '107.03', aliases: ['147.03', '36.97', '76.97'] },
        { term: '17.90', aliases: ['22.50', '6.20', '#401192'] },
        { term: '58.20', aliases: ['18.00', '#992140', 'kiting'] },
        { term: '4.40', aliases: ['3.15', 'National Industrial Bank'] },
        { term: '25.68', aliases: ['0.48', '85.60', 'EEFC'] },
        { term: '40.00', aliases: ['Schedule III', 'Ind AS 7', 'lien'] },
        { term: 'SA 240', aliases: ['TCWG', 'Partner'] },
        { term: 'SA 505', aliases: ['confirmation', 'SA 705'] },
      ],
      rubric: [
        {
          id: 'bnk-rub-1',
          criterion: 'Account-by-Account BRS Bridge (₹184.00L -> ₹147.03L -> ₹107.03L)',
          detail:
            'Correctly computes Axis (₹17.90L), Sahyadri Commercial Bank+Deccan Commercial Bank (₹58.20L), National Industrial Bank Current (₹4.40L), EEFC (₹25.68L), Petty Cash (₹0.85L), and Unrestricted C&CE (₹107.03L) while upholding clean items (₹9.40L, ₹0.85L).',
          maxPoints: 9,
        },
        {
          id: 'bnk-rub-2',
          criterion: 'Two-Bank Kiting & Window-Dressing Detection (EX-02, EX-03, EX-04)',
          detail:
            'Proves #401192 post-dated deposit/NSF bounce (₹22.50L) and #992140 cross-bank date mismatch across EX-03 & EX-04 (₹18.00L double-count).',
          maxPoints: 7,
        },
        {
          id: 'bnk-rub-3',
          criterion: 'Stale Cheques, Bank Fees, FX & Schedule III Reclassification',
          detail:
            'Adjusts stale cheques (+₹6.20L), National Industrial Bank fee (−₹3.15L), EEFC closing rate (+₹0.48L -> −₹2.67L net PBT), and reclassifies ₹40.00L 24M BG-pledged FD with lien note.',
          maxPoints: 5,
        },
        {
          id: 'bnk-rub-4',
          criterion: 'SA 240 Escalation, SA 505 Control & SA 705 Reporting Consequence',
          detail:
            'Requires 7-day transfer cut-off review, Partner/TCWG escalation, independent SA 505 confirmation control, and SA 705 modification if uncorrected.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Build a clean table starting at ₹184.00L and ending at ₹107.03L Unrestricted Cash & Cash Equivalents.',
        level2: 'Remember all 5 book adjustments (−22.50, −18.00, +6.20, −3.15, +0.48 = −₹36.97L) plus −₹40.00L FD reclassification.',
        level3: 'Verify Adjusted Balances: Axis ₹17.90L + (Sahyadri Commercial Bank+Deccan Commercial Bank) ₹58.20L + National Industrial Bank ₹4.40L + EEFC ₹25.68L + Petty ₹0.85L = ₹107.03L; escalate #992140 under SA 240.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'bnk-iss-1',
      title: 'Cross-Bank Cheque Kiting — Deccan Commercial Bank #992140 Omitted from Disbursing Cash Book (₹18.00L)',
      summary:
        'Cross-referencing EX-03 (Sahyadri Commercial Bank booked +₹18.00L Chq #992140 on 31-Mar-2026) and EX-04 (Deccan Commercial Bank booked −₹18.00L only on 02-Apr-2026 while clearing Deccan Commercial Bank on 01-Apr-2026) exposes double-counted year-end cash of ₹18.00L (> ₹10.00L OM), triggering SA 240 fraud risk escalation.',
      provingExhibitIds: ['bnk-ex-03', 'bnk-ex-04'],
      standardReference: 'SA 240 · SA 500 · SA 330 Inter-Bank Cut-Off',
      detectionRequiredExhibitIds: ['bnk-ex-03', 'bnk-ex-04'],
      detectionCalculationIds: ['bnk-calc-3'],
      detectionDecisionIds: ['bnk-dec-disc1'],
      detectionSampleIds: ['bnk-smp-2'],
    },
    {
      id: 'bnk-iss-2',
      title: 'Window-Dressed Deposit-in-Transit Bounced on 03 April (BNK-01 · ₹22.50L)',
      summary:
        'EX-02 pay-in counterfoil stamp (02-Apr) and Axis cut-off return memo (03-Apr Funds Insufficient) prove Chq #401192 (₹22.50L) was neither banked by 31 March nor realisable; Cash drops and Trade Receivables rise by ₹22.50L.',
      provingExhibitIds: ['bnk-ex-02'],
      standardReference: 'SA 500 · SA 330 Cut-Off Verification',
      detectionCalculationIds: ['bnk-calc-2'],
      detectionSampleIds: ['bnk-smp-1'],
    },
    {
      id: 'bnk-iss-3',
      title: 'Pledged 24-Month National Industrial Bank FD Misclassified in Cash Equivalents (BNK-05 · ₹40.00L)',
      summary:
        'Direct SA 505 confirmation in EX-05 reveals #FDR/National Industrial Bank/25/4401 (₹40.00L) carries a 24-month tenure and 100% lien against BG #National Industrial Bank/25/9914; it must be reclassified out of Cash & Cash Equivalents with full lien disclosure.',
      provingExhibitIds: ['bnk-ex-05'],
      standardReference: 'SA 505 · Schedule III · AS 3 / Ind AS 7',
      detectionCalculationIds: ['bnk-calc-4'],
      detectionDecisionIds: ['bnk-dec-risk1', 'bnk-dec-disc1'],
      detectionSampleIds: ['bnk-smp-4'],
    },
    {
      id: 'bnk-iss-4',
      title: 'Stale Cheques (+₹6.20L), National Industrial Bank LC Fee (−₹3.15L) & EEFC FX Restatement (+₹0.48L)',
      summary:
        'Axis BRS carried 262-day-old stale cheques (+₹6.20L Bank & Trade Payables write-back under RBI 3-month validity), National Industrial Bank omitted 30-Mar LC charges (−₹3.15L expense), and EEFC USD 30,000 needed closing-rate restatement (+₹0.48L FX gain).',
      provingExhibitIds: ['bnk-ex-02', 'bnk-ex-03', 'bnk-ex-05'],
      standardReference: 'SA 500 · AS 11 / Ind AS 21 · RBI 3-Month Validity',
      detectionCalculationIds: ['bnk-calc-2', 'bnk-calc-4'],
      detectionSampleIds: ['bnk-smp-3', 'bnk-smp-5'],
    },
  ],

  followUpQuestions: [
    {
      id: 'bnk-fq-1',
      question:
        'Why could the ₹18.00 Lakhs Cheque #992140 misstatement NOT be detected from Sahyadri Commercial Bank’s BRS alone or Deccan Commercial Bank’s BRS alone?',
      standardReference: 'SA 240 · SA 330 Inter-Bank Transfer Audit',
      suggestedAnswer:
        'Inside Sahyadri Commercial Bank alone (EX-03), a deposit entered on 31-Mar clearing on 01-Apr looks like a normal Deposit-in-Transit. Inside Deccan Commercial Bank alone (EX-04), Book Balance matched Bank Statement at ₹36.80L on 31-Mar with zero BRS differences. Only comparing both banks’ Cash Books and April cut-off statements together exposes that Deccan Commercial Bank omitted the payment leg until 02-Apr despite clearing on 01-Apr — double-counting ₹18.00L on 31 March.',
    },
    {
      id: 'bnk-fq-2',
      question:
        'State the difference in Balance Sheet and Profit & Loss impact between reclassifying National Industrial Bank’s ₹40.00 Lakhs FD versus adjusting Axis Chq #401192 (₹22.50L), Stale Cheques (₹6.20L), National Industrial Bank LC Commission (₹3.15L), and EEFC FX (+₹0.48L).',
      standardReference: 'Schedule III · Ind AS 7 · AS 11 / Ind AS 21',
      suggestedAnswer:
        'Reclassifying the ₹40.00L 24-month pledged FD moves it from Cash & Cash Equivalents to Other/Non-Current Earmarked Bank Balances with zero change to total assets or profit. Reversing Chq #401192 (Dr Debtors / Cr Bank ₹22.50L) and stale cheques (Dr Bank / Cr Payables ₹6.20L) changes working capital without directly changing PBT, whereas booking National Industrial Bank LC charges (−₹3.15L) and EEFC FX gain (+₹0.48L) reduces Draft PBT by a net ₹2.67L.',
    },
    {
      id: 'bnk-fq-3',
      question:
        'Under SA 505, what controls must an auditor follow for bank confirmations, and why does a physical FD receipt fail to substitute for direct confirmation?',
      standardReference: 'SA 505 · External Confirmations',
      suggestedAnswer:
        'The auditor must verify the bank’s official address independently, control sending the request directly, and receive replies directly without client intermediation. Holding an original FD receipt does not confirm whether the deposit has been lien-marked, pledged as BG margin (like #FDR/National Industrial Bank/25/4401), prematurely closed, or offset against credit facilities.',
    },
  ],
};
