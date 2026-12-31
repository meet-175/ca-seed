import type { CaseExhibit } from '../types';

export const ENT_MSCS_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Investments & Sec. 63 Reserves',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'SIMS-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Links Stage 1’s ₹25.00 L Vindhya Infra equity flag and Stage 2’s Adjusted Net Profit (₹20.00 L, down from ₹40.00 L!) directly into Stage 3’s Sec. 64 investment compliance and Sec. 63 mandatory Reserve/Education Fund checks.',
    summary:
      'Stage 1–2 bridge setting exact ₹20.00 L profit basis for Sec. 63 appropriations and ₹140.00 L investment portfolio review.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed prior findings: missing Sec. 70 Central Registrar panel ref; ₹28.00 L book-entry-only JVs (JV-904 ₹18 L evergreening + JV-912 ₹10 L fake interest); Adjusted Net Profit = ₹20.00 Lakhs (Clearing → ₹14.00 L; Provisions → ₹60.00 L).',
          'Stage 3 scope: (1) Verify ₹140.00 L Investments under Sec. 64 (incl. ₹25.00 L Vindhya Infra private equity!); (2) Calculate Sec. 63 Reserve (25%) & Co-op Education Fund (1%) on Adjusted ₹20.00 L profit!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Investment Portfolio Register (₹140.00 L) — ₹25.00 L Sec. 64 Breach!',
    category: 'Investment Restrictions (Sec. 64)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A: While ₹115.00 L sits cleanly in permitted State Co-op Bank FDs (₹80 L) and G-Secs (₹35 L), ₹25.00 L was placed in unlisted equity shares of Vindhya Infra Developers Ltd. — a private company with ZERO Central Registrar sanction, breaching MSCS Act Sec. 64!',
    summary:
      'Complete ₹140.00 L investment portfolio isolating ₹25.00 L unauthorized unlisted private equity shares.',
    unitNote: 'Amounts in ₹ Lakhs at carrying value on 31 March 2026.',
    columns: [
      { key: 'instrument', label: 'Investment Holding', type: 'text', align: 'left' },
      { key: 'status', label: 'Sec. 64 Status', type: 'text', align: 'left' },
      { key: 'proof', label: 'Audit Proof / Finding', type: 'text', align: 'left' },
      { key: 'amount', label: 'Carrying (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { instrument: 'State Co-op Bank Term Deposits (FDs)', status: 'Permitted (OK)', proof: 'External bank certificates verified', amount: 80.0 },
      { instrument: 'Central & State Govt. Securities (G-Secs)', status: 'Permitted (OK)', proof: 'CSGL / gilt holding statement matched', amount: 35.0 },
      { instrument: 'Vindhya Infra Developers Ltd. (Unlisted Equity)', status: 'UNAUTHORIZED!', proof: 'Private company — zero Central Registrar sanction!', amount: 25.0 },
      { instrument: 'TOTAL INVESTMENT PORTFOLIO', status: '₹115 L OK | ₹25 L Breach', proof: 'Flag for exit & Central Registrar report!', amount: 140.0 },
    ],
    footnote:
      'Combined Book-Entry (₹28.00 L) + Unauthorized Sec. 64 Investment (₹25.00 L) = ₹53.00 Lakhs reportable exposure! Carrying value stays ₹25.00 L pending Registrar exit directive & impairment assessment.',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Draft Profit Appropriation Note — Zero Reserve & Education Fund!',
    category: 'Statutory Reserves (Sec. 63)',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'Chief Accountant — Draft Appropriation Schedule',
    referenceNo: 'SIMS-APP-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Management skipped BOTH the mandatory 25% Statutory Reserve Fund transfer AND the 1% Co-op Education Fund contribution (NCUI), claiming "₹80.00 L opening Reserve is already enough!" On Stage 2’s Adjusted ₹20.00 L profit, Sec. 63 mandates ₹5.00 L Reserve + ₹0.20 L Education Fund = ₹5.20 L (leaving ₹14.80 L Unappropriated Surplus!).',
    summary:
      'Draft appropriation omitting both 25% Statutory Reserve and 1% Co-operative Education Fund transfers.',
    sections: [
      {
        heading: 'Proposed vs Lawful Sec. 63 Appropriation (₹ Lakhs)',
        paragraphs: [
          '• Management Draft: Draft Profit ₹40.00 L → Reserve Fund ₹0.00 L → Co-op Education Fund ₹0.00 L → Entire ₹40.00 L kept free for proposed patronage bonus & dividend.',
          '• Lawful Sec. 63 Position: Adjusted Net Profit (Stage 2) = ₹20.00 L → LESS Mandatory 25% Reserve Fund = ₹5.00 L (Reserve: ₹80.00 → ₹85.00 L!) → LESS 1% Co-op Education Fund (NCUI) = ₹0.20 L → Unappropriated Surplus Remaining = ₹14.80 Lakhs!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Board Conflict Disclosure Memo — Vindhya Infra Promoter Link',
    category: 'Related-Party Conflict',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — MCA / Company Master Data Check',
    referenceNo: 'SIMS-RP-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Independent MCA check reveals a sitting Board Director’s spouse owns 35% of Vindhya Infra Developers Ltd. — turning the ₹25.00 L Sec. 64 breach into a concealed related-party conflict (SA 550)!',
    summary:
      'Independent registry search tying Vindhya Infra Developers Ltd. to a sitting Board Director’s spouse.',
    sections: [
      {
        heading: 'SA 550 Conflict Check Result',
        paragraphs: [
          'MCA shareholding extract shows Smt. Sunita Patil (spouse of Vice-Chairman Shri Rajesh Patil) holds 35% equity in Vindhya Infra Developers Ltd. — NOT disclosed in the 19 Dec 2025 Board Minutes!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'MSCS Act Sec. 63 & Sec. 64 Reference — Reserves & Investments',
    category: 'Legal Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'ICAI Multi-State Co-operative Technical Desk',
    referenceNo: 'MSCS-S63-64-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Authoritative reference confirming mandatory annual 25% Reserve + 1% Co-op Education Fund transfers (plus checking post-2023 CRRDF levy where applicable) and strict Sec. 64 investment boundaries.',
    summary:
      'Statutory reference for Sec. 63 net-profit appropriations and Sec. 64 permitted investment channels.',
    sections: [
      {
        heading: 'Sec. 63 & Sec. 64 Key Rules',
        paragraphs: [
          '• Sec. 63 (Disposal of Net Profits): Transfer at least 25% of Net Profits to Reserve Fund + 1% to Co-operative Education Fund (NCUI) annually BEFORE dividend/bonus (note: check CRRDF contribution applicability on surplus/turnover for sick-society rehabilitation post-2023!).',
          '• Sec. 64 (Investments): Permitted ONLY in Co-op/DCCB Banks, Post Office Savings, Trustee Securities, Govt. Securities, or approved shares/securities of other co-op societies — unlisted private company equity is PROHIBITED without sanction.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'State Co-op Bank Fixed Deposit Renewal Receipt (₹20.00 Lakhs)',
    category: 'Valid Investment Sample',
    date: '2026-01-10',
    kind: 'document',
    issuer: 'Maharashtra State Co-op Bank — FD Receipt',
    referenceNo: 'SIMS-FD-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean comparator: ₹20.00 L FD renewed at 7.1% p.a. with a notified State Co-operative Bank (inside ₹80.00 L permitted FDs) — 100% Sec. 64 compliant.',
    summary: 'Clean term deposit renewal certificate from a permitted State Co-operative Bank.',
    sections: [
      {
        heading: 'Clean Permitted Investment',
        paragraphs: ['FD Receipt #MSCB-44812 verified directly against bank confirmation; Sec. 64 compliant.'],
      },
    ],
  },
];
