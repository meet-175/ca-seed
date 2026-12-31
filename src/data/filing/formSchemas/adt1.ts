import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const adt1Schema: FormSchema = {
  formId: 'adt-1',
  formCode: 'ADT-1',
  title: 'Information to the Registrar by Company for Appointment of Auditor',
  category: 'Annual',
  section: 'Sec. 139(1)',
  rulesRef: 'Rule 4(2), Companies (Audit and Auditors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFY',
  verifyNote:
    '⚑ Verify against current MCA/ICAI — Confirm ADT-1 due date (15 days from AGM / meeting of appointment).',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a2-accounts-audit',
  clearsFlagTypes: ['adt1_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 15 days from the conclusion of the meeting in which auditor is appointed (VERIFY).',
    daysFromEvent: 15,
    source: 'RULE',
    eventLabel: 'Date of AGM / Appointment Meeting',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(String(values?.agmDate || ledger.referenceDate), 15),
      label: '15 days from AGM / appointment (VERIFY)',
      daysWindow: 15,
      source: 'RULE',
    }),
  },
  sections: [
    {
      id: 'sec-adt1-auditor',
      title: 'Part A · Auditor Appointment Details',
      fields: [
        {
          key: 'auditorName',
          label: 'Name of Auditor / Audit Firm',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.auditor.name || 'Deshmukh & Associates LLP',
        },
        {
          key: 'frn',
          label: 'Firm Registration Number (FRN)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.auditor.firmRegNo || '000001W',
        },
        {
          key: 'appointmentType',
          label: 'Auditor Category',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'firm', label: 'Audit Firm / LLP (max 2 × 5 yr terms if rotation applies)' },
            { value: 'individual', label: 'Individual CA (max 1 × 5 yr term if rotation applies)' },
          ],
          defaultValue: 'firm',
        },
        {
          key: 'agmDate',
          label: 'Date of AGM / Appointment',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'tenureYears',
          label: 'Tenure Appointed (Years)',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
          defaultValue: 5,
        },
        {
          key: 'sec141Eligibility',
          label: 'Auditor consent & Sec. 141 eligibility certificate received prior to appointment.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'computedDue',
          label: 'Computed 15-Day Due Date (VERIFY)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.agmDate || ledger.referenceDate), 15),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-adt1-consent',
      label: 'Auditor Written Consent & Sec. 141 Eligibility Certificate',
      description: 'Signed consent confirming compliance with Sec. 139 & Sec. 141.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADT1_Consent_Sec141.pdf',
    },
    {
      id: 'att-adt1-res',
      label: 'Certified Copy of AGM / Board Resolution',
      description: 'Resolution confirming auditor appointment and term.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADT1_Appointment_Resolution.pdf',
    },
  ],
  validators: [
    {
      id: 'adt1-frn-check',
      description: 'FRN is mandatory for auditor filing.',
      severity: 'error',
      check: (values) =>
        !String(values.frn ?? '').trim()
          ? {
              ruleId: 'adt1-frn-check',
              severity: 'error',
              fieldKey: 'frn',
              message: 'Firm Registration Number (FRN) is required.',
            }
          : null,
    },
    {
      id: 'adt1-sec141',
      description: 'Sec. 141 eligibility must be confirmed.',
      severity: 'error',
      check: (values) =>
        !values.sec141Eligibility
          ? {
              ruleId: 'adt1-sec141',
              severity: 'error',
              fieldKey: 'sec141Eligibility',
              message: 'Confirm written consent & Sec. 141 eligibility declaration received.',
            }
          : null,
    },
  ],
  guide: {
    formId: 'adt-1',
    legalBasis: 'Sec. 139(1) read with Rule 4(2), Companies (Audit and Auditors) Rules, 2014.',
    whenRequired: 'On appointment / re-appointment of statutory auditor.',
    dueDate: 'Within 15 days from conclusion of the meeting in which auditor is appointed (VERIFY).',
    feesNote: '⚑ Verify against current MCA/ICAI — Normal & late fee schedule.',
    attachments: ['Auditor Consent Letter', 'Sec. 141 Eligibility Certificate', 'Board / AGM Resolution'],
    mcaV3Steps: [
      'Collect written consent and Sec. 141 certificate before the AGM.',
      'Pass resolution appointing auditor for prescribed tenure.',
      'File ADT-1 within 15 days (VERIFY) with DSC of Director/Manager/CS.',
    ],
    commonErrors: [
      { code: 'ADT1-01', error: 'Missing FRN', cause: 'Left blank or entered membership number instead.', fix: 'Enter valid ICAI FRN.' },
      { code: 'ADT1-02', error: 'Filed past 15-day window', cause: 'Confused with 30-day AOC-4 window.', fix: 'Track 15 days from AGM (VERIFY).' },
    ],
    examAngle: 'Distinguish 15-day ADT-1 vs 30-day AOC-4 vs 60-day MGT-7 (all measured from AGM).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verifyNote: '⚑ Verify against current MCA/ICAI — 15-day ADT-1 deadline.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'mca_adt1',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Late Fee (${delayed}d past 15d — VERIFY)` : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI fee schedule.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Appointment of statutory auditor ${String(values.auditorName || '')} (${String(values.frn || '')})`,
};
