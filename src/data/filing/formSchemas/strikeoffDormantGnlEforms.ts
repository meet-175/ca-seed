import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type { FormFeeComputation, FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso, isLedgerSmallCompany } from '../utils';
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
const DIN_PATTERN = '^(?:[0-9]{7}|[0-9]{8}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16})$';
const DIN_MSG = 'Enter a 7-digit dummy DIN (e.g., 0012345). Real DINs have 8 digits — shortened by 1 digit for privacy.';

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
// 1. STK-2 — Application to RoC (C-PACE) for Voluntary Strike-Off
// ============================================================================
const STK2_VERIFY =
  'VERIFY — Fixed ₹10,000 filing fee under Rule 4, Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016 (routed centrally via C-PACE; amended eff. 1 Jan 2026).';

export const stk2Schema: FormSchema = {
  formId: 'stk-2',
  formCode: 'STK-2',
  title: 'Application by Company to RoC (C-PACE) for Removal of Name / Strike-Off',
  category: 'Other',
  section: 'Sec. 248(2) & Sec. 249',
  rulesRef: 'Rule 4, Companies (Removal of Names) Rules, 2016 (amended eff. 1 Jan 2026)',
  effectiveFrom: '2016-12-26',
  status: 'VERIFIED',
  verifyNote: STK2_VERIFY,
  version: 'V3.3',
  defaultLinkedAssignment: 'ca-final-ch18',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'CA-certified Statement of Accounts (STK-8) must NOT be older than 30 days on the date of filing STK-2.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'STK-8 Statement of Accounts Date',
    dateFieldKey: 'stk8StatementDate',
    note: 'Processed centrally by C-PACE (Manesar). Amended Rules eff. 1 Jan 2026.',
  }),
  sections: [
    {
      id: 'stk2-core',
      title: 'Part A — C-PACE Eligibility & Statutory Ground (Sec. 248)',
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
          key: 'strikeOffGround',
          label: 'Ground for Voluntary Strike-Off u/s 248(1)',
          type: 'dropdown',
          required: true,
          defaultValue: 'not_carrying_2fy',
          options: [
            { value: 'no_commencement_1yr', label: 'Failed to commence business within 1 year of incorporation' },
            { value: 'not_carrying_2fy', label: 'Not carrying on business for 2 immediately preceding FYs (no MSC-1)' },
            { value: 'no_subscription_180d', label: 'Subscribers have not paid subscription money within 180 days (INC-20A)' },
          ],
        },
        {
          key: 'consentMode',
          label: 'Shareholder Approval Mode (Sec. 248(2))',
          type: 'dropdown',
          required: true,
          defaultValue: 'special_resolution',
          options: [
            { value: 'special_resolution', label: 'Special Resolution (MGT-14 filed)' },
            { value: 'consent_75pct', label: 'Written Consent of 75% Members in Terms of Paid-Up Capital' },
          ],
        },
        {
          key: 'mgt14Srn',
          label: 'Linked MGT-14 SRN (if Special Resolution passed)',
          type: 'text',
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'stk8StatementDate',
          label: 'STK-8 CA-Certified Statement of Accounts Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed STK-2 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'stk2-checks',
      title: 'Part B — Pre-Checks, Zero Liabilities & Sec. 249 Disqualifiers',
      fields: [
        {
          key: 'overdueFilingsCleared',
          label: 'All overdue AOC-4 & MGT-7 / MGT-7A returns filed up to end of preceding FY?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'totalLiabilitiesInr',
          label: 'Outstanding Liabilities as per STK-8 (must be ₹0)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.balanceSheet?.totalLiabilities || 0,
        },
        {
          key: 'noSec249Disqualifier',
          label: 'No Sec. 249 bar in last 3 months (no name/RO state change, property disposal, Sec. 230–232 scheme, or IBC)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'noPendingLitigation',
          label: 'No pending prosecution, compounding, or regulatory investigation?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'stk2EligibilitySummary',
          label: 'C-PACE Readiness, STK-8 Freshness & ₹10,000 Fee Check',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const age = diffDaysIso(
              String(v.stk8StatementDate || l.referenceDate),
              String(v.filingDate || l.referenceDate)
            );
            const liab = Number(v.totalLiabilitiesInr || 0);
            const okAge = age >= 0 && age <= 30;
            const flags: string[] = [];
            if (!okAge) flags.push(`STK-8 is ${age}d old (>30d limit)`);
            if (liab > 0) flags.push(`Liabilities ${formatInr(liab)} > ₹0`);
            if (!v.overdueFilingsCleared) flags.push('Overdue AOC-4/MGT-7 pending');
            if (!v.noSec249Disqualifier) flags.push('Sec. 249 3-month bar active');
            return flags.length > 0
              ? `BLOCKED: ${flags.join(' | ')}`
              : `ELIGIBLE for C-PACE · STK-8 age: ${age}d (≤30d) · Statutory Fee: ₹10,000`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'stk2-stk3',
      label: 'STK-3 Indemnity Bond (Duly Notarised by Every Director)',
      description: 'Joint & several indemnity bond by all directors covering post-strike-off liabilities.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'STK3_Indemnity_Bond.pdf',
    },
    {
      id: 'stk2-stk4',
      label: 'STK-4 Affidavit (By Every Director) & STK-8 Statement of Accounts',
      description: 'CA-certified STK-8 not older than 30 days showing NIL liabilities + SR / 75% consent.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'STK4_And_STK8_CA_Certified.pdf',
    },
    {
      id: 'stk2-consent',
      label: 'Copy of Special Resolution / 75% Members Consent & Board Resolution',
      description: 'Authorisation to file STK-2 with C-PACE plus NIL bank closure certificate.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'STK2_SR_And_75pct_Consent.pdf',
    },
  ],
  validators: [
    {
      id: 'stk2-nil-liab',
      description: 'Zero liabilities required before strike-off u/s 248(2).',
      severity: 'error',
      check: (v) =>
        Number(v.totalLiabilitiesInr || 0) > 0
          ? {
              ruleId: 'stk2-nil-liab',
              severity: 'error',
              fieldKey: 'totalLiabilitiesInr',
              message: 'All liabilities must be extinguished (₹0) before filing STK-2 with C-PACE.',
            }
          : null,
    },
    {
      id: 'stk2-sec249',
      description: 'Sec. 249 3-month disqualifiers strictly bar voluntary strike-off.',
      severity: 'error',
      check: (v) =>
        v.noSec249Disqualifier
          ? null
          : {
              ruleId: 'stk2-sec249',
              severity: 'error',
              fieldKey: 'noSec249Disqualifier',
              message: 'Cannot file STK-2 if any Sec. 249 event occurred in the preceding 3 months (name/RO change, scheme, IBC, property disposal).',
            },
    },
    {
      id: 'stk2-overdue',
      description: 'All overdue AOC-4 / MGT-7 returns must be filed first.',
      severity: 'error',
      check: (v) =>
        v.overdueFilingsCleared
          ? null
          : {
              ruleId: 'stk2-overdue',
              severity: 'error',
              fieldKey: 'overdueFilingsCleared',
              message: 'File all overdue AOC-4 and MGT-7/MGT-7A returns up to the preceding FY before filing STK-2.',
            },
    },
    {
      id: 'stk2-stk8-age',
      description: 'STK-8 must be dated within 30 days of filing.',
      severity: 'warning',
      check: (v, _a, l) => {
        const age = diffDaysIso(
          String(v.stk8StatementDate || l.referenceDate),
          String(v.filingDate || l.referenceDate)
        );
        return age > 30
          ? {
              ruleId: 'stk2-stk8-age',
              severity: 'warning',
              fieldKey: 'stk8StatementDate',
              message: `STK-8 statement is ${age} days old — C-PACE rejects statements older than 30 days.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'stk-2',
    code: 'STK-2',
    legalBasis: 'Sec. 248(2) & Sec. 249 read with Rule 4, Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016 (amended eff. 1 Jan 2026).',
    whenRequired:
      'Voluntary strike-off application filed centrally with C-PACE by an inactive company (or one that failed to commence business within 1 year) after extinguishing all liabilities.',
    dueDate: 'Event-driven; CA-certified STK-8 Statement of Accounts must be ≤ 30 days old on filing date.',
    feesNote: 'Fixed ₹10,000 fee (Rule 4). Section 8 companies CANNOT apply for voluntary strike-off u/s 248(2).',
    attachments: [
      'STK-3 Indemnity Bond (all directors, duly notarised / e-stamped)',
      'STK-4 Affidavit (all directors) & CA-certified STK-8 (≤30 days old)',
      'Special Resolution (MGT-14) or 75% paid-up capital consent & bank closure certificate',
      'Sectoral regulator NOC (RBI/SEBI/IRDAI) if applicable',
    ],
    steps: [
      'Processing Type: Non-STP (Centralised C-PACE processing → STK-6 public notice → STK-7 Gazette dissolution).',
      'Clear all overdue AOC-4 & MGT-7 returns, extinguish liabilities, and close bank accounts.',
      'Obtain SR / 75% consent, execute STK-3/STK-4, and get CA-certified STK-8 (≤30 days old).',
      'File STK-2 with ₹10,000 fee & monitor 30-day objection window after STK-6 publication.',
    ],
    errors: [
      {
        error: 'Attempting STK-2 within 3 months of a Sec. 249 event',
        cause: 'Changing name, shifting RO to another state, disposing property, or pursuing a scheme/IBC.',
        fix: 'Wait 3 clear months after the Sec. 249 disqualifying event (fine up to ₹1 lakh u/s 249(2)).',
      },
      {
        error: 'Stale STK-8 statement (>30 days) or unfiled AOC-4/MGT-7',
        cause: 'Resubmission delays pushing STK-8 past 30 days.',
        fix: 'Refresh CA-certified STK-8 before submission and clear all pending annual filings first.',
      },
    ],
    examAngle:
      'High-yield CA Final trio: Sec. 248(2) (₹10,000 fee, C-PACE, no Sec. 8 cos) + Sec. 249 (3-month bars, ₹1L fine) + Sec. 252 (NCLT restoration appeal: 3 yrs general / 20 yrs aggrieved member/creditor/workman). Cross-link: MGT-14 → STK-2 → STK-6 → STK-7.',
    effectiveFrom: '2016-12-26',
    status: 'VERIFIED',
    verifyNote: STK2_VERIFY,
  }),
  computeFee: (_values, _dueDate, _filingDate) => ({
    baseFee: 10000,
    additionalFee: 0,
    totalFee: 10000,
    displayLabel: '₹10,000 (Fixed C-PACE Voluntary Strike-Off Fee · Non-STP)',
    isPlaceholder: true,
    verifyNote: STK2_VERIFY,
    isOverdue: false,
    daysDelayed: 0,
  }),
  filingPurpose: (v) =>
    `STK-2 Voluntary Strike-Off via C-PACE (${String(v.consentMode || 'special_resolution')})`,
};

// ============================================================================
// 2. URC-1 — Part I Registration / Conversion u/s 366
// ============================================================================
const URC1_VERIFY =
  'VERIFY — Normal incorporation fee on authorised capital (Table I slabs) + linked SPICe+ fees; zero additional fee if filed within 30 days of URC-2 notice (after 21-day objection window).';

export const urc1Schema: FormSchema = {
  formId: 'urc-1',
  formCode: 'URC-1',
  title: 'Application by Partnership Firm / LLP / Society / Co-op for Registration as a Company (Part I)',
  category: 'Incorporation',
  section: 'Sec. 366',
  rulesRef: 'Rule 3, Companies (Authorised to Register) Rules, 2014',
  effectiveFrom: '2018-08-15',
  status: 'VERIFIED',
  verifyNote: URC1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch21',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of publication of URC-2 newspaper notice (must complete 21-day objection window before incorporation).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'URC-2 Newspaper Publication Date',
    dateFieldKey: 'urc2NoticeDate',
    note: 'Linked directly with SPICe+ Part B, INC-33 (e-MOA), and INC-34 (e-AOA).',
  }),
  sections: [
    {
      id: 'urc1-entity',
      title: 'Part A — Converting Entity Profile & Member Threshold',
      fields: [
        {
          key: 'sourceEntityType',
          label: 'Converting Entity Type (Part I, Ch. XXI)',
          type: 'dropdown',
          required: true,
          defaultValue: 'llp',
          options: [
            { value: 'llp', label: 'Limited Liability Partnership (LLP)' },
            { value: 'partnership_firm', label: 'Registered Partnership Firm' },
            { value: 'society', label: 'Registered Society' },
            { value: 'coop_society', label: 'Co-operative Society / Trust' },
          ],
        },
        {
          key: 'sourceEntityName',
          label: 'Existing Entity Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name || 'Acme Ventures LLP',
        },
        {
          key: 'proposedCompanyType',
          label: 'Proposed Company Class',
          type: 'dropdown',
          required: true,
          defaultValue: 'private_limited',
          options: [
            { value: 'private_limited', label: 'Private Company Limited by Shares (min 2 members)' },
            { value: 'public_limited', label: 'Public Company Limited by Shares (min 7 members)' },
            { value: 'sec8_guarantee', label: 'Section 8 / Company Limited by Guarantee' },
          ],
        },
        {
          key: 'memberCount',
          label: 'Total Number of Members / Partners (min 2 u/s 366)',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 2,
        },
        {
          key: 'spicePartBSrn',
          label: 'Linked SPICe+ Part B / Name Reservation SRN',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'SPICe'),
        },
      ],
    },
    {
      id: 'urc1-notice',
      title: 'Part B — URC-2 Newspaper Notice & Secured Creditor NOC',
      fields: [
        {
          key: 'urc2NoticeDate',
          label: 'URC-2 Newspaper Notice Publication Date (English + Vernacular)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed URC-1 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'securedCreditorsNoc',
          label: 'Written NOC obtained from ALL secured creditors (or NIL secured creditors)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'threeFourthConsent',
          label: 'Majority / 3/4th members agreed to register as a Part I company u/s 366(2)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'objectionWindowStatus',
          label: '21-Day URC-2 Objection Window & Member Eligibility Check',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const members = Number(v.memberCount || 0);
            const minReq = v.proposedCompanyType === 'public_limited' ? 7 : 2;
            const daysSinceNotice = diffDaysIso(
              String(v.urc2NoticeDate || l.referenceDate),
              String(v.filingDate || l.referenceDate)
            );
            const noticeOk = daysSinceNotice >= 21 && daysSinceNotice <= 30;
            const memberText = members >= minReq ? `Members OK (${members}≥${minReq})` : `LOW MEMBERS (${members}<${minReq})`;
            const winText =
              daysSinceNotice < 21
                ? `${21 - daysSinceNotice}d remaining in 21-day objection window`
                : noticeOk
                ? `Objection window CLOSED (${daysSinceNotice}d post-notice)`
                : `Notice ${daysSinceNotice}d old (>30d — republish check!)`;
            return `${memberText} | ${winText}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'urc1-urc2',
      label: 'URC-2 Newspaper Advertisements (English + Vernacular)',
      description: 'Clippings inviting objections within 21 days from publication date.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'URC2_Newspaper_Notice.pdf',
    },
    {
      id: 'urc1-creditor-noc',
      label: 'Secured Creditors Written NOC & Copy of Deed / Registration Cert.',
      description: 'Consent of every secured creditor + partnership deed / LLP agreement / society bylaws.',
      required: true,
      ledgerSource: 'charges',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'URC1_Creditor_NOC_And_Deed.pdf',
    },
    {
      id: 'urc1-members',
      label: 'List of Members, First Directors, Affidavits & Valuation/Assets Statement',
      description: 'Includes CA/CS declaration of compliance with Sec. 366 & undertaking regarding income tax.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'URC1_Members_And_Affidavits.pdf',
    },
  ],
  validators: [
    {
      id: 'urc1-min-members',
      description: 'Minimum 2 members (7 for Public Co.) required u/s 366.',
      severity: 'error',
      check: (v) => {
        const minReq = v.proposedCompanyType === 'public_limited' ? 7 : 2;
        return Number(v.memberCount || 0) < minReq
          ? {
              ruleId: 'urc1-min-members',
              severity: 'error',
              fieldKey: 'memberCount',
              message: `Minimum ${minReq} members required to convert into a ${v.proposedCompanyType === 'public_limited' ? 'Public' : 'Private / Sec. 8'} company u/s 366.`,
            }
          : null;
      },
    },
    {
      id: 'urc1-creditor-noc',
      description: 'Written NOC from all secured creditors is mandatory.',
      severity: 'error',
      check: (v) =>
        v.securedCreditorsNoc
          ? null
          : {
              ruleId: 'urc1-creditor-noc',
              severity: 'error',
              fieldKey: 'securedCreditorsNoc',
              message: 'Written NOC from all secured creditors (or NIL statement) is mandatory u/r 3(2).',
            },
    },
    {
      id: 'urc1-21day-window',
      description: 'Warn if filing before the 21-day URC-2 objection window expires.',
      severity: 'warning',
      check: (v, _a, l) => {
        const days = diffDaysIso(
          String(v.urc2NoticeDate || l.referenceDate),
          String(v.filingDate || l.referenceDate)
        );
        return days < 21
          ? {
              ruleId: 'urc1-21day-window',
              severity: 'warning',
              fieldKey: 'urc2NoticeDate',
              message: `Only ${days} day(s) elapsed since URC-2 notice; CRC requires expiry of the 21-day objection window.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'urc-1',
    code: 'URC-1',
    legalBasis: 'Sec. 366 (Part I, Chapter XXI) read with Rule 3, Companies (Authorised to Register) Rules, 2014.',
    whenRequired:
      'Filed along with SPICe+ to register an existing LLP, partnership firm, society, co-op society, or trust (≥2 members) as a company under the Companies Act, 2013.',
    dueDate: 'Within 30 days of URC-2 newspaper notice (after 21-day public objection window closes).',
    feesNote: 'Table I capital-slab normal fee + SPICe+ incorporation fee & stamp duty.',
    attachments: [
      'URC-2 English & Vernacular newspaper notice clippings',
      'Written NOC from all secured creditors',
      'Partnership deed / LLP agreement / society certificate & list of members',
      'Linked SPICe+ Part B, INC-33 (e-MOA), INC-34 (e-AOA) & INC-9',
    ],
    steps: [
      'Processing Type: Non-STP (Central Registration Centre — CRC review of deeds, NOCs & URC-2).',
      'Reserve name via SPICe+ Part A and publish URC-2 notice in English + vernacular newspapers.',
      'Wait 21 days for public objections; gather secured creditor NOCs and member consents.',
      'Submit URC-1 linked with SPICe+ Part B, INC-33 & INC-34; obtain COI with automatic asset/liability vesting (Sec. 368).',
    ],
    errors: [
      {
        error: 'Using old pre-2018 threshold of 7 members for private company',
        cause: 'Ignoring Companies (Amendment) Act, 2017 reducing min members to 2.',
        fix: '2 members suffice for a Private Co.; 7 remain mandatory for a Public Co.',
      },
      {
        error: 'Missing secured creditor NOC or premature filing before 21-day window',
        cause: 'Submitting immediately after newspaper publication.',
        fix: 'Verify 21 full days elapsed since URC-2 and attach every secured creditor’s signed NOC.',
      },
    ],
    examAngle:
      'Key Sec. 366–368 points: Min 2 members (amended 2017), automatic vesting of property without conveyance (Sec. 368), and 15-day intimation to original Registrar (RoF/RoS/LLP RoC) post-conversion! Cross-link: URC-2 → URC-1 → SPICe+ → INC-33/34.',
    effectiveFrom: '2018-08-15',
    status: 'VERIFIED',
    verifyNote: URC1_VERIFY,
  }),
  computeFee: makeStandardSlabFee(URC1_VERIFY, 'Non-STP · CRC Part I'),
  filingPurpose: (v) =>
    `URC-1 Part I Conversion (${String(v.sourceEntityType || 'llp').toUpperCase()} → Company)`,
};

// ============================================================================
// 3. GNL-1 — Application to Registrar of Companies (AGM Ext / Compounding)
// ============================================================================
const GNL1_VERIFY =
  'VERIFY — Dynamic fee based on authorised capital (Table I / Rule 12(2): ₹1,000–₹20,000 range for compounding / misc RoC applications; ₹500–₹2,000 typical AGM extension fee).';

export const gnl1Schema: FormSchema = {
  formId: 'gnl-1',
  formCode: 'GNL-1',
  title: 'Form for Filing an Application with Registrar of Companies',
  category: 'Other',
  section: 'Sec. 96(1), Sec. 441 & General',
  rulesRef: 'Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: GNL1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch28',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File BEFORE statutory AGM due date for Sec. 96(1) extension (max 3 months); event-driven for Sec. 441 compounding.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Board Resolution / Trigger Date',
    dateFieldKey: 'applicationDate',
    note: 'Processed by jurisdictional RoC (Non-STP). Note: First AGM CANNOT be extended u/s 96(1).',
  }),
  sections: [
    {
      id: 'gnl1-purpose',
      title: 'Part A — Application Category & Statutory Jurisdiction',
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
          key: 'applicationType',
          label: 'Purpose of GNL-1 Application',
          type: 'dropdown',
          required: true,
          defaultValue: 'agm_extension',
          options: [
            { value: 'agm_extension', label: 'Extension of Time for Holding AGM (Sec. 96(1) — max 3 months)' },
            { value: 'compounding_441', label: 'Compounding of Offences (Sec. 441 — routed via RoC to RD/NCLT)' },
            { value: 'scheme_amalgamation', label: 'Scheme of Amalgamation / Arrangement Notice' },
            { value: 'inspection_misc', label: 'Inspection / Other General Application to RoC' },
          ],
        },
        {
          key: 'isFirstAgm',
          label: 'Is this the company’s FIRST AGM after incorporation?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'applicationDate',
          label: 'Date of GNL-1 Application',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'originalAgmDueDate',
          label: 'Original AGM Due Date (typically 30 Sep)',
          type: 'date',
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'gnl1-details',
      title: 'Part B — Extension / Compounding Details & Fee Estimate',
      fields: [
        {
          key: 'requestedExtensionDays',
          label: 'Requested AGM Extension (Days — Max 90 days / 3 months)',
          type: 'number',
          min: 0,
          max: 120,
          defaultValue: 90,
        },
        {
          key: 'underlyingDefaultCured',
          label: 'If Sec. 441 Compounding: Has the underlying statutory default been made good?',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          key: 'groundsSummary',
          label: 'Special Reason / Grounds & Relief Sought',
          type: 'textarea',
          required: true,
          placeholder: 'e.g. Statutory audit delayed due to ERP migration / SAP cutover; seeking 3 months extension u/s 96(1) Third Proviso.',
        },
        {
          key: 'extendedAgmCalculator',
          label: 'AGM Extended Due Date & Statutory Cap Check',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const type = String(v.applicationType || 'agm_extension');
            if (type === 'agm_extension') {
              if (v.isFirstAgm) {
                return 'NOT PERMITTED — First AGM CANNOT be extended u/s 96(1) Third Proviso!';
              }
              const req = Number(v.requestedExtensionDays || 0);
              const capped = Math.min(90, Math.max(0, req));
              const newDate = addDaysIso(String(v.originalAgmDueDate || l.referenceDate), capped);
              return req > 90
                ? `EXCEEDS CAP (${req}d > 90d) | Statutory max 3 months → ${newDate}`
                : `Extended AGM Deadline: ${newDate} (+${capped}d, within 3-month cap)`;
            }
            return `Application: ${type.toUpperCase()} | Authorised Cap: ${formatInr(l.constitution.authorizedCapital || 0)}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'gnl1-br',
      label: 'Certified Board Resolution & Detailed Application / Petition',
      description: 'Specific special reasons (AGM ext.) or compounding petition with cure SRNs.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'GNL1_BR_And_Petition.pdf',
    },
    {
      id: 'gnl1-support',
      label: 'Supporting Evidence / Cure Filing SRNs (AOC-4, MGT-7, ADT-1, etc.)',
      description: 'Auditor confirmation letter (AGM delay) or proof default has been cured (Sec. 441).',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'GNL1_Supporting_Docs.pdf',
    },
  ],
  validators: [
    {
      id: 'gnl1-first-agm',
      description: 'First AGM cannot be extended u/s 96(1) Third Proviso.',
      severity: 'error',
      check: (v) =>
        v.applicationType === 'agm_extension' && v.isFirstAgm
          ? {
              ruleId: 'gnl1-first-agm',
              severity: 'error',
              fieldKey: 'isFirstAgm',
              message: 'Under Sec. 96(1) Third Proviso, RoC has NO power to extend the time for holding the FIRST AGM.',
            }
          : null,
    },
    {
      id: 'gnl1-ext-cap',
      description: 'AGM extension cannot exceed 3 months (90 days).',
      severity: 'error',
      check: (v) =>
        v.applicationType === 'agm_extension' && Number(v.requestedExtensionDays || 0) > 90
          ? {
              ruleId: 'gnl1-ext-cap',
              severity: 'error',
              fieldKey: 'requestedExtensionDays',
              message: 'RoC may grant AGM extension only up to a maximum of 3 months (90 days).',
            }
          : null,
    },
    {
      id: 'gnl1-cure-warn',
      description: 'Sec. 441 compounding normally requires curing the underlying default first.',
      severity: 'warning',
      check: (v) =>
        v.applicationType === 'compounding_441' && !v.underlyingDefaultCured
          ? {
              ruleId: 'gnl1-cure-warn',
              severity: 'warning',
              fieldKey: 'underlyingDefaultCured',
              message: 'RoC/RD will normally not compound an offence until the underlying default is made good.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'gnl-1',
    code: 'GNL-1',
    legalBasis: 'Sec. 96(1) Third Proviso, Sec. 441 & Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014.',
    whenRequired:
      'Filed with jurisdictional RoC for AGM extension (max 3 months), compounding of offences u/s 441 (where RD handles fine ≤₹25L, NCLT >₹25L), schemes, or miscellaneous RoC applications.',
    dueDate: 'AGM extension: BEFORE original AGM due date (30 Sep). Compounding: event-driven after curing default.',
    feesNote: 'Dynamic fee by authorised capital / purpose (typically ₹500–₹2,000 for AGM ext.; higher slabs for Sec. 441 compounding).',
    attachments: [
      'Certified Board Resolution approving application',
      'Detailed petition explaining special reasons / default facts',
      'Cure filing SRNs (Sec. 441) or statutory auditor delay note (Sec. 96)',
    ],
    steps: [
      'Processing Type: Non-STP (RoC reviews special reason & issues approval/rejection letter, or forwards Sec. 441 report to RD/NCLT).',
      'Select exact application purpose and attach Board Resolution + supporting evidence.',
      'Pay dynamic statutory fee and track RoC remarks on MCA V3.',
      'Post-compounding order: file INC-28 within 7 days of receiving RD/NCLT order u/s 441(3)(c).',
    ],
    errors: [
      {
        error: 'Applying for First AGM extension u/s 96(1)',
        cause: 'Overlooking the statutory bar on extending the first AGM.',
        fix: 'First AGM must be held within 9 months of end of first FY — zero extension allowed.',
      },
      {
        error: 'Filing GNL-1 for AGM extension AFTER 30 September',
        cause: 'Missing the original due date window.',
        fix: 'Submit well before 30 Sep; post-deadline default requires Sec. 441 compounding instead.',
      },
    ],
    examAngle:
      'Key Sec. 441 split: Offences punishable with fine ≤ ₹25 lakh → Regional Director; > ₹25 lakh → NCLT. Cross-link: Cure filing → GNL-1 → RD-1/NCLT → INC-28 (7 days!).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: GNL1_VERIFY,
  }),
  computeFee: (values, dueDate, filingDate, ledger) => {
    const auth = ledger.constitution.authorizedCapital || 0;
    const isCompounding = values.applicationType === 'compounding_441';
    const base = isCompounding ? Math.max(1000, calcTableINormalFee(auth) * 4) : calcTableINormalFee(auth);
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: base,
      additionalFee: 0,
      totalFee: base,
      displayLabel: `${formatInr(base)} (Dynamic ${isCompounding ? 'Sec. 441 Compounding' : 'RoC App.'} Fee · Non-STP)`,
      isPlaceholder: true,
      verifyNote: GNL1_VERIFY,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (v) =>
    `GNL-1 RoC Application — ${String(v.applicationType || 'agm_extension').toUpperCase()}`,
};

// ============================================================================
// 4. GNL-2 — Submission of Documents (Prospectus / Deposit Circular / Solvency)
// ============================================================================
const GNL2_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond statutory document deadline (Sec. 26 / 31 / 32 / 73).';

export const gnl2Schema: FormSchema = {
  formId: 'gnl-2',
  formCode: 'GNL-2',
  title: 'Form for Submission of Documents with the Registrar (Prospectus, Circular, Solvency)',
  category: 'Other',
  section: 'Sec. 26, 31, 32, 73 & Rule 12',
  rulesRef: 'Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: GNL2_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch28',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Prospectus valid 90 days post-filing (Sec. 26(8)); Deposit Circular filed ≥30 days before issue (Sec. 73).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Signing / Board Approval',
    dateFieldKey: 'documentDate',
    note: 'Covers Prospectus, Red Herring (3 days prior to offer), Shelf Prospectus, Deposit Circular & Solvency Declaration.',
  }),
  sections: [
    {
      id: 'gnl2-core',
      title: 'Part A — Document Classification & Statutory References',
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
          key: 'documentType',
          label: 'Type of Document Being Submitted',
          type: 'dropdown',
          required: true,
          defaultValue: 'prospectus_sec26',
          options: [
            { value: 'prospectus_sec26', label: 'Prospectus u/s 26 (Valid 90 days from delivery to RoC)' },
            { value: 'red_herring_sec32', label: 'Red Herring Prospectus u/s 32 (≥3 days before bid opens)' },
            { value: 'shelf_prospectus_sec31', label: 'Shelf Prospectus u/s 31 (Valid up to 1 year)' },
            { value: 'deposit_circular_dpt1', label: 'Circular / Advertisement for Inviting Deposits (Sec. 73 / DPT-1)' },
            { value: 'solvency_vol_liq', label: 'Declaration of Solvency (Voluntary Liquidation)' },
          ],
        },
        {
          key: 'documentDate',
          label: 'Date of Document / Directors’ Signature',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'GNL-2 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'issueOpenDate',
          label: 'Proposed Offer / Subscription Opening Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => addDaysIso(l.referenceDate, 10),
        },
      ],
    },
    {
      id: 'gnl2-val',
      title: 'Part B — Signatories, Experts’ Consent & Timeline Validator',
      fields: [
        {
          key: 'allDirectorsSigned',
          label: 'Signed by every Director / Proposed Director (or authorised attorney)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'expertConsentAttached',
          label: 'Written consent of experts (CA / CS / Valuer / Legal Counsel) obtained u/s 26(5)?',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          key: 'linkedResolutionSrn',
          label: 'Linked MGT-14 / Board Resolution SRN (if applicable)',
          type: 'text',
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'timelineCheck',
          label: 'Statutory Validity / Advance Filing Timeline Check',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const type = String(v.documentType || 'prospectus_sec26');
            const fDate = String(v.filingDate || l.referenceDate);
            const openDate = String(v.issueOpenDate || fDate);
            const gap = diffDaysIso(fDate, openDate);
            if (type === 'prospectus_sec26') {
              return `Prospectus valid until ${addDaysIso(fDate, 90)} (90d u/s 26(8)) | Opens in ${gap}d`;
            }
            if (type === 'red_herring_sec32') {
              return gap >= 3
                ? `RHP OK: Filed ${gap}d before bid opening (≥3d u/s 32(2))`
                : `RHP VIOLATION: Only ${gap}d lead time (need ≥3d before opening!)`;
            }
            if (type === 'deposit_circular_dpt1') {
              return gap >= 30
                ? `DPT-1 OK: Filed ${gap}d before circular issue (≥30d)`
                : `DPT-1 SHORTFALL: Only ${gap}d before issue (need ≥30d u/r 4(3))`;
            }
            return `Doc: ${type.toUpperCase()} | Gap to opening/trigger: ${gap}d`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'gnl2-doc',
      label: 'Signed Prospectus / Red Herring / Deposit Circular / Solvency Decl.',
      description: 'Complete signed statutory document delivered to RoC for public record.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'GNL2_Prospectus_Or_Circular.pdf',
    },
    {
      id: 'gnl2-consents',
      label: 'Experts’ Consent Letters, Power of Attorney & Auditors’ Report',
      description: 'Mandatory u/s 26(5) for prospectus or board approval / resolution for DPT-1.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'GNL2_Expert_Consents.pdf',
    },
  ],
  validators: [
    {
      id: 'gnl2-signed',
      description: 'Document must be signed by all directors / attorneys.',
      severity: 'error',
      check: (v) =>
        v.allDirectorsSigned
          ? null
          : {
              ruleId: 'gnl2-signed',
              severity: 'error',
              fieldKey: 'allDirectorsSigned',
              message: 'Under Sec. 26(4), every director/proposed director (or duly authorised attorney) must sign the prospectus.',
            },
    },
    {
      id: 'gnl2-rhp-lead',
      description: 'RHP must be filed ≥3 days before opening of subscription list.',
      severity: 'error',
      check: (v, _a, l) => {
        if (v.documentType !== 'red_herring_sec32') return null;
        const gap = diffDaysIso(
          String(v.filingDate || l.referenceDate),
          String(v.issueOpenDate || l.referenceDate)
        );
        return gap < 3
          ? {
              ruleId: 'gnl2-rhp-lead',
              severity: 'error',
              fieldKey: 'issueOpenDate',
              message: `Red Herring Prospectus must be filed ≥3 days prior to opening of subscription list (currently ${gap}d).`,
            }
          : null;
      },
    },
    {
      id: 'gnl2-dpt-lead',
      description: 'Warn if DPT-1 circular is issued less than 30 days after GNL-2 filing.',
      severity: 'warning',
      check: (v, _a, l) => {
        if (v.documentType !== 'deposit_circular_dpt1') return null;
        const gap = diffDaysIso(
          String(v.filingDate || l.referenceDate),
          String(v.issueOpenDate || l.referenceDate)
        );
        return gap < 30
          ? {
              ruleId: 'gnl2-dpt-lead',
              severity: 'warning',
              fieldKey: 'issueOpenDate',
              message: `Deposit circular (DPT-1) must be filed ≥30 days before issuing to members (currently ${gap}d).`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'gnl-2',
    code: 'GNL-2',
    legalBasis: 'Sec. 26, 31, 32, 73 & Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014.',
    whenRequired:
      'Filed to submit statutory public documents to the RoC: Prospectus (Sec. 26), RHP (Sec. 32), Shelf Prospectus (Sec. 31), Deposit Circular DPT-1 (Sec. 73), or Declaration of Solvency.',
    dueDate: 'Prospectus: issued within 90 days of filing. RHP: ≥3 days before bid opening. DPT-1: ≥30 days before issue.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier where applicable.',
    attachments: [
      'Signed Prospectus / RHP / Shelf Prospectus / DPT-1 Circular',
      'Written consents of experts (u/s 26(5)) & power of attorney',
      'Copy of material contracts / Board & Shareholder resolution',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing — immediate public record indexing upon DSC verification).',
      'Select exact statutory document category and verify advance lead time.',
      'Ensure every director (or authorised attorney) signs & attach expert consents.',
      'Track 90-day issuance validity u/s 26(8) (or 1-year validity for Shelf Prospectus u/s 31).',
    ],
    errors: [
      {
        error: 'Issuing prospectus >90 days after GNL-2 filing',
        cause: 'Delay in IPO/offer schedule post-RoC filing.',
        fix: 'Re-file fresh updated prospectus; issuing a stale prospectus invites Sec. 26(9) penalty.',
      },
      {
        error: 'Missing expert consent statement u/s 26(5)',
        cause: 'Including CA/Valuer report without signed non-withdrawal declaration.',
        fix: 'Attach explicit consent letter & confirm expert is not engaged in formation/promotion.',
      },
    ],
    examAngle:
      'Golden numbers u/s 26–32: Prospectus = valid 90 days; RHP = ≥3 days before opening; Shelf Prospectus = 1 year validity (with Information Memorandum PAS-2 for subsequent issues). Cross-link: MGT-14 → GNL-2 → PAS-3.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: GNL2_VERIFY,
  }),
  computeFee: makeStandardSlabFee(GNL2_VERIFY, 'STP · Document Submission'),
  filingPurpose: (v) =>
    `GNL-2 Submission — ${String(v.documentType || 'prospectus_sec26').toUpperCase()}`,
};

// ============================================================================
// 5. GNL-3 — Particulars of Officer Who Is in Default (Sec. 2(60))
// ============================================================================
const GNL3_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond 30 days of Board Resolution (Rule 12(2)).';

export const gnl3Schema: FormSchema = {
  formId: 'gnl-3',
  formCode: 'GNL-3',
  title: 'Particulars of Person(s) or Director(s) Charged or Specified u/s 2(60)',
  category: 'Other',
  section: 'Sec. 2(60)',
  rulesRef: 'Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: GNL3_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch28',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of passing Board Resolution charging/specifying (or revoking) the person u/s 2(60)(iii).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Board Resolution Date',
    dateFieldKey: 'boardResDate',
    note: 'Written consent of the nominated person is mandatory prior to filing GNL-3.',
  }),
  sections: [
    {
      id: 'gnl3-core',
      title: 'Part A — Filing Action & Board Nomination',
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
          key: 'filingAction',
          label: 'GNL-3 Action',
          type: 'dropdown',
          required: true,
          defaultValue: 'specify',
          options: [
            { value: 'specify', label: 'Specify / Charge Person u/s 2(60)(iii) (Officer in Default)' },
            { value: 'revoke', label: 'Revoke Earlier Specification (Change / Exit)' },
          ],
        },
        {
          key: 'boardResDate',
          label: 'Date of Board Resolution',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed GNL-3 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'complianceScope',
          label: 'Statutory Provision(s) / Compliance Domain Assigned',
          type: 'text',
          required: true,
          placeholder: 'e.g. Companies Act Sec. 92, 137 & Secretarial Compliances',
        },
      ],
    },
    {
      id: 'gnl3-person',
      title: 'Part B — Nominated Officer Details & Consent',
      fields: [
        {
          key: 'personName',
          label: 'Full Name of Nominated Officer / Director',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Compliance Officer',
        },
        {
          key: 'personDinOrPan',
          label: 'DIN (8 digits) of Director',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'writtenConsentObtained',
          label: 'Written consent of the nominated person obtained (mandatory for nomination)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'due30WindowCheck',
          label: '30-Day Filing Window & Liability Scope',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.boardResDate || l.referenceDate), 30);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const action = v.filingAction === 'revoke' ? 'REVOCATION' : 'NOMINATION';
            return `${action} | Due: ${due}${late > 0 ? ` | LATE ${late}d (addl fee applies)` : ' | On Time'}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'gnl3-br',
      label: 'Certified Copy of Board Resolution (Sec. 2(60)(iii))',
      description: 'Board resolution specifying exact person, scope, or revocation.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'GNL3_Board_Resolution.pdf',
    },
    {
      id: 'gnl3-consent',
      label: 'Signed Written Consent of the Nominated Person',
      description: 'Explicit acceptance of responsibility to act as specified officer u/s 2(60).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'GNL3_Written_Consent.pdf',
    },
  ],
  validators: [
    {
      id: 'gnl3-consent',
      description: 'Nomination u/s 2(60)(iii) requires explicit written consent.',
      severity: 'error',
      check: (v) =>
        v.filingAction === 'specify' && !v.writtenConsentObtained
          ? {
              ruleId: 'gnl3-consent',
              severity: 'error',
              fieldKey: 'writtenConsentObtained',
              message: 'A person CANNOT be designated Officer Who Is in Default u/s 2(60)(iii) without their written consent.',
            }
          : null,
    },
    {
      id: 'gnl3-late-warn',
      description: 'Warn if filed beyond 30 days of Board Resolution.',
      severity: 'warning',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.boardResDate || l.referenceDate), 30);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        return late > 0
          ? {
              ruleId: 'gnl3-late-warn',
              severity: 'warning',
              fieldKey: 'filingDate',
              message: `Filing is ${late} day(s) past the 30-day window from Board Resolution.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'gnl-3',
    code: 'GNL-3',
    legalBasis: 'Sec. 2(60)(iii) read with Rule 12(2), Companies (Registration Offices and Fees) Rules, 2014.',
    whenRequired:
      'Filed when the Board charges/specifies a person (with their consent) to be responsible for complying with particular provisions of the Act — shielding non-involved directors from default liability — or to revoke such nomination.',
    dueDate: 'Within 30 days of Board Resolution.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Certified Board Resolution charging / revoking the person u/s 2(60)',
      'Signed written consent of the nominated person (required for nomination)',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon DSC verification).',
      'Pass Board Resolution specifying exact statutory sections assigned.',
      'Obtain written consent from the person (cannot be forced unilaterally).',
      'File GNL-3 within 30 days; revoke immediately upon resignation/transfer of role.',
    ],
    errors: [
      {
        error: 'Forgetting to revoke GNL-3 after an officer resigns',
        cause: 'Updating DIR-12 without filing revocation in GNL-3.',
        fix: 'Always file GNL-3 (Revocation mode) concurrently when a designated officer exits.',
      },
      {
        error: 'Assuming GNL-3 shields Whole-Time Directors / KMPs automatically',
        cause: 'Misreading Sec. 2(60) sub-clauses (i)–(vii).',
        fix: 'WTDs & KMPs remain officers in default independently for certain statutory provisions.',
      },
    ],
    examAngle:
      'Exam favorite on Director Liability: Sec. 2(60)(vi) still catches any director aware of a contravention via Board proceedings who did not object, even if a GNL-3 nominee exists!',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: GNL3_VERIFY,
  }),
  computeFee: makeStandardSlabFee(GNL3_VERIFY, 'STP · Sec. 2(60)'),
  filingPurpose: (v) =>
    `GNL-3 Officer in Default (${v.filingAction === 'revoke' ? 'Revocation' : 'Nomination'})`,
};

