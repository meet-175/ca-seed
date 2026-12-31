import type { CaseExhibit } from '../types';

export const ENT_BANK_S2_EXHIBITS: CaseExhibit[] = [
  {
    id: 's2-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1 Audit Bridge — Cash, DEAF & Inter-Branch Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1 → S2)',
    referenceNo: 'DPB-WP-S1-S2',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct link from Stage 1: executes the unannounced vault cash count (vs ₹250.00 L HO retention cap), >10-year DEAF deposit review, and >6-month inter-branch ageing inside ₹3,920.00 L.',
    summary:
      'Stage 1 bridge launching Stage 2 surprise cash verification, DEAF checks, and inter-branch ageing.',
    sections: [
      {
        heading: 'Progressive Scope from Stage 1',
        paragraphs: [
          'Draft Book Cash = ₹280.00 L (HO retention limit = ₹250.00 L); Deposits = ₹12,800.00 L; Inter-Branch Debit = ₹3,920.00 L.',
          'Stage 2 verifies physical vault cash, overdue DEAF transfers, and stale inter-branch entries — while carrying *Aarya Textiles* (₹450 L) & *Sahyadri Cold Chain* (₹250 L) into Stage 3!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-02',
    code: 'EX-02',
    title: 'Surprise Joint Vault Cash Count — ₹2.00 L Shortage & 11 Limit Breaches!',
    category: 'Cash & Retention Audit',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2A: Surprise physical vault count records ₹278.00 L actual cash (incl. ₹4.00 L valid soiled notes) vs ₹280.00 L book balance = ₹2.00 L unexplained shortage! Also breaches HO ₹250.00 L overnight retention ceiling on 11 days during Q4 (insurance-cover risk!).',
    summary:
      'Joint cash-count memo exposing ₹2.00 L teller/vault shortage and 11 breaches of ₹250.00 L overnight retention limit.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'line', label: 'Cash Count Component', type: 'text', align: 'left' },
      { key: 'book', label: 'Book (₹ L)', type: 'currency', align: 'right' },
      { key: 'actual', label: 'Actual (₹ L)', type: 'currency', align: 'right' },
      { key: 'diff', label: 'Shortage (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { line: 'Main Vault Currency Notes (Good)', book: 214.0, actual: 212.0, diff: 2.0 },
      { line: 'ATM & Cash-Recycler Cassettes', book: 62.0, actual: 62.0, diff: 0.0 },
      { line: 'Soiled / Torn Notes (Exchangeable)', book: 4.0, actual: 4.0, diff: 0.0 },
      { line: 'TOTAL BRANCH CASH IN HAND', book: 280.0, actual: 278.0, diff: 2.0 },
    ],
    footnote:
      'MOC Entry: Dr. Cash Shortage / Loss Provision ₹2.00 L / Cr. Cash in Hand ₹2.00 L (Cash → ₹278.00 L)! LFAR Alert: Exceeded HO ₹250.00 L retention cap on 11 Q4 days (max ₹294.00 L on 27 Mar)!',
  },
  {
    id: 's2-ex-03',
    code: 'EX-03',
    title: 'DEAF Unclaimed Deposits (₹18.00 L) & Stale Inter-Branch Debits (₹35.00 L)',
    category: 'Deposits & Inter-Branch Ageing',
    date: '2026-04-05',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 2B: Combined ₹53.00 L of regulatory/LFAR compliance exceptions — ₹18.00 L dormant deposits unclaimed >10 years NOT remitted to RBI DEAF (Sec. 26A BR Act) + ₹35.00 L unreconciled Inter-Branch/HO debits >6 months old inside ₹3,920.00 L!',
    summary:
      'Ageing schedule detailing ₹18.00 L overdue DEAF transfers and ₹35.00 L stale >6-month inter-branch debits.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'area', label: 'Compliance / LFAR Item', type: 'text', align: 'left' },
      { key: 'age', label: 'Ageing Bucket', type: 'text', align: 'left' },
      { key: 'rule', label: 'Statutory / LFAR Impact', type: 'text', align: 'left' },
      { key: 'amt', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { area: 'Unclaimed Dormant SB / Term Dep.', age: '> 10 years', rule: 'Overdue for RBI DEAF (Sec. 26A)!', amt: 18.0 },
      { area: 'Unreconciled Inter-Branch / HO Dr.', age: '> 6 months', rule: 'High-risk LFAR pending item!', amt: 35.0 },
      { area: 'TOTAL DEAF + STALE INTER-BRANCH', age: 'LFAR / HO Escalation', rule: 'IMMEDIATE REMEDIATION!', amt: 53.0 },
    ],
    footnote:
      'Reported cleanly in LFAR & DEAF Certificate (₹18.00 L remittance due immediately; ₹35.00 L escalated to HO Reconciliation Cell — verify 6-month HO provisioning rules).',
  },
  {
    id: 's2-ex-04',
    code: 'EX-04',
    title: 'Branch Manager Note — Cash Retention Waivers & Stage 3 File Delivery',
    category: 'Trigger to Stage 3',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Stage 2 Hand-Off Memo',
    referenceNo: 'DPB-0418-S2S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Stage 2 MOC profit hit = ₹2.00 L cash shortage, and confirms full delivery of *Aarya Textiles* (₹450 L) and *Sahyadri Cold Chain* (₹250 L) loan files & CBS statements for Stage 3’s core IRAC twist!',
    summary:
      'Hand-off note recording ₹2.00 L vault shortage MOC and transferring ₹700 L high-risk loan files into Stage 3.',
    sections: [
      {
        heading: 'Running Tally & Stage 3 Hand-Off',
        paragraphs: [
          'Running Branch Profit (pre-S3) = ₹270.00 − ₹2.00 (cash shortage) = ₹268.00 L. LFAR flags logged: 11 retention breaches, ₹18.00 L DEAF, ₹35.00 L stale inter-branch.',
          'Both credit files demanded in Stage 1 (*Aarya Textiles* ₹450 L + *Sahyadri Cold Chain* ₹250 L) are now on the audit desk for Stage 3 IRAC testing!',
        ],
      },
    ],
  },
  {
    id: 's2-ex-05',
    code: 'EX-05',
    title: 'Sec. 26A BR Act (DEAF), Cash-Limit & Inter-Branch Rules',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — Banking Compliance Desk',
    referenceNo: 'BNK-S2-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Sec. 26A BR Act mandates transferring deposits unclaimed >10 years to RBI DEAF within 3 months, HO cash-retention limits govern fidelity insurance coverage, and >6-month inter-branch entries must be reported in LFAR.',
    summary:
      'Technical summary of DEAF transfers, cash-retention insurance exposure, and inter-branch ageing.',
    sections: [
      {
        heading: 'Key Compliance Rules',
        paragraphs: [
          '• DEAF (Sec. 26A BR Act): Deposits/balances inoperative for 10+ years must transfer to RBI’s Depositor Education & Awareness Fund within 3 months of expiry.',
          '• Vault Retention Limit: Holding excess overnight cash exposes the bank to uninsured theft risk — ALWAYS report counts of breach days in LFAR!',
          '• Inter-Branch (>6 Months): Flag unreconciled entries >6 months to HO & assess central-level provisioning norms.',
        ],
      },
    ],
  },
  {
    id: 's2-ex-06',
    code: 'EX-06',
    title: 'Senior Citizen Fixed Deposit Sample — TDS & Renewal (₹12.50 L — Verified)',
    category: 'Valid Deposit Sample',
    date: '2026-03-18',
    kind: 'document',
    issuer: 'CBS Deposit Ledger — Term FD #FD-9941',
    referenceNo: 'DPB-FD-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹12.50 L senior-citizen FD renewed with valid Form 15H, KYC complete, and accrued interest matched cleanly to deposit expense.',
    summary: 'Clean term-deposit renewal with valid Form 15H and verified KYC/interest.',
    sections: [
      {
        heading: 'Verified Deposit Sample',
        paragraphs: ['FD #FD-9941 = ₹12.50 L; Form 15H filed within time, Aadhaar/PAN KYC active, interest accurately accrued.'],
      },
    ],
  },
];
