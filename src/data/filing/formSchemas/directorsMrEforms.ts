import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type { FormFeeComputation, FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';
import {
  makeAnnualDueDateRule,
  makeGuide,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const DIN_PATTERN = '^(?:[0-9]{7}|[0-9]{8}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16})$';
const DIN_MSG = 'Enter a 7-digit dummy DIN (e.g., 0012345). Real DINs have 8 digits — shortened by 1 digit for privacy.';
const SRN_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|SIM-SRN-[0-9A-Z-]{6,14}|[A-Z][A-Z0-9]{7,11})$';
const SRN_MSG = 'Enter an 8-char dummy SRN (e.g., DEMO1234). Real SRNs have 9 chars — shortened by 1 digit for privacy.';
const PAN_PATTERN = '^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$';
const PAN_MSG = 'Enter a 9-char dummy PAN (e.g., DEMOC123A). Real PANs have 10 chars — shortened by 1 digit for privacy.';
const EMAIL_PATTERN = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$';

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

function makeDirSlabFee(params: {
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
    const additionalFee =
      delayed > 0
        ? params.fixedLateFee !== undefined
          ? params.fixedLateFee
          : baseFee * calcAdditionalFeeMultiplier(delayed)
        : 0;
    const totalFee = baseFee + additionalFee;
    const suffix = params.labelSuffix ? ` · ${params.labelSuffix}` : '';
    const displayLabel =
      delayed > 0
        ? `${formatInr(totalFee)} (Base ${formatInr(baseFee)} + Late ${formatInr(additionalFee)}, ${delayed}d late${suffix})`
        : `${formatInr(baseFee)} (Normal Fee${suffix})`;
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

function computeEffectiveCapitalInr(ledger: CompanyLedger): number {
  const netWorth = ledger.financials.balanceSheet?.netWorth || 0;
  const puc = ledger.constitution.paidUpCapital || 0;
  return Math.max(netWorth, puc);
}

// ============================================================================
// 1. DIR-3 — Application for Allotment of DIN (Existing Company)
// ============================================================================
const DIR3_VERIFY =
  'VERIFY — Fixed ₹500 DIN application fee under Companies (Appointment & Qualification of Directors) Rules, 2014 (no late-fee slab; prospective application prior to appointment).';

export const dir3Schema: FormSchema = {
  formId: 'dir-3',
  formCode: 'DIR-3',
  title: 'Application for Allotment of Director Identification Number (DIN) for Existing Company',
  category: 'Directors',
  section: 'Sec. 153–154',
  rulesRef: 'Rule 9, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: DIR3_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Prior to appointment in existing company (Central Govt. allots DIN within 1 month u/s 154).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Application / Board Proposal Date',
    dateFieldKey: 'applicationDate',
    note: 'For new incorporations, DIN is allotted directly via SPICe+ (up to 3 directors).',
  }),
  sections: [
    {
      id: 'dir3-applicant',
      title: 'Part A — Applicant Personal & Identity Verification',
      fields: [
        {
          key: 'applicantName',
          label: 'Applicant Full Legal Name (as per PAN / Passport)',
          type: 'text',
          required: true,
          placeholder: 'e.g. Ananya Rajesh Mehta',
        },
        {
          key: 'fatherName',
          label: 'Father’s Full Name',
          type: 'text',
          required: true,
          placeholder: 'e.g. Rajesh Kumar Mehta',
        },
        {
          key: 'applicantType',
          label: 'Nationality / Identity Track',
          type: 'dropdown',
          required: true,
          defaultValue: 'indian',
          options: [
            { value: 'indian', label: 'Indian Citizen (PAN Mandatory)' },
            { value: 'foreign', label: 'Foreign National (Passport Mandatory)' },
          ],
        },
        {
          key: 'panOrPassport',
          label: 'Applicant PAN (Indian) / Passport Number (Foreign)',
          type: 'text',
          required: true,
          placeholder: 'DEMOC123A',
          pattern: '^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z]|[A-Z0-9]{6,15})$',
          patternMessage: 'Enter 9-char dummy PAN (DEMOC123A; real PAN is 10 chars — 1 digit short for privacy) or 6–15 char Passport.',
        },
        {
          key: 'dob',
          label: 'Date of Birth',
          type: 'date',
          required: true,
          defaultValue: '1988-05-15',
        },
        {
          key: 'email',
          label: 'Personal Email ID (for DIR-3 KYC linking)',
          type: 'text',
          required: true,
          pattern: EMAIL_PATTERN,
          patternMessage: 'Enter a valid personal email address.',
          placeholder: 'ananya.mehta@domain.in',
        },
      ],
    },
    {
      id: 'dir3-company',
      title: 'Part B — Existing Company Proposal & Digital Signatures',
      fields: [
        {
          key: 'companyCin',
          label: 'Existing Company CIN Proposing Appointment',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'applicationDate',
          label: 'Board Resolution / Application Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'noExistingDinConfirmed',
          label: 'Confirmed applicant does NOT already hold any DIN (Sec. 155 prohibition)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'applicantDscAffixed',
          label: 'Digital Signature (DSC) of Applicant affixed?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'companyVerifierDsc',
          label: 'DSC of Existing Director / CS / MD / CEO / CFO affixed?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'allotmentWindowCheck',
          label: 'Sec. 154 Allotment Window & Fee Summary',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            `Fee: ₹500 | Sec. 154 target allotment by: ${addDaysIso(String(v.applicationDate || l.referenceDate), 30)}`,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir3-id-proof',
      label: 'Self-Attested PAN Card (Indian) / Apostilled Passport (Foreign)',
      description: 'Name, father’s name, and DOB must match the e-Form character-for-character.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      sampleDocumentLabel: 'Applicant_PAN_Passport.pdf',
    },
    {
      id: 'dir3-address-proof',
      label: 'Self-Attested Address Proof (≤2 months old utility bill / bank statement)',
      description: 'Electricity/telephone bill or bank statement in applicant’s name.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      sampleDocumentLabel: 'Applicant_Address_Proof.pdf',
    },
    {
      id: 'dir3-board-res',
      label: 'Board Resolution Proposing Appointment in Existing Company',
      description: 'Extract of BR approving appointment subject to DIN allotment.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'BR_Proposing_Director_DIN.pdf',
    },
  ],
  validators: [
    {
      id: 'dir3-no-dup-din',
      description: 'Sec. 155 prohibits holding more than one DIN.',
      severity: 'error',
      check: (v) =>
        v.noExistingDinConfirmed
          ? null
          : {
              ruleId: 'dir3-no-dup-din',
              severity: 'error',
              fieldKey: 'noExistingDinConfirmed',
              message: 'Sec. 155 prohibits applying for a second DIN. Surrender duplicate DIN via DIR-5 if already allotted.',
            },
    },
    {
      id: 'dir3-dual-dsc',
      description: 'Both applicant DSC and existing director/CS verification DSC are required.',
      severity: 'error',
      check: (v) =>
        v.applicantDscAffixed && v.companyVerifierDsc
          ? null
          : {
              ruleId: 'dir3-dual-dsc',
              severity: 'error',
              fieldKey: 'applicantDscAffixed',
              message: 'Both Applicant DSC and Existing Company Director/CS verification DSC must be affixed u/r 9(3).',
            },
    },
  ],
  guide: makeGuide({
    formId: 'dir-3',
    code: 'DIR-3',
    legalBasis: 'Sec. 153–154 read with Rule 9, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Filed by an individual without a DIN when an existing company proposes to appoint them as a director. (First directors in new companies obtain DIN through SPICe+ Part B, capped at 3 directors.)',
    dueDate: 'Prior to appointment; Central Government allots DIN within 1 month u/s 154.',
    feesNote: '₹500 fixed MCA DIN allotment fee (no additional late-fee multiplier).',
    attachments: [
      'Self-attested PAN (Indian) / notarised & apostilled Passport (Foreign)',
      'Recent address proof (≤2 months old) & passport-size photograph',
      'Board Resolution of existing company proposing appointment',
      'Verification DSC by existing director / MD / CEO / CFO / CS',
    ],
    steps: [
      'Processing Type: STP (instant provisional/approved DIN if zero duplicate match); Non-STP (sent to RD/DIN Cell if name/DOB matches existing record).',
      'Verify applicant does NOT already hold an approved or deactivated DIN (Sec. 155 bar).',
      'Ensure applicant name, father’s name, and DOB match PAN database exactly.',
      'Affix DSC of both applicant AND existing company director/CS and pay ₹500.',
      'On allotment, intimate company via DIR-3B within 30 days → company files DIR-3C (15d) & DIR-12 (30d).',
    ],
    errors: [
      {
        error: 'Duplicate match flagged by DIN Cell',
        cause: 'Applicant already has an old/deactivated DIN linked to same PAN/name/DOB.',
        fix: 'Retrieve old DIN and reactivate via DIR-3 KYC instead of filing a new DIR-3.',
      },
      {
        error: 'PAN mismatch (abbreviated middle name or initial)',
        cause: 'Form text differs from Income Tax PAN master data.',
        fix: 'Expand initials strictly matching the PAN database.',
      },
    ],
    examAngle:
      'Cross-link pipeline: DIR-3 (₹500) → DIR-3B (30d to company) → DIR-3C (15d to RoC) → DIR-2 + DIR-12 (30d appointment). Holding >1 DIN violates Sec. 155 (penalty u/s 159).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: DIR3_VERIFY,
  }),
  computeFee: makeDirSlabFee({
    verifyNote: DIR3_VERIFY,
    fixedBaseFee: 500,
    fixedLateFee: 0,
    labelSuffix: 'STP / DIN Cell',
  }),
  filingPurpose: (v) => `DIR-3 DIN Allotment — ${String(v.applicantName || 'Proposed Director')}`,
};

// ============================================================================
// 2. DIR-3 KYC — Annual KYC of Directors (Rule 12A)
// ============================================================================
const DIR3KYC_VERIFY =
  'VERIFY — ₹0 fee if filed on or before 30 September annually; FIXED ₹5,000 flat reactivation fee thereafter to clear "Deactivated due to non-filing of DIR-3 KYC" status.';

export const dir3KycSchema: FormSchema = {
  formId: 'dir-3-kyc',
  formCode: 'DIR-3 KYC',
  title: 'Annual KYC of Director Holding DIN (e-Form & KYC-WEB)',
  category: 'Directors',
  section: 'Sec. 153 & Rule 12A',
  rulesRef: 'Rule 12A, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2018-07-10',
  status: 'VERIFIED',
  verifyNote: DIR3KYC_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: 'Annually on or before 30 September for every approved DIN allotted on or before 31 March.',
    monthDay: '09-30',
    source: 'RULE',
    eventLabel: 'Preceding Financial Year End (31 March)',
    note: 'Late reactivation triggers a flat ₹5,000 fee.',
  }),
  sections: [
    {
      id: 'dir3kyc-core',
      title: 'Part A — DIN Status & Filing Mode Selector',
      fields: [
        {
          key: 'directorDin',
          label: 'Director DIN (8 digits)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'directorName',
          label: 'Director Full Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Promoter Director',
        },
        {
          key: 'filingMode',
          label: 'KYC Filing Mode (Rule 12A)',
          type: 'dropdown',
          required: true,
          defaultValue: 'kyc_web',
          options: [
            { value: 'kyc_eform', label: 'DIR-3 KYC e-Form (First-time OR change in Mobile / Email / Details)' },
            { value: 'kyc_web', label: 'DIR-3 KYC-WEB (Annual OTP Verification — No Change)' },
          ],
        },
        {
          key: 'dinStatus',
          label: 'Current MCA Master Data DIN Status',
          type: 'dropdown',
          required: true,
          defaultValue: 'approved',
          options: [
            { value: 'approved', label: 'Approved / Active (On-time renewal)' },
            { value: 'deactivated_kyc', label: 'Deactivated due to non-filing of DIR-3 KYC' },
          ],
        },
        {
          key: 'emailOrMobileChanged',
          label: 'Has personal Email ID or Mobile Number changed since last KYC?',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      id: 'dir3kyc-otp',
      title: 'Part B — OTP Verification, Filing Date & Reactivation Fee',
      fields: [
        {
          key: 'personalEmail',
          label: 'Unique Personal Email ID (OTP Verified)',
          type: 'text',
          required: true,
          pattern: EMAIL_PATTERN,
          patternMessage: 'Enter a valid unique email address.',
          placeholder: 'director.personal@domain.in',
        },
        {
          key: 'personalMobile',
          label: 'Unique Personal Mobile Number (OTP Verified)',
          type: 'text',
          required: true,
          pattern: '^[0-9]{10}$',
          patternMessage: 'Enter a 10-digit personal mobile number.',
          placeholder: '9820012345',
        },
        {
          key: 'filingDate',
          label: 'KYC Submission Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'otpVerified',
          label: 'Both Email OTP and Mobile OTP verified on MCA V3?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'kycFeeSummary',
          label: '₹5,000 Flat Reactivation Fee Calculator',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const status = String(v.dinStatus || 'approved');
            const dt = String(v.filingDate || '');
            const mmdd = dt.length >= 10 ? dt.slice(5, 10) : '09-01';
            const late = status === 'deactivated_kyc' || mmdd > '09-30';
            return late
              ? 'FLAT ₹5,000 REACTIVATION FEE — DIN status "Deactivated due to non-filing of DIR-3 KYC" cleared on payment.'
              : '₹0 NIL FEE — Filed on or before 30 September.';
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir3kyc-id-addr',
      label: 'Self-Attested PAN / Aadhaar / Passport & Address Proof (if e-Form)',
      description: 'Required only for DIR-3 KYC e-Form (first-time or updating particulars); omitted for KYC-WEB.',
      required: false,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      requiredWhen: (v) => String(v.filingMode) === 'kyc_eform',
      sampleDocumentLabel: 'DIR3KYC_Identity_Address.pdf',
    },
    {
      id: 'dir3kyc-prof-cert',
      label: 'Practising CA / CS / CMA Digital Certification (if e-Form)',
      description: 'Mandatory pre-certification for e-Form mode.',
      required: false,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      requiredWhen: (v) => String(v.filingMode) === 'kyc_eform',
      sampleDocumentLabel: 'DIR3KYC_PCS_Cert.pdf',
    },
  ],
  validators: [
    {
      id: 'dir3kyc-change-mode',
      description: 'Changes in email or mobile mandate e-Form mode (not KYC-WEB).',
      severity: 'error',
      check: (v) =>
        v.emailOrMobileChanged && String(v.filingMode) === 'kyc_web'
          ? {
              ruleId: 'dir3kyc-change-mode',
              severity: 'error',
              fieldKey: 'filingMode',
              message: 'Select "DIR-3 KYC e-Form" (not KYC-WEB) whenever personal email or mobile has changed.',
            }
          : null,
    },
    {
      id: 'dir3kyc-otp',
      description: 'Email and Mobile OTP verification is compulsory.',
      severity: 'error',
      check: (v) =>
        v.otpVerified
          ? null
          : {
              ruleId: 'dir3kyc-otp',
              severity: 'error',
              fieldKey: 'otpVerified',
              message: 'Verify both personal Email OTP and Mobile OTP before submitting DIR-3 KYC.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'dir-3-kyc',
    code: 'DIR-3 KYC',
    legalBasis: 'Sec. 153 read with Rule 12A, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Every individual holding an approved DIN on 31 March must complete KYC annually — even if currently disqualified or holding zero directorships.',
    dueDate: 'Annually on or before 30 September.',
    feesNote: '₹0 within due date (up to 30 Sep); flat ₹5,000 fee to reactivate a deactivated DIN.',
    attachments: [
      'DIR-3 KYC-WEB: No document upload — OTP on pre-registered personal email & mobile only',
      'DIR-3 KYC e-Form: PAN/Passport, Aadhaar/address proof, and CA/CS/CMA digital certification',
    ],
    steps: [
      'Processing Type: STP (instant KYC approval / reactivation after OTP & payment).',
      'Use KYC-WEB if email/mobile unchanged; use e-Form if first-time or changing contact details.',
      'Enter unique personal email & mobile (cannot be shared across directors or CS).',
      'Complete OTP verification and pay ₹0 (on time) or ₹5,000 (if deactivated).',
    ],
    errors: [
      {
        error: 'Attempting KYC-WEB when mobile/email has changed',
        cause: 'Trying to avoid e-Form professional certification.',
        fix: 'Switch to DIR-3 KYC e-Form to update mobile/email.',
      },
      {
        error: 'Shared company email/mobile rejected',
        cause: 'Rule 12A requires unique personal contact credentials.',
        fix: 'Provide the director’s own unique email & mobile.',
      },
    ],
    examAngle:
      'Deactivated DIN ("Deactivated due to non-filing of DIR-3 KYC") blocks filing of DIR-12, INC-22A, AOC-4, and MGT-7 across ALL companies where the individual is a director. Cross-link: DIR-3 → DIR-3 KYC → DIR-6 (other changes) / DIR-5 (surrender).',
    effectiveFrom: '2018-07-10',
    status: 'VERIFIED',
    verifyNote: DIR3KYC_VERIFY,
  }),
  computeFee: makeDirSlabFee({
    verifyNote: DIR3KYC_VERIFY,
    fixedBaseFee: 0,
    fixedLateFee: 5000,
    labelSuffix: 'STP · ₹5k reactivation',
  }),
  filingPurpose: (v) =>
    `DIR-3 KYC (${String(v.filingMode) === 'kyc_eform' ? 'e-Form' : 'WEB'}) — DIN ${String(v.directorDin || '')}`,
};

// ============================================================================
// 3. DIR-3C — Intimation of DIN by Company to Registrar
// ============================================================================
const DIR3C_VERIFY =
  'VERIFY — Normal fee per Table I capital slab; Sec. 157(2) prescribes penalty of ₹25,000 + ₹100/day (capped at ₹1,00,000) for company AND every officer in default.';

export const dir3cSchema: FormSchema = {
  formId: 'dir-3c',
  formCode: 'DIR-3C',
  title: 'Intimation of Director Identification Number (DIN) by Company to Registrar',
  category: 'Directors',
  section: 'Sec. 157',
  rulesRef: 'Rule 10A, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: DIR3C_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 15 days of receipt of DIR-3B intimation from the director (Sec. 157(1)).',
    daysFromEvent: 15,
    source: 'ACT',
    eventLabel: 'Date of Receipt of DIR-3B from Director',
    dateFieldKey: 'dir3bReceiptDate',
    note: 'Failure attracts Sec. 157(2) penalty: ₹25,000 + ₹100/day (max ₹1L each).',
  }),
  sections: [
    {
      id: 'dir3c-core',
      title: 'Part A — DIR-3B Receipt & DIN Intimation Details',
      fields: [
        {
          key: 'companyCin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'dir3bReceiptDate',
          label: 'Date of Receipt of DIR-3B Intimation from Director',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed DIR-3C Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'directorCount',
          label: 'Number of Directors Being Intimated',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 1,
        },
        {
          key: 'primaryDin',
          label: 'Director DIN (Primary Entry)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'dinListSummary',
          label: 'Complete DIN List (DIN — Name — Date of DIR-3B Receipt)',
          type: 'textarea',
          required: true,
          placeholder: '0012345 — Ananya Mehta — Received 12-12-2026',
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory 15-Day Deadline (Sec. 157(1))',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.dir3bReceiptDate || l.referenceDate), 15),
        },
        {
          key: 'sec157PenaltyAlert',
          label: 'Sec. 157(2) Daily Penalty Exposure Warning',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.dir3bReceiptDate || l.referenceDate), 15);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            if (late <= 0) return '₹0 — Within 15-day statutory window u/s 157(1).';
            const pen = Math.min(100000, 25000 + late * 100);
            return `PENALTY WARNING (${late}d late): ${formatInr(pen)} company + ${formatInr(pen)} per officer (capped at ₹1,00,000 each u/s 157(2)).`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir3c-dir3b',
      label: 'Signed Form DIR-3B Received from Director(s)',
      description: 'Written intimation furnished by director within 30 days of DIN allotment u/s 156.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'DIR3B_Director_Intimation.pdf',
    },
  ],
  validators: [
    {
      id: 'dir3c-late-warn',
      description: 'Warn on Sec. 157(2) penalty when filed beyond 15 days of DIR-3B receipt.',
      severity: 'warning',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.dir3bReceiptDate || l.referenceDate), 15);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        if (late > 0) {
          return {
            ruleId: 'dir3c-late-warn',
            severity: 'warning',
            fieldKey: 'filingDate',
            message: `Filing is ${late} day(s) past the 15-day Sec. 157(1) window — triggers Sec. 157(2) penalty (₹25,000 + ₹100/day, max ₹1L each).`,
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'dir-3c',
    code: 'DIR-3C',
    legalBasis: 'Sec. 157 read with Rule 10A, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Filed by every company receiving a DIR-3B DIN intimation from an existing/appointed director (u/s 156) to notify the RoC.',
    dueDate: 'Within 15 days of receipt of DIR-3B intimation from the director.',
    feesNote:
      'Table I normal fee + additional fee multiplier + Sec. 157(2) penalty: ₹25,000 + ₹100/day continuing (max ₹1,00,000) for company AND every officer in default.',
    attachments: [
      'Copy of DIR-3B received from each director showing exact date of receipt',
      'Board acknowledgement / inward register extract (best practice)',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon digital signature).',
      'Record inward receipt date of director’s DIR-3B (15-day clock starts here, NOT allotment date).',
      'Enter all DINs accurately and submit DIR-3C with company director/CS DSC.',
    ],
    errors: [
      {
        error: 'Measuring 15 days from DIN allotment instead of DIR-3B receipt',
        cause: 'Confusing Sec. 156 (30d director-to-company) with Sec. 157 (15d company-to-RoC).',
        fix: 'Start the 15-day DIR-3C clock strictly from the date the company received DIR-3B.',
      },
      {
        error: 'Unlinked / inactive DIN entered',
        cause: 'Typo in 8-digit DIN number.',
        fix: 'Verify DIN against MCA master data before submission.',
      },
    ],
    examAngle:
      'Remember the two-step clock: Sec. 156 (Director → Co. via DIR-3B within 30 days) → Sec. 157 (Co. → RoC via DIR-3C within 15 days). Both attract penalty for delay.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: DIR3C_VERIFY,
  }),
  computeFee: makeDirSlabFee({ verifyNote: DIR3C_VERIFY, labelSuffix: 'STP · Sec. 157(2)' }),
  filingPurpose: (v) => `DIR-3C DIN Intimation (${String(v.directorCount || 1)} director(s))`,
};

// ============================================================================
// 4. DIR-5 — Application for Surrender of DIN (Rule 11(f))
// ============================================================================
const DIR5_VERIFY =
  'VERIFY — Standard MCA DIR-5 filing fee under Companies (Registration Offices & Fees) Rules, 2014 (Table I flat/misc fee slab).';

export const dir5Schema: FormSchema = {
  formId: 'dir-5',
  formCode: 'DIR-5',
  title: 'Application for Surrender of Director Identification Number (DIN)',
  category: 'Directors',
  section: 'Sec. 153 & Sec. 155',
  rulesRef: 'Rule 11(f), Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: DIR5_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Event-driven surrender application (immediately upon detecting duplicate DIN or eligibility trigger).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Affidavit / Detection',
    dateFieldKey: 'affidavitDate',
  }),
  sections: [
    {
      id: 'dir5-core',
      title: 'Part A — DIN Surrender Reason & Zero-Association Verification',
      fields: [
        {
          key: 'surrenderDin',
          label: 'DIN to be Surrendered (8 digits)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'applicantName',
          label: 'DIN Holder Full Name',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Director Name',
        },
        {
          key: 'surrenderReason',
          label: 'Reason for Surrender (Rule 11(f))',
          type: 'dropdown',
          required: true,
          defaultValue: 'duplicate_din',
          options: [
            { value: 'duplicate_din', label: 'Duplicate DIN Allotted (retain oldest DIN)' },
            { value: 'never_appointed', label: 'Never Appointed as Director in Any Company / LLP' },
            { value: 'unsound_insolvent', label: 'Declared Unsound Mind / Adjudicated Insolvent' },
            { value: 'deceased', label: 'DIN Holder Deceased (filed by legal heir / relative)' },
          ],
        },
        {
          key: 'retainedDin',
          label: 'Oldest / Retained DIN (Mandatory if Duplicate DIN)',
          type: 'text',
          placeholder: '0012345',
          pattern: '^(?:0012345|DEMO[A-Z0-9_-]{4,20}|[0-9]{8}|)$',
          patternMessage: DIN_MSG,
        },
        {
          key: 'activeDirectorshipsCount',
          label: 'Number of Active Directorships / Designated Partnerships on This DIN',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'affidavitDate',
          label: 'Date of Sworn Surrender Affidavit',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'affidavitAttached',
          label: 'Sworn notarised affidavit confirming grounds for surrender attached?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'zeroAssociationCheck',
          label: 'Zero Active Association Gate Check',
          type: 'computed',
          readOnly: true,
          compute: (v) =>
            Number(v.activeDirectorshipsCount || 0) === 0
              ? 'ELIGIBLE — Zero active directorships / designated partnerships.'
              : 'BLOCKED — Must resign/cease from all companies & LLPs before surrendering DIN.',
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir5-affidavit',
      label: 'Sworn Notarised Affidavit (Rule 11(f))',
      description: 'Declares DIN was never used for filing (or details duplicate DIN to be retained).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'DIR5_Surrender_Affidavit.pdf',
    },
    {
      id: 'dir5-supporting-proof',
      label: 'PAN / Court Order / Death Certificate (as applicable)',
      description: 'ID proof for never-appointed/duplicate, court order for insolvency/unsound mind, or death certificate.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'DIR5_Supporting_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'dir5-zero-active',
      description: 'DIN holder must have zero active directorships or designated partnerships.',
      severity: 'error',
      check: (v) =>
        Number(v.activeDirectorshipsCount || 0) === 0
          ? null
          : {
              ruleId: 'dir5-zero-active',
              severity: 'error',
              fieldKey: 'activeDirectorshipsCount',
              message: 'Cannot surrender a DIN with active directorships or designated partnerships (file DIR-12/LLP-4 cessation first).',
            },
    },
    {
      id: 'dir5-dup-retained',
      description: 'Duplicate DIN surrender requires specifying the retained DIN.',
      severity: 'error',
      check: (v) =>
        String(v.surrenderReason) === 'duplicate_din' && !String(v.retainedDin || '').trim()
          ? {
              ruleId: 'dir5-dup-retained',
              severity: 'error',
              fieldKey: 'retainedDin',
              message: 'Enter the 8-digit retained (oldest) DIN when surrendering a duplicate DIN.',
            }
          : null,
    },
    {
      id: 'dir5-affidavit',
      description: 'Sworn affidavit must be confirmed.',
      severity: 'error',
      check: (v) =>
        v.affidavitAttached
          ? null
          : {
              ruleId: 'dir5-affidavit',
              severity: 'error',
              fieldKey: 'affidavitAttached',
              message: 'Attach sworn notarised affidavit supporting surrender u/r 11(f).',
            },
    },
  ],
  guide: makeGuide({
    formId: 'dir-5',
    code: 'DIR-5',
    legalBasis: 'Sec. 153 & Sec. 155 read with Rule 11(f), Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Filed voluntarily (or by legal heir/next of kin) to surrender/cancel a DIN that is a duplicate, never used in any company/LLP, or held by a deceased/insolvent/unsound-mind individual.',
    dueDate: 'Event-driven (file promptly upon discovering duplicate DIN to avoid Sec. 159 penalty).',
    feesNote: 'Table I miscellaneous fee slab (typically ₹200–₹600; no late-fee penalty unless Sec. 155/159 default arises).',
    attachments: [
      'Notarised affidavit confirming reason & zero usage/active positions',
      'Self-attested PAN / ID proof & address proof',
      'Death certificate (if deceased) or Court order (if unsound mind/insolvent)',
      'DIN master data screenshot showing zero active associations',
    ],
    steps: [
      'Processing Type: Non-STP (Regional Director / DIN Cell verification & cancellation order).',
      'Check MCA master data — verify zero active directorships / LLP designated partnerships.',
      'Draft & notarise Rule 11(f) affidavit (for duplicate DIN, specify which oldest DIN is retained).',
      'File DIR-5 with applicant/relative DSC and PCS/PCA pre-certification.',
    ],
    errors: [
      {
        error: 'Attempting to surrender oldest DIN while retaining newer one',
        cause: 'Incorrectly keeping the more recently used DIN.',
        fix: 'Rule 11(a) normally retains the oldest DIN; substantiate thoroughly if requesting otherwise.',
      },
      {
        error: 'Active association present in a struck-off or LLP entity',
        cause: 'Forgetting LLP Form 4 or old struck-off directorship linkage.',
        fix: 'Clear/verify all active associations before filing DIR-5.',
      },
    ],
    examAngle:
      'Cross-link: Sec. 155 bars holding >1 DIN → cure via DIR-5 (surrender) + Sec. 441 compounding if misused. Note: Surrender ≠ DIR-3 KYC exemption while active.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: DIR5_VERIFY,
  }),
  computeFee: makeDirSlabFee({ verifyNote: DIR5_VERIFY, fixedBaseFee: 200, labelSuffix: 'Non-STP RD/DIN Cell' }),
  filingPurpose: (v) =>
    `DIR-5 DIN Surrender (${String(v.surrenderReason || 'rule_11f').replace(/_/g, ' ')})`,
};

// ============================================================================
// 5. DIR-6 — Intimation of Change in Particulars of Director
// ============================================================================
const DIR6_VERIFY =
  'VERIFY — ₹0 normal filing fee for DIR-6 (intimation to Central Government u/r 12); failure attracts Sec. 159 penalty.';

export const dir6Schema: FormSchema = {
  formId: 'dir-6',
  formCode: 'DIR-6',
  title: 'Intimation of Change in Particulars of Director to the Central Government',
  category: 'Directors',
  section: 'Sec. 153–154 & Rule 12',
  rulesRef: 'Rule 12, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: DIR6_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of any change in director particulars (Rule 12(1)).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Change in Particulars',
    dateFieldKey: 'changeDate',
  }),
  sections: [
    {
      id: 'dir6-core',
      title: 'Part A — Director Identity & Changed Particulars',
      fields: [
        {
          key: 'directorDin',
          label: 'Director DIN (8 digits)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'directorName',
          label: 'Director Name (Current MCA Record)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Director Name',
        },
        {
          key: 'changeType',
          label: 'Particular(s) Being Changed',
          type: 'dropdown',
          required: true,
          defaultValue: 'address',
          options: [
            { value: 'name', label: 'Director Legal Name (Gazette / Marriage / PAN)' },
            { value: 'father_name', label: 'Father’s Name Correction' },
            { value: 'nationality', label: 'Nationality / Citizenship' },
            { value: 'address', label: 'Permanent / Present Residential Address' },
            { value: 'pan_passport', label: 'PAN / Passport Number Update' },
          ],
        },
        {
          key: 'changeDate',
          label: 'Date of Effective Change in Particulars',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'oldValue',
          label: 'Previous Value on MCA Master Data',
          type: 'text',
          required: true,
          placeholder: 'Previous address / name / passport no.',
        },
        {
          key: 'newValue',
          label: 'Updated Value (Matching Supporting Proof)',
          type: 'text',
          required: true,
          placeholder: 'Exact updated value per PAN/Passport/Proof',
        },
        {
          key: 'selfAttestedProof',
          label: 'Self-attested supporting documentary proof attached?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'profVerified',
          label: 'Verified & digitally signed by practising CA / CS / CMA?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory 30-Day Deadline (Rule 12)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.changeDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir6-proof',
      label: 'Self-Attested Documentary Proof of Change',
      description: 'Gazette notification (name change), updated PAN/Passport, or recent utility bill/Aadhaar (address).',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
      sampleDocumentLabel: 'DIR6_Change_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'dir6-proof-and-cert',
      description: 'Self-attested proof and PCA/PCS/PCMA verification are mandatory.',
      severity: 'error',
      check: (v) =>
        v.selfAttestedProof && v.profVerified
          ? null
          : {
              ruleId: 'dir6-proof-and-cert',
              severity: 'error',
              fieldKey: 'profVerified',
              message: 'Both self-attested documentary proof and practising CA/CS/CMA verification are required u/r 12.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'dir-6',
    code: 'DIR-6',
    legalBasis: 'Sec. 153–154 read with Rule 12, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Whenever there is any change in a director’s DIN particulars (name, father’s name, nationality, residential address, PAN, or passport). Note: personal email/mobile changes can also be updated via DIR-3 KYC e-Form.',
    dueDate: 'Within 30 days of the change occurring.',
    feesNote: '₹0 filing fee (non-compliance attracts general penalty / Sec. 159 consequences).',
    attachments: [
      'Self-attested documentary proof of updated particular (Gazette / PAN / Passport / Aadhaar / utility bill)',
      'Digital signature of applicant & practising CA / CS / CMA',
    ],
    steps: [
      'Processing Type: Non-STP (verified by DIN Cell / Central Govt. before updating master data).',
      'Download & update DIN fields; attach self-attested supporting proof.',
      'Obtain digital verification from practising CA/CS/CMA and submit within 30 days.',
      'Notify every company where the individual is a director within 15 days of change approval.',
    ],
    errors: [
      {
        error: 'Name change submitted without Gazette/Marriage cert or updated PAN',
        cause: 'Incomplete legal proof of change.',
        fix: 'Update PAN first and attach both updated PAN and Gazette/supporting order.',
      },
      {
        error: 'Using DIR-6 solely for annual KYC renewal',
        cause: 'Confusing Rule 12 (change) with Rule 12A (annual KYC).',
        fix: 'Use DIR-3 KYC / KYC-WEB for annual verification.',
      },
    ],
    examAngle:
      'Cross-link: DIR-6 (Rule 12, 30d) updates DIN particulars → notify companies (15d) → verify alignment before next annual DIR-3 KYC.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: DIR6_VERIFY,
  }),
  computeFee: makeDirSlabFee({ verifyNote: DIR6_VERIFY, fixedBaseFee: 0, fixedLateFee: 0, labelSuffix: 'Non-STP DIN Cell' }),
  filingPurpose: (v) =>
    `DIR-6 DIN Particulars Change (${String(v.changeType || 'address')})`,
};

// ============================================================================
// 6. DIR-11 — Notice of Resignation of Director to Registrar
// ============================================================================
const DIR11_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional late-fee multiplier under Companies (Registration Offices and Fees) Rules, 2014.';

export const dir11Schema: FormSchema = {
  formId: 'dir-11',
  formCode: 'DIR-11',
  title: 'Notice of Resignation of a Director to the Registrar',
  category: 'Directors',
  section: 'Sec. 168(1) Proviso',
  rulesRef: 'Rule 16, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: DIR11_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch11',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of resignation date (optional protection for Indian directors; essential if Board delays DIR-12).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Effective Date of Resignation',
    dateFieldKey: 'resignationDate',
    note: 'Resignation takes effect on receipt of notice by company OR date specified in notice, whichever is later.',
  }),
  sections: [
    {
      id: 'dir11-core',
      title: 'Part A — Resignation Details & Company Notice Proof',
      fields: [
        {
          key: 'companyCin',
          label: 'Company CIN Resigning From',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'directorDin',
          label: 'Resigning Director DIN (8 digits)',
          type: 'text',
          required: true,
          pattern: DIN_PATTERN,
          patternMessage: DIN_MSG,
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'resignationNoticeDate',
          label: 'Date of Resignation Notice Sent to Company',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'resignationDate',
          label: 'Effective Date of Resignation (Later of Receipt / Stated Date)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingTrigger',
          label: 'Reason / Context for Filing DIR-11',
          type: 'dropdown',
          required: true,
          defaultValue: 'company_delay_dir12',
          options: [
            { value: 'voluntary_record', label: 'Voluntary Director-Side Record (Protective Filing)' },
            { value: 'company_delay_dir12', label: 'Board Disputed / Failed to File DIR-12' },
            { value: 'foreign_auth_rep', label: 'Foreign Director (via Indian Authorised Representative)' },
          ],
        },
        {
          key: 'isForeignAuthRep',
          label: 'Filed by Authorised Representative of Foreign Director (Rule 16 proviso)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'dispatchProofAttached',
          label: 'Proof of dispatch (Registered Post / Speed Post / Email acknowledgement) attached?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'detailedReasons',
          label: 'Detailed Reasons for Resignation',
          type: 'textarea',
          required: true,
          placeholder: 'State factual reasons for resigning (e.g., personal commitments, governance differences, non-filing of accounts).',
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory 30-Day Filing Window',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.resignationDate || l.referenceDate), 30),
        },
        {
          key: 'protectionNote',
          label: 'Practitioner Protection Summary (Sec. 168)',
          type: 'computed',
          readOnly: true,
          compute: (v) =>
            String(v.filingTrigger) === 'company_delay_dir12'
              ? 'CRITICAL SHIELD: DIR-11 establishes resignation date on MCA V3 even if Board refuses to file DIR-12 (past offences remain liable u/s 168(2)).'
              : 'Places independent proof of cessation date on public record; does not absolve past offences committed during tenure.',
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'dir11-letter',
      label: 'Signed Copy of Resignation Notice Sent to Company',
      description: 'Must clearly state date and reasons for resignation.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Resignation_Letter_Signed.pdf',
    },
    {
      id: 'dir11-dispatch',
      label: 'Proof of Dispatch / Delivery to Company',
      description: 'Speed Post/Courier POD, stamped Board receipt, or verifiable email screenshot.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Resignation_Dispatch_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'dir11-dispatch',
      description: 'Proof of dispatch to company is mandatory u/r 16.',
      severity: 'error',
      check: (v) =>
        v.dispatchProofAttached
          ? null
          : {
              ruleId: 'dir11-dispatch',
              severity: 'error',
              fieldKey: 'dispatchProofAttached',
              message: 'Attach verifiable proof of dispatch/receipt of the resignation notice by the company.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'dir-11',
    code: 'DIR-11',
    legalBasis: 'Sec. 168(1) Proviso read with Rule 16, Companies (Appointment & Qualification of Directors) Rules, 2014.',
    whenRequired:
      'Optional director-side filing to record resignation and detailed reasons with RoC within 30 days. Practically vital whenever a promoter/Board delays or refuses to file company-side DIR-12.',
    dueDate: 'Within 30 days from the effective date of resignation.',
    feesNote: 'Table I capital-slab normal fee (₹200–₹600) + 2×–12× late-fee multiplier.',
    attachments: [
      'Signed copy of resignation notice sent to company',
      'Proof of dispatch / receipt (Speed Post tracking, email header, stamped acknowledgement)',
      'Letter of authorisation (if filed by Indian representative for foreign director)',
    ],
    steps: [
      'Processing Type: STP (immediately updates director cessation status on MCA V3 master data).',
      'Serve written notice on company stating date & clear reasons.',
      'Calculate effective date = LATER of date of receipt by company OR date specified in notice.',
      'File DIR-11 with director DSC (or foreign director’s authorised representative + PCS/PCA cert) within 30 days.',
    ],
    errors: [
      {
        error: 'Assuming DIR-11 clears liability for past company defaults',
        cause: 'Misreading Sec. 168(2) proviso.',
        fix: 'DIR-11 protects against POST-resignation defaults only; director stays liable for offences committed during tenure.',
      },
      {
        error: 'Missing proof of delivery / dispatch to company',
        cause: 'Attaching only an unsigned draft email.',
        fix: 'Include full email headers or Speed Post delivery confirmation.',
      },
    ],
    examAngle:
      'Cross-link: DIR-11 (director-side, 30d, optional/protective) vs DIR-12 (company-side, 30d, mandatory u/s 168(1)). Independent Directors resigning from listed entities also trigger SEBI LODR Reg. 30 / Sch. III Para A(7B) disclosure within 7 days.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: DIR11_VERIFY,
  }),
  computeFee: makeDirSlabFee({ verifyNote: DIR11_VERIFY, labelSuffix: 'STP · Director-Side' }),
  filingPurpose: (v) =>
    `DIR-11 Director Resignation Notice — DIN ${String(v.directorDin || '')}`,
};

// ============================================================================
// 7. MR-1 — Return of Appointment of MD / WTD / Manager
// ============================================================================
const MR1_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional late-fee multiplier. Private companies are exempt from filing MR-1 under MCA notification GSR 464(E).';

export const mr1Schema: FormSchema = {
  formId: 'mr-1',
  formCode: 'MR-1',
  title: 'Return of Appointment of Managing Director, Whole-Time Director or Manager',
  category: 'Directors',
  section: 'Sec. 196(4) & Sch. V',
  rulesRef: 'Rule 3, Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: MR1_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch13',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 60 days from the date of appointment / re-appointment (Sec. 196(4)).',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of Appointment of MD / WTD / Manager',
    dateFieldKey: 'appointmentDate',
    note: 'Private companies exempt under GSR 464(E).',
  }),
  sections: [
    {
      id: 'mr1-core',
      title: 'Part A — Appointee, Designation & Schedule V Part I Eligibility',
      fields: [
        {
          key: 'companyCin',
          label: 'Company CIN (Public / Listed)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'designation',
          label: 'Managerial Personnel Category',
          type: 'dropdown',
          required: true,
          defaultValue: 'md',
          options: [
            { value: 'md', label: 'Managing Director (MD)' },
            { value: 'wtd', label: 'Whole-Time Director (WTD)' },
            { value: 'manager', label: 'Manager' },
          ],
        },
        {
          key: 'dinOrPan',
          label: 'Appointee DIN (MD/WTD) / PAN (Manager)',
          type: 'text',
          required: true,
          pattern: '^(?:[0-9]{7}|[0-9]{8}|[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$',
          patternMessage: 'Enter 7-digit dummy DIN (0012345) or 9-char dummy PAN (DEMOC123A). (Sample IDs are 1 digit short for privacy.)',
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'ageYears',
          label: 'Appointee Age (Completed Years)',
          type: 'number',
          required: true,
          min: 18,
          max: 99,
          defaultValue: 48,
        },
        {
          key: 'residentInIndia',
          label: 'Resident in India (≥12 months continuous stay prior to appointment)?',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          key: 'schVNoDisqual',
          label: 'No Schedule V Part I disqualifications (no imprisonment / FEMA / Sec. 164)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
      ],
    },
    {
      id: 'mr1-terms',
      title: 'Part B — Resolutions, Remuneration Breakup & MGT-14 Link',
      fields: [
        {
          key: 'appointmentDate',
          label: 'Date of Appointment / Re-appointment',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'boardResDate',
          label: 'Date of Board Resolution',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'shareholderResDate',
          label: 'Date of General Meeting Resolution (OR / SR)',
          type: 'date',
        },
        {
          key: 'specialResPassed',
          label: 'Special Resolution passed (required if age > 70 or Sch. V Part II)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'mgt14Srn',
          label: 'Linked MGT-14 SRN (BR/SR Filing)',
          type: 'text',
          required: true,
          placeholder: 'AB7890123',
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'annualSalaryInr',
          label: 'Annual Fixed Salary + Perquisites + Commission (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 6000000,
        },
        {
          key: 'mr1ComputedCheck',
          label: '60-Day Deadline & Schedule V Gate',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const age = Number(v.ageYears || 48);
            const due = addDaysIso(String(v.appointmentDate || l.referenceDate), 60);
            const ageNote =
              age >= 70
                ? v.specialResPassed
                  ? 'Age ≥70: SR verified.'
                  : 'ALERT: Age ≥70 needs SR (or CG MR-2)!'
                : 'Age 21–69 OK.';
            const resNote = v.residentInIndia ? 'Resident OK.' : 'TRIGGER: Non-resident → File MR-2!';
            return `Due: ${due} | ${ageNote} | ${resNote}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'mr1-br-sr',
      label: 'Certified Copy of Board & Shareholder Resolution',
      description: 'Approving appointment, term (max 5 yrs), and remuneration breakup u/s 196(4).',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MR1_BR_SR_Appointment.pdf',
    },
    {
      id: 'mr1-consent',
      label: 'Consent Letter & Terms of Appointment / Employment Agreement',
      description: 'Signed consent & remuneration schedule including perquisites & commission.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'MR1_Consent_Terms.pdf',
    },
  ],
  validators: [
    {
      id: 'mr1-age-check',
      description: 'Enforce Sec. 196(3)(a) age limits (min 21; ≥70 needs SR).',
      severity: 'error',
      check: (v) => {
        const age = Number(v.ageYears || 0);
        if (age < 21) {
          return {
            ruleId: 'mr1-age-check',
            severity: 'error',
            fieldKey: 'ageYears',
            message: 'Sec. 196(3)(a) strictly bars appointing an MD/WTD/Manager below 21 years of age.',
          };
        }
        if (age >= 70 && !v.specialResPassed) {
          return {
            ruleId: 'mr1-age-check',
            severity: 'error',
            fieldKey: 'specialResPassed',
            message: 'Appointment of a person aged ≥70 requires Special Resolution (or Central Govt. approval via MR-2).',
          };
        }
        return null;
      },
    },
    {
      id: 'mr1-non-resident-trigger',
      description: 'Warn if non-resident requires prior CG approval via MR-2.',
      severity: 'warning',
      check: (v) =>
        v.residentInIndia
          ? null
          : {
              ruleId: 'mr1-non-resident-trigger',
              severity: 'warning',
              fieldKey: 'residentInIndia',
              message: 'Appointee does not meet Schedule V Part I residency condition — file Form MR-2 for prior CG approval.',
            },
    },
    {
      id: 'mr1-schv-disqual',
      description: 'Disqualified individuals cannot be appointed under Schedule V Part I.',
      severity: 'error',
      check: (v) =>
        v.schVNoDisqual
          ? null
          : {
              ruleId: 'mr1-schv-disqual',
              severity: 'error',
              fieldKey: 'schVNoDisqual',
              message: 'Schedule V Part I disqualification present — cannot certify compliance without CG approval (MR-2).',
            },
    },
  ],
  guide: makeGuide({
    formId: 'mr-1',
    code: 'MR-1',
    legalBasis: 'Sec. 196(4) & Schedule V read with Rule 3, Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014.',
    whenRequired:
      'Filed by every Public Company (Private companies are exempt per GSR 464(E)) on appointment or re-appointment of an MD, WTD, or Manager.',
    dueDate: 'Within 60 days from the date of appointment.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× additional fee multiplier for delays beyond 60 days.',
    attachments: [
      'Board Resolution & General Meeting Resolution (OR/SR) + MGT-14 SRN',
      'Consent letter & employment agreement / remuneration terms',
      'Copy of CG approval order in MR-2 (if Part I variance)',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon digital verification).',
      'Check Schedule V Part I (age 21–70, resident in India, no specified convictions).',
      'File MGT-14 (within 30d of BR/SR) and DIR-12 (within 30d of appointment).',
      'Submit MR-1 within 60 days linking the approved MGT-14 SRN.',
    ],
    errors: [
      {
        error: 'MGT-14 SRN missing for Board Resolution appointing MD u/s 179(3)',
        cause: 'Forgetting private vs public MGT-14 rules.',
        fix: 'Public companies MUST file MGT-14 for Board appointment of MD/WTD/Manager (Sec. 117(3)(g) read with Sec. 179(3)).',
      },
      {
        error: 'Filing MR-1 without MR-2 for non-resident / foreign national',
        cause: 'Ignoring Schedule V Part I(e) 12-month Indian stay condition.',
        fix: 'Obtain Central Government approval via MR-2 before filing MR-1.',
      },
    ],
    examAngle:
      'Cross-link: MGT-14 (30d) + DIR-12 (30d) → MR-1 (60d) [or MR-2 (90d) if CG approval needed]. Note: Pvt cos exempt from Sec. 196(4) & (5) under GSR 464(E).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: MR1_VERIFY,
  }),
  computeFee: makeDirSlabFee({ verifyNote: MR1_VERIFY, labelSuffix: 'STP · GSR 464(E) Pvt exempt' }),
  filingPurpose: (v) =>
    `MR-1 Return of Appointment (${String(v.designation || 'md').toUpperCase()})`,
};

// ============================================================================
// 8. MR-2 — Application to Central Government (Appointment / Remuneration)
// ============================================================================
const MR2_VERIFY =
  'VERIFY — Central Government MR-2 application fee ranges ₹2,000–₹20,000 depending on company type & authorised capital under Companies (Registration Offices & Fees) Rules, 2014.';

export const mr2Schema: FormSchema = {
  formId: 'mr-2',
  formCode: 'MR-2',
  title: 'Application to Central Government for Approval of Appointment / Remuneration of MD / WTD / Manager',
  category: 'Directors',
  section: 'Sec. 196 / 197 / 200 & Sch. V',
  rulesRef: 'Rule 7, Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: MR2_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'ca-final-ch13',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 90 days from the date of appointment (Sec. 196 / Rule 7(2)).',
    daysFromEvent: 90,
    source: 'RULE',
    eventLabel: 'Date of Appointment / Trigger Resolution',
    dateFieldKey: 'appointmentDate',
    note: 'Newspaper notices (1 English + 1 vernacular) must be published prior to filing MR-2.',
  }),
  sections: [
    {
      id: 'mr2-trigger',
      title: 'Part A — Central Government Approval Trigger & Resolution',
      fields: [
        {
          key: 'companyCin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'approvalTrigger',
          label: 'Reason Central Government Approval Is Required',
          type: 'dropdown',
          required: true,
          defaultValue: 'non_resident_part1',
          options: [
            { value: 'non_resident_part1', label: 'Non-Resident / Foreign National (Sch. V Part I variance)' },
            { value: 'lender_default_no_noc', label: 'Default in Bank / PFI / NCD Dues without Prior NOC' },
            { value: 'disqual_variance', label: 'Other Sch. V Part I Disqualification / Sec. 200 Relief' },
          ],
        },
        {
          key: 'appointeeDin',
          label: 'Appointee DIN / PAN',
          type: 'text',
          required: true,
          pattern: '^(?:[0-9]{7}|[0-9]{8}|[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$',
          patternMessage: 'Enter 7-digit dummy DIN (0012345) or 9-char dummy PAN (DEMOC123A). (Sample IDs are 1 digit short for privacy.)',
          ledgerPrefill: (l) => l.directors[0]?.din || '0012345',
        },
        {
          key: 'appointmentDate',
          label: 'Date of Appointment / Re-appointment',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'mgt14Srn',
          label: 'Linked MGT-14 SRN (SR / Board Approval)',
          type: 'text',
          required: true,
          placeholder: 'AB8901234',
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'MGT-14'),
        },
        {
          key: 'priorLenderNocObtained',
          label: 'Prior approval of Bank / PFI / NCD Holders obtained (if default)?',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      id: 'mr2-cap',
      title: 'Part B — Effective Capital, Newspaper Notice & Remuneration',
      fields: [
        {
          key: 'effectiveCapitalInr',
          label: 'Effective Capital (Schedule V Explanation I, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => computeEffectiveCapitalInr(l),
        },
        {
          key: 'proposedAnnualRemInr',
          label: 'Proposed Annual Remuneration (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 12000000,
        },
        {
          key: 'englishNewspaper',
          label: 'English Newspaper Name & Publication Date',
          type: 'text',
          required: true,
          placeholder: 'Economic Times — 15 Dec 2026',
        },
        {
          key: 'vernacularNewspaper',
          label: 'Vernacular Newspaper Name & Publication Date',
          type: 'text',
          required: true,
          placeholder: 'Maharashtra Times — 15 Dec 2026',
        },
        {
          key: 'schVSlabComputed',
          label: 'Schedule V Effective Capital Slab & 90-Day Window',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const ec = Number(v.effectiveCapitalInr || 0);
            let slab = '₹60L / yr (Negative or < ₹5 Cr)';
            if (ec >= 2500000000) slab = '₹120L + 0.01% above ₹250 Cr (≥ ₹250 Cr)';
            else if (ec >= 1000000000) slab = '₹120L / yr (₹100 Cr to < ₹250 Cr)';
            else if (ec >= 50000000) slab = '₹84L / yr (₹5 Cr to < ₹100 Cr)';
            const due = addDaysIso(String(v.appointmentDate || l.referenceDate), 90);
            return `Sch. V Base Cap (OR): ${slab} | MR-2 Due: ${due}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'mr2-news-proof',
      label: 'Newspaper Notice Proof (English + Vernacular, Rule 7)',
      description: 'Public notice inviting objections published before filing MR-2.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MR2_Newspaper_Notices.pdf',
    },
    {
      id: 'mr2-financials-res',
      label: 'Board / NRC / Shareholder Resolutions & 3-Year Audited Financials',
      description: 'Certified true copies of BR/NRC/SR + MGT-14 SRN + audited P&L/Balance Sheet for last 3 FYs.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'MR2_Resolutions_3Y_Financials.pdf',
    },
    {
      id: 'mr2-lender-noc',
      label: 'Prior NOC from Defaulted Bank / PFI / NCD Holders (if applicable)',
      description: 'Mandatory prior consent where company defaulted on borrowings or NCDs.',
      required: false,
      ledgerSource: 'charges',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      requiredWhen: (v) => String(v.approvalTrigger) === 'lender_default_no_noc',
      sampleDocumentLabel: 'MR2_Lender_NOC.pdf',
    },
  ],
  validators: [
    {
      id: 'mr2-lender-noc-check',
      description: 'Defaulted borrowing trigger requires prior lender NOC disclosure.',
      severity: 'warning',
      check: (v) =>
        String(v.approvalTrigger) === 'lender_default_no_noc' && !v.priorLenderNocObtained
          ? {
              ruleId: 'mr2-lender-noc-check',
              severity: 'warning',
              fieldKey: 'priorLenderNocObtained',
              message: 'Under Sec. 197(3) / Sch. V Part II, prior approval of Bank/PFI/NCD holders is required before GM resolution.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'mr-2',
    code: 'MR-2',
    legalBasis: 'Sec. 196, Sec. 197, Sec. 200 & Schedule V read with Rule 7, Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014.',
    whenRequired:
      'Filed to seek prior/post-facto Central Government approval where an appointment variances Schedule V Part I (e.g., non-resident/foreign national without 12m stay) or involves lender defaults / Sec. 200 remuneration limits.',
    dueDate: 'Within 90 days from the date of appointment (Rule 7(2)).',
    feesNote: 'Central Government application fee (₹2,000–₹20,000 based on company class & authorised capital) + additional late fee multiplier if filed >90 days.',
    attachments: [
      'Newspaper notice clippings (1 English + 1 vernacular daily)',
      'Certified copy of NRC, Board & GM resolutions + MGT-14 SRN',
      'Last 3 FY audited financial statements & Effective Capital calculation sheet',
      'Prior approval/NOC of Bank/PFI/NCD holders (if any default)',
      'Statement of particulars u/s 197 / Sch. V Part II Section II',
    ],
    steps: [
      'Processing Type: Non-STP (Central Government / MCA HQ adjudication).',
      'Compute Effective Capital per Schedule V Explanation I (remember: deduct investments except investment companies & accumulated losses).',
      'Publish notices in 1 English + 1 vernacular newspaper BEFORE submitting MR-2.',
      'Submit MR-2 within 90 days linking MGT-14 SRN; once CG order is issued, file MR-1 / INC-28.',
    ],
    errors: [
      {
        error: 'Wrong Effective Capital computation (including investments or forgetting accumulated losses)',
        cause: 'Using plain Net Worth instead of Schedule V Explanation I formula.',
        fix: 'Deduct ALL investments (except for investment companies), accumulated losses, and preliminary expenses not written off.',
      },
      {
        error: 'Filing MR-2 after 90 days without condonation request',
        cause: 'Missing Rule 7(2) 90-day filing deadline.',
        fix: 'Attach detailed justification/condonation application and check CG-1 applicability.',
      },
    ],
    examAngle:
      'Post-2018 Amendment: Companies in loss/inadequate profit can now pay beyond Sch. V slabs by passing a Special Resolution (no CG approval needed!) — MR-2 remains critical for non-resident Part I variances, foreign nationals, and Sec. 200 fixes. Cross-link: MGT-14 → MR-2 (90d) → CG Order → MR-1 (60d).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: MR2_VERIFY,
  }),
  computeFee: (values, dueDate, filingDate, ledger) => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const authCap = ledger.constitution.authorizedCapital || 0;
    const baseFee = authCap >= 50000000 ? 20000 : authCap >= 10000000 ? 10000 : 2000;
    const additionalFee = delayed > 0 ? baseFee * calcAdditionalFeeMultiplier(delayed) : 0;
    const totalFee = baseFee + additionalFee;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel:
        delayed > 0
          ? `${formatInr(totalFee)} (CG App ${formatInr(baseFee)} + Late ${formatInr(additionalFee)}, ${delayed}d late)`
          : `${formatInr(baseFee)} (CG Application Fee — Non-STP)`,
      isPlaceholder: true,
      verifyNote: MR2_VERIFY,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  },
  filingPurpose: (v) =>
    `MR-2 CG Approval (${String(v.approvalTrigger || 'sch_v').replace(/_/g, ' ')})`,
};

export const DIRECTORS_MR_SCHEMAS: Record<string, FormSchema> = {
  'dir-3': dir3Schema,
  'dir-3-kyc': dir3KycSchema,
  'dir-3c': dir3cSchema,
  'dir-5': dir5Schema,
  'dir-6': dir6Schema,
  'dir-11': dir11Schema,
  'mr-1': mr1Schema,
  'mr-2': mr2Schema,
};
