import type { CaseExhibit } from '../types';

export const ENT_BANK_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — *Aarya* & *Sahyadri* Files',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-08',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'DPB-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 1’s margin-note clue and Stage 2’s ₹2.00 L vault shortage MOC (running profit ₹268.00 L) straight into Stage 3’s IRAC examination of *Aarya Textiles LLP* (₹450 L restructured) and *Sahyadri Cold Chain* (₹250 L CC).',
    summary:
      'Stage 1–2 bridge launching Stage 3 NPA classification, interest reversal, and provisioning tests.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Running Branch Profit (pre-S3) = ₹268.00 L. Draft Flagged NPAs = ₹300.00 L (Gross Advances ₹8,500.00 L; Draft GNPA 3.53%).',
          'Stage 3 inspects full loan files & CBS statements for *Aarya Textiles LLP* (₹450.00 L) and *Sahyadri Cold Chain* (₹250.00 L)!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: '*Aarya Textiles LLP* (₹450.00 L) — Restructured Aug 2025 Yet Kept "Standard"!',
    category: 'Restructured Account (Core Twist)',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'Credit Restructuring File #TL-450-AUG25',
    referenceNo: 'DPB-TL-450',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A (CORE TWIST — Restructured Account Kept Standard!): On 18 August 2025, *Aarya Textiles LLP* (₹450.00 L secured term loan) received a 3-year tenor extension + funded ₹22.00 L unpaid interest due to financial distress — yet CBS retained it as "Standard" with zero downgrade! Under RBI IRAC, it MUST immediately downgrade to Sub-Standard NPA, reverse ₹22.00 L unrealised interest, and attract 15% secured provision (₹67.50 L)!',
    summary:
      'Sanction modification file proving ₹450.00 L *Aarya Textiles* underwent distressed restructuring without mandatory NPA downgrade.',
    sections: [
      {
        heading: 'Restructuring Terms — 18 August 2025 (Secured Term Loan: ₹450.00 L)',
        paragraphs: [
          'Borrower suffered cash-flow default (82 DPD in Aug 2025). Branch executed restructuring deed: (a) Extended repayment tenor by 36 months; (b) Capitalised/funded ₹22.00 L overdue interest (still accrued inside Branch Interest Earned ₹860 L!); (c) Left CBS asset tag manually marked "STANDARD"!',
          'IRAC Verdict: Immediate downgrade to SUB-STANDARD NPA (+₹450.00 L)! Reverse unrealised interest ₹22.00 L + 15% Secured Sub-Standard Provision = ₹67.50 L!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: '*Sahyadri Cold Chain* (₹250.00 L CC) — 118 Days Out-of-Order + ₹5 L Circular Credit!',
    category: 'Out-of-Order CC (NPA Divergence)',
    date: '2026-04-09',
    kind: 'document',
    issuer: 'CBS Statement & Stock Audit #CC-250',
    referenceNo: 'DPB-CC-250',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: *Sahyadri Cold Chain* (₹250.00 L secured Cash Credit) had ZERO organic credits for 118 consecutive days (>90 DPD!) and Drawing Power fell below outstanding balance. A solitary ₹5.00 L credit on 31 March came from a sister entity (circular window-dressing!) — insufficient to cover ₹14.00 L accrued interest! Downgrade to Sub-Standard (+₹250 L), reverse ₹14.00 L interest, and book 15% provision (₹37.50 L)!',
    summary:
      'CC statement proving 118-day out-of-order status masked by a ₹5.00 L 31 March circular transfer.',
    sections: [
      {
        heading: 'Account Conduct Analysis (Secured CC: ₹250.00 L)',
        paragraphs: [
          'Balance = ₹250.00 L vs revised Drawing Power ₹198.00 L (overdue stock statement!). Last 118 days: ZERO customer receipts; solitary ₹5.00 L transfer on 31 March 2026 originated from a director’s sister company — insufficient to cover ₹14.00 L interest accrued in Q3–Q4!',
          'IRAC Verdict: OUT OF ORDER → SUB-STANDARD NPA (+₹250.00 L)! Reverse unrealised interest ₹14.00 L + 15% Secured Sub-Standard Provision = ₹37.50 L!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Revised NPA & Provisioning Summary — ₹1,000.00 L GNPA (11.76%)!',
    category: 'Consolidated IRAC Summary',
    date: '2026-04-10',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Synthesizes Stage 3’s complete NPA divergence: ₹300 L (existing) + ₹450 L (*Aarya*) + ₹250 L (*Sahyadri*) = ₹1,000.00 L Revised Gross NPAs (11.76% vs 3.53% Draft!), ₹36.00 L total interest reversal (₹22 + ₹14), and ₹105.00 L total additional 15% provision (₹67.50 + ₹37.50)!',
    summary:
      'Complete NPA downgrade, interest reversal, and 15% Sub-Standard provision summary.',
    unitNote: 'Amounts in ₹ Lakhs (FY 2025–26; Gross Advances Base = ₹8,500.00 L).',
    columns: [
      { key: 'acct', label: 'Borrower Account', type: 'text', align: 'left' },
      { key: 'status', label: 'Revised Class', type: 'text', align: 'left' },
      { key: 'bal', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
      { key: 'intRev', label: 'Int. Rev (₹ L)', type: 'currency', align: 'right' },
      { key: 'prov', label: 'Addl. 15% Prov. (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { acct: 'Existing Flagged NPAs (Draft)', status: 'Sub-Std / Doubtful', bal: 300.0, intRev: 0.0, prov: 0.0 },
      { acct: 'Aarya Textiles LLP (Restructured!)', status: 'Sub-Standard (New)', bal: 450.0, intRev: 22.0, prov: 67.5 },
      { acct: 'Sahyadri Cold Chain (118d CC!)', status: 'Sub-Standard (New)', bal: 250.0, intRev: 14.0, prov: 37.5 },
      { acct: 'TOTAL REVISED GROSS NPAs', status: 'GNPA: 11.76%!', bal: 1000.0, intRev: 36.0, prov: 105.0 },
    ],
    footnote:
      'MOC Impact from Stage 3 = ₹36.00 L (Interest Reversal) + ₹105.00 L (15% Sub-Standard Provision) = ₹141.00 L! Combined with Stage 2 ₹2.00 L cash shortage = ₹143.00 L Total MOC Profit Cut (₹270 − ₹143 = ₹127.00 L Adjusted Profit)!',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'RBI IRAC — Restructuring, Out-of-Order CC & Provision Rates',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'Audit Firm — RBI IRAC Technical Desk',
    referenceNo: 'RBI-IRAC-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms (1) distressed restructuring triggers immediate Sub-Standard downgrade unless explicitly exempted; (2) CC out-of-order rules reject circular token credits; (3) unrealised interest must be reversed; and (4) 15% secured Sub-Standard provision.',
    summary:
      'Reference extract covering RBI restructuring downgrades, CC out-of-order tests, and 15% provisioning.',
    sections: [
      {
        heading: 'Core IRAC Provisions',
        paragraphs: [
          '• Restructuring: Extension of tenor or funding of unpaid interest due to borrower stress = immediate downgrade to Sub-Standard (zero asset-classification upgrade until satisfactory performance period).',
          '• CC Out-of-Order: Balance continuously > limit/DP OR zero/insufficient credits over 90 days to cover interest debited.',
          '• Sub-Standard Provision: 15% on secured portion (25% unsecured).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Staff Housing Loan — Zero-DPD Performing Account (₹28.00 L — Verified)',
    category: 'Valid Performing Advance',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'CBS Loan File #HL-280',
    referenceNo: 'DPB-HL-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹28.00 L fully secured housing loan with equitable mortgage registered, zero DPD, and automatic salary-debit EMI recovery.',
    summary: 'Clean performing housing loan verified with mortgage title deeds and zero DPD.',
    sections: [
      {
        heading: 'Clean Standard Advance',
        paragraphs: ['Balance ₹28.00 L; 0 DPD, equitable mortgage & CERSAI registered, automatic salary EMI debit intact.'],
      },
    ],
  },
];
