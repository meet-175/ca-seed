import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type { FormFeeComputation, FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';
import {
  makeAnnualDueDateRule,
  makeGuide,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const SRN_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|SIM-SRN-[0-9A-Z-]{6,14}|[A-Z][A-Z0-9]{7,11})$';
const SRN_MSG = 'Enter a valid MCA V3 SRN (8–12 uppercase alphanumeric characters).';
const CIN_PATTERN = '^(?:[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9A-Z]{5}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6})$';
const CIN_MSG = 'Enter a 20-char dummy CIN (e.g., U72900MH2021PTC0DEMO). Real CINs have 21 chars — shortened by 1 digit for privacy.';
const IFSC_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)0[0-9]{5}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{4}0[A-Z0-9]{6})$';
const IFSC_MSG = 'Enter a 10-char dummy IFSC (e.g., DEMO012345). Real IFSCs have 11 chars — shortened by 1 digit for privacy.';
const UDYAM_PATTERN = '^(?:DEMO[A-Z0-9_-]{4,20}|UDYAM-[A-Z]{2}-[0-9]{2}-[0-9]{7})$';
const UDYAM_MSG = 'Udyam Registration Number must follow format DEMOUDYAM123458.';

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function calcTableINormalFee(authorisedCapital: number): number {
  if (authorisedCapital < 100000) return 200;
  if (authorisedCapital < 500000) return 300;
  if (authorisedCapital < 2500000) return 400;
  if (authorisedCapital < 10000000) return 500;
  return 600;
}

function calcAdditionalFeeMultiplier(daysDelayed: number): number {
  if (daysDelayed <= 0) return 0;
  if (daysDelayed <= 30) return 2;
  if (daysDelayed <= 60) return 4;
  if (daysDelayed <= 90) return 6;
  if (daysDelayed <= 180) return 10;
  return 12;
}