// ============================================================================
// 6. GNL-4 — Addendum for Rectification of Defects or Incompleteness
// ============================================================================
const GNL4_VERIFY =
  'VERIFY — ₹0 separate filing fee for GNL-4 defect rectification addendum (linked to an already-paid parent SRN).';

export const gnl4Schema: FormSchema = {
  formId: 'gnl-4',
  formCode: 'GNL-4',
  title: 'Addendum for Rectification of Defects or Incompleteness',
  category: 'Other',
  section: 'Rule 10, Registration Offices & Fees Rules',
  rulesRef: 'Rule 10(2), Companies (Registration Offices and Fees) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: GNL4_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch28',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 15 days from the date of RoC defect / resubmission remark email.',
    daysFromEvent: 15,
    source: 'RULE',
    eventLabel: 'RoC Defect Remark Date',
    dateFieldKey: 'defectRemarkDate',
    note: 'Failure to rectify within allowed window marks parent SRN as Invalid / Not Taken on Record.',
  }),
  sections: [
    {
      id: 'gnl4-parent',
      title: 'Part A — Parent SRN & RoC Defect Notice Reference',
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
          key: 'parentFormCode',
          label: 'Parent RoC e-Form Code',
          type: 'text',
          required: true,
          placeholder: 'e.g. MGT-14, PAS-3, CHG-1, INC-22',
        },
        {
          key: 'parentSrn',
          label: 'Parent e-Form SRN (Under Resubmission)',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14') || getLatestFiledSrn(l, 'PAS-3'),
        },
        {
          key: 'defectRemarkDate',
          label: 'Date of RoC Defect / Resubmission Email',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'GNL-4 Addendum Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'gnl4-rectify',
      title: 'Part B — Rectification Details & 15-Day Clock',
      fields: [
        {
          key: 'resubmissionAttempt',
          label: 'Resubmission Attempt Number (max 2 attempts u/r 10)',
          type: 'number',
          required: true,
          min: 1,
          max: 3,
          defaultValue: 1,
        },
        {
          key: 'defectSummary',
          label: 'Summary of Defect(s) Rectified / Clarification Provided',
          type: 'textarea',
          required: true,
          placeholder: 'e.g. Attached missing certified Board Resolution with CTC signature & reconciled share premium calculation.',
        },
        {
          key: 'allAttachmentsUpdated',
          label: 'Confirmed all revised/missing attachments are clearly signed, dated & legible?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'rectificationDeadlineCheck',
          label: '15-Day Defect Cure Deadline & Attempt Status',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.defectRemarkDate || l.referenceDate), 15);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const att = Number(v.resubmissionAttempt || 1);
            return `Attempt #${att}/2 | Due: ${due}${late > 0 ? ` | LATE ${late}d (Invalidation Risk!)` : ' | Within 15-day window'}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'gnl4-revised-docs',
      label: 'Revised / Missing Attachments Addressing RoC Remarks',
      description: 'Point-by-point addendum plus fresh CTC/affidavits resolving every objection.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'GNL4_Rectified_Attachments.pdf',
    },
    {
      id: 'gnl4-reply',
      label: 'Clarification Letter Referencing Parent SRN & Defect Notice',
      description: 'Signed cover letter mapping each RoC remark to the enclosed corrected document.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'GNL4_Cover_Clarification.pdf',
    },
  ],
  validators: [
    {
      id: 'gnl4-max-attempts',
      description: 'Rule 10 allows max 2 resubmission opportunities.',
      severity: 'error',
      check: (v) =>
        Number(v.resubmissionAttempt || 1) > 2
          ? {
              ruleId: 'gnl4-max-attempts',
              severity: 'error',
              fieldKey: 'resubmissionAttempt',
              message: 'Under Rule 10, max 2 resubmissions are allowed — a 3rd defect marks the parent SRN as Invalid (fresh filing & fee needed).',
            }
          : null,
    },
    {
      id: 'gnl4-15day-warn',
      description: 'Warn if rectification exceeds 15 days from RoC remark.',
      severity: 'warning',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.defectRemarkDate || l.referenceDate), 15);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        return late > 0
          ? {
              ruleId: 'gnl4-15day-warn',
              severity: 'warning',
              fieldKey: 'filingDate',
              message: `Addendum is ${late} day(s) past the 15-day rectification window — parent SRN risks automatic invalidation.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'gnl-4',
    code: 'GNL-4',
    legalBasis: 'Rule 10(2), Companies (Registration Offices and Fees) Rules, 2014.',
    whenRequired:
      'Used to submit supplementary/corrected documents or clarifications when the RoC flags a Non-STP e-Form SRN as defective or incomplete (distinct from RD-GNL-5 for Regional Director applications).',
    dueDate: 'Within 15 days of RoC defect/resubmission remark email.',
    feesNote: '₹0 filing fee (links back to parent SRN). Fresh filing fee forfeits if invalidated after 2 failed attempts.',
    attachments: [
      'Point-by-point clarification letter citing parent SRN',
      'Corrected/missing statutory attachments (BR, SR, Valuation, affidavits)',
    ],
    steps: [
      'Processing Type: Non-STP Addendum (reviewed by the same RoC processing officer).',
      'Verify exact parent SRN and review every single defect line item.',
      'Upload legible, signed revised documents (never leave one remark unanswered!).',
      'Submit within 15 days; monitor final Approved vs Invalid status.',
    ],
    errors: [
      {
        error: 'Confusing GNL-4 (RoC forms) with RD-GNL-5 (RD applications)',
        cause: 'Using the wrong addendum form for RD-1 resubmissions.',
        fix: 'Use GNL-4 for RoC forms and RD-GNL-5 strictly for Regional Director applications.',
      },
      {
        error: 'Exceeding 2 resubmission attempts or 15 days',
        cause: 'Submitting partial fixes on attempt #1.',
        fix: 'Resolve ALL RoC objections completely in a single clean addendum.',
      },
    ],
    examAngle:
      'Compare pair: GNL-4 (RoC defect rectification, 15d, max 2 tries) vs RD-GNL-5 (RD defect rectification, 15d, max 2 tries). Once marked Invalid, original fees are forfeited!',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: GNL4_VERIFY,
  }),
  computeFee: makeStandardSlabFee(GNL4_VERIFY, 'Addendum · ₹0', 0),
  filingPurpose: (v) =>
    `GNL-4 Defect Rectification for SRN ${String(v.parentSrn || 'pending')}`,
};

