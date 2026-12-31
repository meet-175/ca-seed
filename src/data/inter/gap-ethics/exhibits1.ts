import type { CaseExhibit } from '../types';

export const GAP_ETHICS_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'FY 2025–26 Practice Fee Ledger — M/s Kulkarni, Verma & Co. (₹160.00 Lakhs)',
    category: 'Practice Billing Ledger',
    date: '2026-04-28',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes total firm revenue (₹160.00 L) and pairs with EX-03 to prove BOTH halves of the hidden twist: SIT-01 (Sahyadri ₹3.00 L) is labelled "1.5% Contingent Fee" (looks illegal, yet EX-03 proves permitted Liquidator appointment), while SIT-02 (Vindhya ₹9 L + ₹6 L "Process Review") looks normal (yet EX-03 proves illegal Internal Audit during Statutory Audit); also proves 45.00% fee concentration on Konkan Infra Group (SIT-08) and ₹116.00 L total tainted fees.',
    summary:
      'Client-wise annual billing register for M/s Kulkarni, Verma & Co. submitted for Practice Quality & Ethics Review.',
    unitNote: 'Amounts in ₹ Lakhs. Total FY 2025–26 Practice Gross Fees = ₹160.00 Lakhs.',
    columns: [
      { key: 'sitCode', label: 'Ref', type: 'text', align: 'left' },
      { key: 'clientName', label: 'Client & Ledger Description', type: 'text', align: 'left', filterable: true },
      { key: 'partner', label: 'Signing Partner', type: 'text', align: 'left' },
      { key: 'feeLakhs', label: 'Billed Fee (₹ L)', type: 'currency', align: 'right' },
      { key: 'ledgerNote', label: 'Billing Basis / File Remark', type: 'text', align: 'left' },
    ],
    rows: [
      {
        sitCode: 'SIT-01',
        clientName: 'Sahyadri Plastics Pvt. Ltd. — 1.5% Contingent Liquidation Billing',
        partner: 'Engagement Partner Tarun Mehta',
        feeLakhs: 3.0,
        ledgerNote: '1.50% × ₹200.00 L asset proceeds (Verify exact role in EX-03 EL-SP-LIQ)',
      },
      {
        sitCode: 'SIT-02',
        clientName: 'Vindhya Ceramics Ltd. — Statutory Audit (₹9 L) & Process Review (₹6 L)',
        partner: 'Engagement Partner Tarun Mehta',
        feeLakhs: 15.0,
        ledgerNote: 'Billed under two separate contracts (Inspect EX-03 EL-VC-AUD & EL-VC-IA)',
      },
      {
        sitCode: 'SIT-03',
        clientName: 'Malwa Forge Ltd. — Initial Statutory Audit',
        partner: 'Engagement Partner Sneha Verma',
        feeLakhs: 8.0,
        ledgerNote: 'Replaced outgoing auditor M/s Joshi & Co. (Check EX-02 email/WhatsApp log)',
      },
      {
        sitCode: 'SIT-04',
        clientName: 'Narmada Agro Processing Pvt. Ltd. — Statutory Audit',
        partner: 'Engagement Partner Sneha Verma',
        feeLakhs: 6.0,
        ledgerNote: 'Client approached after viewing firm Pull-Model website (EX-04 Sec 1)',
      },
      {
        sitCode: 'SIT-05',
        clientName: 'Tejas Logistics Ltd. — Tax & Compliance Audit',
        partner: 'Engagement Partner Tarun Mehta',
        feeLakhs: 5.0,
        ledgerNote: 'Won via unsolicited pitch brochure & Press Page banner ad (EX-04 Sec 2)',
      },
      {
        sitCode: 'SIT-06',
        clientName: 'Kaveri FinServe Ltd. (NBFC) — Statutory Audit',
        partner: 'Engagement Partner Rohan Kulkarni',
        feeLakhs: 12.0,
        ledgerNote: 'Engagement Partner holds ₹6.50 L personal car loan from client (EX-02)',
      },
      {
        sitCode: 'SIT-07',
        clientName: 'Suryavanshi Exports Pvt. Ltd. — Turnover & Net Worth Certificate',
        partner: 'Engagement Partner Tarun Mehta',
        feeLakhs: 4.0,
        ledgerNote: 'Issued ₹84.00 Cr bank certificate (Check EX-02 working paper admission)',
      },
      {
        sitCode: 'SIT-08',
        clientName: 'Konkan Infra Holdings Group (Audit ₹14 L + Tax ₹4 L + Advisory ₹54 L)',
        partner: 'Engagement Partner Rohan Kulkarni',
        feeLakhs: 72.0,
        ledgerNote: 'Single group billing = 45.00% of total ₹160.00 L practice revenue',
      },
      {
        sitCode: 'CLEAN',
        clientName: 'Routine Clean SME Retainers (14 Unrelated Micro-Clients)',
        partner: 'All Partners',
        feeLakhs: 35.0,
        ledgerNote: 'Standard fixed-fee tax/audit retainers; 0 ethical flags',
      },
    ],
    footnote:
      'Total Reconciled Firm Fees: 3.00 + 15.00 + 8.00 + 6.00 + 5.00 + 12.00 + 4.00 + 72.00 + 35.00 = ₹160.00 Lakhs.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Partner Emails, Loan Advice & Certification Correspondence (SIT-03, 05, 06, 07)',
    category: 'Internal Partner Correspondence',
    date: '2026-04-30',
    kind: 'email',
    subject: 'Practice Review File Evidence — Onboarding, Client Loan & Bank Certificate',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents factual breaches across 4 situations: SIT-03 (unacknowledged WhatsApp message to outgoing auditor Joshi & Co.), SIT-05 (unsolicited cold pitch email to non-client Tejas Logistics), SIT-06 (CA Kulkarni ₹6.50 L personal car loan from NBFC audit client Kaveri FinServe), and SIT-07 (CA Mehta admitting zero book verification on Suryavanshi Exports ₹84.00 Cr certificate).',
    summary:
      'Compiled internal email and messaging extracts pulled from firm archive during practice quality inspection.',
    thread: [
      {
        id: 'em-01',
        from: 'Engagement Partner Sneha Verma <sneha.verma@kulkarniverma.example>',
        to: 'Audit Desk <desk@kulkarniverma.example>',
        timestamp: '10 Aug 2025 · 04:15 PM',
        body: [
          '[SIT-03 — Malwa Forge Ltd.] I phoned CA Joshi once (no answer) and dropped a quick WhatsApp message on a generic firm number without waiting for delivery confirmation or RPAD receipt. Go ahead and file ADT-1 and sign Engagement Letter EL-MF-AUD today.',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Tarun Mehta <tarun.mehta@kulkarniverma.example>',
        to: 'Finance Director, Tejas Logistics Ltd. <bd@tejaslogistics.example>',
        timestamp: '18 Sep 2025 · 11:05 AM',
        body: [
          '[SIT-05 — Unsolicited Pitch] Dear Sir, We have never interacted before, but seeing your fleet expansion, we attach our firm’s glossy capability brochure showing our "India’s No. 1 Assurance & Guaranteed Tax-Refund" track record and full client list.',
        ],
      },
      {
        id: 'em-03',
        from: 'Retail Lending Desk, Kaveri FinServe Ltd. <loans@kaverifin.example>',
        to: 'Engagement Partner Rohan Kulkarni <rohan.kulkarni@kulkarniverma.example>',
        timestamp: '04 Nov 2025 · 02:20 PM',
        body: [
          '[SIT-06 — Personal Loan Advice] Sanction Reference KFL-AUTO-882: Disbursed ₹6.50 Lakhs personal vehicle loan at 9.25% standard EMI terms. Note: M/s Kulkarni, Verma & Co. remains our active statutory auditor for FY 2025–26 (₹12.00 L audit fee).',
        ],
      },
      {
        id: 'em-04',
        from: 'Engagement Partner Tarun Mehta <tarun.mehta@kulkarniverma.example>',
        to: 'Article Assistant <articles@kulkarniverma.example>',
        timestamp: '19 Jan 2026 · 05:50 PM',
        body: [
          '[SIT-07 — Suryavanshi Exports Certificate] The CFO WhatsApped an unverified 3-line Excel summary showing ₹84.00 Cr export turnover and net worth for bank submission. No need to inspect GST returns, shipping bills, or the general ledger—I have signed the Word certificate as submitted to meet their 6 PM cutoff.',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Client Engagement Letters File (EL-SP-LIQ, EL-VC-AUD/IA, EL-MF-AUD, EL-KI-ALL)',
    category: 'Engagement Contracts',
    date: '2026-04-29',
    kind: 'document',
    issuer: 'Client Acceptance Registry — M/s Kulkarni, Verma & Co.',
    referenceNo: 'KVC-EL-PACK-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the hidden twist alongside EX-01: EL-SP-LIQ reveals SIT-01 is a statutory Voluntary Liquidator mandate (1.50% × ₹200 L = ₹3.00 L, permitted under Reg. 192 Proviso), whereas EL-VC-IA reveals SIT-02’s "Process Review" is actually full Internal Audit for statutory audit client Vindhya Ceramics Ltd. (prohibited under Sec. 144).',
    summary:
      'Key clauses extracted from four signed FY 2025–26 engagement letters held in the central firm binder.',
    sections: [
      {
        heading: '1. EL-SP-LIQ — Sahyadri Plastics Pvt. Ltd. (SIT-01)',
        paragraphs: [
          'Appointment Role: Voluntary Liquidator appointed by shareholder resolution (NOT statutory auditor; firm holds zero audit/attestation role). Compensation Clause: "Liquidator’s remuneration shall be 1.50% of gross liquidation proceeds realised" (₹200.00 Lakhs realised → ₹3.00 Lakhs fee).',
        ],
      },
      {
        heading: '2. EL-VC-AUD & EL-VC-IA — Vindhya Ceramics Ltd. (SIT-02)',
        paragraphs: [
          'Contract 1 (EL-VC-AUD): Statutory Audit under Companies Act, 2013 for FY 2025–26 (Fee: ₹9.00 Lakhs).',
          'Contract 2 (EL-VC-IA — billed in EX-01 as "Process Review"): Continuous quarterly Internal Audit of procurement, inventory & payroll under Sec. 138 executed concurrently by M/s Kulkarni, Verma & Co. (Fee: ₹6.00 Lakhs).',
        ],
      },
      {
        heading: '3. EL-MF-AUD (Malwa Forge — SIT-03) & EL-KI-ALL (Konkan Infra — SIT-08)',
        paragraphs: [
          'EL-MF-AUD: Statutory audit accepted (₹8.00 L) despite outgoing auditor Joshi & Co. having zero confirmed receipt of written Clause (8) communication.',
          'EL-KI-ALL: Combined Statutory Audit (₹14 L), Tax Audit (₹4 L), and M&A Valuation/Advisory (₹54 L) aggregating ₹72.00 Lakhs from Konkan Infra Holdings Group (45.00% of total firm fees ₹160.00 L).',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Firm Website Text Extract (www.kulkarniverma.example) — Core vs Press Page',
    category: 'Advertising & Website Review',
    date: '2026-04-25',
    kind: 'document',
    issuer: 'ICAI Peer Review Website Capture',
    referenceNo: 'KVC-WEB-SNAP-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Separates compliant website disclosure (SIT-04: sober Pull-Model page without client names/superlatives, permitted under Clauses 6/7) from prohibited publicity (SIT-05: Press Page displaying 12 listed client logos and "India’s No. 1 Assurance & Guaranteed Tax-Refund Firm").',
    summary:
      'Archived text capture of the firm’s Main Informational Profile Page and News & Press Banner Page.',
    sections: [
      {
        heading: '1. Main Firm Profile Page — "Pull Model" (SIT-04 — Narmada Agro Client)',
        paragraphs: [
          'Clean white/navy layout containing strictly: Firm Name, Pune Office Address, Partner Names & FCA/DISA qualifications, and factual service categories (Statutory Audit, Tax Compliance, Corporate Advisory). Contains NO banner push ads, NO client names, NO fee quotes, and NO comparative claims. Client Narmada Agro approached the firm independently after searching ICAI firm listings (₹6.00 L).',
        ],
      },
      {
        heading: '2. News & Press Banner Page (SIT-05 — Linked With Unsolicited Email)',
        paragraphs: [
          'Promotional scrolling carousel stating: "India’s Fastest Guaranteed Tax-Refund & No. 1 Assurance Firm — Trusted by 12 Flagship Corporate Logos [Displays full names & trademarks of 12 audit clients including Konkan Infra Group & Tejas Logistics]."',
        ],
      },
    ],
  },
];
