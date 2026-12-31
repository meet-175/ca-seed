import type { FormSchema } from '../../../types/filing/formSchema';
import { FORM_GUIDES_BY_ID } from '../formGuides';
import { addDaysIso, diffDaysIso } from '../utils';

export const chg1Schema: FormSchema = {
  formId: 'chg-1',
  formCode: 'CHG-1',
  title: 'Application for Registration of Creation / Modification of Charge (Other than Debentures)',
  category: 'Charges',
  section: 'Sec. 77 / 78 / 79',
  rulesRef: 'Rule 3, Companies (Registration of Charges) Rules, 2014',
  effectiveFrom: '2018-11-02',
  status: 'VERIFY',
  verifyNote:
    'Post-2019 CHG-1 window is 30 + 30 + 60 days (30 normal + 30 additional fee + further 60 on ad valorem fee = 120 days total max; NOT 300 days).',
  version: 'V3.1',
  defaultLinkedAssignment: 'd3-a3',
  clearsFlagTypes: ['late_charge_filing', 'form_due_notification'],
  companyDetailFields: [
    {
      label: 'Active Charges in Register',
      getValue: (l) => String((l.registers.chargeRecords ?? []).length),
    },
    {
      label: 'Latest Charge Holder',
      getValue: (l) => {
        const list = l.registers.chargeRecords ?? [];
        return list.length > 0 ? list[list.length - 1].chargeHolder : 'None recorded';
      },
    },
    {
      label: 'Company Type',
      getValue: (l) => (l.identity.type === 'Pvt' ? 'Private Limited' : 'Public Limited'),
    },
    {
      label: 'ROC Jurisdiction',
      getValue: (l) => l.identity.state,
    },
  ],
  dueDateRule: {
    summary: '30 + 30 + 60 days (30 normal + 30 additional fee + further 60 ad valorem fee = 120 days total max; NOT 300).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Creation / Modification of Charge',
    condonationDays: 120,
    compute: (ledger, values) => {
      const charge =
        ledger.registers.chargeRecords?.[ledger.registers.chargeRecords.length - 1];
      const eventDate =
        (typeof values?.chargeDate === 'string' && values.chargeDate) ||
        charge?.createdDate ||
        ledger.referenceDate;
      return {
        dueDate: addDaysIso(eventDate, 30),
        label: '30 days normal (30 + 30 + 60 days total window = 120d max)',
        daysWindow: 30,
        source: 'ACT',
        condonationDays: 120,
        condonationNote: `30 + 30 + 60 window: +30d additional fee cutoff ${addDaysIso(eventDate, 60)}; further +60d ad valorem fee cutoff ${addDaysIso(eventDate, 120)}.`,
        note: 'Post-2019 amendment replaced the old 300-day window with 30 + 30 + 60 days.',
      };
    },
  },
  sections: [
    {
      id: 'sec-chg1-event',
      title: 'Part A · Charge Particulars',
      description: 'Use CHG-1 only for non-debenture charges (for debentures use CHG-9).',
      fields: [
        {
          key: 'filingFor',
          label: 'Application Type',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'creation', label: 'Creation of Charge (Sec. 77)' },
            { value: 'modification', label: 'Modification of Charge (Sec. 79)' },
          ],
          defaultValue: 'creation',
        },
        {
          key: 'isDebentureCharge',
          label: 'Does this charge secure a debenture series?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No — Term Loan / Working Capital / Other' },
            { value: 'yes', label: 'Yes — Debenture Trust Deed (Stop: use CHG-9)' },
          ],
          defaultValue: 'no',
        },
        {
          key: 'chargeDate',
          label: 'Date of Instrument / Creation',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => {
            const c = l.registers.chargeRecords?.[l.registers.chargeRecords.length - 1];
            return c?.createdDate || l.referenceDate;
          },
        },
        {
          key: 'computedNormalDue',
          label: 'Normal 30-Day Due Date',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) => {
            const d =
              typeof values.chargeDate === 'string' && values.chargeDate
                ? values.chargeDate
                : ledger.referenceDate;
            return addDaysIso(d, 30);
          },
        },
        {
          key: 'computedCondonationDue',
          label: 'Post-2019 60-Day Additional-Fee Cutoff (30 + 30; +60d ad valorem)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) => {
            const d =
              typeof values.chargeDate === 'string' && values.chargeDate
                ? values.chargeDate
                : ledger.referenceDate;
            return addDaysIso(d, 60);
          },
          helpText: 'Post-2019 window is 30 + 30 + 60 days (120d total max), NOT 300 days.',
        },
      ],
    },
    {
      id: 'sec-chg1-terms',
      title: 'Part B · Lender, Security & Terms',
      description: 'Match the executed sanction letter and hypothecation/mortgage deed.',
      fields: [
        {
          key: 'chargeHolder',
          label: 'Name of Charge Holder (Bank / FI)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => {
            const c = l.registers.chargeRecords?.[l.registers.chargeRecords.length - 1];
            return c?.chargeHolder || 'Deccan Commercial Bank Limited';
          },
        },
        {
          key: 'amountSecured',
          label: 'Maximum Amount Secured (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => {
            const c = l.registers.chargeRecords?.[l.registers.chargeRecords.length - 1];
            return c?.amount || 25000000;
          },
        },
        {
          key: 'chargeType',
          label: 'Type of Charge',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'fixed', label: 'Fixed Charge' },
            { value: 'floating', label: 'Floating Charge' },
            { value: 'both', label: 'Fixed & Floating Charge' },
          ],
          ledgerPrefill: (l) => {
            const c = l.registers.chargeRecords?.[l.registers.chargeRecords.length - 1];
            return c?.type || 'fixed';
          },
        },
        {
          key: 'assetDescription',
          label: 'Short Particulars of Property Charged',
          type: 'textarea',
          required: true,
          ledgerPrefill: (l) => {
            const c = l.registers.chargeRecords?.[l.registers.chargeRecords.length - 1];
            return c?.assetDescription || '';
          },
          placeholder: 'Specify immovable plot/survey number, machinery serials, or book debts.',
        },
        {
          key: 'chargeHolderDscReady',
          label: 'Charge holder (Bank / FI) authorised signatory DSC obtained.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-chg1-instrument',
      label: 'Executed Charge Instrument (Deed / Hypothecation Agreement)',
      description: 'Signed agreement creating or modifying the charge from the Charges Register.',
      required: true,
      ledgerSource: 'charges',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Hypothecation / Mortgage Deed',
    },
    {
      id: 'att-chg1-board-res',
      label: 'Board Resolution Approving Borrowing & Charge (Sec. 179(3))',
      description: 'Certified true copy of the Board Resolution authorising the charge.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Board Resolution Extract (Sec. 179(3))',
    },
  ],
  validators: [
    {
      id: 'chg1-not-debenture',
      description: 'Debenture charges must be filed in CHG-9, not CHG-1.',
      severity: 'error',
      check: (values) => {
        if (values.isDebentureCharge === 'yes') {
          return {
            ruleId: 'chg1-not-debenture',
            severity: 'error',
            fieldKey: 'isDebentureCharge',
            message: 'Charges securing debentures must be filed in Form CHG-9, not CHG-1.',
          };
        }
        return null;
      },
    },
    {
      id: 'chg1-asset-detail',
      description: 'Asset description must be specific (not blank or too brief).',
      severity: 'error',
      check: (values) => {
        const desc = String(values.assetDescription ?? '').trim();
        if (desc.length < 10) {
          return {
            ruleId: 'chg1-asset-detail',
            severity: 'error',
            fieldKey: 'assetDescription',
            message: 'Provide identifiable asset particulars (at least 10 characters).',
          };
        }
        return null;
      },
    },
    {
      id: 'chg1-bank-dsc',
      description: 'Charge holder DSC must be affixed before submission.',
      severity: 'warning',
      check: (values) => {
        if (!values.chargeHolderDscReady) {
          return {
            ruleId: 'chg1-bank-dsc',
            severity: 'warning',
            fieldKey: 'chargeHolderDscReady',
            message: 'Confirm charge holder (Bank/FI) DSC is arranged to avoid portal rejection.',
          };
        }
        return null;
      },
    },
  ],
  guide: FORM_GUIDES_BY_ID['chg-1'],
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    let label = '₹0 (NIL — VERIFY slab)';
    if (delayed > 0 && delayed <= 30) {
      label = `Additional Fee (${delayed}d past normal 30d — VERIFY)`;
    } else if (delayed > 30 && delayed <= 90) {
      label = `Ad Valorem Fee (${delayed + 30}d from creation — VERIFY)`;
    } else if (delayed > 90) {
      label = `Beyond 120d — Fresh Condonation Required (VERIFY)`;
    }
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: label,
      isPlaceholder: true,
      verifyNote:
        'Post-2019 CHG-1 window is 30 + 30 + 60 days (120d total max, not 300d). Verify exact MCA fee slabs.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `${values.filingFor === 'modification' ? 'Modification' : 'Creation'} of ${String(values.chargeType || 'fixed')} charge — ${String(values.chargeHolder || 'Lender')}`,
};
