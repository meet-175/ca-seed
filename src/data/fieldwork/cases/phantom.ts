import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const PHANTOM_CASE: FwCase = {
  clientId: 'case-phantom-balance',
  title: 'The Phantom Balance',
  subtitle: 'Fabricated Cash Confirmations, Fictitious Revenue & SA 505 Failure',
  clientName: 'Nimbus Cloudware Ltd. (fictional)',
  auditType: 'Real-Life Case Lab · SA 505 / SA 240 / Sec 143(12)',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹18.00 Crores (Overall Materiality)',
  level: 'CA_FINAL',
  standards: ['SA 505', 'SA 240', 'Sec 143(12)'],
  hoursBudget: 5,
  roleTitle: 'EQCR / Engagement Partner',
  managerName: 'Engagement Partner Meera Kulkarni (Managing Partner)',
  inspiredBy: {
    headline: 'Inspired by landmark Indian IT accounting frauds',
    summary:
      'Modelled on real corporate scandals where multi-thousand-crore fixed deposits and bank balances were fabricated via forged monthly bank statements and client-intercepted confirmations, alongside fictitious export invoices that never collected real cash.',
    disclaimer:
      'All company names, people, account numbers, and figures in this simulation are entirely fictional and created solely for CA Final educational training.',
  },
  briefing:
    'Nimbus Cloudware Ltd., a listed Bengaluru SaaS & IT services exporter, boasts ₹1,240 Crore of Cash & Fixed Deposits (54% of total assets) yet recently sought a ₹250 Crore working-capital loan at 11.4% interest. You have 5.0 hours of EQCR review budget to inspect 7 high-risk cash, FD, and receivable files before signing the FY 2025–26 audit report.',
  items: [
    {
      id: 'n1',
      code: 'NMB-01',
      title: 'Bank of Deccan — Fixed Deposit Confirmation (₹480 Crore)',
      amountLabel: '₹480.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Client Treasury handed over a stamped FD confirmation letter for ₹480 Cr. Direct confirmation to the branch produced a shocking variance.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Direct confirmation from Bank of Deccan Head Office shows only ₹14.20 Cr on deposit — ₹465.80 Cr of FDs do not exist, and the client-supplied PDF carried a forged branch seal and altered font.',
      saRef: 'SA 505 Para 7 & 11 · SA 240',
      docs: [
        doc(
          'n1-cli',
          'Client-Supplied FD Confirmation PDF',
          'confirmation',
          'Handed over by CFO Office',
          [
            ok('n1-cliamt', 'Reported FD Balance', '₹480,00,00,000 across 12 Term Deposit Receipts'),
            f(
              'n1-meta',
              'Delivery Channel & PDF Metadata',
              'Emailed from cfo.office@nimbuscloudware.in; PDF created in Adobe Photoshop with misaligned IFSC header.',
              bad(
                'fake_or_altered',
                'Client-routed confirmation edited in image software is a classic forged audit evidence indicator under SA 505 Para A12 and SA 240.',
                'SA 505 Para 7 & A12 · SA 240'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'n1-dir',
          'Direct Independent Confirmation (Bank Head Office)',
          'confirmation',
          'Bank of Deccan — Central Audit Confirmation Cell',
          [
            f(
              'n1-actual',
              'Verified Balance as on 31-Mar-2026',
              '₹14.20 Crore ONLY. TDR numbers #BD-9901 to #BD-9912 cited by client DO NOT EXIST in core banking.',
              bad(
                'overstatement',
                'Cash and Fixed Deposits are overstated by ₹465.80 Crore — a pervasive, fraudulent balance-sheet fabrication.',
                'SA 505 Para 14 · SA 240 · Sec 143(12)'
              )
            ),
          ],
          { date: '10-Apr-2026' }
        ),
      ],
    },
    {
      id: 'n2',
      code: 'NMB-02',
      title: 'FD Interest Yield Analytical Anomaly',
      amountLabel: '₹3.10 Cr (vs ₹33 Cr expected)',
      materialityTag: 'above',
      ledgerSummary:
        'Books report ₹1,240 Cr of Cash & FDs all year, yet Total Interest Income in P&L is only ₹3.10 Cr (implied yield 0.25% p.a.).',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'A 0.25% yield when prevailing Indian bank FD rates are 6.8%–7.2% (and no Form 26AS TDS credit u/s 194A exists) proves the FDs are phantom.',
      saRef: 'SA 520 · SA 240 Analytical Fraud Red Flag',
      docs: [
        doc(
          'n2-ana',
          'Treasury Yield & Form 26AS Reconciliation',
          'statement',
          'Audit Analytics Working Paper',
          [
            f(
              'n2-yield',
              'Implied Annual Yield on Reported FDs',
              '0.25% p.a. (₹3.10 Cr earned vs ₹82+ Cr expected at 7% p.a.); Form 26AS shows bank TDS u/s 194A on only ₹3.10 Cr interest!',
              bad(
                'overstatement',
                'Near-zero interest income and absence of bank TDS credits in Form 26AS independently refute the existence of ₹1,200+ Cr of interest-bearing fixed deposits.',
                'SA 520 Para 7 · SA 240 Para A24'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'n3',
      code: 'NMB-03',
      title: 'Current Account — Citibank India Operating A/c (Clean)',
      amountLabel: '₹28.40 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Primary payroll and vendor operating account confirmed directly via Citibank SWIFT/portal confirmation.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Direct portal confirmation agrees to the rupee with the General Ledger, with only minor normal clearing items.',
      saRef: 'SA 505',
      docs: [
        doc(
          'n3-conf',
          'Direct Citibank Confirmation',
          'confirmation',
          'Citibank Confirmation.com Direct Portal',
          [
            ok('n3-bal', 'Confirmed Balance', '₹28,40,12,880 — matches Trial Balance & BRS cleanly'),
            ok('n3-lien', 'Liens / Facilities', 'None reported'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'n4',
      code: 'NMB-04',
      title: 'Fictitious Export Invoices — "Super-User" Billing Override',
      amountLabel: '₹310.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        '640 export invoices totaling ₹310 Cr were posted directly to Sales & Debtors using an off-workflow "S-Series" billing code.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'S-Series invoices bypassed timesheet/project-delivery systems, had zero FIRC (foreign inward remittance) matching, and were hidden from operational project managers — classic fictitious revenue booking.',
      saRef: 'SA 240 · Revenue Recognition Fraud',
      docs: [
        doc(
          'n4-erp',
          'ERP Billing System Exception Report',
          'register',
          'IT Audit Data Extraction',
          [
            f(
              'n4-sser',
              'S-Series Invoice Workflow Bypass',
              '640 invoices (₹310 Cr) created directly in GL by Chairman’s private login; 0 linked project codes, 0 employee timesheets, 0 client SOWs.',
              bad(
                'fake_or_altered',
                'Bypassing project-delivery and timesheet controls via privileged super-user invoices with no customer SOW or foreign remittance evidence indicates fictitious revenue.',
                'SA 240 Para 26 & 32 · Ind AS 115'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'n4-firc',
          'RBI EDPMS / Bank FIRC Trace',
          'bank',
          'Authorised Dealer Bank Export Register',
          [
            ok('n4-remit', 'Foreign Inward Remittance Status', '₹0 received across all 640 S-Series invoices; none appear in RBI EDPMS export shipping/SOFTEX filings.'),
          ],
          { date: '11-Apr-2026' }
        ),
      ],
    },
    {
      id: 'n5',
      code: 'NMB-05',
      title: 'New ₹250 Cr Working-Capital Borrowing Despite "₹1,240 Cr Cash"',
      amountLabel: '₹250.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Company borrowed ₹250 Cr at 11.4% p.a. in Feb 2026 to meet March payroll, despite claiming ₹1,240 Cr in idle cash/FDs.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Economic irrationality is a textbook SA 240 fraud signal: borrowing at 11.4% to pay salaries while allegedly holding ₹1,240 Cr in FDs earning 7% makes no commercial sense unless the cash is non-existent.',
      saRef: 'SA 240 Para A24 · Professional Skepticism',
      docs: [
        doc(
          'n5-loan',
          'Loan Sanction & Treasury Cash-Flow Note',
          'contract',
          'Lender Consortium Agreement',
          [
            ok('n5-rate', 'Facility & Interest Rate', '₹250 Cr Short-Term Working Capital Loan @ 11.40% p.a. drawn 24-Feb-2026'),
            f(
              'n5-irr',
              'Commercial Rationale Review',
              'Management claimed FDs could not be broken due to "1% premature penalty" — yet paid 11.4% loan interest instead of foregoing 1% penalty, AND ₹140 Cr of the loan was left unrecorded in Draft Schedule III Borrowings.',
              bad(
                'understatement',
                'Omitting ₹140 Cr of drawn working-capital borrowings from the Balance Sheet understates liabilities and masks the severe liquidity crisis caused by fictitious cash.',
                'SA 240 · SA 500 Completeness of Liabilities'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'n6',
      code: 'NMB-06',
      title: 'US Subsidiary Payroll & Office Lease (Verified Clean)',
      amountLabel: '₹44.20 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Verified by component auditor (Deloitte US referral) with clean ADP payroll reconciliation and lease schedules.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Independent component confirmation and US bank wires match ADP filings.',
      saRef: 'SA 600 · SA 500',
      docs: [
        doc(
          'n6-comp',
          'Component Auditor Clearance Memo',
          'confirmation',
          'Component Audit Team (New Jersey)',
          [
            ok('n6-adp', 'ADP Payroll & IRS Form 941 Tie-out', 'USD 5.20M (₹44.20 Cr) reconciled 100% to federal tax filings & Chase Bank statements.'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'n7',
      code: 'NMB-07',
      title: 'Audit Engagement Team Prior-Year Working Paper Note',
      amountLabel: 'Governance Finding',
      materialityTag: 'qualitative',
      ledgerSummary:
        'Review of prior-year working paper shows the senior allowed the CFO to mail all bank confirmation envelopes via the client’s courier.',
      correctConclusion: 'exception',
      managerNote:
        'Surrendering control of confirmation dispatch breached SA 505 Para 7 and allowed management to intercept and forge confirmations undetected.',
      saRef: 'SA 505 Para 7 · SQC 1',
      docs: [
        doc(
          'n7-wp',
          'Prior-Year WP-CASH-02 Dispatch Log',
          'memo',
          'Audit Archive',
          [
            f(
              'n7-ctrl',
              'Confirmation Dispatch Control',
              'All 14 bank confirmation letters were handed unsealed to CFO’s executive assistant for "faster courier dispatch."',
              bad(
                'missing_evidence',
                'Allowing the client to dispatch confirmation requests destroys auditor control under SA 505 Para 7 and renders the resulting confirmations unreliable as audit evidence.',
                'SA 505 Para 7 & 11'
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
      id: 'nd1',
      prompt:
        'You have confirmed ₹465.80 Crore of non-existent FDs and ₹310 Crore of fictitious revenue at Nimbus Cloudware Ltd. What is your mandatory statutory reporting duty under Section 143(12) of the Companies Act, 2013?',
      saRef: 'Sec 143(12) · Rule 13 (Form ADT-4)',
      options: [
        {
          id: 'nd1-a',
          label:
            'Notify Board/AC in 2 days (45d reply), then file ADT-4 with MCA in 15 days under Rule 13 (≥ ₹1 Cr fraud).',
          correct: true,
          explanation:
            'Rule 13 of the Companies (Audit and Auditors) Rules mandates a strict 2-day → 45-day → 15-day Form ADT-4 workflow to the Central Government for frauds of ₹1 Crore or more.',
        },
        {
          id: 'nd1-b',
          label:
            'Resign before signing the audit report so Sec 143(12) and Form ADT-4 duties cease.',
          correct: false,
          explanation:
            'SEBI and MCA rules (plus NFRA precedents) make clear an auditor cannot dodge statutory fraud reporting by resigning once fraud is known.',
        },
        {
          id: 'nd1-c',
          label:
            'Defer disclosure until the next AGM and read out the bank balance variance verbally to attending shareholders during Q&A.',
          correct: false,
          explanation:
            'Delaying until the AGM violates the 2-day statutory clock under Sec 143(12) / Rule 13.',
        },
      ],
    },
    {
      id: 'nd2',
      prompt:
        'If management refuses to restate the ₹465.80 Cr fictitious cash and ₹310 Cr fictitious revenue, what audit opinion must you issue under SA 705?',
      saRef: 'SA 705 Para 8',
      options: [
        {
          id: 'nd2-a',
          label:
            'Adverse Opinion (SA 705 Para 8): evidence shows material AND pervasive misstatements across key balances.',
          correct: true,
          explanation:
            'When the auditor has evidence proving material AND pervasive misstatements affecting core financial statement elements, SA 705 Para 8 mandates an Adverse Opinion.',
        },
        {
          id: 'nd2-b',
          label:
            'Qualified Opinion ("except for") because the US subsidiary payroll and office lease were independently verified clean.',
          correct: false,
          explanation:
            'Fabricated cash (54% of assets) and ₹310 Cr fake revenue make the financial statements as a whole misleading — pervasive, not isolated.',
        },
        {
          id: 'nd2-c',
          label:
            'Unmodified Opinion with an SA 701 Key Audit Matter describing the FD variance.',
          correct: false,
          explanation:
            'SA 701 forbids using a KAM as a substitute for a modified opinion.',
        },
      ],
    },
    {
      id: 'nd3',
      prompt:
        'Which simple cross-check in NMB-02 could have exposed the phantom FDs years earlier even without visiting a single bank branch?',
      saRef: 'SA 520 · SA 240',
      options: [
        {
          id: 'nd3-a',
          label:
            'Compare FD yield to market rates, tie interest to Form 26AS (TDS u/s 194A), and question 11.4% borrowing.',
          correct: true,
          explanation:
            'Substantive analytical procedures (SA 520) linking Balance Sheet cash to P&L interest yield and independent third-party tax records (Form 26AS) expose phantom deposits immediately.',
        },
        {
          id: 'nd3-b',
          label:
            'Vouch head-office petty cash vouchers below ₹5,000 for numbering and revenue stamps.',
          correct: false,
          explanation:
            'Testing immaterial petty cash does not address a multi-hundred-crore treasury fabrication risk.',
        },
        {
          id: 'nd3-c',
          label:
            'Obtain an extra signed SA 580 Management Representation Letter from the Chairman confirming all FDs are liquid and unencumbered.',
          correct: false,
          explanation:
            'When management is perpetrating fraud, management representations have zero corroborative reliability (SA 580).',
        },
      ],
    },
  ],
};