function makeStandardSlabFee(
  verifyNote: string,
  labelSuffix: string,
  fixedBaseFee?: number
): FormSchema['computeFee'] {
  return (_values, dueDate, filingDate, ledger): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const baseFee =
      fixedBaseFee !== undefined
        ? fixedBaseFee
        : calcTableINormalFee(ledger.constitution.authorizedCapital || 0);
    const additionalFee = delayed > 0 ? baseFee * calcAdditionalFeeMultiplier(delayed) : 0;
    const totalFee = baseFee + additionalFee;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel:
        delayed > 0
          ? `${formatInr(totalFee)} (Base ${formatInr(baseFee)} + Late ${formatInr(additionalFee)}, ${delayed}d late · ${labelSuffix})`
          : `${formatInr(baseFee)} (Normal Fee · ${labelSuffix})`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

function getLatestFiledSrn(ledger: CompanyLedger, codePrefix: string): string {
  const match = [...ledger.filings]
    .reverse()
    .find(
      (f) =>
        f.form.toUpperCase().startsWith(codePrefix.toUpperCase()) &&
        Boolean(f.srn)
    );
  return match?.srn || '';
}

// ============================================================================
// 1. NDH-1 — Return of Statutory Compliances by Nidhi Company (Rule 5(2))
// ============================================================================
const NDH1_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond 90 days from close of first FY (or extended second FY).';

export const ndh1Schema: FormSchema = {
  formId: 'ndh-1',
  formCode: 'NDH-1',
  title: 'Return of Statutory Compliances by Nidhi Company',
  category: 'Annual',
  section: 'Sec. 406 & Rule 5(2)',
  rulesRef: 'Rule 5(2), Nidhi Rules, 2014 (amended 2022)',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: NDH1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch26',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 90 days from the close of the first financial year after incorporation (or extended second FY u/r 5(3)).',
    daysFromEvent: 90,
    source: 'RULE',
    eventLabel: 'Close of Financial Year (31 March)',
    dateFieldKey: 'fyEndDate',
    note: 'Requires PCA / PCS / PCMA certification. Post-2022 amendment mandates NOF ≥ ₹20 lakh.',
  }),
  sections: [
    {
      id: 'ndh1-core',
      title: 'Part A — Nidhi Identity & Statutory Thresholds (Rule 5)',
      fields: [
        {
          key: 'cin',
          label: 'Nidhi Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'fyEndDate',
          label: 'Financial Year End Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'memberCount',
          label: 'Total Members as at FY End (min 200 u/r 5(1)(a))',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 215,
        },
        {
          key: 'netOwnedFundsInr',
          label: 'Net Owned Funds (NOF — min ₹20 Lakh post-2022, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => Math.max(0, l.financials.balanceSheet?.netWorth || 0),
        },
        {
          key: 'totalDepositsInr',
          label: 'Total Deposits Outstanding (Max 20× NOF, INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 15000000,
        },
        {
          key: 'unencumberedTermDepositsInr',
          label: 'Unencumbered Term Deposits (min 10% of Total Deposits, INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 1800000,
        },
      ],
    },
    {
      id: 'ndh1-cert',
      title: 'Part B — Professional Certification & Compliance Gate',
      fields: [
        {
          key: 'certifyingProfessional',
          label: 'Practising Professional Certifying NDH-1',
          type: 'dropdown',
          required: true,
          defaultValue: 'pca',
          options: [
            { value: 'pca', label: 'Practising Chartered Accountant (PCA)' },
            { value: 'pcs', label: 'Practising Company Secretary (PCS)' },
            { value: 'pcma', label: 'Practising Cost Accountant (PCMA)' },
          ],
        },
        {
          key: 'membershipOrCopNo',
          label: 'Membership / COP Number',
          type: 'text',
          required: true,
          placeholder: 'e.g. 123456 / FCS 9876',
        },
        {
          key: 'ndh1RatioComputed',
          label: 'Rule 5 Statutory Ratio & Threshold Dashboard',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const members = Number(v.memberCount || 0);
            const nof = Number(v.netOwnedFundsInr || 0);
            const dep = Number(v.totalDepositsInr || 0);
            const unenc = Number(v.unencumberedTermDepositsInr || 0);
            const ratio = nof > 0 ? (dep / nof).toFixed(1) : '∞';
            const unencPct = dep > 0 ? ((unenc / dep) * 100).toFixed(1) : '100.0';
            const issues: string[] = [];
            if (members < 200) issues.push(`Members ${members}<200`);
            if (nof < 2000000) issues.push(`NOF ${formatInr(nof)}<₹20L`);
            if (nof > 0 && dep / nof > 20) issues.push(`Ratio 1:${ratio}>1:20`);
            if (dep > 0 && (unenc / dep) * 100 < 10) issues.push(`UTD ${unencPct}%<10%`);
            return issues.length > 0
              ? `NON-COMPLIANT: ${issues.join(' | ')} (Consider NDH-2 within 30d!)`
              : `COMPLIANT · Members ${members} | NOF:Dep 1:${ratio} | UTD ${unencPct}%`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'ndh1-members',
      label: 'List of Members with PAN / Address & Deposit Details',
      description: 'Complete register confirming ≥200 active members at FY end.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH1_Member_List_200plus.pdf',
    },
    {
      id: 'ndh1-ratio-cert',
      label: 'PCA/PCS/PCMA Ratio Certificate & Unencumbered FD Receipts',
      description: 'Certifies NOF ≥₹20L, 1:20 deposit ceiling, and ≥10% unencumbered term deposits.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH1_NOF_And_FD_Cert.pdf',
    },
  ],
  validators: [
    {
      id: 'ndh1-nof-20l',
      description: 'Post-2022 Nidhi Rules require NOF ≥ ₹20 lakh.',
      severity: 'error',
      check: (v) =>
        Number(v.netOwnedFundsInr || 0) < 2000000
          ? {
              ruleId: 'ndh1-nof-20l',
              severity: 'error',
              fieldKey: 'netOwnedFundsInr',
              message: 'Post Nidhi (Amendment) Rules, 2022, Net Owned Funds (NOF) must be at least ₹20,00,000.',
            }
          : null,
    },
    {
      id: 'ndh1-members-200',
      description: 'Minimum 200 members required under Rule 5(1)(a).',
      severity: 'error',
      check: (v) =>
        Number(v.memberCount || 0) < 200
          ? {
              ruleId: 'ndh1-members-200',
              severity: 'error',
              fieldKey: 'memberCount',
              message: 'Minimum 200 members required u/r 5(1)(a) — if shortfall exists, apply to RD in Form NDH-2 within 30 days of FY end!',
            }
          : null,
    },
    {
      id: 'ndh1-ratio-20',
      description: 'Deposits cannot exceed 20× NOF.',
      severity: 'error',
      check: (v) => {
        const nof = Number(v.netOwnedFundsInr || 0);
        const dep = Number(v.totalDepositsInr || 0);
        return nof > 0 && dep / nof > 20
          ? {
              ruleId: 'ndh1-ratio-20',
              severity: 'error',
              fieldKey: 'totalDepositsInr',
              message: `NOF-to-Deposits ratio is 1:${(dep / nof).toFixed(1)}, exceeding the strict 1:20 cap u/r 5(1)(c).`,
            }
          : null;
      },
    },
    {
      id: 'ndh1-utd-10',
      description: 'Unencumbered term deposits must be ≥10% of outstanding deposits.',
      severity: 'error',
      check: (v) => {
        const dep = Number(v.totalDepositsInr || 0);
        const unenc = Number(v.unencumberedTermDepositsInr || 0);
        return dep > 0 && (unenc / dep) * 100 < 10
          ? {
              ruleId: 'ndh1-utd-10',
              severity: 'error',
              fieldKey: 'unencumberedTermDepositsInr',
              message: `Unencumbered term deposits are only ${((unenc / dep) * 100).toFixed(1)}% of deposits (minimum 10% mandatory u/r 5(1)(d)).`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'ndh-1',
    code: 'NDH-1',
    legalBasis: 'Sec. 406 read with Rule 5(2), Nidhi Rules, 2014 (amended eff. 19 Apr 2022).',
    whenRequired: 'Every Nidhi company within 90 days of close of its first financial year after incorporation (or extended second FY if approved via NDH-2).',
    dueDate: 'Within 90 days from close of first FY (typically 29 June).',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Complete list of ≥200 members with addresses',
      'PCA/PCS/PCMA certified NOF & 1:20 ratio sheet',
      'Scheduled bank/post office term deposit certificates (≥10% unencumbered)',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon PCA/PCS/PCMA DSC certification).',
      'Verify post-2022 NOF ≥ ₹20 lakh (equity + free reserves − accumulated losses − intangibles).',
      'Confirm ≥200 members, 1:20 deposit ceiling, and ≥10% unencumbered term deposits.',
      'If 200 members or 1:20 ratio missed, STOP and apply to RD in Form NDH-2 within 30 days of FY end.',
    ],
    errors: [
      {
        error: 'Using old ₹10 lakh NOF limit instead of ₹20 lakh',
        cause: 'Overlooking Nidhi (Amendment) Rules, 2022.',
        fix: 'Verify NOF ≥ ₹20 lakh (also minimum Paid-Up Capital ₹10 lakh for new Nidhis!).',
      },
      {
        error: 'Pledging the 10% statutory term deposits as loan security',
        cause: 'Misunderstanding "unencumbered".',
        fix: 'FD must remain 100% lien-free in a scheduled commercial bank or post office.',
      },
    ],
    examAngle:
      'High-yield Nidhi quartet: NDH-4 (120d declaration) → NDH-1 (90d post-FY1: 200 mem / ₹20L NOF / 1:20 / 10% UTD) → NDH-2 (30d RD ext.) → NDH-3 (half-yearly 30 Apr & 30 Oct).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: NDH1_VERIFY,
  }),
  computeFee: makeStandardSlabFee(NDH1_VERIFY, 'STP · Rule 5(2)'),
  filingPurpose: (v) =>
    `NDH-1 Nidhi Compliance (${String(v.memberCount || 0)} members)`,
};

// ============================================================================
// 2. NDH-2 — Application to Regional Director for Extension of Time (Rule 5(3))
// ============================================================================
const NDH2_VERIFY =
  'VERIFY — Fixed RD application fee under Nidhi Rules, 2014 / Rule 12 (₹1,000–₹2,500 placeholder by capital slab; Non-STP RD speaking order).';

export const ndh2Schema: FormSchema = {
  formId: 'ndh-2',
  formCode: 'NDH-2',
  title: 'Application to Regional Director for Extension of Time by Nidhi Company',
  category: 'Other',
  section: 'Sec. 406 & Rule 5(3)',
  rulesRef: 'Rule 5(3), Nidhi Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: NDH2_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch26',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from the close of the first financial year if ≥200 members or 1:20 NOF-to-Deposits ratio is NOT achieved.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Close of First Financial Year (31 March)',
    dateFieldKey: 'fyEndDate',
    note: 'If missed even after extended second FY, Nidhi CANNOT accept further deposits u/r 5(4).',
  }),
  sections: [
    {
      id: 'ndh2-core',
      title: 'Part A — Shortfall Reason & 30-Day Filing Window',
      fields: [
        {
          key: 'cin',
          label: 'Nidhi Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'fyEndDate',
          label: 'Close of First Financial Year (31 March)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'NDH-2 Application Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'shortfallType',
          label: 'Non-Complied Rule 5(1) Requirement',
          type: 'dropdown',
          required: true,
          defaultValue: 'members_200',
          options: [
            { value: 'members_200', label: 'Failed to achieve minimum 200 members (Rule 5(1)(a))' },
            { value: 'ratio_1_20', label: 'Exceeded 1:20 NOF-to-Deposits ratio (Rule 5(1)(c))' },
            { value: 'both', label: 'Both 200 members & 1:20 ratio shortfall' },
          ],
        },
        {
          key: 'currentMembers',
          label: 'Current Member Count at FY End',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 140,
        },
      ],
    },
    {
      id: 'ndh2-rd',
      title: 'Part B — Extension Justification & RD Tracking',
      fields: [
        {
          key: 'rdJurisdiction',
          label: 'Jurisdictional Regional Director (RD)',
          type: 'dropdown',
          required: true,
          defaultValue: 'western_mumbai',
          options: [
            { value: 'western_mumbai', label: 'RD Western Region (Mumbai)' },
            { value: 'northern_delhi', label: 'RD Northern Region (New Delhi)' },
            { value: 'southern_chennai', label: 'RD Southern Region (Chennai)' },
            { value: 'eastern_kolkata', label: 'RD Eastern Region (Kolkata)' },
          ],
        },
        {
          key: 'extensionJustification',
          label: 'Reason for Shortfall & 1-Year Remediation Plan',
          type: 'textarea',
          required: true,
          placeholder: 'Explain genuine operational reasons & concrete member-addition / capital infusion roadmap for Year 2.',
        },
        {
          key: 'rdApprovalStatus',
          label: 'RD Order / Approval Tracking Status',
          type: 'dropdown',
          defaultValue: 'pending',
          options: [
            { value: 'pending', label: 'Pending RD Scrutiny (within 30d order clock)' },
            { value: 'approved', label: 'Approved — Extension Granted up to End of 2nd FY' },
            { value: 'rejected', label: 'Rejected — Cannot Accept Fresh Deposits u/r 5(4)' },
          ],
        },
        {
          key: 'windowAndShortfallComputed',
          label: '30-Day Filing Clock & Shortfall Summary',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.fyEndDate || l.referenceDate), 30);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const gap = Math.max(0, 200 - Number(v.currentMembers || 0));
            return `Due: ${due}${late > 0 ? ` | LATE ${late}d` : ' | On Time'} | Member Gap: ${gap}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'ndh2-br',
      label: 'Certified Copy of Board Resolution & Application Petition',
      description: 'Approves seeking 1-year extension from RD with concrete Year-2 action plan.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'NDH2_Board_Resolution_And_Plan.pdf',
    },
    {
      id: 'ndh2-auditor',
      label: 'Audited Financials & Statutory Auditor Certificate',
      description: 'Shows current members, NOF, and deposits as at end of first financial year.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH2_Auditor_Certificate.pdf',
    },
  ],
  validators: [
    {
      id: 'ndh2-30day-warn',
      description: 'Warn if NDH-2 is filed beyond 30 days from close of first FY.',
      severity: 'warning',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.fyEndDate || l.referenceDate), 30);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        return late > 0
          ? {
              ruleId: 'ndh2-30day-warn',
              severity: 'warning',
              fieldKey: 'filingDate',
              message: `NDH-2 is ${late} day(s) past the 30-day deadline (30 April) u/r 5(3).`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'ndh-2',
    code: 'NDH-2',
    legalBasis: 'Sec. 406 read with Rule 5(3), Nidhi Rules, 2014.',
    whenRequired: 'Filed with the Regional Director when a Nidhi company fails to meet ≥200 members or 1:20 NOF-to-Deposits ratio by the end of its first financial year.',
    dueDate: 'Within 30 days from the close of the first financial year (30 April).',
    feesNote: 'Rule 12 / Nidhi Rules RD application fee (₹1,000–₹2,500 placeholder).',
    attachments: [
      'Certified Board Resolution approving RD extension petition',
      'Last audited financial statements & member shortfall list',
      'Year-2 remediation plan for NOF/member growth',
    ],
    steps: [
      'Processing Type: Non-STP (Regional Director passes order within 30 days of receipt).',
      'File promptly before 30 April if 200-member or 1:20 deposit limit is missed.',
      'Note: NDH-2 CANNOT extend the 10% unencumbered term deposit requirement!',
      'Track RD approval and file compliant NDH-1 after close of the extended second FY.',
    ],
    errors: [
      {
        error: 'Assuming NDH-2 covers the 10% unencumbered deposit shortfall',
        cause: 'Misreading Rule 5(3) scope.',
        fix: 'RD extension applies ONLY to Rule 5(1)(a) (200 members) and Rule 5(1)(c) (1:20 ratio).',
      },
      {
        error: 'Continuing to accept deposits after failing extended Year 2',
        cause: 'Ignoring Rule 5(4) automatic prohibition.',
        fix: 'Rule 5(4) strictly bars accepting further deposits until compliance is restored.',
      },
    ],
    examAngle:
      'Classic Rule 5(3)/(4) trap: RD may extend time for 200 members & 1:20 ratio ONLY (up to end of 2nd FY), NOT for 10% unencumbered FD. Cross-link: NDH-4 → NDH-2 → NDH-1.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: NDH2_VERIFY,
  }),
  computeFee: (_values, dueDate, filingDate, ledger) => {
    const base = (ledger.constitution.authorizedCapital || 0) >= 10000000 ? 2500 : 1000;
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: base,
      additionalFee: 0,
      totalFee: base,
      displayLabel: `${formatInr(base)} (RD Extension Fee · Non-STP u/r 5(3))`,
      isPlaceholder: true,
      verifyNote: NDH2_VERIFY,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (v) =>
    `NDH-2 RD Time Extension (${String(v.shortfallType || 'members_200')})`,
};

// ============================================================================
// 3. NDH-3 — Half-Yearly Return by Nidhi Company (Rule 21)
// ============================================================================
const NDH3_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond 30 days of half-year end (30 Oct / 30 Apr).';

export const ndh3Schema: FormSchema = {
  formId: 'ndh-3',
  formCode: 'NDH-3',
  title: 'Half-Yearly Return by Nidhi Company',
  category: 'Annual',
  section: 'Sec. 406 & Rule 21',
  rulesRef: 'Rule 21, Nidhi Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: NDH3_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch26',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from close of each half-year: 30 Oct (for Apr–Sep) and 30 Apr (for Oct–Mar).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Half-Year End Date (30 Sep / 31 Mar)',
    dateFieldKey: 'halfYearEndDate',
    note: 'Certified by PCA / PCS / PCMA in practice.',
  }),
  sections: [
    {
      id: 'ndh3-core',
      title: 'Part A — Half-Year Period, Branches & Member Movement',
      fields: [
        {
          key: 'cin',
          label: 'Nidhi Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'halfYearEndDate',
          label: 'Half-Year End Date (30 Sep or 31 Mar)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'branchCount',
          label: 'Number of Branches (Max 3 within district without RD approval u/r 10)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 2,
        },
        {
          key: 'openingMembers',
          label: 'Opening Members',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 210,
        },
        {
          key: 'membersAdded',
          label: 'Members Admitted During Half-Year',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 25,
        },
        {
          key: 'membersCeased',
          label: 'Members Ceased During Half-Year',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 5,
        },
      ],
    },
    {
      id: 'ndh3-fin',
      title: 'Part B — Deposits, Loans & Auditor Certification',
      fields: [
        {
          key: 'totalDepositsInr',
          label: 'Total Deposits at Half-Year End (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 18000000,
        },
        {
          key: 'totalLoansInr',
          label: 'Total Loans Outstanding to Members (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 14000000,
        },
        {
          key: 'auditorCertified',
          label: 'Certified by PCA / PCS / PCMA with statutory auditor confirmation?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'ndh3SummaryComputed',
          label: 'Closing Members, Loan-to-Deposit Ratio & Due Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const closing =
              Number(v.openingMembers || 0) +
              Number(v.membersAdded || 0) -
              Number(v.membersCeased || 0);
            const dep = Number(v.totalDepositsInr || 0);
            const loans = Number(v.totalLoansInr || 0);
            const ldr = dep > 0 ? ((loans / dep) * 100).toFixed(1) : '0.0';
            const due = addDaysIso(String(v.halfYearEndDate || l.referenceDate), 30);
            return `Closing Members: ${closing} | L/D Ratio: ${ldr}% | Due: ${due}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'ndh3-schedule',
      label: 'PCA/PCS/PCMA Certified Half-Yearly Member, Deposit & Loan Schedule',
      description: 'Summarises closing deposits, member-wise loans, and branch compliance.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH3_HalfYearly_Schedule.pdf',
    },
    {
      id: 'ndh3-members',
      label: 'Updated List of Members (Additions & Exits)',
      description: 'Tracks member movements confirming minimum 200 active members.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH3_Member_Movement.pdf',
    },
  ],
  validators: [
    {
      id: 'ndh3-closing-200',
      description: 'Warn if closing member count falls below 200.',
      severity: 'warning',
      check: (v) => {
        const closing =
          Number(v.openingMembers || 0) +
          Number(v.membersAdded || 0) -
          Number(v.membersCeased || 0);
        return closing < 200
          ? {
              ruleId: 'ndh3-closing-200',
              severity: 'warning',
              fieldKey: 'membersCeased',
              message: `Closing member count (${closing}) dropped below 200 minimum u/r 5(1)(a).`,
            }
          : null;
      },
    },
    {
      id: 'ndh3-branch-cap',
      description: 'Warn if >3 branches opened without RD approval check (Rule 10).',
      severity: 'warning',
      check: (v) =>
        Number(v.branchCount || 0) > 3
          ? {
              ruleId: 'ndh3-branch-cap',
              severity: 'warning',
              fieldKey: 'branchCount',
              message: 'Under Rule 10, opening >3 branches within the district (or any outside district) requires prior Regional Director approval.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'ndh-3',
    code: 'NDH-3',
    legalBasis: 'Sec. 406 read with Rule 21, Nidhi Rules, 2014.',
    whenRequired: 'Every Nidhi company half-yearly (April–September and October–March).',
    dueDate: 'Within 30 days from close of each half-year: 30 October and 30 April.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Half-yearly deposit & loan summary certified by PCA/PCS/PCMA',
      'List of members added/ceased & branch roster',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon professional DSC certification).',
      'Reconcile opening + additions − exits = closing members (≥200).',
      'Verify branch cap (max 3 within district without RD approval u/r 10) & deposit/loan limits.',
      'Submit by 30 Oct / 30 Apr every year.',
    ],
    errors: [
      {
        error: 'Confusing NDH-3 (30 Apr / 30 Oct) with MSME Form 1 (30 Apr / 31 Oct)',
        cause: '1-day calendar difference on October deadline.',
        fix: 'NDH-3 = 30 Oct (strictly 30 days from 30 Sep); MSME-1 = 31 Oct!',
      },
      {
        error: 'Opening >3 branches without prior RD approval',
        cause: 'Overlooking Rule 10 restriction.',
        fix: 'Obtain prior RD approval & confirm 3 consecutive years of profits before expanding beyond 3 branches.',
      },
    ],
    examAngle:
      'Compare half-yearly MCA calendar: NDH-3 = 30 Apr & 30 Oct (30d) vs MSME Form 1 = 30 Apr & 31 Oct (1m)! Cross-link: NDH-4 → NDH-1 → NDH-3.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: NDH3_VERIFY,
  }),
  computeFee: makeStandardSlabFee(NDH3_VERIFY, 'STP · Half-Yearly'),
  filingPurpose: (v) =>
    `NDH-3 Half-Yearly Return (${String(v.halfYearEndDate || '')})`,
};

