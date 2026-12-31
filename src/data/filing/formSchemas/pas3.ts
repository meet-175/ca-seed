import type { FormSchema } from '../../../types/filing/formSchema';
import { FORM_GUIDES_BY_ID } from '../formGuides';
import { addDaysIso, diffDaysIso } from '../utils';

export const pas3Schema: FormSchema = {
  formId: 'pas-3',
  formCode: 'PAS-3',
  title: 'Return of Allotment of Securities',
  category: 'Share Capital',
  section: 'Sec. 39(4) / Sec. 42(8)',
  rulesRef: 'Rule 12, Companies (Prospectus & Allotment of Securities) Rules, 2014',
  effectiveFrom: '2018-08-07',
  status: 'VERIFIED',
  verifyNote:
    'Fee slab depends on authorised capital and delay days (marked VERIFY).',
  version: 'V3.1',
  defaultLinkedAssignment: 'd2-a2',
  clearsFlagTypes: ['private_placement_pas3_late', 'form_due_notification'],
  companyDetailFields: [
    {
      label: 'Authorised Capital',
      getValue: (l) => `₹${Math.round(l.constitution.authorizedCapital).toLocaleString('en-IN')}`,
    },
    {
      label: 'Current Paid-up Capital',
      getValue: (l) => `₹${Math.round(l.constitution.paidUpCapital).toLocaleString('en-IN')}`,
    },
    {
      label: 'Securities Premium Balance',
      getValue: (l) => `₹${Math.round(l.capital.premiumAccount).toLocaleString('en-IN')}`,
    },
    {
      label: 'Latest Offer Type',
      getValue: (l) => {
        const last = l.capital.offers?.[l.capital.offers.length - 1];
        return last ? last.type.replace(/_/g, ' ') : 'None recorded';
      },
    },
  ],
  dueDateRule: {
    summary: '15 days from allotment (Private Placement Sec. 42) or 30 days (Other allotments Sec. 39(4))',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Allotment',
    compute: (ledger, values) => {
      const offer = ledger.capital.offers?.[ledger.capital.offers.length - 1];
      const allotmentType =
        (typeof values?.allotmentType === 'string' && values.allotmentType) ||
        (offer?.type === 'private_placement' ? 'private_placement' : 'public_or_other');
      const eventDate =
        (typeof values?.allotmentDate === 'string' && values.allotmentDate) ||
        offer?.allotmentDate ||
        ledger.referenceDate;
      const daysWindow = allotmentType === 'private_placement' ? 15 : 30;
      return {
        dueDate: addDaysIso(eventDate, daysWindow),
        label:
          daysWindow === 15
            ? '15 days (Sec. 42(8) Private Placement)'
            : '30 days (Sec. 39(4) / Rule 12)',
        daysWindow,
        source: 'ACT',
        note:
          daysWindow === 15
            ? 'Private placement proceeds cannot be utilised before PAS-3 is filed.'
            : 'General allotment return under Rule 12 of PAS Rules.',
      };
    },
  },
  sections: [
    {
      id: 'sec-pas3-allotment',
      title: 'Part A · Allotment Basis & Statutory Window',
      description: 'Select the allotment route accurately — Private Placement carries a stricter 15-day deadline.',
      fields: [
        {
          key: 'allotmentType',
          label: 'Mode of Allotment',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'private_placement', label: 'Private Placement (Sec. 42 — 15 days)' },
            { value: 'rights_issue', label: 'Rights Issue (Sec. 62(1)(a) — 30 days)' },
            { value: 'public_offer', label: 'Public Offer (Sec. 39(4) — 30 days)' },
            { value: 'bonus_issue', label: 'Bonus Issue (Sec. 63 — 30 days)' },
            { value: 'preferential', label: 'Preferential Allotment (Sec. 62(1)(c) — 30 days)' },
          ],
          ledgerPrefill: (l) => {
            const last = l.capital.offers?.[l.capital.offers.length - 1];
            if (last?.type === 'private_placement') return 'private_placement';
            if (last?.type === 'rights') return 'rights_issue';
            if (last?.type === 'bonus') return 'bonus_issue';
            return 'public_offer';
          },
        },
        {
          key: 'allotmentDate',
          label: 'Date of Allotment',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => {
            const last = l.capital.offers?.[l.capital.offers.length - 1];
            return last?.allotmentDate || l.referenceDate;
          },
        },
        {
          key: 'resolutionDate',
          label: 'Board / Shareholders Resolution Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => {
            const last = l.capital.offers?.[l.capital.offers.length - 1];
            return last?.srDate || l.referenceDate;
          },
          helpText: 'Must be on or before the date of allotment.',
        },
        {
          key: 'computedDueDate',
          label: 'Computed Statutory Due Date',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) => {
            const allotmentDate =
              typeof values.allotmentDate === 'string' && values.allotmentDate
                ? values.allotmentDate
                : ledger.referenceDate;
            const days = values.allotmentType === 'private_placement' ? 15 : 30;
            return addDaysIso(allotmentDate, days);
          },
          helpText: 'Auto-calculated: +15 days for Sec. 42, +30 days otherwise.',
        },
      ],
    },
    {
      id: 'sec-pas3-securities',
      title: 'Part B · Securities & Consideration Details',
      description: 'Verify share count, nominal value, premium, and receipt of funds.',
      fields: [
        {
          key: 'securityClass',
          label: 'Class of Securities',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Equity Shares', label: 'Equity Shares' },
            { value: 'Preference Shares', label: 'Preference Shares' },
            { value: 'Debentures', label: 'Debentures' },
          ],
          defaultValue: 'Equity Shares',
        },
        {
          key: 'sharesAllotted',
          label: 'Number of Securities Allotted',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 10000,
        },
        {
          key: 'faceValue',
          label: 'Nominal Value per Security (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.capital.shares[0]?.faceValue || 10,
        },
        {
          key: 'premiumPerShare',
          label: 'Premium per Security (₹)',
          type: 'amount',
          required: false,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'totalConsideration',
          label: 'Total Amount Received (₹)',
          type: 'computed',
          readOnly: true,
          compute: (values) => {
            const qty = Number(values.sharesAllotted ?? 0);
            const fv = Number(values.faceValue ?? 0);
            const prem = Number(values.premiumPerShare ?? 0);
            return Math.max(0, qty * (fv + prem));
          },
        },
        {
          key: 'considerationType',
          label: 'Consideration Type',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'cash', label: 'Cash (Banking Channel)' },
            { value: 'other_than_cash', label: 'Other than Cash (Contract Required)' },
          ],
          defaultValue: 'cash',
        },
        {
          key: 'separateBankConfirmed',
          label: 'Application money kept in separate scheduled bank account until allotment/PAS-3.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-pas3-allottees',
      label: 'List of Allottees Schedule',
      description: 'Names, addresses, occupation, securities allotted, and amount paid.',
      required: true,
      ledgerSource: 'capital',
      acceptedFormats: ['PDF', 'XLSX'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'List of Allottees — Capital Register Extract',
    },
    {
      id: 'att-pas3-resolution',
      label: 'Certified Copy of Allotment Resolution',
      description: 'Board resolution (and SR if Sec. 42 / preferential) authorising allotment.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Board / Special Resolution Extract',
    },
    {
      id: 'att-pas3-contract',
      label: 'Valuation Report / Written Contract (if non-cash or Sec. 42)',
      description: 'Required when consideration is other than cash or for Sec. 42 / preferential issues.',
      required: false,
      requiredWhen: (values) =>
        values.considerationType === 'other_than_cash' ||
        values.allotmentType === 'private_placement' ||
        values.allotmentType === 'preferential',
      ledgerSource: 'contracts',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Registered Valuer Report / Allotment Contract',
    },
  ],
  validators: [
    {
      id: 'pas3-res-before-allotment',
      description: 'Resolution date cannot be after allotment date.',
      severity: 'error',
      check: (values) => {
        const resDate = String(values.resolutionDate ?? '');
        const allDate = String(values.allotmentDate ?? '');
        if (resDate && allDate && diffDaysIso(resDate, allDate) < 0) {
          return {
            ruleId: 'pas3-res-before-allotment',
            severity: 'error',
            fieldKey: 'resolutionDate',
            message: 'Resolution date must be on or before the date of allotment.',
          };
        }
        return null;
      },
    },
    {
      id: 'pas3-authorized-cap-check',
      description: 'Allotted nominal value plus paid-up capital should not exceed authorised capital.',
      severity: 'error',
      check: (values, _att, ledger) => {
        if (values.securityClass === 'Debentures') return null;
        const addedNominal =
          Number(values.sharesAllotted ?? 0) * Number(values.faceValue ?? 0);
        const projected = (ledger.constitution.paidUpCapital ?? 0) + addedNominal;
        const auth = ledger.constitution.authorizedCapital ?? 0;
        if (auth > 0 && projected > auth) {
          return {
            ruleId: 'pas3-authorized-cap-check',
            severity: 'error',
            fieldKey: 'sharesAllotted',
            message: `Post-allotment nominal capital (₹${projected.toLocaleString('en-IN')}) exceeds authorised capital (₹${auth.toLocaleString('en-IN')}). File SH-7 first.`,
          };
        }
        return null;
      },
    },
    {
      id: 'pas3-sep-bank-check',
      description: 'Confirm separate bank account compliance for cash allotments.',
      severity: 'warning',
      check: (values) => {
        if (values.considerationType === 'cash' && !values.separateBankConfirmed) {
          return {
            ruleId: 'pas3-sep-bank-check',
            severity: 'warning',
            fieldKey: 'separateBankConfirmed',
            message:
              'Confirm application monies were kept in a separate scheduled bank account (Sec. 40(3) / Sec. 42(6)).',
          };
        }
        return null;
      },
    },
  ],
  guide: FORM_GUIDES_BY_ID['pas-3'],
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel:
        delayed > 0
          ? `Additional Fee Applicable (${delayed}d late — VERIFY)`
          : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote:
        'Placeholder only — ROC normal & additional late-filing fees depend on authorised capital slab and delay days (VERIFY).',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Return of Allotment (${String(values.allotmentType || 'allotment').replace(/_/g, ' ')}) — ${Number(values.sharesAllotted ?? 0).toLocaleString('en-IN')} ${String(values.securityClass || 'securities')}`,
};
