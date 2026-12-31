import type { FormSchema } from '../../../types/filing/formSchema';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const CIN_PATTERN = '^(?:[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9A-Z]{5}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6})$';
const CIN_MSG = 'Enter a 20-char dummy CIN (e.g., U72900MH2021PTC0DEMO). Real CINs have 21 chars — shortened by 1 digit for privacy.';

export const caa10aSchema: FormSchema = {
  formId: 'caa-10a',
  formCode: 'CAA-10A',
  title: 'Auditor Certificate — Unlisted Companies Fast-Track Merger Debt Cap (≤ ₹200 Cr)',
  category: 'Mergers & Reduction',
  section: 'Sec. 233 & Rule 25(1A)',
  rulesRef: 'Rule 25(1A), Companies (CAA) Rules, 2016 (G.S.R. 603(E), eff. 4 Sep 2025)',
  effectiveFrom: '2025-09-04',
  status: 'VERIFIED',
  version: 'MCA V3 (2025)',
  sections: [
    {
      id: 'sec-caa10a-entity',
      title: '1. Company & Eligibility Details',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'companyName',
          label: 'Unlisted Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Example Unlisted Pvt Ltd',
        },
        {
          key: 'certificateDate',
          label: 'Date of Auditor Certificate (≤30 days prior to scheme filing)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'aggregateDebtInr',
          label: 'Aggregate Loans, Debentures & Deposits (₹)',
          type: 'amount',
          required: true,
          max: 2_000_000_000,
          helpText: 'Must NOT exceed ₹200 Crore (₹200,00,00,000) under Rule 25(1A).',
        },
        {
          key: 'noDefaultConfirmed',
          label: 'No default in repayment of loans, debentures, or deposits',
          type: 'checkbox',
          required: true,
        },
      ],
    },
    {
      id: 'sec-caa10a-auditor',
      title: '2. Statutory Auditor Certification',
      fields: [
        {
          key: 'auditorFirmName',
          label: 'Statutory Auditor / Firm Name',
          type: 'text',
          required: true,
        },
        {
          key: 'frnOrMembership',
          label: 'ICAI FRN / Membership Number',
          type: 'text',
          required: true,
        },
        {
          key: 'udin',
          label: 'UDIN (18-character ICAI reference)',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-caa10a-debt-schedule',
      label: 'Certified Debt & Zero-Default Schedule',
      description: 'Auditor-certified schedule of aggregate borrowings, debentures & deposits.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: '5 MB',
    },
  ],
  validators: [
    {
      id: 'caa10a-debt-cap',
      description: 'Aggregate borrowings must not exceed ₹200 Crore for Rule 25(1A) eligibility.',
      severity: 'error',
      check: (values) => {
        const debt = Number(values.aggregateDebtInr || 0);
        if (debt > 2_000_000_000) {
          return {
            ruleId: 'caa10a-debt-cap',
            severity: 'error',
            fieldKey: 'aggregateDebtInr',
            message: 'Aggregate debt exceeds ₹200 Crore — ineligible for Rule 25(1A) fast-track merger u/s 233.',
          };
        }
        return null;
      },
    },
  ],
  dueDateRule: makeWindowDueDateRule({
    summary: 'Certified ≤30 days prior to filing CAA-11 fast-track scheme with RD (G.S.R. 603(E)).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Auditor Certificate Date',
    dateFieldKey: 'certificateDate',
  }),
  guide: makeGuide({
    formId: 'caa-10a',
    code: 'CAA-10A',
    legalBasis: 'Sec. 233, Companies Act, 2013 & Rule 25(1A), Companies (CAA) Rules, 2016 (G.S.R. 603(E), eff. 4 Sep 2025).',
    whenRequired: 'Mandatory auditor certificate when two or more unlisted companies (other than Sec. 8) with aggregate debt ≤₹200 Cr and zero default opt for fast-track merger u/s 233.',
    dueDate: 'Issued ≤30 days before filing CAA-11 with Regional Director (CAA-11 window is 15 days post meeting).',
    feesNote: 'Filed as attachment to Form CAA-11 / notice pack; no separate MCA portal fee.',
    attachments: ['Certified Debt Schedule', 'Audited Balance Sheet Extract', 'UDIN Confirmation'],
    steps: [
      'Confirm both merging entities are unlisted companies (not Sec. 8).',
      'Verify aggregate loans, debentures & deposits do not exceed ₹200 Cr and zero default exists.',
      'Obtain statutory auditor certificate in Form CAA-10A with valid UDIN.',
      'Attach alongside CAA-10 Declaration of Solvency and file CAA-11 within 15 days of meeting.',
    ],
    errors: [
      {
        error: 'Debt exceeds ₹200 Cr cap',
        cause: 'Combined debentures/deposits pushed borrowing above ₹200 Cr.',
        fix: 'Route merger via NCLT Sec. 230–232 instead of Sec. 233 fast-track.',
      },
    ],
    examAngle: 'Added by G.S.R. 603(E) (eff. 4 Sep 2025) alongside the 7→15 day CAA-11 relaxation and CAA-16 foreign holding–WOS fast-track route.',
    effectiveFrom: '2025-09-04',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('Attachment to Form CAA-11 — confirm current RD filing fee slab on MCA V3.'),
  companyDetailFields: stdCompanyDetails(),
  filingPurpose: (v) =>
    `CAA-10A Auditor Certificate (Rule 25(1A) ≤₹200 Cr debt) | Debt: ₹${Number(v.aggregateDebtInr || 0).toLocaleString('en-IN')}`,
  defaultLinkedAssignment: 'ca-final-ch15',
};

export const stk3aSchema: FormSchema = {
  formId: 'stk-3a',
  formCode: 'STK-3A',
  title: 'Indemnity Bond by Government Company / Ministry for Strike-Off',
  category: 'Other',
  section: 'Sec. 248(2) & Rule 4(3A)',
  rulesRef: 'Rule 4(3A), Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016 (G.S.R. 940(E))',
  effectiveFrom: '2026-01-01',
  status: 'VERIFIED',
  version: 'MCA V3 (2026)',
  sections: [
    {
      id: 'sec-stk3a-entity',
      title: '1. Government Company Details',
      fields: [
        {
          key: 'cin',
          label: 'Government Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'companyName',
          label: 'Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Example Government Co Ltd',
        },
        {
          key: 'ministryOrDept',
          label: 'Administrative Ministry / State Department',
          type: 'text',
          required: true,
        },
        {
          key: 'authorisedSignatoryName',
          label: 'Authorised Officer Name & Designation (Not below Joint Secretary / equivalent)',
          type: 'text',
          required: true,
        },
        {
          key: 'bondDate',
          label: 'Date of Execution of STK-3A Indemnity Bond',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'indemnityAccepted',
          label: 'Ministry / Department agrees to meet all lawful future liabilities post strike-off',
          type: 'checkbox',
          required: true,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-stk3a-bond',
      label: 'Signed STK-3A Government Indemnity Bond',
      description: 'Executed indemnity bond from authorised officer of administrative Ministry/Department.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: '5 MB',
    },
  ],
  validators: [
    {
      id: 'stk3a-indemnity-check',
      description: 'Indemnity undertaking must be confirmed for Government Company strike-off.',
      severity: 'error',
      check: (values) =>
        values.indemnityAccepted
          ? null
          : {
              ruleId: 'stk3a-indemnity-check',
              severity: 'error',
              fieldKey: 'indemnityAccepted',
              message: 'Confirm the Ministry/Department indemnity undertaking under Form STK-3A.',
            },
    },
  ],
  dueDateRule: makeWindowDueDateRule({
    summary: 'Attached with Form STK-2 voluntary strike-off filed with C-PACE (CA statement ≤30 days old).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'STK-3A Execution Date',
    dateFieldKey: 'bondDate',
  }),
  guide: makeGuide({
    formId: 'stk-3a',
    code: 'STK-3A',
    legalBasis: 'Sec. 248(2), Companies Act, 2013 & Removal of Names Amendment Rules (G.S.R. 940(E)).',
    whenRequired: 'Alternative to Form STK-3 when a Government Company (including its subsidiary) applies for voluntary strike-off via Form STK-2.',
    dueDate: 'Executed and attached simultaneously with Form STK-2.',
    feesNote: 'No separate fee for STK-3A; attached to STK-2 (standard ₹10,000 fee).',
    attachments: ['Executed STK-3A Indemnity Bond', 'Ministry Approval Letter'],
    steps: [
      'Confirm entity qualifies as a Government Company / wholly-owned subsidiary.',
      'Obtain authorisation from the administrative Ministry / State Department.',
      'Execute Form STK-3A indemnity bond (replaces individual director Form STK-3).',
      'Attach STK-3A, STK-4, and STK-8 (≤30 days old) with Form STK-2 to C-PACE.',
    ],
    errors: [
      {
        error: 'Wrong indemnity form attached',
        cause: 'Private-company director bond STK-3 uploaded for a Government Company.',
        fix: 'Use Form STK-3A executed by the authorised Government officer (G.S.R. 940(E)).',
      },
    ],
    examAngle: 'Distinguish Form STK-3 (director indemnity for non-Govt companies) from Form STK-3A (Ministry/Govt indemnity introduced by G.S.R. 940(E)).',
    effectiveFrom: '2026-01-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('Attachment to Form STK-2 — confirm C-PACE filing fee slab on MCA V3.'),
  companyDetailFields: stdCompanyDetails(),
  filingPurpose: (v) =>
    `STK-3A Government Co. Indemnity Bond | Ministry: ${String(v.ministryOrDept || 'N/A')}`,
  defaultLinkedAssignment: 'ca-final-ch18',
};

export const CA_FINAL_2026_AMENDMENT_SCHEMAS: Record<string, FormSchema> = {
  'caa-10a': caa10aSchema,
  'stk-3a': stk3aSchema,
};