// ============================================================================
// 4. NDH-4 — Application for Declaration as Nidhi Company (Rule 3A / 3B)
// ============================================================================
const NDH4_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier (Non-STP Central Government / MCA HQ speaking order under 2022 Amendment Rules).';

export const ndh4Schema: FormSchema = {
  formId: 'ndh-4',
  formCode: 'NDH-4',
  title: 'Application for Declaration as Nidhi Company and Updating Status',
  category: 'Other',
  section: 'Sec. 406 & Rule 3A / 3B',
  rulesRef: 'Rules 3A & 3B, Nidhi (Amendment) Rules, 2022',
  effectiveFrom: '2022-04-19',
  status: 'VERIFIED',
  verifyNote: NDH4_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch26',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 120 days of incorporation (post-2022 public company with min ₹10L Paid-Up Capital, ≥200 members & ₹20L NOF).',
    daysFromEvent: 120,
    source: 'RULE',
    eventLabel: 'Date of Incorporation',
    dateFieldKey: 'incorpDate',
    note: 'STRICT BAR: Company CANNOT file SH-7 or PAS-3 until NDH-4 is approved by Central Government!',
  }),
  sections: [
    {
      id: 'ndh4-core',
      title: 'Part A — Incorporation Clock & Post-2022 Capital / NOF Check',
      fields: [
        {
          key: 'cin',
          label: 'Nidhi Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'incorpDate',
          label: 'Date of Incorporation',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'NDH-4 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'paidUpCapitalInr',
          label: 'Paid-Up Equity Capital (min ₹10 Lakh post-2022, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 0,
        },
        {
          key: 'netOwnedFundsInr',
          label: 'Net Owned Funds (NOF — min ₹20 Lakh, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => Math.max(0, l.financials.balanceSheet?.netWorth || 0),
        },
      ],
    },
    {
      id: 'ndh4-fit',
      title: 'Part B — Fit-and-Proper Criteria & SH-7 / PAS-3 Bar',
      fields: [
        {
          key: 'memberCount',
          label: 'Active Members (min 200 u/r 3A)',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 205,
        },
        {
          key: 'fitAndProperAll',
          label: 'All promoters & directors satisfy Rule 3A(3) "Fit and Proper" criteria (no economic offence conviction / wilful default)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'sh7Pas3BarAck',
          label: 'Confirmed NO SH-7 / PAS-3 filing or deposit acceptance before NDH-4 approval?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'ndh4WindowComputed',
          label: '120-Day Incorporation Deadline & Post-2022 Gate',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.incorpDate || l.referenceDate), 120);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const okCap = Number(v.paidUpCapitalInr || 0) >= 1000000;
            const okNof = Number(v.netOwnedFundsInr || 0) >= 2000000;
            const okMem = Number(v.memberCount || 0) >= 200;
            const bar = okCap && okNof && okMem && v.fitAndProperAll ? 'READY FOR CG' : 'CHECK THRESHOLDS';
            return `${bar} | 120d Due: ${due}${late > 0 ? ` | LATE ${late}d` : ' | On Time'}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'ndh4-fit-decl',
      label: 'Promoter & Director Fit-and-Proper Declarations (Rule 3A(3))',
      description: 'Sworn declarations confirming integrity, track record, and no disqualifications.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH4_Fit_And_Proper_Decl.pdf',
    },
    {
      id: 'ndh4-nof-proof',
      label: 'CA Certificate for ≥₹10L PUC / ≥₹20L NOF & Member List (≥200)',
      description: 'Reconciles equity infusion & 200+ active members prior to CG declaration.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NDH4_NOF_PUC_And_Members.pdf',
    },
  ],
  validators: [
    {
      id: 'ndh4-puc-10l',
      description: 'Post-2022 minimum Paid-Up Capital is ₹10 lakh.',
      severity: 'error',
      check: (v) =>
        Number(v.paidUpCapitalInr || 0) < 1000000
          ? {
              ruleId: 'ndh4-puc-10l',
              severity: 'error',
              fieldKey: 'paidUpCapitalInr',
              message: 'Nidhi (Amendment) Rules, 2022 raised minimum Paid-Up Equity Capital to ₹10,00,000.',
            }
          : null,
    },
    {
      id: 'ndh4-nof-20l',
      description: 'Post-2022 minimum NOF is ₹20 lakh.',
      severity: 'error',
      check: (v) =>
        Number(v.netOwnedFundsInr || 0) < 2000000
          ? {
              ruleId: 'ndh4-nof-20l',
              severity: 'error',
              fieldKey: 'netOwnedFundsInr',
              message: 'Minimum Net Owned Funds (NOF) of ₹20,00,000 is mandatory for NDH-4 approval.',
            }
          : null,
    },
    {
      id: 'ndh4-fit-proper',
      description: 'Fit-and-proper criteria mandatory for all promoters & directors.',
      severity: 'error',
      check: (v) =>
        v.fitAndProperAll
          ? null
          : {
              ruleId: 'ndh4-fit-proper',
              severity: 'error',
              fieldKey: 'fitAndProperAll',
              message: 'All promoters and directors must satisfy Rule 3A(3) fit-and-proper integrity criteria.',
            },
    },
    {
      id: 'ndh4-sh7-bar',
      description: 'SH-7/PAS-3 filing is barred until NDH-4 is approved.',
      severity: 'error',
      check: (v) =>
        v.sh7Pas3BarAck
          ? null
          : {
              ruleId: 'ndh4-sh7-bar',
              severity: 'error',
              fieldKey: 'sh7Pas3BarAck',
              message: 'Acknowledge strict Rule 3A bar: NO SH-7 / PAS-3 filing or deposit acceptance until Central Govt. approves NDH-4!',
            },
    },
  ],
  guide: makeGuide({
    formId: 'ndh-4',
    code: 'NDH-4',
    legalBasis: 'Sec. 406 read with Rules 3A & 3B, Nidhi (Amendment) Rules, 2022.',
    whenRequired: 'Mandatory declaration application filed with Central Government by every newly incorporated Nidhi within 120 days of incorporation (and legacy Nidhis updating status).',
    dueDate: 'Within 120 days of incorporation (CG must decide within 45 days; deemed approved if no decision — verify latest portal status).',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Fit-and-proper declarations of all promoters & directors',
      'CA certificate confirming ≥₹10L PUC, ≥₹20L NOF & ≥200 members',
      'Board Resolution authorising NDH-4 declaration',
    ],
    steps: [
      'Processing Type: Non-STP (Central Government / MCA HQ speaking order).',
      'Achieve ≥₹10L Paid-Up Capital, ≥₹20L NOF & ≥200 members within 120 days of incorporation.',
      'Do NOT accept deposits or file SH-7/PAS-3 until NDH-4 approval order is published in the Official Gazette.',
      'Post-approval: commence operations and track NDH-1 (90d post-FY1) & NDH-3 (half-yearly).',
    ],
    errors: [
      {
        error: 'Attempting to file PAS-3 / SH-7 while NDH-4 is pending or rejected',
        cause: 'Trying to raise capital to meet NOF threshold mid-review.',
        fix: 'MCA V3 blocks SH-7 & PAS-3 under Rule 3A once non-declared; infuse required capital at incorporation.',
      },
      {
        error: 'Accepting member deposits before Gazette declaration',
        cause: 'Assuming Certificate of Incorporation alone authorises Nidhi business.',
        fix: 'Post-2022, a new Nidhi CANNOT commence deposit-taking until CG approves NDH-4.',
      },
    ],
    examAngle:
      '2022 Amendment golden numbers: Min PUC = ₹10L (was ₹5L); Min NOF = ₹20L (was ₹10L); 120-day NDH-4 window; 45-day CG decision window; strict bar on SH-7/PAS-3 until approved!',
    effectiveFrom: '2022-04-19',
    status: 'VERIFIED',
    verifyNote: NDH4_VERIFY,
  }),
  computeFee: makeStandardSlabFee(NDH4_VERIFY, 'Non-STP · CG Declaration'),
  filingPurpose: (v) =>
    `NDH-4 Nidhi Declaration (${String(v.memberCount || 0)} members)`,
};

// ============================================================================
// 5. MSME Form 1 (MSME-1) — Half-Yearly Dues to Micro & Small Suppliers
// ============================================================================
const MSME1_VERIFY =
  'VERIFY — ₹0 filing fee on MCA V3 (Sec. 405 information return); non-compliance / false statement attracts Sec. 405(4) penalty (₹20,000 + ₹1,000/day, max ₹3 lakh).';

export const msmeForm1Schema: FormSchema = {
  formId: 'msme-form-1',
  formCode: 'MSME Form 1',
  title: 'Half-Yearly Return of Outstanding Payments to Micro or Small Enterprise Suppliers (MSME-1)',
  category: 'Annual',
  section: 'Sec. 405 & Sec. 43B(h) IT Act',
  rulesRef: 'Specified Companies (Furnishing of Information about Payment to MSE Suppliers) Order, 2019 (amended 2024)',
  effectiveFrom: '2019-01-22',
  status: 'VERIFIED',
  verifyNote: MSME1_VERIFY,
  version: 'V3.3',
  defaultLinkedAssignment: 'ca-final-ch25',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: 'Half-yearly: 30 April (for Oct–Mar) and 31 October (for Apr–Sep).',
    monthDay: '04-30',
    source: 'RULE',
    eventLabel: 'Half-Year End (31 Mar / 30 Sep)',
  }),
  sections: [
    {
      id: 'msme-supplier',
      title: 'Part A — Reporting Period & Supplier Udyam Check (Micro/Small ONLY)',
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
          key: 'reportingPeriod',
          label: 'Half-Year Reporting Period',
          type: 'dropdown',
          required: true,
          defaultValue: 'oct_mar',
          ledgerPrefill: (l) => {
            const month = Number((l.referenceDate || '2026-04-01').slice(5, 7));
            return month >= 4 && month <= 9 ? 'oct_mar' : 'apr_sep';
          },
          options: [
            { value: 'oct_mar', label: 'October – March (Due 30 April)' },
            { value: 'apr_sep', label: 'April – September (Due 31 October)' },
          ],
        },
        {
          key: 'enterpriseCategory',
          label: 'Supplier Udyam Classification',
          type: 'dropdown',
          required: true,
          defaultValue: 'small',
          options: [
            { value: 'micro', label: 'Micro Enterprise (COVERED under MSME-1 & Sec. 43B(h))' },
            { value: 'small', label: 'Small Enterprise (COVERED under MSME-1 & Sec. 43B(h))' },
            { value: 'medium', label: 'Medium Enterprise (NOT Covered in MSME-1!)' },
          ],
        },
        {
          key: 'supplierUdyamNo',
          label: 'Lead Supplier Udyam Registration Number',
          type: 'text',
          required: true,
          pattern: UDYAM_PATTERN,
          patternMessage: UDYAM_MSG,
          placeholder: 'DEMOUDYAM123458',
        },
      ],
    },
    {
      id: 'msme-ageing',
      title: 'Part B — 45-Day Ageing Buckets & Sec. 43B(h) Tax Cross-Link',
      fields: [
        {
          key: 'paidWithin45Inr',
          label: 'Paid Within 45 Days (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 2500000,
        },
        {
          key: 'paidAfter45Inr',
          label: 'Paid After 45 Days (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 400000,
        },
        {
          key: 'outstandingWithin45Inr',
          label: 'Outstanding ≤ 45 Days (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 600000,
        },
        {
          key: 'outstandingOver45Inr',
          label: 'Outstanding > 45 Days (Triggers MSME-1 & Sec. 43B(h) Disallowance!, INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 350000,
        },
        {
          key: 'msmeSummaryComputed',
          label: 'Total MSE Exposure & Sec. 43B(h) Tax Disallowance Alert',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const over = Number(v.outstandingOver45Inr || 0);
            const paidLate = Number(v.paidAfter45Inr || 0);
            const total =
              Number(v.paidWithin45Inr || 0) +
              paidLate +
              Number(v.outstandingWithin45Inr || 0) +
              over;
            const due = v.reportingPeriod === 'apr_sep' ? '31 October' : '30 April';
            return over > 0
              ? `Due: ${due} | Total: ${formatInr(total)} | ⚠️ Sec. 43B(h) disallowance risk: ${formatInr(over)}`
              : `Due: ${due} | Total: ${formatInr(total)} | No >45d outstanding balance`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'msme-ageing-sheet',
      label: 'Udyam-Verified Ageing Schedule of Micro & Small Payables',
      description: '4-bucket schedule (paid ≤45d, paid >45d, o/s ≤45d, o/s >45d) mapped to Udyam certificates.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MSME1_Ageing_Schedule.pdf',
    },
  ],
  validators: [
    {
      id: 'msme-exclude-medium',
      description: 'Medium enterprises are excluded from MSME Form 1 & Sec. 43B(h).',
      severity: 'error',
      check: (v) =>
        v.enterpriseCategory === 'medium'
          ? {
              ruleId: 'msme-exclude-medium',
              severity: 'error',
              fieldKey: 'enterpriseCategory',
              message: 'Medium enterprises are EXCLUDED from MSME Form 1 (and Sec. 43B(h)) — report ONLY Micro and Small enterprises!',
            }
          : null,
    },
    {
      id: 'msme-43bh-warn',
      description: 'Warn on Sec. 43B(h) disallowance when >45d balance exists.',
      severity: 'warning',
      check: (v) =>
        Number(v.outstandingOver45Inr || 0) > 0
          ? {
              ruleId: 'msme-43bh-warn',
              severity: 'warning',
              fieldKey: 'outstandingOver45Inr',
              message: `${formatInr(Number(v.outstandingOver45Inr))} outstanding >45 days triggers Tax Audit Clause 22 & Sec. 43B(h) Income-tax disallowance (deductible only on payment)!`,
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'msme-form-1',
    code: 'MSME Form 1',
    legalBasis: 'Sec. 405 read with MSME Order, 2019 (amended Jul 2024 to add 4-bucket ageing); cross-linked with Sec. 43B(h), Income-tax Act, 2025 (formerly Income-tax Act, 1961).',
    whenRequired: 'Every company with overdue payments >45 days (or per 2024 amendment, disclosing MSE supplier ageing) to Micro or Small Udyam-registered suppliers.',
    dueDate: 'Half-yearly: 30 April (Oct–Mar) and 31 October (Apr–Sep).',
    feesNote: '₹0 filing fee on MCA V3. Penalty u/s 405(4): ₹20,000 + ₹1,000/day (max ₹3 lakh).',
    attachments: [
      'Supplier Udyam Registration Number mapping & ageing schedule',
      'Reason for delay for each >45-day unpaid invoice',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon DSC verification).',
      'Filter vendors strictly to Micro & Small manufacturers/service providers (EXCLUDE Medium & pure Traders!).',
      'Populate 4-bucket ageing (paid ≤45d, paid >45d, o/s ≤45d, o/s >45d).',
      'Reconcile >45-day balances directly with Form 3CD Clause 22 & Sec. 43B(h) IT computation.',
    ],
    errors: [
      {
        error: 'Including Medium Enterprises or unregistered vendors',
        cause: 'Running a blind creditor dump without checking Udyam class.',
        fix: 'Only Micro & Small enterprises (valid Udyam) count for MSME-1 and Sec. 43B(h).',
      },
      {
        error: 'Using 30 Oct instead of 31 Oct for Apr–Sep return',
        cause: 'Confusing MSME-1 with NDH-3.',
        fix: 'MSME-1 = 30 Apr & 31 Oct; NDH-3 = 30 Apr & 30 Oct.',
      },
    ],
    examAngle:
      'Huge Law + Direct Tax + Audit triad: MSME Form 1 (Sec. 405, 30 Apr / 31 Oct) ↔ MSMED Act Sec. 15 (15d if no agreement, max 45d written) ↔ Income-tax Sec. 43B(h) disallowance & CARO / Tax Audit Clause 22!',
    effectiveFrom: '2019-01-22',
    status: 'VERIFIED',
    verifyNote: MSME1_VERIFY,
  }),
  computeFee: makeStandardSlabFee(MSME1_VERIFY, 'STP · ₹0 fee', 0),
  filingPurpose: (v) =>
    `MSME Form 1 (${String(v.reportingPeriod || 'oct_mar').toUpperCase()})`,
};

// ============================================================================
// 6. CFI (CSR) — Reply to Call for Information on CSR (Sec. 135 & Sec. 206)
// ============================================================================
const CFICSR_VERIFY =
  'VERIFY — ₹0 separate filing fee for responding to MCA/RoC Call for Information u/s 206 on CSR (strict penalty u/s 135(7) & Sec. 206(7) for non-reply/default).';

export const cfiCsrSchema: FormSchema = {
  formId: 'cfi-csr',
  formCode: 'CFI (CSR)',
  title: 'Reply to Call for Information on Corporate Social Responsibility',
  category: 'Annual',
  section: 'Sec. 135 & Sec. 206',
  rulesRef: 'Companies (CSR Policy) Rules, 2014 & Sec. 206 Inquiry',
  effectiveFrom: '2019-04-01',
  status: 'VERIFIED',
  verifyNote: CFICSR_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-5.3',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Respond strictly within the deadline specified in the RoC/MCA Sec. 206 notice (typically 15–30 days from notice date).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of RoC/MCA Notice',
    dateFieldKey: 'noticeDate',
    note: 'Covers 2% average net profit reconciliation, CSR-2 SRN, 30-day Unspent Account & 6-month Sch. VII Fund proofs.',
  }),
  sections: [
    {
      id: 'cficsr-core',
      title: 'Part A — RoC/MCA Notice Reference & CSR-2 Cross-Link',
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
          key: 'noticeRefNumber',
          label: 'RoC / MCA Sec. 206 Notice Reference No.',
          type: 'text',
          required: true,
          placeholder: 'e.g. MCA/CSR/206/2026-27/4412',
        },
        {
          key: 'noticeDate',
          label: 'Date of Notice Receipt',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'scrutinyFy',
          label: 'Financial Year Under CSR Scrutiny',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2025-26',
        },
        {
          key: 'csr2Srn',
          label: 'Linked Form CSR-2 SRN',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'CSR-2'),
        },
      ],
    },
    {
      id: 'cficsr-recon',
      title: 'Part B — 2% Obligation & Unspent CSR Transfer Reconciliation',
      fields: [
        {
          key: 'avgNetProfit3YrInr',
          label: 'Average Net Profit of Preceding 3 FYs (u/s 198, INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 100000000,
        },
        {
          key: 'actualSpentInr',
          label: 'Actual CSR Amount Spent During FY (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 1500000,
        },
        {
          key: 'unspentAccount30dTransferred',
          label: 'Ongoing Project unspent sum transferred to Unspent CSR A/c within 30 days of FY end?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'schVii6mTransferred',
          label: 'Non-ongoing unspent sum transferred to Schedule VII Fund within 6 months of FY end?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'csrReconciliationComputed',
          label: '2% Statutory CSR Obligation & Shortfall / Sec. 135(7) Penalty Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const avg = Number(v.avgNetProfit3YrInr || 0);
            const req = Math.round(avg * 0.02);
            const spent = Number(v.actualSpentInr || 0);
            const short = Math.max(0, req - spent);
            return short > 0
              ? `2% Req: ${formatInr(req)} | Spent: ${formatInr(spent)} | Unspent Shortfall: ${formatInr(short)} (Verify 30d/6m transfer!)`
              : `2% Req: ${formatInr(req)} | Spent: ${formatInr(spent)} | FULLY COMPLIED (₹0 shortfall)`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'cficsr-bank-proof',
      label: 'Unspent CSR Account (30d) / Schedule VII Fund (6m) Payment Receipts',
      description: 'Bank passbook/UTR proof confirming timely statutory transfers u/s 135(5)/(6).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CFICSR_Transfer_Proofs.pdf',
    },
    {
      id: 'cficsr-recon',
      label: 'Sec. 198 Profit Computation, CSR-2 Copy & Board Report Annexure',
      description: 'Reconciles 3-year net profits, implementing agency CSR-1 IDs & project utilisation certs.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CFICSR_Reconciliation_Pack.pdf',
    },
  ],
  validators: [
    {
      id: 'cficsr-transfer-proof',
      description: 'Require confirmation of unspent CSR transfer obligations when shortfall > 0.',
      severity: 'error',
      check: (v) => {
        const req = Math.round(Number(v.avgNetProfit3YrInr || 0) * 0.02);
        const short = req - Number(v.actualSpentInr || 0);
        if (short > 0 && (!v.unspentAccount30dTransferred || !v.schVii6mTransferred)) {
          return {
            ruleId: 'cficsr-transfer-proof',
            severity: 'error',
            fieldKey: 'unspentAccount30dTransferred',
            message: `Unspent CSR shortfall of ${formatInr(short)} detected — confirm BOTH 30-day Unspent CSR A/c (ongoing) and 6-month Sch. VII Fund (non-ongoing) transfer status!`,
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'cfi-csr',
    code: 'CFI (CSR)',
    legalBasis: 'Sec. 135 read with Sec. 206 & Companies (CSR Policy) Rules, 2014.',
    whenRequired: 'Filed in response to an MCA / RoC Call for Information (CFI) notice scrutinising CSR expenditure, CSR-2 filings, or unspent transfers.',
    dueDate: 'Within the timeline given in the Sec. 206 notice (usually 15–30 days from receipt).',
    feesNote: '₹0 filing fee. Default penalty u/s 135(7): 2× unspent amount (max ₹1 Cr) on company + 1/10th (max ₹2L) on officer!',
    attachments: [
      'Sec. 198 3-year average net profit computation',
      'CSR-2 SRN & implementing agency CSR-1 registration proof',
      'Bank UTR / receipt for 30-day Unspent A/c & 6-month Sch. VII Fund transfers',
    ],
    steps: [
      'Processing Type: Non-STP Regulatory Scrutiny (MCA CSR Cell / RoC compliance review).',
      'Reconcile exact 2% average net profit (Sec. 198 basis, NOT PBT blindly!) with CSR-2.',
      'Document every shortfall transfer deadline: 30 days (Ongoing → Unspent CSR A/c) vs 6 months (Others → Sch. VII Fund).',
      'Submit complete signed reply pack with bank UTRs before notice deadline.',
    ],
    errors: [
      {
        error: 'Mixing up 30-day vs 6-month unspent CSR deadlines',
        cause: 'Treating non-ongoing shortfall as eligible for Unspent CSR Account.',
        fix: 'Ongoing = 30 days to Unspent CSR A/c (3 FYs to spend); Non-ongoing = 6 months directly to Sch. VII Fund.',
      },
      {
        error: 'Ignoring Sec. 135(7) penalty exposure',
        cause: 'Assuming "comply or explain" still applies post-2021.',
        fix: 'Post-Jan 2021, CSR transfer is MANDATORY — mere Board Report explanation no longer excuses default.',
      },
    ],
    examAngle:
      'High-frequency exam combo: Sec. 135(5)/(6) (30d Unspent A/c vs 6m Sch. VII Fund) + Sec. 135(7) (2× / ₹1 Cr co.; 1/10th / ₹2L officer) + CSR-1/CSR-2 + Sec. 206 CFI.',
    effectiveFrom: '2019-04-01',
    status: 'VERIFIED',
    verifyNote: CFICSR_VERIFY,
  }),
  computeFee: makeStandardSlabFee(CFICSR_VERIFY, 'Sec. 206 Reply · ₹0', 0),
  filingPurpose: (v) =>
    `CFI (CSR) Reply — Notice ${String(v.noticeRefNumber || '')}`,
};

// ============================================================================
// 7. ICP — Investor Complaint Form (MCA Investor Protection Cell)
// ============================================================================
const ICP_VERIFY =
  'VERIFY — ₹0 filing fee for filing an Investor Complaint on MCA V3 (Investor Protection Cell).';

export const icpSchema: FormSchema = {
  formId: 'icp',
  formCode: 'ICP',
  title: 'Investor Complaint Form (MCA Investor Protection Cell)',
  category: 'Other',
  section: 'Sec. 125 & Investor Protection',
  rulesRef: 'MCA V3 Investor Grievance Mechanism',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: ICP_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Investor may submit immediately upon non-redressal of grievance by company / RTA (no statutory bar).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Grievance / Earlier Company Complaint',
    dateFieldKey: 'grievanceDate',
    note: 'MCA routes complaint to target company & jurisdictional RoC for time-bound action.',
  }),
  sections: [
    {
      id: 'icp-core',
      title: 'Part A — Target Company & Complaint Category',
      fields: [
        {
          key: 'targetCin',
          label: 'Target Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'targetCompanyName',
          label: 'Target Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Target Listed Co Ltd',
        },
        {
          key: 'complaintCategory',
          label: 'Investor Grievance Category',
          type: 'dropdown',
          required: true,
          defaultValue: 'non_receipt_dividend',
          options: [
            { value: 'non_receipt_dividend', label: 'Non-Receipt of Declared Dividend (Sec. 127)' },
            { value: 'share_certificate', label: 'Non-Receipt / Transfer of Share Certificate (Sec. 56)' },
            { value: 'deposit_maturity', label: 'Non-Repayment of Matured Deposit / Interest (Sec. 73–76)' },
            { value: 'annual_report', label: 'Non-Receipt of Annual Report / AGM Notice (Sec. 136)' },
            { value: 'debenture_redemption', label: 'Non-Redemption of Debentures / Interest (Sec. 71)' },
          ],
        },
        {
          key: 'grievanceDate',
          label: 'Date Grievance First Arose',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'icp-claim',
      title: 'Part B — Complainant Details, Exposure & Evidence',
      fields: [
        {
          key: 'complainantName',
          label: 'Complainant / Investor Full Name',
          type: 'text',
          required: true,
          placeholder: 'e.g. Meera Krishnan',
        },
        {
          key: 'folioOrDematId',
          label: 'Folio No. / Demat DP-Client ID',
          type: 'text',
          required: true,
          placeholder: 'IN30021412345678',
        },
        {
          key: 'amountInvolvedInr',
          label: 'Amount Involved (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 25000,
        },
        {
          key: 'complaintDetails',
          label: 'Concise Description of Grievance & Earlier Follow-Up',
          type: 'textarea',
          required: true,
          placeholder: 'Describe entitlement, dates of reminders sent to Company Secretary / RTA, and relief sought.',
        },
        {
          key: 'icpRoutingSummary',
          label: 'Escalation Route & Applicable Statutory Section',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const cat = String(v.complaintCategory || 'non_receipt_dividend');
            const sec =
              cat === 'non_receipt_dividend'
                ? 'Sec. 127 (30d payout; 18% p.a. interest)'
                : cat === 'deposit_maturity'
                ? 'Sec. 73–76 / NCLT repayment'
                : cat === 'debenture_redemption'
                ? 'Sec. 71 / Debenture Trustee'
                : cat === 'share_certificate'
                ? 'Sec. 56 (1m transfer / 2m issue)'
                : 'Sec. 136 (21d prior to AGM)';
            return `MCA IPC → RoC | ${sec} | Claim: ${formatInr(Number(v.amountInvolvedInr || 0))}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'icp-proof',
      label: 'Entitlement Proof (Share Cert / Deposit Receipt / Dividend Warrant / Emails)',
      description: 'Documentary proof of holding, claimed amount, and prior escalation to RTA/CS.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ICP_Supporting_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'icp-nonzero-check',
      description: 'Provide a clear complaint description (≥15 chars).',
      severity: 'error',
      check: (v) =>
        String(v.complaintDetails || '').trim().length < 15
          ? {
              ruleId: 'icp-nonzero-check',
              severity: 'error',
              fieldKey: 'complaintDetails',
              message: 'Provide at least 15 characters describing the investor grievance and prior follow-up.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'icp',
    code: 'ICP',
    legalBasis: 'MCA V3 Investor Protection Cell (cross-linked with Sec. 56, 71, 73, 125, 127 & 136).',
    whenRequired: 'Filed by shareholders, debenture holders, or depositors facing unresolved grievances (non-receipt of dividend, certificates, deposits, annual reports).',
    dueDate: 'Event-driven after non-redressal by company / RTA (no filing bar).',
    feesNote: '₹0 filing fee payable by investor.',
    attachments: [
      'Share certificate / CML / FDR / debenture certificate copy',
      'Prior written complaint to Company Secretary / RTA',
    ],
    steps: [
      'Processing Type: Non-STP Regulatory Grievance (routed to jurisdictional RoC → show-cause / redressal tracking).',
      'Confirm target CIN and whether dividend/shares were already transferred to IEPF (if yes, file IEPF-5 instead!).',
      'Attach entitlement proof and previous follow-up emails.',
      'For listed companies, file simultaneously on SEBI SCORES 2.0 where applicable.',
    ],
    errors: [
      {
        error: 'Filing ICP for dividend already transferred to IEPF (>7 years)',
        cause: 'Not checking IEPF-2 / IEPF-4 transfer status first.',
        fix: 'Once moved to IEPF, the refund route is strictly Form IEPF-5 — not ICP.',
      },
      {
        error: 'Using ICP for fraud / siphoning allegations',
        cause: 'Mixing individual investor grievance with systemic fraud.',
        fix: 'Escalate systemic fraud, siphoning, or Ponzi schemes via Form SCP (Serious Complaint Form)!',
      },
    ],
    examAngle:
      'Cross-link: Sec. 127 (30d dividend payout, 18% p.a. simple interest + up to 2 yrs imprisonment!) ↔ IEPF-5 (if >7 yrs) ↔ ICP (individual grievance) vs SCP (serious fraud / SFIO).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: ICP_VERIFY,
  }),
  computeFee: makeStandardSlabFee(ICP_VERIFY, 'MCA IPC · ₹0', 0),
  filingPurpose: (v) =>
    `ICP Investor Complaint — ${String(v.complaintCategory || 'non_receipt_dividend')}`,
};