// ============================================================================
// 7. ADJ — Memorandum of Appeal Against Adjudication Order (Sec. 454(5))
// ============================================================================
const ADJ_VERIFY =
  'VERIFY — Fixed Rule 4 appeal fee based on company type/size (₹2,500–₹5,000 placeholder; OPC/Small Co. capped lower). No fee condonation beyond 60-day strict limitation.';

export const adjSchema: FormSchema = {
  formId: 'adj',
  formCode: 'ADJ',
  title: 'Memorandum of Appeal Against Adjudication Order of RoC',
  category: 'Other',
  section: 'Sec. 454(5) & Sec. 446B',
  rulesRef: 'Rule 4, Companies (Adjudication of Penalties) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: ADJ_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch29',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Strict 60-day limitation period from the date of receipt of the certified RoC adjudication order (Sec. 454(5)).',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of Receipt of RoC Adjudication Order',
    dateFieldKey: 'orderReceiptDate',
    note: 'Appeal lies before the Regional Director (RD) having jurisdiction.',
  }),
  sections: [
    {
      id: 'adj-order',
      title: 'Part A — RoC Adjudication Order & 60-Day Limitation',
      fields: [
        {
          key: 'cin',
          label: 'Appellant Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'orderNumber',
          label: 'RoC Adjudication Order Number',
          type: 'text',
          required: true,
          placeholder: 'e.g. ROC-MUM/ADJ/2026-27/1245',
        },
        {
          key: 'orderReceiptDate',
          label: 'Date of Receipt of Certified RoC Order',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Appeal Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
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
            { value: 'northwestern_ahmedabad', label: 'RD North-Western Region (Ahmedabad)' },
            { value: 'southeastern_hyderabad', label: 'RD South-Eastern Region (Hyderabad)' },
            { value: 'northeastern_guwahati', label: 'RD North-Eastern Region (Guwahati)' },
          ],
        },
      ],
    },
    {
      id: 'adj-penalty',
      title: 'Part B — Penalty Challenge & Sec. 446B Lesser Penalty Cap',
      fields: [
        {
          key: 'penaltyImposedInr',
          label: 'Total Monetary Penalty Imposed by RoC (INR)',
          type: 'amount',
          required: true,
          min: 1,
          defaultValue: 200000,
        },
        {
          key: 'entityReliefClass',
          label: 'Sec. 446B Lesser Penalty Eligibility',
          type: 'dropdown',
          required: true,
          defaultValue: 'regular',
          options: [
            { value: 'regular', label: 'Regular Company (Full Statutory Cap)' },
            { value: 'small_opc_startup_pc', label: 'Small Co. / OPC / Start-up / Producer Co. (50% Cap u/s 446B)' },
          ],
        },
        {
          key: 'groundsOfAppeal',
          label: 'Grounds of Appeal & Relief Sought',
          type: 'textarea',
          required: true,
          placeholder: 'e.g. RoC failed to apply Sec. 446B 50% lesser penalty cap (max ₹2L company / ₹1L officer); default was inadvertent.',
        },
        {
          key: 'limitationAnd446bCheck',
          label: '60-Day Limitation & Sec. 446B Cap Calculator',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.orderReceiptDate || l.referenceDate), 60);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const pen = Number(v.penaltyImposedInr || 0);
            const isSmall = v.entityReliefClass === 'small_opc_startup_pc' || isLedgerSmallCompany(l);
            const capped = isSmall ? Math.min(200000, Math.round(pen * 0.5)) : pen;
            const timeText = late > 0 ? `TIME-BARRED (${late}d past 60d!)` : `Within 60d (Due: ${due})`;
            return `${timeText} | ${isSmall ? `Sec. 446B 50% Cap Target: ${formatInr(capped)} (max ₹2L Co./₹1L Officer)` : `Penalty Challenged: ${formatInr(pen)}`}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'adj-order-copy',
      label: 'Certified Copy of RoC Adjudication Order',
      description: 'Order passed u/s 454(3) along with proof of receipt date.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADJ_Certified_RoC_Order.pdf',
    },
    {
      id: 'adj-grounds',
      label: 'Memorandum of Appeal, Board Authorisation & Supporting Proof',
      description: 'Detailed grounds, Sec. 446B small company financial proof (if claimed), & cure SRNs.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'ADJ_Appeal_Memorandum.pdf',
    },
  ],
  validators: [
    {
      id: 'adj-60day-bar',
      description: 'Appeal u/s 454(5) has a strict 60-day limitation period.',
      severity: 'error',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.orderReceiptDate || l.referenceDate), 60);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        return late > 0
          ? {
              ruleId: 'adj-60day-bar',
              severity: 'error',
              fieldKey: 'filingDate',
              message: `Appeal is ${late} day(s) past the strict 60-day limitation period u/s 454(5) (from receipt of RoC order).`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'adj',
    code: 'ADJ',
    legalBasis: 'Sec. 454(5) & Sec. 446B read with Rule 4, Companies (Adjudication of Penalties) Rules, 2014.',
    whenRequired:
      'Filed by a company or officer in default aggrieved by a monetary penalty adjudication order passed by the RoC u/s 454(3), appealing to the Regional Director.',
    dueDate: 'Strict 60 days from the date of RECEIPT of the certified RoC order (not date of passing order).',
    feesNote: 'Rule 4 fixed appeal fee (₹2,500–₹5,000 placeholder; OPC/Small Co. eligible for lower fee slab).',
    attachments: [
      'Certified copy of RoC Adjudication Order & receipt proof',
      'Detailed Grounds of Appeal + Board Resolution',
      'Proof of default rectification & Sec. 446B small company eligibility (if applicable)',
    ],
    steps: [
      'Processing Type: Non-STP Quasi-Judicial (RD hearing → confirm, modify, or set aside penalty).',
      'Verify exact receipt date (starts the 60-day clock) and select correct jurisdictional RD.',
      'Highlight Sec. 446B lesser penalty cap (50%, max ₹2L company / ₹1L officer) where applicable.',
      'After RD order: pay final penalty within 90 days (else Sec. 454(8) criminal fine/imprisonment applies!).',
    ],
    errors: [
      {
        error: 'Counting 60 days from date of order instead of date of receipt',
        cause: 'Overlooking postal/email delivery timestamp.',
        fix: 'Sec. 454(5) counts strictly from receipt — preserve envelope/email header proof.',
      },
      {
        error: 'Forgetting Sec. 446B lesser penalty plea',
        cause: 'Not claiming Small Co. / OPC / Start-up status before RD.',
        fix: 'Attach FY balance sheet proving Paid-Up ≤₹4 Cr & Turnover ≤₹40 Cr (or amended thresholds).',
      },
    ],
    examAngle:
      'Super high-yield trio: Sec. 454(5) (60d appeal to RD) + Sec. 454(8) (failure to pay penalty within 90d → ₹25k–₹5L fine on co.; officer ₹25k–₹1L/6m jail!) + Sec. 446B (50% cap: max ₹2L co. / ₹1L officer).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: ADJ_VERIFY,
  }),
  computeFee: (values, dueDate, filingDate) => {
    const isSmall = values.entityReliefClass === 'small_opc_startup_pc';
    const base = isSmall ? 1000 : 2500;
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: base,
      additionalFee: 0,
      totalFee: base,
      displayLabel: `${formatInr(base)} (Rule 4 RD Appeal Fee · ${isSmall ? 'Small/OPC' : 'Regular'})`,
      isPlaceholder: true,
      verifyNote: ADJ_VERIFY,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (v) =>
    `ADJ Appeal vs Order ${String(v.orderNumber || '')} (${formatInr(Number(v.penaltyImposedInr || 0))})`,
};

// ============================================================================
// 8. MSC-1 — Application to Obtain Status of Dormant Company (Sec. 455(1))
// ============================================================================
const MSC1_VERIFY =
  'VERIFY — Table I capital-slab normal fee (₹200–₹600) for obtaining Dormant status u/s 455(1) & Rule 3.';

export const msc1Schema: FormSchema = {
  formId: 'msc-1',
  formCode: 'MSC-1',
  title: 'Application to Registrar for Obtaining Status of Dormant Company',
  category: 'Other',
  section: 'Sec. 455(1)',
  rulesRef: 'Rule 3, Companies (Miscellaneous) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: MSC1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch29',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File within 30 days of passing Special Resolution (post MGT-14) or obtaining 3/4th written shareholder consent.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'SR / 3/4th Consent Date',
    dateFieldKey: 'srDate',
    note: 'Upon approval, RoC issues Form MSC-2 Certificate of Dormant Status.',
  }),
  sections: [
    {
      id: 'msc1-core',
      title: 'Part A — Dormancy Basis & MGT-14 Cross-Link',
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
          key: 'dormancyBasis',
          label: 'Ground for Dormant Status u/s 455(1)',
          type: 'dropdown',
          required: true,
          defaultValue: 'inactive_2fy',
          options: [
            { value: 'inactive_2fy', label: 'Inactive Company (No business/significant accounting txns for 2 FYs)' },
            { value: 'future_project', label: 'Formed for a Future Project / Holding Asset or IP' },
          ],
        },
        {
          key: 'srDate',
          label: 'Special Resolution / 3/4th Consent Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'mgt14Srn',
          label: 'Linked MGT-14 SRN (Special Resolution)',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
      ],
    },
    {
      id: 'msc1-elig',
      title: 'Part B — Rule 3 Mandatory Eligibility Pre-Checks',
      fields: [
        {
          key: 'noInspectionOrProsecution',
          label: 'NO ongoing inspection, inquiry, investigation, or prosecution pending?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'noPublicDepositsDefault',
          label: 'NO public deposits outstanding or default in payment/interest?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'noStatutoryOrWorkmenDues',
          label: 'NO unpaid statutory taxes, duties, cess, or workmen dues?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'isListedEntity',
          label: 'Are the company’s securities listed on any stock exchange?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'msc1EligibilityComputed',
          label: 'Rule 3 Dormancy Eligibility Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const blocks: string[] = [];
            if (!v.noInspectionOrProsecution) blocks.push('Pending inspection/prosecution');
            if (!v.noPublicDepositsDefault) blocks.push('Public deposits outstanding');
            if (!v.noStatutoryOrWorkmenDues) blocks.push('Unpaid statutory/workmen dues');
            if (v.isListedEntity) blocks.push('Listed entities ineligible u/r 3');
            return blocks.length > 0
              ? `INELIGIBLE: ${blocks.join(' | ')}`
              : 'ELIGIBLE — RoC issues MSC-2 certificate (max 5 consecutive FYs)';
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'msc1-soa',
      label: 'CA-Certified Statement of Affairs & Auditor Certificate',
      description: 'Statement of assets/liabilities duly certified by Chartered Accountant in practice.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MSC1_CA_Statement_Of_Affairs.pdf',
    },
    {
      id: 'msc1-sr',
      label: 'Certified Special Resolution (or 3/4th Consent) & No-Default Declarations',
      description: 'Includes confirmation of nil disputes, nil unpaid dues, and prior lender consent if secured loan exists.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'MSC1_SR_And_Declarations.pdf',
    },
  ],
  validators: [
    {
      id: 'msc1-rule3-bars',
      description: 'Enforce Rule 3 eligibility bars (no prosecution, deposits, unpaid dues, or listing).',
      severity: 'error',
      check: (v) => {
        if (v.isListedEntity) {
          return {
            ruleId: 'msc1-rule3-bars',
            severity: 'error',
            fieldKey: 'isListedEntity',
            message: 'Listed companies (India or abroad) are barred from applying for dormant status u/r 3.',
          };
        }
        if (!v.noInspectionOrProsecution || !v.noPublicDepositsDefault || !v.noStatutoryOrWorkmenDues) {
          return {
            ruleId: 'msc1-rule3-bars',
            severity: 'error',
            fieldKey: 'noInspectionOrProsecution',
            message: 'Confirm NO pending inspection/prosecution, NO outstanding public deposits, and NO unpaid statutory/workmen dues u/r 3.',
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'msc-1',
    code: 'MSC-1',
    legalBasis: 'Sec. 455(1) read with Rule 3, Companies (Miscellaneous) Rules, 2014.',
    whenRequired:
      'Filed by a future-project/IP-holding company or an inactive company (no significant accounting transactions for 2 FYs) seeking Dormant status (granted in Form MSC-2).',
    dueDate: 'Event-driven after passing Special Resolution (MGT-14) or obtaining 3/4th written consent.',
    feesNote: 'Table I capital-slab normal fee (₹200–₹600).',
    attachments: [
      'CA-certified Statement of Affairs',
      'Certified Special Resolution / 3/4th consent (MGT-14 SRN)',
      'Certificate of no pending disputes / unpaid statutory or workmen dues',
    ],
    steps: [
      'Processing Type: Non-STP (RoC verifies Rule 3 bars & issues Certificate in Form MSC-2).',
      'Confirm zero disqualifiers (unlisted, no deposits, no unpaid dues, no prosecution).',
      'Pass SR (file MGT-14) or get 3/4th written consent; attach CA Statement of Affairs.',
      'Once dormant, file annual MSC-3 by 30 April every year (max 5 consecutive FYs!).',
    ],
    errors: [
      {
        error: 'Treating ROC fees or office maintenance payments as "significant accounting transactions"',
        cause: 'Misreading Explanation (ii) to Sec. 455(1).',
        fix: '4 items are EXCLUDED: MCA fees, compliance payments, allotment of shares for Act compliance, and office/records maintenance.',
      },
      {
        error: 'Forgetting maximum 5-consecutive-year dormancy cap',
        cause: 'Failing to plan reactivation in MSC-4 before year 5.',
        fix: 'Companies dormant >5 consecutive FYs face compulsory strike-off u/s 455(6).',
      },
    ],
    examAngle:
      'Dormant pipeline: MGT-14 → MSC-1 → MSC-2 (Certificate) → Annual MSC-3 (30 April) → MSC-4 (reactivate ≤5 FYs) [else strike-off u/s 455(6)!].',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: MSC1_VERIFY,
  }),
  computeFee: makeStandardSlabFee(MSC1_VERIFY, 'Non-STP · Sec. 455(1)'),
  filingPurpose: (v) =>
    `MSC-1 Dormant Status Application (${String(v.dormancyBasis || 'inactive_2fy')})`,
};

// ============================================================================
// 9. MSC-3 — Return of Dormant Company (Sec. 455(5) & Rule 7)
// ============================================================================
const MSC3_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond 30 April (30 days from close of FY).';

export const msc3Schema: FormSchema = {
  formId: 'msc-3',
  formCode: 'MSC-3',
  title: 'Return of Dormant Company',
  category: 'Annual',
  section: 'Sec. 455(5)',
  rulesRef: 'Rule 7, Companies (Miscellaneous) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: MSC3_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch29',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: 'Annually within 30 days from the close of each financial year (on or before 30 April).',
    monthDay: '04-30',
    source: 'RULE',
    eventLabel: 'Close of Financial Year (31 March)',
  }),
  sections: [
    {
      id: 'msc3-core',
      title: 'Part A — Financial Year, Min Directors & 5-Year Cap Check',
      fields: [
        {
          key: 'cin',
          label: 'Dormant Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'reportingFy',
          label: 'Financial Year',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2025-26',
        },
        {
          key: 'companyClass',
          label: 'Company Class (Minimum Directors Check u/s 455(3))',
          type: 'dropdown',
          required: true,
          defaultValue: 'private',
          options: [
            { value: 'private', label: 'Private Company (min 2 directors)' },
            { value: 'public', label: 'Public Company (min 3 directors)' },
            { value: 'opc', label: 'One Person Company (min 1 director)' },
          ],
        },
        {
          key: 'activeDirectorsCount',
          label: 'Number of Active Directors on Board',
          type: 'number',
          required: true,
          min: 0,
          ledgerPrefill: (l) => Math.max(1, l.directors.length),
        },
        {
          key: 'consecutiveDormantYears',
          label: 'Consecutive Years as Dormant Company (Strike-Off Warning at Year 5)',
          type: 'number',
          required: true,
          min: 1,
          max: 10,
          defaultValue: 2,
        },
      ],
    },
    {
      id: 'msc3-fin',
      title: 'Part B — Audited Financial Position & Compliance',
      fields: [
        {
          key: 'totalAssetsInr',
          label: 'Total Assets (CA-Audited Position, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.balanceSheet?.totalAssets || 0,
        },
        {
          key: 'netWorthInr',
          label: 'Net Worth (INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.balanceSheet?.netWorth || 0,
        },
        {
          key: 'noSignificantTxns',
          label: 'Confirmed NO significant accounting transactions during the FY?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'dormantComplianceComputed',
          label: 'Min Directors, 30 April Deadline & Sec. 455(6) Strike-Off Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const cls = String(v.companyClass || 'private');
            const minDir = cls === 'public' ? 3 : cls === 'opc' ? 1 : 2;
            const dirs = Number(v.activeDirectorsCount || 0);
            const yrs = Number(v.consecutiveDormantYears || 1);
            const dirStatus = dirs >= minDir ? `Directors OK (${dirs}≥${minDir})` : `SHORTFALL (${dirs}<${minDir})`;
            const yrStatus = yrs >= 5 ? '⚠️ 5-YR CAP HIT — Strike-Off Risk u/s 455(6)!' : `Year ${yrs}/5`;
            return `${dirStatus} | ${yrStatus} | Due: 30 April`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'msc3-fs',
      label: 'CA-Audited Financial Position Statement (Rule 7)',
      description: 'Certified balance sheet position signed by Chartered Accountant in practice.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MSC3_Audited_Position_FY26.pdf',
    },
    {
      id: 'msc3-br',
      label: 'Board Resolution Approving MSC-3 Return',
      description: 'Certified extract authorising filing before 30 April.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'MSC3_Board_Resolution.pdf',
    },
  ],
  validators: [
    {
      id: 'msc3-min-dir',
      description: 'Dormant companies must maintain minimum statutory directors u/s 455(3).',
      severity: 'error',
      check: (v) => {
        const cls = String(v.companyClass || 'private');
        const minDir = cls === 'public' ? 3 : cls === 'opc' ? 1 : 2;
        return Number(v.activeDirectorsCount || 0) < minDir
          ? {
              ruleId: 'msc3-min-dir',
              severity: 'error',
              fieldKey: 'activeDirectorsCount',
              message: `Dormant ${cls.toUpperCase()} company must maintain at least ${minDir} director(s) u/s 455(3).`,
            }
          : null;
      },
    },
    {
      id: 'msc3-5yr-warn',
      description: 'Warn when approaching or exceeding 5 consecutive dormant years u/s 455(6).',
      severity: 'warning',
      check: (v) =>
        Number(v.consecutiveDormantYears || 1) >= 5
          ? {
              ruleId: 'msc3-5yr-warn',
              severity: 'warning',
              fieldKey: 'consecutiveDormantYears',
              message: 'Company has remained dormant for 5 consecutive years — RoC SHALL initiate strike-off u/s 455(6) unless MSC-4 is filed immediately!',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'msc-3',
    code: 'MSC-3',
    legalBasis: 'Sec. 455(5) read with Rule 7, Companies (Miscellaneous) Rules, 2014.',
    whenRequired: 'Annual return filed by EVERY dormant company reflecting its financial position audited by a Chartered Accountant in practice.',
    dueDate: 'Annually within 30 days of close of FY (30 April).',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Financial position statement duly audited by a CA in practice',
      'Board Resolution approving the annual return',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon DSC verification).',
      'Confirm minimum director count (3 Public / 2 Private / 1 OPC) — rotation rules do NOT apply to dormant cos.',
      'Check if significant accounting transactions occurred (if yes, file MSC-4 within 7 days!).',
      'File MSC-3 on or before 30 April; monitor 5-consecutive-year strike-off clock.',
    ],
    errors: [
      {
        error: 'Missing 30 April deadline (confusing with AOC-4/MGT-7 Oct–Nov cycle)',
        cause: 'Applying active-company calendar to a dormant company.',
        fix: 'MSC-3 is strictly due 30 April every year (30 days from 31 March).',
      },
      {
        error: 'Staying dormant beyond 5 consecutive FYs',
        cause: 'Failing to track dormancy anniversary.',
        fix: 'File MSC-4 to reactivate before year 5 ends to avoid forced strike-off u/s 455(6).',
      },
    ],
    examAngle:
      'Dormant exemptions: Min 2 Board meetings/yr (1 per half-year, gap ≥90d), no cash flow statement required, no auditor rotation (Sec. 139(2))! Cross-link: MSC-1 → MSC-3 (30 Apr) → MSC-4.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: MSC3_VERIFY,
  }),
  computeFee: makeStandardSlabFee(MSC3_VERIFY, 'STP · Annual 30 Apr'),
  filingPurpose: (v) =>
    `MSC-3 Dormant Annual Return (${String(v.reportingFy || 'FY 2025-26')})`,
};

// ============================================================================
// 10. MSC-4 — Application for Seeking Active Company Status (Sec. 455(5))
// ============================================================================
const MSC4_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× late fee if triggered beyond 7 days of significant accounting transaction (Rule 8(2)).';

export const msc4Schema: FormSchema = {
  formId: 'msc-4',
  formCode: 'MSC-4',
  title: 'Application for Seeking Status of Active Company',
  category: 'Other',
  section: 'Sec. 455(5)',
  rulesRef: 'Rule 8, Companies (Miscellaneous) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: MSC4_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch29',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File within 7 days if a significant accounting transaction occurred (else prior to completing 5 consecutive dormant FYs).',
    daysFromEvent: 7,
    source: 'RULE',
    eventLabel: 'Board Resolution / Transaction Trigger Date',
    dateFieldKey: 'triggerDate',
    note: 'Mandatory prerequisite: attach latest MSC-3 for the FY up to application date.',
  }),
  sections: [
    {
      id: 'msc4-core',
      title: 'Part A — Reactivation Trigger & MSC-3 Cross-Link',
      fields: [
        {
          key: 'cin',
          label: 'Dormant Company CIN',
          type: 'text',
          required: true,
          pattern: CIN_PATTERN,
          patternMessage: CIN_MSG,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'reactivationReason',
          label: 'Reason for Seeking Active Status',
          type: 'dropdown',
          required: true,
          defaultValue: 'resume_business',
          options: [
            { value: 'resume_business', label: 'Voluntary — Commencing / Resuming Business Operations' },
            { value: 'approaching_5yr', label: 'Approaching 5 Consecutive FYs Limit (Avoid Strike-Off u/s 455(6))' },
            { value: 'significant_txn', label: 'Significant Accounting Transaction Occurred (Rule 8(2) — 7d window)' },
          ],
        },
        {
          key: 'triggerDate',
          label: 'Date of Board Resolution / Significant Transaction',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed MSC-4 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'latestMsc3Srn',
          label: 'Latest MSC-3 Return SRN (Up to Application Date)',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MSC-3'),
        },
      ],
    },
    {
      id: 'msc4-checks',
      title: 'Part B — Statutory Readiness & Fee Check',
      fields: [
        {
          key: 'msc3UpToDateAttached',
          label: 'Confirmed MSC-3 return filed/attached for the FY up to application date (Rule 8(1))?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'boardResPassed',
          label: 'Board Resolution approving reactivation passed?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'authorizedCapitalInr',
          label: 'Authorised Capital (for Table I Fee Slab, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.constitution.authorizedCapital || 0,
        },
        {
          key: 'msc4FeeAndWindow',
          label: 'Estimated Fee & Rule 8(2) Clock Status',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const fee = calcTableINormalFee(Number(v.authorizedCapitalInr || l.constitution.authorizedCapital || 0));
            const days = diffDaysIso(String(v.triggerDate || l.referenceDate), String(v.filingDate || l.referenceDate));
            const clock =
              v.reactivationReason === 'significant_txn' && days > 7
                ? `LATE ${days - 7}d past 7d Rule 8(2) window!`
                : `Elapsed: ${Math.max(0, days)}d`;
            return `Base Fee: ${formatInr(fee)} | ${clock} → RoC issues MSC-5 Active Certificate`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'msc4-msc3',
      label: 'Latest MSC-3 Return (Up to Application Date)',
      description: 'Mandatory attachment under Rule 8(1) showing financial position up to reactivation.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MSC4_Latest_MSC3_Return.pdf',
    },
    {
      id: 'msc4-br',
      label: 'Certified Copy of Board Resolution Approving Active Status',
      description: 'Authorising directors to submit MSC-4 and resume full statutory filings.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'MSC4_Board_Resolution.pdf',
    },
  ],
  validators: [
    {
      id: 'msc4-msc3-req',
      description: 'MSC-3 up to application date is mandatory u/r 8(1).',
      severity: 'error',
      check: (v) =>
        v.msc3UpToDateAttached
          ? null
          : {
              ruleId: 'msc4-msc3-req',
              severity: 'error',
              fieldKey: 'msc3UpToDateAttached',
              message: 'Under Rule 8(1), MSC-4 MUST be accompanied by MSC-3 for the financial year up to the date of application.',
            },
    },
    {
      id: 'msc4-7day-warn',
      description: 'Warn if triggered by significant accounting txn and filed >7 days late.',
      severity: 'warning',
      check: (v, _a, l) => {
        if (v.reactivationReason !== 'significant_txn') return null;
        const days = diffDaysIso(String(v.triggerDate || l.referenceDate), String(v.filingDate || l.referenceDate));
        return days > 7
          ? {
              ruleId: 'msc4-7day-warn',
              severity: 'warning',
              fieldKey: 'filingDate',
              message: `Application is ${days - 7} day(s) past the 7-day Rule 8(2) window after a significant accounting transaction.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'msc-4',
    code: 'MSC-4',
    legalBasis: 'Sec. 455(5) read with Rule 8, Companies (Miscellaneous) Rules, 2014.',
    whenRequired:
      'Filed by a dormant company seeking to return to Active status — voluntarily, before completing 5 consecutive dormant FYs, or within 7 days of performing any significant accounting transaction.',
    dueDate: 'Within 7 days of significant accounting transaction (Rule 8(2)); else before completing 5 consecutive dormant FYs.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier.',
    attachments: [
      'Return in Form MSC-3 for the FY up to application date',
      'Certified Board Resolution approving reactivation',
    ],
    steps: [
      'Processing Type: Non-STP (RoC verifies latest MSC-3 & issues Form MSC-5 Active Status Certificate).',
      'Update MSC-3 return up to application date and pass Board Resolution.',
      'Submit MSC-4 with MSC-3 SRN & attachments.',
      'Post MSC-5 approval: resume full AOC-4, MGT-7, Cash Flow & Board meeting cycle.',
    ],
    errors: [
      {
        error: 'Submitting MSC-4 without latest interim MSC-3',
        cause: 'Attaching only previous FY’s MSC-3.',
        fix: 'Rule 8(1) mandates MSC-3 covering the current period up to the date of MSC-4.',
      },
      {
        error: 'Delaying past 7 days after a business transaction',
        cause: 'Not realising a single sales invoice destroys dormant status.',
        fix: 'Track bank/invoice activity strictly and file MSC-4 within 7 days u/r 8(2).',
      },
    ],
    examAngle:
      'Full lifecycle: MSC-1 (apply) → MSC-2 (dormant cert.) → MSC-3 (annual 30 Apr) → MSC-4 (reactivate) → MSC-5 (active cert.). Remember 7-day mandatory reactivation trigger u/r 8(2)!',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: MSC4_VERIFY,
  }),
  computeFee: makeStandardSlabFee(MSC4_VERIFY, 'Non-STP · Sec. 455(5)'),
  filingPurpose: (v) =>
    `MSC-4 Active Status Application (${String(v.reactivationReason || 'resume_business')})`,
};

