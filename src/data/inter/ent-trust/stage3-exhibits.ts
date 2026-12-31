import type { CaseExhibit } from '../types';

export const ENT_TRUST_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stages 1–2 Bridge — Corpus Fund & Related-Party Mandate',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Progressive Working Paper (S1–S2 → S3)',
    referenceNo: 'SJT-WP-S1S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stages 1–2: Reclassifying ₹20 L undirected corpus left Valid Corpus at ₹102.00 L (not ₹122 L), setting the exact benchmark for checking Sec. 11(5) investment earmarking alongside Board Minutes Item 7’s related-party advance & private debentures.',
    summary:
      'Summary of Stages 1–2 findings launching investment, corpus-vs-income fund, and related-party loan verification.',
    sections: [
      {
        heading: 'Progressive Evidence Impact',
        paragraphs: [
          'From Stage 2: Valid Corpus Fund = ₹102.00 L | Revised Total Income = ₹200.00 L | Accounting Surplus = ₹40.00 L | Allowable Tax Application = ₹146.00 L (73.00%).',
          'Stage 3 scope: (1) Verify all ₹80.00 L Investments against Sec. 11(5); (2) Audit ₹24.00 L Loans & Advances for Sec. 13(1)(c)/13(3) specified persons; (3) Reconcile ₹102.00 L Valid Corpus against eligible Sec. 11(5) modes.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Investment Schedule & Sec. 11(5) Eligibility Audit (31 March 2026)',
    category: 'Investments & Sec. 11(5)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A (Prohibited Sec. 11(5) & Sec. 13(1)(d) Deployment!): Out of ₹80.00 L Investments, only ₹55.00 L sits in valid Sec. 11(5) modes (Scheduled Bank FDs ₹35 L + Govt. Bonds ₹20 L). The remaining ₹25.00 L sits in UNLISTED CORPORATE DEBENTURES of Horizon Realty Pvt. Ltd. (controlled by Managing Trustee’s brother-in-law; earned ₹2.50 L interest booked inside ₹18 L!) — breaching Deed Clause 17, Sec. 11(5) & Sec. 13(1)(d)!',
    summary:
      'Detailed schedule of trust investments separating approved Sec. 11(5) holdings from prohibited private debentures.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'instrument', label: 'Investment Instrument', type: 'text', align: 'left' },
      { key: 'amount', label: 'Principal (₹ L)', type: 'currency', align: 'right' },
      { key: 'sec115', label: 'Sec. 11(5) Valid?', type: 'text', align: 'left' },
      { key: 'note', label: 'Audit Finding', type: 'text', align: 'left' },
    ],
    rows: [
      { instrument: 'Scheduled Bank Fixed Deposits', amount: 35.0, sec115: 'YES (Approved)', note: 'Interest ₹2.45 L — compliant' },
      { instrument: 'Central/State Govt. Bonds', amount: 20.0, sec115: 'YES (Approved)', note: 'Interest ₹1.40 L — compliant' },
      { instrument: 'Horizon Realty Pvt. Ltd. Unlisted NCDs (10%)', amount: 25.0, sec115: 'NO — PROHIBITED!', note: 'Trustee’s brother-in-law! Int. ₹2.50 L' },
      { instrument: 'TOTAL INVESTMENTS (Per TB)', amount: 80.0, sec115: '₹55.00 L Valid', note: '₹25.00 L Sec. 11(5)/13(1)(d) breach!' },
    ],
    footnote:
      'Interest earned on Horizon Realty NCDs = ₹2.50 Lakhs (included inside ₹18.00 L Investment Interest alongside ₹2.45 L FD interest + ₹1.40 L G-Sec interest + ₹11.65 L bank sweep/reserve interest = ₹15.50 L compliant). Violation exposes violated income to special tax / MMR.',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Loans & Advances Register — Related-Party Disclosure Check (31 March 2026)',
    category: 'Related-Party Loans (Sec. 13)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B (Sec. 13(1)(c) Related-Party Loan!): Out of ₹24.00 L Loans & Advances, ₹12.00 L is a genuine equipment purchase advance to an unrelated X-ray vendor, while ₹12.00 L is an UNSECURED, INTEREST-FREE loan to Kiran MedLogistics (proprietor: son of Managing Trustee — specified person u/s 13(3)!). Zero interest, zero collateral, zero Deed authority — breaching Clause 14 & Sec. 13(1)(c) r.w.s. 13(2)(a)!',
    summary:
      'Breakdown of the ₹24.00 L Loans & Advances balance identifying related-party terms, interest, and security.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'party', label: 'Borrower / Vendor', type: 'text', align: 'left' },
      { key: 'amount', label: 'Balance (₹ L)', type: 'currency', align: 'right' },
      { key: 'terms', label: 'Interest & Security', type: 'text', align: 'left' },
      { key: 'status', label: 'Sec. 13(3) / Deed Check', type: 'text', align: 'left' },
    ],
    rows: [
      { party: 'Siemens MedEquip India (X-Ray Advance)', amount: 12.0, terms: 'Commercial PO #XE-41', status: 'Unrelated — Clean Advance' },
      { party: 'Kiran MedLogistics (Trustee’s Son)', amount: 12.0, terms: '0% Int. · Unsecured!', status: 'BREACH: Sec. 13(1)(c) & Cl. 14!' },
      { party: 'TOTAL LOANS & ADVANCES (Per TB)', amount: 24.0, terms: '—', status: '₹12.00 L Prohibited Related Loan' },
    ],
    footnote:
      'Combined Non-Compliant Deployment = ₹25.00 L (Horizon Realty Unlisted NCDs) + ₹12.00 L (Kiran MedLogistics 0% loan) = ₹37.00 Lakhs!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Corpus Fund vs Eligible Sec. 11(5) Investments Earmarking Bridge',
    category: 'Fund Segregation',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Corpus vs Income Fund Verification',
    referenceNo: 'SJT-CORP-S3-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Links Stage 2’s Valid Corpus (₹102.00 L) directly to Stage 3’s approved Sec. 11(5) assets (₹55.00 L), proving a ₹47.00 L Corpus Earmarking Shortfall! Because ₹25 L went to prohibited NCDs, ₹12 L to the Trustee’s son, and ₹10 L sits un-earmarked in clinic/working cash, the Trust failed to preserve its Corpus intact in Sec. 11(5) modes.',
    summary:
      'Reconciliation proving Valid Corpus (₹102.00 L) exceeds approved Sec. 11(5) investments (₹55.00 L) by ₹47.00 L.',
    sections: [
      {
        heading: 'Corpus Earmarking Test (FY 2025–26)',
        paragraphs: [
          'Valid Corpus Fund (Post-Stage 2 reclassification of ₹20 L) = ₹102.00 Lakhs.',
          'Eligible Sec. 11(5) Investments (Scheduled Bank FDs ₹35 L + Govt. Bonds ₹20 L) = ₹55.00 Lakhs.',
          'Corpus vs Sec. 11(5) Earmarking Shortfall = ₹102.00 − ₹55.00 = ₹47.00 Lakhs! (Diverted into: ₹25 L unlisted NCDs + ₹12 L related-party loan + ₹10 L un-earmarked general cash/PPE.)',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'Sec. 11(5), Sec. 13(1)(c)/(d), 13(2)(a) & 115BBI Reference',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Charitable Trust Technical Desk',
    referenceNo: 'SJT-SEC13-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies statutory consequences for Stage 3 breaches: lending trust money to a specified person without adequate interest/security (Sec. 13(2)(a) r.w.s. 13(3)) AND investing in non-Sec. 11(5) modes trigger special tax under Sec. 115BBI / MMR u/s 164(2) & potential Sec. 12AB cancellation exposure.',
    summary:
      'Reference on specified persons (Sec. 13(3)), prohibited investments, and mandatory Form 10BB disclosures.',
    sections: [
      {
        heading: 'Key Related-Party & Investment Rules',
        paragraphs: [
          '• Sec. 13(3): Managing Trustees, their relatives (son, brother-in-law if spouse’s brother/sister’s husband etc.), and concerns in which they hold substantial interest are "specified persons."',
          '• Sec. 13(1)(c) r.w.s. 13(2)(a): Interest-free unsecured loans to specified persons trigger loss of exemption on benefited income + penalty/Sec. 115BBI / MMR exposure.',
          '• Sec. 11(5) & 13(1)(d): Unlisted private corporate debentures are NOT prescribed modes — must be disclosed in Form 10BB Schedule along with Corpus earmarking shortfall.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Office Laser Printer Toner Cartridge Invoice (₹0.14 Lakhs)',
    category: 'Routine Office Supply',
    date: '2026-03-11',
    kind: 'document',
    issuer: 'City Stationers — GST Invoice',
    referenceNo: 'SJT-ADM-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.14 L toner bill paid via NEFT to an unrelated vendor (inside ₹26.00 L Admin/Grants) with zero Sec. 11(5) or Sec. 13(3) issue.',
    summary: 'Clean invoice for two office laser printer toner cartridges.',
    sections: [
      {
        heading: 'Clean Admin Expense',
        paragraphs: [
          'Tax invoice for ₹0.14 Lakhs paid via bank transfer.',
        ],
      },
    ],
  },
];
