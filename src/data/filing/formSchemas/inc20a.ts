import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const inc20aSchema: FormSchema = {
  formId: 'inc-20a',
  formCode: 'INC-20A',
  title: 'Declaration for Commencement of Business',
  category: 'Incorporation',
  section: 'Sec. 10A',
  rulesRef: 'Rule 23A, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2018-11-02',
  status: 'VERIFY',
  verifyNote:
    '⚑ Verify against current MCA/ICAI — Default penalty under Sec. 10A(2) (₹50,000 company + ₹1,000/day officer, capped) must be re-verified.',
  version: 'V3.1',
  defaultLinkedAssignment: 'inc-1-4',
  clearsFlagTypes: ['inc20a_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 180 days from date of incorporation (penalty VERIFY: ₹50,000 co. + ₹1,000/day officer capped).',
    daysFromEvent: 180,
    source: 'ACT',
    eventLabel: 'Date of Incorporation',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(
        String(values?.incorporationDate || ledger.identity.incorporationDate || ledger.referenceDate),
        180
      ),
      label: '180 days from incorporation (Sec. 10A)',
      daysWindow: 180,
      source: 'ACT',
    }),
  },
  sections: [
    {
      id: 'sec-inc20a-decl',
      title: 'Part A · Sec. 10A Commencement Declaration',
      fields: [
        {
          key: 'incorporationDate',
          label: 'Date of Incorporation',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.incorporationDate || l.referenceDate,
        },
        {
          key: 'paidUpSubscriptionAmount',
          label: 'Subscription Money Received in Bank (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 100000,
        },
        {
          key: 'bankAccountOpened',
          label: 'Current bank account opened & verified in company name',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'subscribersPaidConfirmed',
          label: 'Every subscriber to MOA has paid the value of shares agreed to be taken (Sec. 10A(1)(a)).',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'officeVerifiedConfirmed',
          label: 'Registered office verification filed / ready (Sec. 12(2)).',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'computedDue',
          label: 'Computed 180-Day Due Date',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(
              String(values.incorporationDate || ledger.identity.incorporationDate || ledger.referenceDate),
              180
            ),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-inc20a-bank',
      label: 'Company Bank Statement / Receipt Proof',
      description: 'Bank statement showing receipt of share subscription money from every subscriber.',
      required: true,
      ledgerSource: 'capital',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC20A_Bank_Statement.pdf',
    },
    {
      id: 'att-inc20a-office',
      label: 'Registered Office Proof (Utility Bill + NOC / Ownership)',
      description: 'Proof of registered office address under Sec. 12(2).',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC20A_Registered_Office_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'inc20a-subscribers-paid',
      description: 'Subscribers must have paid share subscription money before filing.',
      severity: 'error',
      check: (values) =>
        !values.subscribersPaidConfirmed
          ? {
              ruleId: 'inc20a-subscribers-paid',
              severity: 'error',
              fieldKey: 'subscribersPaidConfirmed',
              message: 'Director must confirm every subscriber has paid agreed subscription money.',
            }
          : null,
    },
  ],
  guide: {
    formId: 'inc-20a',
    legalBasis: 'Sec. 10A read with Rule 23A, Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Every company having share capital incorporated after 2 Nov 2018 before commencing business or borrowing.',
    dueDate: 'Within 180 days from date of incorporation (penalty VERIFY: ₹50,000 co. + ₹1,000/day officer, capped).',
    feesNote: '⚑ Verify against current MCA/ICAI — Normal fee & Sec. 10A(2) penalty slabs.',
    attachments: ['Bank statement showing subscription receipts', 'Director declaration under Sec. 10A(1)(a)', 'Registered office proof'],
    mcaV3Steps: [
      'Open company bank account and collect subscription money from every subscriber.',
      'Complete INC-20A within 180 days of incorporation.',
      'Pay challan, affix DSC of Director/Manager/CS/CEO/CFO & practising professional, submit & keep SRN.',
    ],
    commonErrors: [
      { code: 'INC20A-01', error: 'Late filing beyond 180 days', cause: 'Delayed bank account opening.', fix: 'File promptly with additional fee; assess Sec. 10A(2) exposure.' },
      { code: 'INC20A-02', error: 'Missing subscriber payment proof', cause: 'Bank statement lacks matching credits.', fix: 'Attach clear credit entries for each subscriber.' },
    ],
    examAngle: 'Default under Sec. 10A also empowers ROC to initiate strike-off under Sec. 248.',
    effectiveFrom: '2018-11-02',
    status: 'VERIFY',
    verifyNote: '⚑ Verify against current MCA/ICAI — Sec. 10A(2) penalty amount.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Late Fee + Sec. 10A Penalty (${delayed}d late — VERIFY)` : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI penalty & fee schedule.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: () => 'Declaration for commencement of business (Sec. 10A)',
};
