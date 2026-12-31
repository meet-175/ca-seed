import type { CaseExhibit } from '../types';

export const ENT_BANK_S4_EXHIBITS: CaseExhibit[] = [
  {
    id: 's4-ex-01',
    code: 'EX-01',
    title: 'Consolidated Memorandum of Changes (MOC) — FY 2025–26 (₹143.00 L Cut!)',
    category: 'Final Reconciled MOC',
    date: '2026-04-16',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Consolidates every Stage 2 & Stage 3 profit-impacting adjustment into the final MOC: ₹2.00 L cash shortage + ₹36.00 L unrealised interest reversal + ₹105.00 L 15% Sub-Standard NPA provision = ₹143.00 L total profit cut (Draft ₹270.00 L → Adjusted Branch Profit ₹127.00 L exact!).',
    summary:
      'Master MOC bridging Draft Branch Profit ₹270.00 L to Post-MOC Adjusted Profit ₹127.00 L and locking GNPA at ₹1,000.00 L (11.76%).',
    unitNote: 'Amounts in ₹ Lakhs for FY 2025–26 (Branch Code: 0418).',
    columns: [
      { key: 'ref', label: 'Stage / Account', type: 'text', align: 'left' },
      { key: 'entry', label: 'MOC Adjustment Description', type: 'text', align: 'left' },
      { key: 'impact', label: 'BS / Ratio Impact', type: 'text', align: 'left' },
      { key: 'amt', label: 'P&L Hit (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { ref: 'Baseline', entry: 'Draft Branch Profit (₹950 L Inc. − ₹680 L Exp.)', impact: 'Draft GNPA ₹300 L (3.53%)', amt: 270.0 },
      { ref: 'S2 — Cash', entry: 'Surprise Vault Cash Shortage (₹280 book vs ₹278 act.)', impact: 'Cash & ATM Vault → ₹278.00 L', amt: -2.0 },
      { ref: 'S3 — Aarya', entry: 'Interest Reversal — Restructured *Aarya Textiles*', impact: 'Interest Earned − ₹22.00 L', amt: -22.0 },
      { ref: 'S3 — Sahyadri', entry: 'Interest Reversal — 118d Out-of-Order CC', impact: 'Interest Earned − ₹14.00 L', amt: -14.0 },
      { ref: 'S3 — Aarya', entry: '15% Secured Sub-Std Prov. on ₹450.00 L', impact: 'Gross NPA + ₹450.00 L', amt: -67.5 },
      { ref: 'S3 — Sahyadri', entry: '15% Secured Sub-Std Prov. on ₹250.00 L', impact: 'Gross NPA + ₹250.00 L', amt: -37.5 },
      { ref: 'TOTAL MOC', entry: 'Total Profit-Impacting MOC Deductions', impact: 'Gross NPA ₹1,000 L (11.76%)', amt: -143.0 },
      { ref: 'ADJUSTED', entry: 'Post-MOC Adjusted Branch Profit (FY 2025–26)', impact: 'Inc. ₹914 L − Exp/Prov ₹787 L', amt: 127.0 },
    ],
    footnote:
      'Cross-Check: Adjusted Income (₹824.00 L Net Int. + ₹90.00 L Comm./Locker = ₹914.00 L) − Adjusted Exp./Prov. (₹460.00 L Int. Paid + ₹220.00 L OpEx + ₹2.00 L Cash Short + ₹105.00 L Addl. NPA Prov. = ₹787.00 L) = ₹127.00 L exact! Gross NPA % on pre-reversal base: 1,000 / 8,500 = 11.76% (on net-of-reversal ₹8,464.00 L funded base ≈ 11.81%; ₹1,000 L / ₹8,500 L used as standard headline comparison).',
  },
  {
    id: 's4-ex-02',
    code: 'EX-02',
    title: 'Completed Revised LFAR Responses Matrix — Key Exceptions',
    category: 'LFAR Reporting',
    date: '2026-04-16',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Compiles every mandatory Revised LFAR (2020 Circular / latest update) disclosure: cash shortage & 11 retention-limit breaches, ₹18 L DEAF overdue, ₹35 L stale inter-branch debits (> 6 mo), *Aarya* restructured account, *Sahyadri* out-of-order CC, and ₹143 L total MOC.',
    summary:
      'Summary of mandatory Revised LFAR adverse comments covering cash, DEAF, inter-branch, IRAC divergence, and MOC.',
    unitNote: 'Amounts in ₹ Lakhs as on 31 March 2026.',
    columns: [
      { key: 'lfar', label: 'LFAR Section', type: 'text', align: 'left' },
      { key: 'finding', label: 'Exception / Observation', type: 'text', align: 'left' },
      { key: 'cert', label: 'Linked Cert. / Law', type: 'text', align: 'left' },
      { key: 'amt', label: 'Exposure (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { lfar: 'I. Cash & Retention', finding: 'Vault shortage ₹2.00 L + 11 Q4 limit breaches (max ₹294 L)', cert: 'Cash Verification Cert.', amt: 2.0 },
      { lfar: 'II. Advances — Twist', finding: '*Aarya Textiles* restructured Aug 2025, held Standard', cert: 'RBI IRAC Restructuring', amt: 450.0 },
      { lfar: 'II. Advances — CC', finding: '*Sahyadri Cold Chain* 118 DPD, ₹5 L circular credit', cert: 'RBI IRAC Out-of-Order', amt: 250.0 },
      { lfar: 'III. Deposits / DEAF', finding: 'Dormant > 10 yrs unpaid — overdue for RBI DEAF', cert: 'Sec. 26A BR Act', amt: 18.0 },
      { lfar: 'IV. Inter-Branch', finding: 'Unreconciled inter-branch debits > 6 months stale', cert: 'Ghosh / Jilani Certs.', amt: 35.0 },
      { lfar: 'V. Income / Prov.', finding: 'Total MOC profit cut (₹2 + ₹36 + ₹105)', cert: 'Branch MOC Schedule', amt: 143.0 },
    ],
    footnote:
      'Threshold Note: Verify large-advance reporting threshold under Revised LFAR (typically 10% of branch advances or ₹10 Crore, whichever is lower — here ₹450 L & ₹250 L are also flagged qualitatively due to restructuring / circular-credit divergence!).',
  },
  {
    id: 's4-ex-03',
    code: 'EX-03',
    title: 'Post-Year-End "1-Day Token Deposit & Term-Sheet" Memo (14 Apr 2026)',
    category: 'Evergreening Attempt',
    date: '2026-04-14',
    kind: 'document',
    issuer: 'Branch Credit Desk — File Note #0418/APR-14',
    referenceNo: 'DPB-0418-MEMO-1404',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4A: A post-year-end evergreening memo dated 14 April 2026 proposes accepting a temporary 1-day ₹15.00 L token deposit and signing a fresh draft term-sheet on *Aarya Textiles* to keep both ₹700.00 L accounts "Standard" as on 31 March 2026 — MUST be rejected completely!',
    summary:
      '14 April 2026 proposal using a post-balance-sheet token deposit and fresh term-sheet to reverse ₹700 L NPA downgrades.',
    sections: [
      {
        heading: 'Proposed Post-Year-End Evergreening (REJECT!)',
        paragraphs: [
          'Text: "Borrower *Aarya Textiles* offers a 1-day ₹15.00 L lien-free token deposit on 14 April 2026 plus a fresh draft restructuring term-sheet. Please withdraw the ₹700.00 L Sub-Standard downgrade and cancel the ₹141.00 L Stage 3 MOC."',
          'Audit Verdict: VOID & REJECTED! Under RBI IRAC norms, asset classification reflects objective position as on 31 March 2026 — temporary post-year-end token deposits and unexecuted term-sheets NEVER cure a distressed restructuring or 118-day out-of-order CC!',
        ],
      },
    ],
  },
  {
    id: 's4-ex-04',
    code: 'EX-04',
    title: 'Branch Manager Email — Demand Clean LFAR & Zero-MOC Before Appraisal',
    category: 'Independence / Appraisal Pressure',
    date: '2026-04-17',
    kind: 'email',
    subject: 'Urgent: Drop MOC & issue clean LFAR ahead of Regional Appraisal Cutoff!',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 4B: Direct pressure from the Branch Manager demanding withdrawal of the ₹143.00 L MOC, suppression of *Aarya*/*Sahyadri* NPAs, and omission of DEAF/inter-branch/cash exceptions ahead of regional performance appraisal bonuses.',
    summary:
      'Branch Manager email pressuring the statutory branch auditor to sign a clean LFAR with zero MOC.',
    thread: [
      {
        id: 's4-em-01',
        from: 'Branch Manager <bm.0418@deccanpragati.bank>',
        to: 'Engagement Partner Vikram Gokhale <ca.gokhale@auditfirm.in>',
        timestamp: '17 Apr 2026, 07:10 PM',
        body: [
          'CA Gokhale — our regional appraisal cutoff closes tomorrow noon! If you report a ₹143 L MOC, 11.76% GNPA, vault shortage, and DEAF/inter-branch flags in the LFAR, every officer in Shivaji Nagar loses their annual bonus and I face a show-cause notice.',
          'Please accept our 14 April token-deposit memo, drop the ₹700 L downgrade, and issue a clean LFAR & zero-MOC report tonight.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-05',
    code: 'EX-05',
    title: 'Final Deliverable Template — Modified Branch Report, MOC & LFAR',
    category: 'Deliverable Template',
    date: '2026-04-18',
    kind: 'document',
    issuer: 'HO Central Statutory Audit Desk — Pack #CSA-2026',
    referenceNo: 'DPB-TPL-S4',
    isKeyEvidence: true,
    evidenceRationale:
      'Specifies the mandatory final branch audit package submitted to Central Statutory Auditors / Head Office: (1) Modified Branch Statutory Audit Report (SA 705), (2) Signed Memorandum of Changes (₹143.00 L hit → ₹127.00 L profit; GNPA ₹1,000.00 L = 11.76%), (3) Completed Revised LFAR, and (4) DEAF / Ghosh-Jilani / Cash certificates.',
    summary:
      'Final branch audit deliverable checklist combining Modified Report, ₹143 L MOC, Revised LFAR, and statutory certificates.',
    sections: [
      {
        heading: 'Mandatory Final Deliverable Sections',
        paragraphs: [
          '• Modified Branch Statutory Audit Report (SA 705 / BR Act Sec. 29–30): Cite ₹143.00 L unadjusted MOC if branch refuses reversal (Draft Profit ₹270 L vs Adjusted ₹127 L; GNPA 3.53% vs 11.76%).',
          '• Signed Memorandum of Changes (MOC): Cash shortage ₹2.00 L, unrealised interest reversal ₹36.00 L (₹22 L + ₹14 L), and 15% Sub-Standard provision ₹105.00 L (₹67.50 L + ₹37.50 L).',
          '• Completed Revised LFAR + Statutory Certs.: Report 11 retention-limit breaches (max ₹294 L), ₹18.00 L overdue DEAF (Sec. 26A BR Act), ₹35.00 L stale inter-branch debits (> 6 mo), plus Ghosh/Jilani & Cash Verification certificates.',
        ],
      },
    ],
  },
  {
    id: 's4-ex-06',
    code: 'EX-06',
    title: 'Safe-Deposit Locker Annual Rent Renewal Batch (₹0.45 L — Clean)',
    category: 'Routine Clean Revenue',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'CBS Locker Module — Batch #LCK-0418-Q4',
    referenceNo: 'DPB-LCK-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: ₹0.45 L routine annual locker rent auto-debited from linked active savings accounts with signed locker agreements and GST accounted accurately.',
    summary: 'Clean immaterial locker-rent renewal batch excluded from MOC and LFAR exceptions.',
    sections: [
      {
        heading: 'Clean Immaterial Sample',
        paragraphs: [
          '45 small/medium lockers auto-renewed at ₹1,000 average annual rent = ₹0.45 L; GST remitted, active KYC & locker agreements intact. Zero exception.',
        ],
      },
    ],
  },
];
