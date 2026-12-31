import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type { FormFeeComputation, FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';
import {
  makeGuide,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const SRN_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|SIM-SRN-[0-9A-Z-]{6,14}|[A-Z][A-Z0-9]{7,11})$';
const SRN_PATTERN_MSG =
  'Enter a valid MCA V3 SRN (8–12 uppercase alphanumeric characters, e.g., DEMO1234 or GAME3456).';
const DIN_PATTERN = '^(?:[0-9]{7}|[0-9]{8}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16})$';
const DIN_PATTERN_MSG = 'Enter a 7-digit dummy DIN (e.g., 0012345). Sample IDs are 1 digit short for privacy.';

/**
 * Normal filing fee slab under Companies (Registration Offices and Fees) Rules, 2014
 * (Table I — based on nominal/authorised share capital).
 */
function calcTableINormalFee(authorisedCapital: number): number {
  if (authorisedCapital < 100000) return 200;
  if (authorisedCapital < 500000) return 300;
  if (authorisedCapital < 2500000) return 400;
  if (authorisedCapital < 10000000) return 500;
  return 600;
}

/**
 * Additional late-fee multiplier under Companies (Registration Offices and Fees) Rules, 2014.
 */
function calcAdditionalFeeMultiplier(daysDelayed: number): number {
  if (daysDelayed <= 0) return 0;
  if (daysDelayed <= 30) return 2;
  if (daysDelayed <= 60) return 4;
  if (daysDelayed <= 90) return 6;
  if (daysDelayed <= 180) return 10;
  return 12;
}

function makeSlabFee(params: {
  verifyNote: string;
  fixedBaseFee?: number;
  fixedLateFee?: number;
  labelSuffix?: string;
}): FormSchema['computeFee'] {
  return (_values, dueDate, filingDate, ledger): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const baseFee =
      params.fixedBaseFee !== undefined
        ? params.fixedBaseFee
        : calcTableINormalFee(ledger.constitution.authorizedCapital || 0);
    let additionalFee = 0;
    if (delayed > 0) {
      if (params.fixedLateFee !== undefined) {
        additionalFee = params.fixedLateFee;
      } else {
        additionalFee = baseFee * calcAdditionalFeeMultiplier(delayed);
      }
    }
    const totalFee = baseFee + additionalFee;
    const suffix = params.labelSuffix ? ` · ${params.labelSuffix}` : '';
    const displayLabel =
      delayed > 0
        ? `₹${totalFee.toLocaleString('en-IN')} (Base ₹${baseFee.toLocaleString('en-IN')} + Late ₹${additionalFee.toLocaleString('en-IN')}, ${delayed}d delayed${suffix})`
        : `₹${baseFee.toLocaleString('en-IN')} (Normal Fee${suffix})`;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel,
      isPlaceholder: true,
      verifyNote: params.verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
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

function makeRdApplicationFee(verifyNote: string): FormSchema['computeFee'] {
  return (values, dueDate, filingDate, ledger): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const purpose = String(values.purpose || 'sec_13_4_shift_ro');
    const authCap = ledger.constitution.authorizedCapital || 0;
    // Companies (Registration Offices & Fees) Rules — RD Application fee slab (indicative)
    let baseFee = 2000;
    if (purpose === 'sec_13_4_shift_ro' || purpose === 'sec_14_pub_to_pvt') {
      baseFee = authCap >= 10000000 ? 6000 : authCap >= 2500000 ? 4000 : 2000;
    } else if (purpose === 'sec_233_ftm') {
      baseFee = 5000;
    } else if (purpose === 'sec_441_compounding') {
      baseFee = 2500;
    } else if (purpose === 'sec_2_41_fy') {
      baseFee = 2000;
    }
    const additionalFee = delayed > 0 ? baseFee * calcAdditionalFeeMultiplier(delayed) : 0;
    const totalFee = baseFee + additionalFee;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel:
        delayed > 0
          ? `${formatInr(totalFee)} (RD App ${formatInr(baseFee)} + Delay ${formatInr(additionalFee)}, ${delayed}d late)`
          : `${formatInr(baseFee)} (RD Application Fee — Rule Slab)`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

// ============================================================================
// 1. INC-6 — Conversion of OPC ↔ Private / Public Company
// ============================================================================
const INC6_VERIFY =
  'VERIFY — Normal fee per Table I capital slab (Companies (Registration Offices and Fees) Rules, 2014). Under the Companies (Incorporation) Second Amendment Rules, 2021 (eff. 1 Apr 2021), voluntary OPC conversion is permitted anytime with no 2-year lock-in and no ₹50L/₹2Cr mandatory thresholds.';

export const inc6Schema: FormSchema = {
  formId: 'inc-6',
  formCode: 'INC-6',
  title: 'Application for Conversion of OPC into Private / Public Company or Vice Versa',
  category: 'Incorporation',
  section: 'Sec. 18 & Sec. 3(1)',
  rulesRef: 'Rules 6 & 7, Companies (Incorporation) Rules, 2014 (2021 Amendment)',
  effectiveFrom: '2021-04-01',
  status: 'VERIFIED',
  verifyNote: INC6_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'sec-opc',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of passing Special Resolution in MGT-14 (Sec. 18 / Rules 6–7).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Special Resolution',
    dateFieldKey: 'srDate',
    note: '2021 amendment: voluntary conversion allowed anytime without 2-year lock-in or ₹50L/₹2Cr cap.',
  }),
  sections: [
    {
      id: 'inc6-conversion',
      title: 'Part A — Conversion Route & Entity Particulars',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'conversionType',
          label: 'Type of Conversion',
          type: 'dropdown',
          required: true,
          defaultValue: 'opc_to_pvt',
          options: [
            { value: 'opc_to_pvt', label: 'OPC → Private Company (Min. 2 members & 2 directors)' },
            { value: 'opc_to_pub', label: 'OPC → Public Company (Min. 7 members & 3 directors)' },
            { value: 'pvt_to_opc', label: 'Private Company → OPC (1 member, NOC from all members & creditors)' },
          ],
        },
        {
          key: 'paidUpCapital',
          label: 'Paid-Up Share Capital (INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 100000,
        },
        {
          key: 'latestTurnover',
          label: 'Average Annual Turnover (Last 3 FYs, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.pnl.revenue || 0,
        },
        {
          key: 'incorporationAgeMonths',
          label: 'Months Elapsed Since Incorporation',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 14,
          helpText: 'Post-2021 amendment, <24 months is permitted for voluntary conversion.',
        },
        {
          key: 'proposedMembersCount',
          label: 'Post-Conversion Number of Members',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 2,
        },
        {
          key: 'proposedDirectorsCount',
          label: 'Post-Conversion Number of Directors',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 2,
        },
      ],
    },
    {
      id: 'inc6-approvals',
      title: 'Part B — Special Resolution, NOCs & Altered Charter',
      fields: [
        {
          key: 'srDate',
          label: 'Date of Special Resolution (EGM / Board Memo)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'mgt14Srn',
          label: 'Underlying MGT-14 SRN (SR Filing)',
          type: 'text',
          required: true,
          placeholder: 'AB1234567',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'creditorNocObtained',
          label: 'Written NOC obtained from all secured & unsecured creditors?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'amendment2021Check',
          label: '2021 Amendment Eligibility Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const months = Number(v.incorporationAgeMonths || 0);
            const route = String(v.conversionType || 'opc_to_pvt');
            const cap = Number(v.paidUpCapital || 0);
            const to = Number(v.latestTurnover || 0);
            const note =
              months < 24
                ? 'Eligible post-2021 amendment (no 2-year lock-in).'
                : 'Eligible (>2 years elapsed).';
            const legacyNote =
              cap <= 5000000 && to <= 20000000
                ? ' ₹50L/₹2Cr cap abolished eff. 1 Apr 2021.'
                : ' Exceeds legacy ₹50L/₹2Cr — permissible voluntarily anytime.';
            return `${route.replace(/_/g, ' ').toUpperCase()}: ${note}${legacyNote}`;
          },
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory Filing Due Date (SR + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.srDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc6-moa-aoa',
      label: 'Altered e-MOA (INC-33) & e-AOA (INC-34)',
      description: 'Updated charter documents reflecting new company class and suffix.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Altered_MOA_AOA_Conversion.pdf',
    },
    {
      id: 'inc6-creditor-noc',
      label: 'List of Creditors & Written NOCs',
      description: 'Creditor list certified by directors with written No-Objection Certificates (mandatory for Pvt → OPC and OPC conversion notice).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Creditor_List_And_NOC.pdf',
    },
    {
      id: 'inc6-balance-sheet',
      label: 'Latest Audited Balance Sheet & P&L Statement',
      description: 'Latest duly audited financial statements attached per Rule 6/7.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Latest_Audited_BS_PL.pdf',
    },
    {
      id: 'inc6-affidavit',
      label: 'Declaration / Affidavit by Directors (Rule 7)',
      description: 'Confirms consent of all members & creditors and compliance with Sec. 18.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Director_Sworn_Affidavit.pdf',
    },
  ],
  validators: [
    {
      id: 'inc6-member-dir-floor',
      description: 'Enforce statutory minimum members and directors post-conversion.',
      severity: 'error',
      check: (v) => {
        const route = String(v.conversionType || 'opc_to_pvt');
        const mem = Number(v.proposedMembersCount || 0);
        const dir = Number(v.proposedDirectorsCount || 0);
        if (route === 'opc_to_pvt' && (mem < 2 || dir < 2)) {
          return {
            ruleId: 'inc6-member-dir-floor',
            severity: 'error',
            fieldKey: 'proposedMembersCount',
            message: 'OPC → Private Company requires at least 2 members and 2 directors.',
          };
        }
        if (route === 'opc_to_pub' && (mem < 7 || dir < 3)) {
          return {
            ruleId: 'inc6-member-dir-floor',
            severity: 'error',
            fieldKey: 'proposedMembersCount',
            message: 'OPC → Public Company requires at least 7 members and 3 directors.',
          };
        }
        if (route === 'pvt_to_opc' && mem !== 1) {
          return {
            ruleId: 'inc6-member-dir-floor',
            severity: 'error',
            fieldKey: 'proposedMembersCount',
            message: 'Private Company → OPC must have strictly 1 member.',
          };
        }
        return null;
      },
    },
    {
      id: 'inc6-creditor-noc',
      description: 'Creditor NOC is mandatory before filing INC-6.',
      severity: 'error',
      check: (v) =>
        v.creditorNocObtained
          ? null
          : {
              ruleId: 'inc6-creditor-noc',
              severity: 'error',
              fieldKey: 'creditorNocObtained',
              message: 'Written NOC from creditors must be obtained and attached u/r 6/7.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'inc-6',
    code: 'INC-6',
    legalBasis:
      'Sec. 18 & Sec. 3(1) read with Rules 6 & 7, Companies (Incorporation) Rules, 2014 (as amended by Second Amendment Rules, 2021 eff. 1 Apr 2021).',
    whenRequired:
      'When converting an OPC into a Private or Public Company, or converting a Private Company into an OPC. Post-2021 amendment, voluntary conversion is allowed at any time without the earlier 2-year lock-in or ₹50L PUC / ₹2Cr turnover limits.',
    dueDate: 'Within 30 days of passing the Special Resolution (filed first in MGT-14).',
    feesNote:
      'Table I capital-slab normal fee (₹200–₹600) + additional fee multiplier (2×–12×) under Companies (Registration Offices and Fees) Rules, 2014.',
    attachments: [
      'Altered MOA & AOA reflecting new class/suffix',
      'Copy of Special Resolution & MGT-14 SRN',
      'Latest duly audited Balance Sheet & P&L',
      'List of creditors & written NOC from all creditors (and members for Pvt → OPC)',
      'Declaration / affidavit by directors confirming Rule 6/7 compliance',
      'Copy of notice to creditors & objections received (if any)',
    ],
    steps: [
      'Processing Type: Non-STP (RoC scrutiny & approval required before issuing fresh COI).',
      'Pass Board Resolution & Special Resolution; file MGT-14 within 30 days.',
      'Obtain written NOC from all creditors (and all members for Pvt → OPC).',
      'Alter MOA/AOA to drop/add "(OPC)" suffix and meet min. member/director counts.',
      'File e-Form INC-6 on MCA V3 with PCS/PCA certification and linked MGT-14 SRN.',
    ],
    errors: [
      {
        error: 'MGT-14 SRN missing or still pending approval',
        cause: 'Filing INC-6 before the Special Resolution is registered on MCA V3.',
        fix: 'Ensure MGT-14 SRN is approved before linking it in INC-6.',
      },
      {
        error: 'Applying outdated pre-2021 2-year lock-in or ₹50L/₹2Cr caps',
        cause: 'Relying on superseded Rule 6 text.',
        fix: 'Apply the 1 Apr 2021 amendment allowing voluntary conversion anytime.',
      },
      {
        error: 'Private → OPC missing unanimous member & creditor NOC',
        cause: 'Relying solely on 75% Special Resolution.',
        fix: 'Attach written NOC of every member and creditor u/r 7(2).',
      },
    ],
    examAngle:
      'Cross-link: MGT-14 (SR) → INC-6 (RoC Non-STP) → fresh COI → DIR-12 (for new directors) & INC-3 (nominee consent for Pvt → OPC). Remember: Sec. 8 companies cannot convert to OPC, and OPC cannot convert to Sec. 8.',
    effectiveFrom: '2021-04-01',
    status: 'VERIFIED',
    verifyNote: INC6_VERIFY,
  }),
  computeFee: makeSlabFee({ verifyNote: INC6_VERIFY, labelSuffix: 'Non-STP RoC' }),
  filingPurpose: (v) =>
    `INC-6 Conversion (${String(v.conversionType || 'opc_to_pvt').replace(/_/g, ' → ').toUpperCase()})`,
};

// ============================================================================
// 2. INC-18 — Application to RD for Conversion of Section 8 Company
// ============================================================================
const INC18_VERIFY =
  'VERIFY — RD application fee (₹2,000 standard) + RoC fees on subsequent INC-28 / MGT-14 filings under Companies (Registration Offices and Fees) Rules, 2014.';

export const inc18Schema: FormSchema = {
  formId: 'inc-18',
  formCode: 'INC-18',
  title: 'Application to Regional Director for Conversion of Section 8 Company into Any Other Kind',
  category: 'Incorporation',
  section: 'Sec. 8(4)(ii)',
  rulesRef: 'Rule 21, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: INC18_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ch1ch2-g1-sec8',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File with Regional Director following Special Resolution & INC-19 publication (60-day target workflow).',
    daysFromEvent: 60,
    source: 'RULE',
    eventLabel: 'Date of Special Resolution (MGT-14)',
    dateFieldKey: 'srDate',
    note: 'A simultaneous copy must be sent to the RoC and Income Tax / Charity Commissioner / sectoral regulators.',
  }),
  sections: [
    {
      id: 'inc18-core',
      title: 'Part A — Conversion Mandate & Special Resolution',
      fields: [
        {
          key: 'cin',
          label: 'Section 8 Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'proposedClass',
          label: 'Proposed Post-Conversion Class',
          type: 'dropdown',
          required: true,
          defaultValue: 'private',
          options: [
            { value: 'private', label: 'Private Limited Company' },
            { value: 'public', label: 'Public Limited Company' },
          ],
        },
        {
          key: 'srDate',
          label: 'Date of Special Resolution (EGM)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'mgt14Srn',
          label: 'MGT-14 SRN (Special Resolution)',
          type: 'text',
          required: true,
          placeholder: 'AB2345678',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'licenseNumber',
          label: 'Existing Section 8 Licence Number',
          type: 'text',
          required: true,
          placeholder: '112345',
        },
        {
          key: 'conversionReasons',
          label: 'Detailed Reasons for Converting out of Section 8',
          type: 'textarea',
          required: true,
          placeholder: 'Explain why charitable objects can no longer be pursued as a Section 8 entity.',
        },
      ],
    },
    {
      id: 'inc18-nocs',
      title: 'Part B — INC-19 Publication, Tax/Regulator NOCs & Asset Valuation',
      fields: [
        {
          key: 'inc19PubDate',
          label: 'INC-19 Newspaper Notice Publication Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'it12a80gStatus',
          label: 'Income Tax Sec. 12A / 12AB / 80G Status',
          type: 'dropdown',
          required: true,
          defaultValue: 'registered_noc_applied',
          options: [
            { value: 'not_registered', label: 'Never registered u/s 12A/12AB/80G' },
            { value: 'registered_noc_applied', label: 'Registered — Notice served / NOC attached' },
            { value: 'registered_pending', label: 'Registered — Notice NOT yet served' },
          ],
        },
        {
          key: 'charityRegulatorNoc',
          label: 'NOC / Proof of Notice to Charity Commissioner & Sectoral Regulators?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'assetValuationInr',
          label: 'Fair Market Valuation of Assets by Registered Valuer (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'accruedLiabilityCheck',
          label: 'Exit Tax / Surplus Transfer Alert (Sec. 115TD Note)',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const val = Number(v.assetValuationInr || 0);
            const it = String(v.it12a80gStatus || 'not_registered');
            if (it === 'not_registered') {
              return `No 12A/80G exit tax triggered; RD still evaluates surplus asset value (${formatInr(val)}).`;
            }
            return `ALERT: 12A/80G registered — check Sec. 115TD accreted income tax exposure on ${formatInr(val)} asset base.`;
          },
        },
        {
          key: 'computedWorkflowEnd',
          label: 'Target Submission Window (SR + 60 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.srDate || l.referenceDate), 60),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc18-inc19-proof',
      label: 'INC-19 Newspaper Notice Proof (Vernacular + English)',
      description: 'Published in 1 vernacular and 1 English newspaper + website within 1 week of filing INC-18.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC19_Newspaper_Publication.pdf',
    },
    {
      id: 'inc18-valuation',
      label: 'Registered Valuer Report & Latest Audited Financials',
      description: 'Valuation of assets/market value per Rule 21(3) along with audited accounts & cash flow.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Sec8_Asset_Valuation_Report.pdf',
    },
    {
      id: 'inc18-nocs',
      label: 'NOC from Income Tax (12A/80G), Charity Comm. & Regulators',
      description: 'Proof of serving notice & NOC obtained from Chief CIT, Charity Commissioner, and Govt. donors.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Regulator_IT_NOC_Pack.pdf',
    },
    {
      id: 'inc18-pcs-cert',
      label: 'PCS / PCA Certificate of Compliance (Rule 21)',
      description: 'Certificate from practicing CA/CS/CMA confirming all statutory conditions are met.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'PCS_Rule21_Certificate.pdf',
    },
  ],
  validators: [
    {
      id: 'inc18-it-notice',
      description: 'Income Tax authority notice must be served if 12A/80G registered.',
      severity: 'error',
      check: (v) =>
        v.it12a80gStatus === 'registered_pending'
          ? {
              ruleId: 'inc18-it-notice',
              severity: 'error',
              fieldKey: 'it12a80gStatus',
              message: 'Serve notice to Chief Commissioner of Income Tax (12A/80G) before filing INC-18.',
            }
          : null,
    },
    {
      id: 'inc18-regulator-noc',
      description: 'NOC / proof of notice to Charity Commissioner & sectoral regulators is required.',
      severity: 'error',
      check: (v) =>
        v.charityRegulatorNoc
          ? null
          : {
              ruleId: 'inc18-regulator-noc',
              severity: 'error',
              fieldKey: 'charityRegulatorNoc',
              message: 'Confirm NOC / notice served to Charity Commissioner and sectoral regulators.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'inc-18',
    code: 'INC-18',
    legalBasis: 'Sec. 8(4)(ii) read with Rules 21 & 22, Companies (Incorporation) Rules, 2014.',
    whenRequired:
      'When an existing Section 8 (non-profit) company seeks prior approval of the Regional Director (RD) to convert into a Private or Public Limited company.',
    dueDate:
      'No rigid statutory deadline from SR, but INC-19 newspaper notice must be published within 1 week of filing INC-18 with RD (60-day internal workflow target).',
    feesNote:
      '₹2,000 normal RD application fee under Companies (Registration Offices & Fees) Rules, 2014. Additional fee on delayed linked filings (MGT-14 / INC-28).',
    attachments: [
      'Special Resolution, Explanatory Statement & MGT-14 SRN',
      'Proof of INC-19 newspaper publication (English + vernacular)',
      'NOC / notice copy to Chief CIT (12A/12AB/80G), Charity Commissioner & Central/State Govts.',
      'Registered Valuer asset valuation report & audited Balance Sheet (last 2–3 FYs)',
      'Certificate from practicing CA/CS/CMA u/r 21(3)',
      'Declaration that no dividend has been distributed & no pending regulatory defaults',
    ],
    steps: [
      'Processing Type: Non-STP (Regional Director adjudication & conditional order).',
      'Pass Board & Special Resolution at GM; file MGT-14 within 30 days.',
      'File e-Form INC-18 with RD (and send copy to RoC + IT Dept / Charity Commissioner / regulators).',
      'Publish INC-19 notice in 1 English + 1 vernacular newspaper within 1 week of filing INC-18.',
      'On RD approval order, file INC-20 (intimation) / INC-28 (RD order) within 30 days and alter MOA/AOA.',
    ],
    errors: [
      {
        error: 'Omitting IT Dept Sec. 115TD / 12A / 80G NOC disclosure',
        cause: 'Treating Sec. 8 conversion purely as a corporate law exercise.',
        fix: 'Serve notice to Chief CIT and disclose any grant/concession/exemption availed.',
      },
      {
        error: 'Missing INC-19 newspaper proof within 7 days',
        cause: 'Publishing notice too early or failing to attach both English & vernacular tears.',
        fix: 'Upload full-page dated newspaper clippings and website screenshot.',
      },
      {
        error: 'Unresolved annual filing defaults (AOC-4 / MGT-7)',
        cause: 'Rule 21 bars conversion until statutory filings are up to date.',
        fix: 'Clear all overdue annual returns before submitting INC-18.',
      },
    ],
    examAngle:
      'Cross-link: MGT-14 → INC-18 + INC-19 (RD Non-STP) → INC-20 / INC-28 (30 days of RD order). RD typically directs surplus assets/grants to be settled with statutory authorities or transferred to a like-object Sec. 8 entity.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: INC18_VERIFY,
  }),
  computeFee: makeSlabFee({
    verifyNote: INC18_VERIFY,
    fixedBaseFee: 2000,
    labelSuffix: 'Non-STP RD',
  }),
  filingPurpose: (v) =>
    `INC-18 Sec. 8 Conversion to ${String(v.proposedClass || 'private').toUpperCase()} Limited`,
};

// ============================================================================
// 3. INC-20 — Intimation to RoC of Revocation / Surrender of Section 8 Licence
// ============================================================================
const INC20_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier under Companies (Registration Offices and Fees) Rules, 2014 for filing beyond 30 days of RD order.';

export const inc20Schema: FormSchema = {
  formId: 'inc-20',
  formCode: 'INC-20',
  title: 'Intimation to Registrar of Revocation or Surrender of Section 8 Licence',
  category: 'Incorporation',
  section: 'Sec. 8(6)',
  rulesRef: 'Rule 23, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: INC20_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ch1ch2-g1-sec8',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of receipt of RD order revoking or approving surrender of Section 8 licence.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of RD Revocation / Surrender Order',
    dateFieldKey: 'rdOrderDate',
  }),
  sections: [
    {
      id: 'inc20-core',
      title: 'Part A — Revocation / Surrender Order Details',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'intimationType',
          label: 'Type of Intimation',
          type: 'dropdown',
          required: true,
          defaultValue: 'surrender',
          options: [
            { value: 'surrender', label: 'Voluntary Surrender / Conversion (Post INC-18 RD Order)' },
            { value: 'revocation', label: 'Involuntary Revocation by RD (Sec. 8(6) Show-Cause)' },
          ],
        },
        {
          key: 'rdOrderDate',
          label: 'Date of Regional Director Order',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'rdOrderSrn',
          label: 'Underlying INC-18 / RD Order SRN',
          type: 'text',
          required: true,
          placeholder: 'AB3456789',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
        },
        {
          key: 'orderRefNumber',
          label: 'RD Order Reference Number',
          type: 'text',
          required: true,
          placeholder: 'RD(WR)/Sec.8/2026/1042',
        },
        {
          key: 'oldName',
          label: 'Former Section 8 Name',
          type: 'text',
          required: true,
          placeholder: 'e.g. Sahayog Education Foundation',
        },
        {
          key: 'newNameWithSuffix',
          label: 'New Name with Suffix ("Limited" / "Private Limited")',
          type: 'text',
          required: true,
          placeholder: 'e.g. Sahayog Education Private Limited',
        },
        {
          key: 'suffixType',
          label: 'Mandatory Suffix Adopted',
          type: 'dropdown',
          required: true,
          defaultValue: 'Private Limited',
          options: [
            { value: 'Private Limited', label: 'Private Limited' },
            { value: 'Limited', label: 'Limited' },
          ],
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory 30-Day Filing Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.rdOrderDate || l.referenceDate), 30),
        },
        {
          key: 'nameSuffixCheck',
          label: 'Suffix Compliance Check (Sec. 8(6))',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const nm = String(v.newNameWithSuffix || '').trim().toLowerCase();
            const suf = String(v.suffixType || 'Private Limited').toLowerCase();
            return nm.endsWith(suf)
              ? `VALID — ends with "${String(v.suffixType)}"`
              : `MISMATCH — append "${String(v.suffixType)}" per RD order`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc20-rd-order',
      label: 'Certified Copy of RD Revocation / Approval Order',
      description: 'Order passed u/s 8(6) / Rule 23 directing suffix change and conditions.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'RD_Sec8_Revocation_Order.pdf',
    },
    {
      id: 'inc20-moa-aoa',
      label: 'Altered MOA & AOA Reflecting Suffix',
      description: 'Updated charter incorporating "Limited" or "Private Limited".',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Altered_MOA_AOA_Suffix.pdf',
    },
  ],
  validators: [
    {
      id: 'inc20-suffix-required',
      description: 'New name must end with "Limited" or "Private Limited".',
      severity: 'error',
      check: (v) => {
        const nm = String(v.newNameWithSuffix || '').trim().toLowerCase();
        const suf = String(v.suffixType || 'Private Limited').toLowerCase();
        return nm.endsWith(suf)
          ? null
          : {
              ruleId: 'inc20-suffix-required',
              severity: 'error',
              fieldKey: 'newNameWithSuffix',
              message: `New name must end with "${String(v.suffixType)}" after Section 8 licence revocation/surrender.`,
            };
      },
    },
  ],
  guide: makeGuide({
    formId: 'inc-20',
    code: 'INC-20',
    legalBasis: 'Sec. 8(6) read with Rule 23, Companies (Incorporation) Rules, 2014.',
    whenRequired:
      'Filed with the RoC to intimate revocation or surrender of a Section 8 licence pursuant to a Regional Director order and to trigger update of the company name suffix on the MCA master data.',
    dueDate: 'Within 30 days of the date of the RD order revoking/surrendering the licence.',
    feesNote:
      'Table I normal fee (₹200–₹600) + 2×–12× late-fee multiplier for delays beyond 30 days.',
    attachments: [
      'Certified copy of RD order u/s 8(6)',
      'Altered MOA & AOA adding "Limited" or "Private Limited"',
      'Proof of compliance with RD conditions (e.g., surplus transfer/tax clearance)',
    ],
    steps: [
      'Processing Type: Non-STP (RoC records revocation & issues fresh COI with updated suffix).',
      'Receive certified RD order revoking or approving surrender of licence.',
      'Ensure Board/GM alters name clause to append "Limited" / "Private Limited".',
      'Submit INC-20 within 30 days quoting the underlying INC-18 / RD order SRN.',
    ],
    errors: [
      {
        error: 'Omitting "Limited" or "Private Limited" suffix in new name field',
        cause: 'Leaving old Foundation/Association name unchanged.',
        fix: 'Enter exact post-revocation name ending with the approved suffix.',
      },
      {
        error: 'Confusing INC-20 with INC-20A (Commencement of Business)',
        cause: 'Similar form numbers in the INC series.',
        fix: 'INC-20 = Sec. 8 licence revocation/surrender; INC-20A = Sec. 10A commencement.',
      },
    ],
    examAngle:
      'Cross-link: INC-18 (RD application) → RD Order → INC-20 (30d RoC intimation) & INC-28 (if additional Tribunal/RD directions apply). Under Sec. 8(6), a hearing opportunity is mandatory before involuntary revocation.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: INC20_VERIFY,
  }),
  computeFee: makeSlabFee({ verifyNote: INC20_VERIFY, labelSuffix: 'Non-STP RoC' }),
  filingPurpose: (v) =>
    `INC-20 Sec. 8 Licence ${String(v.intimationType || 'surrender').toUpperCase()} — ${String(v.newNameWithSuffix || '')}`,
};

