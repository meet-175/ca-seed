import type { CaseExhibit } from '../types';

export const GAP_SA620_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: CFO Pushback on Valuer Clearance & Naming Expert in Audit Report',
    category: 'Client Correspondence',
    date: '2026-05-12',
    kind: 'email',
    subject: 'RE: Plant & Machinery Impairment & Reference to Registered Valuer in Audit Report',
    isKeyEvidence: true,
    evidenceRationale:
      'Captures both CFO pushbacks: (1) claiming Mehta & Rao LLP’s ₹135.00 L active headroom protects omitted Unit-IV FA-PM-104 from a ₹54.00 L impairment charge, and (2) demanding that Mehta & Rao LLP be named in the Unmodified Opinion to share responsibility.',
    summary:
      'Pre-sign-off email chain between CFO Rajesh Kulkarni and Engagement Partner Engagement Partner Arvind Nair regarding Unit-IV impairment and citing the auditor’s expert in the report.',
    thread: [
      {
        id: 'em-01',
        from: 'Rajesh Kulkarni, CFO <r.kulkarni@vindhyaauto.example>',
        to: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        timestamp: '12 May 2026 · 10:20 AM',
        body: [
          'Dear Arvind,',
          'We were surprised to see your team propose a ₹54.00 Lakh impairment write-down on Unit-IV Die-Casting Line (FA-PM-104), dropping our Draft PBT from ₹520.00 L to ₹466.00 L.',
          'First, your own IBBI Registered Valuer (Mehta & Rao LLP) certified ₹1,735.00 L fair value across our Plant & Machinery against ₹1,600.00 L active WDV—leaving ₹135.00 L of surplus headroom! If you view all four plant lines together as one factory block, total value still covers everything without booking ₹54.00 L.',
          'Second, once this is closed with an Unmodified Opinion, our Audit Committee asks that you explicitly name "Mehta & Rao Industrial Valuers LLP" in the Opinion section of your Independent Auditor’s Report so shareholders see an external valuer cleared the machinery and valuation responsibility is shared.',
        ],
      },
      {
        id: 'em-02',
        from: 'Engagement Partner Arvind Nair <arvind.nair@deshmukhca.example>',
        to: 'Audit Senior <audit.desk@deshmukhca.example>',
        timestamp: '12 May 2026 · 11:05 AM',
        body: [
          'Please verify the FAR vs Valuer schedule discrepancy under SA 620, address both of Rajesh’s requests firmly under SA 620 and AS 28 / Ind AS 36, and prepare our Expert Evaluation Memo.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Draft Financial Statements Extract (31 March 2026) & SA 620 / AS 28 Framework Note',
    category: 'Financial Statements & Policy',
    date: '2026-05-10',
    kind: 'document',
    issuer: 'Accounts Department & Statutory Audit Planning File — Vindhya Auto Components Ltd.',
    referenceNo: 'VACL-FS-FY26-EX06',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes reconciled draft FS figures (Revenue ₹14,600.00 L, Draft PBT ₹520.00 L, Note 10 Plant & Machinery WDV ₹1,850.00 L, Note 9 Freehold Land ₹420.00 L), Overall Materiality (₹26.00 L), and SA 620 / AS 28 reporting rules.',
    summary:
      'Summary Draft P&L, Balance Sheet Property, Plant & Equipment Note 10, engagement materiality benchmarks, and SA 620 audit standards summary.',
    sections: [
      {
        heading: '1. Reconciled Draft P&L, PPE Schedule & Materiality Benchmarks (in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹14,600.00 L | Total Expenses (including ₹182.00 L annual depreciation & ₹0.95 L fire safety AMC, with ₹0.00 L impairment booked): ₹14,080.00 L | Draft Profit Before Tax (PBT): ₹520.00 L.',
          'Property, Plant & Equipment (31 Mar 2026): Note 9 Freehold Industrial Land ₹420.00 L (historical cost) | Note 10 Plant & Machinery Closing WDV = ₹1,850.00 L (matching EX-04 FAR).',
          'Audit Materiality (Firm Methodology): Overall Materiality (5% of Draft PBT) = ₹26.00 L | Performance Materiality (75% OM) = ₹19.50 L | Clearly Trivial Threshold (5% OM) = ₹1.30 L.',
        ],
      },
      {
        heading: '2. Applicable Standards Summary',
        paragraphs: [
          'SA 620 (Using the Work of an Auditor’s Expert): The auditor has SOLE responsibility for the audit opinion, which is NOT reduced by using an expert. Before relying on expert findings, the auditor must evaluate source data completeness/accuracy. In an Unmodified Opinion, the auditor SHALL NOT refer to the auditor’s expert unless required by law/regulation; if required or included to explain a Modified Opinion, the report must explicitly state such reference does not reduce auditor responsibility.',
          'AS 28 / Ind AS 36: An idle discontinued standalone production line generating independent disposal cash flows (FA-PM-104) must be tested for impairment individually—surplus headroom on separate active CGUs cannot mask its recoverable shortfall.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Freehold Industrial Land Title Deed & Encumbrance Register (Note 9)',
    category: 'Routine Title Verification',
    date: '2026-04-11',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: verifies clean title and nil impairment on Aurangabad MIDC Freehold Land (₹420.00 L historical cost), which lies outside Plant & Machinery depreciation/impairment valuation.',
    summary:
      'Legal title deed and MIDC search verification schedule for Note 9 Freehold Land carried at historical cost.',
    unitNote: 'Amounts in ₹ Lakhs. Land is non-depreciable and carried at cost (₹420.00 L matches Note 9 in EX-06).',
    columns: [
      { key: 'plotId', label: 'Plot / Deed Ref', type: 'text', align: 'left' },
      { key: 'costLakhs', label: 'Carrying Cost (₹ L)', type: 'currency', align: 'right' },
      { key: 'verificationResult', label: 'Title & Valuation Check', type: 'text', align: 'left' },
    ],
    rows: [
      {
        plotId: 'MIDC-Aurangabad Plot E-14 (Freehold)',
        costLakhs: 420.0,
        verificationResult:
          'Original registered sale deed inspected in bank safe custody; ready-reckoner market circle rate ₹1,180.00 L (> cost). Zero impairment indicators.',
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Factory Fire Extinguisher AMC & Safety Audit Renewal Note',
    category: 'Routine Operating Memo',
    date: '2026-03-29',
    kind: 'document',
    issuer: 'Plant Safety & Compliance Officer — Vindhya Auto Components Ltd.',
    referenceNo: 'VACL-EHS-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: covers ₹0.95 L routine fire extinguisher AMC expense (< CTT ₹1.30 L) fully paid and verified with no Plant & Machinery valuation impact.',
    summary:
      'Annual plant fire-safety inspection and extinguisher refill maintenance invoice summary.',
    sections: [
      {
        heading: '1. Annual Safety AMC Spend',
        paragraphs: [
          'Paid ₹0.95 Lakhs (< Clearly Trivial Threshold ₹1.30 Lakhs) to Sahyadri Fire Systems for annual extinguisher refilling and quarterly hydrant pressure testing across Units I–IV.',
          'Included inside EX-06 Total Expenses (₹14,080.00 L) with valid GST tax invoice and bank payment advice.',
        ],
      },
    ],
  },
];
