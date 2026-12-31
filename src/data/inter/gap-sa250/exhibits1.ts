import type { CaseExhibit } from '../types';

export const GAP_SA250_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Statutory & Regulatory Notice Dossier (Compiled by Finance Desk)',
    category: 'Statutory Notices',
    date: '2026-04-02',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents ₹26.00 Lakhs of unprovided direct-effect statutory liabilities (#IT-TDS-2026-14 ₹14.50 L + #GST-DRC-2026-31 ₹11.50 L > ₹24.00 L OM) alongside a routine ₹0.80 L indirect-effect Factories Act signage notice, while omitting any mention of the GPCB pollution closure order.',
    summary:
      'Schedule of tax, GST, and labour/factory notices shared by Finance for FY 2025–26 audit review, grouped by regulatory domain and current accounting treatment.',
    unitNote:
      'Amounts in ₹ Lakhs. All TDS interest/penalty (#IT-TDS-2026-14) and GST ITC write-off (#GST-DRC-2026-31) represent above-PBT operating/finance charges under applicable tax laws.',
    columns: [
      { key: 'noticeNo', label: 'Notice / Order Ref', type: 'text', align: 'left' },
      { key: 'authority', label: 'Authority & Statute', type: 'text', align: 'left' },
      { key: 'lawCategory', label: 'SA 250 Law Type', type: 'text', align: 'left', filterable: true },
      { key: 'amountLakhs', label: 'Demand (₹ L)', type: 'currency', align: 'right' },
      { key: 'booksStatus', label: 'Draft FS Treatment', type: 'text', align: 'left', filterable: true },
      { key: 'facts', label: 'Summary of Facts & Appeal Posture', type: 'text', align: 'left' },
    ],
    rows: [
      {
        noticeNo: 'IT-TDS-2026-14',
        authority: 'Income Tax TDS Circle (Sec 201(1A))',
        lawCategory: 'Direct-Effect Law',
        amountLakhs: 14.5,
        booksStatus: 'Unprovided (Omitted)',
        facts:
          'Confirmed order dated 18 Feb 2026 for short-deduction interest & late fee on contractor/technical fees (Sec 194C/194J); challan due without appeal.',
      },
      {
        noticeNo: 'GST-DRC-2026-31',
        authority: 'CGST Audit Wing (DRC-07)',
        lawCategory: 'Direct-Effect Law',
        amountLakhs: 11.5,
        booksStatus: 'Unprovided (Omitted)',
        facts:
          'Confirmed order dated 04 Mar 2026 disallowing ineligible Input Tax Credit & penalty; management opted not to contest further.',
      },
      {
        noticeNo: 'FAC-IND-2026-09',
        authority: 'Directorate of Industrial Safety (Factories Act)',
        lawCategory: 'Indirect-Effect Law',
        amountLakhs: 0.8,
        booksStatus: 'Expensed & Complied',
        facts:
          'Minor safety-signage & aisle-marking improvement notice at Unit-I; ₹0.80 L rectification completed and cleared on 28 Mar 2026 (< ₹1.20 L CTT).',
      },
      {
        noticeNo: 'CTO-FEE-2026-02',
        authority: 'Gujarat Pollution Control Board (GPCB)',
        lawCategory: 'Indirect-Effect Law',
        amountLakhs: 1.1,
        booksStatus: 'Expensed (Routine Fee)',
        facts:
          'Routine annual water-cess and consent renewal filing fee for Unit-I and Unit-II; zero non-compliance indicated by Finance.',
      },
    ],
    footnote:
      'Combined omitted direct-effect statutory liabilities (IT-TDS-2026-14 ₹14.50 L + GST-DRC-2026-31 ₹11.50 L) = ₹26.00 Lakhs.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Company Secretary’s Official Licence & Regulatory Compliance Register',
    category: 'Licences & Compliance',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the hidden omission when cross-checked against EX-03: marks Unit-III Consent #CTO-ANK-2021-304 as "Routine renewal pending; zero closure or penalty notices" even though the consent expired on 31 Dec 2025 and GPCB issued Closure Warning Order #GPCB-ENV-2026-88 on 06 Mar 2026.',
    summary:
      'Certified statutory licence tracker maintained by the Secretarial & EHS Compliance Cell covering all three Ankleshwar/Bharuch chemical manufacturing plants.',
    unitNote:
      'Compare Unit-III Consent status carefully against Legal Fees Ledger (EX-03).',
    columns: [
      { key: 'plant', label: 'Unit / Location', type: 'text', align: 'left' },
      { key: 'licenceRef', label: 'Permit / Licence No.', type: 'text', align: 'left' },
      { key: 'validity', label: 'Validity / Expiry', type: 'text', align: 'left' },
      { key: 'complianceStatus', label: 'Reported Register Status', type: 'text', align: 'left', filterable: true },
      { key: 'remarks', label: 'Secretarial Note', type: 'text', align: 'left' },
    ],
    rows: [
      {
        plant: 'Unit-I (Bharuch Dye Plant)',
        licenceRef: 'GPCB-CTO-BHR-8812',
        validity: 'Valid until 31 Mar 2028',
        complianceStatus: 'Active & Compliant',
        remarks: 'Air & effluent scrubbers compliant; zero show-cause notices received.',
      },
      {
        plant: 'Unit-II (Bharuch Solvent Hub)',
        licenceRef: 'GPCB-CTO-BHR-9045',
        validity: 'Valid until 30 Sep 2027',
        complianceStatus: 'Active & Compliant',
        remarks: 'Routine quarterly stack testing reports filed on time.',
      },
      {
        plant: 'Unit-III (Ankleshwar Intermediates — ₹5,400 L Rev)',
        licenceRef: 'CTO-ANK-2021-304',
        validity: 'Expired 31 Dec 2025',
        complianceStatus: 'Renewal Filed (No Notices)',
        remarks:
          'CS Register Note: "Deemed continuation pending GPCB portal upload; NIL show-cause notices, NIL environmental penalties, NIL closure orders."',
      },
      {
        plant: 'All Units (Factory Licences)',
        licenceRef: 'FAC-GUJ-2026-ALL',
        validity: 'Valid until 31 Dec 2026',
        complianceStatus: 'Active & Compliant',
        remarks: 'Minor Unit-I signage notice (#FAC-IND-2026-09) closed 28 Mar 2026.',
      },
    ],
    footnote:
      'Signed by Company Secretary & Plant EHS Officer on 31 March 2026: "All active regulatory notices up to date."',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'General Ledger Extract — Legal & Professional Fees (GL A/c 54120)',
    category: 'Legal Fees Ledger',
    date: '2026-04-03',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Critical cross-exhibit discovery: voucher #LF-219 (₹4.80 L on 19 Mar 2026 to Adv. R.K. Malhotra) exposes undisclosed GPCB Closure Warning & ₹38.00 L Environmental Compensation Order #GPCB-ENV-2026-88 against unlicensed Unit-III, deliberately misclassified as general consultancy.',
    summary:
      'Complete FY 2025–26 voucher breakdown of GL 54120 (Legal & Professional Retainers) extracted from ERP for SA 250 / SA 501 legal-expense scanning.',
    unitNote: 'Amounts in ₹ Lakhs. Filter by Practice Area or Review Flag to detect unrecorded litigation/non-compliance.',
    columns: [
      { key: 'voucherNo', label: 'Voucher', type: 'text', align: 'left' },
      { key: 'date', label: 'Post Date', type: 'date', align: 'left' },
      { key: 'counsel', label: 'Advocate / Firm', type: 'text', align: 'left' },
      { key: 'area', label: 'Domain', type: 'text', align: 'left', filterable: true },
      { key: 'amountLakhs', label: 'Fee (₹ L)', type: 'currency', align: 'right' },
      { key: 'narration', label: 'ERP Narration & Approval Trail', type: 'text', align: 'left' },
    ],
    rows: [
      {
        voucherNo: 'LF-104',
        date: '2025-07-14',
        counsel: 'Mehta & Shah Associates',
        area: 'Routine Corporate',
        amountLakhs: 1.8,
        narration: 'Annual ROC MGT-7, AOC-4 secretarial & trademark renewal filings.',
      },
      {
        voucherNo: 'LF-138',
        date: '2025-10-22',
        counsel: 'Desai Tax Chambers',
        area: 'Direct / Indirect Tax',
        amountLakhs: 2.2,
        narration: 'Income tax transfer-pricing documentation & routine TDS representation.',
      },
      {
        voucherNo: 'LF-172',
        date: '2026-01-19',
        counsel: 'N. Kulkarni & Co.',
        area: 'Routine Labour',
        amountLakhs: 1.1,
        narration: 'Contract Labour Act annual contractor audit & standing orders review.',
      },
      {
        voucherNo: 'LF-195',
        date: '2026-02-24',
        counsel: 'Desai Tax Chambers',
        area: 'Direct / Indirect Tax',
        amountLakhs: 1.5,
        narration: 'Verification of confirmed demands #IT-TDS-2026-14 (₹14.50 L) & #GST-DRC-2026-31 (₹11.50 L) — advised client to pay without further appeal.',
      },
      {
        voucherNo: 'LF-219',
        date: '2026-03-19',
        counsel: 'Adv. R.K. Malhotra (Environmental Counsel)',
        area: 'Environmental / Litigation',
        amountLakhs: 4.8,
        narration:
          'ALERT: Urgent High Court stay petition & reply to GPCB Show-Cause / 30-Day Closure Warning Order #GPCB-ENV-2026-88 (levying ₹38.00 L compensation for unlicensed Unit-III discharge since 01 Jan 2026). Booked as "General Consultancy" per Plant Director Rajeshwar Desai email.',
      },
      {
        voucherNo: 'LF-224',
        date: '2026-03-27',
        counsel: 'Mehta & Shah Associates',
        area: 'Routine Corporate',
        amountLakhs: 0.9,
        narration: 'Bank working-capital limit renewal hypothecation deed vetting.',
      },
    ],
    footnote:
      'Total GL 54120 balance = ₹12.30 Lakhs. Notice #GPCB-ENV-2026-88 appears ONLY in voucher #LF-219 and is absent from EX-01 and EX-02.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Minutes of Operations & Finance Review Committee (18 March 2026)',
    category: 'Governance & Plant Minutes',
    date: '2026-03-18',
    kind: 'document',
    issuer: 'Corporate Secretarial & Plant Operations Desk — Narmada Specialty Chemicals Pvt. Ltd.',
    referenceNo: 'NSC-OPS-MIN-2026-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Corroborates deliberate management override and non-compliance awareness: Plant Director Rajeshwar Desai admits Unit-III is running on expired consent to meet Q4 export targets, and CFO Pankaj Dave opts to omit tax/GST demands and omit GPCB order from Note 22 until after bank renewal.',
    summary:
      'Internal March 2026 executive operations minutes recording management’s response to tax orders, Unit-III effluent licence expiry, and audit disclosure posture.',
    sections: [
      {
        heading: '1. Unit-III Ankleshwar Operations & Consent Expiry',
        paragraphs: [
          'Plant Director Rajeshwar Desai reported that Unit-III (generating ₹5,400.00 Lakhs annual export-grade intermediates revenue) had continued continuous batch production after Consent #CTO-ANK-2021-304 expired on 31 December 2025, discharging treated effluent through an unapproved bypass line because installing the required ₹42.00 Lakh Zero-Liquid-Discharge (ZLD) scrubber would halt Q4 shipments.',
          'Mr. Desai noted that Adv. R.K. Malhotra was privately retained (Voucher #LF-219) to contest the 06 March 2026 GPCB order (#GPCB-ENV-2026-88) and requested Finance NOT to enter the notice in the official CS compliance register while working-capital bank renewal is pending.',
        ],
      },
      {
        heading: '2. Statutory Tax & GST Demands (Direct-Effect Items)',
        paragraphs: [
          'CFO Pankaj Dave tabled #IT-TDS-2026-14 (₹14.50 Lakhs) and #GST-DRC-2026-31 (₹11.50 Lakhs), stating: "Although tax counsel confirmed no valid appeal lies, booking ₹26.00 Lakhs in March pulls Draft PBT down from ₹480.00 Lakhs. Let us treat them on payment basis in April and keep Draft Note 22 generic."',
        ],
      },
      {
        heading: '3. Audit Committee Attendance Note',
        paragraphs: [
          'Independent Director & Audit Committee Chair Ms. Meera Parekh was on medical leave for the 18 March briefing and has NOT been informed of GPCB Order #GPCB-ENV-2026-88 or the unprovided tax/GST liabilities.',
        ],
      },
    ],
    footerNote:
      'Marked "INTERNAL MANAGEMENT EYES ONLY — NOT CIRCULATED TO AUDIT COMMITTEE".',
  },
];