// ============================================================================
// 4. INC-22A — ACTIVE (Geo-tagged Registered Office Verification)
// ============================================================================
const INC22A_VERIFY =
  'VERIFY — NIL normal fee if filed within prescribed Rule 25A window; FIXED ₹10,000 fee applies to reactivate an "ACTIVE non-compliant" company.';

export const inc22aSchema: FormSchema = {
  formId: 'inc-22a',
  formCode: 'INC-22A',
  title: 'ACTIVE — Active Company Tagging Identities and Verification',
  category: 'Other',
  section: 'Sec. 12(9) & Rule 25A',
  rulesRef: 'Rule 25A, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2019-02-25',
  status: 'VERIFIED',
  verifyNote: INC22A_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'dept1-inc',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Statutory Rule 25A deadline (15 Jun 2019 for legacy pre-2018 cos); ₹10,000 fee for belated reactivation.',
    daysFromEvent: 0,
    source: 'RULE',
    eventLabel: 'Prescribed Verification / Reactivation Cut-Off Date',
    dateFieldKey: 'cutoffDate',
    note: 'Without ACTIVE compliance, MCA V3 blocks SH-7, PAS-3, DIR-12 (except cessation), INC-22, and INC-28.',
  }),
  sections: [
    {
      id: 'inc22a-office',
      title: 'Part A — Registered Office Coordinates & Geo-Tagged Photos',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'companyEmail',
          label: 'Company Email ID (OTP Verified)',
          type: 'text',
          required: true,
          placeholder: 'compliance@company.in',
          ledgerPrefill: (l) => `compliance@${l.identity.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'company'}.in`,
        },
        {
          key: 'latitude',
          label: 'Registered Office Latitude (Decimal)',
          type: 'number',
          required: true,
          defaultValue: 19.076,
        },
        {
          key: 'longitude',
          label: 'Registered Office Longitude (Decimal)',
          type: 'number',
          required: true,
          defaultValue: 72.8777,
        },
        {
          key: 'cutoffDate',
          label: 'Applicable Rule 25A Due Date',
          type: 'date',
          required: true,
          defaultValue: '2019-06-15',
        },
        {
          key: 'exteriorPhotoAttached',
          label: 'Exterior photo with legible Nameboard, CIN & RO address?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'interiorPhotoAttached',
          label: 'Interior photo showing ≥1 Director / KMP who signs INC-22A?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
    {
      id: 'inc22a-compliance',
      title: 'Part B — Director DIN-KYC, Statutory Auditor & KMP Checks',
      fields: [
        {
          key: 'signingDirectorDin',
          label: 'Signing Director DIN (must be Approved / Active)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_PATTERN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'allDinsActiveKyc',
          label: 'All Directors hold Active DIN (DIR-3 KYC completed)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'adt1Srn',
          label: 'Statutory Auditor Appointment ADT-1 SRN',
          type: 'text',
          required: true,
          placeholder: 'AB4567890',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'ADT-1'),
        },
        {
          key: 'kmpCsStatus',
          label: 'KMP / Company Secretary Compliance (Sec. 203 / Rule 8A)',
          type: 'dropdown',
          required: true,
          defaultValue: 'cs_appointed',
          options: [
            { value: 'cs_appointed', label: 'Whole-Time CS / KMP Appointed (PUC ≥ ₹10 Cr)' },
            { value: 'not_applicable', label: 'Not Applicable (PUC < ₹10 Cr)' },
            { value: 'vacant_non_compliant', label: 'Vacant — Non-Compliant' },
          ],
        },
        {
          key: 'activeFeeStatus',
          label: 'ACTIVE Reactivation Fee Computation',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const cutoff = String(v.cutoffDate || '2019-06-15');
            const delayed = Math.max(0, diffDaysIso(cutoff, l.referenceDate));
            return delayed > 0
              ? `OVERDUE (${delayed}d past Rule 25A window) → ₹10,000 fixed fee to remove "ACTIVE non-compliant" flag.`
              : 'NIL normal fee (filed within window).';
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc22a-photo-ext',
      label: 'Exterior Registered Office Photograph (with Nameboard)',
      description: 'Must display full company name, CIN, registered office address, email, phone & GSTIN u/s 12(3).',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF', 'JPG'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'RO_Exterior_Nameboard.pdf',
    },
    {
      id: 'inc22a-photo-int',
      label: 'Interior Office Photo with Signing Director / KMP',
      description: 'Clearly shows the office premises and at least one director/KMP signing INC-22A.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF', 'JPG'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'RO_Interior_Director.pdf',
    },
  ],
  validators: [
    {
      id: 'inc22a-photos',
      description: 'Both exterior and interior geo-tagged office photos are mandatory.',
      severity: 'error',
      check: (v) =>
        v.exteriorPhotoAttached && v.interiorPhotoAttached
          ? null
          : {
              ruleId: 'inc22a-photos',
              severity: 'error',
              fieldKey: 'exteriorPhotoAttached',
              message: 'Both exterior (nameboard) and interior (with director/KMP) photographs are mandatory u/r 25A.',
            },
    },
    {
      id: 'inc22a-din-kyc',
      description: 'All directors must have Active DINs (DIR-3 KYC filed).',
      severity: 'error',
      check: (v) =>
        v.allDinsActiveKyc
          ? null
          : {
              ruleId: 'inc22a-din-kyc',
              severity: 'error',
              fieldKey: 'allDinsActiveKyc',
              message: 'MCA V3 blocks INC-22A if any director DIN is deactivated for non-filing of DIR-3 KYC.',
            },
    },
    {
      id: 'inc22a-kmp',
      description: 'Mandatory CS/KMP vacancy blocks ACTIVE filing.',
      severity: 'error',
      check: (v) =>
        v.kmpCsStatus === 'vacant_non_compliant'
          ? {
              ruleId: 'inc22a-kmp',
              severity: 'error',
              fieldKey: 'kmpCsStatus',
              message: 'Appoint mandatory CS/KMP (PUC ≥ ₹10 Cr) before submitting INC-22A.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'inc-22a',
    code: 'INC-22A',
    legalBasis: 'Sec. 12(9) read with Rule 25A, Companies (Incorporation) Rules, 2014.',
    whenRequired:
      'Mandatory tagging of companies incorporated on or before 31 Dec 2017 to verify genuine registered office existence. Companies marked "ACTIVE non-compliant" must pay ₹10,000 to regain compliance.',
    dueDate: 'Prescribed cut-off 15 Jun 2019 (delayed filings permitted with ₹10,000 fixed fee).',
    feesNote: '₹0 within prescribed window; FIXED ₹10,000 fee for belated reactivation of "ACTIVE non-compliant" status.',
    attachments: [
      'Exterior photograph of registered office displaying nameboard & Sec. 12(3) details',
      'Interior photograph showing at least 1 director/KMP signing INC-22A',
      'Valid ADT-1 SRN for statutory auditor & Cost Auditor details (if applicable)',
      'DIN / DIR-3 KYC active confirmation for every director',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing) once all pre-checks & OTP pass.',
      'Ensure AOC-4 & MGT-7 for FY 2017-18 are filed and all director DINs are Approved (DIR-3 KYC done).',
      'Verify ADT-1 SRN for statutory auditor and CS/KMP details (if PUC ≥ ₹10 Cr).',
      'Capture clear exterior & interior office photos and verify company email OTP.',
      'Submit INC-22A with PCS/PCA certification (and ₹10,000 fee if delayed).',
    ],
    errors: [
      {
        error: 'Blocked submission due to deactivated DIN',
        cause: 'One or more directors missed DIR-3 KYC.',
        fix: 'Reactivate DIN with ₹5,000 DIR-3 KYC fee before filing INC-22A.',
      },
      {
        error: 'Photo rejected or missing Sec. 12(3) nameboard details',
        cause: 'Blurry exterior shot or missing CIN/registered address.',
        fix: 'Upload legible photo showing name, CIN, RO address, email & phone.',
      },
      {
        error: 'Downstream forms SH-7 / PAS-3 / INC-22 / INC-28 blocked',
        cause: 'Company status flagged "ACTIVE non-compliant".',
        fix: 'File INC-22A with ₹10,000 fee to unlock event-based MCA filings.',
      },
    ],
    examAngle:
      'Cross-link: DIR-3 KYC + ADT-1 + AOC-4/MGT-7 → INC-22A (STP). Non-filing blocks SH-7, PAS-3, DIR-12 (except cessation), INC-22, and INC-28 — and triggers physical verification u/s 12(9) leading to strike-off u/s 248(1)(d).',
    effectiveFrom: '2019-02-25',
    status: 'VERIFIED',
    verifyNote: INC22A_VERIFY,
  }),
  computeFee: makeSlabFee({
    verifyNote: INC22A_VERIFY,
    fixedBaseFee: 0,
    fixedLateFee: 10000,
    labelSuffix: 'STP · ₹10k late fee',
  }),
  filingPurpose: () => 'INC-22A ACTIVE Registered Office Verification & Tagging',
};

// ============================================================================
// 5. INC-28 — Notice of Order of Court / NCLT / NCLAT / RD / CG / IBBI
// ============================================================================
const INC28_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier under Companies (Registration Offices and Fees) Rules, 2014 (unless Tribunal order directs otherwise).';

export const inc28Schema: FormSchema = {
  formId: 'inc-28',
  formCode: 'INC-28',
  title: 'Notice of Order of Court / Tribunal (NCLT) / RD / Any Other Competent Authority',
  category: 'Other',
  section: 'Sec. 230 / 232 / 66 / 14 / 13 / 441 / IBC',
  rulesRef: 'Rule 25, CAA Rules & General Filing Rules',
  effectiveFrom: '2016-12-15',
  status: 'VERIFIED',
  verifyNote: INC28_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch15',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of receipt of certified copy of order (7 days for Sec. 441 compounding / IBC Sec. 54 dissolution).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Receipt of Certified Copy of Order',
    dateFieldKey: 'certifiedCopyReceiptDate',
    note: 'Effective Date of schemes u/s 232 hinges strictly on INC-28 filing.',
  }),
  sections: [
    {
      id: 'inc28-order',
      title: 'Part A — Competent Authority & Order Details',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'authority',
          label: 'Order Passed By (Competent Authority)',
          type: 'dropdown',
          required: true,
          defaultValue: 'NCLT',
          options: [
            { value: 'NCLT', label: 'National Company Law Tribunal (NCLT)' },
            { value: 'NCLAT', label: 'National Company Law Appellate Tribunal (NCLAT)' },
            { value: 'RD', label: 'Regional Director (RD)' },
            { value: 'HC', label: 'High Court / Supreme Court' },
            { value: 'CG', label: 'Central Government (MCA / SFIO)' },
            { value: 'IBBI', label: 'IBBI / Adjudicating Authority (IBC)' },
          ],
        },
        {
          key: 'orderSection',
          label: 'Section / Proceeding Category',
          type: 'dropdown',
          required: true,
          defaultValue: 'sec_232_merger',
          options: [
            { value: 'sec_232_merger', label: 'Sec. 230–232 — Merger / Amalgamation / Demerger' },
            { value: 'sec_66_reduction', label: 'Sec. 66 — Reduction of Share Capital (RSC)' },
            { value: 'sec_14_conversion', label: 'Sec. 14 — Conversion (Public ↔ Private)' },
            { value: 'sec_13_shift', label: 'Sec. 13(4) — Shifting Registered Office' },
            { value: 'sec_441_compounding', label: 'Sec. 441 — Compounding of Offences (7-day window)' },
            { value: 'sec_252_revival', label: 'Sec. 252 — Revival of Struck-Off Company' },
            { value: 'ibc_order', label: 'IBC — Sec. 31 Resolution Plan / Sec. 33 Liq / Sec. 54 Diss.' },
          ],
        },
        {
          key: 'caseNumber',
          label: 'Petition / CP / Appeal Number',
          type: 'text',
          required: true,
          placeholder: 'CP (CAA) No. 142/MB/2026',
        },
        {
          key: 'orderDate',
          label: 'Date of Passing of Order',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'certifiedCopyReceiptDate',
          label: 'Date of Receipt of Certified Copy of Order',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'linkedSrn',
          label: 'Underlying Application SRN (RD-1 / CAA / RSC / MGT-14)',
          type: 'text',
          required: true,
          placeholder: 'AB5678901',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
        },
      ],
    },
    {
      id: 'inc28-effect',
      title: 'Part B — Operative Directions & Statutory Window',
      fields: [
        {
          key: 'appointedDate',
          label: 'Appointed Date / Effective Date (if Scheme)',
          type: 'date',
        },
        {
          key: 'amalgamationTransferorCin',
          label: 'Transferor / Struck-Off / Allied Entity CIN (optional)',
          type: 'text',
          placeholder: 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'operativeSummary',
          label: 'Summary of Operative Directions in Order',
          type: 'textarea',
          required: true,
          placeholder: 'State key directions (capital reduction, dissolution without winding up, compounding amount paid, etc.).',
        },
        {
          key: 'windowDaysComputed',
          label: 'Applicable Statutory Filing Window',
          type: 'computed',
          readOnly: true,
          compute: (v) =>
            String(v.orderSection) === 'sec_441_compounding'
              ? '7 days from receipt of order (Sec. 441(3)(c) compounding).'
              : '30 days from receipt of certified copy of order.',
        },
        {
          key: 'dueDateComputed',
          label: 'Computed Statutory Due Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const days = String(v.orderSection) === 'sec_441_compounding' ? 7 : 30;
            return addDaysIso(String(v.certifiedCopyReceiptDate || l.referenceDate), days);
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc28-certified-order',
      label: 'Certified Copy of NCLT / NCLAT / RD / High Court / IBBI Order',
      description: 'Full signed & stamped certified copy (showing date of issue for deadline check).',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Certified_Tribunal_Order.pdf',
    },
    {
      id: 'inc28-proof-payment',
      label: 'Scheme Copy / Compounding Fine Payment Receipt (Challan)',
      description: 'Sanctioned scheme (for CAA) or compounding penalty receipt (for Sec. 441).',
      required: false,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Sanctioned_Scheme_Or_Challan.pdf',
    },
  ],
  validators: [
    {
      id: 'inc28-receipt-after-order',
      description: 'Certified copy receipt date cannot precede order date.',
      severity: 'error',
      check: (v) => {
        const od = String(v.orderDate || '');
        const rd = String(v.certifiedCopyReceiptDate || '');
        if (od && rd && rd < od) {
          return {
            ruleId: 'inc28-receipt-after-order',
            severity: 'error',
            fieldKey: 'certifiedCopyReceiptDate',
            message: 'Certified copy receipt date cannot be earlier than the order passing date.',
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'inc-28',
    code: 'INC-28',
    legalBasis: 'Sec. 232(5), 230, 66(5), 14, 13(7), 252, 441(3)(c) & IBC Sec. 31 / 33 / 54.',
    whenRequired:
      'Universal MCA V3 e-Form to place any NCLT, NCLAT, RD, High Court, CG, or IBBI order on public record so the RoC updates company status (e.g., Under CIRP, Amalgamated, Active, Revived).',
    dueDate:
      '30 days from receipt of certified copy of order (note tighter 7-day window for Sec. 441 compounding orders & IBC Sec. 54 dissolution).',
    feesNote:
      'Table I capital-slab normal fee (₹200–₹600) + 2×–12× additional late-fee multiplier for delayed filing.',
    attachments: [
      'Certified copy of NCLT / NCLAT / RD / High Court / CG / IBBI order',
      'Sanctioned scheme copy (if merger/demerger u/s 230–232)',
      'Compounding fee payment challan (if Sec. 441)',
      'Optional altered MOA/AOA if directed by order',
    ],
    steps: [
      'Processing Type: Non-STP (RoC verifies certified copy & updates master data status).',
      'Check exact receipt date stamped on certified copy (30d clock vs 7d Sec. 441 clock).',
      'Link parent SRN (RD-1 / INC-23 / CAA / RSC / MGT-14) accurately.',
      'Submit INC-28 via authorised director / RP / Liquidator DSC (for IBC, RP files).',
    ],
    errors: [
      {
        error: 'Using 30-day clock on Sec. 441 compounding orders',
        cause: 'Overlooking Sec. 441(3)(c) 7-day filing mandate.',
        fix: 'File INC-28 within 7 days of receiving a compounding order.',
      },
      {
        error: 'Missing certified copy stamp / uncertified PDF download',
        cause: 'Attaching free portal printout instead of stamped certified copy.',
        fix: 'Always attach Tribunal/RD certified copy showing receipt/issue stamp.',
      },
      {
        error: 'Not filing separate INC-28 by both Transferor & Transferee',
        cause: 'Assuming one filing suffices in a merger u/s 232.',
        fix: 'Every company party to the scheme must file its own INC-28.',
      },
    ],
    examAngle:
      'Cross-link: RD-1 / INC-23 / CAA / RSC → Order → INC-28 → INC-22 (if RO shifted) / SH-7 (if capital merged). Under IBC Sec. 17/33, RP/Liquidator signs INC-28.',
    effectiveFrom: '2016-12-15',
    status: 'VERIFIED',
    verifyNote: INC28_VERIFY,
  }),
  computeFee: makeSlabFee({ verifyNote: INC28_VERIFY, labelSuffix: 'Non-STP RoC' }),
  filingPurpose: (v) =>
    `INC-28 Order Filing (${String(v.authority || 'NCLT')} · ${String(v.orderSection || 'order')})`,
};

// ============================================================================
// 6. INC-35 — AGILE-PRO-S (Linked with SPICe+)
// ============================================================================
const INC35_VERIFY =
  'VERIFY — ₹0 separate MCA filing fee for AGILE-PRO-S (INC-35) as it is bundled with SPICe+ Part B; state-specific statutory levies (if any) apply directly at respective portals.';

export const inc35Schema: FormSchema = {
  formId: 'inc-35',
  formCode: 'INC-35',
  title: 'AGILE-PRO-S (GSTIN, ESIC, EPFO, Profession Tax, Bank A/c & Shops & Est.)',
  category: 'Incorporation',
  section: 'Sec. 7 & Rule 38A',
  rulesRef: 'Rule 38A, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2020-02-23',
  status: 'VERIFIED',
  verifyNote: INC35_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'dept1-inc',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed mandatorily alongside SPICe+ Part B (within 20 days of SPICe+ Part A name approval).',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'SPICe+ Part A Name Reservation Date',
    dateFieldKey: 'partADate',
    defaultDate: (l) => l.identity.nameReservationDate,
  }),
  sections: [
    {
      id: 'inc35-core',
      title: 'Part A — Linked SPICe+ & Mandatory Registrations',
      fields: [
        {
          key: 'proposedName',
          label: 'Proposed / Incorporated Company Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.reservedName || l.identity.name,
        },
        {
          key: 'registeredState',
          label: 'State / UT of Registered Office',
          type: 'dropdown',
          required: true,
          ledgerPrefill: (l) => {
            const st = l.identity.state || 'Maharashtra';
            if (['Maharashtra', 'Karnataka', 'West Bengal', 'Delhi', 'Gujarat', 'Tamil Nadu'].includes(st)) {
              return st;
            }
            return 'Maharashtra';
          },
          options: [
            { value: 'Maharashtra', label: 'Maharashtra (Profession Tax MANDATORY)' },
            { value: 'Karnataka', label: 'Karnataka (Profession Tax MANDATORY)' },
            { value: 'West Bengal', label: 'West Bengal (Profession Tax MANDATORY)' },
            { value: 'Delhi', label: 'Delhi (Shops & Establishment MANDATORY)' },
            { value: 'Gujarat', label: 'Gujarat' },
            { value: 'Tamil Nadu', label: 'Tamil Nadu' },
          ],
        },
        {
          key: 'partADate',
          label: 'SPICe+ Part A Approval Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.nameReservationDate || l.referenceDate,
        },
        {
          key: 'applyGstin',
          label: 'Apply for GSTIN (Optional at incorporation)?',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          key: 'applyEpfoEsic',
          label: 'EPFO & ESIC Registration (Mandatory in AGILE-PRO-S)',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'applyProfessionTax',
          label: 'Profession Tax Registration (Mandatory for MH / KA / WB)',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          key: 'applyShopsEst',
          label: 'Shops & Establishment Registration (Mandatory for Delhi)',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      id: 'inc35-bank',
      title: 'Part B — Bank Account & Authorised Signatory Verification',
      fields: [
        {
          key: 'bankChoice',
          label: 'Preferred Bank for Corporate Current Account',
          type: 'dropdown',
          required: true,
          defaultValue: 'Deccan Commercial Bank',
          options: [
            { value: 'National Industrial Bank', label: 'National Industrial Bank (National Industrial Bank)' },
            { value: 'Deccan Commercial Bank', label: 'Deccan Commercial Bank' },
            { value: 'Sahyadri Commercial Bank', label: 'Sahyadri Commercial Bank' },
            { value: 'AXIS', label: 'Meridian Bank' },
            { value: 'KOTAK', label: 'Apex Merchant Bank' },
            { value: 'PNB', label: 'Punjab National Bank (PNB)' },
          ],
        },
        {
          key: 'authSignatoryName',
          label: 'Primary Authorised Signatory Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Promoter Director',
        },
        {
          key: 'authSignatoryDin',
          label: 'Authorised Signatory DIN / PAN',
          type: 'text',
          required: true,
          pattern: '^(?:[0-9]{7}|[0-9]{8}|[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$',
          patternMessage: 'Enter 7-digit dummy DIN (0012345) or 9-char dummy PAN (DEMOC123A). (Sample IDs are 1 digit short for privacy.)',
        },
        {
          key: 'aadhaarSpecimenVerified',
          label: 'Aadhaar authentication & specimen signature verified for EPFO/Bank?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'stateMandateCheck',
          label: 'State-Specific Mandatory Toggle Status',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const st = String(v.registeredState || '');
            if (['Maharashtra', 'Karnataka', 'West Bengal'].includes(st)) {
              return v.applyProfessionTax
                ? `OK — Profession Tax enabled for ${st}.`
                : `ACTION REQUIRED — Profession Tax is MANDATORY in ${st}.`;
            }
            if (st === 'Delhi') {
              return v.applyShopsEst
                ? 'OK — Shops & Establishment enabled for Delhi.'
                : 'ACTION REQUIRED — Shops & Establishment is MANDATORY in Delhi.';
            }
            return `Standard AGILE-PRO-S bundle active for ${st || 'selected state'}.`;
          },
        },
        {
          key: 'partBWindow',
          label: 'SPICe+ Part B / AGILE-PRO-S Expiry Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.partADate || l.referenceDate), 20),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc35-address-proof',
      label: 'Proof of Principal Place of Business (Utility Bill + Rent/NOC)',
      description: 'Required for GSTIN & Shops & Establishment verification.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'AGILE_Office_Address_Proof.pdf',
    },
    {
      id: 'inc35-specimen-sig',
      label: 'Specimen Signature of Authorised Signatory (EPFO/Bank)',
      description: 'Self-attested specimen signature card + ID/PAN copy for EPFO & Bank A/c opening.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      sampleDocumentLabel: 'EPFO_Specimen_Signature.pdf',
    },
  ],
  validators: [
    {
      id: 'inc35-state-pt',
      description: 'Profession Tax is mandatory for MH, KA, and WB.',
      severity: 'error',
      check: (v) => {
        const st = String(v.registeredState || '');
        if (['Maharashtra', 'Karnataka', 'West Bengal'].includes(st) && !v.applyProfessionTax) {
          return {
            ruleId: 'inc35-state-pt',
            severity: 'error',
            fieldKey: 'applyProfessionTax',
            message: `Profession Tax registration is MANDATORY in ${st} under AGILE-PRO-S.`,
          };
        }
        if (st === 'Delhi' && !v.applyShopsEst) {
          return {
            ruleId: 'inc35-state-pt',
            severity: 'error',
            fieldKey: 'applyShopsEst',
            message: 'Shops & Establishment registration is MANDATORY in Delhi under AGILE-PRO-S.',
          };
        }
        return null;
      },
    },
    {
      id: 'inc35-aadhaar-sig',
      description: 'Aadhaar authentication & specimen signature must be verified.',
      severity: 'error',
      check: (v) =>
        v.aadhaarSpecimenVerified
          ? null
          : {
              ruleId: 'inc35-aadhaar-sig',
              severity: 'error',
              fieldKey: 'aadhaarSpecimenVerified',
              message: 'Verify Aadhaar/specimen signature before submitting INC-35.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'inc-35',
    code: 'INC-35',
    legalBasis: 'Sec. 7 read with Rule 38A, Companies (Incorporation) Rules, 2014.',
    whenRequired:
      'Mandatory linked web-form submitted with every SPICe+ Part B incorporation to obtain EPFO, ESIC, Corporate Bank Account, Profession Tax (MH/KA/WB), Shops & Est. (Delhi), and optional GSTIN.',
    dueDate: 'Simultaneously with SPICe+ Part B (within 20 days of Part A name reservation).',
    feesNote: '₹0 separate filing fee (bundled with SPICe+ Part B). State-level statutory levies may apply post-COI.',
    attachments: [
      'Proof of Principal Place of Business (electricity bill ≤2 months old + rent agreement/NOC)',
      'Copy of Authorised Signatory ID & Address proof + Photo',
      'Specimen signature of authorised signatory for EPFO',
      'Board/Subscriber authorisation for GSTIN & Bank A/c',
    ],
    steps: [
      'Processing Type: Linked CRC/Inter-Ministerial (EPFO/ESIC/Bank/GSTN auto-routed post-COI).',
      'Select exact state to trigger mandatory Profession Tax (MH/KA/WB) or Shops & Est. (Delhi).',
      'Choose bank for Corporate Current Account opening (required to deposit subscription money for INC-20A).',
      'Verify specimen signature & Aadhaar OTP and upload together with SPICe+ Part B, INC-33, INC-34, and INC-9.',
    ],
    errors: [
      {
        error: 'EPFO/ESIC toggle unchecked or specimen signature missing',
        cause: 'Treating EPFO/ESIC as optional below headcount thresholds.',
        fix: 'Both registrations are compulsory on incorporation (returns only due once thresholds are crossed).',
      },
      {
        error: 'Missing Profession Tax in MH/KA/WB or Shops & Est. in Delhi',
        cause: 'Overlooking state-specific Rule 38A mandates.',
        fix: 'Enable the required state-specific registration toggle before submitting.',
      },
    ],
    examAngle:
      'Cross-link: SPICe+ Part A → Part B + INC-33 + INC-34 + INC-35 (AGILE-PRO-S) + INC-9 → COI → Bank A/c activation → INC-20A (180 days).',
    effectiveFrom: '2020-02-23',
    status: 'VERIFIED',
    verifyNote: INC35_VERIFY,
  }),
  computeFee: makeSlabFee({
    verifyNote: INC35_VERIFY,
    fixedBaseFee: 0,
    fixedLateFee: 0,
    labelSuffix: 'Bundled w/ SPICe+',
  }),
  filingPurpose: (v) =>
    `INC-35 AGILE-PRO-S (${String(v.registeredState || 'IN')} · ${String(v.bankChoice || 'Bank')})`,
};

// ============================================================================
// 7. RD-1 — Application to Regional Director
// ============================================================================
const RD1_VERIFY =
  'VERIFY — Regional Director application fee ranges ₹2,000–₹6,000 depending on purpose & authorised capital under Companies (Registration Offices and Fees) Rules, 2014.';

export const rd1Schema: FormSchema = {
  formId: 'rd-1',
  formCode: 'RD-1',
  title: 'Application to Regional Director (Sec. 2(41), 14, 13(4), 441, 233)',
  category: 'Other',
  section: 'Sec. 2(41) / 14 / 13(4) / 441 / 233',
  rulesRef: 'Companies (Incorporation), CAA & Compounding Rules',
  effectiveFrom: '2019-08-15',
  status: 'VERIFIED',
  verifyNote: RD1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch15',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File after MGT-14 SR approval & creditor/newspaper notices (typical 30–60d event workflow).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Board / Special Resolution Trigger',
    dateFieldKey: 'resolutionDate',
    note: 'If RD issues defects, cure using RD-GNL-5 (max 2 resubmissions).',
  }),
  sections: [
    {
      id: 'rd1-purpose',
      title: 'Part A — Regional Director Application Purpose & Underlying SRN',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'rdJurisdiction',
          label: 'Regional Director Bench',
          type: 'dropdown',
          required: true,
          defaultValue: 'WR',
          options: [
            { value: 'WR', label: 'RD Western Region (Mumbai)' },
            { value: 'NR', label: 'RD Northern Region (New Delhi)' },
            { value: 'SR', label: 'RD Southern Region (Chennai)' },
            { value: 'ER', label: 'RD Eastern Region (Kolkata)' },
            { value: 'SER', label: 'RD South-East Region (Hyderabad)' },
            { value: 'NWR', label: 'RD North-Western Region (Ahmedabad)' },
            { value: 'NER', label: 'RD North-Eastern Region (Guwahati)' },
          ],
        },
        {
          key: 'purpose',
          label: 'Purpose of Application to Regional Director',
          type: 'dropdown',
          required: true,
          defaultValue: 'sec_13_4_shift_ro',
          options: [
            { value: 'sec_2_41_fy', label: 'Sec. 2(41) — Change of Financial Year' },
            { value: 'sec_14_pub_to_pvt', label: 'Sec. 14 — Conversion of Public → Private Company' },
            { value: 'sec_13_4_shift_ro', label: 'Sec. 13(4) — Shifting Registered Office Across States' },
            { value: 'sec_441_compounding', label: 'Sec. 441 — Compounding of Offences (≤₹25L penalty)' },
            { value: 'sec_233_ftm', label: 'Sec. 233 — Fast-Track Merger / Amalgamation' },
          ],
        },
        {
          key: 'resolutionDate',
          label: 'Date of Board / Special Resolution',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'mgt14Srn',
          label: 'MGT-14 SRN (Special Resolution — required for Sec. 13/14)',
          type: 'text',
          placeholder: 'AB6789012',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'noticeDate',
          label: 'Newspaper Advertisement Date (INC-25A / INC-26)',
          type: 'date',
        },
      ],
    },
    {
      id: 'rd1-docs',
      title: 'Part B — Dynamic Compliance Checklist',
      fields: [
        {
          key: 'creditorListCertified',
          label: 'Creditor list certified by 2 directors (incl. MD) + auditor (Sec. 13/14)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'newspaperNoticePublished',
          label: 'Newspaper notice INC-25A (Sec. 14) / INC-26 (Sec. 13) published?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'objectionsReceived',
          label: 'Number of Objections Received from Creditors / Regulators',
          type: 'number',
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'applicationSummary',
          label: 'Grounds & Relief Sought from Regional Director',
          type: 'textarea',
          required: true,
          placeholder: 'State statutory grounds, creditor protection, and exact relief prayed for.',
        },
        {
          key: 'dynamicRequirements',
          label: 'Dynamic Mandatory Attachments Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const p = String(v.purpose || 'sec_13_4_shift_ro');
            if (p === 'sec_14_pub_to_pvt') {
              return 'Requires: MGT-14 SRN + INC-25A newspaper notice + Creditor list (2 directors + auditor) + altered AOA.';
            }
            if (p === 'sec_13_4_shift_ro') {
              return 'Requires: MGT-14 SRN + INC-26 newspaper notice + Creditor list (2 directors + auditor) + Chief Secy notice.';
            }
            if (p === 'sec_233_ftm') {
              return 'Requires: CAA-9/CAA-10/CAA-11 + 90% member & 9/10th creditor approvals (Dec 2025 small co. limits ₹10/₹100 Cr).';
            }
            if (p === 'sec_441_compounding') {
              return 'Requires: Offence details, RoC default report, financial statements & board authority (cap ≤₹25L).';
            }
            return 'Requires: Foreign holding/subsidiary consolidation proof + Board resolution for FY alignment.';
          },
        },
        {
          key: 'dueWindowComputed',
          label: 'Workflow Target Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.resolutionDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'rd1-sr-mgt14',
      label: 'Board / Special Resolution & MGT-14 Receipt',
      description: 'Certified true copy of SR, explanatory statement, and MGT-14 challan.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'RD1_Resolution_MGT14.pdf',
    },
    {
      id: 'rd1-creditor-list',
      label: 'Certified List of Creditors & Affidavit (2 Directors + Auditor)',
      description: 'Mandatory for Sec. 13(4) & Sec. 14 applications (latest date ≤30 days prior to filing).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      requiredWhen: (v) => ['sec_13_4_shift_ro', 'sec_14_pub_to_pvt'].includes(String(v.purpose || '')),
      sampleDocumentLabel: 'RD1_Creditor_List_Affidavit.pdf',
    },
    {
      id: 'rd1-news-proof',
      label: 'Newspaper Advertisement Proof (INC-25A / INC-26)',
      description: '1 English + 1 vernacular newspaper clipping showing publication before RD-1 filing.',
      required: false,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      requiredWhen: (v) => ['sec_13_4_shift_ro', 'sec_14_pub_to_pvt'].includes(String(v.purpose || '')),
      sampleDocumentLabel: 'RD1_Newspaper_INC25A_INC26.pdf',
    },
  ],
  validators: [
    {
      id: 'rd1-dynamic-sec13-14',
      description: 'Dynamic validation for Sec. 13(4) & Sec. 14 mandatory attachments.',
      severity: 'error',
      check: (v) => {
        const p = String(v.purpose || '');
        if (p === 'sec_13_4_shift_ro' || p === 'sec_14_pub_to_pvt') {
          if (!String(v.mgt14Srn || '').trim()) {
            return {
              ruleId: 'rd1-dynamic-sec13-14',
              severity: 'error',
              fieldKey: 'mgt14Srn',
              message: 'MGT-14 SRN is mandatory for Sec. 13(4) RO shifting and Sec. 14 Public-to-Private conversion.',
            };
          }
          if (!v.creditorListCertified) {
            return {
              ruleId: 'rd1-dynamic-sec13-14',
              severity: 'error',
              fieldKey: 'creditorListCertified',
              message: 'Attach creditor list certified by 2 directors (incl. MD) & statutory auditor.',
            };
          }
          if (!v.newspaperNoticePublished) {
            return {
              ruleId: 'rd1-dynamic-sec13-14',
              severity: 'error',
              fieldKey: 'newspaperNoticePublished',
              message: `Publish ${p === 'sec_14_pub_to_pvt' ? 'INC-25A' : 'INC-26'} newspaper notice before submitting RD-1.`,
            };
          }
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'rd-1',
    code: 'RD-1',
    legalBasis: 'Sec. 2(41), Sec. 13(4), Sec. 14(1), Sec. 233 & Sec. 441 of the Companies Act, 2013.',
    whenRequired:
      'Primary application form to seek approval of the Regional Director for FY change, Public-to-Private conversion (post-2019), inter-state RO shift, compounding (≤₹25L penalty), or fast-track merger objections/confirmation.',
    dueDate: 'Event-driven after SR (MGT-14) and statutory creditor/newspaper notice timelines (≤30 days creditor list freshness).',
    feesNote: '₹2,000–₹6,000 RD application fee depending on purpose & authorised share capital slab.',
    attachments: [
      'Special Resolution, Explanatory Statement & MGT-14 SRN (Sec. 13/14)',
      'Creditor list certified by 2 directors + statutory auditor (≤30d old)',
      'Newspaper notice clipping (INC-25A for Sec. 14; INC-26 for Sec. 13)',
      'Notice to Chief Secretary / RoC / sectoral regulators',
      'Board Resolution, MOA/AOA, & affidavit verifying petition',
    ],
    steps: [
      'Processing Type: Non-STP (Regional Director adjudication; 60-day disposal window u/s 13(5)).',
      'Select exact statutory purpose — form validates mandatory checklist dynamically.',
      'Submit RD-1 on MCA V3; save the generated SRN immediately.',
      'If RD flags defects, cure via linked RD-GNL-5 (max 2 resubmissions).',
      'Upon RD order, file INC-28 within 30 days (7 days for Sec. 441 compounding).',
    ],
    errors: [
      {
        error: 'Creditor list older than 30 days before filing RD-1',
        cause: 'Delay between auditor certification and portal upload.',
        fix: 'Re-certify list as of a date ≤30 days prior to RD-1 submission.',
      },
      {
        error: 'Missing INC-25A (Sec. 14) or INC-26 (Sec. 13) newspaper clippings',
        cause: 'Publishing notice without waiting period or in wrong language.',
        fix: 'Publish in 1 English + 1 vernacular daily circulating in RO district.',
      },
    ],
    examAngle:
      'Cross-link pipeline: MGT-14 → INC-25A/INC-26 → RD-1 → (RD-GNL-5 if defect) → RD Order → INC-28 (+ INC-22 for Sec. 13). Note: Sec. 441 RD ceiling is ₹25L fine; above ₹25L goes to NCLT.',
    effectiveFrom: '2019-08-15',
    status: 'VERIFIED',
    verifyNote: RD1_VERIFY,
  }),
  computeFee: makeRdApplicationFee(RD1_VERIFY),
  filingPurpose: (v) =>
    `RD-1 Application (${String(v.purpose || 'general').replace(/_/g, ' ')})`,
};

// ============================================================================
// 8. RD-GNL-5 — Addendum / Rectification of Defects in RD-1 Application
// ============================================================================
const RDGNL5_VERIFY =
  'VERIFY — ₹0 separate fee for defect-rectification addendum RD-GNL-5 filed within the RD defect letter timeline (if resubmitted timely; max 2 resubmissions).';

export const rdGnl5Schema: FormSchema = {
  formId: 'rd-gnl-5',
  formCode: 'RD-GNL-5',
  title: 'Addendum / Rectification of Defects in Application Filed with Regional Director',
  category: 'Other',
  section: 'General Filing Rules / RD Procedures',
  rulesRef: 'Rule 10, Companies (Registration Offices & Fees) Rules, 2014',
  effectiveFrom: '2016-11-01',
  status: 'VERIFIED',
  verifyNote: RDGNL5_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ca-final-ch15',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 15 days of RD defect / resubmission letter (max 2 resubmissions permitted).',
    daysFromEvent: 15,
    source: 'RULE',
    eventLabel: 'Date of RD Defect / Resubmission Letter',
    dateFieldKey: 'defectLetterDate',
    note: 'Failure to cure within 2 resubmissions causes automatic rejection / forfeiture of RD-1 fee.',
  }),
  sections: [
    {
      id: 'rdgnl5-core',
      title: 'Part A — Parent RD-1 Linkage & Defect Letter Details',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'parentRd1Srn',
          label: 'Parent RD-1 Application SRN',
          type: 'text',
          required: true,
          placeholder: 'AB6789012',
          pattern: SRN_PATTERN,
          patternMessage: SRN_PATTERN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'RD-1'),
        },
        {
          key: 'defectLetterDate',
          label: 'Date of RD Defect / Resubmission Communication',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'defectLetterRef',
          label: 'RD Defect Letter Reference Number',
          type: 'text',
          required: true,
          placeholder: 'RD(WR)/DEF/2026/318',
        },
        {
          key: 'resubmissionCount',
          label: 'Resubmission Attempt Number (Max 2)',
          type: 'number',
          required: true,
          min: 1,
          max: 3,
          defaultValue: 1,
        },
        {
          key: 'defectCategory',
          label: 'Primary Defect Category Being Rectified',
          type: 'dropdown',
          required: true,
          defaultValue: 'creditor_list',
          options: [
            { value: 'creditor_list', label: 'Stale / Uncertified Creditor List or Affidavit' },
            { value: 'newspaper_notice', label: 'Defective INC-25A / INC-26 Newspaper Notice' },
            { value: 'mgt14_mismatch', label: 'MGT-14 / Resolution / Charter Mismatch' },
            { value: 'valuer_report', label: 'Missing / Revised Valuation or Audited Financials' },
            { value: 'regulator_noc', label: 'Pending Regulator / Tax / Chief Secy NOC' },
          ],
        },
      ],
    },
    {
      id: 'rdgnl5-rectify',
      title: 'Part B — Rectification Reply & Status Check',
      fields: [
        {
          key: 'rectificationRemarks',
          label: 'Point-by-Point Reply to RD Defects',
          type: 'textarea',
          required: true,
          placeholder: 'Address every objection raised in the RD defect letter with exact exhibit references.',
        },
        {
          key: 'checklistVerified',
          label: 'All rectified documents signed, legible, and cross-checked with RD-1?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'attemptStatus',
          label: 'Resubmission Cap Check (Rule 10)',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const c = Number(v.resubmissionCount || 1);
            if (c > 2) return 'BLOCKED — Exceeds maximum 2 resubmissions. Fresh RD-1 required.';
            if (c === 2) return 'FINAL CHANCE (2/2) — Any remaining defect triggers rejection.';
            return `Attempt ${c}/2 — Within permitted resubmission limit.`;
          },
        },
        {
          key: 'dueDateComputed',
          label: '15-Day Defect Cure Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.defectLetterDate || l.referenceDate), 15),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'rdgnl5-reply',
      label: 'Point-by-Point Rectification Letter (PDF)',
      description: 'Formal reply signed by authorised director/PCS referencing RD defect letter number.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'RDGNL5_Defect_Reply.pdf',
    },
    {
      id: 'rdgnl5-docs',
      label: 'Rectified Supporting Exhibits / Fresh Affidavit / NOC',
      description: 'Corrected creditor list, fresh newspaper clippings, or pending regulator NOC.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'RDGNL5_Rectified_Exhibits.pdf',
    },
  ],
  validators: [
    {
      id: 'rdgnl5-max-resub',
      description: 'Maximum 2 resubmissions allowed under Rule 10.',
      severity: 'error',
      check: (v) =>
        Number(v.resubmissionCount || 1) > 2
          ? {
              ruleId: 'rdgnl5-max-resub',
              severity: 'error',
              fieldKey: 'resubmissionCount',
              message: 'Rule 10 caps resubmissions at 2 attempts. A fresh RD-1 with new fees must be filed.',
            }
          : null,
    },
    {
      id: 'rdgnl5-checklist',
      description: 'Rectified attachments must be verified before filing.',
      severity: 'error',
      check: (v) =>
        v.checklistVerified
          ? null
          : {
              ruleId: 'rdgnl5-checklist',
              severity: 'error',
              fieldKey: 'checklistVerified',
              message: 'Confirm all rectified attachments are signed and cross-checked with parent RD-1.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'rd-gnl-5',
    code: 'RD-GNL-5',
    legalBasis: 'Rule 10, Companies (Registration Offices & Fees) Rules, 2014 & RD Addendum Procedure.',
    whenRequired:
      'Filed solely to submit additional/rectified documents or reply to defects raised by the Regional Director against a pending parent RD-1 application.',
    dueDate: 'Within 15 days of RD defect/resubmission letter (maximum 2 resubmissions allowed).',
    feesNote: '₹0 filing fee for valid RD-GNL-5 addendum within the 15-day cure window (forfeits RD-1 fee if rejected after 2 attempts).',
    attachments: [
      'Copy of RD defect / scrutiny letter',
      'Point-by-point rectification reply signed by director/PCS',
      'Rectified exhibits (fresh creditor list, NOC, newspaper proof, valuation addendum)',
    ],
    steps: [
      'Processing Type: Non-STP (tagged to original RD-1 desk officer file).',
      'Enter exact parent RD-1 SRN (validate spelling — wrong SRN orphans the reply).',
      'Ensure attempt count ≤ 2 and submit within 15 days of defect letter.',
      'After defect closure and RD approval, proceed to INC-28.',
    ],
    errors: [
      {
        error: 'Wrong parent RD-1 SRN entered',
        cause: 'Linking MGT-14 SRN instead of RD-1 SRN.',
        fix: 'Copy exact parent RD-1 SRN from the RD defect communication.',
      },
      {
        error: 'Exceeding 2 resubmission attempts',
        cause: 'Incomplete first reply forcing a 3rd submission.',
        fix: 'Cure every defect comprehensively in Attempt 1; Rule 10 rejects after Attempt 2.',
      },
    ],
    examAngle:
      'Cross-link: RD-1 → RD Defect Letter → RD-GNL-5 (15d, max 2) → RD Order → INC-28 (30d).',
    effectiveFrom: '2016-11-01',
    status: 'VERIFIED',
    verifyNote: RDGNL5_VERIFY,
  }),
  computeFee: makeSlabFee({
    verifyNote: RDGNL5_VERIFY,
    fixedBaseFee: 0,
    fixedLateFee: 0,
    labelSuffix: 'Non-STP Addendum',
  }),
  filingPurpose: (v) =>
    `RD-GNL-5 Defect Reply (Parent ${String(v.parentRd1Srn || 'RD-1')} · Attempt ${String(v.resubmissionCount || 1)}/2)`,
};

// ============================================================================
// 9. CRL-1 — Return on Number of Layers of Subsidiaries
// ============================================================================
const CRL1_VERIFY =
  'VERIFY — Normal fee per Table I capital slab; Rule 2(5) prescribes penalty up to ₹10,000 + ₹1,000/day continuing default for violating the 2-layer restriction.';

export const crl1Schema: FormSchema = {
  formId: 'crl-1',
  formCode: 'CRL-1',
  title: 'Return on Number of Layers of Subsidiaries',
  category: 'Other',
  section: 'Sec. 2(87) Proviso',
  rulesRef: 'Companies (Restriction on Number of Layers) Rules, 2017',
  effectiveFrom: '2017-09-20',
  status: 'VERIFIED',
  verifyNote: CRL1_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ca-final-ch12',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 150 days from notification (20 Sep 2017) for legacy >2 layers; event-driven compliance return.',
    daysFromEvent: 150,
    source: 'RULE',
    eventLabel: 'Trigger / Notification Reference Date',
    dateFieldKey: 'triggerDate',
    note: 'Max 2 layers of subsidiaries permitted (1 layer of WOS excluded from layer count).',
  }),
  sections: [
    {
      id: 'crl1-core',
      title: 'Part A — Holding-Subsidiary Tree & Layer Exemption Status',
      fields: [
        {
          key: 'cin',
          label: 'Holding Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'entityExemptionCategory',
          label: 'Exempt Class Check (Rule 2(2))',
          type: 'dropdown',
          required: true,
          defaultValue: 'none',
          options: [
            { value: 'none', label: 'Non-Exempt Company (2-Layer Cap Applies)' },
            { value: 'banking', label: 'Banking Company (Exempt)' },
            { value: 'nbfc_systemic', label: 'Systemically Important NBFC (RBI-Registered, Exempt)' },
            { value: 'insurance', label: 'Insurance Company (IRDAI-Regulated, Exempt)' },
            { value: 'govt_company', label: 'Government Company (Sec. 2(45), Exempt)' },
          ],
        },
        {
          key: 'triggerDate',
          label: 'Reporting / Structure Reference Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'totalRawLayers',
          label: 'Total Vertical Subsidiary Layers (Raw Count)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 2,
        },
        {
          key: 'includesOneWosLayer',
          label: 'Includes 1 layer of Wholly-Owned Subsidiary (WOS — excluded from cap)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'directSubsidiariesCount',
          label: 'Total Number of Direct Subsidiaries (Layer 1)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 1,
        },
        {
          key: 'foreignSubsidiariesIncluded',
          label: 'Are step-down foreign subsidiaries included in count (Rule 2(1) proviso)?',
          type: 'checkbox',
          defaultValue: true,
          helpText: 'Acquiring a foreign co. with subsidiaries governed by foreign law is exempt.',
        },
      ],
    },
    {
      id: 'crl1-cap',
      title: 'Part B — Rule 2(1) Cap Check & Rule 2(5) Penalty Exposure',
      fields: [
        {
          key: 'treeSummary',
          label: 'Subsidiary Tree Mapping (Name, CIN/Reg No., % Holding, Layer)',
          type: 'textarea',
          required: true,
          placeholder: 'Layer 1: Alpha Tech WOS (100%) → Layer 2: Beta Mfg Ltd (76%) → Layer 3: Gamma Pvt Ltd (60%).',
        },
        {
          key: 'daysInContravention',
          label: 'Days in Contravention (if exceeding 2 effective layers)',
          type: 'number',
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'effectiveLayerCheck',
          label: 'Effective Layer Count & Cap Compliance',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const raw = Number(v.totalRawLayers || 0);
            const wos = Boolean(v.includesOneWosLayer);
            const exempt = String(v.entityExemptionCategory || 'none') !== 'none';
            const effective = Math.max(0, raw - (wos ? 1 : 0));
            if (exempt) {
              return `EXEMPT (${String(v.entityExemptionCategory).toUpperCase()}) — 2-layer cap does not apply (raw: ${raw}).`;
            }
            if (effective > 2) {
              return `BREACH — ${effective} effective layers exceed max 2-layer cap! (Raw ${raw}${wos ? ' − 1 WOS' : ''}).`;
            }
            return `COMPLIANT — ${effective} effective layer(s) ≤ 2-layer cap (Raw ${raw}${wos ? ' − 1 WOS' : ''}).`;
          },
        },
        {
          key: 'rule25PenaltyAlert',
          label: 'Penalty Alert u/r 2(5) (Company & Every Officer)',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const raw = Number(v.totalRawLayers || 0);
            const wos = Boolean(v.includesOneWosLayer);
            const exempt = String(v.entityExemptionCategory || 'none') !== 'none';
            const effective = Math.max(0, raw - (wos ? 1 : 0));
            const days = Number(v.daysInContravention || 0);
            if (exempt || effective <= 2) return '₹0 — No Rule 2(5) penalty exposure.';
            const maxPen = 10000 + days * 1000;
            return `PENALTY ALERT u/r 2(5): Up to ${formatInr(maxPen)} (₹10,000 + ₹1,000 × ${days}d) for company & every officer in default.`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'crl1-tree-chart',
      label: 'Holding–Subsidiary Organisational Tree & % Shareholding Chart',
      description: 'Visual layer diagram showing CINs, WOS status, and foreign step-down notes.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'CRL1_Subsidiary_Layer_Chart.pdf',
    },
    {
      id: 'crl1-aoc1-ref',
      label: 'Extract of AOC-1 (Salient Features of Subsidiaries)',
      description: 'Cross-referenced against latest audited consolidated financial statements.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'CRL1_AOC1_Extract.pdf',
    },
  ],
  validators: [
    {
      id: 'crl1-layer-warning',
      description: 'Flag warning if non-exempt company exceeds 2 effective layers.',
      severity: 'warning',
      check: (v) => {
        const raw = Number(v.totalRawLayers || 0);
        const wos = Boolean(v.includesOneWosLayer);
        const exempt = String(v.entityExemptionCategory || 'none') !== 'none';
        const effective = Math.max(0, raw - (wos ? 1 : 0));
        if (!exempt && effective > 2) {
          return {
            ruleId: 'crl1-layer-warning',
            severity: 'warning',
            fieldKey: 'totalRawLayers',
            message: `Exceeds 2 effective layers (${effective} layers). Attracts Rule 2(5) penalty of ₹10,000 + ₹1,000/day continuing default.`,
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'crl-1',
    code: 'CRL-1',
    legalBasis:
      'Sec. 2(87) Proviso & Companies (Restriction on Number of Layers) Rules, 2017 (eff. 20 Sep 2017).',
    whenRequired:
      'Discloses subsidiary layers when holding structures exceed 2 layers (grandfathered pre-2017 entities) or to verify ongoing compliance against the 2-layer restriction.',
    dueDate: 'Legacy disclosure within 150 days of 20 Sep 2017; ongoing monitoring before creating any new step-down subsidiary.',
    feesNote:
      'Table I capital-slab normal fee + penalty u/r 2(5) up to ₹10,000 + ₹1,000/day for every continuing day of default (on company & every officer).',
    attachments: [
      'Organisational holding-subsidiary layer chart with % holding & CINs',
      'Board Resolution / WOS confirmation certificate',
      'Extract of AOC-1 from audited financials',
    ],
    steps: [
      'Processing Type: Non-STP (RoC record & layering scrutiny).',
      'Check if holding company is exempt (Banking, SI-NBFC, Insurance, or Government company).',
      'Count vertical subsidiary layers — exclude at most ONE layer of Wholly-Owned Subsidiary (WOS).',
      'Cross-verify with AOC-1 and Sec. 186(1) (which separately limits investment companies to 2 layers).',
    ],
    errors: [
      {
        error: 'Double-counting or wrongly excluding multiple WOS layers',
        cause: 'Excluding every WOS in a chain instead of just ONE layer of WOS.',
        fix: 'Only ONE layer of WOS is excluded from the 2-layer calculation under Rule 2(1).',
      },
      {
        error: 'Confusing Sec. 186(1) investment layers with Sec. 2(87) subsidiary layers',
        cause: 'Both use a "2-layer" test with different scope.',
        fix: 'Sec. 186(1) restricts layers of investment companies; CRL-1 / Sec. 2(87) restricts layers of subsidiaries.',
      },
    ],
    examAngle:
      'Cross-link: AOC-1 (subsidiary disclosure) + Sec. 186(1) (2 investment layers) + Sec. 2(87) CRL-1 (2 subsidiary layers + 1 WOS exclusion + exempt Banking/NBFC/Insurance/Govt cos). Penalty u/r 2(5) = ₹10k + ₹1k/day.',
    effectiveFrom: '2017-09-20',
    status: 'VERIFIED',
    verifyNote: CRL1_VERIFY,
  }),
  computeFee: makeSlabFee({ verifyNote: CRL1_VERIFY, labelSuffix: 'Rule 2(5) alert' }),
  filingPurpose: (v) =>
    `CRL-1 Subsidiary Layers Return (${String(v.totalRawLayers || 0)} raw layers)`,
};

export const INC_RD_CRL_SCHEMAS: Record<string, FormSchema> = {
  'inc-6': inc6Schema,
  'inc-18': inc18Schema,
  'inc-20': inc20Schema,
  'inc-22a': inc22aSchema,
  'inc-28': inc28Schema,
  'inc-35': inc35Schema,
  'rd-1': rd1Schema,
  'rd-gnl-5': rdGnl5Schema,
  'crl-1': crl1Schema,
};
