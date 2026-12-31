import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso, isLedgerSmallCompany } from '../utils';

export const mgt7Schema: FormSchema = {
  formId: 'mgt-7',
  formCode: 'MGT-7',
  title: 'Annual Return (Companies Other Than OPC & Small Companies)',
  category: 'Meetings',
  section: 'Sec. 92(1) & (4)',
  rulesRef: 'Rule 11, Companies (Management and Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFY',
  verifyNote:
    '⚑ Verify against current MCA/ICAI — Confirm MGT-7 due date (60 days from AGM) and MGT-7A eligibility for small companies.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a2-accounts-audit',
  clearsFlagTypes: ['mgt7_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 60 days from the conclusion of the AGM (VERIFY).',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of Annual General Meeting (AGM)',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(String(values?.agmDate || ledger.referenceDate), 60),
      label: '60 days from AGM (VERIFY)',
      daysWindow: 60,
      source: 'ACT',
    }),
  },
  sections: [
    {
      id: 'sec-mgt7-core',
      title: 'Part A · AGM & Shareholding Snapshot',
      fields: [
        {
          key: 'fiscalYear',
          label: 'Financial Year',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27',
        },
        {
          key: 'agmDate',
          label: 'Date of AGM',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'paidUpCapital',
          label: 'Paid-up Share Capital (₹)',
          type: 'amount',
          required: true,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 1000000,
        },
        {
          key: 'promoterShareholdingPct',
          label: 'Promoter Shareholding (%)',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          defaultValue: 75,
        },
        {
          key: 'publicShareholdingPct',
          label: 'Non-Promoter / Other Shareholding (%)',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
          defaultValue: 25,
        },
        {
          key: 'totalMeetingsHeld',
          label: 'Total Board / General Meetings Held',
          type: 'number',
          required: true,
          min: 1,
          ledgerPrefill: (l) => Math.max(4, l.meetings.length),
        },
        {
          key: 'computedDue',
          label: 'Computed 60-Day Due Date (VERIFY)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.agmDate || ledger.referenceDate), 60),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mgt7-shareholders',
      label: 'List of Shareholders / Debenture Holders',
      description: 'Complete list reconciled to Register of Members as at FY end.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF', 'XLSX'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MGT7_Shareholders_List.pdf',
    },
    {
      id: 'att-mgt7-pcs',
      label: 'MGT-8 / PCS Certification (where applicable)',
      description: 'Required for listed companies or companies meeting paid-up/turnover thresholds.',
      required: false,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MGT8_PCS_Certificate.pdf',
    },
  ],
  validators: [
    {
      id: 'mgt7-shareholding-100',
      description: 'Promoter + non-promoter shareholding percentages must sum to 100%.',
      severity: 'error',
      check: (values) => {
        const sum = Number(values.promoterShareholdingPct ?? 0) + Number(values.publicShareholdingPct ?? 0);
        if (Math.abs(sum - 100) > 0.01) {
          return {
            ruleId: 'mgt7-shareholding-100',
            severity: 'error',
            fieldKey: 'publicShareholdingPct',
            message: `Shareholding total is ${sum}% — Promoter + Non-Promoter must equal 100%.`,
          };
        }
        return null;
      },
    },
    {
      id: 'mgt7-small-co-note',
      description: 'Warn if small company should use MGT-7A instead.',
      severity: 'warning',
      check: (_values, _att, ledger) =>
        isLedgerSmallCompany(ledger)
          ? {
              ruleId: 'mgt7-small-co-note',
              severity: 'warning',
              message: 'Company meets small-company threshold (VERIFY) — MGT-7A applies instead of MGT-7.',
            }
          : null,
    },
  ],
  guide: {
    formId: 'mgt-7',
    legalBasis: 'Sec. 92(1) & (4) read with Rule 11, Companies (Management and Administration) Rules, 2014.',
    whenRequired: 'Annually after AGM for every company other than OPC and small companies (which use MGT-7A).',
    dueDate: 'Within 60 days from conclusion of AGM (VERIFY).',
    feesNote: '⚑ Verify against current MCA/ICAI — Normal & ₹100/day additional fee slab.',
    attachments: ['List of Shareholders / Debenture Holders', 'MGT-8 Certificate (if applicable)'],
    mcaV3Steps: [
      'Hold AGM and reconcile paid-up capital & shareholding with AOC-4.',
      'Complete MGT-7 sections: NIC codes, capital, meetings, indebtedness, penalties.',
      'Save form, pay challan, affix DSC of Director/Manager/CS (+ PCS if applicable), submit within 60 days (VERIFY).',
    ],
    commonErrors: [
      { code: 'MGT7-01', error: 'Shareholding % does not sum to 100%', cause: 'Rounding discrepancy in cap table.', fix: 'Ensure exact 100% total.' },
      { code: 'MGT7-02', error: 'Wrong form vs MGT-7A', cause: 'Small company / OPC filed MGT-7.', fix: 'Check Sec. 2(85) small company status.' },
    ],
    examAngle: 'Pair with AOC-4 (30 days from AGM) and ADT-1 (15 days from AGM).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFY',
    verifyNote: '⚑ Verify against current MCA/ICAI — 60-day MGT-7 deadline.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
  computeFee: (_values, dueDate, filingDate) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel: delayed > 0 ? `Late Fee (${delayed}d past 60d — VERIFY)` : '₹0 (NIL — VERIFY slab)',
      isPlaceholder: true,
      verifyNote: '⚑ Verify against current MCA/ICAI fee schedule.',
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (values) => `Annual Return (${String(values.fiscalYear || 'FY')})`,
};
