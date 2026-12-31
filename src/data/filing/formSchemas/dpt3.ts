import type { FormSchema } from '../../../types/filing/formSchema';
import { diffDaysIso } from '../utils';

export const dpt3Schema: FormSchema = {
  formId: 'dpt-3',
  formCode: 'DPT-3',
  title: 'Return of Deposits and Exempted Borrowings',
  category: 'Deposits',
  section: 'Sec. 73–76',
  rulesRef: 'Rule 16, Companies (Acceptance of Deposits) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFY',
  verifyNote:
    '⚑ Verify against current MCA/ICAI — Confirm DPT-3 annual due date (30 June following FY ending 31 March) and any MCA extensions.',
  version: 'V3.1',
  defaultLinkedAssignment: 'ddc-3-4',
  clearsFlagTypes: ['dpt3_not_filed', 'uninsured_deposit', 'form_due_notification'],
  dueDateRule: {
    summary: 'On or before 30 June following the financial year ending 31 March (VERIFY).',
    daysFromEvent: null,
    source: 'RULE',
    eventLabel: 'End of Financial Year (31 March)',
    compute: (ledger) => {
      const refYear = Number((ledger.referenceDate || '2027-04-01').slice(0, 4));
      return {
        dueDate: `${refYear}-06-30`,
        label: '30 June following FY (VERIFY)',
        daysWindow: null,
        source: 'RULE',
      };
    },
  },
  sections: [
    {
      id: 'sec-dpt3-return',
      title: 'Part A · Deposits & Exempted Receipts Summary',
      fields: [
        {
          key: 'fiscalYear',
          label: 'Financial Year',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27',
        },
        {
          key: 'returnPurpose',
          label: 'Purpose of Form',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'return_of_deposit', label: 'Return of Deposit (Auditor Cert. required)' },
            { value: 'exempted_only', label: 'Particulars of Exempted Receipts (Rule 2(1)(c))' },
            { value: 'both', label: 'Both Deposits & Exempted Receipts' },
          ],
          defaultValue: 'both',
        },
        {
          key: 'depositorsCount',
          label: 'Total Number of Depositors',
          type: 'number',
          required: true,
          min: 0,
          ledgerPrefill: (l) => (l.registers.deposits ?? []).length,
        },
        {
          key: 'openingBalance',
          label: 'Amount Outstanding at Start of FY (₹)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'acceptedDuringFy',
          label: 'Amount Accepted During FY (₹)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'repaidDuringFy',
          label: 'Amount Repaid During FY (₹)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'closingComputed',
          label: 'Closing Outstanding Balance (₹)',
          type: 'computed',
          readOnly: true,
          compute: (values) =>
            Math.max(
              0,
              Number(values.openingBalance ?? 0) +
                Number(values.acceptedDuringFy ?? 0) -
                Number(values.repaidDuringFy ?? 0)
            ),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-dpt3-auditor-cert',
      label: 'Auditor Certificate (for Return of Deposit)',
      description: 'Mandatory when filing Return of Deposit (not for exempted-only particulars).',
      required: false,
      requiredWhen: (values) =>
        values.returnPurpose === 'return_of_deposit' || values.returnPurpose === 'both',
      ledgerSource: 'deposits',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DPT3_Auditor_Certificate.pdf',
    },
    {
      id: 'att-dpt3-financials',
      label: 'Audited Financial Statements Extract',
      description: 'Balance sheet extract reconciling outstanding borrowings/deposits.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DPT3_Financial_Extract.pdf',
    },
  ],
  validators: [
    {
      id: 'dpt3-repay-check',
      description: 'Amount repaid cannot exceed opening plus accepted amount.',
      severity: 'error',
      check: (values) => {
        const available = Number(values.openingBalance ?? 0) + Number(values.acceptedDuringFy ?? 0);
        const repaid = Number(values.repaidDuringFy ?? 0);
        if (repaid > available) {
          return {
            ruleId: 'dpt3-repay-check',
            severity: 'error',
            fieldKey: 'repaidDuringFy',
            message: 'Repaid amount exceeds opening balance plus accepted receipts.',
          };
        }
        return null;
      },
    },
  ],
  guide: {
    formId: 'dpt-3',
    legalBasis: 'Sec. 73–76 read with Rule 16, Companies (Acceptance of Deposits) Rules, 2014.',
    whenRequired: 'Annually by every non-Government company holding deposits or exempted receipts under Rule 2(1)(c).',
    dueDate: '30 June following end of Financial Year 31 March (VERIFY).',
    feesNote: '⚑ Verify against current MCA/ICAI — Normal & late filing fee slabs.',
    attachments: ['Auditor Certificate (for deposit return)', 'Audited Financials Extract', 'Repayment Schedule'],
    mcaV3Steps: [
      'Reconcile member deposits and exempted receipts (director loans, secured loans, advances) against audited Balance Sheet.',
      'Obtain Auditor Certificate if filing Return of Deposit.',
      'Save DPT-3, pay challan, affix DSC of Director/Manager/CS/CFO, submit by 30 June (VERIFY).',
    ],
    commonErrors: [
      { code: 'DPT3-01', error: 'Missing Auditor Certificate', cause: 'Deposit return uploaded without statutory auditor certificate.', fix: 'Attach signed auditor certificate.' },
      { code: 'DPT3-02', error: 'Balance mismatch with audited financials', cause: 'Unreconciled exempted loans.', fix: 'Tie closing balance to Balance Sheet schedules.' },
    ],
    examAngle: 'Distinguish exempted receipts (Rule 2(1)(c) — e.g., loan from director with declaration) from regulated deposits under Sec. 73.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verifyNote: '⚑ Verify against current MCA/ICAI — 30 June due date.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Late Fee (${delayed}d past 30 Jun — VERIFY)` : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI fee schedule.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `DPT-3 return (${String(values.fiscalYear || 'FY')}) — ${String(values.returnPurpose || 'both').replace(/_/g, ' ')}`,
};
