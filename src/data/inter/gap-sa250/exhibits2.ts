import type { CaseExhibit } from '../types';

export const GAP_SA250_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'External Environmental Counsel Inquiry Reply (Adv. R.K. Malhotra)',
    category: 'Legal Confirmation',
    date: '2026-04-05',
    kind: 'email',
    isKeyEvidence: true,
    evidenceRationale:
      'Independent third-party SA 250 / SA 501 confirmation proving the severity of hidden Order #GPCB-ENV-2026-88: stay petition was denied on 30 March 2026, making the ₹38.00 L compensation probable and exposing Unit-III (38.03% of revenue) to imminent shutdown unless ZLD retrofit (₹42.00 L) is completed.',
    summary:
      'Formal audit inquiry response from Adv. R.K. Malhotra detailing the legal status, monetary exposure, and closure timeline under GPCB Order #GPCB-ENV-2026-88.',
    subject: 'RE: Audit Inquiry Letter (SA 250 / SA 501) — Narmada Specialty Chemicals Pvt. Ltd. (Unit-III)',
    thread: [
      {
        id: 'em-01',
        from: 'Adv. R.K. Malhotra <rk.malhotra@envirolaw.example>',
        to: 'Engagement Partner Arvind Nair <anair@dkaca.in>',
        cc: 'Audit Senior <audit.desk@dkaca.in>',
        timestamp: '05 Apr 2026, 11:20 IST',
        body: [
          'Dear Engagement Partner Arvind Nair,',
          'In response to your formal statutory audit inquiry following review of GL A/c 54120 (#LF-219), I confirm the following factual and legal position regarding GPCB Order #GPCB-ENV-2026-88 dated 06 March 2026:',
          '1. Expired Consent & Intentional Discharge: Unit-III (Ankleshwar) has operated without a valid Air/Water Consent to Operate since 01 January 2026 (#CTO-ANK-2021-304 expired 31 Dec 2025), and GPCB inspection on 22 February 2026 documented an unauthorised effluent bypass line.',
          '2. Monetary Compensation (Probable Liability): Order #GPCB-ENV-2026-88 imposes ₹38.00 Lakhs of interim environmental damage compensation. On 30 March 2026, the High Court refused an interim stay on deposit; in my professional opinion, outflow of the ₹38.00 Lakhs compensation is probable and enforceable.',
          '3. Plant Closure Directive & Going Concern Risk: The Order directs suspension of Unit-III production within 30 days (by 05 April 2026 unless extended via compliance undertaking) until ₹38.00 Lakhs is deposited AND a ₹42.00 Lakhs Zero-Liquid-Discharge (ZLD) scrubber retrofit is installed and inspected—affecting ₹5,400.00 Lakhs (38.03%) of total company revenue.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Draft FY 2025–26 Financial Statements, Note 22 & SA 250 Reference Workpaper',
    category: 'Draft FS & Audit Guidance',
    date: '2026-04-04',
    kind: 'document',
    issuer: 'Finance Dept & Deshmukh, Kulkarni & Associates Workpaper',
    referenceNo: 'DK-WP-SA250-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes baseline financial figures (Revenue ₹14,200.00 L; Draft PBT ₹480.00 L; Overall Materiality ₹24.00 L), exposes false Draft Note 22 ("zero closure orders; all valid licences"), and frames SA 250 direct vs indirect law rules plus reporting implications.',
    summary:
      'Summary of Narmada Specialty Chemicals’ draft FY 2025–26 P&L, Note 22 wording, materiality benchmarks, and SA 250 / statutory reporting framework.',
    sections: [
      {
        heading: '1. Draft FY 2025–26 Financial Figures & Materiality (in ₹ Lakhs)',
        paragraphs: [
          'Total Revenue from Operations: ₹14,200.00 Lakhs (Unit-I ₹5,100.00 L; Unit-II ₹3,700.00 L; Unit-III ₹5,400.00 L = 38.03% of total sales).',
          'Draft Profit Before Tax (PBT): ₹480.00 Lakhs (before recording ₹14.50 L TDS interest/penalty #IT-TDS-2026-14, ₹11.50 L GST demand #GST-DRC-2026-31, and ₹38.00 L GPCB environmental compensation #GPCB-ENV-2026-88). Total cash & undrawn OD headroom as at 31 March 2026: ₹52.00 Lakhs.',
          'Firm Materiality Benchmarks: Overall Materiality (5% of Draft PBT) = ₹24.00 Lakhs; Performance Materiality (75%) = ₹18.00 Lakhs; Clearly Trivial Threshold (5%) = ₹1.20 Lakhs.',
        ],
      },
      {
        heading: '2. Draft Note 22 — Contingent Liabilities & Statutory Compliance',
        paragraphs: [
          'Management’s Draft Note 22 states verbatim: "The Company maintains all valid statutory and environmental consents across its manufacturing plants with zero closure or regulatory penalty orders. Routine tax assessments are under discussion and no material outflow is considered probable."',
        ],
      },
      {
        heading: '3. SA 250 Legal Framework & Reporting Rules',
        paragraphs: [
          'Under SA 250, the auditor classifies applicable laws into two categories: (a) Laws having a direct effect on the determination of material amounts and disclosures in the financial statements (such as Income Tax / TDS and GST laws—requiring sufficient appropriate audit evidence of compliance); and (b) Other laws and regulations without a direct FS determination effect, where compliance is fundamental to operating aspects, ability to continue business, or avoiding material penalties (such as environmental protection & pollution control consents—requiring inquiry of management and inspection of correspondence with licensing/regulatory authorities).',
          'Communication & Report Effect: Suspected or identified intentional non-compliance involving management (Plant Director & CFO) must be communicated promptly to Those Charged With Governance (Audit Committee Chair Meera Parekh). Evaluate whether management refuses to adjust ₹64.00 Lakhs of probable statutory/environmental provisions (exceeding ₹24.00 L OM by 2.67×) and whether Unit-III shutdown risk (38.03% of revenue vs ₹52.00 L liquidity facing ₹64.00 L fines + ₹42.00 L retrofit = ₹106.00 L cash demand) creates a Material Uncertainty Related to Going Concern (SA 570) or requires a Qualified / Adverse Opinion (SA 705). Where statutory non-compliance raises duty to report to authorities outside the entity (e.g., Sec 143(12) / environmental or legal duty after consulting legal counsel), document and execute external reporting.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Annual Steam Boiler Safety & Calibration Log (FY 2025–26)',
    category: 'Routine Operations (Clean)',
    date: '2026-03-25',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant routine compliance schedule: all three thermic-fluid boilers passed annual Gujarat Chief Inspector of Boilers hydrostatic tests cleanly, and ₹0.65 L vendor calibration fee is properly recorded and below CTT (₹1.20 L).',
    summary:
      'Annual mechanical calibration and statutory boiler inspection certificates across Bharuch and Ankleshwar plants.',
    unitNote: 'Calibration fees in ₹ Lakhs.',
    columns: [
      { key: 'unit', label: 'Plant Unit', type: 'text', align: 'left' },
      { key: 'certNo', label: 'Inspector Cert No.', type: 'text', align: 'left' },
      { key: 'feeLakhs', label: 'Fee (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Inspection Result', type: 'text', align: 'left' },
    ],
    rows: [
      { unit: 'Unit-I Boiler #B-101', certNo: 'GUJ-BOI-8821', feeLakhs: 0.25, status: 'Passed — Valid to Mar 2027' },
      { unit: 'Unit-II Boiler #B-204', certNo: 'GUJ-BOI-8822', feeLakhs: 0.20, status: 'Passed — Valid to Mar 2027' },
      { unit: 'Unit-III Boiler #B-309', certNo: 'GUJ-BOI-8823', feeLakhs: 0.20, status: 'Passed — Valid to Mar 2027' },
    ],
    footnote: 'Total calibration expense = ₹0.65 Lakhs (< ₹1.20 L CTT); properly expensed with zero exceptions.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'ISO 9001:2015 Quality Management Surveillance Invoice & Certificate',
    category: 'Routine Quality (Immaterial)',
    date: '2026-03-14',
    kind: 'document',
    issuer: 'Bureau Veritas Certification Desk — External QMS Registrar',
    referenceNo: 'BV-ISO-2026-412',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: voluntary ISO 9001 surveillance audit fee of ₹0.90 Lakhs (below ₹1.20 L CTT) with zero non-conformities and no statutory/SA 250 impact.',
    summary:
      'Annual voluntary quality-management certification surveillance invoice and clean audit report.',
    sections: [
      {
        heading: 'Surveillance Renewal Summary (#BV-ISO-2026-412)',
        paragraphs: [
          'Annual ISO 9001:2015 quality documentation surveillance completed on 10 March 2026 with zero major non-conformities. Total fee paid: ₹0.90 Lakhs (below ₹1.20 L CTT), duly approved and accounted for under Quality Expenses.',
        ],
      },
    ],
  },
];
