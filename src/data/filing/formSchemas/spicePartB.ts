import type { FormSchema } from '../../../types/filing/formSchema';
import { FORM_GUIDES_BY_ID } from '../formGuides';
import { addDaysIso, diffDaysIso } from '../utils';

export const spicePartBSchema: FormSchema = {
  formId: 'spice-part-b',
  formCode: 'SPICe+ Part B',
  title: 'Simplified Proforma for Incorporating Company Electronically Plus (Part B)',
  category: 'Incorporation',
  section: 'Sec. 7',
  rulesRef: 'Rule 38, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2020-02-23',
  status: 'VERIFIED',
  verifyNote:
    'Fee slab and State stamp duty rates are placeholder estimates marked VERIFY.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: [
    {
      label: 'Proposed / Legal Name',
      getValue: (l) => l.identity.reservedName || l.identity.name,
    },
    {
      label: 'Company Type',
      getValue: (l) => (l.identity.type === 'Pvt' ? 'Private Limited' : 'Public Limited'),
    },
    {
      label: 'State / ROC Jurisdiction',
      getValue: (l) => l.identity.state,
    },
    {
      label: 'Part A Reservation Expiry',
      getValue: (l) => l.identity.nameReservationExpiry || 'Not recorded',
    },
  ],
  dueDateRule: {
    summary: 'Within 20 days of SPICe+ Part A name reservation approval',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'Name Reservation Date (Part A)',
    compute: (ledger, values) => {
      const baseDate =
        (typeof values?.reservationDate === 'string' && values.reservationDate) ||
        ledger.identity.nameReservationDate ||
        ledger.identity.incorporationDate ||
        ledger.referenceDate;
      const explicitExpiry =
        ledger.identity.nameReservationExpiry && !values?.reservationDate
          ? ledger.identity.nameReservationExpiry
          : addDaysIso(baseDate, 20);
      return {
        dueDate: explicitExpiry,
        label: '20 days from Part A approval',
        daysWindow: 20,
        source: 'RULE',
        note: 'If Part B is not submitted before expiry, a fresh name reservation is required.',
      };
    },
  },
  sections: [
    {
      id: 'sec-spice-structure',
      title: 'Part A · Reservation & Structure',
      description: 'Verify approved name reservation details and proposed entity classification.',
      fields: [
        {
          key: 'proposedName',
          label: 'Approved Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.reservedName || l.identity.name,
          placeholder: 'e.g., Aarav Technologies Private Limited',
          helpText: 'Must match the SPICe+ Part A approval letter character-for-character.',
        },
        {
          key: 'reservationDate',
          label: 'SPICe+ Part A Approval Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.nameReservationDate || l.referenceDate,
          helpText: 'Triggers the 20-day Part B filing window.',
        },
        {
          key: 'companyClass',
          label: 'Class of Company',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Private', label: 'Private Company' },
            { value: 'Public', label: 'Public Company' },
            { value: 'OPC', label: 'One Person Company (OPC)' },
          ],
          ledgerPrefill: (l) => (l.identity.type === 'Pvt' ? 'Private' : 'Public'),
        },
        {
          key: 'mainObjectNic',
          label: 'Main Business Activity Summary',
          type: 'textarea',
          required: true,
          ledgerPrefill: (l) => l.identity.businessActivity || l.constitution.moa.objectsClause,
          helpText: 'Must align with the Objects Clause in linked e-MOA (INC-33).',
        },
      ],
    },
    {
      id: 'sec-spice-capital',
      title: 'Part B · Capital & Subscribers',
      description: 'Ensure authorised capital covers subscribed capital and minimum subscriber counts are met.',
      fields: [
        {
          key: 'authorizedCapital',
          label: 'Authorised Share Capital (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.constitution.authorizedCapital || 1000000,
        },
        {
          key: 'subscribedCapital',
          label: 'Subscribed / Paid-up Capital (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 100000,
        },
        {
          key: 'subscriberCount',
          label: 'Number of Subscribers',
          type: 'number',
          required: true,
          min: 1,
          ledgerPrefill: (l) => Math.max(l.constitution.moa.subscriberCount || 2, 1),
          helpText: 'Minimum: 2 for Private, 7 for Public, 1 for OPC.',
        },
        {
          key: 'firstDirectorsCount',
          label: 'Number of First Directors',
          type: 'number',
          required: true,
          min: 1,
          ledgerPrefill: (l) => Math.max(l.directors.length || 2, 1),
          helpText: 'Minimum: 2 for Private, 3 for Public, 1 for OPC.',
        },
        {
          key: 'computedPartBDueDate',
          label: 'Computed Part B Filing Deadline',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) => {
            const d =
              typeof values.reservationDate === 'string' && values.reservationDate
                ? values.reservationDate
                : ledger.identity.nameReservationDate || ledger.referenceDate;
            return addDaysIso(d, 20);
          },
          helpText: '20 days from Part A name approval.',
        },
        {
          key: 'registeredOfficeConfirmed',
          label: 'I confirm registered office address matches proof and INC-33.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-spice-moa-aoa',
      label: 'Linked e-MOA (INC-33) & e-AOA (INC-34)',
      description: 'Drafted Memorandum and Articles of Association from the Constitution Ledger.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'e-MOA (INC-33) & e-AOA (INC-34) Draft Bundle',
    },
    {
      id: 'att-spice-dir2-inc9',
      label: 'DIR-2 Consents & INC-9 Declarations',
      description: 'Signed director consents and subscriber declarations from the Directors Ledger.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DIR-2 & INC-9 Signed Declarations',
    },
    {
      id: 'att-spice-office-proof',
      label: 'Registered Office Address Proof',
      description: 'Lease/NOC + utility bill (≤ 2 months old) linked to Identity record.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Registered Office Utility Bill & NOC',
    },
  ],
  validators: [
    {
      id: 'spice-capital-cover',
      description: 'Subscribed capital cannot exceed authorised capital.',
      severity: 'error',
      check: (values) => {
        const auth = Number(values.authorizedCapital ?? 0);
        const sub = Number(values.subscribedCapital ?? 0);
        if (auth > 0 && sub > auth) {
          return {
            ruleId: 'spice-capital-cover',
            severity: 'error',
            fieldKey: 'subscribedCapital',
            message: 'Subscribed capital exceeds authorised share capital.',
          };
        }
        return null;
      },
    },
    {
      id: 'spice-subscriber-min',
      description: 'Subscriber count must meet Sec. 3 statutory minimum.',
      severity: 'error',
      check: (values) => {
        const cls = String(values.companyClass ?? 'Private');
        const subs = Number(values.subscriberCount ?? 0);
        const minReq = cls === 'Public' ? 7 : cls === 'OPC' ? 1 : 2;
        if (subs < minReq) {
          return {
            ruleId: 'spice-subscriber-min',
            severity: 'error',
            fieldKey: 'subscriberCount',
            message: `${cls} company requires at least ${minReq} subscriber(s) under Sec. 3.`,
          };
        }
        return null;
      },
    },
    {
      id: 'spice-director-min',
      description: 'First director count must meet Sec. 149(1) minimum.',
      severity: 'error',
      check: (values) => {
        const cls = String(values.companyClass ?? 'Private');
        const dirs = Number(values.firstDirectorsCount ?? 0);
        const minReq = cls === 'Public' ? 3 : cls === 'OPC' ? 1 : 2;
        if (dirs < minReq) {
          return {
            ruleId: 'spice-director-min',
            severity: 'error',
            fieldKey: 'firstDirectorsCount',
            message: `${cls} company requires at least ${minReq} first director(s) under Sec. 149(1).`,
          };
        }
        return null;
      },
    },
    {
      id: 'spice-office-checkbox',
      description: 'Registered office address confirmation must be checked.',
      severity: 'warning',
      check: (values) => {
        if (!values.registeredOfficeConfirmed) {
          return {
            ruleId: 'spice-office-checkbox',
            severity: 'warning',
            fieldKey: 'registeredOfficeConfirmed',
            message: 'Confirm that registered office proof matches INC-33 before submission.',
          };
        }
        return null;
      },
    },
  ],
  guide: FORM_GUIDES_BY_ID['spice-part-b'],
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? 'Fee Pending (VERIFY)' : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote:
        'Placeholder only — State stamp duty and MCA registration fee depend on authorised capital and State (VERIFY).',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Incorporation filing (Part B) for ${String(values.proposedName || 'Company')} — ${String(values.companyClass || 'Private')}`,
};
