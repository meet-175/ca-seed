import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const BANK_CASE: FwCase = {
  clientId: 'fw-bank',
  title: 'Bank Reconciliation Trace',
  subtitle: 'Cash, BRS Tracing, Direct Confirmations & Window Dressing',
  clientName: 'Rajhans Exports Pvt. Ltd.',
  auditType: 'Fieldwork Lab · Cash & Bank Verification',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹10.00 Lakhs (Performance Materiality ₹7.50 Lakhs)',
  level: 'CA_INTER',
  standards: ['SA 500', 'SA 505', 'SA 330'],
  hoursBudget: 7,
  roleTitle: 'Audit Senior (Cash & Treasury)',
  managerName: 'Engagement Partner Meera Kulkarni',
  briefing:
    'Rajhans Exports Pvt. Ltd. (Surat textile exporter) reports ₹1.84 Crore of Cash & Bank Balances as of 31 March 2026 across 8 reconciling items and bank accounts. Reconcile Cash Books against BRS schedules, direct SA 505 bank confirmations, and April 2026 cut-off bank statements to verify cut-off, completeness, lien classification, and inter-bank transfer timing — within a tight 7.0-hour budget.',
  items: [
    {
      id: 'b1',
      code: 'BNK-01',
      title: 'Cheque Deposited in Transit — ₹22.50 Lakhs (Customer Receipt)',
      amountLabel: '₹22.50 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Shown on BRS as "Cheque deposited on 31 Mar 2026 — not yet credited by Meridian Bank."',
      correctConclusion: 'exception',
      managerNote:
        'April cut-off bank statement shows the cheque bounced on 03 Apr 2026 ("Funds Insufficient") and the pay-in slip date stamp is 02 Apr 2026 — classic window dressing to inflate cash and reduce overdue receivables.',
      saRef: 'SA 500 · Cut-off & Window Dressing',
      docs: [
        doc(
          'b1-brs',
          'Bank Reconciliation Line Item',
          'statement',
          'Meridian Bank BRS — 31 Mar 2026',
          [
            ok('b1-desc', 'BRS Item', 'Cheque #401192 from Surya Textiles — credited to Debtors & debited to Bank on 31-Mar-2026'),
            ok('b1-amt', 'Amount', '₹22,50,000'),
          ],
          { opensFree: true }
        ),
        doc(
          'b1-apr',
          'April 2026 Cut-off Bank Statement & Pay-in Slip',
          'bank',
          'Meridian Bank Direct Statement',
          [
            f(
              'b1-stamp',
              'Bank Deposit Date & Clearing Status',
              'Deposited at branch on 02-Apr-2026; returned unpaid on 03-Apr-2026 ("Insufficient Funds").',
              bad(
                'cutoff',
                'Cheque was neither deposited by 31-Mar-2026 nor cleared subsequently. Recognizing it on 31-Mar-2026 is cash window dressing that overstates cash and understates trade receivables.',
                'SA 500 · Cash Cut-off'
              )
            ),
          ],
          { date: '04-Apr-2026' }
        ),
      ],
    },
    {
      id: 'b2',
      code: 'BNK-02',
      title: 'Inter-Bank Funds Transfer — Deccan Commercial Bank to Sahyadri Commercial Bank (#CHQ-992140)',
      amountLabel: '₹18.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Transfer of ₹18.00 Lakhs from Deccan Commercial Bank Current A/c to Sahyadri Commercial Bank Current A/c entered in Sahyadri Commercial Bank Cash Book on 31 Mar 2026.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Receipt was recorded in Sahyadri Commercial Bank on 31 Mar 2026 (cleared 01 Apr), while the payment out of Deccan Commercial Bank was only booked on 02 Apr 2026! That counts the same ₹18.00 Lakhs in BOTH banks on 31 Mar — classic kiting.',
      saRef: 'SA 240 · Inter-Bank Transfer Schedule',
      docs: [
        doc(
          'b2-sch',
          'Sahyadri Commercial Bank Cash Book & April Cut-Off Extract',
          'statement',
          'Sahyadri Commercial Bank Current A/c (#005105007402)',
          [
            ok('b2-rec', 'Sahyadri Commercial Bank Cash Book Deposit Entry', '31-Mar-2026 · Receipt #CHQ-992140 from Deccan Commercial Bank A/c = ₹18,00,000'),
            ok('b2-iclr', 'Sahyadri Commercial Bank April Statement Credit Date', '01-Apr-2026 (Listed as Deposit-in-Transit on 31-Mar Sahyadri Commercial Bank BRS)'),
          ],
          { opensFree: true }
        ),
        doc(
          'b2-hdfc',
          'Deccan Commercial Bank Cash Book & April Cut-Off Extract',
          'bank',
          'Deccan Commercial Bank Current A/c (#50200018492)',
          [
            f(
              'b2-pay',
              'Deccan Commercial Bank Book Entry & Clearing Date',
              'Deccan Commercial Bank Cash Book payment date: 02-Apr-2026; Deccan Commercial Bank Statement debit date: 01-Apr-2026 (Absent from 31-Mar Deccan Commercial Bank BRS).',
              bad(
                'overstatement',
                'Recording the receiving leg in FY 25–26 while delaying the disbursing leg to FY 26–27 double-counts ₹18.00 Lakhs of cash across two banks (cheque kiting).',
                'SA 240 · Bank Transfer Cut-off'
              )
            ),
          ],
          { date: '02-Apr-2026' }
        ),
      ],
    },
    {
      id: 'b3',
      code: 'BNK-03',
      title: 'Issued Cheques Not Yet Presented — Vendor Batch (Clean)',
      amountLabel: '₹9.40 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Three vendor cheques issued on 28–30 Mar 2026 totaling ₹9.40 Lakhs shown as unpresented on BRS.',
      correctConclusion: 'clean',
      managerNote:
        'Clean reconciling item. All three cheques were dispatched on 29–30 Mar and cleared normally between 02–04 Apr 2026.',
      saRef: 'SA 500',
      docs: [
        doc(
          'b3-brs',
          'Unpresented Cheques List',
          'statement',
          'Sahyadri Commercial Bank BRS',
          [
            ok('b3-list', 'Cheques #8821–8823', '₹3.10L + ₹4.05L + ₹2.25L = ₹9,40,000 dated 28–30 Mar 2026'),
          ],
          { opensFree: true }
        ),
        doc(
          'b3-apr',
          'April Cut-off Bank Statement',
          'bank',
          'Sahyadri Commercial Bank Direct Statement',
          [
            ok('b3-clr', 'Subsequent Clearance', 'All 3 cheques debited cleanly between 02-Apr-2026 and 04-Apr-2026.'),
          ],
          { date: '05-Apr-2026' }
        ),
      ],
    },
    {
      id: 'b4',
      code: 'BNK-04',
      title: 'Stale Unpresented Vendor Cheques (8 Months Old)',
      amountLabel: '₹6.20 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Two cheques dated 12 Jul 2025 (₹6.20 Lakhs) still carried as unpresented reconciling items on 31 Mar 2026.',
      correctConclusion: 'exception',
      managerNote:
        'Under RBI rules, cheques expire after 3 months. Carrying 8-month-old stale cheques understates both Bank Balance and Trade Payables by ₹6.20 Lakhs.',
      saRef: 'SA 500 · RBI Cheque Validity (3 Months)',
      docs: [
        doc(
          'b4-brs',
          'BRS Aging Extract',
          'statement',
          'Meridian Bank BRS',
          [
            f(
              'b4-stale',
              'Cheques #390114 & #390119',
              'Issued on 12-Jul-2025 (262 days old on 31-Mar-2026) — still deducted from Cash Book.',
              bad(
                'understatement',
                'Cheques older than 3 months are stale/time-barred. They must be written back by debiting Bank and crediting Trade Payables (₹6.20 Lakhs).',
                'SA 500 · Schedule III Presentation'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'b5',
      code: 'BNK-05',
      title: 'Fixed Deposit Classified as Cash & Cash Equivalents (Pledged)',
      amountLabel: '₹40.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'National Industrial Bank Fixed Deposit of ₹40.00 Lakhs (maturity 24 months) grouped under "Cash & Cash Equivalents" with no lien disclosure.',
      correctConclusion: 'exception',
      managerNote:
        'Direct bank confirmation reveals the FD has a 24-month tenure AND is pledged as 100% margin money against an export Bank Guarantee. It cannot sit in Cash & Cash Equivalents and requires Schedule III lien disclosure.',
      saRef: 'SA 505 · Schedule III / Ind AS 7',
      docs: [
        doc(
          'b5-led',
          'Balance Sheet Grouping Extract',
          'ledger',
          'Draft Financial Statements — Note 11',
          [
            f(
              'b5-grp',
              'Classification in Draft Balance Sheet',
              'Cash & Cash Equivalents — National Industrial Bank Term Deposit ₹40,00,000 (No restriction note disclosed)',
              bad(
                'classification',
                'A 24-month FD pledged as margin money against Bank Guarantees is NOT a Cash Equivalent (Ind AS 7 / AS 3) and must be disclosed separately as earmarked/restricted bank balances under Schedule III.',
                'Schedule III Div I/II · Ind AS 7 Para 7 & 48'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'b5-conf',
          'National Industrial Bank Direct Bank Confirmation (SA 505)',
          'confirmation',
          'National Industrial Bank — Surat Commercial Branch',
          [
            ok('b5-ten', 'Deposit Tenure', '24 months (Opened 10-Oct-2025, matures 10-Oct-2027)'),
            ok('b5-lien', 'Lien / Encumbrance', '100% Lien marked as margin money against BG #National Industrial Bank/25/9914 (₹40.00 Lakhs)'),
          ],
          { date: '06-Apr-2026' }
        ),
      ],
    },
    {
      id: 'b6',
      code: 'BNK-06',
      title: 'EEFC USD Bank Account — Year-End Translation',
      amountLabel: '₹25.20 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'USD 30,000 balance translated at historical receipt rate of ₹84.00/USD instead of RBI closing rate ₹85.60/USD (clean check? Look closely).',
      correctConclusion: 'exception',
      managerNote:
        'Foreign currency bank balance is a monetary item under AS 11 / Ind AS 21 and must be restated at the 31 Mar 2026 closing rate (₹85.60), increasing the balance by ₹48,000 (cleanly verifiable, minor misstatement to log).',
      saRef: 'AS 11 / Ind AS 21 · SA 500',
      docs: [
        doc(
          'b6-led',
          'EEFC Foreign Currency Ledger',
          'ledger',
          'Sahyadri Commercial Bank EEFC USD Account',
          [
            ok('b6-usd', 'Confirmed Balance (SA 505)', 'USD 30,000.00'),
            f(
              'b6-fx',
              'Book Translation Rate Used',
              '₹84.00/USD = ₹25,20,000 (Historical deposit rate; RBI 31-Mar-2026 closing rate = ₹85.60/USD → ₹25,68,000)',
              bad(
                'understatement',
                'Monetary items denominated in foreign currency must be translated at the closing exchange rate on the reporting date under Ind AS 21 / AS 11.',
                'Ind AS 21 Para 23 / AS 11 Para 11'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'b7',
      code: 'BNK-07',
      title: 'Petty Cash Imprest Box — Surat Head Office',
      amountLabel: '₹0.85 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Surprise physical cash count conducted on 31 Mar 2026 at 5:15 PM in cashier’s presence.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Physical currency notes (₹71,200) plus approved March petty vouchers awaiting reimbursement (₹13,800) agree exactly to ₹85,000 imprest.',
      saRef: 'SA 500',
      docs: [
        doc(
          'b7-cnt',
          'Cash Count Certificate',
          'count_sheet',
          'Audit Team & Cashier Joint Sign-off',
          [
            ok('b7-notes', 'Physical Cash Counted', '₹71,200 (Signed denomination sheet)'),
            ok('b7-vch', 'Approved Unreimbursed Vouchers', '₹13,800 (28–31 Mar courier & tea bills) · Total = ₹85,000 = Imprest Balance'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'b8',
      code: 'BNK-08',
      title: 'Unrecorded Bank Charges & Export LC Commission',
      amountLabel: '₹3.15 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'National Industrial Bank debited ₹3.15 Lakhs of Q4 LC commission on 30 Mar 2026; left on BRS as "Bank debits not entered in Cash Book."',
      correctConclusion: 'exception',
      managerNote:
        'Bank charges already debited by National Industrial Bank on 30 Mar 2026 are not timing differences — they are unrecorded FY 2025–26 finance expenses and overstate the Cash Book balance.',
      saRef: 'SA 500 · Completeness of Expenses',
      docs: [
        doc(
          'b8-brs',
          'National Industrial Bank BRS Reconciling Entry',
          'statement',
          'National Industrial Bank Current A/c BRS',
          [
            f(
              'b8-chg',
              'Unrecorded Bank Debits',
              '₹3,15,000 Q4 LC commission & SWIFT charges debited by National Industrial Bank on 30-Mar-2026 — carried on BRS without posting to books.',
              bad(
                'overstatement',
                'Actual bank debits for Q4 services are not timing differences; leaving them unposted overstates Cash Book balance and understates Finance Costs by ₹3.15 Lakhs.',
                'SA 500 · Cut-off & Completeness'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
  ],
  decisions: [
    {
      id: 'bd1',
      prompt:
        'For BNK-05 (National Industrial Bank Direct Confirmation), the CFO offers to collect the signed balance confirmation from his branch relationship manager and email you the scanned PDF to save time. What does SA 505 require?',
      saRef: 'SA 505 Para 7',
      options: [
        {
          id: 'bd1-a',
          label:
            'Refuse client delivery; keep auditor control over dispatch to a verified branch address and receive reply directly under SA 505.',
          correct: true,
          explanation:
            'SA 505 Para 7 explicitly mandates auditor control over selecting, dispatching, and directly receiving external confirmations to prevent interception or tampering.',
        },
        {
          id: 'bd1-b',
          label:
            'Accept the CFO’s scanned PDF if on National Industrial Bank letterhead with a branch rubber stamp and signed cover note.',
          correct: false,
          explanation:
            'Client-mediated PDFs are easily forged and break the chain of independent external evidence under SA 505.',
        },
        {
          id: 'bd1-c',
          label:
            'Skip the external bank confirmation altogether since you already inspected the original FD receipt and traced interest credits into the bank book.',
          correct: false,
          explanation:
            'A physical FD receipt does not reveal subsequent liens, overdraft pledges, or premature encashment — direct confirmation is essential.',
        },
      ],
    },
    {
      id: 'bd2',
      prompt:
        'You found BNK-02 (₹18.00 Lakhs inter-bank cheque kiting across Deccan Commercial Bank and Sahyadri Commercial Bank on 31 Mar 2026). What does this tell you about audit risk?',
      saRef: 'SA 240 · SA 330',
      options: [
        {
          id: 'bd2-a',
          label:
            'Flag manipulation: test inter-bank transfers ±7 days of 31 March, check loan covenants, and escalate to Partner & TCWG.',
          correct: true,
          explanation:
            'Cheque kiting is rarely accidental; it often conceals a cash shortage or loan-covenant breach and warrants expanded transfer cut-off testing and SA 240 escalation.',
        },
        {
          id: 'bd2-b',
          label:
            'Pass a simple ₹18 Lakh reversing journal entry, obtain a CFO explanation memo, and close the exception as a routine clerical timing slip.',
          correct: false,
          explanation:
            'Treating deliberate double-counting of cash as a mere clerical slip ignores the SA 240 fraud risk implication.',
        },
        {
          id: 'bd2-c',
          label:
            'Ignore the variance because the inter-bank cheque cleared both accounts cleanly by 01 April 2026.',
          correct: false,
          explanation:
            'Clearing on 01 April does not undo the ₹18 Lakh overstatement of cash on the 31 March Balance Sheet.',
        },
      ],
    },
    {
      id: 'bd3',
      prompt:
        'Why is the April cut-off bank statement (01–15 April) essential when auditing a 31 March Bank Reconciliation Statement?',
      saRef: 'SA 500 · SA 330',
      options: [
        {
          id: 'bd3-a',
          label:
            'Independently confirms deposits-in-transit cleared (catching bounced/late cheques) and unpresented cheques were genuine.',
          correct: true,
          explanation:
            'Subsequent clearing in the April bank statement is the strongest corroborative test of 31 March reconciling items.',
        },
        {
          id: 'bd3-b',
          label:
            'It replaces the SA 505 direct 31 March closing bank balance confirmation from every lender.',
          correct: false,
          explanation:
            'Cut-off statements verify reconciling movements; SA 505 confirmations verify year-end balances, loans, guarantees, and liens.',
        },
        {
          id: 'bd3-c',
          label:
            'It is only required for foreign currency EEFC accounts and may be skipped for domestic rupee current accounts below ₹5 Crore turnover.',
          correct: false,
          explanation:
            'Cut-off bank testing applies to all material domestic and foreign operating bank accounts.',
        },
      ],
    },
  ],
};
