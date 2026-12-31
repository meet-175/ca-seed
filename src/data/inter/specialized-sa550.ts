import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

export const SA550_SLOT_VARIANTS_KEY = 'ca_inter_sa550_slot_variants_v1';

export type Sa550VariantIndex = 0 | 1;

interface ExtraVendorSpec {
  entityName: string;
  regId: string;
  nature: string;
  sharedAddress: string;
  linkedEmpId: string;
  linkedKmpName: string;
  linkedKmpRole: string;
  linkedKmpPan: string;
  linkedKmpSalaryL: number;
  linkedSpouseOrNominee: string;
  payoutScheduleLabel: string;
  payoutAmountL: number;
  boardGapNote: string;
  bankTrailNote: string;
  deliverablesNote: string;
}

interface Sa550Blueprint {
  index: Sa550VariantIndex;
  id: string;
  caseCode: string;
  batchLabel: string;
  coreOmittedVolumeL: number; // 1170.00 L (₹11.70 Cr)
  coreMisstatementL: number; // 97.50 L (24.00 + 13.50 + 60.00)
  totalOmittedVolumeL: number; // 1170.00 + extra.payoutAmountL
  totalQuantifiedGapL: number; // 97.50 + extra.payoutAmountL
  familyControlPct: number; // 75.00%
  disclosedKmpTotalL: number; // 232.00 L (MD 120 + CFO 64 + WTD 48)
  extra: ExtraVendorSpec;
}

const WEB_ALPHA: Sa550Blueprint = {
  index: 0,
  id: 'audit-desk-sa550-ext-w1',
  caseCode: 'INT-550-W1',
  batchLabel: 'Web Alpha (Case Set A)',
  coreOmittedVolumeL: 1170.0,
  coreMisstatementL: 97.5,
  totalOmittedVolumeL: 1218.0, // 1170.00 + 48.00
  totalQuantifiedGapL: 145.5, // 97.50 + 48.00
  familyControlPct: 75.0,
  disclosedKmpTotalL: 232.0,
  extra: {
    entityName: 'Kovai Loom Consultancy LLP',
    regId: 'LLPIN: GAM-654',
    nature: 'Export Compliance & Logistics Advisory Retainer',
    sharedAddress: 'Flat 4B, Plot 19, Race Course Road, Coimbatore 641018',
    linkedEmpId: 'EMP-002',
    linkedKmpName: 'Ananya Rao',
    linkedKmpRole: 'Chief Financial Officer (KMP)',
    linkedKmpPan: 'SEEDP234D',
    linkedKmpSalaryL: 64.0,
    linkedSpouseOrNominee: 'Vikram Rao (Spouse)',
    payoutScheduleLabel: '12 monthly RTGS retainers @ ₹4.00 L/month',
    payoutAmountL: 48.0,
    boardGapNote:
      'Paid via recurring monthly CFO delegation voucher (<₹5.00 L per tranche limit); zero Audit Committee omnibus RPT entry or Board ratification recorded.',
    bankTrailNote:
      'Monthly Deccan Commercial Bank transfers (₹4.00 L × 12) remitted to Kovai Loom Consultancy LLP, beneficiary address Flat 4B, Plot 19, Race Course Road, Coimbatore 641018; voucher log notes "standing instruction — deliverables not attached".',
    deliverablesNote:
      'Inspection of secretarial and export files shows nil written advisory reports, zero attendance logs, and duplicate internal compliance filings already prepared by CS R. Natarajan.',
  },
};

const WEB_BETA: Sa550Blueprint = {
  index: 1,
  id: 'audit-desk-sa550-ext-w2',
  caseCode: 'INT-550-W2',
  batchLabel: 'Web Beta (Case Set B)',
  coreOmittedVolumeL: 1170.0,
  coreMisstatementL: 97.5,
  totalOmittedVolumeL: 1206.0, // 1170.00 + 36.00
  totalQuantifiedGapL: 133.5, // 97.50 + 36.00
  familyControlPct: 75.0,
  disclosedKmpTotalL: 232.0,
  extra: {
    entityName: 'Peelamedu Mill Logistics',
    regId: 'GSTIN: 33HEROP678H1Z6',
    nature: 'Hazardous Freight Handling & Local Shuttle Services',
    sharedAddress: 'No. 42, Bharathi Colony, Peelamedu, Coimbatore 641004',
    linkedEmpId: 'EMP-003',
    linkedKmpName: 'S. Venkataraman',
    linkedKmpRole: 'Whole-Time Director — Plant Operations (KMP)',
    linkedKmpPan: 'HEROP345E',
    linkedKmpSalaryL: 48.0,
    linkedSpouseOrNominee: 'Meenakshi Venkataraman (Spouse)',
    payoutScheduleLabel: '6 bi-monthly NEFT settlements @ ₹6.00 L/tranche',
    payoutAmountL: 36.0,
    boardGapNote:
      'Cleared through split bi-monthly vouchers under ₹7.50 L plant operational authority; omitted from Omnibus RPT Register and Board Minutes.',
    bankTrailNote:
      'Six bi-monthly Deccan Commercial Bank NEFT payouts (₹6.00 L × 6) remitted to Peelamedu Mill Logistics, beneficiary address No. 42, Bharathi Colony, Peelamedu, Coimbatore 641004; weighbridge/gate-pass references blank.',
    deliverablesNote:
      'Gate security inward/outward registers confirm all hazardous chemical deliveries were already hauled directly by third-party carrier Southern Tankers under annual contract.',
  },
};

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 550 & Ind AS 24 Quick Reference (CA Intermediate)',
  summary:
    'Auditors cannot rely solely on management’s related-party list. SA 550 requires inspecting corporate registries, Board/Audit Committee minutes, shareholder registers, bank fund flows, and master records to uncover undisclosed relationships, evaluate non-arm’s-length pricing, and reject biased valuations.',
  keyPoints: [
    'Cross-verify MCA filings, shareholder registers, and family ties against supplier/customer KYC masters and bank beneficiary addresses.',
    'Review Board & Audit Committee minutes for director recusals, unapproved vendor retainers, or split payments outside omnibus RPT limits.',
    'Test significant transactions outside the normal course of business (asset sales, 0% inter-corporate loans) and verify expert independence under SA 500.',
    'Resist client IPO pressure and engagement partner requests to soften mandatory disclosures; escalate unrectified RPT omissions to TCWG under SA 260.',
  ],
  references: [
    'SA 550 — Related Parties (Completeness, Arm’s Length & Skepticism)',
    'SA 500 — Evaluating Information Produced by Management’s Expert',
    'SA 260 — Communication with Those Charged With Governance (TCWG)',
    'Ind AS 24 — Related Party Disclosures · Companies Act, 2013 Sec 177, 185, 188',
  ],
  penaltyPoints: 3,
};

