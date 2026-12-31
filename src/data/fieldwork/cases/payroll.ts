import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const PAYROLL_CASE: FwCase = {
  clientId: 'fw-payroll',
  title: 'The Payroll Ghost Hunt',
  subtitle: 'Employee Existence, Statutory Deductions & Ghost Payroll Fraud',
  clientName: 'Orbit Contact Centres Pvt. Ltd.',
  auditType: 'Fieldwork Lab · Payroll & SA 240 Fraud',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹8.00 Lakhs (Performance Materiality ₹6.00 Lakhs)',
  level: 'CA_INTER',
  standards: ['SA 500', 'SA 240', 'SA 330'],
  hoursBudget: 8,
  roleTitle: 'Audit Senior (Payroll & HR Controls)',
  managerName: 'Engagement Partner Meera Kulkarni',
  briefing:
    'Orbit Contact Centres Pvt. Ltd. (Bengaluru BPO, 420 staff) saw payroll costs jump 21% in FY 2025–26 while billed agent hours grew only 6%. You have pulled 8 targeted payroll records and statutory filings. Cross-check payroll registers against independent HR master files, biometric access logs, bank IFSC/account clusters, and EPFO/ESIC challans within your 8.0-hour budget.',
  items: [
    {
      id: 'p1',
      code: 'PAY-01',
      title: 'Agent Record #EMP-1088 — "Rohan Verma" (Ghost Employee)',
      amountLabel: '₹9.60 Lakhs / yr',
      materialityTag: 'above',
      ledgerSummary:
        'Paid ₹80,000/month throughout FY 2025–26 under Night Shift Operations.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Zero biometric turnstile swipes all year, no active CRM login, and salary was credited to the SAME bank account as Payroll Executive Neha Jain’s husband. Classic ghost employee.',
      saRef: 'SA 240 · Existence of Payroll',
      docs: [
        doc(
          'p1-pay',
          'Payroll Register Extract',
          'payroll',
          'Payroll System — FY 25–26',
          [
            ok('p1-emp', 'Employee ID & Role', 'EMP-1088 · Rohan Verma · Senior Voice Agent'),
            ok('p1-sal', 'Annual Gross Paid', '₹9,60,000 (12 monthly credits of ₹80,000)'),
          ],
          { opensFree: true }
        ),
        doc(
          'p1-hr',
          'HR File, Biometric Log & Bank Duplicate Scan',
          'hr',
          'Independent IT & HR Verification',
          [
            f(
              'p1-bio',
              'Biometric Turnstile & CRM Login Logs',
              '0 office badge swipes and 0 CRM/VPN logins between 01-Apr-2025 and 31-Mar-2026.',
              bad(
                'fake_or_altered',
                'No physical or digital attendance record exists for a full-time call-centre agent paid ₹9.60 Lakhs — strong evidence of a fictitious (ghost) employee.',
                'SA 240 Para A22 · SA 500 Existence'
              )
            ),
            f(
              'p1-bank',
              'Bank Account Cross-Match',
              'Salary A/c Apex Merchant Bank ****7821 matches emergency beneficiary account of Payroll Executive Neha Jain.',
              bad(
                'related_party',
                'Shared/linked bank account between a non-existent employee and the payroll processor indicates collusion/defalcation via ghost payroll.',
                'SA 240 · Segregation of Duties Failure'
              )
            ),
          ],
          { date: '08-Apr-2026' }
        ),
      ],
    },
    {
      id: 'p2',
      code: 'PAY-02',
      title: 'Terminated Employee — #EMP-0412 ("Kiran Nair") Still Paid',
      amountLabel: '₹4.50 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Resigned on 30 Sep 2025 per HR exit register, yet received 6 more monthly salaries (Oct 2025–Mar 2026).',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Payroll was not notified (or ignored HR exit memo) and bank details were altered on 05 Oct 2025 without HR approval — terminated employee payroll diversion.',
      saRef: 'SA 240 · SA 330 Control Breakdown',
      docs: [
        doc(
          'p2-pay',
          'Payroll History — EMP-0412',
          'payroll',
          'Payroll System',
          [
            ok('p2-name', 'Employee', 'EMP-0412 · Kiran Nair · Team Lead'),
            f(
              'p2-post',
              'Post-Resignation Salary Credits',
              '₹75,000/month paid from Oct 2025 to Mar 2026 (₹4,50,000) AFTER 30-Sep-2025 relieving date; bank account changed on 05-Oct-2025 without HR ticket.',
              bad(
                'missing_approval',
                'Continuing salary for 6 months post-resignation combined with an unauthorized bank-account edit reflects a severe payroll-HR segregation failure and probable cash diversion.',
                'SA 240 · SA 330 Controls over Master Data'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'p2-exit',
          'HR Relieving Letter & F&F Settlement',
          'hr',
          'HR Department',
          [
            ok('p2-rel', 'Last Working Day', '30-Sep-2025 (Relieving letter issued & laptop returned)'),
          ],
          { date: '30-Sep-2025' }
        ),
      ],
    },
    {
      id: 'p3',
      code: 'PAY-03',
      title: 'Team Lead — #EMP-0295 ("Ananya Rao") Standard Payroll',
      amountLabel: '₹11.40 Lakhs / yr',
      materialityTag: 'above',
      ledgerSummary:
        'Active operations team lead with regular attendance, appointment letter, and statutory PF/TDS deductions.',
      correctConclusion: 'clean',
      managerNote:
        'Clean record. Salary agrees to signed increment letter, biometric attendance is 97%, bank account is unique, and Form 16/EPF match.',
      saRef: 'SA 500',
      docs: [
        doc(
          'p3-pay',
          'Payroll & HR Summary',
          'payroll',
          'Payroll & HR Master',
          [
            ok('p3-emp', 'Employee', 'EMP-0295 · Ananya Rao · Operations Team Lead'),
            ok('p3-sal', 'Annual CTC & Deductions', '₹11,40,000 · Matches Apr-2025 signed increment letter · EPF & TDS deducted cleanly'),
            ok('p3-att', 'Attendance & Bank', '242 biometric days logged · Unique Deccan Commercial Bank account in employee’s own name'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'p4',
      code: 'PAY-04',
      title: 'Unrecorded Year-End Performance Bonus Accrual',
      amountLabel: '₹14.80 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Board approved FY 2025–26 annual performance bonus on 25 Mar 2026 (payable 15 Apr 2026), but ₹0 accrued in FY 2025–26 books.',
      correctConclusion: 'exception',
      managerNote:
        'Present obligation existed on 31 Mar 2026 via Board resolution and employee communication; omitting ₹14.80L understates employee benefit expense and current liabilities.',
      saRef: 'Ind AS 19 / AS 15 · Completeness',
      docs: [
        doc(
          'p4-led',
          'Bonus Payable Ledger',
          'ledger',
          'Trial Balance — 31 Mar 2026',
          [
            f(
              'p4-acc',
              'Year-End Bonus Provision',
              '₹0 (Accountant stated: "We will book it when paid in April 2026")',
              bad(
                'understatement',
                'Bonus relates to FY 2025–26 service and became a present obligation upon the 25-Mar-2026 Board resolution. Omitting ₹14.80 Lakhs understates expenses and liabilities.',
                'Ind AS 19 Para 19 / AS 15 · SA 500 Completeness'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'p4-min',
          'Board Minutes & CEO Townhall Email',
          'memo',
          'Company Secretary',
          [
            ok('p4-res', 'Board Resolution (25-Mar-2026)', 'Approved ₹14,80,000 FY 25–26 performance bonus pool; announced to staff on 27-Mar-2026 for 15-Apr payout.'),
          ],
          { date: '25-Mar-2026' }
        ),
      ],
    },
    {
      id: 'p5',
      code: 'PAY-05',
      title: 'Employee Provident Fund (EPF) Delayed Remittance — CARO Check',
      amountLabel: '₹6.90 Lakhs',
      materialityTag: 'qualitative',
      ledgerSummary:
        'Employee & employer EPF deductions for Jan–Mar 2026 (₹6.90 Lakhs) remain unpaid on 31 Mar 2026.',
      correctConclusion: 'exception',
      managerNote:
        'Delayed deposit of statutory dues (especially employee EPF contributions) triggers CARO 2020 Clause 3(vii)(a) reporting and Sec 36(1)(va) tax disallowance.',
      saRef: 'CARO 2020 Cl. 3(vii)(a) · SA 250',
      docs: [
        doc(
          'p5-led',
          'EPF Payable Ledger & TRRN Challans',
          'register',
          'Statutory Compliance File',
          [
            f(
              'p5-epf',
              'EPF Deposit Status',
              'Jan 2026 (due 15-Feb), Feb 2026 (due 15-Mar) unpaid as of 31-Mar-2026; ₹4.60 Lakhs overdue beyond statutory due date. Not disclosed in CARO draft.',
              bad(
                'classification',
                'Regular delays in depositing undisputed statutory dues (EPF) must be reported under CARO 2020 Clause 3(vii)(a) and evaluated under SA 250.',
                'CARO 2020 Clause 3(vii)(a) · SA 250'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'p6',
      code: 'PAY-06',
      title: 'Overtime Spike — Unapproved Night-Shift Allowance Batch',
      amountLabel: '₹7.40 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Manual Excel upload added ₹7.40 Lakhs of "Weekend Overtime" in Feb 2026 for 18 agents without Shift Supervisor sign-off.',
      correctConclusion: 'exception',
      managerNote:
        'Floor roster shows the centre was closed on 2 of the 4 weekends billed. Manual override bypassed supervisor approval.',
      saRef: 'SA 330 · Control Override',
      docs: [
        doc(
          'p6-pay',
          'Manual Overtime Upload Sheet',
          'payroll',
          'Payroll Batch #OT-2026-02',
          [
            f(
              'p6-ot',
              'Supervisor Sign-off & Roster Match',
              'Uploaded directly via CSV by Payroll Executive; Supervisor approval blank; client billing log shows 0 weekend shift hours on Feb 14–15 & Feb 21–22.',
              bad(
                'missing_approval',
                'Manual payroll override without supervisor authorization and contradicted by operational shift rosters resulted in ₹7.40 Lakhs of unsupported overtime payouts.',
                'SA 330 · SA 500 Accuracy & Occurrence'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'p7',
      code: 'PAY-07',
      title: 'Director Remuneration — Within Sec 197 Statutory Limit',
      amountLabel: '₹36.00 Lakhs / yr',
      materialityTag: 'above',
      ledgerSummary:
        'Managing Director salary of ₹3.00 Lakhs/month paid in FY 2025–26.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Approved by Special Resolution at AGM, within Sec 197 Schedule V limits, TDS u/s 192 deducted and remitted on time, and disclosed in Note 31.',
      saRef: 'Sec 197 · SA 550',
      docs: [
        doc(
          'p7-dir',
          'AGM Resolution & Form 26AS Verification',
          'contract',
          'Secretarial & Tax File',
          [
            ok('p7-agm', 'Shareholder Approval', 'Approved at AGM dated 18-Sep-2024 up to ₹42.00 Lakhs/yr'),
            ok('p7-tds', 'Actual Paid & TDS', '₹36,00,000 paid · TDS u/s 192 ₹8,40,000 deposited on time · Disclosed in RPT Note 31'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'p8',
      code: 'PAY-08',
      title: 'Gratuity Valuation — Actuarial Report (Clean)',
      amountLabel: '₹18.90 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Defined benefit gratuity liability booked per independent IAI Fellow actuary report dated 04 Apr 2026.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Actuarial assumptions (discount rate 7.15% matching G-Sec yield, salary growth 7%, attrition 18%) are reasonable and employee census ties to HR master.',
      saRef: 'SA 540 · SA 500 Management’s Expert',
      docs: [
        doc(
          'p8-act',
          'Actuarial Valuation Summary (Ind AS 19)',
          'memo',
          'K. Srinivasan, FIAI (Independent Actuary)',
          [
            ok('p8-assump', 'Key Assumptions', 'Discount Rate 7.15% (10-yr G-Sec) · Salary Escalation 7.0% · Mortality IALM 2012–14'),
            ok('p8-tie', 'Book Liability Match', 'Closing DBO ₹18,90,000 matches Trial Balance exactly'),
          ],
          { opensFree: true }
        ),
      ],
    },
  ],
  decisions: [
    {
      id: 'pd1',
      prompt:
        'Both PAY-01 (Ghost Employee ₹9.60L) and PAY-02 (Terminated Employee ₹4.50L) trace back to Payroll Executive Neha Jain’s user ID. What is your immediate reporting obligation?',
      saRef: 'SA 240 Para 40–42 · Sec 143(12)',
      options: [
        {
          id: 'pd1-a',
          label:
            'Report to Audit Committee / Board within 2 days (Sec 143(12) < ₹1 Cr; ADT-4 applies at ≥ ₹1 Cr) & run full-population scan.',
          correct: true,
          explanation:
            'Under Sec 143(12) read with Rule 13 of Companies (Audit and Auditors) Rules, frauds below ₹1 Crore are reported to the Audit Committee/Board within 2 days (not Central Govt via ADT-4 unless ≥ ₹1 Crore), and full-population analytics is required to quantify total exposure.',
        },
        {
          id: 'pd1-b',
          label:
            'File Form ADT-4 with MCA immediately since any ghost employee triggers reporting regardless of amount.',
          correct: false,
          explanation:
            'Rule 13 sets a ₹1 Crore threshold for Form ADT-4 reporting to the Central Government; below ₹1 Crore, reporting goes to the Audit Committee/Board within 2 days (unless expanded testing pushes total fraud ≥ ₹1 Crore).',
        },
        {
          id: 'pd1-c',
          label:
            'Notify the Payroll Executive first so she can explain the duplicate bank account and return funds quietly before the Board is briefed.',
          correct: false,
          explanation:
            'Alerting the suspected perpetrator compromises the investigation and violates SA 240.',
        },
      ],
    },
    {
      id: 'pd2',
      prompt:
        'Which single control deficiency enabled PAY-01, PAY-02, and PAY-06 simultaneously?',
      saRef: 'SA 265 · Segregation of Duties',
      options: [
        {
          id: 'pd2-a',
          label:
            'No Segregation of Duties: Payroll Executive edited bank details and uploaded overtime without HR or Supervisor sign-off.',
          correct: true,
          explanation:
            'Separating HR master maintenance (hiring, exits, bank edits) from payroll execution and disbursement approval is the foundational anti-fraud control in payroll.',
        },
        {
          id: 'pd2-b',
          label:
            'Failure to engage an independent external IAI actuary to certify monthly salary batches and overtime calculation spreadsheets.',
          correct: false,
          explanation:
            'Actuaries value post-employment benefits like gratuity, not monthly payroll master controls.',
        },
        {
          id: 'pd2-c',
          label:
            'Disbursing monthly staff salaries via NEFT instead of sealed physical cash pay envelopes.',
          correct: false,
          explanation:
            'Electronic bank transfers improve auditability and actually allowed you to spot the duplicate bank account.',
        },
      ],
    },
    {
      id: 'pd3',
      prompt:
        'Why should you communicate the payroll master-data weakness to Orbit’s Board in writing?',
      saRef: 'SA 265 Para 9',
      options: [
        {
          id: 'pd3-a',
          label:
            'It is a Significant Deficiency causing actual fraud; SA 265 mandates timely written communication to TCWG.',
          correct: true,
          explanation:
            'SA 265 Para 9 requires auditors to communicate Significant Deficiencies in internal control in writing to Those Charged With Governance.',
        },
        {
          id: 'pd3-b',
          label:
            'An oral briefing to the HR Manager suffices since payroll is an operational function.',
          correct: false,
          explanation:
            'Significant deficiencies cannot be left to oral discussion with operational staff.',
        },
        {
          id: 'pd3-c',
          label:
            'Defer reporting until next year’s planning meeting so management has twelve months to remediate master controls quietly.',
          correct: false,
          explanation:
            'SA 265 requires timely communication so TCWG can remediate ongoing fraud exposure immediately.',
        },
      ],
    },
  ],
};
