import type { CaseExhibit } from '../types';

export const GAP_SA620_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Auditor’s Expert Competence, Capability & Objectivity Assessment Sheet',
    category: 'Expert Vetting Profile',
    date: '2026-03-18',
    kind: 'document',
    issuer: 'Audit Quality Desk — Deshmukh, Kulkarni & Associates (SA 620 Vetting)',
    referenceNo: 'DK-SA620-VET-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes that the auditor’s valuation expert (CA/RV Vikramaditya Mehta, Mehta & Rao Industrial Valuers LLP) satisfies SA 620 competence, capability, and objectivity criteria—meaning the case defect lies NOT in expert bias/incompetence, but in unverified client-supplied source data.',
    summary:
      'Pre-engagement vetting profile and signed SA 620 independence declaration for Mehta & Rao Industrial Valuers LLP.',
    sections: [
      {
        heading: '1. Competence & Professional Capabilities',
        paragraphs: [
          'Lead Valuer: Vikramaditya Mehta, Chartered Engineer & IBBI Registered Valuer — Plant & Machinery, Partner at Mehta & Rao Industrial Valuers LLP (Pune). Holds 18 years of industrial machinery valuation experience across 42 automotive forging and die-casting engagements.',
          'Fellow Member of Institution of Valuers (IOV) and RICS Machinery & Business Assets practitioner; carries active professional indemnity cover and dedicated inspection engineers.',
        ],
      },
      {
        heading: '2. Objectivity & Independence Confirmation',
        paragraphs: [
          'Written SA 620 Declaration (18 March 2026): Mehta & Rao LLP confirmed zero equity, loan, vendor, or management-valuation relationships with Vindhya Auto Components Ltd. or its promoters over the preceding 5 years.',
          'Fee Dependency Check: Engagement fee of ₹2.40 Lakhs represents 3.2% of Mehta & Rao LLP’s annual practice turnover (< 5% firm threshold), posing no self-interest or familiarity threat to objectivity.',
        ],
      },
    ],
    footerNote:
      'Partner Assessment: Competence, capability, and objectivity are SATISFACTORY under SA 620. Proceed to confirm Terms of Engagement.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'SA 620 Engagement Terms Letter (Audit Firm & Auditor’s Expert)',
    category: 'Expert Engagement Terms',
    date: '2026-03-22',
    kind: 'document',
    issuer: 'Deshmukh, Kulkarni & Associates & Mehta & Rao Industrial Valuers LLP',
    referenceNo: 'DK-SA620-TOR-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents valid written agreement under SA 620 on scope, methodology, confidentiality, and—crucially—Clause 4 specifying that the AUDITOR retains responsibility for reconciling client-supplied asset data to the audited Fixed Asset Register.',
    summary:
      'Signed Terms of Reference specifying nature, scope, objectives, roles, and source-data verification duties between the statutory auditor and the valuation expert.',
    sections: [
      {
        heading: '1. Nature, Scope & Objectives (SA 620 Agreement)',
        paragraphs: [
          'Objective: Assist Deshmukh, Kulkarni & Associates in determining Fair Value Less Costs of Disposal (FVLCD) and recoverable amounts for Vindhya Auto Components Ltd.’s Plant & Machinery as at 31 March 2026 for impairment testing under AS 28 / Ind AS 36.',
          'Expert Methodology & Deliverables: Physical inspection of listed lines, depreciated replacement cost / market comparable quotes, valuation assumptions memo, and signed valuation report by 18 April 2026.',
        ],
      },
      {
        heading: '2. Respective Roles & Clause 4 — Source Data Responsibility',
        paragraphs: [
          'Clause 4 (Data Completeness Protocol): To expedite scheduling, Vindhya’s Finance Controller will transmit the ERP Plant & Machinery schedule directly to Mehta & Rao LLP. Mehta & Rao LLP shall value all lines listed in that transmitted schedule and explicitly note any non-reconciled population.',
          'Crucial Audit Duty: Deshmukh, Kulkarni & Associates (the statutory auditor) remains solely responsible for testing the COMPLETENESS and accuracy of the client-supplied schedule against the audited Fixed Asset Register (FAR) before relying on the valuation output.',
        ],
      },
    ],
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Valuation Report: Plant & Machinery Recoverable Value (MRIV-VACL-FY26)',
    category: 'Expert Valuation Report',
    date: '2026-04-18',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the hidden twist: Mehta & Rao’s clean valuation report covers ONLY 3 lines totalling ₹1,600.00 Lakhs WDV (Fair Value ₹1,735.00 L; +₹135.00 L headroom) supplied by the client Finance Controller—completely missing idle FA-PM-104.',
    summary:
      'Summary valuation table extracted from Mehta & Rao LLP’s final SA 620 report covering the assets transmitted by Vindhya’s Finance Controller.',
    unitNote:
      'Amounts in ₹ Lakhs. Expert Scope Disclaimer in Report Section 1: "Valuation restricted strictly to the 3 active Plant & Machinery schedules emailed by Client Controller on 26 March 2026; completeness against Trial Balance not tested by Valuer."',
    columns: [
      { key: 'assetCode', label: 'Asset Code', type: 'text', align: 'left' },
      { key: 'assetName', label: 'Plant & Machinery Line Evaluated', type: 'text', align: 'left' },
      { key: 'wdvLakhs', label: 'Carrying WDV (₹ L)', type: 'currency', align: 'right' },
      { key: 'fairValueLakhs', label: 'Expert Value (₹ L)', type: 'currency', align: 'right' },
      { key: 'headroomLakhs', label: 'Headroom / (Shortfall)', type: 'currency', align: 'right' },
      { key: 'expertNote', label: 'Valuer Inspection Note', type: 'text', align: 'left' },
    ],
    rows: [
      {
        assetCode: 'FA-PM-101',
        assetName: 'CNC Machining Cell A (Aurangabad Unit-I)',
        wdvLakhs: 680.0,
        fairValueLakhs: 740.0,
        headroomLakhs: 60.0,
        expertNote: 'Active 3-shift operation; comparable dealer quotes support ₹740.00 L.',
      },
      {
        assetCode: 'FA-PM-102',
        assetName: 'Robotic Welding Bay B (Unit-II)',
        wdvLakhs: 540.0,
        fairValueLakhs: 590.0,
        headroomLakhs: 50.0,
        expertNote: 'Active EV chassis orders; replacement market value ₹590.00 L.',
      },
      {
        assetCode: 'FA-PM-103',
        assetName: 'Heat-Treatment Furnace C (Unit-III)',
        wdvLakhs: 380.0,
        fairValueLakhs: 405.0,
        headroomLakhs: 25.0,
        expertNote: 'Relined in 2024; recoverable value exceeds carrying amount.',
      },
    ],
    footnote:
      'Expert Report Totals: Total WDV Evaluated = ₹1,600.00 L | Total Expert Recoverable Value = ₹1,735.00 L | Net Headroom = +₹135.00 L | Expert Conclusion (on evaluated scope only): Nil impairment required.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Complete Audited Fixed Asset Register (FAR) & Unit-IV Auction Quotes',
    category: 'Fixed Asset Register',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist alongside EX-03: the full FAR reconciles Plant & Machinery Closing WDV to ₹1,850.00 L (matching EX-06 Note 10), uncovering FA-PM-104 (₹250.00 L WDV, idle since Aug 2025) omitted from EX-03 with recoverable auction quotes of ₹196.00 L (₹54.00 L impairment loss).',
    summary:
      'Year-end Plant & Machinery Fixed Asset Register reconciled to the General Ledger (₹1,850.00 L WDV) alongside external industrial auction bids for idle Unit-IV.',
    unitNote:
      'Amounts in ₹ Lakhs. Reconciles 100% to Note 10 Plant & Machinery Closing WDV (₹1,850.00 L) in Draft FS (EX-06).',
    columns: [
      { key: 'assetCode', label: 'Asset Code', type: 'text', align: 'left' },
      { key: 'description', label: 'Asset Description & Status', type: 'text', align: 'left' },
      { key: 'grossCostLakhs', label: 'Gross Block (₹ L)', type: 'currency', align: 'right' },
      { key: 'accumDepLakhs', label: 'Accum. Dep (₹ L)', type: 'currency', align: 'right' },
      { key: 'closingWdvLakhs', label: 'Closing WDV (₹ L)', type: 'currency', align: 'right' },
      { key: 'impairmentEvidence', label: 'Status & Recoverable Value Evidence', type: 'text', align: 'left' },
    ],
    rows: [
      {
        assetCode: 'FA-PM-101',
        description: 'CNC Machining Cell A (Active)',
        grossCostLakhs: 1100.0,
        accumDepLakhs: 420.0,
        closingWdvLakhs: 680.0,
        impairmentEvidence: 'Included in EX-03 Valuer Scope (Fair Value ₹740.00 L).',
      },
      {
        assetCode: 'FA-PM-102',
        description: 'Robotic Welding Bay B (Active)',
        grossCostLakhs: 850.0,
        accumDepLakhs: 310.0,
        closingWdvLakhs: 540.0,
        impairmentEvidence: 'Included in EX-03 Valuer Scope (Fair Value ₹590.00 L).',
      },
      {
        assetCode: 'FA-PM-103',
        description: 'Heat-Treatment Furnace C (Active)',
        grossCostLakhs: 620.0,
        accumDepLakhs: 240.0,
        closingWdvLakhs: 380.0,
        impairmentEvidence: 'Included in EX-03 Valuer Scope (Fair Value ₹405.00 L).',
      },
      {
        assetCode: 'FA-PM-104',
        description: 'Legacy Die-Casting & Press Line — Unit-IV (IDLE)',
        grossCostLakhs: 520.0,
        accumDepLakhs: 270.0,
        closingWdvLakhs: 250.0,
        impairmentEvidence:
          'OMITTED FROM EX-03: Shut down Aug 2025 after OEM contract exit; two March 2026 binding auction/scrap bids fix net recoverable value at ₹196.00 L (scrap VIU ₹180.00 L).',
      },
    ],
    footnote:
      'FAR Totals: Gross Block = ₹3,090.00 L | Accum. Dep = ₹1,240.00 L | Closing WDV = ₹1,850.00 L. Variance vs EX-03 Valuer Scope (₹1,600.00 L) = ₹250.00 L (FA-PM-104 omitted). Standalone Impairment on FA-PM-104 = ₹250.00 L − ₹196.00 L = ₹54.00 L.',
  },
];
