import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export const aoc4Schema: FormSchema = {
  formId: 'aoc-4',
  formCode: 'AOC-4',
  title: 'Filing of Financial Statements and Other Documents with Registrar',
  category: 'Annual',
  section: 'Sec. 137(1)',
  rulesRef: 'Rule 12, Companies (Accounts) Rules, 2014',
  effectiveFrom: '2025-07-14',
  status: 'VERIFY',
  verifyNote:
    'Eff. 14 Jul 2025 (MCA V3): AOC-4 due within 30 days of AGM; AOC-1 and AOC-2 are structured linked e-forms (not just PDF attachments) alongside e-form extracts of the Board’s Report and Auditor’s Report.',
  version: 'V3.2',
  defaultLinkedAssignment: 'd4-a2-accounts-audit',
  clearsFlagTypes: ['aoc4_not_filed', 'form_due_notification'],
  dueDateRule: {
    summary: 'Within 30 days from the conclusion of the AGM (VERIFY).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Annual General Meeting (AGM)',
    compute: (ledger, values) => ({
      dueDate: addDaysIso(String(values?.agmDate || ledger.referenceDate), 30),
      label: '30 days from AGM (VERIFY)',
      daysWindow: 30,
      source: 'ACT',
    }),
  },
  sections: [
    {
      id: 'sec-aoc4-financials',
      title: 'Part A · Audited Financials Summary',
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
          label: 'Date of AGM Adopting Financial Statements',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'hasSubsidiaries',
          label: 'Does company have subsidiaries / associates (requires AOC-4 CFS)?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No — Standalone AOC-4 only' },
            { value: 'yes', label: 'Yes — File AOC-4 CFS separately too' },
          ],
          defaultValue: 'no',
        },
        {
          key: 'turnover',
          label: 'Revenue / Turnover (₹)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.pnl.revenue || 0,
        },
        {
          key: 'netProfit',
          label: 'Profit / (Loss) After Tax (₹)',
          type: 'amount',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.netProfit || 0,
        },
        {
          key: 'paidUpCapital',
          label: 'Paid-up Share Capital (₹)',
          type: 'amount',
          required: true,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 1000000,
        },
        {
          key: 'computedDue',
          label: 'Computed 30-Day Due Date (VERIFY)',
          type: 'computed',
          readOnly: true,
          compute: (values, ledger) =>
            addDaysIso(String(values.agmDate || ledger.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-aoc4-bs',
      label: 'Signed Audited Financial Statements (BS, P&L, Cash Flow, Notes)',
      description: 'Adopted by shareholders at the AGM.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'AOC4_Audited_Financials.pdf',
    },
    {
      id: 'att-aoc4-board-report',
      label: 'Board’s Report & Auditor’s Report (PDF + V3 E-Form Extracts)',
      description: 'Complete Sec. 134 Board’s Report (incl. Jul 2025 POSH/Maternity notes) & signed Auditor’s Report — submitted with structured MCA V3 e-form extracts.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'AOC4_Board_And_Auditor_Report.pdf',
    },
    {
      id: 'att-aoc4-linked-eforms',
      label: 'Linked Structured E-Forms: AOC-1 & AOC-2 (eff. 14 Jul 2025)',
      description: 'Submitted as structured MCA V3 web e-forms (not merely static PDF attachments) wherever subsidiaries/associates or RPTs apply.',
      required: false,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Structured V3 Webform',
      sampleDocumentLabel: 'eAOC1_eAOC2_Linked_Summary.pdf',
    },
  ],
  validators: [
    {
      id: 'aoc4-cfs-reminder',
      description: 'Remind about separate AOC-4 CFS when subsidiaries exist.',
      severity: 'warning',
      check: (values) =>
        values.hasSubsidiaries === 'yes'
          ? {
              ruleId: 'aoc4-cfs-reminder',
              severity: 'warning',
              fieldKey: 'hasSubsidiaries',
              message: 'Subsidiaries/associates declared — ensure Form AOC-4 CFS is also filed separately.',
            }
          : null,
    },
  ],
  guide: {
    formId: 'aoc-4',
    legalBasis: 'Sec. 137(1) read with Rule 12, Companies (Accounts) Rules, 2014.',
    whenRequired: 'Annually after audited financial statements are adopted at the AGM.',
    dueDate: 'Within 30 days from conclusion of AGM (VERIFY).',
    feesNote: '⚑ Verify against current MCA/ICAI — Normal & additional late fees depend on authorised capital.',
    attachments: [
      'Signed Financial Statements',
      'Board’s Report & e-form extract (incl. Rule 8(5) POSH & Maternity eff. 14 Jul 2025)',
      'Auditor’s Report & e-form extract',
      'Linked structured e-form AOC-1 & e-form AOC-2 (not just PDF attachments)',
      'Form CSR-2 (if applicable)',
    ],
    mcaV3Steps: [
      'Adopt audited financials at AGM and reconcile paid-up capital with MGT-7.',
      'Fill AOC-4 (and AOC-4 CFS if subsidiaries exist) with structured e-form extracts of the Board’s Report and Auditor’s Report.',
      'Complete linked structured e-forms AOC-1 and AOC-2 (eff. 14 Jul 2025 — not merely PDF attachments), pay challan, affix DSC, and submit within 30 days.',
    ],
    commonErrors: [
      { code: 'AOC4-01', error: 'Paid-up capital mismatch with MGT-7', cause: 'Outdated share capital master.', fix: 'Reconcile Balance Sheet equity with MGT-7.' },
      { code: 'AOC4-02', error: 'AOC-4 CFS or structured e-AOC-1/e-AOC-2 omitted', cause: 'Uploaded static PDF only or skipped CFS.', fix: 'File AOC-4 CFS and linked structured e-forms AOC-1/AOC-2.' },
    ],
    examAngle: 'Post-AGM trio: ADT-1 (15d), AOC-4 (30d — with structured e-forms AOC-1/AOC-2 & e-form Board’s/Auditor’s Report extracts eff. 14 Jul 2025), MGT-7 (60d).',
    effectiveFrom: '2025-07-14',
    status: 'VERIFY',
    verifyNote: 'Eff. 14 Jul 2025: structured linked e-forms AOC-1/AOC-2 + e-form extracts of Board’s & Auditor’s Reports; 30-day AOC-4 deadline.',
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
  filingPurpose: (values) => `Financial statements (${String(values.fiscalYear || 'FY')})`,
};