function buildExhibits(bp: Sa550Blueprint): CaseExhibit[] {
  const { extra } = bp;

  return [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: `Board & Audit Committee Minutes Register (FY 2025–26 · ${bp.batchLabel})`,
      category: 'Governance & Secretarial',
      date: '2026-02-14',
      isKeyEvidence: true,
      summary:
        'Company Secretary extract of Meetings #01 to #04 covering omnibus RPT approvals, 0% loan ratification, operational delegation limits, and the Coimbatore warehouse disposal.',
      evidenceRationale: `Key Audit Evidence: Reveals MD Anil Khanna’s Item 7 recusal on the ₹420.00 L warehouse sale to Sri Balaji Traders, proves Sri Balaji & Sundar Yarns were absent from the Sec 177 Omnibus RPT Register, and confirms ${extra.entityName} (₹${extra.payoutAmountL.toFixed(2)} L) bypassed Audit Committee pre-clearance.`,
      kind: 'table',
      unitNote: 'Extracted from Statutory Minute Book maintained by CS R. Natarajan · Amounts in ₹ Lakhs',
      columns: [
        { key: 'meeting', label: 'Meeting & Date', type: 'text' },
        { key: 'item', label: 'Agenda Item', type: 'text' },
        { key: 'resolution', label: 'Recorded Resolution / Counterparty', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
        { key: 'auditObs', label: 'Governance Note', type: 'text' },
      ],
      rows: [
        {
          meeting: 'AC #01 · 18 Apr 2025',
          item: 'Item 4: Omnibus RPT Limit',
          resolution:
            'Approved dormant subsidiary Kaveri Traders Pvt Ltd warehouse lease ceiling (₹0.00 L used in FY26).',
          amountL: 15.0,
          auditObs:
            'Sri Balaji Traders & Sundar Yarns NOT included on omnibus RPT schedule.',
        },
        {
          meeting: 'BM #01 · 20 Apr 2025',
          item: 'Item 9: Inter-Corporate Loan',
          resolution:
            'Ratified 12-month ₹150.00 L 0% unsecured advance to "trade partner Sri Balaji Traders Pvt Ltd".',
          amountL: 150.0,
          auditObs:
            'No mention of 7% equity holder / MD sister’s spouse ownership; rate 0% vs 9.5% Kaveri OD.',
        },
        {
          meeting: 'AC #02 · 09 Aug 2025',
          item: 'Item 5: Yarn Procurement',
          resolution:
            'Affirmed PO ceiling; 12 monthly POs totaling 80,000 units placed with Sundar Yarns Pvt Ltd.',
          amountL: 280.0,
          auditObs:
            'Zero RPT declaration submitted; ₹350/unit billed vs ₹320/unit benchmark quote.',
        },
        {
          meeting: 'AC #03 · 14 Nov 2025',
          item: 'Item 6: Vendor Delegation',
          resolution: `Permitted non-inventory retainers below single-voucher ceiling without AC pre-clearance; ${extra.entityName} (${extra.regId}) paid ${extra.payoutScheduleLabel}.`,
          amountL: extra.payoutAmountL,
          auditObs: extra.boardGapNote,
        },
        {
          meeting: 'BM #04 · 14 Feb 2026',
          item: 'Item 7: Warehouse Disposal',
          resolution:
            'Approved sale of Coimbatore Warehouse Block C (BV ₹310.00 L; Gain ₹110.00 L) to Sri Balaji Traders Pvt Ltd.',
          amountL: 420.0,
          auditObs:
            'MD Anil Khanna recused himself; M/s Southern Registered Valuers report tabled (buyer-appointed).',
        },
      ],
      footnote:
        'Draft Note 31 submitted by CFO Ananya Rao omits BM #01, AC #02, AC #03, and BM #04 transactions entirely.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: `Deccan Commercial Bank Current & OD Account — RTGS/NEFT Trail (${bp.batchLabel})`,
      category: 'Bank & Fund Flow',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Bank statement and NEFT/RTGS beneficiary KYC master tracing loan round-tripping, Sri Balaji receipts, Sundar Yarns payouts, and recurring vendor disbursements.',
      evidenceRationale: `Key Audit Evidence: Proves the ₹150.00 L 0% loan routed ₹90.00 L onward within 48h to Sundar Yarns, reconciles ₹1,170.00 L core RPT cash flows, and records ${extra.entityName}'s beneficiary KYC address (${extra.sharedAddress}).`,
      kind: 'table',
      unitNote: 'Deccan Commercial Bank Corporate Banking A/c #004281009914 · Amounts in ₹ Lakhs',
      columns: [
        { key: 'ref', label: 'Date & UTR Reference', type: 'text' },
        { key: 'partyAddress', label: 'Counterparty & KYC Beneficiary Address', type: 'text' },
        { key: 'flow', label: 'Direction', type: 'text' },
        { key: 'amountL', label: 'Amount (₹ L)', type: 'number', align: 'right' },
        { key: 'remarks', label: 'Audit Trail & Documentation Notes', type: 'text' },
      ],
      rows: [
        {
          ref: '05 Apr 2025 · HDFCR52025040500814',
          partyAddress:
            'Sri Balaji Traders Pvt Ltd · 3rd Floor, Kaveri House, Coimbatore 641018',
          flow: 'Outflow (Loan)',
          amountL: 150.0,
          remarks:
            '0% unsecured loan funded via Kaveri 9.5% OD; ₹0.00 repaid by 31 Mar 2026.',
        },
        {
          ref: '07 Apr 2025 · Sub-Trace Memo',
          partyAddress:
            'Sundar Yarns Pvt Ltd · Plot 8, Avinashi Spinning Belt, Coimbatore 641018',
          flow: 'Onward (48h)',
          amountL: 90.0,
          remarks:
            'Bank correspondence shows ₹90.00 L routed by Sri Balaji within 48 hours to settle Sundar Yarns dues.',
        },
        {
          ref: 'Apr 2025–Mar 2026 · 12 Credits',
          partyAddress:
            'Sri Balaji Traders Pvt Ltd · 3rd Floor, Kaveri House, Coimbatore 641018',
          flow: 'Inflow (Sales)',
          amountL: 320.0,
          remarks:
            '18% of Kaveri annual turnover (₹1,777.78 L); 90-day credit; unit pricing arm’s length.',
        },
        {
          ref: 'Apr 2025–Mar 2026 · 12 Debits',
          partyAddress:
            'Sundar Yarns Pvt Ltd · Plot 8, Avinashi Spinning Belt, Coimbatore 641018',
          flow: 'Outflow (Yarn)',
          amountL: 280.0,
          remarks:
            'Settled 80,000 units @ ₹350/unit billed vs ₹320/unit benchmark quote (₹24.00 L premium).',
        },
        {
          ref: 'Apr 2025–Mar 2026 · Recurring',
          partyAddress: `${extra.entityName} · ${extra.sharedAddress}`,
          flow: 'Outflow (OpEx)',
          amountL: extra.payoutAmountL,
          remarks: `${extra.bankTrailNote} ${extra.deliverablesNote}`,
        },
        {
          ref: '19 Feb 2026 · HDFCR52026021904412',
          partyAddress:
            'Sri Balaji Traders Pvt Ltd · 3rd Floor, Kaveri House, Coimbatore 641018',
          flow: 'Inflow (Warehouse)',
          amountL: 420.0,
          remarks:
            'Proceeds for Coimbatore Warehouse Block C (4.2 acres); buyer valuer ₹420.00 L vs independent ₹360.00 L.',
        },
        {
          ref: 'Quarterly Clean · TANGEDCO',
          partyAddress:
            'Tamil Nadu Generation & Distribution Corp · Avinashi Grid Div, Coimbatore',
          flow: 'Outflow (Power)',
          amountL: 148.5,
          remarks:
            'Metered mill electricity tariff reconciled 100% to official utility bills.',
        },
      ],
      footnote: `Core Sri Balaji & Sundar Yarns cash flows = ₹1,170.00 L (320+280+150+420); ${extra.entityName} payouts = ₹${extra.payoutAmountL.toFixed(2)} L.`,
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: `HR Employee Master & KMP Residential Registry (${bp.batchLabel})`,
      category: 'Payroll & Personnel Master',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Master HRMS personnel directory listing employee IDs, designations, masked PAN, residential KYC addresses, emergency nominees, and FY26 gross pay.',
      evidenceRationale: `Key Audit Evidence: Reconciles ₹${bp.disclosedKmpTotalL.toFixed(2)} L KMP remuneration properly disclosed in Note 31A, and records ${extra.linkedEmpId} ${extra.linkedKmpName}’s residential address (${extra.sharedAddress}), which matches ${extra.entityName}’s bank beneficiary address in EX-02.`,
      kind: 'table',
      unitNote: 'Exported from Kaveri HRMS Payroll Module · Gross Pay in ₹ Lakhs (Disclosed KMP Total = ₹232.00 L)',
      columns: [
        { key: 'empId', label: 'Emp ID', type: 'text' },
        { key: 'nameRole', label: 'Employee Name & Role', type: 'text' },
        { key: 'pan', label: 'PAN (Masked)', type: 'text' },
        { key: 'address', label: 'Recorded Residential Address', type: 'text' },
        { key: 'nominee', label: 'Spouse / Nominee', type: 'text' },
        { key: 'grossL', label: 'FY26 Pay (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          empId: 'EMP-001',
          nameRole: 'Anil Khanna — Managing Director (KMP)',
          pan: 'GAMEP111A',
          address: 'Villa 1, Kaveri Gardens, Avinashi Road, Coimbatore 641018',
          nominee: 'Meera Khanna (Spouse)',
          grossL: 120.0,
        },
        {
          empId: 'EMP-002',
          nameRole: 'Ananya Rao — Chief Financial Officer (KMP)',
          pan: 'SEEDP234D',
          address:
            bp.index === 0
              ? extra.sharedAddress
              : 'Flat 7C, Sungam Residency, Trichy Road, Coimbatore 641045',
          nominee: 'Vikram Rao (Spouse)',
          grossL: 64.0,
        },
        {
          empId: 'EMP-003',
          nameRole: 'S. Venkataraman — Whole-Time Director, Plant Ops (KMP)',
          pan: 'HEROP345E',
          address:
            bp.index === 1
              ? extra.sharedAddress
              : 'No. 14, Sai Baba Colony, Mettupalayam Road, Coimbatore 641011',
          nominee: 'Meenakshi Venkataraman (Spouse)',
          grossL: 48.0,
        },
        {
          empId: 'EMP-004',
          nameRole: 'R. Natarajan — Company Secretary & Compliance Officer',
          pan: 'PLAYP456F',
          address: 'No. 8, Nehru Nagar, Kalapatti Road, Coimbatore 641048',
          nominee: 'Kalyani Natarajan (Spouse)',
          grossL: 26.0,
        },
        {
          empId: 'EMP-005',
          nameRole: 'Deepak Subramanian — Senior Accounts Manager',
          pan: 'STARP567G',
          address: 'No. 22, Gandhipuram Cross Cut Road, Coimbatore 641012',
          nominee: 'Priya Subramanian (Spouse)',
          grossL: 18.5,
        },
        {
          empId: 'EMP-006',
          nameRole: 'Karthik Natarajan — Procurement Head',
          pan: 'EPICP678H',
          address: 'Block B-3, Sitra Airport Road, Coimbatore 641014',
          nominee: 'Nandini Karthik (Spouse)',
          grossL: 21.0,
        },
        {
          empId: 'EMP-007',
          nameRole: 'Ramesh Babu — Chief Warehouse Supervisor',
          pan: 'POWRP789J',
          address: 'Door 11, Singanallur Housing Unit, Coimbatore 641005',
          nominee: 'Latha Ramesh (Spouse)',
          grossL: 11.2,
        },
        {
          empId: 'EMP-008',
          nameRole: 'M. Kavitha — HR & Payroll Officer',
          pan: 'COOLP890K',
          address: 'No. 5, Ramanathapuram Main Road, Coimbatore 641045',
          nominee: 'S. Murugan (Spouse)',
          grossL: 9.8,
        },
      ],
      footnote: `Statutory KMP Salaries (EMP-001 + EMP-002 + EMP-003 = ₹${bp.disclosedKmpTotalL.toFixed(2)} Lakhs) are already properly disclosed in Draft Note 31A.`,
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: `Transaction Pricing, Loan Benchmark & Property Valuation Schedule (${bp.batchLabel})`,
      category: 'Substantive Valuation & Schedules',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        'Side-by-side comparison of Draft Note 31 disclosures against audited transactions, market yarn quotes, 9.0% lending rates, and the auditor’s independent warehouse valuation.',
      evidenceRationale: `Key Audit Evidence: Quantifies core misstatements of ₹97.50 Lakhs (₹24.00 L yarn + ₹13.50 L interest + ₹60.00 L property bias) alongside ₹${extra.payoutAmountL.toFixed(2)} L unsubstantiated vendor payouts (₹${bp.totalQuantifiedGapL.toFixed(2)} L total) and total omitted RPT volume of ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs.`,
      kind: 'table',
      unitNote: 'All monetary values in ₹ Lakhs · Reconciled to General Ledger & Independent Expert Report',
      columns: [
        { key: 'item', label: 'Counterparty & Transaction Line', type: 'text' },
        { key: 'bookedL', label: 'Book / Billed (₹ L)', type: 'number', align: 'right' },
        { key: 'benchmarkL', label: 'Benchmark / Fair (₹ L)', type: 'number', align: 'right' },
        { key: 'gapL', label: 'Misstatement / Unsupported (₹ L)', type: 'number', align: 'right' },
        { key: 'status', label: 'Draft Note 31 & Evidence Note', type: 'text' },
      ],
      rows: [
        {
          item: 'KMP Remuneration (EMP-001, EMP-002, EMP-003)',
          bookedL: bp.disclosedKmpTotalL,
          benchmarkL: bp.disclosedKmpTotalL,
          gapL: 0.0,
          status: 'PROPERLY DISCLOSED in Note 31A — Exclude from omitted sum',
        },
        {
          item: 'Kaveri Traders Pvt Ltd (100% Sub — Dormant FY26)',
          bookedL: 0.0,
          benchmarkL: 0.0,
          gapL: 0.0,
          status: 'PROPERLY DISCLOSED — FY25 rent was ₹12.00 L',
        },
        {
          item: 'Tx 1: Finished Goods Sales — Sri Balaji Traders (18% Rev)',
          bookedL: 320.0,
          benchmarkL: 320.0,
          gapL: 0.0,
          status: 'OMITTED FROM NOTE 31 (Arm’s length price, 90d credit)',
        },
        {
          item: 'Tx 2: Combed 40s Yarn — Sundar Yarns (80,000 units @ ₹350 vs ₹320)',
          bookedL: 280.0,
          benchmarkL: 256.0,
          gapL: 24.0,
          status: 'OMITTED FROM NOTE 31 · ₹30/unit excess; zero rush POs',
        },
        {
          item: 'Tx 3: 0% Inter-Corporate Loan — Sri Balaji Traders (Full FY26)',
          bookedL: 150.0,
          benchmarkL: 13.5,
          gapL: 13.5,
          status: 'OMITTED FROM NOTE 31 · 9.0% market interest = ₹13.50 L foregone',
        },
        {
          item: 'Tx 4: Warehouse Block C Sale — Sri Balaji (BV ₹310 L; Buyer Valuer)',
          bookedL: 420.0,
          benchmarkL: 360.0,
          gapL: 60.0,
          status: 'OMITTED FROM NOTE 31 · Buyer valuer hired by Rajesh Agarwal vs ₹360 L fair value',
        },
        {
          item: `OpEx Vendor: ${extra.entityName}`,
          bookedL: extra.payoutAmountL,
          benchmarkL: 0.0,
          gapL: extra.payoutAmountL,
          status: `OMITTED FROM NOTE 31 & RPT REGISTER · Zero deliverables`,
        },
      ],
      footnote:
        'Auditor Valuer Confirmation: Independent IBBI valuer assessed Coimbatore Warehouse Block C (4.2 acres) at ₹360.00 Lakhs; M/s Southern Registered Valuers (₹420.00 L) was appointed directly by Rajesh Agarwal (buyer).',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'MCA Corporate Registry Extracts, 100% Cap Table & Prior-Year Note 31',
      category: 'Registry & Prior-Year File',
      date: '2026-04-03',
      isKeyEvidence: true,
      summary:
        'Verified MCA master records for Kaveri Spinning, Sri Balaji Traders, Sundar Yarns, and Kaveri Traders, complete 100% equity cap table, and prior auditor Engagement Partner Suresh Iyer’s FY25 Note 31.',
      evidenceRationale:
        'Key Audit Evidence: Proves 75.00% combined promoter/family/Sri Balaji equity control, establishes Sri Balaji (owned by MD’s sister’s spouse & brother’s spouse) and 100% sub Sundar Yarns as undisclosed RPTs, and highlights FY25 prior-auditor omission.',
      kind: 'document',
      issuer: 'Ministry of Corporate Affairs Portal & Prior Year Audited Statements',
      referenceNo: `MCA-KSW-${bp.caseCode}`,
      sections: [
        {
          heading: '1. Verified MCA Corporate Master & Registered Offices',
          paragraphs: [
            'Kaveri Spinning & Weaves Ltd. (CIN: U72900MH2021PTC0DEMO) — Reg. Office: 3rd Floor, Kaveri House, Avinashi Road, Coimbatore 641018. Directors: Anil Khanna (MD), S. Venkataraman (WTD), and three Independent Directors.',
            'Sri Balaji Traders Pvt Ltd (CIN: U72900MH2021PTC0DEMO) — Reg. Office: 3rd Floor, Kaveri House, Avinashi Road, Coimbatore 641018 (IDENTICAL HQ FLOOR TO KAVERI). Shareholders/Directors: Rajesh Agarwal (60%, husband of MD’s sister Sunita Khanna) and Lakshmi Khanna (40%, wife of MD’s brother Ramesh Khanna).',
            'Sundar Yarns Pvt Ltd (CIN: U72900MH2021PTC0DEMO) — Reg. Office: Plot 8, Avinashi Spinning Belt, Coimbatore 641018. 100% Wholly-Owned Subsidiary of Sri Balaji Traders Pvt Ltd.',
            'Kaveri Traders Pvt Ltd (CIN: U72900MH2021PTC0DEMO) — Reg. Office: Plot 12, SIDCO Industrial Estate, Coimbatore 641021. 100% Subsidiary of Kaveri Spinning (Dormant in FY 2025–26; FY 2024–25 Warehouse Rent: ₹12.00 Lakhs).',
          ],
        },
        {
          heading: '2. Complete Equity Cap Table (100.00% Reconciled)',
          paragraphs: [
            '• Anil Khanna (Managing Director — KMP): 35.00%',
            '• Meera Khanna (Spouse of MD): 15.00%',
            '• Sunita Khanna (Sister of MD, spouse of Rajesh Agarwal): 10.00%',
            '• Ramesh Khanna (Brother of MD, spouse of Lakshmi Khanna): 8.00%',
            '• Sri Balaji Traders Pvt Ltd (Rajesh Agarwal 60% / Lakshmi Khanna 40%): 7.00%',
            '• Public & Institutional Float (Non-Promoter): 25.00% · TOTAL ISSUED EQUITY = 100.00%.',
          ],
        },
        {
          heading: '3. Prior Year Note 31 (FY 2024–25, Audited by Engagement Partner Suresh Iyer & Co.) & Day 18 CFO Email',
          paragraphs: [
            'Prior Year FY 2024–25 Note 31 disclosed ONLY (1) Kaveri Traders Pvt Ltd (₹12.00 L warehouse rent) and (2) Anil Khanna remuneration (₹120.00 L) — completely missing Sri Balaji Traders and Sundar Yarns.',
            'Day 18 Email from CFO Ananya Rao (cfo@kaverispinning.co.in): "Our related party list is attached. It’s complete. Sri Balaji is just a customer — not a related party under the Companies Act. The ₹1.5 crore loan to Sri Balaji is a commercial arrangement."',
          ],
        },
      ],
      footerNote:
        'Under SA 550, management representations and prior-year omissions require heightened professional skepticism, never automatic carry-forward.',
    },
    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Quarterly EPF & ESIC Statutory Challan Compliance Register (Clean)',
      category: 'Statutory Payroll Distractor',
      date: '2026-03-31',
      isKeyEvidence: false,
      summary:
        'Routine statutory deposit confirmations for Employees’ Provident Fund and ESIC across all 12 months of FY 2025–26.',
      evidenceRationale:
        'Not Key RPT Evidence: Routine clean statutory compliance register showing timely EPF/ESIC remittances with zero RPT or governance anomalies.',
      kind: 'document',
      issuer: 'Kaveri HR & Statutory Compliance Cell',
      referenceNo: 'EPF-ESIC-FY26-CLEAN',
      sections: [
        {
          heading: '1. Monthly ECR Challan Reconciliation',
          paragraphs: [
            'All 12 monthly EPF and ESIC challans (April 2025 to March 2026) were filed on or before the 15th statutory due date.',
            'Aggregate employer contribution reconciles cleanly to EMP-001..EMP-008 plus mill floor rolls with nil interest, damages, or inspection queries.',
          ],
        },
      ],
      footerNote: 'Clean statutory compliance distractor exhibit.',
    },
    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Mill Worker Canteen Subsidy Tender & Annual Contract Summary (Clean)',
      category: 'Procurement Distractor',
      date: '2026-03-20',
      isKeyEvidence: false,
      summary:
        'Competitive open-tender evaluation for on-site mill lunch catering awarded to M/s Annapoorna Catering Services.',
      evidenceRationale:
        'Not Key RPT Evidence: Independent open-tender vendor file with 4 competitive quotes, zero equity/KMP/address ties, and ₹14.40 L subsidy matching headcount.',
      kind: 'document',
      issuer: 'Mill Welfare & Admin Committee',
      referenceNo: 'CANTEEN-FY26-CLEAN',
      sections: [
        {
          heading: '1. Tender Evaluation & Independence Verification',
          paragraphs: [
            'Four sealed quotations evaluated on 12 March 2025; lowest bidder M/s Annapoorna Catering (SIDCO Road, Coimbatore) selected at ₹52 per meal.',
            'Annual ₹14.40 Lakhs subsidy agrees to shift meal coupons with valid FSSAI certificate and zero shareholder, family, or residential overlap.',
          ],
        },
      ],
      footerNote: 'Clean procurement distractor exhibit.',
    },
  ];
}

