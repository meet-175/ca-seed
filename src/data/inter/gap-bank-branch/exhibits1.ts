import type { CaseExhibit } from '../types';

export const GAP_BB_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Nashik Industrial Main Branch — Loan Sample & Provision Summary (31 March 2026)',
    category: 'Branch Advances Register',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes Branch Advances baseline (₹14,200.00 L total; ₹13,600 L Standard; ₹600 L NPA; Branch Materiality ₹15.00 L) and pairs with EX-03 to expose ADV-01 Godavari Castings Pvt. Ltd. (reported ₹400.00 L Standard @ 0.40% = ₹1.60 L vs true ₹500.00 L Sub-Standard NPA after reversing IBA-3003). Also tracks ADV-02 Doubtful D1 (clean) and ADV-03 overdue stock statement.',
    summary:
      'Five sampled credit accounts selected from Nashik Industrial Main Branch (Code 0418) total advances of ₹14,200.00 Lakhs.',
    unitNote:
      'Amounts in ₹ Lakhs. Branch Total Advances = ₹14,200.00 L (Standard ₹13,600 L; NPA ₹600 L). Branch Materiality = ₹15.00 L.',
    columns: [
      { key: 'acctId', label: 'Acct', type: 'text', align: 'left' },
      { key: 'borrower', label: 'Borrower & Facility', type: 'text', align: 'left', filterable: true },
      { key: 'limitLakhs', label: 'Limit (₹ L)', type: 'currency', align: 'right' },
      { key: 'balanceLakhs', label: '31 Mar Bal (₹ L)', type: 'currency', align: 'right' },
      { key: 'provisionLakhs', label: 'Booked Prov (₹ L)', type: 'currency', align: 'right' },
      { key: 'branchStatus', label: 'Branch Classification & Ledger Remark', type: 'text', align: 'left' },
    ],
    rows: [
      {
        acctId: 'ADV-01',
        borrower: 'Godavari Castings Pvt. Ltd. — Cash Credit',
        limitLakhs: 450.0,
        balanceLakhs: 400.0,
        provisionLakhs: 1.6,
        branchStatus: 'Standard (0.40%) — ₹100.00 L credit posted 30 Mar 2026 via IBA-3003 (Check EX-02/EX-03)',
      },
      {
        acctId: 'ADV-02',
        borrower: 'Koyna Textile Mills — Term Loan (D1 Secured)',
        limitLakhs: 280.0,
        balanceLakhs: 250.0,
        provisionLakhs: 62.5,
        branchStatus: 'Doubtful D1 (1–3 yrs, Secured @ 25%) — Properly classified & provided',
      },
      {
        acctId: 'ADV-03',
        borrower: 'Sahyadri Packaging Pvt. Ltd. — Cash Credit',
        limitLakhs: 220.0,
        balanceLakhs: 180.0,
        provisionLakhs: 0.72,
        branchStatus: 'Standard (0.40%) — Interest serviced cleanly; stock statement overdue 135 days (EX-02)',
      },
      {
        acctId: 'ADV-04',
        borrower: 'Vindhya Auto Forgings — Term Loan',
        limitLakhs: 350.0,
        balanceLakhs: 320.0,
        provisionLakhs: 1.28,
        branchStatus: 'Standard (0.40%) — All EMIs paid on due dates; security valuation valid',
      },
      {
        acctId: 'ADV-05',
        borrower: 'Deccan Cold Chain — Staff & Priority Term Loan',
        limitLakhs: 60.0,
        balanceLakhs: 50.0,
        provisionLakhs: 0.2,
        branchStatus: 'Standard (0.40%) — Verified documentation & regular servicing',
      },
    ],
    footnote:
      'Total Sample Reported Balance = ₹1,200.00 L. Reversal of IBA-3003 increases ADV-01 & Total Branch Advances by ₹100.00 L.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Borrower Stock Statements, Drawing Power & Servicing Log (ADV-01 & ADV-03)',
    category: 'Credit Monitoring & Security',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Credit Monitoring Desk — Nashik Industrial Main Branch',
    referenceNo: 'NNB-0418-DP-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes true Drawing Power for Godavari Castings (ADV-01 = ₹300.00 L vs ₹400.00 L reported / ₹500.00 L true) and proves interest/overlimit arrears dating back to 17 Dec 2025 (104 days overdue > 90-day NPA norm); also confirms Sahyadri Packaging (ADV-03) failed to submit stock statements for 135 days (LFAR defect).',
    summary:
      'Verified Drawing Power computation sheets and quarterly CC interest servicing records for sampled Cash Credit borrowers.',
    sections: [
      {
        heading: '1. ADV-01 — Godavari Castings Pvt. Ltd. Drawing Power & Overdue History',
        paragraphs: [
          'Latest Certified Inventory & Debtors Statement (28 Feb 2026): Gross Raw & Finished Stock ₹380.00 Lakhs less Unpaid Sundry Creditors Stock ₹100.00 Lakhs = Paid Stock ₹280.00 Lakhs; plus Eligible Trade Debtors (< 90 days) ₹120.00 Lakhs → Total Eligible Security = ₹400.00 Lakhs. Less Sanctioned Stipulated Margin (25% = ₹100.00 Lakhs) → Computed Drawing Power (DP) = ₹300.00 Lakhs.',
          'CBS Servicing Trace: Account remained continuously overdrawn above ₹300.00 L DP and failed to service Q3/Q4 interest since 17 December 2025 (104 days continuously overdue as on 31 March 2026), reaching ₹500.00 Lakhs before the 30 March 2026 ₹100.00 L Inter-Branch credit.',
        ],
      },
      {
        heading: '2. ADV-03 — Sahyadri Packaging Pvt. Ltd. Stock Statement Monitoring',
        paragraphs: [
          'Last stock statement received 16 November 2025 (135 days overdue as on 31 March 2026; > 3 months internal & LFAR monitoring limit). Monthly interest debits were serviced smoothly without default.',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Physical Cash Count Sheet & Inter-Branch Reconciliation Schedule (31 March 2026)',
    category: 'Cash & Inter-Branch Control',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Joint Custody Vault & Branch Reconciliation Cell',
    referenceNo: 'NNB-0418-CASH-IBA-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Verifies Cash on Hand cleanly (₹48.50 L physical = ₹48.50 L GL within ₹50.00 L limit) AND proves Part 2 of the hidden twist alongside EX-01: entry IBA-3003 (₹100.00 L) parked inside Inter-Branch Adjustment Account on 30 Mar 2026 artificially paid down ADV-01 from ₹500.00 L to ₹400.00 L and reversed on 02 Apr 2026—plus ₹4.20 L aged open inter-branch items > 6 months.',
    summary:
      'Year-end physical cash verification report paired with the Branch Inter-Branch Adjustment / Suspense Reconciliation.',
    sections: [
      {
        heading: '1. Physical Cash Verification & Retention Limit Check (31 March 2026)',
        paragraphs: [
          'General Ledger Cash Balance (Vault + ATM Cassette): ₹48.50 Lakhs. Physical Currency & Joint Custody Count Verified by Statutory Audit Team on 31 March 2026 EOD: ₹48.50 Lakhs (Zero shortage/excess). Sanctioned Branch Cash Retention Limit: ₹50.00 Lakhs (Complied).',
        ],
      },
      {
        heading: '2. Inter-Branch Reconciliation & Entry IBA-3003 (Hidden Advances Window-Dressing)',
        paragraphs: [
          'Open Entry #IBA-3003 (Dated 30 March 2026 — ₹100.00 Lakhs): Parked in Branch Inter-Branch Suspense Account labelled "Inter-branch clearing transfer — HO Mumbai Settlement", simultaneously credited into CC Account ADV-01 (Godavari Castings Pvt. Ltd.) lowering its balance from ₹500.00 Lakhs to ₹400.00 Lakhs. Subsequent Voucher Trace: Reversed in full on 02 April 2026 (zero underlying HO remittance existed).',
          'Other Aged Inter-Branch Items: Four legacy unreconciled inter-branch entries pending > 6 months aggregating ₹4.20 Lakhs require disclosure in LFAR.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Branch Investments Register & Revised LFAR Reporting Extract',
    category: 'Investments & LFAR Template',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Nashik Branch Audit File & LFAR Format',
    referenceNo: 'NNB-0418-INV-LFAR-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Branch proprietary investments = Nil (bank SLR/Non-SLR portfolio managed centrally at Mumbai HO Treasury), confirms ₹14.00 L third-party pledged NSC/KVP scripts are physically verified, and sets out exact LFAR questionnaire heads required for the written deliverables.',
    summary:
      'Branch-level investments custody verification and mandatory Long Form Audit Report (LFAR) reporting format.',
    sections: [
      {
        heading: '1. Investments — Branch Position vs Head Office Treasury',
        paragraphs: [
          'Proprietary Bank Investments (SLR / Non-SLR Held at Branch): ₹0.00 Lakhs (Nil — all proprietary securities are held, valued, and audited centrally at Mumbai Head Office Treasury). Custodial Collateral Securities Held at Branch (Pledged NSC/KVP Certificates on retail loans): ₹14.00 Lakhs verified physically 100% intact with lien markings.',
        ],
      },
      {
        heading: '2. Required Long Form Audit Report (LFAR) Sections',
        paragraphs: [
          'LFAR Section I (Cash): Confirm year-end tally & retention limit adherence. LFAR Section II (Inter-Branch Accounts): Report aged items > 6 months (₹4.20 L) AND flag window-dressing entry IBA-3003 (₹100.00 L). LFAR Section III (Investments): Confirm Nil proprietary investments (HO Treasury). LFAR Section IV (Advances): Report ADV-01 NPA downgrade/MOC shortfall (₹73.40 L) and ADV-03 135-day overdue stock statement.',
        ],
      },
    ],
  },
];
