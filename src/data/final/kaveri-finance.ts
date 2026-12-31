import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: Kaveri Finance Ltd. — Bank Branch Statutory Audit, RBI IRAC & LFAR
 * Case ID: kaveri-finance | ClientId: bank-npa | Route: /audit-lab/bank-npa
 *
 * Designed for 45-60 minutes of realistic CA Final Bank/NBFC statutory audit work.
 * All entities, borrowers, valuers, and personnel are strictly fictional.
 * Includes a fully reconciled 40-account loan tape (₹8,000.00 Lakhs total advances),
 * ledger-level statements, sanction files, stock statements, valuation reports,
 * restructuring letter, and two cross-exhibit hidden twists (connected-borrower
 * evergreening & same-day SMA upgradation credits).
 * Uncertain circular dates, paragraph numbers, and statutory thresholds are marked "VERIFY".
 */
export const KAVERI_FINANCE_CASE: FinalCaseDefinition = {
  id: 'kaveri-finance',
  clientId: 'bank-npa',
  caseCode: 'FINAL-B1 · Bank Audit, RBI IRAC & LFAR',
  title: 'Kaveri Finance Ltd. — NPA Classification, Provisioning & LFAR',
  subtitle:
    '40-Account Loan Tape Audit, RBI IRAC Ageing & Split Provisioning, Income Reversal, Evergreening Detection & LFAR Drafting',
  auditType: 'Bank Statutory Branch Audit — RBI IRAC Norms & LFAR',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },
  briefing: {
    clientName: 'Kaveri Finance Ltd. (Pune Corporate Credit Branch)',
    entityProfile: 'Scheduled Commercial / Corporate Credit Branch (RBI IRAC Norms · MOC · LFAR)',
    roleTitle: 'Branch Statutory Audit Manager — Deshmukh & Associates',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'RBI Master Circular — Prudential Norms on Income Recognition, Asset Classification & Provisioning (IRAC Norms)',
      'RBI Clarification on Prudential Norms (12 Nov 2021 — Upgradation only on full arrears clearance)',
      'RBI Guidelines on Long Form Audit Report (LFAR — Revised 2020 format)',
      'RBI Master Directions on Frauds / Fund Diversion & Evergreening',
      'SA 315, SA 320, SA 330 & SA 500 — Risk Assessment, Materiality & Audit Evidence',
      'SA 700 (Revised) & Banking Regulation Act, 1949 Sec. 29 / Sec. 30',
    ],
    background: [
      'Deshmukh & Associates has been appointed Branch Statutory Auditor for FY 2025–26 of Kaveri Finance Ltd.’s Pune Corporate Credit Branch, which manages 40 commercial & industrial loan accounts totaling ₹8,000.00 Lakhs (₹80.00 Crore) and reports Draft Branch Profit Before Tax (PBT) of ₹600.00 Lakhs.',
      'As at 31 March 2026, the branch’s Core Banking System (CBS) classifies 32 accounts (₹6,580.00 Lakhs) as Standard/SMA and 8 accounts (₹1,420.00 Lakhs) as Non-Performing Assets (NPAs), carrying total credit provisions of ₹589.32 Lakhs.',
      'Branch Manager Rameshwar Patil reports a sharp year-end improvement in asset quality, pointing out that zero new accounts slipped to NPA during Q4 FY 2025–26. Your mandate is to audit the complete 40-account loan tape against bank account statements, sanction files, stock statements, valuation reports, and restructuring letters, compute exact Memorandum of Changes (MOC) provisioning & interest reversals, and draft critical Long Form Audit Report (LFAR) observations.',
    ],
    objectives: [
      'Audit all 40 accounts in the Loan Tape (EX-01) and cross-check high-risk accounts against Core Banking Account Statements (EX-02), Sanction Files & KYC (EX-03), Stock Statements (EX-04), Valuation Reports (EX-05), and Restructuring Letters (EX-06).',
      'Calculate Branch Materiality, identify every misclassified account across Standard, Sub-Standard, Doubtful (D1/D2/D3), and Loss categories, compute exact RBI IRAC additional provisions and uncollected interest reversals, and document Condition / Criteria / Effect findings.',
      'Handle two rounds of pushback from the Branch Manager and Credit Head during Confrontation, then draft the complete Asset Classification & Provision Working (MOC) alongside formal LFAR paragraphs.',
    ],
    financialSnapshot: [
      {
        label: 'Total Branch Advances',
        value: '₹8,000.00 L',
        sublabel: '40 commercial & industrial loan accounts',
      },
      {
        label: 'Draft Branch PBT',
        value: '₹600.00 L',
        sublabel: 'Benchmark basis for SA 320 materiality',
      },
      {
        label: 'CBS Recorded Gross NPAs',
        value: '₹1,420.00 L',
        sublabel: '8 accounts (17.75% pre-audit GNPA)',
      },
      {
        label: 'Provisions Held (CBS)',
        value: '₹589.32 L',
        sublabel: 'Standard + NPA provisions pre-MOC',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Arvind Deshmukh): Do not rely solely on the CBS Days Past Due (DPD) column. Inspect March 2026 account ledger movements, fresh disbursements, stock-statement dates, security valuation dates, and restructuring files—hidden evergreening and window-dressing never show up in a raw CBS DPD field.',
  },
  exhibits: [
    {
      id: 'ex-01-loan-tape',
      kind: 'table',
      code: 'EX-01',
      title: 'Complete 40-Account Branch Loan Tape & CBS Asset Classification (As at 31 March 2026)',
      category: 'Loan Tape (40 Accts)',
      date: '02 Apr 2026',
      summary:
        'Full 40-account sortable and filterable branch advances register totaling ₹8,000.00 Lakhs with CBS classification, security realizable value, CBS DPD, NPA months, accrued uncollected interest, and held provisions (₹589.32 Lakhs).',
      isKeyEvidence: true,
      evidenceRationale:
        'Master advances population (40 accounts = ₹8,000.00 L; Held Provisions = ₹589.32 L) containing all 6 misclassified accounts (KF-012, KF-019, KF-024, KF-029, KF-033, KF-036) plus newly disbursed connected conduit KF-038.',
      unitNote:
        'Ref: KFL/PUNE/ADV-TAPE-40 · All amounts in ₹ Lakhs · Standard Asset Provision Rate = 0.40% · Sort/Filter by CBS Class or Facility',
      columns: [
        { key: 'acctNo', label: 'Acct #', type: 'text', align: 'left' },
        { key: 'borrower', label: 'Borrower Name', type: 'text', align: 'left' },
        { key: 'facility', label: 'Facility', type: 'text', align: 'left', filterable: true },
        { key: 'recordedClass', label: 'CBS Class', type: 'text', align: 'left', filterable: true },
        { key: 'balanceLakhs', label: 'O/S (₹ L)', type: 'currency', align: 'right' },
        { key: 'securityLakhs', label: 'CBS Sec. (₹ L)', type: 'currency', align: 'right' },
        { key: 'dpd', label: 'CBS DPD', type: 'number', align: 'right' },
        { key: 'npaMonths', label: 'NPA Mos.', type: 'number', align: 'right' },
        { key: 'accruedIntLakhs', label: 'Uncoll. Int (₹ L)', type: 'currency', align: 'right' },
        { key: 'provisionHeldLakhs', label: 'Prov. Held (₹ L)', type: 'currency', align: 'right' },
      ],
      rows: [
        { acctNo: 'KF-001', borrower: 'Deccan Precision Tools Pvt. Ltd.', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 250.0, securityLakhs: 320.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 1.0 },
        { acctNo: 'KF-002', borrower: 'Sahyadri Packaging Industries', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 220.0, securityLakhs: 290.0, dpd: 12, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.88 },
        { acctNo: 'KF-003', borrower: 'Narmada Agro Foods Ltd.', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 200.0, securityLakhs: 260.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.8 },
        { acctNo: 'KF-004', borrower: 'Malwa Engineering Works', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 180.0, securityLakhs: 230.0, dpd: 5, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.72 },
        { acctNo: 'KF-005', borrower: 'Indrayani Dairy Processors', facility: 'Machinery Loan', recordedClass: 'Standard', balanceLakhs: 175.0, securityLakhs: 225.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.7 },
        { acctNo: 'KF-006', borrower: 'Panchganga Sugar & Ethanol', facility: 'Working Capital', recordedClass: 'Standard', balanceLakhs: 240.0, securityLakhs: 310.0, dpd: 18, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.96 },
        { acctNo: 'KF-007', borrower: 'Bhima Valve Manufacturing', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 210.0, securityLakhs: 280.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.84 },
        { acctNo: 'KF-008', borrower: 'Tapi Logistics Carriers', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 195.0, securityLakhs: 245.0, dpd: 14, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.78 },
        { acctNo: 'KF-009', borrower: 'Koyna Electric Switchgear', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 230.0, securityLakhs: 300.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.92 },
        { acctNo: 'KF-010', borrower: 'Wardha Cotton Ginning Mills', facility: 'Working Capital', recordedClass: 'Standard', balanceLakhs: 200.0, securityLakhs: 255.0, dpd: 22, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.8 },
        { acctNo: 'KF-011', borrower: 'Pravara Bearings Pvt. Ltd.', facility: 'Machinery Loan', recordedClass: 'Standard', balanceLakhs: 180.0, securityLakhs: 240.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.72 },
        { acctNo: 'KF-012', borrower: 'Vindhya Auto Components Ltd.', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 240.0, securityLakhs: 260.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 18.0, provisionHeldLakhs: 0.96 },
        { acctNo: 'KF-013', borrower: 'Chakan Polymer Moulders', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 160.0, securityLakhs: 215.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.64 },
        { acctNo: 'KF-014', borrower: 'Talegaon CNC Systems', facility: 'Machinery Loan', recordedClass: 'Standard', balanceLakhs: 150.0, securityLakhs: 195.0, dpd: 8, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.6 },
        { acctNo: 'KF-015', borrower: 'Mula-Mutha Cold Chain', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 220.0, securityLakhs: 285.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.88 },
        { acctNo: 'KF-016', borrower: 'Nashik Grape Exports Pvt. Ltd.', facility: 'Working Capital', recordedClass: 'Standard', balanceLakhs: 190.0, securityLakhs: 240.0, dpd: 15, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.76 },
        { acctNo: 'KF-017', borrower: 'Kolhapur Foundry Tech', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 210.0, securityLakhs: 270.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.84 },
        { acctNo: 'KF-018', borrower: 'Sangli Turmeric Traders', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 170.0, securityLakhs: 210.0, dpd: 10, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.68 },
        { acctNo: 'KF-019', borrower: 'Satpura Forge & Castings Pvt. Ltd.', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 300.0, securityLakhs: 380.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 22.0, provisionHeldLakhs: 1.2 },
        { acctNo: 'KF-020', borrower: 'Baramati Agro Pumps', facility: 'Machinery Loan', recordedClass: 'Standard', balanceLakhs: 240.0, securityLakhs: 305.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.96 },
        { acctNo: 'KF-021', borrower: 'Aurangabad Pharma Blisters', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 180.0, securityLakhs: 235.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.72 },
        { acctNo: 'KF-022', borrower: 'Solapur Powerloom Co-op', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 200.0, securityLakhs: 250.0, dpd: 19, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.8 },
        { acctNo: 'KF-023', borrower: 'Satara Wind Fabrication', facility: 'Term Loan', recordedClass: 'SMA-0', balanceLakhs: 210.0, securityLakhs: 265.0, dpd: 26, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.84 },
        { acctNo: 'KF-024', borrower: 'Konkan Builders & Infra Pvt. Ltd.', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 200.0, securityLakhs: 260.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 14.0, provisionHeldLakhs: 0.8 },
        { acctNo: 'KF-025', borrower: 'Ratnagiri Marine Exports', facility: 'Working Capital', recordedClass: 'SMA-0', balanceLakhs: 230.0, securityLakhs: 290.0, dpd: 29, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.92 },
        { acctNo: 'KF-026', borrower: 'Jalgaon Drip Irrigation Ltd.', facility: 'Term Loan', recordedClass: 'SMA-1', balanceLakhs: 190.0, securityLakhs: 240.0, dpd: 44, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.76 },
        { acctNo: 'KF-027', borrower: 'Nagpur Citrus Beverages', facility: 'Cash Credit', recordedClass: 'SMA-1', balanceLakhs: 250.0, securityLakhs: 315.0, dpd: 52, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 1.0 },
        { acctNo: 'KF-028', borrower: 'Amravati Dal & Oil Mills', facility: 'Working Capital', recordedClass: 'SMA-2', balanceLakhs: 220.0, securityLakhs: 275.0, dpd: 71, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.88 },
        { acctNo: 'KF-029', borrower: 'Godavari Cold Storage Ltd.', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 260.0, securityLakhs: 310.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 18.0, provisionHeldLakhs: 1.04 },
        { acctNo: 'KF-030', borrower: 'Karad Hydraulic Presses', facility: 'Term Loan', recordedClass: 'Standard', balanceLakhs: 240.0, securityLakhs: 300.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.96 },
        { acctNo: 'KF-031', borrower: 'Latur Pulse Processors', facility: 'Cash Credit', recordedClass: 'Standard', balanceLakhs: 180.0, securityLakhs: 225.0, dpd: 11, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.72 },
        { acctNo: 'KF-032', borrower: 'Kaveri Polymers & Extrusions', facility: 'Cash Credit', recordedClass: 'Sub-Standard', balanceLakhs: 200.0, securityLakhs: 260.0, dpd: 195, npaMonths: 7, accruedIntLakhs: 0.0, provisionHeldLakhs: 30.0 },
        { acctNo: 'KF-033', borrower: 'Aravalli Granite & Exports Ltd.', facility: 'Project Loan', recordedClass: 'Doubtful-D1', balanceLakhs: 400.0, securityLakhs: 450.0, dpd: 1208, npaMonths: 40, accruedIntLakhs: 0.0, provisionHeldLakhs: 100.0 },
        { acctNo: 'KF-034', borrower: 'Horizon Yarn Traders (Unsecured)', facility: 'Working Capital', recordedClass: 'Sub-Standard', balanceLakhs: 100.0, securityLakhs: 0.0, dpd: 215, npaMonths: 8, accruedIntLakhs: 0.0, provisionHeldLakhs: 25.0 },
        { acctNo: 'KF-035', borrower: 'Konkan Marine Engineering Ltd.', facility: 'Project Loan', recordedClass: 'Doubtful-D1', balanceLakhs: 200.0, securityLakhs: 240.0, dpd: 580, npaMonths: 19, accruedIntLakhs: 0.0, provisionHeldLakhs: 50.0 },
        { acctNo: 'KF-036', borrower: 'Chambal Solvents & Chemicals Pvt. Ltd.', facility: 'Machinery Loan', recordedClass: 'Doubtful-D2', balanceLakhs: 120.0, securityLakhs: 140.0, dpd: 1780, npaMonths: 59, accruedIntLakhs: 0.0, provisionHeldLakhs: 48.0 },
        { acctNo: 'KF-037', borrower: 'Malabar Spices Processing Ltd.', facility: 'Term Loan', recordedClass: 'Doubtful-D2', balanceLakhs: 150.0, securityLakhs: 180.0, dpd: 990, npaMonths: 33, accruedIntLakhs: 0.0, provisionHeldLakhs: 60.0 },
        { acctNo: 'KF-038', borrower: 'Narmada Alloy Traders Pvt. Ltd.', facility: 'Working Capital', recordedClass: 'Standard', balanceLakhs: 60.0, securityLakhs: 75.0, dpd: 0, npaMonths: 0, accruedIntLakhs: 0.0, provisionHeldLakhs: 0.24 },
        { acctNo: 'KF-039', borrower: 'Sahyadri Textiles Ltd.', facility: 'Term Loan', recordedClass: 'Doubtful-D3', balanceLakhs: 150.0, securityLakhs: 90.0, dpd: 1920, npaMonths: 64, accruedIntLakhs: 0.0, provisionHeldLakhs: 150.0 },
        { acctNo: 'KF-040', borrower: 'Apex Plastics Works (Abandoned)', facility: 'Working Capital', recordedClass: 'Loss', balanceLakhs: 100.0, securityLakhs: 0.0, dpd: 1510, npaMonths: 50, accruedIntLakhs: 0.0, provisionHeldLakhs: 100.0 },
      ],
      footnote:
        'Portfolio Totals (40 Accounts): Total Advances = ₹8,000.00 Lakhs | CBS Recorded Performing (32 accts) = ₹6,580.00 Lakhs | CBS Recorded NPAs (8 accts) = ₹1,420.00 Lakhs | Total Provisions Held = ₹589.32 Lakhs. Uncollected FY26 Interest Booked column shows interest debited to borrower accounts during FY26 that remained unrealized on 31 March 2026 (where applicable for audit verification).',
    },
    {
      id: 'ex-02-account-statements',
      kind: 'document',
      code: 'EX-02',
      title: 'Core Banking Transaction Statements — March/April 2026 Extracts (KF-019, KF-038 & KF-024)',
      category: 'Account Statements',
      date: '04 Apr 2026',
      issuer: 'Kaveri Finance Ltd. — CBS Transaction Audit Extract (Pulled by Statutory Audit Team)',
      referenceNo: 'KFL/CBS/STMT-2026-02',
      summary:
        'Timestamped ledger extracts covering March–April 2026 disbursements, RTGS credits, and same-day withdrawals across KF-019, KF-038, and KF-024.',
      isKeyEvidence: true,
      evidenceRationale:
        'Smoking-gun hidden-twist evidence proving BOTH: (1) Evergreening — KF-038 (Narmada Alloy) disbursed ₹60.00 L on 26 Mar at 11:20 AM and wired ₹54.00 L within 2 hours to clear 88-day overdue arrears on connected borrower KF-019 (Satpura Forge); and (2) Window-dressing — KF-024 (Konkan Builders, 89 DPD) received ₹16.00 L at 11:05 AM on 30 Mar and drew ₹16.00 L right back out at 16:40 PM the exact same day!',
      sections: [
        {
          heading: '1. Account Extract: KF-038 (Narmada Alloy Traders Pvt. Ltd.) & KF-019 (Satpura Forge & Castings Pvt. Ltd.)',
          paragraphs: [
            'KF-019 Status as on 26 March 2026 (09:00 AM): Principal ₹300.00 L; Unpaid Installments + Interest Arrears = ₹54.00 L; Overdue for 88 days (would cross 90 DPD on 28 March 2026 and reach 93 DPD on 31 March 2026). FY26 uncollected interest capitalized/booked to income = ₹22.00 L.',
            '26 March 2026 · 11:20 AM [KF-038]: Fresh Working Capital Demand Loan of ₹60.00 L disbursed to Narmada Alloy Traders Pvt. Ltd. (Current A/c #CA-88412).',
            '26 March 2026 · 13:05 PM [CA-88412 → CA-44109]: Outward RTGS of ₹54.00 L from Narmada Alloy Traders to Satpura Forge & Castings Pvt. Ltd. (Narration: "Inter-unit trade advance").',
            '26 March 2026 · 13:18 PM [CA-44109 → KF-019]: Auto-debit of ₹54.00 L from Satpura Forge’s current account to loan account KF-019, clearing all overdue installments and resetting CBS DPD from 88 to 0.',
          ],
        },
        {
          heading: '2. Account Extract: KF-024 (Konkan Builders & Infra Pvt. Ltd. — Cash Credit Limit ₹200.00 L)',
          paragraphs: [
            'KF-024 Status as on 29 March 2026: Balance ₹200.00 L; Interest Arrears overdue since 30 December 2025 (89 DPD — SMA-2; would cross 91 DPD on 31 March 2026). FY26 uncollected interest booked as income = ₹14.00 L.',
            '30 March 2026 · 11:05 AM [Credit to KF-024]: Inward transfer of ₹16.00 L from sister concern Konkan Infra Developers’ current account (Balance drops to ₹184.00 L; CBS system flags arrears cleared and upgrades account from SMA-2 to Standard, DPD = 0).',
            '30 March 2026 · 16:40 PM [Debit from KF-024]: Branch Manager manually authorizes outward RTGS withdrawal of ₹16.00 L from KF-024 back to Konkan Infra Developers (Narration: "Site mobilization refund"; Balance returns to ₹200.00 L on 30 March 2026).',
            '01 April 2026 · 10:15 AM: Identical ₹8.00 L round-trip debit/credit observed with zero underlying construction billing or cash realization.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-sanction-kyc-policy',
      kind: 'document',
      code: 'EX-03',
      title: 'Sanction Files, Connected-Borrower KYC Directory & RBI IRAC Audit Policy',
      category: 'Sanction Files & Policy',
      date: '03 Apr 2026',
      issuer: 'Kaveri Finance Ltd. Credit Files + Deshmukh & Associates Branch Audit Plan',
      referenceNo: 'KFL/CR/SANC-03',
      summary:
        'Establishes Branch Materiality (5% of ₹600 L PBT = ₹30.00 L), RBI IRAC provisioning rates, and KYC proof linking KF-019 (Satpura Forge) and KF-038 (Narmada Alloy) to the same promoter-directors.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-03 against EX-02 confirms KF-019 and KF-038 share identical directors (Suresh & Anil Deshmukh) and registered address, and KF-038 was sanctioned on 24 Mar without stock inspection—proving deliberate evergreening. Also establishes Branch Materiality (₹30.00 L) and RBI IRAC rate rules.',
      sections: [
        {
          heading: '1. Branch Planning Materiality & RBI IRAC Provisioning Matrix',
          paragraphs: [
            'Branch Planning Materiality (Firm Policy under SA 320 — VERIFY): 5% of Draft Branch PBT (₹600.00 Lakhs) = ₹30.00 Lakhs. Performance Materiality (75%) = ₹22.50 Lakhs. Clearly Trivial Threshold (5%) = ₹1.50 Lakhs.',
            'RBI IRAC Provisioning Rates: Standard (General Commercial Advances) = 0.40% | Sub-Standard Secured = 15% (Unsecured ab-initio = 25%) | Doubtful Secured Portion: D1 (up to 1 yr in Doubtful, i.e., NPA mos. 13–24) = 25%, D2 (>1 to 3 yrs, NPA mos. 25–48) = 40%, D3 (>3 yrs, NPA mos. >48) = 100% | Doubtful Unsecured Portion (O/S minus Security RV) = 100% across D1/D2/D3 | Loss Asset (or Security RV eroded < 10% of O/S) = 100%.',
            'Income Recognition Rule: Uncollected accrued interest booked on any account downgraded to NPA MUST be reversed in full.',
          ],
        },
        {
          heading: '2. Credit Sanction & Director KYC Cross-Check (KF-019 & KF-038)',
          paragraphs: [
            'KF-019 — Satpura Forge & Castings Pvt. Ltd. (Sanctioned 2023 · ₹300.00 L Term Loan): Promoter-Directors per MCA/KYC: Mr. Suresh Deshmukh (60%) & Mr. Anil Deshmukh (40%). Registered Office: Plot 44, Bhosari MIDC, Pune.',
            'KF-038 — Narmada Alloy Traders Pvt. Ltd. (Sanctioned 24 March 2026 · ₹60.00 L Working Capital Demand Loan): Promoter-Directors per MCA/KYC: Mr. Suresh Deshmukh (55%) & Mr. Anil Deshmukh (45%). Registered Office: Plot 44, Bhosari MIDC, Pune. Sanction Note: Approved by Branch Manager Rameshwar Patil under discretionary ₹60 L sub-limit in 48 hours without physical stock verification or CERSAI filing, citing "urgent quarter-end working capital need."',
          ],
        },
      ],
    },
    {
      id: 'ex-04-stock-statements',
      kind: 'document',
      code: 'EX-04',
      title: 'Stock Statement Register, Physical Stock Audit & Drawing Power Working (KF-012)',
      category: 'Stock Statements',
      date: '25 Mar 2026',
      issuer: 'Empanelled Stock Auditor (Gokhale & Co.) + Branch Credit Monitoring Register',
      referenceNo: 'KFL/DP/STK-2026-12',
      summary:
        'Proves KF-012 (Vindhya Auto Components, ₹240 L O/S) operated on an 8-month-old July 2025 stock statement while actual Drawing Power dropped to ₹150.00 L—rendering the CC account out-of-order for 133 days.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves KF-012 (₹240.00 L) is an Out-of-Order Cash Credit NPA under RBI IRAC (> 90 days continuously in excess of actual ₹150.00 L Drawing Power + stale stock statement > 3 months), requiring downgrade to Sub-Standard (15% = ₹36.00 L; +₹35.04 L MOC) and reversal of ₹18.00 L uncollected interest.',
      sections: [
        {
          heading: '1. KF-012 — Vindhya Auto Components Ltd. (Sanctioned CC Limit: ₹300.00 L | O/S 31 Mar 2026: ₹240.00 L)',
          paragraphs: [
            'Last Stock Statement Submitted by Borrower: Dated 15 July 2025 (8.5 months old on 31 March 2026 — violating RBI IRAC rule that stock statements older than 3 months are stale and Drawing Power calculated thereon is irregular). CBS continued to carry stale Drawing Power of ₹300.00 L, showing DPD = 0.',
            'Independent Stock Audit Findings (Gokhale & Co., Physical Verification dated 20 March 2026): Gross stock on floor ₹265.00 L, less obsolete/slow-moving scrap ₹25.00 L and unpaid sundry creditors ₹40.00 L = Paid-For Eligible Stock ₹200.00 L. Less stipulated 25% margin (₹50.00 L) = Verified Drawing Power of ₹150.00 Lakhs.',
            'Out-of-Order Ageing Check: Review of quarterly sales & stock records shows KF-012’s ₹240.00 L outstanding balance has continuously exceeded its true ₹150.00 L Drawing Power since 18 November 2025 (133 consecutive days > 90 days), and total credits in Q4 FY26 (₹3.50 L) were insufficient to cover interest debited (₹18.00 L uncollected FY26 interest booked as income).',
          ],
        },
      ],
    },
    {
      id: 'ex-05-valuation-reports',
      kind: 'document',
      code: 'EX-05',
      title: 'Fresh Empanelled Security Valuation Reports (KF-033 & KF-036 — March 2026)',
      category: 'Valuation Reports',
      date: '22 Mar 2026',
      issuer: 'Empanelled Bank Valuers — Sahyadri Technical Valuers Pvt. Ltd.',
      referenceNo: 'STV/KFL/VAL-2026-05',
      summary:
        'Independent March 2026 valuations slashing KF-033 realizable security from ₹450 L (stale 2021 value) to ₹250 L and confirming KF-036 security eroded to ₹8 L (6.67% of ₹120 L O/S).',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly drives two massive MOC adjustments: (1) KF-033 (NPA 40 months → Doubtful D2): ₹250 L secured × 40% (₹100 L) + ₹150 L unsecured × 100% (₹150 L) = ₹250.00 L required vs ₹100.00 L held (+₹150.00 L MOC); and (2) KF-036 (₹120 L O/S, NPA 59 months / RV ₹8 L = 6.67% < 10%): Loss Asset 100% = ₹120.00 L required vs ₹48.00 L held (+₹72.00 L MOC).',
      sections: [
        {
          heading: '1. Valuation Report A — KF-033: Aravalli Granite & Exports Ltd. (O/S: ₹400.00 L | NPA Date: 10 Dec 2022)',
          paragraphs: [
            'NPA Ageing on 31 March 2026: 39.7 months (~40 months) total NPA duration → 12 months Sub-Standard + 27.7 months in Doubtful → falls strictly in Doubtful-D2 (> 1 year up to 3 years in Doubtful: 40% on Secured Portion, 100% on Unsecured Portion). CBS erroneously left KF-033 in Doubtful-D1 at a flat 25% (₹100.00 L provision held).',
            'Security Valuation Update: CBS still relied on an outdated May 2021 valuation of ₹450.00 L (nearly 5 years old — violating RBI’s 3-year fresh valuation requirement for NPA immovable security). Fresh inspection on 18 March 2026 assessed Realizable Value of the mortgaged quarry and shed at ₹250.00 Lakhs (leaving an Unsecured Shortfall of ₹150.00 Lakhs).',
          ],
        },
        {
          heading: '2. Valuation Report B — KF-036: Chambal Solvents & Chemicals Pvt. Ltd. (O/S: ₹120.00 L | NPA Date: 15 May 2021)',
          paragraphs: [
            'NPA Ageing on 31 March 2026: 58.5 months (~59 months) total NPA duration → already > 3 years in Doubtful (D3 = 100%), yet CBS froze the account at Doubtful-D2 (40% = ₹48.00 L held).',
            'Physical Inspection & Security Erosion (22 March 2026): Solvent plant suffered severe fire damage in 2024 without valid insurance renewal and has been completely abandoned. Realizable scrap value of remaining land/machinery is only ₹8.00 Lakhs—representing 6.67% (< 10% threshold under RBI IRAC security-erosion norms) of the ₹120.00 L balance, making KF-036 an immediate LOSS Asset requiring 100% provision (₹120.00 L).',
          ],
        },
      ],
    },
    {
      id: 'ex-06-restructuring-letter',
      kind: 'document',
      code: 'EX-06',
      title: 'Bilateral Restructuring Sanction Letter — KF-029 (Godavari Cold Storage Ltd.)',
      category: 'Restructuring Letter',
      date: '15 Jan 2026',
      issuer: 'Kaveri Finance Ltd. — Pune Branch Credit Approval Memo',
      referenceNo: 'KFL/RESTR/2026/029',
      summary:
        'Records bilateral restructuring of KF-029 (₹260 L O/S, already 112 days overdue on 15 Jan 2026) via 3-year tenure extension and ₹18 L Funded Interest Term Loan, followed by immediate upgrade to Standard.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves invalid asset-classification upgrade under RBI IRAC Restructuring Norms: KF-029 was already NPA (112 DPD) when restructured without satisfactory performance monitoring period—requiring retention/downgrade to Sub-Standard (15% = ₹39.00 L; +₹37.96 L MOC) and reversal of ₹18.00 L funded/uncollected interest.',
      sections: [
        {
          heading: 'Restructuring Terms & Branch Asset Upgrade Note',
          paragraphs: [
            'Pre-Restructuring Status (15 January 2026): Term Loan KF-029 (Principal ₹260.00 Lakhs, fully secured by cold storage plant valued at ₹310.00 Lakhs) was 112 days overdue (already an NPA) due to unseasonal crop losses.',
            'Concessions Granted: Branch Manager approved a 3-year repayment moratorium/tenure extension and carved out ₹18.00 Lakhs of overdue FY26 interest into a Funded Interest Term Loan (FITL), crediting the ₹18.00 Lakhs directly to Branch Interest Income.',
            'Asset Classification Action by Branch: Immediately upon signing the restructuring letter on 15 January 2026, CBS manually upgraded KF-029 to "Standard" (DPD = 0, Provision 0.40% = ₹1.04 L) with zero post-restructuring satisfactory performance period observed (violating RBI IRAC restructuring norms).',
          ],
        },
      ],
    },
    {
      id: 'ex-07-locker-drill',
      kind: 'document',
      code: 'EX-07',
      title: 'Quarterly Safe-Deposit Locker, Vault CCTV & Fire Safety Inspection Certificate',
      category: 'Branch Operations',
      date: '14 Mar 2026',
      issuer: 'Pune Regional Security & Operations Cell',
      referenceNo: 'KFL/OPS/SEC-2026-Q4',
      summary:
        'Routine operational safety certificate confirming safe-deposit locker records, burglar alarms, and CCTV retention complied with RBI guidelines.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine operational security certificate with zero impact on loan asset classification, provisioning, or credit LFAR observations.',
      sections: [
        {
          heading: 'Inspection Result',
          paragraphs: [
            'Safe-deposit locker keys, dual-custody vault controls, and 90-day CCTV backup passed Q4 inspection on 12 March 2026 with zero discrepancies.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-ac-amc-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Branch Premises Air-Conditioning AMC & Exterior Painting Renewal',
      category: 'Administration',
      date: '21 Mar 2026',
      subject: 'FY 2026–27 Pune Branch AC Maintenance Contract Approved (₹0.95 Lakhs)',
      summary:
        'Routine administrative email confirming ₹0.95 Lakh annual AC maintenance renewal below the ₹1.50 Lakh clearly trivial threshold.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: immaterial ₹0.95 Lakh admin expense well below the ₹1.50 Lakh clearly trivial threshold and unrelated to advances or IRAC.',
      thread: [
        {
          id: 'em-kf-adm-1',
          from: 'Sunil Kale <admin.pune@kaverifinance.example> (Branch Admin)',
          to: 'Accounts Desk <accounts.pune@kaverifinance.example>',
          timestamp: '21 Mar 2026 · 15:10 IST',
          body: [
            'Annual HVAC maintenance and minor exterior painting contract for the Pune Branch has been renewed at ₹0.95 Lakhs for FY 2026–27. All FY 2025–26 bills are settled and accrued accurately.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-kf-om',
      stage: 'risk-materiality',
      title: 'Branch Overall Materiality (SA 320)',
      prompt:
        'Compute Branch Overall Materiality using the firm planning policy in EX-03 (5% of Draft Branch PBT of ₹600.00 Lakhs).',
      formatHint: 'Enter numeric value in ₹ Lakhs (e.g., 30.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 30.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-03-sanction-kyc-policy'],
      solutionSteps:
        'Draft Branch PBT = ₹600.00 Lakhs (Briefing & EX-03). Overall Materiality = 5% × ₹600.00 L = ₹30.00 Lakhs (Performance Materiality 75% = ₹22.50 L; Clearly Trivial 5% = ₹1.50 L).',
    },
    {
      id: 'calc-kf-fresh-slippages',
      stage: 'testing',
      title: 'Total Fresh NPA Slippages Downgraded From Standard (4 Accounts)',
      prompt:
        'Sum the 31 March 2026 outstanding principal balances (in ₹ Lakhs) of ALL FOUR accounts wrongly classified as Standard on CBS that must be downgraded to Sub-Standard (KF-012, KF-019, KF-024, and KF-029).',
      formatHint: 'Enter total fresh slippages in ₹ Lakhs (e.g., 1000.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 1000.0,
      tolerance: 1.0,
      weight: 1,
      referenceExhibitIds: [
        'ex-01-loan-tape',
        'ex-02-account-statements',
        'ex-04-stock-statements',
        'ex-06-restructuring-letter',
      ],
      solutionSteps:
        'KF-012 Vindhya Auto (₹240.00 L — stale stock/out-of-order) + KF-019 Satpura Forge (₹300.00 L — connected-borrower evergreening) + KF-024 Konkan Builders (₹200.00 L — same-day circular credit upgradation) + KF-029 Godavari Cold Storage (₹260.00 L — invalid restructuring upgrade) = ₹1,000.00 Lakhs (raising Branch Gross NPAs from ₹1,420.00 L to ₹2,420.00 L).',
    },
    {
      id: 'calc-kf-d2-split',
      stage: 'testing',
      title: 'Additional Provision (MOC) Required on KF-033 (Aravalli Granite — Doubtful D2 Split)',
      prompt:
        'From EX-01 and EX-05, compute the ADDITIONAL provision (in ₹ Lakhs) required on KF-033 (O/S ₹400.00 L, NPA 40 months → D2, fresh Realizable Value ₹250.00 L, Held Provision ₹100.00 L).',
      formatHint: 'Enter additional provision in ₹ Lakhs (e.g., 150.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 150.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01-loan-tape', 'ex-03-sanction-kyc-policy', 'ex-05-valuation-reports'],
      solutionSteps:
        'KF-033 is in Doubtful-D2 (40 months NPA = 12 mos Sub-Standard + 28 mos Doubtful). Secured Portion = ₹250.00 L × 40% = ₹100.00 L. Unsecured Portion = (₹400.00 L − ₹250.00 L = ₹150.00 L) × 100% = ₹150.00 L. Total Required = ₹250.00 L minus Held Provision ₹100.00 L = ₹150.00 Lakhs additional provision.',
    },
    {
      id: 'calc-kf-total-addl-prov',
      stage: 'testing',
      title: 'Total Additional Credit Provision (MOC) Across All 6 Misclassified Accounts',
      prompt:
        'Compute the TOTAL additional credit provision (Required minus Held, in ₹ Lakhs) across ALL SIX misclassified accounts: KF-012, KF-019, KF-024, KF-029, KF-033, and KF-036.',
      formatHint: 'Enter total additional provision in ₹ Lakhs (e.g., 368.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 368.0,
      tolerance: 1.0,
      weight: 1,
      referenceExhibitIds: [
        'ex-01-loan-tape',
        'ex-02-account-statements',
        'ex-04-stock-statements',
        'ex-05-valuation-reports',
        'ex-06-restructuring-letter',
      ],
      solutionSteps:
        'KF-012: 36.00 − 0.96 = 35.04 | KF-019: 45.00 − 1.20 = 43.80 | KF-024: 30.00 − 0.80 = 29.20 | KF-029: 39.00 − 1.04 = 37.96 | KF-033: 250.00 − 100.00 = 150.00 | KF-036: 120.00 − 48.00 = 72.00 → Total Additional Provision = ₹368.00 Lakhs (Total Required ₹520.00 L minus Held ₹152.00 L).',
    },
    {
      id: 'calc-kf-total-pbt-hit',
      stage: 'testing',
      title: 'Aggregate Pre-Tax Branch Profit Reduction (MOC: Provision + Interest Reversal)',
      prompt:
        'Combine Total Additional Credit Provision (₹368.00 L) plus Total Uncollected FY26 Interest Reversal across the 4 freshly downgraded NPAs (KF-012, KF-019, KF-024, KF-029) to compute total pre-tax Branch PBT reduction (in ₹ Lakhs).',
      formatHint: 'Enter total pre-tax MOC impact in ₹ Lakhs (e.g., 440.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'L',
      expectedValue: 440.0,
      tolerance: 1.5,
      weight: 1,
      referenceExhibitIds: ['ex-01-loan-tape', 'ex-02-account-statements', 'ex-04-stock-statements', 'ex-06-restructuring-letter'],
      solutionSteps:
        'Uncollected Interest Reversal = KF-012 (₹18.00 L) + KF-019 (₹22.00 L) + KF-024 (₹14.00 L) + KF-029 (₹18.00 L) = ₹72.00 Lakhs. Aggregate Pre-Tax MOC Impact = ₹368.00 L Additional Provision + ₹72.00 L Interest Reversal = ₹440.00 Lakhs (reducing Branch PBT from ₹600.00 L to ₹160.00 L).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select loan accounts below to inspect ledger vouching, stock audit, KYC, and security valuation outputs. Then document your formal Condition, Criteria, and Effect findings in Working Papers WP-T1 through WP-T3.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-kf-evergreen',
        referenceCode: 'KF-019 & KF-038',
        area: 'Connected-Borrower Evergreening',
        description:
          'Ledger trace of 26 March 2026 ₹54.00 L arrears clearance on KF-019 (Satpura Forge, ₹300 L) against fresh disbursement to KF-038 (Narmada Alloy, ₹60 L).',
        recordedAmountLabel: '₹300.00 L (+ ₹60.00 L Conduit)',
        vouchingResult:
          'EX-03 Director KYC proves KF-019 and KF-038 share identical promoter-directors (Suresh & Anil Deshmukh) and registered office. EX-02 timestamped ledger proves KF-038 disbursed ₹60.00 L at 11:20 AM on 26 Mar (approved in 48 hours without stock audit) and wired ₹54.00 L within 2 hours to clear KF-019’s 88-day overdue arrears. Substance-over-form requires downgrading KF-019 to Sub-Standard (₹43.80 L addl. provision + ₹22.00 L interest reversal) and reporting KF-038 diversion in LFAR.',
        linkedExhibitId: 'ex-02-account-statements',
        hasException: true,
      },
      {
        id: 'smp-kf-sameday',
        referenceCode: 'KF-024',
        area: 'SMA-2 Same-Day Upgradation',
        description:
          'Ledger verification of 30 March 2026 upgrade of KF-024 (Konkan Builders, ₹200 L) from SMA-2 (89 DPD) to Standard.',
        recordedAmountLabel: '₹200.00 L (₹16.00 L Round-Trip)',
        vouchingResult:
          'EX-02 reveals ₹16.00 L credited from sister account at 11:05 AM on 30 March (resetting DPD to 0) was drawn right back out at 16:40 PM the exact same day via Branch Manager override—repeating on 1 April. Artificial window-dressing cannot prevent NPA classification: downgrade to Sub-Standard (₹29.20 L addl. provision + ₹14.00 L interest reversal) and report in LFAR.',
        linkedExhibitId: 'ex-02-account-statements',
        hasException: true,
      },
      {
        id: 'smp-kf-stock-dp',
        referenceCode: 'KF-012',
        area: 'Stale Stock Statement & Out-of-Order CC',
        description:
          'Verification of KF-012 (Vindhya Auto Components, ₹240 L) Drawing Power against EX-04 Stock Audit.',
        recordedAmountLabel: '₹240.00 L vs ₹150.00 L DP',
        vouchingResult:
          'Last borrower stock statement is 8.5 months stale (15 July 2025). March 2026 stock audit verified eligible DP of only ₹150.00 L, proving KF-012 has been continuously overdrawn above DP for 133 days with Q4 credits (₹3.50 L) below interest debited (₹18.00 L). Downgrade to Sub-Standard (+₹35.04 L provision + ₹18.00 L interest reversal).',
        linkedExhibitId: 'ex-04-stock-statements',
        hasException: true,
      },
      {
        id: 'smp-kf-restr',
        referenceCode: 'KF-029',
        area: 'Bilateral Restructuring Upgrade',
        description:
          'Review of 15 Jan 2026 restructuring & immediate Standard upgrade of KF-029 (Godavari Cold Storage, ₹260 L).',
        recordedAmountLabel: '₹260.00 L + ₹18.00 L FITL',
        vouchingResult:
          'EX-06 confirms KF-029 was already 112 DPD (NPA) on 15 Jan 2026 when tenure was extended 3 years and ₹18.00 L overdue interest funded into FITL and booked as income—then immediately upgraded to Standard with zero monitoring period. Violates RBI IRAC restructuring norms: retain as Sub-Standard (+₹37.96 L provision + ₹18.00 L interest reversal).',
        linkedExhibitId: 'ex-06-restructuring-letter',
        hasException: true,
      },
      {
        id: 'smp-kf-val-d2-loss',
        referenceCode: 'KF-033 & KF-036',
        area: 'Doubtful D2 Split & Loss Erosion',
        description:
          'Verification of NPA ageing and March 2026 empanelled valuations (EX-05) for KF-033 (₹400 L) and KF-036 (₹120 L).',
        recordedAmountLabel: '₹400.00 L & ₹120.00 L',
        vouchingResult:
          'KF-033 (NPA 40 mos → D2, RV ₹250 L) needs ₹100 L (40% secured) + ₹150 L (100% unsecured) = ₹250 L vs ₹100 L held (+₹150.00 L MOC). KF-036 (NPA 59 mos → D3/Loss, burnt unit RV ₹8 L = 6.67% < 10%) needs 100% = ₹120 L vs ₹48 L held (+₹72.00 L MOC).',
        linkedExhibitId: 'ex-05-valuation-reports',
        hasException: true,
      },
      {
        id: 'smp-kf-001-clean',
        referenceCode: 'KF-001',
        area: 'Clean Standard Term Loan Control',
        description:
          'Vouching of KF-001 (Deccan Precision Tools, ₹250 L) repayment track record, CERSAI charge, and valuation.',
        recordedAmountLabel: '₹250.00 L (0 DPD)',
        vouchingResult:
          'All 12 monthly installments paid on or before due date from operating revenues; valid CERSAI charge and 2025 valuation (₹320 L) verified; 0.40% Standard provision (₹1.00 L) accurately held. No exception observed.',
        linkedExhibitId: 'ex-01-loan-tape',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-evergreen-sameday',
        title: 'Working Paper WP-T1: Hidden Evergreening (KF-019 / KF-038) & Same-Day SMA Upgradation (KF-024)',
        prompt:
          'Document Condition, Criteria, and Effect for the circular financing on KF-019/KF-038 and the 30 March same-day round-trip credit on KF-024.',
        modelCondition:
          'KF-019 (Satpura Forge, ₹300 L, 88 DPD) was cleared on 26 Mar via ₹54 L RTGS wired within 2 hours from fresh ₹60 L loan KF-038 sanctioned to common-promoter entity Narmada Alloy without stock verification (EX-02 & EX-03). Separately, KF-024 (Konkan Builders, ₹200 L, 89 DPD) was upgraded from SMA-2 via a ₹16 L credit at 11:05 AM on 30 Mar that was withdrawn right back out at 16:40 PM the exact same day (EX-02).',
        modelCriteria:
          'RBI IRAC Norms (and 12 Nov 2021 clarifications) require asset classification based on genuine recovery of arrears—prohibiting evergreening through connected borrowers or artificial window-dressing via same-day circular credits—and mandate reporting credit-appraisal lapses and fund diversion in the LFAR (and evaluating RBI Fraud Master Directions).',
        modelEffect:
          'Both KF-019 and KF-024 must be downgraded to Sub-Standard (additional provisions ₹43.80 L + ₹29.20 L = ₹73.00 L; uncollected interest reversals ₹22.00 L + ₹14.00 L = ₹36.00 L), and both evergreening/KF-038 fund diversion and window-dressing must be reported prominently in the LFAR.',
      },
      {
        id: 'finding-dp-restructuring',
        title: 'Working Paper WP-T2: Out-of-Order CC / Stale Stock Statement (KF-012) & Invalid Restructuring Upgrade (KF-029)',
        prompt:
          'Document Condition, Criteria, and Effect for KF-012’s stale stock statement/Drawing Power shortfall and KF-029’s immediate post-restructuring upgrade.',
        modelCondition:
          'KF-012 (₹240 L) relied on an 8.5-month-old July 2025 stock statement while actual DP verified on 20 Mar 2026 was ₹150 L (133 days out-of-order, Q4 credits below interest debited, EX-04). KF-029 (₹260 L) was 112 DPD when restructured on 15 Jan 2026 with ₹18 L FITL booked as income and immediately upgraded to Standard without any monitoring period (EX-06).',
        modelCriteria:
          'RBI IRAC classifies a Cash Credit account as NPA if out-of-order > 90 days (continuously exceeding DP, stale stock statement > 3 months, or credits insufficient to cover interest), and requires restructured NPA accounts to remain Sub-Standard until satisfactory performance over the prescribed monitoring period while prohibiting income recognition on FITL of NPA accounts.',
        modelEffect:
          'Both KF-012 and KF-029 must be classified as Sub-Standard (additional provisions ₹35.04 L + ₹37.96 L = ₹73.00 L; interest reversals ₹18.00 L + ₹18.00 L = ₹36.00 L) and credit-monitoring deficiencies reported in the LFAR.',
      },
      {
        id: 'finding-d2-loss-valuation',
        title: 'Working Paper WP-T3: Doubtful D2 Split Provisioning (KF-033) & Security Erosion Below 10% (KF-036)',
        prompt:
          'Document Condition, Criteria, and Effect for KF-033’s outdated 2021 valuation/D1 misclassification and KF-036’s abandoned plant security erosion.',
        modelCondition:
          'KF-033 (₹400 L, NPA 40 months → D2) was held in D1 at flat 25% (₹100 L) using a stale 2021 valuation (₹450 L) despite fresh 18 Mar 2026 RV dropping to ₹250 L (EX-05). KF-036 (₹120 L, NPA 59 months) was held in D2 at 40% (₹48 L) despite fire-damaged abandoned collateral worth only ₹8 L (6.67% of O/S, EX-05).',
        modelCriteria:
          'RBI IRAC requires fresh NPA immovable security valuation every 3 years, split provisioning on Doubtful D2 (40% Secured + 100% Unsecured), and immediate 100% Loss Asset classification where security realizable value erodes below 10% of outstanding (or > 3 years in Doubtful = D3 100%).',
        modelEffect:
          'Additional MOC provisions required: ₹150.00 L on KF-033 and ₹72.00 L on KF-036 (total ₹222.00 L), bringing total branch MOC to ₹368.00 L additional provision + ₹72.00 L interest reversal = ₹440.00 L pre-tax profit reduction.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-kf-outoforder-restr',
      stage: 'risk-materiality',
      title: 'RBI IRAC NPA Triggers — Out-of-Order Cash Credit (KF-012) & Restructuring Upgrade (KF-029)',
      context:
        'CBS shows DPD = 0 and "Standard" for both KF-012 (Vindhya Auto Components, ₹240 L CC — stale July 2025 stock statement, verified DP ₹150 L, EX-04) and KF-029 (Godavari Cold Storage, ₹260 L Term Loan — 112 DPD restructured on 15 Jan 2026 with ₹18 L FITL, EX-06).',
      prompt:
        'How must KF-012 and KF-029 be classified and treated for income recognition under RBI IRAC norms?',
      options: [
        {
          id: 'opt-ir1-correct',
          text: 'Downgrade BOTH to Sub-Standard (15% secured): KF-012 is out-of-order >90d vs ₹150 L DP (8.5m stale stock statement); KF-029 cannot upgrade upon restructuring without satisfactory performance (+₹35.04 L & +₹37.96 L prov., reverse ₹18 L interest each).',
        },
        {
          id: 'opt-ir1-1',
          text: 'Keep KF-012 as Standard because CBS DPD is 0 and its fixed collateral is valued at ₹260 L, while downgrading only KF-029 to Sub-Standard without reversing the ₹18.00 L FITL since overdue interest was capitalized into a new term loan.',
        },
        {
          id: 'opt-ir1-2',
          text: 'Downgrade KF-012 to Sub-Standard for the stale stock statement, but retain KF-029 as Standard (Restructured) at 5% provision because management executed a signed bilateral restructuring agreement before 31 March 2026.',
        },
        {
          id: 'opt-ir1-3',
          text: 'Keep both KF-012 and KF-029 as Standard Assets on 31 March 2026 and issue only a routine housekeeping note in the LFAR asking the branch to collect fresh stock statements and monitor KF-029 during Q1 FY 2026–27.',
        },
      ],
      correctOptionId: 'opt-ir1-correct',
      relevantExhibitIds: ['ex-01-loan-tape', 'ex-04-stock-statements', 'ex-06-restructuring-letter'],
      weight: 1,
      standardReference:
        'RBI IRAC Master Circular — Out-of-Order CC, Stale Stock Statements (> 3 mos) & Restructuring Asset Classification',
      debriefExplanation:
        'Under RBI IRAC norms, CBS DPD = 0 never overrides substance: (1) KF-012 is out-of-order > 90 days (133 days above verified ₹150 L DP + stale stock statement > 3 months + credits below interest), and (2) restructuring an NPA account (112 DPD) cannot trigger an immediate upgrade to Standard, nor can funded overdue interest (FITL ₹18 L) be booked as realized income. Both must be Sub-Standard with full interest reversal.',
    },
    {
      id: 'dec-kf-evergreen-sameday',
      stage: 'testing',
      title: 'Detecting Evergreening (KF-019 / KF-038) & Same-Day Credit Window-Dressing (KF-024)',
      context:
        'Cross-checking EX-01 against EX-02 (March transaction statements) and EX-03 (Director KYC) exposes two March 2026 anomalies: ₹54.00 L wired from newly disbursed connected-borrower loan KF-038 to clear KF-019’s 88-day arrears within 2 hours, and a ₹16.00 L credit on KF-024 drawn right back out 5.5 hours later on 30 March.',
      prompt:
        'What is the required IRAC classification, income-recognition action, and audit response for KF-019, KF-038, and KF-024?',
      options: [
        {
          id: 'opt-evg-correct',
          text: 'Downgrade BOTH KF-019 (₹300 L) & KF-024 (₹200 L) to Sub-Standard (+₹43.80 L & +₹29.20 L prov.; reverse ₹22.00 L & ₹14.00 L interest): evergreening and same-day credits aren’t genuine recovery; flag KF-038 diversion and overrides in LFAR.',
        },
        {
          id: 'opt-evg-1',
          text: 'Retain KF-019 as Standard because Narmada Alloy Traders (KF-038) is a separate corporate legal entity under the Companies Act, while downgrading only KF-024 for the same-day round-trip credit on 30 March.',
        },
        {
          id: 'opt-evg-2',
          text: 'Retain BOTH KF-019 and KF-024 as Standard on 31 March 2026 because CBS automated EOD processing verified DPD = 0 before midnight on 31 March, and merely recommend tighter sanction controls in a private management letter.',
        },
        {
          id: 'opt-evg-3',
          text: 'Downgrade KF-019 and KF-024 directly to Loss Assets (100% provision = ₹500 L) solely because evergreening and window-dressing occurred, ignoring their verified realizable collateral values of ₹380 L and ₹260 L.',
        },
      ],
      correctOptionId: 'opt-evg-correct',
      relevantExhibitIds: ['ex-01-loan-tape', 'ex-02-account-statements', 'ex-03-sanction-kyc-policy'],
      weight: 1,
      standardReference:
        'RBI IRAC Master Circular & 12 Nov 2021 Clarifications (Genuine Recovery / Upgradation) · RBI LFAR & Fraud Master Directions',
      debriefExplanation:
        'Substance governs over CBS DPD: evergreening an 88-day overdue loan via a fresh loan to a common-promoter entity (KF-038 → KF-019) and upgrading an 89-day SMA-2 account via a same-day circular withdrawal (KF-024) are classic artificial NPA avoidance schemes. Both must be downgraded to Sub-Standard (not Loss, since genuine collateral of ₹380 L and ₹260 L exists), uncollected interest reversed, and KF-038 diversion + Branch Manager overrides escalated in the LFAR.',
    },
    {
      id: 'dec-kf-d2-loss-split',
      stage: 'testing',
      title: 'Doubtful D2 Split Provisioning (KF-033) & Loss Asset Security Erosion (KF-036)',
      context:
        'Compare EX-01 (CBS Held Provisions) against EX-05 (March 2026 Empanelled Valuation Reports) for existing NPAs KF-033 (₹400 L, NPA 40 months, fresh RV ₹250 L) and KF-036 (₹120 L, NPA 59 months, fire-damaged scrap RV ₹8 L).',
      prompt:
        'Which provisioning treatment strictly complies with RBI IRAC split-provisioning and security-erosion rules?',
      options: [
        {
          id: 'opt-d2-correct',
          text: 'Reclassify KF-033 to Doubtful-D2 split (40%×₹250 L + 100%×₹150 L = ₹250 L; +₹150.00 L MOC), and KF-036 to Loss Asset at 100% (₹120 L; +₹72.00 L MOC) — ₹8 L RV is 6.67% (<10%) of balance and NPA >4 yrs.',
        },
        {
          id: 'opt-d2-1',
          text: 'Apply a flat 40% Doubtful-D2 rate to the entire ₹400 L balance of KF-033 (₹160 L total; +₹60 L MOC) and apply 40% to the ₹8 L scrap value of KF-036 plus 100% on ₹112 L (₹115.20 L total).',
        },
        {
          id: 'opt-d2-2',
          text: 'Continue using the 2021 valuation of ₹450 L on KF-033 (requiring only 40% × ₹400 L = ₹160 L) until the quarry is auctioned under SARFAESI, and classify KF-036 as Doubtful-D3 only after RBI inspectors confirm the fire loss.',
        },
        {
          id: 'opt-d2-3',
          text: 'Apply 25% (D1) to KF-033’s ₹250 L secured + 100% to ₹150 L unsecured (₹212.50 L), and keep KF-036 at 40% pending insurance claim.',
        },
      ],
      correctOptionId: 'opt-d2-correct',
      relevantExhibitIds: ['ex-01-loan-tape', 'ex-03-sanction-kyc-policy', 'ex-05-valuation-reports'],
      weight: 1,
      standardReference:
        'RBI IRAC Master Circular — Doubtful D1/D2/D3 Split Provisioning, 3-Year Valuation Rule & < 10% Security Erosion to Loss',
      debriefExplanation:
        'Textbook RBI IRAC computation: (1) KF-033 at 40 months NPA is 28 months in Doubtful → D2 (40% on ₹250 L verified RV = ₹100 L + 100% on ₹150 L unsecured shortfall = ₹150 L → ₹250 L total vs. ₹100 L held = +₹150.00 L MOC). (2) KF-036 has RV of ₹8 L (6.67% < 10% of ₹120 L) AND 59 months NPA (> 3 yrs in Doubtful) → immediate Loss Asset at 100% (₹120 L vs. ₹48 L held = +₹72.00 L MOC).',
    },
    {
      id: 'dec-kf-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Branch Manager Pushback on CBS DPD & Separate Corporate Entity',
      context:
        'You present your ₹440.00 Lakh MOC (₹368.00 L additional provision + ₹72.00 L interest reversal) to Branch Manager Rameshwar Patil on 6 April 2026.',
      dialogue: [
        {
          speaker: 'Rameshwar Patil',
          role: 'Branch Manager, Kaveri Finance Ltd. (Pune Corporate Credit Branch)',
          statement:
            '"Look, I accept your MOC on KF-033 and KF-036—those were already legacy NPAs. I’ll even accept KF-012’s stock audit. But downgrading KF-019 (Satpura Forge) and KF-024 (Konkan Builders) is unfair! Under RBI IRAC norms, asset classification is borrower-wise by legal entity—Narmada Alloy (KF-038) is a separate private limited company with its own CIN, and CBS literally shows ZERO days past due on KF-019 on 31 March. And on KF-024, ₹16 Lakhs genuinely landed in the account on 30 March clearing all arrears before the borrower needed site funds that afternoon. Don’t destroy my branch’s ₹600 Lakh profit over technicalities!"',
        },
      ],
      prompt:
        'How should Deshmukh & Associates respond to Branch Manager Rameshwar Patil’s partly reasonable legal-entity and CBS-DPD pushback?',
      options: [
        {
          id: 'opt-bm1-correct',
          text: 'Borrower-wise rule applies per entity (KF-038 isn’t auto cross-defaulted), yet downgrade KF-019 & KF-024 to Sub-Standard (reverse ₹36 L): circular cash masks 90+ DPD arrears.',
        },
        {
          id: 'opt-bm1-1',
          text: 'Accept the Branch Manager’s legal-entity point on KF-019 and drop its ₹43.80 L provision and ₹22.00 L interest reversal from the MOC, while retaining only KF-024, KF-012, KF-029, KF-033, and KF-036.',
        },
        {
          id: 'opt-bm1-2',
          text: 'Compromise by leaving KF-019 and KF-024 as Standard Assets on 31 March 2026 in exchange for creating an ad-hoc ₹30.00 Lakh general floating provision so Branch PBT stays above ₹300 Lakhs.',
        },
        {
          id: 'opt-bm1-3',
          text: 'Agree that CBS automated EOD DPD = 0 is binding on statutory branch auditors under RBI IT automation circulars, and limit your audit action strictly to KF-033 and KF-036.',
        },
      ],
      correctOptionId: 'opt-bm1-correct',
      relevantExhibitIds: ['ex-02-account-statements', 'ex-03-sanction-kyc-policy', 'ex-01-loan-tape'],
      weight: 1,
      standardReference: 'RBI IRAC Norms (Borrower-Wise vs. Evergreening / Genuine Recovery) · SA 240 · SA 500',
      debriefExplanation:
        'Rameshwar Patil is partly right that RBI’s borrower-wise rule classifies legal entities separately—meaning common directorship alone does not automatically taint a healthy sister company. However, KF-019 is NOT being downgraded merely for common directorship: EX-02 proves the branch itself funded KF-019’s overdue arrears via a 2-hour circular RTGS from freshly disbursed KF-038! Similarly, KF-024’s same-day withdrawal proves zero genuine recovery. Both MOC downgrades are non-negotiable.',
    },
    {
      id: 'dec-kf-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Credit Head Pushback on Clean LFAR After Full MOC Acceptance',
      context:
        'Regional Credit Head Pradeep Joshi intervenes on 8 April 2026 and instructs the branch to accept and post your ENTIRE ₹440.00 Lakh MOC (₹368.00 L additional provision + ₹72.00 L interest reversal, reducing Branch PBT from ₹600.00 L to ₹160.00 L). Now he meets you regarding the Long Form Audit Report (LFAR).',
      dialogue: [
        {
          speaker: 'Pradeep Joshi',
          role: 'Regional Credit Operations Head, Kaveri Finance Ltd.',
          statement:
            '"We appreciate your thorough audit and have accepted 100% of your ₹440.00 Lakh MOC—every single rupee of additional provision and interest reversal is now booked in the branch accounts, so the financial statements show a completely true and fair view with ZERO unadjusted misstatements! Since our accounts are now 100% corrected, please issue a clean LFAR without writing adverse observations on the KF-038/KF-019 evergreening, KF-024 same-day override, stale stock statements, or outdated valuations—why flag internal issues to Head Office and RBI when the numbers are already fixed?"',
        },
      ],
      prompt:
        'Once management books 100% of the ₹440.00 Lakh MOC, what is the statutory branch auditor’s mandatory duty regarding the LFAR?',
      options: [
        {
          id: 'opt-lf2-correct',
          text: 'Full ₹440 L MOC enables an Unmodified main opinion, YET never a clean LFAR: RBI LFAR guidelines require reporting evergreening (KF-038→KF-019), KF-024 override, stale stock (KF-012), KF-029 upgrade & overdue valuations.',
        },
        {
          id: 'opt-lf2-1',
          text: 'Issue a completely clean LFAR because the sole purpose of the LFAR is to list unadjusted misstatements that management refused to record in the Memorandum of Changes (MOC).',
        },
        {
          id: 'opt-lf2-2',
          text: 'Report only the non-financial housekeeping lapses (stale stock statement on KF-012 and overdue 2021 valuation on KF-033) in the LFAR, while omitting the KF-038/KF-019 evergreening and KF-024 same-day override so as not to trigger an RBI inspection.',
        },
        {
          id: 'opt-lf2-3',
          text: 'Issue an Adverse Opinion on the main branch financial statements even after management books 100% of the ₹440.00 L MOC, because evergreening automatically prohibits an Unmodified opinion on corrected financials.',
        },
      ],
      correctOptionId: 'opt-lf2-correct',
      relevantExhibitIds: [
        'ex-02-account-statements',
        'ex-03-sanction-kyc-policy',
        'ex-04-stock-statements',
        'ex-05-valuation-reports',
        'ex-06-restructuring-letter',
      ],
      weight: 1,
      standardReference: 'RBI LFAR Guidelines (Revised 2020) · RBI Fraud Master Directions · SA 700 (Revised)',
      debriefExplanation:
        'VITAL BANK AUDIT RULE: Accepting an MOC corrects the financial statements (enabling an Unmodified main audit opinion once financials reflect true & fair numbers), but NEVER extinguishes LFAR reporting! The LFAR specifically exists to alert the Central Statutory Auditor (CSA), Audit Committee of the Board, and RBI to internal-control breakdowns—especially evergreening/fund diversion (KF-038 → KF-019), manual Branch Manager window-dressing overrides (KF-024), stale stock monitoring (KF-012), non-compliant restructuring (KF-029), and outdated valuations (KF-033/KF-036).',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-kf-moc-lfar',
      title:
        'Draft: Asset Classification & Provision Working (MOC Summary) + Critical Long Form Audit Report (LFAR) Paragraphs',
      prompt:
        'Prepare two formal deliverables for the FY 2025–26 Statutory Branch Audit of Kaveri Finance Ltd. (Pune Corporate Credit Branch): (Part A) Asset Classification, Provisioning & Interest Reversal Working (MOC Summary) listing all 6 misclassified accounts (KF-012, KF-019, KF-024, KF-029, KF-033, KF-036) with exact Required Provision, Held Provision, Additional Provision (reconciling to ₹368.00 Lakhs), Uncollected Interest Reversal (reconciling to ₹72.00 Lakhs), and Total Pre-Tax PBT Impact (₹440.00 Lakhs, reducing Branch PBT from ₹600.00 L to ₹160.00 L); and (Part B) Three Critical Long Form Audit Report (LFAR — Advances Section) observations covering: (1) Credit Appraisal, Fund Diversion & Connected-Borrower Evergreening (KF-038 → KF-019) + Same-Day SMA Window-Dressing (KF-024), (2) Credit Monitoring, Stale Stock Statements & Drawing Power Controls (KF-012) + Non-Compliant Restructuring Upgrade (KF-029), and (3) Security Valuation Delays & NPA Provisioning Shortfalls (KF-033 & KF-036)—noting explicitly why LFAR reporting remains mandatory even after the MOC is accepted.',
      guidanceNote:
        'Present Part A as a clear account-by-account reconciliation (₹368.00 L Addl. Provision + ₹72.00 L Interest Reversal = ₹440.00 L) and Part B using crisp LFAR observation headings citing account numbers, dates, amounts, and RBI IRAC / control lapses.',
      recommendedWords: '240–360 words',
      minWordCount: 168,
      modelAnswer: [
        'PART A — MEMORANDUM OF CHANGES (MOC): ASSET CLASSIFICATION, PROVISIONING & INCOME REVERSAL (₹ IN LAKHS):',
        '1. KF-012 (Vindhya Auto Components, O/S ₹240.00 L): Standard → Sub-Standard (15% Secured). Req. ₹36.00 L − Held ₹0.96 L = +₹35.04 L Addl. Prov. | Interest Reversal: ₹18.00 L.',
        '2. KF-019 (Satpura Forge & Castings, O/S ₹300.00 L): Standard → Sub-Standard (15% Secured — Evergreening via KF-038). Req. ₹45.00 L − Held ₹1.20 L = +₹43.80 L Addl. Prov. | Interest Reversal: ₹22.00 L.',
        '3. KF-024 (Konkan Builders & Infra, O/S ₹200.00 L): Standard → Sub-Standard (15% Secured — Same-Day Credit Window-Dressing). Req. ₹30.00 L − Held ₹0.80 L = +₹29.20 L Addl. Prov. | Interest Reversal: ₹14.00 L.',
        '4. KF-029 (Godavari Cold Storage, O/S ₹260.00 L): Standard (Restr.) → Sub-Standard (15% Secured — Invalid Upgrade). Req. ₹39.00 L − Held ₹1.04 L = +₹37.96 L Addl. Prov. | Interest Reversal: ₹18.00 L.',
        '5. KF-033 (Aravalli Granite, O/S ₹400.00 L, NPA 40 mos): Doubtful-D1 → Doubtful-D2 (40% × ₹250 L Sec = ₹100 L + 100% × ₹150 L Unsec = ₹150 L). Req. ₹250.00 L − Held ₹100.00 L = +₹150.00 L Addl. Prov. | Int. Reversal: ₹0.00 L.',
        '6. KF-036 (Chambal Solvents, O/S ₹120.00 L, NPA 59 mos, RV ₹8 L = 6.67% < 10%): Doubtful-D2 → Loss (100%). Req. ₹120.00 L − Held ₹48.00 L = +₹72.00 L Addl. Prov. | Int. Reversal: ₹0.00 L.',
        'MOC TOTALS: Fresh Slippages = ₹1,000.00 L (Audited GNPA ₹2,420.00 L / 30.25%) | Total Additional Provision = ₹368.00 L (Total Prov. ₹957.32 L) | Total Interest Reversal = ₹72.00 L | Total Pre-Tax PBT Impact = ₹440.00 L (Adjusted Branch PBT = ₹160.00 L).',
        'PART B — CRITICAL LONG FORM AUDIT REPORT (LFAR — ADVANCES SECTION; MANDATORY EVEN POST-MOC ACCEPTANCE):',
        '• LFAR Obs. 1 — Credit Appraisal Override, Evergreening & SMA Window-Dressing: On 24 Mar 2026, Branch Manager sanctioned ₹60.00 L (KF-038, Narmada Alloy) in 48 hours without stock audit or CERSAI filing; within 2 hours of 26 Mar disbursement, ₹54.00 L was routed via RTGS to clear 88-day overdue arrears of common-promoter borrower KF-019 (Satpura Forge). Separately, KF-024 (89 DPD) was upgraded from SMA-2 on 30 Mar via a ₹16.00 L credit withdrawn back out 5.5 hours later via manual Branch Manager override. Both indicate severe internal-control overrides, fund diversion, and artificial NPA suppression requiring Head Office vigilance review and evaluation under RBI Fraud Master Directions.',
        '• LFAR Obs. 2 — Post-Sanction Monitoring, Stale Stock Statements & Restructuring Governance: KF-012 operated on an 8.5-month stale stock statement (July 2025) masking a ₹90.00 L Drawing Power shortfall (133 days out-of-order). KF-029 (112 DPD) was restructured bilaterally on 15 Jan 2026 with ₹18.00 L FITL booked to income and immediately upgraded to Standard without a monitoring period, breaching RBI IRAC restructuring norms.',
        '• LFAR Obs. 3 — Delayed Security Valuations & NPA Ageing Controls: CBS failed to auto-migrate KF-033 (40 mos) to D2 and KF-036 (59 mos) to D3/Loss, and relied on a 5-year-old 2021 valuation for KF-033 (violating RBI’s 3-year valuation norm) and uninsured burnt collateral (6.67% RV) on KF-036. Although management booked the full ₹440.00 L MOC, reporting these systemic control failures in the LFAR remains mandatory for the Central Statutory Auditor and Audit Committee.',
      ],
      keyTerms: [
        { term: '₹368', aliases: ['368.00', '368 l', '368 lakh'], rubricPointId: 'rub-kf-d2-loss', minOccurrences: 1 },
        { term: '₹72', aliases: ['72.00', '72 l', 'interest reversal'], rubricPointId: 'rub-kf-fresh-4', minOccurrences: 1 },
        { term: '₹440', aliases: ['440.00', '440 l', '160.00'], rubricPointId: 'rub-kf-d2-loss', minOccurrences: 1 },
        { term: '₹150', aliases: ['150.00', 'kf-033', 'd2', 'split'], rubricPointId: 'rub-kf-d2-loss', minOccurrences: 1 },
        { term: 'Evergreening', aliases: ['kf-019', 'kf-038', 'connected borrower', 'fund diversion'], rubricPointId: 'rub-kf-lfar-evergreen', minOccurrences: 1 },
        { term: 'Same-Day', aliases: ['kf-024', 'window-dressing', 'round-trip', 'sma-2'], rubricPointId: 'rub-kf-lfar-evergreen', minOccurrences: 1 },
        { term: 'LFAR', aliases: ['long form audit report'], rubricPointId: 'rub-kf-lfar-monitoring', minOccurrences: 1 },
        { term: 'Loss', aliases: ['kf-036', '10%', '6.67%', '100%'], rubricPointId: 'rub-kf-lfar-mandatory', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-kf-fresh-4',
          criterion: 'MOC Working — 4 Fresh Slippages (KF-012, KF-019, KF-024, KF-029 = ₹1,000 L)',
          detail:
            'Accurately downgraded all four accounts to Sub-Standard (15%), computing exact additional provisions (₹35.04 L, ₹43.80 L, ₹29.20 L, ₹37.96 L = ₹146.00 L) and interest reversals (₹18 + ₹22 + ₹14 + ₹18 = ₹72.00 L).',
          maxPoints: 6,
        },
        {
          id: 'rub-kf-d2-loss',
          criterion: 'MOC Working — Doubtful D2 Split (KF-033: +₹150 L) & Loss Erosion (KF-036: +₹72 L)',
          detail:
            'Computed KF-033 D2 split (40% of ₹250 L secured + 100% of ₹150 L unsecured = ₹250 L vs ₹100 L held) and KF-036 Loss Asset (100% = ₹120 L vs ₹48 L held), reconciling grand total MOC to ₹368.00 L Addl. Provision / ₹440.00 L PBT impact.',
          maxPoints: 6,
        },
        {
          id: 'rub-kf-lfar-evergreen',
          criterion: 'LFAR Observation 1 — Evergreening (KF-038 → KF-019) & Same-Day Credits (KF-024)',
          detail:
            'Drafted sharp LFAR reporting on connected-borrower circular funding, discretionary 48-hour sanction without stock/CERSAI check, same-day manual override on KF-024, and fraud/vigilance escalation.',
          maxPoints: 6,
        },
        {
          id: 'rub-kf-lfar-monitoring',
          criterion: 'LFAR Observation 2 — Stale Stock Statement / DP (KF-012) & Restructuring (KF-029)',
          detail:
            'Documented 8.5-month stale stock statement / 133-day out-of-order CC monitoring lapse on KF-012 and non-compliant immediate Standard upgrade + FITL income booking on KF-029.',
          maxPoints: 6,
        },
        {
          id: 'rub-kf-lfar-mandatory',
          criterion: 'LFAR Observation 3 — Overdue Valuations & Why LFAR Survives Full MOC Acceptance',
          detail:
            'Reported 5-year stale valuation on KF-033, uninsured fire-damaged collateral on KF-036, CBS ageing failures, and explicitly noted LFAR reporting remains mandatory even after 100% MOC posting.',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-kf-hidden-evergreen',
      title: '1. Hidden Twist #1: Connected-Borrower Evergreening (KF-038 → KF-019, ₹300.00 L Downgrade)',
      summary:
        'Cross-checking EX-01 (CBS DPD = 0 on KF-019 & fresh loan KF-038) against EX-02 (26 Mar timestamped RTGS of ₹54 L within 2 hours of KF-038’s ₹60 L disbursement) and EX-03 (identical promoter-directors Suresh & Anil Deshmukh & discretionary 48-hour sanction without stock audit) exposes circular evergreening. KF-019 must be downgraded to Sub-Standard (+₹43.80 L provision + ₹22.00 L interest reversal) and KF-038 fund diversion reported in LFAR.',
      provingExhibitIds: ['ex-01-loan-tape', 'ex-02-account-statements', 'ex-03-sanction-kyc-policy'],
      standardReference: 'RBI IRAC Norms · RBI LFAR & Fraud Master Directions',
      detectionDecisionIds: ['dec-kf-evergreen-sameday', 'dec-kf-confrontation-1'],
      detectionRequiredExhibitIds: ['ex-02-account-statements', 'ex-03-sanction-kyc-policy'],
      detectionSampleIds: ['smp-kf-evergreen'],
    },
    {
      id: 'issue-kf-hidden-sameday',
      title: '2. Hidden Twist #2: SMA-2 Account Upgraded via Same-Day Circular Credits (KF-024, ₹200.00 L)',
      summary:
        'Cross-checking EX-01 (KF-024 marked Standard, DPD = 0) against EX-02 reveals KF-024 (89 DPD SMA-2) received ₹16.00 L at 11:05 AM on 30 March 2026 and drew ₹16.00 L right back out at 16:40 PM the same day via Branch Manager override (repeating on 1 April). Artificial window-dressing violates RBI genuine-recovery rules: downgrade to Sub-Standard (+₹29.20 L provision + ₹14.00 L interest reversal) and flag in LFAR.',
      provingExhibitIds: ['ex-01-loan-tape', 'ex-02-account-statements'],
      standardReference: 'RBI IRAC Master Circular & 12 Nov 2021 Upgradation Clarification',
      detectionDecisionIds: ['dec-kf-evergreen-sameday', 'dec-kf-confrontation-1'],
      detectionRequiredExhibitIds: ['ex-01-loan-tape', 'ex-02-account-statements'],
      detectionSampleIds: ['smp-kf-sameday'],
    },
    {
      id: 'issue-kf-stock-dp',
      title: '3. Out-of-Order Cash Credit & Stale Stock Statement (KF-012, ₹240.00 L)',
      summary:
        'KF-012 relied on an 8.5-month-old July 2025 stock statement (> 3 months stale) while actual Drawing Power verified on 20 Mar 2026 fell to ₹150.00 L, leaving the ₹240.00 L balance continuously out-of-order for 133 days with Q4 credits below interest debited. Requires Sub-Standard downgrade (+₹35.04 L provision + ₹18.00 L interest reversal).',
      provingExhibitIds: ['ex-01-loan-tape', 'ex-04-stock-statements'],
      standardReference: 'RBI IRAC Master Circular — Out-of-Order Cash Credit & Stale Stock Statements',
      detectionDecisionIds: ['dec-kf-outoforder-restr'],
      detectionSampleIds: ['smp-kf-stock-dp'],
    },
    {
      id: 'issue-kf-restructuring',
      title: '4. Invalid Post-Restructuring Upgrade & FITL Income Booking (KF-029, ₹260.00 L)',
      summary:
        'KF-029 was already 112 DPD (NPA) when bilaterally restructured on 15 Jan 2026 with ₹18.00 L overdue interest funded into FITL and booked as income, then immediately upgraded to Standard without completing a satisfactory performance monitoring period. Requires Sub-Standard retention (+₹37.96 L provision + ₹18.00 L interest reversal).',
      provingExhibitIds: ['ex-01-loan-tape', 'ex-06-restructuring-letter'],
      standardReference: 'RBI IRAC Restructuring & FITL Income Recognition Norms',
      detectionDecisionIds: ['dec-kf-outoforder-restr'],
      detectionSampleIds: ['smp-kf-restr'],
    },
    {
      id: 'issue-kf-d2-loss',
      title: '5. Doubtful D2 Split Provisioning (KF-033: +₹150.00 L) & Security Erosion Loss Asset (KF-036: +₹72.00 L)',
      summary:
        'Using fresh March 2026 valuations (EX-05), KF-033 (NPA 40 mos → D2, RV ₹250 L) requires ₹100 L (40% secured) + ₹150 L (100% unsecured) = ₹250.00 L vs ₹100.00 L held (+₹150.00 L MOC), and KF-036 (NPA 59 mos, burnt collateral RV ₹8 L = 6.67% < 10%) requires immediate Loss Asset 100% provision = ₹120.00 L vs ₹48.00 L held (+₹72.00 L MOC). Total MOC = ₹368.00 L Addl. Provision + ₹72.00 L Interest Reversal = ₹440.00 L PBT impact.',
      provingExhibitIds: ['ex-01-loan-tape', 'ex-03-sanction-kyc-policy', 'ex-05-valuation-reports'],
      standardReference: 'RBI IRAC Split Provisioning (D1/D2/D3), 3-Year Valuation Rule & < 10% Security Erosion',
      detectionCalculationIds: ['calc-kf-d2-split', 'calc-kf-total-addl-prov', 'calc-kf-total-pbt-hit'],
      detectionDecisionIds: ['dec-kf-d2-loss-split'],
      detectionSampleIds: ['smp-kf-val-d2-loss'],
    },
    {
      id: 'issue-kf-lfar-duty',
      title: '6. Mandatory LFAR Reporting Survives 100% MOC Acceptance',
      summary:
        'Even after Regional Credit Head Pradeep Joshi accepted and posted the entire ₹440.00 L MOC in the branch accounts (enabling an Unmodified main opinion on the adjusted financials), statutory branch auditors MUST still report evergreening (KF-038 → KF-019), same-day window-dressing overrides (KF-024), stale stock monitoring (KF-012), restructuring breaches (KF-029), and overdue valuations (KF-033/KF-036) in the LFAR.',
      provingExhibitIds: ['ex-02-account-statements', 'ex-03-sanction-kyc-policy', 'ex-04-stock-statements', 'ex-05-valuation-reports'],
      standardReference: 'RBI LFAR Guidelines (Revised 2020) · SA 700 (Revised)',
      detectionDecisionIds: ['dec-kf-confrontation-2'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-kf-1',
      question:
        'Suppose a borrower has TWO separate facilities at the same branch: Term Loan A (₹300 Lakhs, 0 DPD, completely regular) and Cash Credit B (₹80 Lakhs, 110 DPD, NPA). How must Term Loan A be classified under RBI IRAC norms, and how does this differ from two separate legal entities sharing common directors (like KF-019 and KF-038)?',
      standardReference: 'RBI IRAC Master Circular — Borrower-Wise vs. Facility-Wise Classification',
      suggestedAnswer:
        'Under RBI IRAC norms, NPA classification is BORROWER-WISE, not facility-wise: therefore, Term Loan A (even though 0 DPD) MUST also be classified as NPA alongside Cash Credit B because both belong to the same legal borrower. By contrast, two separate corporate legal entities sharing common directors (like Satpura Forge KF-019 and Narmada Alloy KF-038) are distinct borrowers—so common directorship alone does not trigger automatic cross-default; however, where funds of KF-038 are diverted to evergreen KF-019, substance governs to downgrade KF-019 and flag KF-038’s diversion/fraud risk in the LFAR (and evaluate whether KF-038 itself lacks genuine repayable cash flows).',
    },
    {
      id: 'fq-kf-2',
      question:
        'An NPA account is currently 105 days past due (total overdue arrears = ₹12 Lakhs across 3 monthly installments of ₹4 Lakhs each). On 30 March 2026, the borrower pays ₹4 Lakhs from genuine sales proceeds, reducing DPD from 105 days to 75 days. Can the branch upgrade the account back to "Standard" on 31 March 2026?',
      standardReference: 'RBI Clarification on Prudential Norms (12 November 2021 — Upgradation Criteria)',
      suggestedAnswer:
        'No. Under RBI’s 12 November 2021 clarification on IRAC norms, once an account is classified as NPA, it can be upgraded to Standard ONLY when the ENTIRE arrears of principal AND interest (all ₹12 Lakhs) are paid in full by the borrower—merely paying one installment to bring DPD below 90 days does NOT permit upgradation.',
    },
    {
      id: 'fq-kf-3',
      question:
        'Explain the RBI IRAC Security Erosion Rules for an account whose realizable security value drops to (a) 35% of the value assessed at the last inspection, and (b) 8% of the outstanding loan balance—even if the account has been NPA for only 4 months.',
      standardReference: 'RBI IRAC Master Circular — Erosion in Value of Security',
      suggestedAnswer:
        'Under RBI IRAC security-erosion norms: (a) Where the realizable value of security falls below 50% of the value assessed by the bank or accepted by RBI at the last inspection (here 35%), the account skips the Sub-Standard category and is immediately classified as DOUBTFUL (with appropriate Doubtful provisioning on secured and 100% on unsecured portions). (b) Where the realizable value of security falls below 10% of the outstanding loan balance (here 8%, similar to KF-036’s 6.67%), the existence of security is ignored and the asset is immediately classified as a LOSS Asset requiring 100% provisioning (or write-off).',
    },
  ],
};
