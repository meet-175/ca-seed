import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const inc27Schema: FormSchema = {
  formId: 'inc-27',
  formCode: 'INC-27',
  title:
    'Application for Conversion of a Public Company into a Private Company or a Private Company into a Public Company',
  category: 'Incorporation',
  section: 'Sec. 14(1)',
  rulesRef: 'Rule 33, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFY',
  verifyNote:
    'VERIFY — Rule 33 filing timing (15 days from Special Resolution per MCA practice) and MCA V3 INC-27 form version/fees must be confirmed against current rules.',
  version: 'V3.1',
  defaultLinkedAssignment: 'sec14-conversion',
  clearsFlagTypes: ['inc27_not_filed', 'form_due_notification'],
  companyDetailFields: [
    { label: 'CIN', getValue: (l) => l.identity.cin || 'Pending' },
    { label: 'Current Company Name', getValue: (l) => l.identity.name },
    { label: 'Current Company Type', getValue: (l) => l.identity.type },
  ],
  dueDateRule: {
    summary: 'SR_DATE + 15 days (Rule 33 filing timing — VERIFY).',
    daysFromEvent: 15,
    source: 'RULE',
    eventLabel: 'Date of Special Resolution',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(
        String(values?.srDate || ledger.identity.conversionDate || ledger.referenceDate),
        15
      ),
      label: '15 days from Special Resolution (Rule 33 — VERIFY)',
      daysWindow: 15,
      source: 'RULE',
      note: 'VERIFY against current Rule 33, Companies (Incorporation) Rules, 2014.',
    }),
  },
  sections: [
    {
      id: 'sec-inc27-company',
      title: 'Section 1 · Company Details (Auto from Ledger)',
      description: 'Existing entity particulars pulled automatically from the live company ledger.',
      fields: [
        {
          key: 'cin',
          label: 'Corporate Identity Number (CIN)',
          type: 'text',
          required: true,
          readOnly: true,
          ledgerPrefill: (l) => l.identity.cin,
        },
        {
          key: 'currentName',
          label: 'Current Company Name',
          type: 'text',
          required: true,
          readOnly: true,
          ledgerPrefill: (l) => l.identity.name,
        },
        {
          key: 'currentType',
          label: 'Current Company Type',
          type: 'text',
          required: true,
          readOnly: true,
          ledgerPrefill: (l) =>
            l.identity.conversionDate ? 'Pvt' : l.identity.type,
        },
      ],
    },
    {
      id: 'sec-inc27-event',
      title: 'Section 2 · Conversion Event Details',
      description:
        'Enter target entity type, Special Resolution and Board Resolution dates, new name (if applicable), and MOA/AOA alteration summaries.',
      fields: [
        {
          key: 'targetType',
          label: 'Target Company Type',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Public', label: 'Public Company' },
            { value: 'Pvt', label: 'Private Company' },
          ],
          defaultValue: 'Public',
          ledgerPrefill: (l) =>
            l.identity.conversionDate
              ? 'Public'
              : l.identity.type === 'Pvt'
                ? 'Public'
                : 'Pvt',
        },
        {
          key: 'srDate',
          label: 'Date of Special Resolution (Sec. 14(1))',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.conversionDate || l.referenceDate,
        },
        {
          key: 'boardResolutionDate',
          label: 'Date of Board Resolution Recommending Conversion',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.conversionDate || l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Filing Date (MCA V3 Submission)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate || l.identity.conversionDate,
        },
        {
          key: 'newName',
          label: 'New Name of Company (if applicable)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) =>
            l.identity.name.replace(/\s+Private\s+Limited$/i, ' Limited'),
        },
        {
          key: 'aoaAlterationSummary',
          label: 'AOA Alteration Summary',
          type: 'textarea',
          required: true,
          placeholder:
            'Confirm deletion of transfer restriction, 200-member limit, and public invitation ban under Sec. 2(68) (for Private → Public).',
          ledgerPrefill: (l) =>
            l.constitution.aoa.removedPrivateRestrictions?.join('; ') ||
            'Removed share transfer restriction (Sec. 2(68)(i)), 200-member limit (Sec. 2(68)(ii)), and public invitation ban (Sec. 2(68)(iii)).',
        },
        {
          key: 'moaAlterationSummary',
          label: 'MOA Alteration Summary',
          type: 'textarea',
          required: true,
          placeholder: 'Name clause updated from Private Limited to Limited (or vice versa).',
          ledgerPrefill: (l) =>
            `Name clause altered to "${l.identity.name.replace(/\s+Private\s+Limited$/i, ' Limited')}".`,
        },
        {
          key: 'computedDue',
          label: 'Computed 15-Day Due Date (Rule 33 — VERIFY)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(
              String(values.srDate || ledger.identity.conversionDate || ledger.referenceDate),
              15
            ),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-inc27-sr',
      label: 'Certified True Copy of Special Resolution',
      description: 'Signed Special Resolution passed at the General Meeting approving conversion under Sec. 14(1).',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC27_Certified_SR_Sec14.pdf',
    },
    {
      id: 'att-inc27-br',
      label: 'Board Resolution Recommending Conversion',
      description: 'Certified extract of the Board resolution recommending conversion and convening the GM.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC27_Board_Resolution_Conversion.pdf',
    },
    {
      id: 'att-inc27-aoa',
      label: 'Altered Articles of Association (AOA)',
      description:
        'Altered AOA removing all three Sec. 2(68) restrictions (for Private → Public) or inserting them (for Public → Private).',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC27_Altered_AOA.pdf',
    },
    {
      id: 'att-inc27-moa',
      label: 'Altered Memorandum of Association (MOA)',
      description: 'Altered MOA reflecting the updated company name clause (Private Limited ↔ Limited).',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC27_Altered_MOA.pdf',
    },
  ],
  validators: [
    {
      id: 'inc27-type-change',
      description: 'Target company type must differ from current company type.',
      severity: 'error',
      check: (values) => {
        const curr = String(values.currentType || '').trim();
        const target = String(values.targetType || '').trim();
        if (curr && target && curr === target) {
          return {
            ruleId: 'inc27-type-change',
            severity: 'error',
            fieldKey: 'targetType',
            message: 'Target company type must differ from current company type.',
          };
        }
        return null;
      },
    },
    {
      id: 'inc27-sr-date-order',
      description: 'Special Resolution date must be on or before the filing date.',
      severity: 'error',
      check: (values) => {
        const srDate = String(values.srDate || '').trim();
        const filingDate = String(values.filingDate || '').trim();
        if (srDate && filingDate && diffDaysIso(srDate, filingDate) < 0) {
          return {
            ruleId: 'inc27-sr-date-order',
            severity: 'error',
            fieldKey: 'srDate',
            message: 'Special Resolution date cannot be later than the filing date.',
          };
        }
        return null;
      },
    },
    {
      id: 'inc27-aoa-sec268',
      description:
        'For Private → Public conversion, altered AOA must confirm removal of all three Sec. 2(68) restrictions.',
      severity: 'error',
      check: (values) => {
        if (values.currentType !== 'Pvt' || values.targetType !== 'Public') {
          return null;
        }
        const text = String(values.aoaAlterationSummary || '').toLowerCase();
        const hasTransfer = text.includes('transfer');
        const hasMemberLimit = text.includes('200') || text.includes('member');
        const hasInvitationBan =
          text.includes('invitation') || text.includes('public') || text.includes('prohibit');
        if (!(hasTransfer && hasMemberLimit && hasInvitationBan)) {
          return {
            ruleId: 'inc27-aoa-sec268',
            severity: 'error',
            fieldKey: 'aoaAlterationSummary',
            message:
              'Altered AOA summary must confirm removal of all three Sec. 2(68) restrictions: transfer restriction, 200-member limit, and public invitation ban.',
          };
        }
        return null;
      },
    },
  ],
  guide: {
    formId: 'inc-27',
    legalBasis: 'Sec. 14(1) + Rule 33, Companies (Incorporation) Rules, 2014.',
    whenRequired:
      'Conversion of a private company into a public company (or vice versa) after passing a Special Resolution altering the AOA.',
    dueDate:
      'Within 15 days from the date of the Special Resolution (Rule 33 — VERIFY timing against current MCA rules).',
    feesNote:
      'VERIFY — Exact MCA V3 normal & additional fee slabs depend on authorised capital and filing delay.',
    attachments: [
      'Certified true copy of Special Resolution',
      'Altered MOA (name change)',
      'Altered AOA (removing Sec. 2(68) restrictions for Private → Public)',
      'Board resolution recommending conversion',
      'Minutes of the General Meeting',
    ],
    mcaV3Steps: [
      'Pass Board Resolution recommending conversion and calling the General Meeting.',
      'Pass Special Resolution u/s 14(1) altering the AOA (and file Form MGT-14 u/s 117(3) within 30 days).',
      'File Form INC-27 on MCA V3 with certified SR, Board resolution, altered MOA/AOA, and GM minutes.',
      'ROC examines the application and attachments for statutory compliance.',
      'Upon ROC approval, download the fresh Certificate of Incorporation with the new CIN (PTC → LTD or LTD → PTC).',
    ],
    commonErrors: [
      {
        code: 'INC27-01',
        error: 'Filing after 15 days from the Special Resolution',
        cause: 'Delayed submission past the Rule 33 filing window.',
        fix: 'Submit INC-27 within 15 days of the SR (verify current additional fee / condonation rules).',
      },
      {
        code: 'INC27-02',
        error: 'Attaching the wrong AOA version',
        cause: 'Pre-alteration AOA uploaded or one or more Sec. 2(68) clauses left intact.',
        fix: 'Attach the altered AOA deleting all three Sec. 2(68) restrictions for Private → Public conversion.',
      },
      {
        code: 'INC27-03',
        error: 'Not attaching the certified SR copy',
        cause: 'Notice or draft minutes uploaded instead of certified true copy of the SR.',
        fix: 'Attach the signed certified true copy of the Special Resolution.',
      },
      {
        code: 'INC27-04',
        error: 'CIN mismatch in form',
        cause: 'Entered CIN differs from MCA master record or uses post-conversion CIN prematurely.',
        fix: 'Enter the current active CIN on MCA master; ROC issues the new CIN upon fresh CoI.',
      },
    ],
    examAngle:
      'INC-27 is for conversion; INC-24 is for name change; INC-22 is registered office within city; do not conflate.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verifyNote:
      'VERIFY — Rule 33 15-day timing from SR and MCA V3 INC-27 fee slabs must be confirmed against current MCA/ICAI study material.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel:
        delayed > 0
          ? `Late Fee Applicable (${delayed}d past 15d window — VERIFY)`
          : '₹0–₹2,000 placeholder (VERIFY slab)',
      isPlaceholder: true,
      verifyNote:
        'VERIFY — Exact INC-27 filing and additional fee slabs under Companies (Registration Offices and Fees) Rules, 2014.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Conversion of ${values.currentType || 'Pvt'} company into ${values.targetType || 'Public'} company (Sec. 14(1) / Rule 33)`,
};
