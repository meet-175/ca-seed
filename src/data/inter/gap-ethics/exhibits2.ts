import type { CaseExhibit } from '../types';

export const GAP_ETHICS_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: Partner Rebuttals on Car Loan, WhatsApp, Certs, Internal Audit & Liquidator',
    category: 'Partner Correspondence',
    date: '2026-05-03',
    kind: 'email',
    subject: 'RE: Draft Ethics Review Observations — Partner Responses (SIT-01, 02, 03, 06, 07)',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures BOTH partner pushbacks: (1) Engagement Partner Rohan Kulkarni defending his ₹6.50 L market-rate Kaveri FinServe car loan (SIT-06) and unconfirmed WhatsApp for Malwa Forge (SIT-03); and (2) Engagement Partner Tarun Mehta defending Suryavanshi Exports’ CFO Excel reliance (SIT-07), Vindhya Ceramics’ dual engagement letters (SIT-02), and arguing about his Sahyadri Plastics Liquidator percentage fee (SIT-01).',
    summary:
      'Formal reply from Managing Partner Engagement Partner Rohan Kulkarni and Partner Engagement Partner Tarun Mehta contesting preliminary reviewer findings.',
    thread: [
      {
        id: 'em-01',
        from: 'Engagement Partner Rohan Kulkarni <rohan.kulkarni@kulkarniverma.example>',
        to: 'Peer Reviewer <review.desk@icai-panel.example>',
        timestamp: '03 May 2026 · 09:30 AM',
        body: [
          'Dear Reviewer,',
          'Two observations on my files should be dropped immediately: First, my ₹6.50 Lakhs vehicle loan from NBFC client Kaveri FinServe (SIT-06) is at full 9.25% market interest with zero default—so independence is unaffected. Second, for Malwa Forge (SIT-03), Sneha phoned CA Joshi and sent a quick WhatsApp message; oral outreach plus WhatsApp satisfies Clause (8).',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Tarun Mehta <tarun.mehta@kulkarniverma.example>',
        to: 'Peer Reviewer <review.desk@icai-panel.example>',
        cc: 'Engagement Partner Rohan Kulkarni <rohan.kulkarni@kulkarniverma.example>',
        timestamp: '03 May 2026 · 10:15 AM',
        body: [
          'Likewise, for Suryavanshi Exports (SIT-07), relying on a signed CFO Excel sheet isn’t gross negligence because management takes primary responsibility; and for Vindhya Ceramics (SIT-02), our Internal Audit and Statutory Audit have separate engagement letters and separate staff teams! Also, why are you questioning my ₹3.00 L Sahyadri Plastics Liquidator fee (SIT-01)? Wait—check Regulation 192 before charging that one!',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'CA Act 1949 Schedules I & II, Reg. 192 & Disciplinary Consequences Guide',
    category: 'Ethical Standards Reference',
    date: '2026-04-20',
    kind: 'document',
    issuer: 'Peer Review Ethics Reference Desk',
    referenceNo: 'ICAI-ETH-REF-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory rules for every situation: Reg. 192 Proviso liquidator fee exemption, Sec. 144 Internal Audit prohibition, Clause (8) positive proof of written delivery, Pull-Model website rules vs prohibited client logos/superlatives (Clauses 6/7), ₹5.00 L 2026 indebtedness limit, Second Sch. Pt I Clauses (2) & (7) gross negligence, 40% fee-dependence cap, and Schedule I (Board of Discipline) vs Schedule II (Disciplinary Committee) consequences.',
    summary:
      'Condensed reference matrix covering First & Second Schedule misconduct clauses, exemptions, and disciplinary forums.',
    sections: [
      {
        heading: '1. First Schedule (Board of Discipline) vs Second Schedule (Disciplinary Committee)',
        paragraphs: [
          'First Schedule, Part I Clauses (6), (7), (8), (10): Heard by Board of Discipline — reprimand, removal from Register up to 3 months, or fine up to ₹1,00,000. Clause (6) bars unsolicited solicitation; Clause (7) bars advertising/superlatives/client logos outside permitted ICAI Website Pull-Model Guidelines; Clause (8) requires written communication with outgoing auditor with positive evidence of delivery (RPAD / acknowledged mode); Clause (10) bars percentage/contingent fees EXCEPT Reg. 192 Proviso (Receiver/Liquidator % of assets realised, Co-op audit, Direct Tax Valuer).',
          'Second Schedule, Part I Clauses (2) & (7) & Part II Clause (1): Heard by Disciplinary Committee — reprimand, permanent or specified-period removal from Register, or fine up to ₹5,00,000. Part I Cl. (2) bars certifying statements without examination; Part I Cl. (7) penalises gross negligence; Part II Cl. (1) penalises contravention of Act/Regulations/Council Guidelines—covering Sec. 144 prohibited Internal Audit, >₹5.00 L partner indebtedness to an audit client (even at market rates), and Chapter IX 40% single-group fee dependence.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Annual ICAI CPE Credits & Technical Library Compliance Register',
    category: 'Routine Practice Admin',
    date: '2026-04-12',
    kind: 'document',
    issuer: 'Administration Desk — M/s Kulkarni, Verma & Co.',
    referenceNo: 'KVC-CPE-2026-07',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: confirms all 3 partners exceeded mandatory structured & unstructured CPE hours for calendar year 2025 with zero compliance or ethical issues.',
    summary:
      'Partner CPE hour summary submitted with annual peer review questionnaire.',
    sections: [
      {
        heading: '1. Verified Partner CPE Compliance',
        paragraphs: [
          'Engagement Partner Rohan Kulkarni (42 hrs), Engagement Partner Sneha Verma (44 hrs), and Engagement Partner Tarun Mehta (40 hrs) all exceeded ICAI annual CPE credit requirements on time. Zero disciplinary exceptions.',
        ],
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Pune Office Stationery & Audit Software Renewal Voucher (₹0.45 Lakhs)',
    category: 'Routine Expense Voucher',
    date: '2026-04-14',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents ₹0.45 L routine office stationery and tax-filing software licence renewal paid to unrelated vendors with zero ethical relevance.',
    summary:
      'Summary of routine administrative vendor bills sampled during general ledger vouching.',
    unitNote: 'Amounts in ₹ Lakhs. Paid to unrelated non-client vendors.',
    columns: [
      { key: 'vendor', label: 'Vendor & Description', type: 'text', align: 'left' },
      { key: 'amountLakhs', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Review Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        vendor: 'Deccan Infotech & Stationery Supplies (Unrelated Vendors)',
        amountLakhs: 0.45,
        status: '100% vouched; unrelated suppliers; zero ethical or independence implication.',
      },
    ],
  },
];