// ============================================================================
// 8. SCP — Serious Complaint Form (MCA / SFIO / RoC Inspection Escalation)
// ============================================================================
const SCP_VERIFY =
  'VERIFY — ₹0 filing fee for escalating serious corporate fraud/mismanagement complaints to MCA / RoC / SFIO u/s 206–212.';

export const scpSchema: FormSchema = {
  formId: 'scp',
  formCode: 'SCP',
  title: 'Serious Complaint Form (MCA / SFIO / RoC Inspection Escalation)',
  category: 'Other',
  section: 'Sec. 206–212 & Sec. 447',
  rulesRef: 'MCA Serious Complaint / SFIO Escalation Desk',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: SCP_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch15',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Immediate escalation upon uncovering credible evidence of fraud, siphoning, vanishing company, or illegal deposits.',
    daysFromEvent: 15,
    source: 'ACT',
    eventLabel: 'Date of Detection / Escalation',
    dateFieldKey: 'detectionDate',
    note: 'May trigger RoC inspection (Sec. 206), CG investigation (Sec. 210), or SFIO assignment (Sec. 212).',
  }),
  sections: [
    {
      id: 'scp-core',
      title: 'Part A — Target Entity & Serious Allegation Classification',
      fields: [
        {
          key: 'targetCin',
          label: 'Target Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'targetCompanyName',
          label: 'Target Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Target Entity Ltd',
        },
        {
          key: 'allegationType',
          label: 'Primary Serious Allegation Category',
          type: 'dropdown',
          required: true,
          defaultValue: 'siphoning_funds',
          options: [
            { value: 'siphoning_funds', label: 'Siphoning of Funds / Round-Tripping / Fraud (Sec. 447)' },
            { value: 'oppression_mgmt', label: 'Severe Oppression & Mismanagement (Sec. 241–242)' },
            { value: 'vanishing_company', label: 'Vanishing Company / Missing Registered Office' },
            { value: 'ponzi_deposits', label: 'Ponzi Scheme / Illegal Public Deposits (Sec. 73–76A)' },
          ],
        },
        {
          key: 'detectionDate',
          label: 'Date Issue / Evidence Detected',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'scp-impact',
      title: 'Part B — Monetary Impact, Whistleblower & Evidence Index',
      fields: [
        {
          key: 'monetaryImpactInr',
          label: 'Estimated Monetary Impact / Fraud Quantum (INR)',
          type: 'amount',
          required: true,
          min: 1,
          defaultValue: 25000000,
        },
        {
          key: 'evidenceIndex',
          label: 'Indexed Summary of Documentary Evidence',
          type: 'textarea',
          required: true,
          placeholder: 'List bank statements, fake invoices, related-party trails, ADT-4 / forensic report excerpts, and key dates.',
        },
        {
          key: 'credibleBasisConfirmed',
          label: 'Confirmed complaint is backed by verifiable prima facie evidence (not frivolous)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'scpSeverityComputed',
          label: 'Investigation Routing & Sec. 447 Fraud Threshold Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const amt = Number(v.monetaryImpactInr || 0);
            const route = amt >= 10000000 ? 'HIGH PRIORITY — SFIO / Sec. 212 Candidate (≥₹1 Cr)' : 'RoC Inspection u/s 206 / Regional Director';
            const sec447 = amt >= 1000000 ? 'Sec. 447 Cognizable Fraud (₹10L+)' : 'Sec. 447 Proviso (summary fine/jail)';
            return `${route} | ${sec447}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'scp-dossier',
      label: 'Indexed Evidence Dossier (Bank Trails, Forensic Extracts, ADT-4)',
      description: 'Compiles documentary proof supporting prima facie investigation u/s 206–212.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'SCP_Evidence_Dossier.pdf',
    },
  ],
  validators: [
    {
      id: 'scp-evidence-confirm',
      description: 'Verifiable prima facie evidence confirmation is mandatory.',
      severity: 'error',
      check: (v) =>
        v.credibleBasisConfirmed
          ? null
          : {
              ruleId: 'scp-evidence-confirm',
              severity: 'error',
              fieldKey: 'credibleBasisConfirmed',
              message: 'Serious complaints escalated to MCA/SFIO require verifiable prima facie documentary evidence.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'scp',
    code: 'SCP',
    legalBasis: 'Sec. 206–212 (Inspection, Inquiry & Investigation / SFIO) & Sec. 447 (Fraud).',
    whenRequired: 'Escalating serious systemic fraud, siphoning of funds, vanishing companies, or illegal deposit/Ponzi schemes to MCA HQ / RoC / SFIO.',
    dueDate: 'Immediate upon detecting credible fraud evidence (cross-linked with Auditor ADT-4 for ≥₹1 Cr fraud!).',
    feesNote: '₹0 filing fee payable.',
    attachments: [
      'Indexed documentary evidence dossier (fund trails, invoices, notices)',
      'Forensic report / Board minutes / Auditor ADT-4 reference (if applicable)',
    ],
    steps: [
      'Processing Type: Non-STP Regulatory Investigation (MCA Screening → RoC Inspection u/s 206 or SFIO u/s 212).',
      'Classify exact allegation and quantify monetary impact (₹1 Cr+ triggers high-priority fraud focus).',
      'For statutory auditors detecting fraud ≥₹1 Cr, file Form ADT-4 electronically u/s 143(12)!',
      'Maintain confidentiality of complainant records where whistleblower protection applies.',
    ],
    errors: [
      {
        error: 'Submitting vague assertions with zero evidence index',
        cause: 'Treating SCP like an informal email.',
        fix: 'Index exact dates, CINs, bank trails, and transaction amounts so MCA can act immediately.',
      },
      {
        error: 'Using SCP for individual unpaid dividend disputes',
        cause: 'Over-escalating routine investor complaints.',
        fix: 'Use Form ICP for individual grievances and SCP strictly for systemic fraud/public-interest matters.',
      },
    ],
    examAngle:
      'High-yield Ch. XIV & Fraud triad: Sec. 143(12) (≥₹1 Cr → ADT-4 electronic!) ↔ Sec. 212 (SFIO investigation — cognizable, bail twin conditions u/s 212(6)) ↔ Sec. 447 (fraud ≥₹10L or 1% turnover: 6m–10y jail + 1×–3× fine!).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: SCP_VERIFY,
  }),
  computeFee: makeStandardSlabFee(SCP_VERIFY, 'MCA / SFIO · ₹0', 0),
  filingPurpose: (v) =>
    `SCP Serious Complaint (${String(v.allegationType || 'siphoning_funds')})`,
};

// ============================================================================
// 9. Form Refund — Application for Requesting Refund of MCA Fees Paid (Rule 10)
// ============================================================================
const REFUND_VERIFY =
  'VERIFY — ₹0 filing fee for Form Refund; Rule 10 applies 10% deduction slab on certain refunds (net 90% refundable) & processes direct bank NEFT credit.';

export const formRefundSchema: FormSchema = {
  formId: 'form-refund',
  formCode: 'Form Refund',
  title: 'Application for Requesting Refund of MCA Fees Paid',
  category: 'Other',
  section: 'Rule 10, Registration Offices & Fees Rules',
  rulesRef: 'Rule 10 / MCA V3 Refund Policy (Multiple / Incorrect / Excess Payment)',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: REFUND_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch28',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File promptly after SRN is marked Rejected / Invalid / Defective or duplicate payment is confirmed (subject to MCA limitation policy).',
    daysFromEvent: 90,
    source: 'RULE',
    eventLabel: 'Date of Original Fee Payment / Rejection',
    dateFieldKey: 'paymentDate',
    note: 'Refund credited directly via NEFT/ECS to claimant bank account matching IFSC.',
  }),
  sections: [
    {
      id: 'refund-core',
      title: 'Part A — Payment SRN & Refund Classification',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN (or Applicant Ref.)',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'parentSrn',
          label: 'SRN of Rejected / Invalid / Multiple Payment',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14') || getLatestFiledSrn(l, 'PAS-3'),
        },
        {
          key: 'refundType',
          label: 'Type of MCA Fee Refund',
          type: 'dropdown',
          required: true,
          defaultValue: 'multiple_payment',
          options: [
            { value: 'multiple_payment', label: 'Multiple / Duplicate Payment for Same Filing' },
            { value: 'incorrect_payment', label: 'Incorrect Payment (Wrong Form / Cancelled SRN)' },
            { value: 'excess_payment', label: 'Excess Fee Charged / System Calculation Error' },
          ],
        },
        {
          key: 'paymentDate',
          label: 'Date of Fee Payment / Challan',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'amountPaidInr',
          label: 'Gross Fee Amount Paid on Challan (INR)',
          type: 'amount',
          required: true,
          min: 1,
          defaultValue: 10000,
        },
      ],
    },
    {
      id: 'refund-bank',
      title: 'Part B — 10% Deduction Slab & Claimant Bank NEFT Details',
      fields: [
        {
          key: 'deduction10PctApplies',
          label: 'Apply Rule 10 10% Administrative Deduction Slab (checked for incorrect/certain voluntary refunds)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'claimantAccountName',
          label: 'Bank Account Holder Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Claimant Company Pvt Ltd',
        },
        {
          key: 'bankIfsc',
          label: 'Bank IFSC Code (11 characters)',
          type: 'text',
          required: true,
          pattern: IFSC_PATTERN,
          patternMessage: IFSC_MSG,
          placeholder: 'DEMO012345',
        },
        {
          key: 'bankAccountNumber',
          label: 'Bank Account Number',
          type: 'text',
          required: true,
          placeholder: '50200012345678',
        },
        {
          key: 'netRefundComputed',
          label: 'Net Refundable Amount (After 10% Slab Check)',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const gross = Number(v.amountPaidInr || 0);
            const deduct = v.deduction10PctApplies ? Math.round(gross * 0.1) : 0;
            const net = Math.max(0, gross - deduct);
            return deduct > 0
              ? `Gross: ${formatInr(gross)} − 10% Deduction: ${formatInr(deduct)} = Net Refund: ${formatInr(net)}`
              : `Gross: ${formatInr(gross)} | 0% Deduction → Net Refund: ${formatInr(net)}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'refund-challan',
      label: 'Original MCA Payment Challan(s) & Rejection / Duplicate Proof',
      description: 'Both SRN challans (for multiple payment) or RoC rejection screenshot.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'FormRefund_Challans.pdf',
    },
    {
      id: 'refund-cheque',
      label: 'Cancelled Cheque / Bank Mandate Copy & Board Authorisation',
      description: 'Matches exact IFSC and account holder name for direct NEFT credit.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'FormRefund_Cancelled_Cheque.pdf',
    },
  ],
  validators: [
    {
      id: 'refund-positive-amt',
      description: 'Gross fee amount must be greater than zero.',
      severity: 'error',
      check: (v) =>
        Number(v.amountPaidInr || 0) <= 0
          ? {
              ruleId: 'refund-positive-amt',
              severity: 'error',
              fieldKey: 'amountPaidInr',
              message: 'Enter a positive gross MCA challan fee amount for refund.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'form-refund',
    code: 'Form Refund',
    legalBasis: 'Rule 10, Companies (Registration Offices and Fees) Rules, 2014 & MCA V3 Refund Policy.',
    whenRequired: 'Filed on MCA V3 to reclaim duplicate/multiple payments, incorrect payments, or excess fee debits tied to an SRN (stamp duty refunds are generally NOT handled by MCA — claim via State Stamp Authority!).',
    dueDate: 'Event-driven after rejection / duplicate confirmation (file within 90 days recommended).',
    feesNote: '₹0 filing fee. Certain incorrect/voluntary refund claims attract a 10% administrative deduction slab.',
    attachments: [
      'Original MCA V3 payment challan(s) & SRN status screenshot',
      'Cancelled cheque matching IFSC/account holder & board authority',
    ],
    steps: [
      'Processing Type: Non-STP (MCA Accounts / Pay & Accounts Office verification → NEFT bank credit).',
      'Confirm BOTH SRNs show Paid (for multiple payment) and verify stamp duty vs ROC fee split.',
      'Select refund type, verify 10% deduction slab applicability, and enter exact IFSC/account number.',
      'Track refund status in MCA V3 Dashboard until NEFT UTR is generated.',
    ],
    errors: [
      {
        error: 'Claiming State Stamp Duty refund via MCA Form Refund',
        cause: 'Not separating MCA statutory fee from State stamp duty.',
        fix: 'MCA refunds ONLY central filing fees; claim unused stamp duty directly from the State Stamp Collectorate.',
      },
      {
        error: 'Bank account / IFSC mismatch with cancelled cheque',
        cause: 'Typo or third-party account entered.',
        fix: 'Use exact applicant/company bank account matching the attached cancelled cheque.',
      },
    ],
    examAngle:
      'Practical practice note: Multiple payment = 100% ROC fee refund (verify stamp duty separately!); remember MCA V3 Rule 10 resubmission rejections (after 2 tries) normally forfeit filing fees.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: REFUND_VERIFY,
  }),
  computeFee: makeStandardSlabFee(REFUND_VERIFY, 'MCA Refund · ₹0', 0),
  filingPurpose: (v) =>
    `Form Refund — ${String(v.refundType || 'multiple_payment')} (SRN ${String(v.parentSrn || '')})`,
};

export const NIDHI_MSME_COMPLAINTS_SCHEMAS: Record<string, FormSchema> = {
  'ndh-1': ndh1Schema,
  'ndh-2': ndh2Schema,
  'ndh-3': ndh3Schema,
  'ndh-4': ndh4Schema,
  'msme-form-1': msmeForm1Schema,
  'cfi-csr': cfiCsrSchema,
  icp: icpSchema,
  scp: scpSchema,
  'form-refund': formRefundSchema,
};
