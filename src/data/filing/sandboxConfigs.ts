export interface SandboxMockFieldRow {
  label: string;
  value: string;
  mono?: boolean;
  mandatory?: boolean;
}

export interface SandboxPreScrutinyTrap {
  id: string;
  buttonLabel: string;
  errorCode: string;
  message: string;
  fixHint: string;
}

export interface SandboxFormConfig {
  formCode: string;
  summaryTitle: string;
  eventLabel: string;
  normalWindowDays: number;
  normalWindowLabel: string;
  lateSimulatorDay: number;
  defaultSimulatorDay: number;
  dueDateDisplay: string;
  lateFeeNote: string;
  /** Fictional mock rows shown when "Fill Fictional Sample Data" is active. */
  mockFields: SandboxMockFieldRow[];
  /** 4+ realistic pre-scrutiny failure scenarios selectable in Step 3. */
  preScrutinyTraps: SandboxPreScrutinyTrap[];
  /** Optional form-specific statutory callout in Step 3. */
  specialExemptionToggle?: {
    label: string;
    exemptCopy: string;
    nonExemptCopy: string;
    verifyTag: string;
  };
  /** Default compliance flag type cleared when the sandbox walkthrough completes (if present). */
  clearsComplianceFlag?: string;
}

const DEFAULT_LATE_FEE_NOTE =
  'VERIFY — exact additional fee slab under Companies (Registration Offices and Fees) Rules, 2014.';

/** Deterministic 6-digit SRN suffix (FNV-1a 32-bit hash — never uses Math.random()). */
export function buildDeterministicSrn(formCode: string, fy = '2026'): string {
  const cleanCode = formCode.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const seed = `${cleanCode}|${fy}|ARV-PRACTICE-MCA-V3`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const sixDigits = String((hash >>> 0) % 900000 + 100000);
  return `SIM-${cleanCode}-${fy}-${sixDigits}`;
}

