import type { CaseExhibit } from '../types';

export const ENT_COOP_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Investments, Shares & Reserve Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'KKCS-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 1’s red flags (₹15 L debentures, ₹24 L Vice-Chair shares) and Stage 2’s adjusted ₹8.00 L Net Profit (down from ₹30.00 L!) directly into Stage 3’s verification of investments, share limits, 25% Statutory Reserve, and illegal 18% dividend.',
    summary:
      'Stage 1–2 summary carrying Adjusted Net Profit (₹8.00 L) into Stage 3 investment, share capital, and reserve checks.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed prior breaches: ₹32.00 L committee-linked loans (Chairman ₹18 L + family ₹14 L), 20.00% overdue ratio (₹52 L / ₹260 L), ₹16.00 L extra bad-debt provision, and ₹6.00 L unrealised overdue interest reversed.',
          'Adjusted Net Profit = ₹8.00 Lakhs (NOT ₹30.00 L!). Stage 3 tests: (1) ₹80.00 L Investment Portfolio (₹15 L Deccan Agro related-party link); (2) ₹100.00 L Share Ledger (Vice-Chair ₹24 L!); (3) 25% Statutory Reserve vs proposed 18% dividend!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Investment Portfolio Register — ₹15.00 L Unauthorized Related-Party Debentures',
    category: 'Investment Restrictions (Bye-Law 26)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A: While ₹65.00 L sits cleanly in permitted DCCB FDs & G-Secs, ₹15.00 L was placed in unlisted 11% corporate debentures of Deccan Agro Pvt. Ltd. — where the Chairman’s brother-in-law is a Director! Zero Registrar permission exists — direct violation of Bye-Law 26 & State Co-op Act permitted investment rules.',
    summary:
      'Complete ₹80.00 L investment portfolio segregating permitted DCCB/G-Sec holdings from unauthorized related-party debentures.',
    unitNote: 'Amounts in ₹ Lakhs at carrying value on 31 March 2026.',
    columns: [
      { key: 'instrument', label: 'Investment Instrument', type: 'text', align: 'left' },
      { key: 'approval', label: 'Statutory Status', type: 'text', align: 'left' },
      { key: 'note', label: 'Related-Party / Risk Check', type: 'text', align: 'left' },
      { key: 'amount', label: 'Carrying (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { instrument: 'Mysuru DCCB Fixed Deposits (6.8%–7.2%)', approval: 'Permitted (OK)', note: 'External certificate matched', amount: 45.0 },
      { instrument: 'State Development Loan (G-Secs)', approval: 'Permitted (OK)', note: 'Held in CSGL / gilt account', amount: 20.0 },
      { instrument: 'Deccan Agro Pvt. Ltd. (11% Unlisted NCD)', approval: 'UNAUTHORIZED!', note: 'Chairman’s brother-in-law is Director!', amount: 15.0 },
      { instrument: 'TOTAL INVESTMENT PORTFOLIO', approval: '₹65 L OK | ₹15 L Breach', note: 'Flag for exit & Special Report!', amount: 80.0 },
    ],
    footnote:
      'No Registrar approval on file. Carrying value remains ₹15.00 L pending Registrar exit order & recoverability assessment (zero silent write-off), and the related-party conflict must be escalated in the Special Report!',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Member Share Capital Ledger — Vice-Chairman Holds ₹24.00 L (24.00%!)',
    category: 'Share Capital Ceiling (Bye-Law 9)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Vice-Chairman Smt. Meera Kulkarni holds ₹24.00 L out of ₹100.00 L total paid-up share capital = 24.00%, exceeding Bye-Law 9’s 20% ceiling (₹20.00 L) by ₹4.00 Lakhs!',
    summary:
      'Shareholding concentration schedule exposing Vice-Chairman’s ₹4.00 L breach over the 20% individual ceiling.',
    unitNote: 'Amounts in ₹ Lakhs. Paid-Up Share Capital Total = ₹100.00 Lakhs.',
    columns: [
      { key: 'holder', label: 'Member / Category', type: 'text', align: 'left' },
      { key: 'shares', label: 'Shareholding (₹ L)', type: 'currency', align: 'right' },
      { key: 'pct', label: '% of Total', type: 'text', align: 'left' },
      { key: 'status', label: '20% Cap Status', type: 'text', align: 'left' },
    ],
    rows: [
      { holder: 'Smt. Meera Kulkarni (Vice-Chairman)', shares: 24.0, pct: '24.00%', status: 'BREACH! ₹4.00 L OVER cap!' },
      { holder: 'Shri Raghavendra Rao (Chairman)', shares: 8.0, pct: '8.00%', status: 'Within 20% cap' },
      { holder: 'Other 640 Ordinary Members', shares: 68.0, pct: '68.00%', status: 'All individually ≤ ₹2.00 L' },
      { holder: 'TOTAL PAID-UP SHARE CAPITAL', shares: 100.0, pct: '100.00%', status: 'Max Individual = ₹20.00 L' },
    ],
    footnote:
      'Excess Holding = ₹24.00 L − ₹20.00 L = ₹4.00 Lakhs! Must be refunded/transferred down to ≤ ₹20.00 L (and note: check lower fixed statutory rupee limit applicable under State Act!).',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Secretary’s Proposed Profit Appropriation — 18% Dividend & Zero Reserve!',
    category: 'Statutory Reserve & Dividend Compliance',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'Society Secretary — Draft AGM Appropriation Note',
    referenceNo: 'KKCS-APP-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3C: Management proposes paying an 18% dividend (₹18.00 L on ₹100 L share capital) out of illusory ₹30.00 L Draft Profit while transferring ₹0 to the Statutory Reserve Fund! Using Stage 2’s Adjusted Net Profit (₹8.00 L), mandatory 25% Reserve Fund transfer = ₹2.00 L (Reserve: ₹40.00 → ₹42.00 L), leaving max ₹6.00 L unappropriated surplus (6.00% max before any statutory dividend cap)!',
    summary:
      'Draft AGM appropriation proposal omitting mandatory 25% Statutory Reserve and declaring an unlawful 18% dividend.',
    sections: [
      {
        heading: 'Proposed vs Lawful Appropriation (₹ Lakhs)',
        paragraphs: [
          '• Secretary’s Draft Proposal: Draft Profit ₹30.00 L → Reserve Transfer ₹0.00 L ("Reserve already ₹40 L!") → Proposed 18% Dividend = ₹18.00 L.',
          '• Statutory / Lawful Position: Adjusted Net Profit (Stage 2) = ₹8.00 L → LESS Mandatory 25% Statutory Reserve Fund = ₹2.00 L (Reserve rises ₹40.00 → ₹42.00 L!) → Remaining Distributable / Unappropriated Profit = ₹6.00 L (max 6.00% — subject to State Act dividend ceiling!).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'State Co-op Act Reference — Investments, Share Caps & Reserve Fund',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Co-operative Audit Technical Desk',
    referenceNo: 'COOP-S3-REF-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides statutory authority confirming that: (1) Reserve Fund transfers (25%) are mandatory every profitable year regardless of opening reserve balance; (2) unlisted private corporate debentures are barred without Registrar approval; and (3) shareholding caps prevent office-bearer capture.',
    summary:
      'Legal reference covering mandatory annual 25% Reserve transfers, investment restrictions, and individual share ceilings.',
    sections: [
      {
        heading: 'Mandatory Statutory Limits',
        paragraphs: [
          '• Statutory Reserve Fund: At least 25% of EVERY year’s Net Profit MUST be carried to Reserve Fund before any dividend — a large opening balance does NOT waive the annual transfer.',
          '• Investments: Funds may NOT be invested in private companies connected to committee members without prior Registrar sanction.',
          '• Share Cap & Dividend: Individual holding cannot exceed 20% (or lower State rupee ceiling); dividend cannot exceed net distributable surplus or State Act max % (often 15%).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Sample Ordinary Member Passbook — Smt. Lakshmi Devi (₹0.25 L Shares)',
    category: 'Valid Share Ledger Sample',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'Share Registration Desk — Vouched Sample',
    referenceNo: 'KKCS-SH-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ordinary member holding ₹0.25 L shares (0.25%) with properly signed share certificate and DCCB deposit receipt.',
    summary: 'Clean sample passbook confirming routine share allotment within statutory ceilings.',
    sections: [
      {
        heading: 'Clean Member Holding',
        paragraphs: [
          'Smt. Lakshmi Devi holds 250 shares of ₹100 each (₹0.25 Lakhs = 0.25% of capital), paid via DCCB cheque.',
        ],
      },
    ],
  },
];
