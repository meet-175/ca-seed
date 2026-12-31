import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const dir12Schema: FormSchema = {
  formId: 'dir-12',
  formCode: 'DIR-12',
  title: 'Particulars of Appointment of Directors and KMP and Changes Among Them',
  category: 'Directors',
  section: 'Sec. 170(2)',
  rulesRef: 'Rule 18, Companies (Appointment and Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: '⚑ Verify against current MCA/ICAI — Confirm exact ROC fee slab before live filing.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a3-directors',
  clearsFlagTypes: ['dir12_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 30 days from date of appointment / resignation / change in designation.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Appointment / Cessation / Change',
    compute: (ledger, values) => {
      const eventDate = String(values?.eventDate || ledger.referenceDate);
      return {
        dueDate: addDaysIso(eventDate, 30),
        label: '30 days from appointment / cessation / change',
        daysWindow: 30,
        source: 'ACT',
      };
    },
  },
  sections: [
    {
      id: 'sec-dir12-particulars',
      title: 'Part A · Director / KMP Particulars',
      fields: [
        {
          key: 'actionType',
          label: 'Type of Change',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'appointment', label: 'Appointment' },
            { value: 'cessation', label: 'Cessation / Resignation' },
            { value: 'change_designation', label: 'Change in Designation' },
          ],
          defaultValue: 'appointment',
        },
        {
          key: 'din',
          label: 'DIN / PAN of Director or KMP',
          type: 'text',
          required: true,
          placeholder: 'e.g., 0012345 (fictional)',
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'personName',
          label: 'Full Name (matching DIN / PAN)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Meera Nair',
        },
        {
          key: 'designation',
          label: 'Designation',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Additional Director', label: 'Additional Director' },
            { value: 'Independent Director', label: 'Independent Director' },
            { value: 'Alternate Director', label: 'Alternate Director' },
            { value: 'Managing Director', label: 'Managing Director' },
            { value: 'Director', label: 'Director' },
            { value: 'CFO', label: 'Chief Financial Officer (CFO)' },
            { value: 'CEO', label: 'Chief Executive Officer (CEO)' },
            { value: 'CS', label: 'Company Secretary (CS)' },
          ],
          defaultValue: 'Additional Director',
        },
        {
          key: 'eventDate',
          label: 'Date of Appointment / Cessation / Change',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'meetingDate',
          label: 'Board / General Meeting Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'dir2Obtained',
          label: 'Written consent in Form DIR-2 obtained prior to appointment.',
          type: 'checkbox',
          required: false,
          defaultValue: true,
        },
        {
          key: 'computedDue',
          label: 'Computed 30-Day Due Date',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.eventDate || ledger.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-dir12-res',
      label: 'Certified Copy of Board / Shareholders Resolution',
      description: 'Resolution approving appointment, cessation, or designation change.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DIR12_Board_Resolution.pdf',
    },
    {
      id: 'att-dir12-consent',
      label: 'DIR-2 Consent / Resignation Letter',
      description: 'Signed DIR-2 consent (for appointment) or resignation letter (for cessation).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DIR2_Consent_Letter.pdf',
    },
  ],
  validators: [
    {
      id: 'dir12-consent-required',
      description: 'Appointment requires DIR-2 consent.',
      severity: 'error',
      check: (values) => {
        if (values.actionType === 'appointment' && !values.dir2Obtained) {
          return {
            ruleId: 'dir12-consent-required',
            severity: 'error',
            fieldKey: 'dir2Obtained',
            message: 'Missing DIR-2 consent — written consent is mandatory under Sec. 152(5).',
          };
        }
        return null;
      },
    },
    {
      id: 'dir12-din-length',
      description: 'DIN should be 8 digits.',
      severity: 'warning',
      check: (values) => {
        const din = String(values.din ?? '').trim();
        if (din && !/^\d{8}$/.test(din)) {
          return {
            ruleId: 'dir12-din-length',
            severity: 'warning',
            fieldKey: 'din',
            message: 'DIN must be 8 digits (or enter valid PAN for KMP without DIN).',
          };
        }
        return null;
      },
    },
  ],
  guide: {
    formId: 'dir-12',
    legalBasis: 'Sec. 170(2) read with Rule 18, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired: 'On appointment, cessation, or change in designation of any Director or KMP.',
    dueDate: 'Within 30 days from date of appointment / resignation / change.',
    feesNote: '⚑ Verify against current MCA/ICAI — Fee slab depends on authorised capital and delay days.',
    attachments: ['Board / GM Resolution', 'DIR-2 Consent (appointment) or Resignation Letter', 'DIR-8 Intimation (where applicable)', 'Proof of DIN'],
    mcaV3Steps: [
      'Verify active DIN/PAN and Sec. 164 eligibility (DIR-8).',
      'Pass Board/GM resolution and collect signed DIR-2 consent.',
      'Fill DIR-12 web-form on MCA V3 within 30 days.',
      'Save form, pay challan, affix DSC of authorised Director/Manager/CS/KMP, submit & record SRN.',
    ],
    commonErrors: [
      { code: 'DIR12-01', error: 'Missing DIR-2 consent', cause: 'Appointment filed without signed DIR-2.', fix: 'Attach DIR-2 executed prior to appointment.' },
      { code: 'DIR12-02', error: 'Name / DIN mismatch', cause: 'Entered name disagrees with DIN master.', fix: 'Match legal spelling in DIN database.' },
      { code: 'DIR12-03', error: 'Cessation earlier than appointment', cause: 'Inverted event dates.', fix: 'Verify appointment and cessation dates.' },
    ],
    examAngle: 'Remember Sec. 168(1) allows a resigning director to also file DIR-11 independently (optional/discretionary after 2018 amendment).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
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
    `${String(values.actionType || 'change').replace(/_/g, ' ')} of ${String(values.designation || 'Director')} — ${String(values.personName || '')}`,
};
