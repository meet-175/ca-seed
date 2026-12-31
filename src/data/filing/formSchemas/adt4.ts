import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const adt4Schema: FormSchema = {
  formId: 'adt-4',
  formCode: 'ADT-4',
  title: 'Report of Fraud by Auditor to Central Government',
  category: 'Annual',
  section: 'Sec. 143(12)',
  rulesRef: 'Rule 13, Companies (Audit and Auditors) Rules, 2014',
  effectiveFrom: '2025-07-14',
  status: 'VERIFY',
  verifyNote:
    'Rule 13, Companies (Audit and Auditors) Rules, 2014 (electronic Form ADT-4 filing mandate eff. 14 Jul 2025): 2 days to Board/Audit Committee, 45 days for reply, 15 days to Central Government (Form ADT-4).',
  version: 'V3.1',
  defaultLinkedAssignment: 'ch3-9',
  clearsFlagTypes: ['adt4_not_filed', 'prospectus_misstatement', 'form_due_notification'],
  dueDateRule: {
    summary: '2 days to Board/AC, 45 days for reply, 15 days to Central Government (Form ADT-4; max 62 days from knowledge).',
    daysFromEvent: 62,
    source: 'RULE',
    eventLabel: 'Date of Knowledge of Fraud',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(String(values?.knowledgeDate || ledger.referenceDate), 62),
      label: '2d to Board/AC + 45d reply + 15d to Central Govt. (ADT-4)',
      daysWindow: 62,
      source: 'RULE',
    }),
  },
  sections: [
    {
      id: 'sec-adt4-fraud',
      title: 'Part A · Sec. 143(12) Fraud Report Particulars',
      fields: [
        {
          key: 'auditorName',
          label: 'Statutory Auditor Name / Firm',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.auditor.name || 'Deshmukh & Associates LLP',
        },
        {
          key: 'frn',
          label: 'FRN / Membership Number',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.auditor.firmRegNo || '000001W',
        },
        {
          key: 'knowledgeDate',
          label: 'Date of Knowledge of Fraud',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'fraudAmountInr',
          label: 'Estimated Amount Involved (₹)',
          type: 'amount',
          required: true,
          min: 1,
          defaultValue: 15000000,
          helpText: 'Reporting to Central Govt. in ADT-4 applies where amount involved is ≥ ₹1 Cr.',
        },
        {
          key: 'natureOfFraud',
          label: 'Nature of Fraud (Brief Factual Summary)',
          type: 'textarea',
          required: true,
          placeholder: 'Describe facts objectively without disclosing unrelated confidential data.',
        },
        {
          key: 'reportedToBoardFirst',
          label: 'Reported to Board / Audit Committee first seeking reply within 45 days (Rule 13).',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'computedDue',
          label: 'Computed ADT-4 Outer Due Date (2d + 45d + 15d)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.knowledgeDate || ledger.referenceDate), 62),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-adt4-evidence',
      label: 'Evidence Summary / Audit Report Extract',
      description: 'Supporting audit evidence and factual working paper extract.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADT4_Evidence_Summary.pdf',
    },
    {
      id: 'att-adt4-board-ack',
      label: 'Board / Audit Committee Acknowledgement & Reply',
      description: 'Copy of notice to Board/AC and reply received (if any).',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADT4_Board_Acknowledgement.pdf',
    },
  ],
  validators: [
    {
      id: 'adt4-amount-threshold',
      description: 'Check ₹1 Cr threshold for Central Government ADT-4 reporting.',
      severity: 'warning',
      check: (values) => {
        const amt = Number(values.fraudAmountInr ?? 0);
        if (amt > 0 && amt < 10_000_000) {
          return {
            ruleId: 'adt4-amount-threshold',
            severity: 'warning',
            fieldKey: 'fraudAmountInr',
            message:
              'Amount is below ₹1 Cr — under Rule 13(3), frauds below ₹1 Cr are reported to the Board/Audit Committee (not Central Government in ADT-4).',
          };
        }
        return null;
      },
    },
  ],
  guide: {
    formId: 'adt-4',
    legalBasis: 'Sec. 143(12) read with Rule 13, Companies (Audit and Auditors) Rules, 2014.',
    whenRequired: 'When statutory auditor has sufficient reason to believe fraud involving ≥ ₹1 Cr is being/has been committed by officers or employees.',
    dueDate: '2 days to Board/Audit Committee, 45 days for reply/observations, 15 days to Central Government (Form ADT-4).',
    feesNote: '⚑ Verify against current MCA/ICAI — Statutory fee & confidentiality requirements.',
    attachments: ['Evidence summary / audit working extract', 'Board / AC communication & reply'],
    mcaV3Steps: [
      'Confirm threshold (≥ ₹1 Cr) and report to Board / Audit Committee within 2 days seeking reply within 45 days.',
      'Draft objective factual summary preserving confidentiality.',
      'Submit electronic Form ADT-4 on MCA V3 (eff. 14 Jul 2025 — replaces physical sealed-cover / postal filing) to Central Government within 15 days of reply (or 45-day expiry), signed using Statutory Auditor DSC.',
    ],
    commonErrors: [
      { code: 'ADT4-01', error: 'Filed by company management instead of auditor', cause: 'Wrong signatory role.', fix: 'ADT-4 must be signed by the Statutory Auditor.' },
      { code: 'ADT4-02', error: 'Missing amount involved', cause: 'Quantification omitted.', fix: 'State estimated rupee amount clearly.' },
    ],
    examAngle: 'Distinguish Sec. 143(12) fraud ≥ ₹1 Cr (2d Board/AC, 45d reply, 15d electronic ADT-4 on MCA V3 eff. 14 Jul 2025 — no sealed cover/post) vs < ₹1 Cr (Board / Audit Committee only).',
    effectiveFrom: '2025-07-14',
    status: 'VERIFY',
    verifyNote: 'Rule 13 workflow (electronic Form ADT-4 eff. 14 Jul 2025 — replaces sealed cover/post): 2 days to Board/AC, 45 days for reply, 15 days to Central Government.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Overdue (${delayed}d past window — VERIFY)` : '₹0 (NIL — VERIFY)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI fee & penalty rules.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Sec. 143(12) fraud report — ₹${Number(values.fraudAmountInr ?? 0).toLocaleString('en-IN')}`,
};