export const SANDBOX_CONFIGS_BY_FORM_CODE: Record<string, SandboxFormConfig> = {
  'SH-11': {
    formCode: 'SH-11',
    summaryTitle: 'Mock SH-11 Field Summary (Fictional Data)',
    eventLabel: 'Buy-Back Completion Date',
    normalWindowDays: 30,
    normalWindowLabel: 'Day 0 → Day 30 (Normal fee)',
    defaultSimulatorDay: 12,
    lateSimulatorDay: 38,
    dueDateDisplay: '30 days from completion (Sec. 68(10) / Rule 17(13))',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'buyback_sh11_not_filed',
    mockFields: [
      {
        label: 'CIN & Company Name (fictional)',
        value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'Pre-buy-back Paid-up Capital (Equity + Preference split)',
        value: '₹5,50,00,000 (Equity: ₹5,00,00,000 · 50,00,000 shares @ ₹10 | Preference: ₹50,00,000 · 5,00,000 shares @ ₹10)',
      },
      {
        label: 'Number and class of securities bought back',
        value: '5,00,000 Equity Shares (10% of pre-buy-back equity share capital)',
        mandatory: true,
      },
      {
        label: 'Buy-back price per security & Total consideration',
        value: '₹24 per share · Total consideration: ₹1,20,00,000 (₹1.20 Cr)',
        mandatory: true,
      },
      {
        label: 'Date of Board Meeting approving buy-back',
        value: '10 Feb 2027 (Board resolution ≤ 10% paid-up + free reserves)',
        mono: true,
      },
      {
        label: 'Date of Special Resolution (Sec 68(2)(b), if applicable)',
        value: 'N/A (Within 10% Board limit — if >10% up to 25%, enter EGM SR date)',
        mono: true,
      },
      {
        label: 'Date of completion of buy-back (Event Date)',
        value: '15 Mar 2027 (Due date: +30 days → 14 Apr 2027)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'Reference to Form SH-9 & filing date',
        value: 'SRN SIM-SH-9-2026-448210 · Filed 18 Feb 2027 (prior to execution)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'Source of funds (Free Reserves / Securities Premium / Proceeds of fresh issue)',
        value: 'Free Reserves: ₹70,00,000 · Securities Premium Account: ₹50,00,000 · Fresh Issue: ₹0',
      },
      {
        label: 'Post-buy-back Paid-up Capital',
        value: '₹5,00,00,000 (Equity: ₹4,50,00,000 · 45,00,000 shares | Preference: ₹50,00,000)',
      },
      {
        label: 'Confirmation that CRR (Sec 69) transfer = nominal value of shares bought back',
        value: 'Confirmed — ₹50,00,000 (5,00,000 × ₹10 nominal value) transferred to Capital Redemption Reserve',
        mandatory: true,
      },
    ],
    preScrutinyTraps: [
      {
        id: 'dsc_mismatch',
        buttonLabel: 'DSC Not Registered / Name Mismatch',
        errorCode: 'SH11-DSC-01',
        message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN master record.',
        fixHint: 'Associate the valid Class-3 DSC with DIN/PAN on MCA V3 before affixing signature.',
      },
      {
        id: 'wrong_attachment',
        buttonLabel: 'Wrong Attachment (SH-9 instead of SH-15)',
        errorCode: 'SH11-ATT-02',
        message: 'Wrong attachment uploaded: Form SH-9 solvency declaration attached instead of Form SH-15 compliance certificate.',
        fixHint: 'Replace attachment with Form SH-15 signed by practising CA / CS / CMA (Rule 17(14)).',
      },
      {
        id: 'oversize_non_pdf',
        buttonLabel: 'File >10 MB or Non-PDF',
        errorCode: 'SH11-FILE-03',
        message: 'Attachment exceeds the 10 MB MCA V3 limit or is uploaded in non-PDF format (.docx/.xlsx).',
        fixHint: 'Export a compressed, searchable PDF ≤ 10 MB and re-attach.',
      },
      {
        id: 'missing_completion_date',
        buttonLabel: 'Missing Buy-Back Completion Date',
        errorCode: 'SH11-FLD-04',
        message: 'Mandatory field missing: Date of completion of buy-back (Event Date) is blank.',
        fixHint: 'Enter the buy-back completion date so the 30-day Sec. 68(10) window can be verified.',
      },
    ],
  },

  'INC-27': {
    formCode: 'INC-27',
    summaryTitle: 'Mock INC-27 Field Summary (Fictional Data)',
    eventLabel: 'Special Resolution Date (Sec. 14(1))',
    normalWindowDays: 15,
    normalWindowLabel: 'Day 0 → Day 15 (Rule 33 — VERIFY)',
    defaultSimulatorDay: 8,
    lateSimulatorDay: 22,
    dueDateDisplay: '15 days from Special Resolution (Sec. 14(1) / Rule 33 — VERIFY)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'inc27_not_filed',
    mockFields: [
      {
        label: 'CIN (current active master record)',
        value: 'U72900MH2021PTC0DEMO (Fictional pre-conversion PTC CIN)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'Current Name & Entity Type',
        value: 'Aarav Technologies Private Limited · Private Company (Sec. 2(68))',
        mandatory: true,
      },
      {
        label: 'Target Name & Entity Type',
        value: 'Aarav Technologies Limited · Public Company (PTC → LTD on fresh CoI)',
        mandatory: true,
      },
      {
        label: 'Date of Special Resolution (Event Date)',
        value: '15 Mar 2028 (Due date: +15 days → 30 Mar 2028 — Rule 33 VERIFY)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'Date of Board Resolution Recommending Conversion',
        value: '18 Feb 2028 (EGM notice issued with Sec. 102 explanatory statement)',
        mono: true,
        mandatory: true,
      },
      {
        label: 'AOA Alteration List (Sec. 2(68) clauses removed)',
        value: '1. Share transfer restriction deleted · 2. 200-member limit deleted · 3. Public invitation ban deleted',
        mandatory: true,
      },
      {
        label: 'MOA Alteration Summary',
        value: 'Name clause altered from "Aarav Technologies Private Limited" to "Aarav Technologies Limited"',
        mandatory: true,
      },
    ],
    preScrutinyTraps: [
      {
        id: 'dsc_mismatch',
        buttonLabel: 'DSC Not Registered / Name Mismatch',
        errorCode: 'INC27-DSC-01',
        message: 'DSC mismatch: signatory DSC is not registered on MCA V3 or mismatches DIN/PAN master record.',
        fixHint: 'Associate the valid Class-3 DSC of the Authorised Director / Manager / Company Secretary before signing.',
      },
      {
        id: 'missing_sr_attachment',
        buttonLabel: 'Missing Certified SR Attachment',
        errorCode: 'INC27-ATT-02',
        message: 'Mandatory attachment missing: certified true copy of the Sec. 14(1) Special Resolution is not attached.',
        fixHint: 'Attach a searchable PDF (≤ 10 MB) of the signed certified true copy of the Special Resolution.',
      },
      {
        id: 'late_after_15d',
        buttonLabel: 'Filing After 15-Day Window',
        errorCode: 'INC27-TIME-03',
        message: 'SR date exceeds the 15-day Rule 33 window (VERIFY additional fee / condonation requirements).',
        fixHint: 'Verify exact filing delay under Rule 33 and compute additional fees before re-submitting.',
      },
      {
        id: 'cin_aoa_mismatch',
        buttonLabel: 'Wrong AOA Version / CIN Mismatch',
        errorCode: 'INC27-AOA-04',
        message: 'CIN mismatches MCA master or attached AOA still retains one or more Sec. 2(68) restrictions.',
        fixHint: 'Enter the current active PTC CIN and attach the altered AOA deleting all three Sec. 2(68) clauses.',
      },
    ],
  },

  'DIR-12': {
    formCode: 'DIR-12',
    summaryTitle: 'Mock DIR-12 Field Summary (Fictional Data)',
    eventLabel: 'Date of Appointment / Change',
    normalWindowDays: 30,
    normalWindowLabel: 'Day 0 → Day 30 (Normal fee)',
    defaultSimulatorDay: 9,
    lateSimulatorDay: 37,
    dueDateDisplay: 'Within 30 days of appointment / cessation (Sec. 170(2) / Rule 18)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'dir12_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Purpose of Filing', value: 'Appointment of Additional Director / Regularisation at GM', mandatory: true },
      { label: 'Director DIN (fictional)', value: '0012345 (Verified active, KYC DIR-3 compliant)', mono: true, mandatory: true },
      { label: 'Name & Designation', value: 'Meera Nair (Fictional) · Non-Executive Director', mandatory: true },
      { label: 'Category', value: 'Professional / Non-Promoter' },
      { label: 'Date of Event / Appointment', value: '02 Apr 2027 (Due: +30 days → 02 May 2027)', mono: true, mandatory: true },
      { label: 'Consent in Form DIR-2 Obtained', value: 'Yes — signed & dated prior to appointment' },
      { label: 'Declaration in Form DIR-8 Obtained', value: 'Yes — not disqualified under Sec. 164(2)' },
      { label: 'Number of Directorships Check (Sec. 165)', value: 'Within 20 companies limit (≤ 10 public companies)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / DIN Mismatch', errorCode: 'DIR12-DSC-01', message: 'DSC not registered on MCA V3 or signer name mismatches DIN/PAN.', fixHint: 'Verify DIN-PAN linkage and re-associate DSC before signing.' },
      { id: 'wrong_attachment', buttonLabel: 'Wrong Attachment (DIR-8 instead of DIR-2)', errorCode: 'DIR12-ATT-02', message: 'DIR-8 non-disqualification declaration uploaded in place of DIR-2 consent to act.', fixHint: 'Attach signed Form DIR-2 consent under Sec. 152(5).' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'DIR12-FILE-03', message: 'Resolution attachment exceeds 10 MB or is not a valid PDF.', fixHint: 'Upload PDF ≤ 10 MB.' },
      { id: 'missing_din', buttonLabel: 'Missing Event Date / DIN', errorCode: 'DIR12-FLD-04', message: 'Mandatory field missing: Director DIN or effective date of appointment is blank.', fixHint: 'Populate approved 7-digit dummy DIN (real DIN: 8 digits) and appointment date.' },
    ],
  },

  'MGT-14': {
    formCode: 'MGT-14',
    summaryTitle: 'Mock MGT-14 Field Summary (Fictional Data)',
    eventLabel: 'Date of Passing Resolution',
    normalWindowDays: 30,
    normalWindowLabel: 'Day 0 → Day 30 (Normal fee)',
    defaultSimulatorDay: 10,
    lateSimulatorDay: 36,
    dueDateDisplay: 'Within 30 days of passing resolution (Sec. 117(3) / Rule 24)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'mgt14_not_filed',
    specialExemptionToggle: {
      label: 'Entity is a Private Company (check GSR 464(E) exemption for Sec. 179(3) Board Resolutions)',
      exemptCopy:
        'Exempt for Sec. 179(3) Board Resolutions under GSR 464(E) dated 5 June 2015 (VERIFY). Special Resolutions (e.g., Sec. 42, 68, 180, 186) STILL require MGT-14.',
      nonExemptCopy:
        'Public Company: MGT-14 is mandatory within 30 days for BOTH Special Resolutions and specified Sec. 179(3) Board Resolutions.',
      verifyTag: '⚑ VERIFY — GSR 464(E) exemption status',
    },
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Type of Resolution', value: 'Special Resolution (Mandatory for ALL companies)', mandatory: true },
      { label: 'Statutory Section', value: 'Sec. 42 / Sec. 62(1)(c) — Private Placement / Preferential Allotment', mandatory: true },
      { label: 'Date of Meeting / Postal Ballot', value: '05 Apr 2027', mono: true },
      { label: 'Date of Passing Resolution', value: '05 Apr 2027 (Due: +30 days → 05 May 2027)', mono: true, mandatory: true },
      { label: 'Votes in Favour / Against', value: 'In favour: 92% (≥ 75% threshold met) · Against: 8%' },
      { label: 'Explanatory Statement (Sec. 102)', value: 'Included in notice and annexed with CTC' },
      { label: 'GSR 464(E) Applicability Check', value: 'Checked — Pvt. Co. exempt only for Sec. 179(3) BRs, NOT SRs (VERIFY)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'MGT14-DSC-01', message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN.', fixHint: 'Confirm authorised signatory DSC registration.' },
      { id: 'wrong_attachment', buttonLabel: 'Missing Sec. 102 Explanatory Statement', errorCode: 'MGT14-ATT-02', message: 'Wrong/incomplete attachment: notice annexed without Sec. 102 explanatory statement.', fixHint: 'Attach full notice including Sec. 102 explanatory statement.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'MGT14-FILE-03', message: 'Certified true copy exceeds 10 MB or is uploaded in non-PDF format.', fixHint: 'Upload PDF ≤ 10 MB.' },
      { id: 'missing_res_date', buttonLabel: 'Missing Resolution Date', errorCode: 'MGT14-FLD-04', message: 'Mandatory field missing: Date of passing resolution is blank.', fixHint: 'Enter the resolution passing date to calculate the 30-day window.' },
    ],
  },

  'INC-20A': {
    formCode: 'INC-20A',
    summaryTitle: 'Mock INC-20A Field Summary (Fictional Data)',
    eventLabel: 'Date of Incorporation',
    normalWindowDays: 180,
    normalWindowLabel: 'Day 0 → Day 180 (Normal window)',
    defaultSimulatorDay: 45,
    lateSimulatorDay: 195,
    dueDateDisplay: 'Within 180 days of incorporation (Sec. 10A — penalty VERIFY)',
    lateFeeNote: 'VERIFY — Sec. 10A(2) penalty (₹50,000 co. + ₹1,000/day officer, capped) & additional fee slab.',
    clearsComplianceFlag: 'inc20a_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Date of Incorporation (Event Date)', value: '01 Jan 2027 (Due: +180 days → 30 Jun 2027)', mono: true, mandatory: true },
      { label: 'Subscribed Capital (as per MOA)', value: '₹10,00,000 (1,00,000 Equity Shares @ ₹10)', mandatory: true },
      { label: 'Subscription Money Received in Bank', value: '₹10,00,000 credited from all subscribers (100% received)', mandatory: true },
      { label: 'Company Current Bank Account Opened', value: 'Yes — Fictional National Bank, Ahmedabad Branch (Ref: MOCK-ACC-001)' },
      { label: 'Registered Office Verified (Sec. 12(2))', value: 'Yes — Verified via SPICe+ / INC-22' },
      { label: 'Sect. 10A(1)(a) Declaration Status', value: 'Confirmed by Director within 180 days' },
      { label: 'Strike-Off Risk Note (Sec. 248)', value: 'Non-filing may trigger ROC strike-off proceedings (penalty VERIFY)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'INC20A-DSC-01', message: 'DSC not registered on MCA V3 or signer name mismatches DIN/PAN.', fixHint: 'Verify Director and practising professional DSCs.' },
      { id: 'wrong_attachment', buttonLabel: 'Wrong Attachment (Personal Statement)', errorCode: 'INC20A-ATT-02', message: 'Wrong attachment: personal bank statement uploaded instead of company current account statement.', fixHint: 'Attach company bank statement evidencing subscriber share capital credits.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'INC20A-FILE-03', message: 'Bank statement exceeds 10 MB or is uploaded as Excel/image instead of PDF.', fixHint: 'Upload readable PDF ≤ 10 MB.' },
      { id: 'missing_subscription', buttonLabel: 'Missing Subscription Receipt', errorCode: 'INC20A-FLD-04', message: 'Mandatory field missing: subscription money received amount is blank or zero.', fixHint: 'Enter verified subscription funds credited by every MOA subscriber.' },
    ],
  },

  'ADT-1': {
    formCode: 'ADT-1',
    summaryTitle: 'Mock ADT-1 Field Summary (Fictional Data)',
    eventLabel: 'Date of AGM / Appointment Meeting',
    normalWindowDays: 15,
    normalWindowLabel: 'Day 0 → Day 15 (Normal window — VERIFY)',
    defaultSimulatorDay: 6,
    lateSimulatorDay: 22,
    dueDateDisplay: 'Within 15 days of AGM / appointment meeting (Sec. 139(1) — VERIFY)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'adt1_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Nature of Appointment', value: 'Appointment / Re-appointment at AGM (5-year term)' },
      { label: 'Auditor Firm Name & FRN (fictional)', value: 'Deshmukh & Associates LLP · DEMOFRN123458', mono: true, mandatory: true },
      { label: 'Date of AGM / Appointment (Event Date)', value: '25 Sep 2026 (Due: +15 days → 10 Oct 2026 — VERIFY)', mono: true, mandatory: true },
      { label: 'Financial Years Covered', value: 'FY 2026–27 to FY 2030–31 (5 consecutive AGMs)' },
      { label: 'Written Consent & Eligibility (Sec. 139/141)', value: 'Obtained — within 20-company audit ceiling' },
      { label: 'Board / AGM Resolution Passed', value: 'Ordinary Resolution approved at AGM' },
      { label: 'ADT-1 Mandatory Check', value: 'Intimation filed by Company (note: first auditor exemption debated — VERIFY)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'ADT1-DSC-01', message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN.', fixHint: 'Ensure authorised Director/CS DSC is active.' },
      { id: 'wrong_attachment', buttonLabel: 'Wrong Attachment (Audit Report instead of Consent)', errorCode: 'ADT1-ATT-02', message: 'Wrong attachment: prior audit report uploaded instead of auditor consent & eligibility letter.', fixHint: 'Attach signed Sec. 139/141 consent and eligibility certificate.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'ADT1-FILE-03', message: 'Attachment exceeds 10 MB or is not a PDF.', fixHint: 'Upload PDF ≤ 10 MB.' },
      { id: 'missing_agm_date', buttonLabel: 'Missing AGM / Appointment Date', errorCode: 'ADT1-FLD-04', message: 'Mandatory field missing: Date of AGM / appointment meeting is blank.', fixHint: 'Enter meeting date to calculate the 15-day due window.' },
    ],
  },

  'ADT-4': {
    formCode: 'ADT-4',
    summaryTitle: 'Mock ADT-4 Field Summary (Fictional Data)',
    eventLabel: 'Date of Knowledge of Fraud',
    normalWindowDays: 62,
    normalWindowLabel: '2d Board/AC + 45d reply + 15d CG ADT-4',
    defaultSimulatorDay: 48,
    lateSimulatorDay: 68,
    dueDateDisplay: '2 days to Board/AC, 45 days for reply, 15 days to Central Govt. (ADT-4)',
    lateFeeNote: 'Rule 13 sequence: 2 days Board/AC notice, 45 days reply, 15 days forwarding in ADT-4 to MCA.',
    clearsComplianceFlag: 'adt4_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Statutory Auditor / FRN (fictional)', value: 'Engagement Partner Vikram Deshmukh · Deshmukh & Associates LLP (DEMOFRN123458)', mono: true, mandatory: true },
      { label: 'Date of Knowledge of Fraud (Event Date)', value: '12 Apr 2027 (Rule 13: 2d Board/AC · 45d reply · 15d ADT-4)', mono: true, mandatory: true },
      { label: 'Estimated Amount Involved', value: '₹1,50,00,000 (₹1.50 Cr — meets ≥ ₹1 Cr Central Govt. threshold)', mandatory: true },
      { label: 'Nature of Suspected Fraud', value: 'Suspected intentional revenue inflation & fictitious vendor invoicing (fictional)' },
      { label: 'Prior Report to Board / Audit Committee', value: 'Sent within 2 days seeking reply within 45 days (Rule 13)' },
      { label: 'Management Reply Status', value: 'No satisfactory reply received / observations attached' },
      { label: 'Signatory Verification', value: 'Must be signed by Statutory Auditor ONLY (never management)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'Wrong Signatory (Director DSC instead of Auditor)', errorCode: 'ADT4-DSC-01', message: 'DSC mismatch: ADT-4 must be signed by the Statutory Auditor, not a company director.', fixHint: 'Affix the Statutory Auditor Class-3 DSC matching Membership No./FRN.' },
      { id: 'wrong_attachment', buttonLabel: 'Missing Board / AC Communication', errorCode: 'ADT4-ATT-02', message: 'Wrong attachment: draft working notes uploaded instead of Board/AC communication and reply.', fixHint: 'Attach dated notice to Board/Audit Committee and reply received.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'ADT4-FILE-03', message: 'Evidence summary exceeds 10 MB or is uploaded as Excel/image.', fixHint: 'Upload PDF ≤ 10 MB.' },
      { id: 'missing_amount', buttonLabel: 'Missing Fraud Amount / Knowledge Date', errorCode: 'ADT4-FLD-04', message: 'Mandatory field missing: estimated amount involved or date of knowledge is blank.', fixHint: 'Provide quantified estimate to confirm ≥ ₹1 Cr Sec. 143(12) threshold.' },
    ],
  },

  'DPT-3': {
    formCode: 'DPT-3',
    summaryTitle: 'Mock DPT-3 Field Summary (Fictional Data)',
    eventLabel: 'End of Financial Year (31 March)',
    normalWindowDays: 91,
    normalWindowLabel: '01 Apr → 30 Jun (Annual window — VERIFY)',
    defaultSimulatorDay: 40,
    lateSimulatorDay: 108,
    dueDateDisplay: '30 June following end of FY (Sec. 73–76 / Rule 16 — VERIFY)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'dpt3_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Financial Year Ended', value: '31 Mar 2027 (Due: 30 Jun 2027 — VERIFY)', mono: true, mandatory: true },
      { label: 'Purpose / Return Type', value: 'Return of Deposit and/or Particulars of Exempted Transactions' },
      { label: 'Net Worth (as per audited financials)', value: '₹12,00,00,000 (₹12 Cr)' },
      { label: 'Deposits Outstanding (Sec. 73–76)', value: '₹0 (No public/member deposits accepted)' },
      { label: 'Exempted Borrowings / Receipts (Rule 2(1)(c))', value: '₹3,20,00,000 (Bank term loan + Director loan from own funds)', mandatory: true },
      { label: 'Customer Advances > 365 Days', value: '₹0 (No lapsed advances reclassified as deposits)' },
      { label: 'Auditor Certificate Attached', value: 'Required when reporting deposits (not strictly for exempted-only — VERIFY)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'DPT3-DSC-01', message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN.', fixHint: 'Associate authorised Director/CS DSC on MCA V3.' },
      { id: 'wrong_attachment', buttonLabel: 'Missing Auditor Certificate', errorCode: 'DPT3-ATT-02', message: 'Wrong attachment: bank sanction letter uploaded instead of Auditor Certificate for deposit return.', fixHint: 'Attach signed Auditor Certificate confirming figures.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'DPT3-FILE-03', message: 'Schedule exceeds 10 MB or is uploaded as .xlsx instead of PDF.', fixHint: 'Convert schedule to PDF ≤ 10 MB.' },
      { id: 'missing_fy', buttonLabel: 'Missing FY End / Net Worth', errorCode: 'DPT3-FLD-04', message: 'Mandatory field missing: Financial Year or Net Worth is blank.', fixHint: 'Enter audited figures matching AOC-4 financial statements.' },
    ],
  },

  'MGT-7': {
    formCode: 'MGT-7',
    summaryTitle: 'Mock MGT-7 Field Summary (Fictional Data)',
    eventLabel: 'Date of AGM',
    normalWindowDays: 60,
    normalWindowLabel: 'Day 0 → Day 60 (Normal fee — VERIFY)',
    defaultSimulatorDay: 24,
    lateSimulatorDay: 72,
    dueDateDisplay: 'Within 60 days from AGM (Sec. 92(4) / Rule 11 — VERIFY)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'mgt7_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Financial Year', value: 'FY 2026–27 (01 Apr 2026 to 31 Mar 2027)', mono: true, mandatory: true },
      { label: 'Date of AGM (Event Date)', value: '25 Sep 2027 (Due: +60 days → 24 Nov 2027 — VERIFY)', mono: true, mandatory: true },
      { label: 'Form Variant Check', value: 'MGT-7 (Non-small / Public Co.) — OPC & Small Co. use MGT-7A' },
      { label: 'Shareholding Split (must total 100%)', value: 'Promoters: 70% · Others / Public: 30% (Total: 100%)', mandatory: true },
      { label: 'Turnover & Net Worth', value: 'Turnover: ₹55,00,00,000 · Net Worth: ₹18,00,00,000' },
      { label: 'Total Board / General Meetings Held', value: 'Board Meetings: 5 · AGM: 1 · EGM: 1' },
      { label: 'MGT-8 Compliance Certificate', value: 'Applicable if paid-up ≥ ₹10 Cr or turnover ≥ ₹50 Cr (VERIFY)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'MGT7-DSC-01', message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN.', fixHint: 'Verify Director and CS/PCS DSC registration.' },
      { id: 'wrong_attachment', buttonLabel: 'Wrong Attachment (Missing Shareholders List)', errorCode: 'MGT7-ATT-02', message: 'Wrong attachment: minutes summary attached instead of full List of Shareholders & Debenture holders.', fixHint: 'Attach signed List of Shareholders matching 100% shareholding.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'MGT7-FILE-03', message: 'Shareholders list exceeds 10 MB or is uploaded as CSV/XLSX.', fixHint: 'Export a compressed PDF ≤ 10 MB.' },
      { id: 'shareholding_mismatch', buttonLabel: 'Shareholding ≠ 100% / Missing AGM Date', errorCode: 'MGT7-FLD-04', message: 'Mandatory check failed: Promoter % + Public % does not equal 100% or AGM date blank.', fixHint: 'Reconcile shareholding totals to exactly 100% and enter AGM date.' },
    ],
  },

  'AOC-4': {
    formCode: 'AOC-4',
    summaryTitle: 'Mock AOC-4 Field Summary (Fictional Data)',
    eventLabel: 'Date of AGM',
    normalWindowDays: 30,
    normalWindowLabel: 'Day 0 → Day 30 (Normal fee — VERIFY)',
    defaultSimulatorDay: 14,
    lateSimulatorDay: 42,
    dueDateDisplay: 'Within 30 days from AGM (Sec. 137(1) / Rule 12 — VERIFY)',
    lateFeeNote: DEFAULT_LATE_FEE_NOTE,
    clearsComplianceFlag: 'aoc4_not_filed',
    mockFields: [
      { label: 'CIN & Company Name (fictional)', value: 'U72900MH2021PTC0DEMO · Aarav Tech Solutions Pvt. Ltd. (Fictional)', mono: true, mandatory: true },
      { label: 'Financial Year', value: 'FY 2026–27 (01 Apr 2026 to 31 Mar 2027)', mono: true, mandatory: true },
      { label: 'Date of Board Meeting Approving Accounts', value: '31 Aug 2027', mono: true },
      { label: 'Date of AGM Adopting Accounts (Event Date)', value: '25 Sep 2027 (Due: +30 days → 25 Oct 2027 — VERIFY)', mono: true, mandatory: true },
      { label: 'Consolidated Financials (AOC-4 CFS)', value: 'Check if company has subsidiaries / associates (file AOC-4 CFS separately)' },
      { label: 'Audited Balance Sheet & P&L', value: 'Standalone Balance Sheet, P&L, Cash Flow & Notes signed' },
      { label: 'CSR Reporting Applicability (Sec. 135)', value: 'Check Net Worth / Turnover / Net Profit thresholds (VERIFY)' },
      { label: 'Audit Report Opinion', value: 'Unmodified / Clean opinion (UDIN recorded)' },
    ],
    preScrutinyTraps: [
      { id: 'dsc_mismatch', buttonLabel: 'DSC Not Registered / Name Mismatch', errorCode: 'AOC4-DSC-01', message: 'DSC not registered on MCA V3 or signatory name mismatches DIN/PAN.', fixHint: 'Verify Director/MD/CFO/CS and certifying PCS/PCA DSCs.' },
      { id: 'wrong_attachment', buttonLabel: 'Wrong Attachment (Unaudited Draft)', errorCode: 'AOC4-ATT-02', message: 'Wrong attachment: unsigned draft financials uploaded instead of audited financial statements.', fixHint: 'Attach signed audited financials, Board Report, and Auditor Report.' },
      { id: 'oversize_non_pdf', buttonLabel: 'File >10 MB or Non-PDF', errorCode: 'AOC4-FILE-03', message: 'Financial statements PDF exceeds 10 MB limit or wrong file format.', fixHint: 'Optimise PDF under 10 MB before uploading.' },
      { id: 'missing_agm_date', buttonLabel: 'Missing AGM Date / UDIN', errorCode: 'AOC4-FLD-04', message: 'Mandatory field missing: AGM adoption date or auditor report date is blank.', fixHint: 'Enter AGM date and confirm alignment with Board Report & Auditor Report.' },
    ],
  },
};

export function getSandboxConfig(formCode: string): SandboxFormConfig | null {
  return SANDBOX_CONFIGS_BY_FORM_CODE[formCode.toUpperCase()] ?? null;
}
