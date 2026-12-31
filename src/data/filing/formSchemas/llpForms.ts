import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  llpEntityDetails,
  makeAnnualDueDateRule,
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
} from './schemaHelpers';

const LLP_VERIFY =
  'VERIFY — LLP V3 filing fee depends on total capital contribution slab and late filing attracts ₹100 per day without ceiling (verify latest LLP Rules fee schedule before actual filing).';

export const llpForm3Schema: FormSchema = {
  formId: 'llp-form-3',
  formCode: 'LLP Form 3',
  title: 'Information with regard to LLP Agreement and Changes',
  category: 'LLP',
  section: 'LLP Act Sec. 23(2)',
  rulesRef: 'Rule 21(1), LLP Rules, 2009',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: LLP_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'llp-sec23',
  clearsFlagTypes: ['llp_agreement_pending'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of incorporation (initial agreement) or amendment (supplementary agreement)',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Incorporation / Agreement Amendment',
    dateFieldKey: 'agreementDate',
    note: 'Mandatory even if adopting Schedule I default clauses. State stamp duty must be paid on the LLP Agreement.',
  }),
  sections: [
    {
      id: 'llp3-core',
      title: 'Part A — LLP Agreement Particulars',
      fields: [
        { key: 'llpin', label: 'LLPIN', type: 'text', required: true, placeholder: 'e.g. DMO-123' },
        { key: 'filingType', label: 'Nature of Filing', type: 'dropdown', required: true, defaultValue: 'initial', options: [
          { value: 'initial', label: 'Initial LLP Agreement (post-incorporation)' },
          { value: 'change', label: 'Change / Supplementary LLP Agreement' },
        ] },
        { key: 'agreementDate', label: 'Date of Incorporation / Agreement Execution', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Event + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agreementDate || l.referenceDate), 30),
        },
        { key: 'totalContribution', label: 'Total Monetary Value of Contribution (INR)', type: 'amount', required: true, min: 0, defaultValue: 100000 },
        { key: 'profitRatioSummary', label: 'Profit & Loss Sharing Ratio Summary', type: 'text', required: true, placeholder: 'e.g. 50% / 50%' },
        { key: 'stampDutyPaid', label: 'Applicable State Stamp Duty Paid on LLP Agreement?', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp3-agreement',
      label: 'Executed & Stamped LLP Agreement / Supplementary Deed',
      description: 'Signed by all partners on appropriate State stamp paper.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Stamped LLP Agreement',
    },
  ],
  validators: [
    {
      id: 'llp3-stamp',
      description: 'State stamp duty must be paid on the LLP Agreement.',
      severity: 'error',
      check: (v) =>
        v.stampDutyPaid
          ? null
          : { ruleId: 'llp3-stamp', severity: 'error', fieldKey: 'stampDutyPaid', message: 'Confirm State stamp duty has been paid on the LLP Agreement before filing Form 3.' },
    },
    {
      id: 'llp3-att',
      description: 'Stamped LLP Agreement PDF is mandatory.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('llp3-agreement')
          ? null
          : { ruleId: 'llp3-att', severity: 'error', message: 'Attach the executed & stamped LLP Agreement / Supplementary Deed.' },
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-3',
    code: 'LLP Form 3',
    legalBasis: 'Section 23(2) of the LLP Act, 2008 read with Rule 21(1) of the LLP Rules, 2009.',
    whenRequired: 'Within 30 days of incorporation (initial LLP Agreement) and whenever the LLP Agreement is amended.',
    dueDate: 'Within 30 days of incorporation or date of amendment.',
    feesNote: LLP_VERIFY,
    attachments: ['Executed & stamped initial LLP Agreement or Supplementary Agreement'],
    steps: [
      'Execute LLP Agreement on State stamp paper (slab based on capital contribution).',
      'File Form 3 on MCA V3 within 30 days of incorporation/amendment.',
      'Obtain DSC of Designated Partner + professional certification (for contribution slab changes).',
    ],
    errors: [
      { error: 'Forgetting to file initial Form 3 after FiLLiP', cause: 'Assumed FiLLiP covered the agreement.', fix: 'FiLLiP incorporates the LLP; Form 3 must still be filed within 30 days thereafter.' },
    ],
    examAngle: '30-day deadline; without filing Form 3, First Schedule default rules govern mutual rights and duties of partners (Sec. 23(4)).',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
    verifyNote: LLP_VERIFY,
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP Form 3 (${String(v.filingType || 'initial')} agreement) for ${String(v.llpin || 'LLP')}`,
};

export const llpForm4Schema: FormSchema = {
  formId: 'llp-form-4',
  formCode: 'LLP Form 4',
  title: 'Notice of Appointment, Cessation, or Change in Partner / Designated Partner',
  category: 'LLP',
  section: 'LLP Act Sec. 7 & 25(2)',
  rulesRef: 'Rule 22, LLP Rules, 2009',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: LLP_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'llp-sec25',
  clearsFlagTypes: ['llp_partner_change_pending'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of appointment, cessation, or change in particulars of Partner / Designated Partner',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Event (Appointment / Cessation / Change)',
    dateFieldKey: 'eventDate',
    note: 'At least 2 Designated Partners are required at all times, and at least 1 must be resident in India (Sec. 7(1)).',
  }),
  sections: [
    {
      id: 'llp4-core',
      title: 'Part A — Partner / DP Event Details',
      fields: [
        { key: 'llpin', label: 'LLPIN', type: 'text', required: true, placeholder: 'e.g. DMO-123' },
        { key: 'eventType', label: 'Nature of Change', type: 'dropdown', required: true, defaultValue: 'appointment_dp', options: [
          { value: 'appointment_dp', label: 'Appointment of Designated Partner (DP)' },
          { value: 'appointment_p', label: 'Appointment of Partner' },
          { value: 'cessation', label: 'Cessation / Resignation' },
          { value: 'change', label: 'Change in Designation / Particulars' },
        ] },
        { key: 'partnerName', label: 'Full Name of Partner / Designated Partner', type: 'text', required: true, placeholder: 'Full legal name' },
        { key: 'dpinOrPan', label: 'DPIN (for DP) / PAN (for Partner)', type: 'text', required: true, placeholder: '7-digit dummy DPIN or 9-char dummy PAN' },
        { key: 'eventDate', label: 'Effective Date of Event', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Event + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.eventDate || l.referenceDate), 30),
        },
        { key: 'residentDpCheck', label: 'Confirm LLP continues to have ≥2 DPs with at least 1 resident in India (Sec. 7(1))', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp4-form9',
      label: 'Consent to Act as Partner / Designated Partner (Form 9)',
      description: 'Mandatory for appointment of a Designated Partner under Sec. 7(3).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Signed Form 9 Consent',
    },
    {
      id: 'llp4-evidence',
      label: 'Evidence of Cessation / Supplementary Agreement Extract',
      description: 'Resignation letter or partner resolution documenting the change.',
      required: false,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Resignation / Partner Resolution',
    },
  ],
  validators: [
    {
      id: 'llp4-dp-min',
      description: 'LLP must maintain minimum 2 DPs including at least 1 Indian resident (120-day stay test post-Finance/LLP 2021 amendment).',
      severity: 'error',
      check: (v) =>
        v.residentDpCheck
          ? null
          : { ruleId: 'llp4-dp-min', severity: 'error', fieldKey: 'residentDpCheck', message: 'Confirm the LLP maintains ≥2 Designated Partners with at least 1 resident in India (Sec. 7(1)).' },
    },
    {
      id: 'llp4-form9-att',
      description: 'Form 9 consent is required for appointments.',
      severity: 'error',
      check: (v, att) =>
        (v.eventType === 'appointment_dp' || v.eventType === 'appointment_p') && !att.includes('llp4-form9')
          ? { ruleId: 'llp4-form9-att', severity: 'error', message: 'Attach signed Form 9 consent for the incoming partner / designated partner.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-4',
    code: 'LLP Form 4',
    legalBasis: 'Sections 7 & 25(2) of the LLP Act, 2008 read with Rule 22 of the LLP Rules, 2009.',
    whenRequired: 'On appointment, cessation, or change in name/address/designation of any Partner or Designated Partner.',
    dueDate: 'Within 30 days of the event.',
    feesNote: LLP_VERIFY,
    attachments: ['Consent to act (Form 9)', 'Evidence of cessation / partner resolution', 'Supplementary LLP Agreement (file separately in Form 3 if profit/capital changes)'],
    steps: [
      'Ensure incoming Designated Partner holds a valid DPIN (or DIN).',
      'Collect signed Form 9 consent and update partner records.',
      'File Form 4 within 30 days (and Form 3 if capital contribution or profit ratio changed).',
    ],
    errors: [
      { error: 'Filing Form 4 without Form 3 when profit ratio changed', cause: 'Confused partner notice with agreement filing.', fix: 'File both Form 4 (partner change) and Form 3 (agreement amendment) within 30 days.' },
    ],
    examAngle: 'LLP resident DP stay threshold amended to 120 days in the financial year (LLP Amendment Act, 2021); Form 9 consent is equivalent to company DIR-2.',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
    verifyNote: LLP_VERIFY,
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP Form 4 (${String(v.eventType || 'change')}) — ${String(v.partnerName || '')}`,
};

export const llpForm8Schema: FormSchema = {
  formId: 'llp-form-8',
  formCode: 'LLP Form 8',
  title: 'Statement of Account & Solvency',
  category: 'LLP',
  section: 'LLP Act Sec. 34(3)',
  rulesRef: 'Rule 24(4), LLP Rules, 2009',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: LLP_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'llp-sec34',
  clearsFlagTypes: ['llp_solvency_pending'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: '30 October every year (within 30 days from end of 6 months of financial year)',
    monthDay: '10-30',
    source: 'RULE',
    eventLabel: 'Close of Financial Year (31 March)',
    note: 'Mandatory annual filing. Tax/LLP audit under Rule 24(8) applies if turnover > ₹40 lakh OR total contribution > ₹25 lakh.',
  }),
  sections: [
    {
      id: 'llp8-core',
      title: 'Part A — Statement of Assets, Liabilities & Solvency',
      fields: [
        { key: 'llpin', label: 'LLPIN', type: 'text', required: true, placeholder: 'e.g. DMO-123' },
        { key: 'financialYear', label: 'Financial Year', type: 'text', required: true, defaultValue: '2025-26' },
        { key: 'totalTurnover', label: 'Total Annual Turnover (INR)', type: 'amount', required: true, min: 0, defaultValue: 2500000 },
        { key: 'totalContribution', label: 'Total Partner Contribution (INR)', type: 'amount', required: true, min: 0, defaultValue: 1000000 },
        {
          key: 'auditRequiredComputed',
          label: 'Mandatory LLP Audit Applicable? (Turnover > ₹40L OR Contribution > ₹25L)',
          type: 'computed',
          readOnly: true,
          compute: (v) =>
            Number(v.totalTurnover || 0) > 4000000 || Number(v.totalContribution || 0) > 2500000
              ? 'YES — Audit Mandatory (Rule 24(8))'
              : 'NO — Below Threshold',
        },
        { key: 'solvencyDeclaration', label: 'Designated Partners declare LLP can pay its debts in full within 1 year (or confirm otherwise)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp8-accounts',
      label: 'Statement of Assets & Liabilities and Income & Expenditure',
      description: 'Prepared and signed by all Designated Partners.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Signed LLP Financial Statements',
    },
    {
      id: 'llp8-audit',
      label: 'Statutory Auditor Report (if Turnover > ₹40L or Contribution > ₹25L)',
      description: 'Signed by a practising Chartered Accountant.',
      required: false,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'LLP Audit Report',
    },
  ],
  validators: [
    {
      id: 'llp8-solvency',
      description: 'Solvency declaration by Designated Partners is mandatory.',
      severity: 'error',
      check: (v) =>
        v.solvencyDeclaration
          ? null
          : { ruleId: 'llp8-solvency', severity: 'error', fieldKey: 'solvencyDeclaration', message: 'Designated Partners must complete the solvency declaration in Form 8.' },
    },
    {
      id: 'llp8-audit-check',
      description: 'Audit report is required if turnover > ₹40L OR contribution > ₹25L.',
      severity: 'error',
      check: (v, att) =>
        (Number(v.totalTurnover || 0) > 4000000 || Number(v.totalContribution || 0) > 2500000) &&
        !att.includes('llp8-audit')
          ? { ruleId: 'llp8-audit-check', severity: 'error', message: 'LLP audit is mandatory when turnover > ₹40 lakh OR contribution > ₹25 lakh — attach Audit Report.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-8',
    code: 'LLP Form 8',
    legalBasis: 'Section 34(3) of the LLP Act, 2008 read with Rule 24(4) & (8) of the LLP Rules, 2009.',
    whenRequired: 'Annually by every LLP, including dormant/zero-turnover LLPs.',
    dueDate: '30 October each year (within 30 days from end of 6 months of FY-end).',
    feesNote: LLP_VERIFY,
    attachments: ['Statement of Assets & Liabilities and Income & Expenditure', 'CA Audit Report (if turnover > ₹40L OR contribution > ₹25L)'],
    steps: [
      'Close accounts as of 31 March and test audit applicability (>₹40L turnover OR >₹25L contribution).',
      'Complete Part A (Statement of Solvency) and Part B (Statement of Account).',
      'Affix DSCs of at least two Designated Partners and certifying professional (CA/CS/CMA).',
      'File Form 8 on or before 30 October.',
    ],
    errors: [
      { error: 'Applying AND instead of OR for audit threshold', cause: 'Skipped audit when contribution > ₹25L even with low turnover.', fix: 'Audit applies if turnover > ₹40 lakh OR contribution > ₹25 lakh.' },
    ],
    examAngle: 'Classic LLP dates: Form 11 = 30 May (60 days from FY-end); Form 8 = 30 October; Audit = Turnover > ₹40L OR Contribution > ₹25L.',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
    verifyNote: LLP_VERIFY,
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP Form 8 (Account & Solvency) for FY ${String(v.financialYear || '')}`,
};

export const llpForm11Schema: FormSchema = {
  formId: 'llp-form-11',
  formCode: 'LLP Form 11',
  title: 'Annual Return of Limited Liability Partnership',
  category: 'LLP',
  section: 'LLP Act Sec. 35',
  rulesRef: 'Rule 25(1), LLP Rules, 2009',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: LLP_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'llp-sec35',
  clearsFlagTypes: ['llp_annual_return_pending'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: '30 May every year (within 60 days from closure of financial year)',
    monthDay: '05-30',
    source: 'ACT',
    eventLabel: 'Close of Financial Year (31 March)',
    note: 'Mandatory for EVERY LLP even with nil turnover or business activity.',
  }),
  sections: [
    {
      id: 'llp11-core',
      title: 'Part A — Annual Return Particulars',
      fields: [
        { key: 'llpin', label: 'LLPIN', type: 'text', required: true, placeholder: 'e.g. DMO-123' },
        { key: 'financialYear', label: 'Financial Year', type: 'text', required: true, defaultValue: '2025-26' },
        { key: 'totalPartners', label: 'Total Number of Partners (including DPs)', type: 'number', required: true, min: 2, defaultValue: 2 },
        { key: 'totalContribution', label: 'Total Contribution Obligation (INR)', type: 'amount', required: true, min: 0, defaultValue: 1000000 },
        { key: 'totalTurnover', label: 'Turnover of Preceding FY (INR)', type: 'amount', required: true, min: 0, defaultValue: 1000000 },
        {
          key: 'pcsCertRequired',
          label: 'PCS Certification Required? (Turnover > ₹5 Cr OR Contribution > ₹50L)',
          type: 'computed',
          readOnly: true,
          compute: (v) =>
            Number(v.totalTurnover || 0) > 50000000 || Number(v.totalContribution || 0) > 5000000
              ? 'YES — PCS Certification Required'
              : 'NO — DP Self-Certification Allowed',
        },
        { key: 'penaltiesConfirm', label: 'Disclosed any penalties / compounding orders during the FY (or Nil)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp11-other-directorships',
      label: 'Details of Companies / LLPs in which Partners are Directors / Partners',
      description: 'Mandatory summary if partner associations exceed form rows.',
      required: false,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Partner Association Schedule',
    },
  ],
  validators: [
    {
      id: 'llp11-penalties',
      description: 'Penalty / compounding disclosure confirmation is required.',
      severity: 'error',
      check: (v) =>
        v.penaltiesConfirm
          ? null
          : { ruleId: 'llp11-penalties', severity: 'error', fieldKey: 'penaltiesConfirm', message: 'Confirm disclosure of penalties/compounding orders (or Nil) during the FY.' },
    },
    {
      id: 'llp11-pcs-warn',
      description: 'Remind about mandatory Practising Company Secretary certification threshold.',
      severity: 'warning',
      check: (v) =>
        Number(v.totalTurnover || 0) > 50000000 || Number(v.totalContribution || 0) > 5000000
          ? { ruleId: 'llp11-pcs-warn', severity: 'warning', message: 'Turnover > ₹5 Cr or contribution > ₹50L requires Form 11 certification by a Practising CS.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-11',
    code: 'LLP Form 11',
    legalBasis: 'Section 35 of the LLP Act, 2008 read with Rule 25(1) of the LLP Rules, 2009.',
    whenRequired: 'Annually by every LLP — mandatory even with zero business or nil turnover.',
    dueDate: '30 May every year (within 60 days from closure of financial year).',
    feesNote: LLP_VERIFY,
    attachments: ['Details of other companies/LLPs where partners hold office (if applicable)'],
    steps: [
      'Confirm partner list and contribution obligations match Forms 3 & 4.',
      'Check if PCS certification applies (turnover > ₹5 Cr OR contribution > ₹50 lakh).',
      'Disclose any penalties or compounding orders during the year.',
      'Affix DSCs and submit on or before 30 May.',
    ],
    errors: [
      { error: 'Skipping Form 11 for inactive LLPs', cause: 'Assumed nil business meant no filing.', fix: 'Every live LLP must file Form 11 by 30 May regardless of activity.' },
    ],
    examAngle: 'Form 11 = 60 days from FY end (30 May); PCS cert if turnover > ₹5 Cr OR contribution > ₹50L; distinguish from company MGT-7 (60d from AGM).',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
    verifyNote: LLP_VERIFY,
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP Form 11 (Annual Return) for FY ${String(v.financialYear || '')}`,
};

export const llpFillipSchema: FormSchema = {
  formId: 'llp-fillip',
  formCode: 'FiLLiP',
  title: 'Form for Incorporation of Limited Liability Partnership',
  category: 'LLP',
  section: 'LLP Act Sec. 11',
  rulesRef: 'Rule 11, LLP Rules, 2009',
  effectiveFrom: '2018-10-02',
  status: 'VERIFIED',
  verifyNote: LLP_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'llp-sec11',
  clearsFlagTypes: ['llp_incorporation_pending'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File within 3 months of RUN-LLP name reservation approval (or apply name directly inside FiLLiP)',
    daysFromEvent: 90,
    source: 'RULE',
    eventLabel: 'Date of RUN-LLP Name Approval',
    dateFieldKey: 'nameApprovalDate',
    note: 'RUN-LLP reservation is valid for 3 months (unlike company SPICe+ Part A which is 20 days!). FiLLiP allows applying for up to 5 fresh DPINs.',
  }),
  sections: [
    {
      id: 'fillip-core',
      title: 'Part A — Proposed LLP Name, Office & Partners',
      fields: [
        { key: 'proposedLlpName', label: 'Proposed LLP Name (must end with "LLP" or "Limited Liability Partnership")', type: 'text', required: true, placeholder: 'e.g. Vindhya Advisory LLP' },
        { key: 'nameApprovalDate', label: 'RUN-LLP Name Reservation Approval Date (if pre-reserved)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Reservation Expiry (RUN-LLP + 90 days / 3 months)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.nameApprovalDate || l.referenceDate), 90),
        },
        { key: 'totalContribution', label: 'Proposed Total Monetary Contribution (INR)', type: 'amount', required: true, min: 1, defaultValue: 100000 },
        { key: 'designatedPartnersCount', label: 'Number of Designated Partners (minimum 2)', type: 'number', required: true, min: 2, defaultValue: 2 },
        { key: 'freshDpinsRequested', label: 'Fresh DPINs Requested in FiLLiP (max 5)', type: 'number', required: true, min: 0, max: 5, defaultValue: 0 },
        { key: 'subscriberStatementConfirm', label: 'Confirm professional + subscriber statement under Sec. 11(1)(c)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'fillip-form9',
      label: 'Consent of All Designated Partners (Form 9)',
      description: 'Web-based / signed consent under Sec. 7(3).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Signed Form 9 Consents',
    },
    {
      id: 'fillip-office',
      label: 'Proof of Registered Office Address (NOC + Utility Bill ≤ 2 months)',
      description: 'Address proof for the LLP’s registered office in India.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Registered Office NOC & Utility Bill',
    },
    {
      id: 'fillip-subscribers',
      label: 'Subscribers’ Sheet & Identity/Address Proof',
      description: 'PAN/passport and residence proof of partners and DPs.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Subscribers Sheet & KYC Pack',
    },
  ],
  validators: [
    {
      id: 'fillip-name',
      description: 'Name must end with "LLP" or "Limited Liability Partnership" (Sec. 15).',
      severity: 'error',
      check: (v) =>
        /(llp|limited liability partnership)$/i.test(String(v.proposedLlpName || '').trim())
          ? null
          : { ruleId: 'fillip-name', severity: 'error', fieldKey: 'proposedLlpName', message: 'Proposed name must end with "LLP" or "Limited Liability Partnership" (Sec. 15(1)).' },
    },
    {
      id: 'fillip-dpin',
      description: 'FiLLiP allows up to 5 fresh DPIN applications (enhanced from 2 in V3).',
      severity: 'error',
      check: (v) =>
        Number(v.freshDpinsRequested || 0) <= 5
          ? null
          : { ruleId: 'fillip-dpin', severity: 'error', fieldKey: 'freshDpinsRequested', message: 'FiLLiP supports at most 5 fresh DPIN applications.' },
    },
    {
      id: 'fillip-stmt',
      description: 'Sec. 11(1)(c) compliance statement is mandatory.',
      severity: 'error',
      check: (v) =>
        v.subscriberStatementConfirm
          ? null
          : { ruleId: 'fillip-stmt', severity: 'error', fieldKey: 'subscriberStatementConfirm', message: 'Confirm the Sec. 11(1)(c) statement signed by a subscriber and practising professional.' },
    },
    {
      id: 'fillip-att',
      description: 'Form 9, registered office proof, and subscribers sheet are required.',
      severity: 'error',
      check: (_v, att) => {
        const missing = ['fillip-form9', 'fillip-office', 'fillip-subscribers'].filter((id) => !att.includes(id));
        return missing.length
          ? { ruleId: 'fillip-att', severity: 'error', message: `Missing mandatory FiLLiP attachment(s): ${missing.join(', ')}.` }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'llp-fillip',
    code: 'FiLLiP',
    legalBasis: 'Section 11 of the LLP Act, 2008 read with Rule 11 of the LLP Rules, 2009.',
    whenRequired: 'Integrated web-form to incorporate a new Limited Liability Partnership (replaces legacy Form 2).',
    dueDate: 'Within 3 months of RUN-LLP approval (if name was pre-reserved).',
    feesNote: LLP_VERIFY,
    attachments: ['Consent of Designated Partners (Form 9)', 'Registered office NOC + utility bill (≤2 months)', 'Subscribers’ sheet & KYC', 'Optional regulatory approval if name/object requires it'],
    steps: [
      'Reserve name via RUN-LLP (valid 3 months) or propose name directly in FiLLiP.',
      'Enter registered office, NIC business activity code, partner contributions, and up to 5 fresh DPINs.',
      'Complete linked Form 9 web-consents and attach office/KYC documents.',
      'Affix DSC of DP and practising CA/CS/CMA/Advocate; receive Certificate of Incorporation + PAN/TAN + LLPIN.',
      'Follow up by filing Form 3 (LLP Agreement) within 30 days of incorporation.',
    ],
    errors: [
      { error: 'Confusing RUN-LLP 3-month validity with SPICe+ 20-day validity', cause: 'Applied Companies Act rule to LLP.', fix: 'Remember RUN-LLP name reservation stays valid for 3 months.' },
    ],
    examAngle: 'FiLLiP supports up to 5 fresh DPINs (enhanced from 2 in MCA V3), RUN-LLP validity = 3 months, mandatory Form 3 within 30 days post-incorporation.',
    effectiveFrom: '2018-10-02',
    status: 'VERIFIED',
    verifyNote: LLP_VERIFY,
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP incorporation (FiLLiP) — ${String(v.proposedLlpName || 'proposed LLP')}`,
};