// ============================================================================
// 11. CG-1 — Application / Condonation of Delay with Central Government (Sec. 460)
// ============================================================================
const CG1_VERIFY =
  'VERIFY — Fixed Rule 12 CG application fee (₹1,000–₹2,500 placeholder by capital slab/category; separate normal + additional fees apply on delayed form once condoned).';

export const cg1Schema: FormSchema = {
  formId: 'cg-1',
  formCode: 'CG-1',
  title: 'Application / Documents Filed with Central Government (Sec. 460 Condonation)',
  category: 'Other',
  section: 'Sec. 460 & Sec. 197',
  rulesRef: 'Rule 12, Companies (Registration Offices and Fees) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: CG1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch29',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Event-driven application filed immediately upon discovering statutory delay beyond allowed window u/s 460.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Discovery / Board Resolution',
    dateFieldKey: 'applicationDate',
    note: 'Upon CG condonation order, file INC-28 + the delayed form with normal & additional fees.',
  }),
  sections: [
    {
      id: 'cg1-core',
      title: 'Part A — CG Section & Delayed Form Reference',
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
          key: 'cgApplicationType',
          label: 'Section / Purpose of CG-1 Filing',
          type: 'dropdown',
          required: true,
          defaultValue: 'condonation_460',
          options: [
            { value: 'condonation_460', label: 'Sec. 460 — Condonation of Delay in Filing Document / Application' },
            { value: 'remuneration_197', label: 'Sec. 197 / Other Central Government Approval' },
            { value: 'other_cg_relief', label: 'Other Statutory Representation to MCA / Central Government' },
          ],
        },
        {
          key: 'delayedFormCode',
          label: 'Delayed Form / Resolution Reference',
          type: 'text',
          required: true,
          placeholder: 'e.g. MGT-14, PAS-3, CHG-1, INC-22',
        },
        {
          key: 'originalDueDate',
          label: 'Original Statutory Due Date of Delayed Form',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'applicationDate',
          label: 'Date of CG-1 Condonation Application',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
      ],
    },
    {
      id: 'cg1-reason',
      title: 'Part B — Delay Calculation, Condonation Grounds & Affidavit',
      fields: [
        {
          key: 'delayCategory',
          label: 'Primary Reason for Delay',
          type: 'dropdown',
          required: true,
          defaultValue: 'inadvertence',
          options: [
            { value: 'inadvertence', label: 'Inadvertence / Oversight by Company Staff' },
            { value: 'technical_mca', label: 'MCA V3 Portal Technical Error / DSC Issue' },
            { value: 'medical_emergency', label: 'Medical / Force Majeure / Change in KMP' },
            { value: 'audit_litigation', label: 'Pending Audit / Court Restraint / Restructuring' },
          ],
        },
        {
          key: 'condonationGrounds',
          label: 'Detailed Facts & Sufficient Cause Explanation',
          type: 'textarea',
          required: true,
          placeholder: 'Explain exact chronology of events, proof of bona fide intent, and confirm no stakeholder prejudice.',
        },
        {
          key: 'affidavitAndDraftAttached',
          label: 'Notarised Director Affidavit verifying application + draft delayed form ready?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'delayDaysComputed',
          label: 'Calculated Delay Days & Post-Order Pipeline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const orig = String(v.originalDueDate || l.referenceDate);
            const app = String(v.applicationDate || l.referenceDate);
            const delay = Math.max(0, diffDaysIso(orig, app));
            return `Delay: ${delay} day(s) | Post CG Order: File INC-28 + ${String(v.delayedFormCode || 'delayed form')}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'cg1-affidavit',
      label: 'Notarised Affidavit Verifying Application & Board Resolution',
      description: 'Sworn director affidavit attesting facts of delay + certified Board Resolution.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CG1_Affidavit_And_BR.pdf',
    },
    {
      id: 'cg1-draft-form',
      label: 'Copy of Draft Delayed Form / Resolution & Evidence of Cause',
      description: 'Signed draft of delayed resolution/form + technical error screenshots or tickets (if applicable).',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CG1_Draft_Form_And_Evidence.pdf',
    },
  ],
  validators: [
    {
      id: 'cg1-affidavit-req',
      description: 'Affidavit & draft delayed form are mandatory for Sec. 460.',
      severity: 'error',
      check: (v) =>
        v.affidavitAndDraftAttached
          ? null
          : {
              ruleId: 'cg1-affidavit-req',
              severity: 'error',
              fieldKey: 'affidavitAndDraftAttached',
              message: 'Attach notarised director affidavit verifying facts and prepare the draft delayed form before filing CG-1.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'cg-1',
    code: 'CG-1',
    legalBasis: 'Sec. 460 (Condonation of Delay) read with Rule 12, Companies (Registration Offices and Fees) Rules, 2014.',
    whenRequired:
      'Filed with Central Government (MCA HQ) requesting condonation of delay beyond statutory windows (e.g., >300 days on MGT-14) or other statutory CG approvals not mapped to a dedicated e-form.',
    dueDate: 'Event-driven immediately upon identifying delay beyond permissible statutory window.',
    feesNote: 'Rule 12 CG application fee (₹1,000–₹2,500 placeholder). Additional fees & condonation costs apply separately on delayed form.',
    attachments: [
      'Certified Board Resolution authorising CG-1 application',
      'Notarised Affidavit of Director verifying petition facts',
      'Draft delayed form/resolution & proof of sufficient cause (tickets/medical/orders)',
    ],
    steps: [
      'Processing Type: Non-STP (Central Government / MCA HQ speaking order).',
      'Establish bona fide sufficient cause with documentary evidence and draft delayed form.',
      'Submit CG-1 with notarised affidavit & track queries from MCA.',
      'Upon CG condonation order: file INC-28 (within 30 days) followed by the condoned form with fees.',
    ],
    errors: [
      {
        error: 'Filing CG-1 for charge creation/satisfaction delay (>120d / >300d)',
        cause: 'Confusing Sec. 460 (CG-1) with Sec. 87 (CHG-8 before RD).',
        fix: 'Charge delays (CHG-1/CHG-4) go to RD via CHG-8 u/s 87 — NOT CG-1!',
      },
      {
        error: 'Omitting INC-28 after obtaining CG order',
        cause: 'Trying to directly file the delayed form without registering the CG order.',
        fix: 'Always file INC-28 with the certified CG order first so the portal unlocks the delayed filing.',
      },
    ],
    examAngle:
      'Important jurisdiction split: Sec. 87 Charge Condonation → RD (CHG-8) | Sec. 460 General Form Condonation → Central Govt. (CG-1) | Sec. 441 Compounding → RD/NCLT (GNL-1). Cross-link: CG-1 → INC-28 → Delayed Form.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: CG1_VERIFY,
  }),
  computeFee: (_values, dueDate, filingDate, ledger) => {
    const base = (ledger.constitution.authorizedCapital || 0) >= 10000000 ? 2500 : 1000;
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: base,
      additionalFee: 0,
      totalFee: base,
      displayLabel: `${formatInr(base)} (CG Application Fee · Non-STP u/s 460)`,
      isPlaceholder: true,
      verifyNote: CG1_VERIFY,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (v) =>
    `CG-1 Condonation / CG App. — ${String(v.delayedFormCode || 'Sec. 460')}`,
};

export const STRIKEOFF_DORMANT_GNL_SCHEMAS: Record<string, FormSchema> = {
  'stk-2': stk2Schema,
  'urc-1': urc1Schema,
  'gnl-1': gnl1Schema,
  'gnl-2': gnl2Schema,
  'gnl-3': gnl3Schema,
  'gnl-4': gnl4Schema,
  adj: adjSchema,
  'msc-1': msc1Schema,
  'msc-3': msc3Schema,
  'msc-4': msc4Schema,
  'cg-1': cg1Schema,
};