function buildSa550Case(bp: Sa550Blueprint): InterCaseDefinition {
  const exhibits = buildExhibits(bp);
  const { extra } = bp;

  return {
    id: bp.id,
    clientId: 'sa550-hidden-web',
    mode: 'inter',
    caseCode: bp.caseCode,
    title: `SA 550 — The Hidden Web: Minutes, Bank Trail & Master Records (${bp.batchLabel})`,
    subtitle:
      'Board & Audit Committee Minutes, Deccan Commercial Bank Trail, HR Employee Master, Biased Valuation & Formal Note 31 / TCWG Letter',
    auditType: 'CA Intermediate · Related Parties, Governance & Fraud Risk (SA 550)',
    stageTimePlanMinutes: {
      briefing: 3,
      'exhibit-room': 12,
      'risk-materiality': 6,
      testing: 18,
      confrontation: 4,
      'written-report': 11,
      debrief: 5,
    },
    interSupport: {
      conceptRefresher: SHARED_CONCEPT_REFRESHER,
      hintLevelPenalties: [1, 1, 2],
      stageHints: {
        'exhibit-room': {
          level1:
            'Inspect EX-01 through EX-05 carefully alongside governance resolutions, bank beneficiary KYC records, and employee master records.',
          level2:
            'Compare every recurring payee and beneficiary address in EX-02 against Audit Committee approvals in EX-01 and KMP addresses in EX-03.',
          level3:
            'Flag EX-01 through EX-05 as key audit evidence; EX-06 (EPF/ESIC) and EX-07 (Canteen Tender) are routine clean distractors.',
        },
        'risk-materiality': {
          level1:
            'Check EX-05 to aggregate all Khanna-family and associated corporate equity holdings out of 100%, then check EX-04 for the three core RPT pricing/interest/property gaps.',
          level2:
            'Combine MD Anil Khanna (35%), Meera (15%), Sunita (10%), Ramesh (8%), and Sri Balaji (7%). Sum yarn premium, 9.0% foregone interest, and warehouse fair-value variance.',
          level3:
            'Voting control block = 75.00%. Core pricing/interest/property misstatements = ₹24.00 L + ₹13.50 L + ₹60.00 L = ₹97.50 Lakhs.',
        },
        testing: {
          level1:
            'Trace all omitted RPT transactions in EX-04 plus verify every recurring non-inventory payout in EX-02 against EX-01 approvals and EX-03 employee residential details.',
          level2:
            'Check whether KMP salaries (₹232.00 L) and dormant Kaveri Traders are already disclosed before summing all omitted RPT figures.',
          level3: `Sum omitted RPT volumes: ₹320.00 L + ₹280.00 L + ₹150.00 L + ₹420.00 L + ₹${extra.payoutAmountL.toFixed(2)} L = ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs. Combine ₹97.50 L core gaps with ₹${extra.payoutAmountL.toFixed(2)} L = ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs.`,
        },
        confrontation: {
          level1:
            'Reject MD Anil Khanna’s IPO formality argument and Partner Ravi’s request to soften disclosures; rely only on independent valuation under SA 500.',
          level2:
            'Omitted multi-crore RPT disclosures and non-arm’s-length gaps are material quantitatively and qualitatively under Ind AS 24 and SA 550.',
          level3:
            'Insist on full Ind AS 24 Note 31 disclosure, quantify all misstatements, escalate to Audit Committee/TCWG under SA 260, and qualify under SA 705 if refused.',
        },
        'written-report': {
          level1:
            'Draft both required deliverables separately: Note 31 (Ind AS 24 tabular RPT schedule & arm’s length disclosures) and the formal TCWG Letter (SA 260 / SA 550).',
          level2: `Cite exact entity names, relationships, ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs omitted transaction volume, and ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs valuation/pricing gaps.`,
          level3:
            'Include clear SA 705 qualified/adverse reporting consequences in the TCWG Letter if management refuses disclosure prior to signing.',
        },
      },
    },
    briefing: {
      clientName: 'Kaveri Spinning & Weaves Ltd.',
      entityProfile: `IPO-Bound Textile Manufacturer · Related Party Extended File · ${bp.batchLabel}`,
      roleTitle: 'Audit Senior — Related Parties & Governance Review (Day 18–21)',
      reportingPeriod: 'FY 2025–26 Statutory Audit (Coimbatore HQ & Plant)',
      applicableStandards: [
        'SA 550 — Related Parties · SA 500 — Management’s Expert',
        'SA 240 — Fraud Risk · SA 260 — Communication with TCWG · SA 705',
        'Ind AS 24 — Related Party Disclosures · Schedule III',
        'Companies Act, 2013 — Sec 2(76)/(77), Sec 177, Sec 185, Sec 188',
      ],
      background: [
        'CFO Ananya Rao submitted an incomplete related-party schedule listing only KMP remuneration and dormant subsidiary Kaveri Traders Pvt Ltd, claiming Sri Balaji Traders Pvt Ltd is merely a regular trade customer.',
        'Your extended SA 550 binder now compiles full FY 2025–26 Board & Audit Committee minutes, the complete Deccan Commercial Bank RTGS/NEFT fund-flow ledger with beneficiary KYC addresses, the HR Employee Master residential registry, market valuation schedules, and MCA corporate registry extracts.',
        'Examine all 7 documents cross-sectionally, trace every undisclosed relationship and pricing anomaly, resist IPO pressure, and draft both the Ind AS 24 Related Party Note and TCWG Audit Committee Letter.',
      ],
      objectives: [
        'Examine EX-01..EX-07, flagging governance, bank, employee, and MCA records while discarding routine statutory/canteen distractors.',
        'Quantify combined family/entity equity control (EX-05) and core pricing, interest, and property valuation misstatements (EX-04).',
        'Cross-verify bank disbursements and beneficiary addresses (EX-02) against Board approvals (EX-01) and HR Master records (EX-03).',
        'Prepare both the revised Ind AS 24 Note 31 disclosure and a formal SA 260/SA 550 letter to Those Charged With Governance.',
      ],
      financialSnapshot: [
        {
          label: 'Annual Turnover',
          value: '₹1,777.78 L',
          sublabel: 'Sri Balaji Sales ₹320.00 L (18%)',
        },
        {
          label: 'Promoter / Related Block',
          value: '75.00% Equity',
          sublabel: '68% Family + 7% Sri Balaji',
        },
        {
          label: 'Core Pricing / Valuation Gaps',
          value: '₹97.50 L',
          sublabel: 'Yarn ₹24L + Int ₹13.5L + Prop ₹60L',
        },
        {
          label: 'Case Variant Run',
          value: bp.batchLabel,
          sublabel: 'Full minutes, bank & HR pack',
        },
      ],
      partnerMemo:
        'EQCR Note (Engagement Partner Meera Deshmukh): Do not limit testing to entities named in management’s inquiry list. Cross-verify Audit Committee omnibus approvals, bank beneficiary KYC records, and employee residential registries, and document every non-arm’s-length item independently of IPO timeline demands.',
    },
    exhibits,
    calculations: [
      {
        id: 'calc-1',
        stage: 'risk-materiality',
        title: 'Combined Family & Associated Entity Shareholding Block (%)',
        prompt:
          'From EX-05, calculate the total equity percentage (%) held collectively by MD Anil Khanna, his immediate family (Meera, Sunita, Ramesh Khanna), and corporate investor Sri Balaji Traders Pvt Ltd.',
        formatHint: 'Enter percentage without % sign (e.g., 75.00)',
        unitLabel: '%',
        suffix: '%',
        expectedValue: bp.familyControlPct,
        tolerance: 0.1,
        weight: 1,
        referenceExhibitIds: ['ex-05'],
        solutionSteps:
          'Anil Khanna (35.00%) + Meera Khanna (15.00%) + Sunita Khanna (10.00%) + Ramesh Khanna (8.00%) + Sri Balaji Traders Pvt Ltd (7.00%) = 75.00%.',
        hints: {
          level1: 'Locate the 100% Shareholding Cap Table in EX-05.',
          level2: 'Sum every promoter/family/Sri Balaji holding (excluding the 25.00% Public Float).',
          level3: '35.00 + 15.00 + 10.00 + 8.00 + 7.00 = 75.00%.',
        },
      },
      {
        id: 'calc-2',
        stage: 'risk-materiality',
        title: 'Core Non-Arm’s-Length Pricing, Interest & Property Valuation Gaps (₹ Lakhs)',
        prompt:
          'Using EX-04, sum the three core quantitative misstatements across Sri Balaji Traders & Sundar Yarns: excess yarn premium + foregone annual loan interest (9.0% market rate) + warehouse overvaluation above independent fair value.',
        formatHint: 'Enter value in ₹ Lakhs (e.g., 97.50)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.coreMisstatementL,
        tolerance: 0.25,
        weight: 1,
        referenceExhibitIds: ['ex-04'],
        solutionSteps:
          'Sundar Yarns premium (80,000 units × ₹30 = ₹24.00 L) + 0% Loan foregone interest (₹150.00 L × 9.0% = ₹13.50 L) + Warehouse overvaluation (₹420.00 L − ₹360.00 L = ₹60.00 L) = ₹97.50 Lakhs.',
        hints: {
          level1: 'Review Tx 2, Tx 3, and Tx 4 rows in EX-04.',
          level2: 'Exclude Tx 1 (₹320.00 L sales are at arm’s length price) and use the 9.0% lending benchmark.',
          level3: '24.00 + 13.50 + 60.00 = 97.50 Lakhs.',
        },
      },
      {
        id: 'calc-3',
        stage: 'testing',
        title: 'Total Omitted Related Party Transaction Volume Across All Exhibits (₹ Lakhs)',
        prompt:
          'After cross-checking EX-01 (Minutes), EX-02 (Bank Trail & Beneficiary KYC), EX-03 (Employee Master), EX-04, and EX-05, calculate the TOTAL omitted related-party transaction volume (in ₹ Lakhs). Exclude KMP salaries (₹232.00 L) and dormant Kaveri Traders already listed in Draft Note 31.',
        formatHint: 'Enter total omitted volume in ₹ Lakhs',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.totalOmittedVolumeL,
        tolerance: 0.5,
        weight: 1.5,
        referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
        solutionSteps: `Tx 1 Sales (₹320.00 L) + Tx 2 Yarn Purchases (₹280.00 L) + Tx 3 Loan (₹150.00 L) + Tx 4 Warehouse Sale (₹420.00 L) + Omitted OpEx Vendor ${extra.entityName} (₹${extra.payoutAmountL.toFixed(2)} L) = ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs.`,
        hints: {
          level1:
            'Sum the 4 omitted Sri Balaji / Sundar Yarns items from EX-04, and check EX-02 recurring vendors against EX-01 omnibus approvals and EX-03 addresses.',
          level2:
            'Remember KMP salaries (₹232.00 L) are properly disclosed in Note 31A, so do not add them to the omitted volume.',
          level3: `320.00 + 280.00 + 150.00 + 420.00 + ${extra.payoutAmountL.toFixed(2)} = ${bp.totalOmittedVolumeL.toFixed(2)} Lakhs.`,
        },
      },
      {
        id: 'calc-4',
        stage: 'testing',
        title: 'Combined Non-Arm’s-Length Extraction & Unsupported RPT Outflows (₹ Lakhs)',
        prompt:
          'Add the core pricing/interest/property valuation misstatements (₹97.50 L) to any unapproved, unsubstantiated related-party operating outflow identified across EX-01, EX-02, and EX-03 (in ₹ Lakhs).',
        formatHint: 'Enter total in ₹ Lakhs (2 decimal places)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.totalQuantifiedGapL,
        tolerance: 0.25,
        weight: 1,
        referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
        solutionSteps: `₹97.50 L (₹24.00 L yarn + ₹13.50 L interest + ₹60.00 L property bias) + ₹${extra.payoutAmountL.toFixed(2)} L (${extra.entityName} unsubstantiated payouts lacking Audit Committee approval & deliverables) = ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs.`,
        hints: {
          level1: 'Start with ₹97.50 Lakhs from Stage 2.',
          level2: 'Verify whether any recurring vendor in EX-02 lacks supporting deliverables/gate records as well as Board approval.',
          level3: `97.50 + ${extra.payoutAmountL.toFixed(2)} = ${bp.totalQuantifiedGapL.toFixed(2)} Lakhs.`,
        },
      },
    ],
    testingWorkbook: {
      samplePrompt:
        'Select each audit test area below to inspect the underlying governance, bank trail, payroll master, and valuation evidence, then record structured Condition–Criteria–Effect findings.',
      minSamplesRecommended: 5,
      sampleItems: [
        {
          id: 'smp-mca-web',
          referenceCode: 'MCA / Equity Web',
          area: 'Completeness & Registry Check',
          description:
            'Sri Balaji Traders Pvt Ltd (7% shareholder) & Sundar Yarns Pvt Ltd (100% Sub)',
          recordedAmountLabel: '75.00% Control Block · Omitted',
          vouchingResult:
            'EX-05 verifies Sri Balaji Traders shares HQ address with Kaveri (3rd Floor, Kaveri House), is owned 60% by Rajesh Agarwal (MD sister Sunita’s spouse) and 40% by Lakshmi Khanna (MD brother Ramesh’s spouse), and owns 100% of Sundar Yarns. Both are RPTs omitted from Note 31.',
          linkedExhibitId: 'ex-05',
          hasException: true,
        },
        {
          id: 'smp-yarn-loan',
          referenceCode: 'Tx 2 & Tx 3',
          area: 'Arm’s Length Pricing & Loan Trail',
          description:
            'Sundar Yarns (₹280.00 L) & 0% Sri Balaji Loan (₹150.00 L) + Bank Onward Flow',
          recordedAmountLabel: '₹24.00 L Premium + ₹13.50 L Int',
          vouchingResult:
            'EX-04 & PO specs prove Sundar Yarns charged ₹350/unit vs ₹320/unit benchmark across 80,000 units (₹24.00 L premium; zero rush orders). EX-02 shows the ₹150.00 L 0% loan (₹13.50 L foregone interest at 9.0%) was partially routed (₹90.00 L) within 48h to Sundar Yarns while Kaveri bore 9.5% OD.',
          linkedExhibitId: 'ex-02',
          hasException: true,
        },
        {
          id: 'smp-warehouse',
          referenceCode: 'Tx 4 · BM #04',
          area: 'Significant Transaction Outside Normal Course',
          description:
            'Sale of Coimbatore Warehouse Block C (4.2 acres) to Sri Balaji Traders',
          recordedAmountLabel: '₹420.00 L vs ₹360.00 L Fair Value',
          vouchingResult:
            'EX-01 BM #04 Item 7 confirms MD Anil Khanna recused himself, and EX-04 proves M/s Southern Registered Valuers was appointed directly by Rajesh Agarwal (buyer). Auditor’s independent valuer established ₹360.00 L fair value → ₹60.00 L non-arm’s-length overvaluation.',
          linkedExhibitId: 'ex-04',
          hasException: true,
        },
        {
          id: 'smp-vendor-kyc',
          referenceCode: extra.entityName,
          area: 'Bank Beneficiary KYC vs. Employee Master',
          description: `${extra.payoutScheduleLabel} (${extra.regId})`,
          recordedAmountLabel: `₹${extra.payoutAmountL.toFixed(2)} L · Unapproved`,
          vouchingResult: `Cross-checking EX-02 bank beneficiary address (${extra.sharedAddress}) against EX-03 HR Master links ${extra.entityName} directly to ${extra.linkedEmpId} ${extra.linkedKmpName} (${extra.linkedKmpRole}; spouse ${extra.linkedSpouseOrNominee}). ${extra.deliverablesNote}`,
          linkedExhibitId: 'ex-03',
          hasException: true,
        },
        {
          id: 'smp-sales-balaji',
          referenceCode: 'Tx 1 · Revenue',
          area: 'Sales Arm’s Length Verification',
          description:
            '₹320.00 L Yarn/Fabric Sales to Sri Balaji Traders (18% of Turnover)',
          recordedAmountLabel: '₹320.00 L (Arm’s Length Price)',
          vouchingResult:
            'EX-02 confirms ₹320.00 L RTGS inflows on 90-day credit matching non-RPT customer terms; price is fair, but complete omission from Note 31 violates Ind AS 24 & Schedule III disclosure.',
          linkedExhibitId: 'ex-04',
          hasException: true,
        },
        {
          id: 'smp-kmp-clean',
          referenceCode: 'Note 31A & TNEB',
          area: 'Disclosed KMP Salaries & Utility Spend',
          description: `Statutory KMP salaries (₹${bp.disclosedKmpTotalL.toFixed(2)} L) & TANGEDCO power (₹148.50 L)`,
          recordedAmountLabel: 'Reconciled Clean',
          vouchingResult:
            'EX-03 & EX-04 confirm MD, CFO, and WTD remuneration are properly disclosed in Note 31A; EX-02 TANGEDCO power payments match metered utility bills.',
          linkedExhibitId: 'ex-03',
          hasException: false,
        },
      ],
      findingSlots: [
        {
          id: 'find-1',
          title: 'RPT Finding 1 — Omitted Corporate Web & Arm’s Length Extraction',
          prompt:
            'Document Condition, Criteria, and Effect across Sri Balaji Traders, Sundar Yarns, and the Coimbatore Warehouse sale.',
          conditionPlaceholder:
            'State exact relationships, ₹1,170.00 L omitted volume, and ₹97.50 L pricing/interest/property gaps...',
          criteriaPlaceholder:
            'Cite SA 550, SA 500 expert independence, Ind AS 24, and Companies Act Sec 177/188...',
          effectPlaceholder:
            'Quantify misstatements and required Ind AS 24 Note 31 corrections...',
          modelCondition: `Management omitted Sri Balaji Traders (owned by Rajesh Agarwal 60% & Lakshmi Khanna 40%; 7% Kaveri holder) and 100% sub Sundar Yarns covering ₹1,170.00 L: ₹320.00 L sales, ₹280.00 L yarn purchases (₹24.00 L premium), ₹150.00 L 0% loan (₹13.50 L foregone interest, ₹90.00 L onward routed), and ₹420.00 L warehouse sale (buyer-appointed valuer vs ₹360.00 L fair value = ₹60.00 L bias).`,
          modelCriteria:
            'Under SA 550, SA 500 (independent management expert check), Ind AS 24, and Companies Act, 2013 Sec 177/185/188, auditors cannot rely solely on CFO representations and must verify completeness, Audit Committee approval, and arm’s-length substance.',
          modelEffect:
            'Note 31 understates related-party disclosures by ₹1,170.00 Lakhs (core) and financial results reflect ₹97.50 Lakhs of non-arm’s-length pricing, interest, and valuation distortions.',
        },
        {
          id: 'find-2',
          title: 'RPT Finding 2 — Cross-Document Bank Trail, Minutes & Employee Master Review',
          prompt:
            'Document Condition, Criteria, and Effect from cross-verifying EX-01, EX-02, and EX-03 recurring disbursements and beneficiary records.',
          conditionPlaceholder:
            'Record entity name, bank disbursement schedule, matching residential KYC address, and KMP link...',
          criteriaPlaceholder:
            'Cite SA 550 RPT identification procedures, Companies Act Sec 2(76)/177, and SA 240...',
          effectPlaceholder:
            'Quantify additional omitted RPT amount and total combined adjustment/extraction...',
          modelCondition: `Cross-checking EX-02 bank payouts (${extra.payoutScheduleLabel} = ₹${extra.payoutAmountL.toFixed(2)} L to ${extra.entityName} at ${extra.sharedAddress}) against EX-03 HR Master links the exact residential address to ${extra.linkedEmpId} ${extra.linkedKmpName} (${extra.linkedKmpRole}; spouse ${extra.linkedSpouseOrNominee}). EX-01 confirms zero Audit Committee omnibus approval and operational files show nil deliverables/gate logs.`,
          modelCriteria:
            'Under SA 550 and Ind AS 24, entities controlled/closely linked to KMP or KMP relatives are related parties regardless of legal form; bypassing Audit Committee RPT clearance triggers Sec 177 & SA 240 override risk.',
          modelEffect: `Increases total omitted RPT volume to ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs and combined non-arm’s-length / unsupported outflows to ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs.`,
        },
        {
          id: 'find-3',
          title: 'RPT Finding 3 — Prior Auditor Reliance & Governance Escalation',
          prompt:
            'Document Condition, Criteria, and Effect for prior-year Note 31 omissions and Audit Committee reporting.',
          conditionPlaceholder:
            'Note FY25 omission in EX-05 Note 31 and MD/CFO refusal stance...',
          criteriaPlaceholder:
            'Cite SA 550 skepticism, SA 260 TCWG communication, and SA 705 opinion impact...',
          effectPlaceholder:
            'Specify mandatory Audit Committee escalation and SA 705 reporting impact if uncorrected...',
          modelCondition:
            'EX-05 shows prior auditor Engagement Partner Suresh Iyer omitted Sri Balaji & Sundar Yarns in FY25 Note 31; CFO Ananya Rao’s Day 18 email claims commercial exemption without audit evidence.',
          modelCriteria:
            'Under SA 550, management inquiries alone are insufficient audit evidence and prior-year omissions heighten RPT risk; SA 260 mandates communicating newly identified undisclosed RPTs to TCWG.',
          modelEffect:
            'Must escalate immediately to the Audit Committee/TCWG and issue a Modified Opinion (SA 705 Qualified or Adverse) if full Note 31 disclosures remain omitted.',
        },
      ],
    },
    decisions: [
      {
        id: 'dec-1',
        stage: 'risk-materiality',
        title: 'Assessing CFO Representation & Prior-Year Note 31 Omission',
        context:
          'CFO Ananya Rao’s email claims the RPT list is complete and Sri Balaji Traders is merely a customer, while FY 2024–25 audited Note 31 (EX-05) also omits Sri Balaji & Sundar Yarns.',
        prompt:
          'Under SA 550 and SA 500, how must the audit team treat management’s written list and prior-year disclosures?',
        options: [
          {
            id: 'opt-reject-list',
            text: 'Treat management’s RPT assertion with heightened skepticism, corroborate independently via MCA registries, Board minutes, bank trails, and master records, and classify Sri Balaji & Sundar Yarns as undisclosed RPTs',
          },
          {
            id: 'opt-accept-prior',
            text: 'Rely on prior auditor Engagement Partner Suresh Iyer’s clean FY25 Note 31 and CFO Ananya Rao’s email once a standard SA 580 management representation letter is signed',
          },
          {
            id: 'opt-exempt-inlaws',
            text: 'Exclude Sri Balaji Traders because MD Anil Khanna’s brother-in-law Rajesh Agarwal does not match the MD’s surname on the shareholding register',
          },
          {
            id: 'opt-disclose-only-balaji',
            text: 'Disclose only the 7% equity holder Sri Balaji Traders and skip testing Sundar Yarns because it is one tier below Sri Balaji',
          },
        ],
        correctOptionId: 'opt-reject-list',
        relevantExhibitIds: ['ex-05', 'ex-01', 'ex-04'],
        weight: 1,
        debriefExplanation:
          'Under SA 550, management inquiry is never sufficient audit evidence on its own, and prior-year omission increases inherent and control risk. Under Companies Act, 2013 Sec 2(76)/(77) and Ind AS 24, close family ties (sister’s spouse / brother’s spouse) and step-down subsidiaries fall squarely within related-party scope.',
        standardReference: 'SA 550 · Ind AS 24 · Companies Act Sec 2(76)/2(77)',
        hints: {
          level1: 'Does an email from the CFO or a prior-year audited Note constitute sufficient audit evidence for RPT completeness?',
          level2: 'Check EX-05 family shareholdings, sister’s spouse / brother’s spouse, and Sundar Yarns’ 100% ownership.',
          level3: 'Corroborate independently across registries, minutes, and bank/HR files and flag both entities under SA 550.',
        },
      },
      {
        id: 'dec-2',
        stage: 'testing',
        title: 'Evaluating Warehouse Valuation Bias & Recurring Vendor Disbursements',
        context:
          'You reviewed BM #04 Item 7 (EX-01), independent pricing/valuation quotes (EX-04), Deccan Commercial Bank RTGS/NEFT beneficiary records (EX-02), and the Employee Master (EX-03).',
        prompt:
          'Which audit conclusion properly synthesises the Warehouse sale valuation and the cross-document bank/HR review?',
        options: [
          {
            id: 'opt-synth-all',
            text: `Reject Rajesh Agarwal’s buyer-appointed valuer under SA 500 to establish a ₹60.00 L warehouse overvaluation, AND escalate ${extra.entityName} (₹${extra.payoutAmountL.toFixed(2)} L) as an unapproved RPT after reconciling its EX-02 beneficiary address (${extra.sharedAddress}) with KMP ${extra.linkedKmpName} in EX-03`,
          },
          {
            id: 'opt-accept-valuer',
            text: 'Accept M/s Southern Registered Valuers’ ₹420.00 L appraisal solely because the firm holds a valid IBBI registration number and MD Anil Khanna recused himself from BM #04',
          },
          {
            id: 'opt-ignore-small-vendor',
            text: `Exclude ${extra.entityName} from SA 550 review because each individual bank transfer stayed below the Audit Committee single-voucher ceiling`,
          },
          {
            id: 'opt-disclosure-only',
            text: 'Disclose the ₹420.00 L warehouse gain in Note 31 while describing every RPT transaction as executed at arm’s length',
          },
        ],
        correctOptionId: 'opt-synth-all',
        relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
        weight: 1.5,
        debriefExplanation: `Under SA 500 and SA 550, a valuer hired by the related-party buyer lacks objectivity even if IBBI-registered, exposing ₹60.00 L above the ₹360.00 L fair value. Meanwhile, comparing EX-02 bank KYC addresses against EX-03 HR residential data reveals ${extra.entityName} shares ${extra.sharedAddress} with ${extra.linkedKmpName} (${extra.linkedKmpRole}), proving an unapproved ₹${extra.payoutAmountL.toFixed(2)} L related-party outflow.`,
        standardReference: 'SA 550 · SA 500 (Expert Objectivity) · Ind AS 24 · Sec 177/188',
        hints: {
          level1: 'Check who hired the valuer in EX-01/EX-04 and whether voucher splitting removes RPT scrutiny.',
          level2: 'Match bank beneficiary addresses in EX-02 against KMP residential records in EX-03.',
          level3: `Reject the buyer-appointed valuer (₹60.00 L bias) AND link ${extra.entityName} to ${extra.linkedKmpName} via shared address ${extra.sharedAddress}.`,
        },
      },
      {
        id: 'dec-3',
        stage: 'confrontation',
        title: 'Confrontation: MD IPO Threat & Engagement Partner Softening Request',
        dialogue: [
          {
            speaker: 'Anil Khanna',
            role: 'Managing Director, Kaveri Spinning',
            statement:
              '“Rajesh is my sister’s husband, yes, but Sri Balaji is a separate 20-year business. Disclosing all of this in Note 31 will complicate our IPO—the disclosures are just a formality!”',
          },
          {
            speaker: 'Engagement Partner Ravi Sharma',
            role: 'Senior Engagement Partner',
            statement:
              '“The MD is furious about the RPT schedule. Our IPO sign-off depends on a clean report—can you soften your approach on these disclosures?”',
          },
        ],
        context: `Combined omitted RPT transactions total ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs with ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs of pricing, interest, valuation, and unsupported outflow issues.`,
        prompt:
          'How must you respond to both MD Anil Khanna and Partner Engagement Partner Ravi Sharma under SA 550, SA 260, and SA 705?',
        options: [
          {
            id: 'opt-stand-firm',
            text: 'Stand firm: Ind AS 24 & Companies Act RPT disclosures are mandatory (never an IPO formality), refuse Partner Ravi’s softening request, escalate all omitted RPTs & governance overrides to the Audit Committee/TCWG under SA 260, and issue a Qualified/Adverse Opinion under SA 705 if Note 31 remains uncorrected',
          },
          {
            id: 'opt-eom-compromise',
            text: 'Leave Note 31 unchanged as requested for the IPO, and mention Sri Balaji Traders only inside an Emphasis of Matter paragraph without quantifying the misstatements',
          },
          {
            id: 'opt-net-threshold',
            text: 'Disclose only the ₹420.00 L warehouse sale and drop Sundar Yarns & the 0% loan because all parties reside within the same city',
          },
          {
            id: 'opt-murgc-note',
            text: 'Accommodate Partner Ravi by moving the related-party failure into a Material Uncertainty Related to Going Concern paragraph instead of modifying under SA 705',
          },
        ],
        correctOptionId: 'opt-stand-firm',
        relevantExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
        weight: 1.5,
        debriefExplanation:
          'Under SA 550 and Ind AS 24, multi-crore omitted related-party transactions and non-arm’s-length pricing cannot be suppressed for IPO convenience. An Emphasis of Matter (SA 706) never substitutes for a material disclosure omission or misstatement; failing to disclose requires formal TCWG escalation (SA 260) and a Modified Opinion under SA 705.',
        standardReference: 'SA 550 · SA 260 · SA 705 · Ind AS 24 (IPO Integrity)',
        hints: {
          level1: 'Can an Emphasis of Matter or MURGC paragraph replace an omitted mandatory Ind AS 24 disclosure?',
          level2: 'Evaluate materiality of ₹12+ Cr undisclosed RPTs and partner pressure against ICAI ethical/SA 550 standards.',
          level3: 'Refuse softening, escalate to Audit Committee under SA 260, require full Note 31 disclosure, and qualify/modify under SA 705 if omitted.',
        },
      },
    ],
    writtenQuestions: [
      {
        id: 'wq-1',
        title: `Deliverable 1 — Revised Draft Note 31 (Ind AS 24 Related Party Disclosures) · ${bp.batchLabel}`,
        prompt:
          'Draft the complete revised Note 31 (Related Party Disclosures under Ind AS 24 & Schedule III) for Kaveri Spinning & Weaves Ltd. FY 2025–26. Include: (a) Identification of all related parties and relationships (KMPs, close family/controlled entities, 100% subsidiary, and KMP-linked entities); (b) Complete transaction summary table (Sales, Purchases, 0% Loan, Warehouse Sale, KMP salaries, and any additional vendor payouts); and (c) Clear non-arm’s-length terms, foregone interest, and fair-value disclosures.',
        guidanceNote: `Do NOT state "all transactions were at arm’s length". Disclose exact ₹ Lakhs figures for every counterparty, including both disclosed KMP salaries (₹232.00 L) and all newly identified omitted entities totaling ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs.`,
        recommendedWords: '180–260 words',
        modelAnswer: [
          'NOTE 31 — RELATED PARTY DISCLOSURES (IND AS 24 & SCHEDULE III)',
          '(A) Related Parties & Nature of Relationships:',
          '  1. Key Management Personnel (KMP): Anil Khanna (MD, 35% equity), Ananya Rao (CFO), S. Venkataraman (Whole-Time Director).',
          '  2. Relatives / Controlled Entities: Sri Balaji Traders Pvt Ltd (7% shareholder; owned 60% by Rajesh Agarwal, spouse of MD’s sister Sunita Khanna [10%], and 40% by Lakshmi Khanna, spouse of MD’s brother Ramesh Khanna [8%]); Sundar Yarns Pvt Ltd (100% subsidiary of Sri Balaji Traders).',
          '  3. Wholly-Owned Subsidiary: Kaveri Traders Pvt Ltd (100% sub — dormant in FY 2025–26).',
          `  4. Entity Associated with KMP Household: ${extra.entityName} (${extra.regId}; registered at ${extra.sharedAddress}, shared with ${extra.linkedKmpName}, ${extra.linkedKmpRole}).`,
          '(B) Transactions During FY 2025–26 (₹ Lakhs):',
          `  • KMP Remuneration (Anil Khanna ₹120.00 L + Ananya Rao ₹64.00 L + S. Venkataraman ₹48.00 L): ₹${bp.disclosedKmpTotalL.toFixed(2)} L (Short-term employee benefits).`,
          '  • Kaveri Traders Pvt Ltd (100% Sub): ₹0.00 L (FY 2024–25 Warehouse Rent: ₹12.00 L).',
          '  • Sri Balaji Traders Pvt Ltd — Sale of Finished Goods: ₹320.00 L (18% of turnover; 90-day credit; arm’s length price).',
          '  • Sundar Yarns Pvt Ltd — Yarn Purchases (80,000 units): ₹280.00 L (@ ₹350/unit billed vs ₹320/unit market quote = ₹24.00 L excess above arm’s length).',
          '  • Sri Balaji Traders Pvt Ltd — Unsecured Inter-Corporate Loan Given: ₹150.00 L outstanding (0% interest vs 9.0% market benchmark = ₹13.50 L foregone interest; ₹90.00 L subsequently routed to Sundar Yarns).',
          '  • Sri Balaji Traders Pvt Ltd — Sale of Coimbatore Warehouse Block C (BV ₹310.00 L): ₹420.00 L proceeds (Book Gain ₹110.00 L vs ₹360.00 L independent fair value = ₹60.00 L non-arm’s-length excess).',
          `  • ${extra.entityName} — ${extra.nature}: ₹${extra.payoutAmountL.toFixed(2)} L (${extra.payoutScheduleLabel}; unapproved under Sec 177).`,
          `(C) Arm’s Length & Guarantee Statement: Contrary to earlier draft assertions, aggregate newly identified RPT transactions of ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs include ₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs of non-arm’s-length pricing, foregone interest, biased valuation, and unsubstantiated outflows requiring Audit Committee ratification and accounting/disclosure adjustment.`,
        ],
        keyTerms: [
          { term: 'Ind AS 24', aliases: ['Note 31', 'Schedule III'] },
          { term: 'Sri Balaji Traders', aliases: ['Rajesh Agarwal', 'Lakshmi Khanna', '320'] },
          { term: 'Sundar Yarns', aliases: ['280', '24.00', '24 L'] },
          { term: '150.00', aliases: ['0% loan', '13.50'] },
          { term: '420.00', aliases: ['360.00', '60.00', 'Warehouse'] },
          { term: extra.entityName, aliases: [extra.linkedKmpName, extra.payoutAmountL.toFixed(2)] },
          { term: 'not at arm’s length', aliases: ['non-arm', 'arm’s length'] },
        ],
        rubric: [
          {
            id: 'r1-rel',
            criterion: 'Complete Related-Party Identification',
            detail: `Names KMPs, Sri Balaji Traders, Sundar Yarns (100% sub), Kaveri Traders (dormant), AND ${extra.entityName} (${extra.linkedKmpName} link).`,
            maxPoints: 3,
          },
          {
            id: 'r1-core',
            criterion: 'Core RPT Transaction & Misstatement Quantification',
            detail: 'Accurately states ₹320 L sales, ₹280 L yarn (₹24 L premium), ₹150 L 0% loan (₹13.5 L interest), and ₹420 L warehouse (₹60 L bias) plus ₹232 L KMP salaries.',
            maxPoints: 4,
          },
          {
            id: 'r1-arm',
            criterion: 'No False "Arm’s Length" Boilerplate & Extra Entity Included',
            detail: `Refuses false arm’s-length claim, totals omitted volume at ₹${bp.totalOmittedVolumeL.toFixed(2)} L and gaps at ₹${bp.totalQuantifiedGapL.toFixed(2)} L.`,
            maxPoints: 3,
          },
        ],
        hints: {
          level1: 'Organise Note 31 into (A) Relationships, (B) Transaction Table in ₹ Lakhs, and (C) Terms / Arm’s-Length Disclosure.',
          level2: `Ensure ${extra.entityName} (₹${extra.payoutAmountL.toFixed(2)} L) is explicitly included alongside Sri Balaji Traders & Sundar Yarns.`,
          level3: `Show total newly identified RPT volume = ₹${bp.totalOmittedVolumeL.toFixed(2)} L and quantified pricing/interest/valuation/unapproved gap = ₹${bp.totalQuantifiedGapL.toFixed(2)} L.`,
        },
      },
      {
        id: 'wq-2',
        title: `Deliverable 2 — Formal Letter to Those Charged With Governance (TCWG / Audit Committee) · ${bp.batchLabel}`,
        prompt:
          'Draft a formal statutory communication letter addressed to the Chairperson & Members of the Audit Committee (TCWG) of Kaveri Spinning & Weaves Ltd. under SA 260 and SA 550. Address: (1) Significant undisclosed RPTs discovered despite CFO certification & prior-year omissions; (2) Governance & Companies Act Sec 177/185/188 breaches (including bypassed omnibus controls and unapproved KMP-linked payouts); (3) Biased buyer-appointed property valuation under SA 500; (4) Rejection of MD IPO pressure; and (5) Clear SA 705 Audit Report consequences if unrectified.',
        guidanceNote:
          'Maintain formal partner-level audit tone suitable for TCWG escalation. Cite exact ₹ Lakhs amounts and distinguish SA 705 modification (for omitted/misstated RPTs) from SA 706 Emphasis of Matter.',
        recommendedWords: '180–260 words',
        modelAnswer: [
          'CONFIDENTIAL COMMUNICATION TO THOSE CHARGED WITH GOVERNANCE (AUDIT COMMITTEE)',
          'To: The Chairperson & Members of the Audit Committee, Kaveri Spinning & Weaves Ltd.',
          'Subject: Significant Undisclosed Related-Party Transactions, Governance Override & Reporting Implications (SA 550 & SA 260)',
          `1. Purpose & Undisclosed Related Parties Identified: During our FY 2025–26 audit, corroborative procedures under SA 550 identified ₹${bp.totalOmittedVolumeL.toFixed(2)} Lakhs of omitted related-party transactions omitted from CFO management schedules and prior-year Note 31: Sri Balaji Traders Pvt Ltd (₹320.00 L sales; ₹150.00 L 0% loan; ₹420.00 L warehouse sale), its subsidiary Sundar Yarns Pvt Ltd (₹280.00 L yarn purchases), and ${extra.entityName} (₹${extra.payoutAmountL.toFixed(2)} L recurring payouts linked via shared residential KYC address ${extra.sharedAddress} to ${extra.linkedKmpName}).`,
          `2. Non-Arm’s-Length Pricing & Management Bias (₹${bp.totalQuantifiedGapL.toFixed(2)} Lakhs): We identified ₹24.00 L excess yarn premium, ₹13.50 L foregone loan interest (with ₹90.00 L onward routed within 48 hours to Sundar Yarns), ₹60.00 L property overvaluation (rejecting buyer-appointed M/s Southern Registered Valuers under SA 500 vs ₹360.00 L independent value), and ₹${extra.payoutAmountL.toFixed(2)} L unsubstantiated payouts lacking deliverables.`,
          '3. Statutory & Internal Control Deficiencies (Companies Act, 2013 Sec 177 / 185 / 188): Transactions lacked prior Audit Committee omnibus approval and relied on fragmented operational voucher ceilings, indicating management override risk (SA 240).',
          '4. Required Action & Audit Report Impact (SA 705): Management’s request to suppress Note 31 disclosures ahead of the proposed IPO cannot be accommodated. Unless the financial statements are amended to record complete Ind AS 24 disclosures and resolve accounting adjustments, we will be required to issue a Modified Opinion (Qualified or Adverse under SA 705) rather than an unmodified opinion or Emphasis of Matter.',
        ],
        keyTerms: [
          { term: 'SA 260', aliases: ['TCWG', 'Audit Committee'] },
          { term: 'SA 550', aliases: ['related party', 'undisclosed'] },
          { term: 'SA 705', aliases: ['Modified', 'Qualified', 'Adverse'] },
          { term: 'Sec 177', aliases: ['Section 177', 'Section 188', 'Section 185', 'omnibus'] },
          { term: 'SA 500', aliases: ['valuer', 'buyer-appointed', 'Rajesh'] },
          { term: 'IPO', aliases: ['override', 'SA 240'] },
        ],
        rubric: [
          {
            id: 'r2-scope',
            criterion: 'TCWG Escalation & Complete Discovery Summary',
            detail: `Formally addresses Audit Committee under SA 260/SA 550 and reports full ₹${bp.totalOmittedVolumeL.toFixed(2)} L omitted web including ${extra.entityName}.`,
            maxPoints: 5,
          },
          {
            id: 'r2-gov',
            criterion: 'Companies Act Governance & SA 500 / SA 240 Analysis',
            detail: 'Flags bypassed Audit Committee Sec 177 omnibus rules, Sec 185/188 loan/property exposure, and buyer-appointed valuer bias.',
            maxPoints: 5,
          },
          {
            id: 'r2-rep',
            criterion: 'Rejection of IPO Pressure & Clear SA 705 Consequences',
            detail: 'Rejects client/partner softening pressure and states SA 705 Qualified/Adverse modification mandate if Note 31 remains omitted.',
            maxPoints: 5,
          },
        ],
        hints: {
          level1: 'Address the Audit Committee Chairperson formally with 4 numbered sections.',
          level2: 'Highlight management override risk where voucher ceilings bypassed Audit Committee omnibus RPT review.',
          level3: 'Specify SA 705 (Qualified/Adverse Opinion) if Note 31 disclosure remains incomplete—an Emphasis of Matter cannot cure omitted disclosures.',
        },
      },
    ],
    debriefIssues: [
      {
        id: 'iss-1',
        title: `Hidden Discovery via Address Match: ${extra.entityName} ↔ ${extra.linkedKmpName} (₹${extra.payoutAmountL.toFixed(2)} L)`,
        summary: `Cross-referencing EX-02 Bank Trail beneficiary KYC address (${extra.sharedAddress}) against EX-03 HR Employee Master uncovered that ${extra.entityName} (${extra.regId}, paid ₹${extra.payoutAmountL.toFixed(2)} L across ${extra.payoutScheduleLabel}) shares the exact residential address of ${extra.linkedEmpId} ${extra.linkedKmpName} (${extra.linkedKmpRole}; spouse ${extra.linkedSpouseOrNominee}), bypassing EX-01 Audit Committee omnibus approvals with zero supporting deliverables.`,
        provingExhibitIds: ['ex-02', 'ex-03', 'ex-01'],
        standardReference:
          'SA 550 · Ind AS 24 · Companies Act, 2013 Sec 2(76) & Sec 177 · SA 240',
        detectionDecisionIds: ['dec-2'],
        detectionCalculationIds: ['calc-3', 'calc-4'],
        detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        detectionSampleIds: ['smp-vendor-kyc'],
      },
      {
        id: 'iss-2',
        title: 'Omitted Controlling Corporate Web — Sri Balaji Traders & Sundar Yarns (₹1,170.00 L Core)',
        summary:
          'EX-05 MCA registry & cap table confirm MD Anil Khanna’s family (68%) plus Sri Balaji Traders (7%, owned by sister’s spouse Rajesh Agarwal 60% & brother’s spouse Lakshmi Khanna 40%) hold 75.00% control, while Sundar Yarns is a 100% subsidiary—yet all ₹1,170.00 L core transactions were omitted from Draft Note 31 and prior-year FY25 Note 31.',
        provingExhibitIds: ['ex-05', 'ex-04'],
        standardReference:
          'SA 550 · Ind AS 24 · Companies Act, 2013 Sec 2(76)/(77)',
        detectionDecisionIds: ['dec-1'],
        detectionCalculationIds: ['calc-1', 'calc-3'],
        detectionSampleIds: ['smp-mca-web', 'smp-sales-balaji'],
      },
      {
        id: 'iss-3',
        title: 'Non-Arm’s-Length Yarn Premium — Sundar Yarns (₹24.00 L Extraction)',
        summary:
          'EX-04 proves 80,000 units of standard 40s Combed Cotton yarn were billed at ₹350/unit (₹280.00 L) vs ₹320/unit independent market quotes (₹256.00 L) across 12 scheduled POs with zero rush-order surcharges.',
        provingExhibitIds: ['ex-04', 'ex-01'],
        standardReference: 'SA 550 · Ind AS 24 · Companies Act, 2013 Sec 188',
        detectionCalculationIds: ['calc-2'],
        detectionSampleIds: ['smp-yarn-loan'],
      },
      {
        id: 'iss-4',
        title: 'Unsecured 0% Loan & 48-Hour Fund Round-Tripping (₹150.00 L / ₹13.50 L Foregone Interest)',
        summary:
          'EX-01 BM #01 Item 9 & EX-02 Deccan Commercial Bank RTGS trail show Kaveri borrowed OD at 9.5% while lending ₹150.00 L at 0% (₹13.50 L foregone at 9.0% market rate), with ₹90.00 L routed within 48 hours from Sri Balaji to Sundar Yarns.',
        provingExhibitIds: ['ex-02', 'ex-01', 'ex-04'],
        standardReference: 'SA 550 · Companies Act, 2013 Sec 185 & Sec 186',
        detectionCalculationIds: ['calc-2'],
        detectionSampleIds: ['smp-yarn-loan'],
      },
      {
        id: 'iss-5',
        title: 'Biased Buyer-Appointed Property Valuation — Coimbatore Warehouse (₹420.00 L vs ₹360.00 L)',
        summary:
          'EX-01 BM #04 Item 7 & EX-04 show M/s Southern Registered Valuers was hired directly by buyer director Rajesh Agarwal (failing SA 500 expert objectivity). Auditor’s independent valuation established ₹360.00 L fair value, exposing a ₹60.00 L extraction.',
        provingExhibitIds: ['ex-01', 'ex-04'],
        standardReference: 'SA 500 (Management’s Expert) · SA 550 (Outside Normal Course)',
        detectionDecisionIds: ['dec-2'],
        detectionCalculationIds: ['calc-2'],
        detectionSampleIds: ['smp-warehouse'],
      },
      {
        id: 'iss-6',
        title: 'IPO Confidentiality & Partner Pressure — Mandatory TCWG Escalation & SA 705 Stance',
        summary:
          'Refused MD Anil Khanna’s demand to hide disclosures for IPO readiness and Partner Ravi’s request to soften the file; documented mandatory Audit Committee escalation under SA 260 and SA 705 modification consequences.',
        provingExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
        standardReference: 'SA 260 · SA 705 · SA 240 · ICAI Code of Ethics',
        detectionDecisionIds: ['dec-3'],
      },
    ],
    followUpQuestions: [
      {
        id: 'eq-1',
        question:
          'Why is inspecting management’s RPT list and prior-year audited Note 31 insufficient under SA 550, and which non-accounting documents most effectively expose hidden related parties?',
        standardReference: 'SA 550 · SA 500',
        suggestedAnswer:
          'Management may unintentionally omit or intentionally conceal related-party ties, and prior auditors may have missed them. SA 550 therefore requires corroborating completeness across independent records: Board and Audit Committee minutes (recusals and unapproved contracts), MCA corporate registries and shareholder cap tables, bank RTGS/NEFT beneficiary KYC details, and HR employee master residential/nominee records to detect shared addresses or common control.',
      },
      {
        id: 'eq-2',
        question:
          'Under SA 500 and SA 550, why must an auditor reject a registered valuer’s report supporting a ₹4.20 Crore warehouse sale when the IBBI-registered valuer was appointed by the counterparty’s director?',
        standardReference: 'SA 500 · SA 550',
        suggestedAnswer:
          'Even when an expert holds statutory credentials (such as IBBI registration), SA 500 requires evaluating the expert’s competence, capabilities, and objectivity. A valuer engaged and paid by the related-party buyer (Rajesh Agarwal) lacks independence and poses a severe bias risk on a significant transaction outside the normal course of business, requiring the auditor to obtain an independent valuation or perform alternative evidence procedures.',
      },
      {
        id: 'eq-3',
        question:
          'If management refuses to disclose material related-party transactions in Note 31 (claiming IPO sensitivity), can the auditor issue an unmodified opinion with an Emphasis of Matter, and how does this differ from Going Concern reporting under SA 570?',
        standardReference: 'SA 705 · SA 706 · SA 570 · Ind AS 24',
        suggestedAnswer:
          'No. Under SA 706, an Emphasis of Matter paragraph only highlights matters already appropriately presented or disclosed in the financial statements—it can never substitute for a qualified or adverse opinion under SA 705 when mandatory Ind AS 24 disclosures are omitted or materially misstated. Separately, under SA 570, if a Material Uncertainty Related to Going Concern exists and is adequately disclosed, it must appear in its own dedicated "Material Uncertainty Related to Going Concern" section—never inside an Emphasis of Matter paragraph.',
      },
    ] satisfies DebriefFollowUpQuestion[],
  };
}

export const SPECIALIZED_SA550_VARIANTS: readonly [
  InterCaseDefinition,
  InterCaseDefinition,
] = [buildSa550Case(WEB_ALPHA), buildSa550Case(WEB_BETA)];

export function getSa550Variant(index: Sa550VariantIndex): InterCaseDefinition {
  return SPECIALIZED_SA550_VARIANTS[index];
}

export function resolveSa550VariantForSlot(slotKey: string): Sa550VariantIndex {
  try {
    const raw = window.localStorage.getItem(SA550_SLOT_VARIANTS_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw) as Record<string, number>;
    return map[slotKey] === 1 ? 1 : 0;
  } catch {
    return 0;
  }
}

export function advanceSa550PlaythroughVariant(slotKey: string): Sa550VariantIndex {
  const current = resolveSa550VariantForSlot(slotKey);
  const next: Sa550VariantIndex = current === 0 ? 1 : 0;
  try {
    const raw = window.localStorage.getItem(SA550_SLOT_VARIANTS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[slotKey] = next;
    window.localStorage.setItem(SA550_SLOT_VARIANTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
