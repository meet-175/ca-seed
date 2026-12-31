import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const mgt14Schema: FormSchema = {
  formId: 'mgt-14',
  formCode: 'MGT-14',
  title: 'Filing of Resolutions and Agreements to the Registrar',
  category: 'Meetings',
  section: 'Sec. 117(3)',
  rulesRef: 'Rule 24, Companies (Management and Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFY',
  verifyNote:
    '⚑ Verify against current MCA/ICAI — Private company exemption for Sec. 179(3) board resolutions under GSR 464(E) dated 5 June 2015 must be confirmed for current applicability.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd5',
  clearsFlagTypes: ['mgt14_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 30 days of passing the resolution or entering the agreement.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Passing Resolution',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(String(values?.resolutionDate || ledger.referenceDate), 30),
      label: '30 days from passing resolution',
      daysWindow: 30,
      source: 'ACT',
      note: 'Private companies are exempt for Sec. 179(3) board resolutions under GSR 464(E) (VERIFY); SRs still require MGT-14.',
    }),
  },
  sections: [
    {
      id: 'sec-mgt14-res',
      title: 'Part A · Resolution Details & Exemption Check',
      fields: [
        {
          key: 'resolutionType',
          label: 'Type of Resolution',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'special', label: 'Special Resolution (Mandatory for ALL companies)' },
            { value: 'board_179_3', label: 'Board Resolution — Sec. 179(3) (Pvt. Co. exempt — VERIFY)' },
            { value: 'ordinary', label: 'Ordinary Resolution (where filed under Sec. 117)' },
          ],
          defaultValue: 'special',
        },
        {
          key: 'sectionRef',
          label: 'Section Under Which Passed',
          type: 'text',
          required: true,
          defaultValue: 'Sec. 42 / Sec. 180 / Sec. 186',
        },
        {
          key: 'meetingDate',
          label: 'Date of Meeting',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'resolutionDate',
          label: 'Date of Passing Resolution',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'resolutionSummary',
          label: 'Brief Particulars of Resolution',
          type: 'textarea',
          required: true,
          placeholder: 'Summarise resolution passed and statutory authority.',
        },
        {
          key: 'computedDue',
          label: 'Computed 30-Day Due Date',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.resolutionDate || ledger.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mgt14-ctc',
      label: 'Certified True Copy (CTC) of Resolution',
      description: 'Signed CTC of resolution passed at the meeting.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MGT14_CTC_Resolution.pdf',
    },
    {
      id: 'att-mgt14-explanatory',
      label: 'Explanatory Statement (Sec. 102 — for Special Resolution)',
      description: 'Required when filing a Special Resolution passed at a General Meeting.',
      required: false,
      requiredWhen: (values) => values.resolutionType === 'special',
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MGT14_Explanatory_Statement.pdf',
    },
  ],
  validators: [
    {
      id: 'mgt14-private-179-warn',
      description: 'Warn if private company attempts to file MGT-14 for Sec. 179(3) board resolution.',
      severity: 'warning',
      check: (values, _att, ledger) => {
        if (ledger.identity.type === 'Pvt' && values.resolutionType === 'board_179_3') {
          return {
            ruleId: 'mgt14-private-179-warn',
            severity: 'warning',
            fieldKey: 'resolutionType',
            message:
              'Private company is exempt from filing MGT-14 for Sec. 179(3) board resolutions under GSR 464(E) dated 5 June 2015 (VERIFY). Special Resolutions still require MGT-14.',
          };
        }
        return null;
      },
    },
  ],
  guide: {
    formId: 'mgt-14',
    legalBasis: 'Sec. 117(3) read with Rule 24, Companies (Management and Administration) Rules, 2014.',
    whenRequired: 'Special resolutions, certain agreements, and Sec. 179(3) board resolutions (private company exempt under GSR 464(E) — VERIFY).',
    dueDate: 'Within 30 days of passing the resolution.',
    feesNote: '⚑ Verify against current MCA/ICAI — Exact normal & additional late fees depend on authorised capital.',
    attachments: ['Certified True Copy of Resolution', 'Explanatory Statement (Sec. 102, for SR)'],
    mcaV3Steps: [
      'Confirm whether the resolution requires MGT-14 (check Pvt. Co. GSR 464(E) exemption for Sec. 179(3) BRs).',
      'Prepare CTC of resolution and Sec. 102 explanatory statement.',
      'Save MGT-14, pay challan, affix DSC of Director/Manager/CS, submit & track SRN.',
    ],
    commonErrors: [
      { code: 'MGT14-01', error: 'Unnecessary filing for private company Sec. 179(3) BR', cause: 'Ignoring GSR 464(E) exemption.', fix: 'Confirm entity type; only file if non-exempt or SR.' },
      { code: 'MGT14-02', error: 'Missing Sec. 102 explanatory statement', cause: 'SR uploaded without notice annexure.', fix: 'Attach full explanatory statement.' },
    ],
    examAngle: 'Classic trap: GSR 464(E) exempts private companies for Sec. 179(3) board resolutions, NOT for Special Resolutions!',
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verifyNote: '⚑ Verify against current MCA/ICAI — GSR 464(E) exemption scope and fee slabs.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'mca_mgt14',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Late Fee (${delayed}d past 30d — VERIFY)` : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI fee schedule.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) =>
    `Filing of ${String(values.resolutionType || 'special')} resolution (${String(values.sectionRef || 'Sec. 117')})`,
};
