import type { CaseExhibit } from '../types';

export const GAP_VER_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Fixed Asset & Intangibles Register + Title Deeds Verification Schedule (31 March 2026)',
    category: 'PPE, Intangibles & Title Deeds',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes Draft Gross PPE ₹1,840.00 L (Acc Dep ₹520.00 L; Net ₹1,320.00 L), confirms Chakan Freehold Land title deed is held in Sahyadri Bank safe custody (verified by custody certificate), flags internally generated brand INT-02 (₹24.00 L) prohibited by AS 26, AND pairs with EX-04 to reveal that the new Automated CNC Hydraulic Press (CNC-HP-09) commissioned 01 October 2025 is missing from the Asset Register.',
    summary:
      'Schedule of Property, Plant & Equipment (Note 11) and Intangible Assets (Note 13) alongside original title deed custody verification and plant commissioning status.',
    unitNote:
      'Amounts in ₹ Lakhs. Draft PBT (FY 2025–26) = ₹240.00 Lakhs · Audit Materiality (5% of PBT) = ₹12.00 Lakhs. Machinery SLM Policy = 10.00% p.a..',
    columns: [
      { key: 'assetCode', label: 'Code', type: 'text', align: 'left' },
      { key: 'assetDesc', label: 'Asset Block & Verification Remark', type: 'text', align: 'left', filterable: true },
      { key: 'costLakhs', label: 'Gross Cost (₹ L)', type: 'currency', align: 'right' },
      { key: 'accDepLakhs', label: 'Acc. Dep/Amort (₹ L)', type: 'currency', align: 'right' },
      { key: 'netLakhs', label: 'Net Book Value (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      {
        assetCode: 'PPE-01',
        assetDesc: 'Freehold Factory Land — Chakan Plot B-14 (Original Sale Deed in Sahyadri Bank Safe Custody; Bank Custody Cert Verified)',
        costLakhs: 450.0,
        accDepLakhs: 0.0,
        netLakhs: 450.0,
      },
      {
        assetCode: 'PPE-02',
        assetDesc: 'Factory Building & Shed — Pune Plant (Title Deed, Approved Layout & Occupancy Cert Verified; 5% SLM)',
        costLakhs: 680.0,
        accDepLakhs: 204.0,
        netLakhs: 476.0,
      },
      {
        assetCode: 'PPE-03',
        assetDesc: 'CNC Machining Line A–D (Physically Verified & Tagged; Note: New CNC-HP-09 commissioned 01 Oct 2025 is NOT in Register — see EX-04)',
        costLakhs: 590.0,
        accDepLakhs: 266.0,
        netLakhs: 324.0,
      },
      {
        assetCode: 'PPE-04',
        assetDesc: 'Effluent Treatment & Utility Plant (Physically Verified & Insured Cleanly)',
        costLakhs: 120.0,
        accDepLakhs: 50.0,
        netLakhs: 70.0,
      },
      {
        assetCode: 'INT-01',
        assetDesc: 'Purchased ERP Software Licence (Acquired 01 Apr 2024; 5-yr SLM = ₹12.00 L/yr; Op Acc ₹12 L + FY26 ₹12 L — Clean)',
        costLakhs: 60.0,
        accDepLakhs: 24.0,
        netLakhs: 36.0,
      },
      {
        assetCode: 'INT-02',
        assetDesc: 'Internally Generated Brand "Kaveri-Agri" (Capitalised 31 Mar 2026 per Marketing Agency Valuation; Zero Amortisation)',
        costLakhs: 24.0,
        accDepLakhs: 0.0,
        netLakhs: 24.0,
      },
    ],
    footnote:
      'PPE Subtotal (PPE-01 to PPE-04): Gross ₹1,840.00 L − Acc Dep ₹520.00 L = Net PPE ₹1,320.00 L. Intangibles Subtotal (INT-01 + INT-02): Gross ₹84.00 L − Acc Amort ₹24.00 L = Net Intangibles ₹60.00 L. Physical Factory Walk-Through Log notes CNC Hydraulic Press CNC-HP-09 placed in service 01 Oct 2025 absent from FAR.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Investment Portfolio Demat Statements & Year-End Valuation Schedule (31 March 2026)',
    category: 'Investments (Note 12)',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Verifies Demat holdings across both investment categories under AS 13: Long-Term NHAI Bonds (Cost ₹160.00 L vs Market Value ₹172.00 L — correctly held at Cost); Current Equity Mutual Funds (Cost ₹80.00 L vs 31 March NAV ₹71.00 L — overstated by ₹9.00 L because Current Investments must be carried at lower of cost or fair value).',
    summary:
      'NSDL/CAMS Demat statements and Balance Sheet carrying values for Non-Current and Current Investments as at 31 March 2026.',
    unitNote:
      'Amounts in ₹ Lakhs. Total Draft Balance Sheet Investments = ₹240.00 Lakhs (Non-Current ₹160.00 L + Current ₹80.00 L).',
    columns: [
      { key: 'invCode', label: 'Ref', type: 'text', align: 'left' },
      { key: 'instrument', label: 'Security / Demat Holding & Classification', type: 'text', align: 'left', filterable: true },
      { key: 'costLakhs', label: 'Cost (₹ L)', type: 'currency', align: 'right' },
      { key: 'mvLakhs', label: '31 Mar MV/NAV (₹ L)', type: 'currency', align: 'right' },
      { key: 'bookLakhs', label: 'Draft BS Value (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      {
        invCode: 'INV-01',
        instrument: '8.25% NHAI Tax-Free Quoted Bonds — Long-Term / Non-Current (NSDL Demat Verified Intact)',
        costLakhs: 160.0,
        mvLakhs: 172.0,
        bookLakhs: 160.0,
      },
      {
        invCode: 'INV-02',
        instrument: 'Sahyadri Equity Advantage Mutual Fund — Current Investment (CAMS Statement Verified; Held at Cost Instead of Lower of Cost/MV)',
        costLakhs: 80.0,
        mvLakhs: 71.0,
        bookLakhs: 80.0,
      },
    ],
    footnote:
      'AS 13 Investment Valuation Check: Non-Current stays at ₹160.00 L (cost). Current INV-02 requires ₹9.00 L write-down (₹80.00 L Cost vs ₹71.00 L Fair Value).',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Direct Bank Loan Confirmation, Warranty Provision & Contingent Liabilities File',
    category: 'Loans, Provisions & Contingencies',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'Sahyadri Commercial Bank (Confirmation) & Legal/Actuarial File',
    referenceNo: 'KAEP-CONF-PROV-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Substantiates three liability areas: (1) Sahyadri Bank direct confirmation shows ₹360.00 L Term Loan principal (of which ₹90.00 L is due within 12 months — Schedule III current maturity check) PLUS ₹6.80 L unaccrued Q4 interest (Jan–Mar 2026); (2) Warranty Provision of ₹18.00 L reconciles cleanly to 1.20% historical claim rate on ₹1,500 L sales; and (3) Supplier Dispute Claim of ₹32.00 L is corroborated as "possible, not probable (35%)" by external Legal Counsel, fitting Contingent Liability disclosure under AS 29.',
    summary:
      'External bank loan balance & interest confirmation alongside Schedule III maturity terms, warranty claim workings, and external legal opinion on pending claims.',
    sections: [
      {
        heading: '1. Direct Bank Confirmation — Sahyadri Commercial Bank Term Loan (LOAN-01)',
        paragraphs: [
          'Principal Outstanding Confirmed at 31 March 2026: ₹360.00 Lakhs (Secured by first charge on Chakan Plot B-14 & Plant; matches Company General Ledger principal ₹360.00 Lakhs). Scheduled Principal Repayment Due Between 01 April 2026 and 31 March 2027: ₹90.00 Lakhs (currently shown entirely inside Long-Term Borrowings without Current Maturities reclassification under Schedule III).',
          'Accrued Interest Unrecorded in Books: Bank confirmation certifies Q4 FY 2025–26 interest for January–March 2026 (debited/due on 05 April 2026) of ₹6.80 Lakhs remained UNACCRUED in the draft financial statements (Books showed ₹0.00 L interest payable).',
        ],
      },
      {
        heading: '2. Product Warranty Provision (PROV-01) — AS 29 Testing',
        paragraphs: [
          'Recorded Warranty Provision (31 March 2026): ₹18.00 Lakhs. Audit Re-computation: Verified 3-year rolling warranty claim ratio is 1.20% of warrantable machinery sales (₹1,500.00 Lakhs × 1.20% = ₹18.00 Lakhs). No adjustment required.',
        ],
      },
      {
        heading: '3. Contingent Liability Disclosure (CONT-01) — Legal Counsel Opinion',
        paragraphs: [
          'Pending Commercial Arbitration Claim by ex-component supplier (₹32.00 Lakhs damages claimed). External Counsel M/s Joshi & Patwardhan Advocates confirms outflow of economic resources is "possible (approx. 35% probability), not probable". Management disclosed ₹32.00 Lakhs under Contingent Liabilities (Note 31) with ₹0.00 Lakhs Balance Sheet provision.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Repairs & Maintenance Ledger Extract (Note 24) & Vendor Voucher R&M-418',
    category: 'Vouching & Capex vs Revenue',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Accounts Payable & Plant Engineering File — Kaveri Agro-Engineering Ltd.',
    referenceNo: 'KAEP-RM-VCH-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Pairs directly with EX-01 to prove the hidden twist: Note 24 Repairs & Maintenance (₹148.00 L) embeds Vendor Invoice R&M-418 (₹84.00 L excluding GST, dated 01 Oct 2025) from Kirloskar Precision Tools Ltd. for the supply, erection, and commissioning of a brand-new Automated CNC Hydraulic Press (CNC-HP-09) increasing capacity by 28% with a 10-year useful life—improperly expensed as "Annual Plant Overhaul & Repair".',
    summary:
      'Detailed breakdown of ₹148.00 Lakhs Repairs & Maintenance expense and underlying vendor tax invoice + engineer commissioning certificate for Voucher R&M-418.',
    sections: [
      {
        heading: '1. Note 24 — Repairs & Maintenance (Machinery) Summary (FY 2025–26)',
        paragraphs: [
          'Routine Preventive Maintenance, Consumables & Spare Parts (142 small vouchers vouched cleanly): ₹64.00 Lakhs.',
          'Voucher R&M-418 (Posted 01 October 2025 — Ledger Narration: "Annual Plant Overhaul & Repair — Machining Shop"): ₹84.00 Lakhs (Total Note 24 Repairs = ₹148.00 Lakhs).',
        ],
      },
      {
        heading: '2. Underlying Supporting Documents for Voucher R&M-418 (₹84.00 Lakhs)',
        paragraphs: [
          'Tax Invoice #KPT/25-26/8841 issued by Kirloskar Precision Tools Ltd. (Dated 01 October 2025): Basic Cost ₹78.00 Lakhs + Installation, Foundation & Commissioning Charges ₹6.00 Lakhs = Total Capital Cost ₹84.00 Lakhs (IGST ₹15.12 L availed properly in Input Credit Register).',
          'Plant Chief Engineer’s Commissioning Certificate (01 October 2025): "New Automated CNC Hydraulic Press (Model CNC-HP-09, Serial #HP09-441) erected, tested, and put to commercial use on 01 October 2025. Increases machining throughput capacity by 28% over an estimated useful life of 10 years."',
          'Internal Note Found Attached to Voucher: "Expensed to Repairs Account to avoid exceeding FY 2025–26 ₹100.00 L Board Capital Expenditure Sanction Ceiling (already ₹92.00 L utilised elsewhere)."',
        ],
      },
    ],
  },
];
