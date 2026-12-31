import type {
  CredentialWarning,
  FilingAttachmentSpec,
  FilingFieldSpec,
  FilingGuideData,
  MockAttachmentState,
  PortalValidationError,
} from './types';

const DUMMY_WORDS = 'DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC';
const PAN_REGEX = new RegExp(`^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:${DUMMY_WORDS})[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$`);
const GSTIN_REGEX = new RegExp(`^(?:[0-9]{2}[A-Z]{5}[0-9]{3}[A-Z]1Z[0-9A-Z]|(?:${DUMMY_WORDS})[A-Z0-9_-]{3,16}|[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z])$`);
const CIN_REGEX = new RegExp(`^(?:(?:SIM-)?[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9A-Z]{5}|(?:${DUMMY_WORDS})[A-Z0-9_-]{3,16}|(?:SIM-)?[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9]{6})$`);
const DIN_REGEX = /^(?:[0-9]{7}|[0-9]{8}|DEMO[A-Z0-9_-]{3,16})$/i;
const REAL_PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const REAL_GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const REAL_CIN_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9]{6}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FICTIONAL_ID_MARKERS = [
  'SIM-',
  'DEMO',
  'COOL',
  'POWR',
  'POWER',
  'PLAY',
  'SEED',
  'GAME',
  'STAR',
  'HERO',
  'EPIC',
  'FICT',
  'TEST',
  'SIMU',
  'SMPL',
  'SAMPLE',
  'KAVERI',
  'BETA',
  'DELTA',
  '9999',
  '0000',
  'ZZ',
];

function isExplicitlyFictionalToken(
  value: string,
  knownSamples: string[]
): boolean {
  const normalized = value.trim().toUpperCase();
  if (!normalized) return true;
  if (knownSamples.some((s) => s.trim().toUpperCase() === normalized)) {
    return true;
  }
  return FICTIONAL_ID_MARKERS.some((m) => normalized.includes(m));
}

/**
 * Warns students immediately if an input looks like a real PAN, GSTIN, CIN, or personal password
 * rather than clearly fictional simulator data.
 */
export function detectRealLookingCredential(
  fieldKey: string,
  rawValue: string | number | boolean | undefined,
  options: {
    isPasswordField?: boolean;
    knownFictionalSamples?: string[];
  } = {}
): CredentialWarning | null {
  if (typeof rawValue !== 'string') return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  const upper = trimmed.toUpperCase();
  const samples = options.knownFictionalSamples ?? [];

  if (options.isPasswordField) {
    const allowedDemoPass = ['SIMULATOR-PASS', 'DEMO-KEY-2026', 'PRACTICE-123'];
    if (
      !allowedDemoPass.includes(upper) &&
      !upper.includes('DEMO') &&
      !upper.includes('SIM') &&
      !upper.includes('FICT') &&
      trimmed.length >= 6
    ) {
      return {
        fieldKey,
        detectedType: 'PASSWORD',
        message:
          'Practice safety notice: Do not enter a real portal password. Use the fictional demo passkey provided on screen.',
      };
    }
    return null;
  }

  if (
    REAL_GSTIN_REGEX.test(upper) &&
    !upper.startsWith('99') &&
    !isExplicitlyFictionalToken(upper, samples)
  ) {
    return {
      fieldKey,
      detectedType: 'GSTIN',
      message:
        'Safety warning: That value matches a live 15-char GSTIN pattern. Use a 14-char dummy GSTIN (e.g., 24DEMOC123A1Z5).',
    };
  }

  if (
    REAL_PAN_REGEX.test(upper) &&
    !isExplicitlyFictionalToken(upper, samples)
  ) {
    return {
      fieldKey,
      detectedType: 'PAN',
      message:
        'Safety warning: That value resembles a real 10-char PAN. Use a 9-char dummy PAN (e.g., DEMOC123A).',
    };
  }

  if (
    REAL_CIN_REGEX.test(upper) &&
    !isExplicitlyFictionalToken(upper, samples)
  ) {
    return {
      fieldKey,
      detectedType: 'CIN',
      message:
        'Safety warning: That value resembles a real 21-char MCA CIN. Use a 20-char dummy CIN (e.g., U72900MH2021PTC0DEMO).',
    };
  }

  return null;
}

export function validatePortalField(
  spec: FilingFieldSpec,
  rawValue: string | number | boolean | undefined
): PortalValidationError | null {
  const strVal =
    rawValue === undefined || rawValue === null ? '' : String(rawValue).trim();

  if (spec.required) {
    if (spec.inputType === 'checkbox' && rawValue !== true) {
      return {
        code: `FLD-${spec.key.toUpperCase()}-REQ`,
        fieldKey: spec.key,
        message: `Declaration "${spec.label}" must be confirmed before proceeding.`,
        fixHint: 'Check the statutory declaration box to confirm accuracy.',
      };
    }
    if (!strVal) {
      return {
        code: `FLD-${spec.key.toUpperCase()}-REQ`,
        fieldKey: spec.key,
        message: `Mandatory field "${spec.label}" cannot be blank.`,
        fixHint: `Provide fictional entry matching: ${spec.formatRule}.`,
      };
    }
  }

  if (!strVal || spec.inputType === 'checkbox') {
    return null;
  }

  const pattern = spec.validationPattern;
  if (pattern === 'cin' && !CIN_REGEX.test(strVal.toUpperCase())) {
    return {
      code: 'MCA-FMT-CIN-01',
      fieldKey: spec.key,
      message: `Invalid CIN format in "${spec.label}".`,
      fixHint: 'Use the 20-char dummy CIN U72900MH2021PTC0DEMO.',
    };
  }

  if (pattern === 'pan' && !PAN_REGEX.test(strVal.toUpperCase())) {
    return {
      code: 'ITD-FMT-PAN-02',
      fieldKey: spec.key,
      message: `Invalid PAN format in "${spec.label}".`,
      fixHint: 'Use the 9-char dummy PAN DEMOC123A.',
    };
  }

  if (pattern === 'gstin' && !GSTIN_REGEX.test(strVal.toUpperCase())) {
    return {
      code: 'GST-FMT-GSTIN-03',
      fieldKey: spec.key,
      message: `Invalid GSTIN format in "${spec.label}".`,
      fixHint: 'Use a 14-char dummy GSTIN such as 24DEMOC123A1Z5.',
    };
  }

  if (pattern === 'din' && !DIN_REGEX.test(strVal)) {
    return {
      code: 'MCA-FMT-DIN-04',
      fieldKey: spec.key,
      message: `Invalid DIN format in "${spec.label}".`,
      fixHint: 'Use a 7-digit dummy DIN such as 0012345.',
    };
  }

  if (pattern === 'date' && !ISO_DATE_REGEX.test(strVal)) {
    return {
      code: 'SYS-FMT-DATE-05',
      fieldKey: spec.key,
      message: `"${spec.label}" must follow YYYY-MM-DD format.`,
      fixHint: 'Pick or type a valid calendar date in YYYY-MM-DD format.',
    };
  }

  if (pattern === 'email' && !EMAIL_REGEX.test(strVal)) {
    return {
      code: 'SYS-FMT-EMAIL-06',
      fieldKey: spec.key,
      message: `Invalid email address in "${spec.label}".`,
      fixHint: 'Use a fictional corporate email such as cs@kaverispinning.demo.',
    };
  }

  if (pattern === 'positive_number') {
    const n = Number(strVal);
    if (!Number.isFinite(n) || n <= 0) {
      return {
        code: 'SYS-NUM-POS-07',
        fieldKey: spec.key,
        message: `"${spec.label}" must be a positive number greater than zero.`,
        fixHint: 'Enter a numeric value greater than 0.',
      };
    }
  }

  if (pattern === 'non_negative_number') {
    const n = Number(strVal);
    if (!Number.isFinite(n) || n < 0) {
      return {
        code: 'SYS-NUM-NEG-08',
        fieldKey: spec.key,
        message: `"${spec.label}" cannot be negative.`,
        fixHint: 'Enter 0 or a positive numeric value.',
      };
    }
  }

  return null;
}

export function validateAttachmentState(
  spec: FilingAttachmentSpec,
  state: MockAttachmentState | undefined
): PortalValidationError | null {
  if (!state || !state.attached) {
    if (!spec.required) return null;
    return {
      code: `ATT-${spec.id.toUpperCase()}-MISS`,
      attachmentId: spec.id,
      message: `Mandatory attachment missing: "${spec.label}".`,
      fixHint: `Attach a ${spec.acceptedFormats.join('/')} file within ${spec.maxSizeLabel}.`,
    };
  }

  const fmtUpper = state.format.trim().toUpperCase().replace(/^\./, '');
  const allowed = spec.acceptedFormats.map((f) =>
    f.trim().toUpperCase().replace(/^\./, '')
  );
  if (!allowed.includes(fmtUpper)) {
    return {
      code: 'ATT-FMT-ERR-11',
      attachmentId: spec.id,
      message: `Unsupported file format ".${fmtUpper.toLowerCase()}" for "${spec.label}".`,
      fixHint: `Portal only accepts ${spec.acceptedFormats.join(', ')} format for this attachment.`,
    };
  }

  if (state.sizeMb > spec.maxSizeMb) {
    return {
      code: 'ATT-SIZE-ERR-12',
      attachmentId: spec.id,
      message: `Attachment "${spec.label}" (${state.sizeMb.toFixed(1)} MB) exceeds portal ceiling (${spec.maxSizeLabel}).`,
      fixHint: `Compress or split document below ${spec.maxSizeLabel}.`,
    };
  }

  return null;
}

export function runCrossFieldAndAttachmentChecks(
  guide: FilingGuideData,
  values: Record<string, string | number | boolean>,
  attachments: Record<string, MockAttachmentState>
): PortalValidationError[] {
  const errors: PortalValidationError[] = [];

  for (const field of guide.fieldByField) {
    const fieldErr = validatePortalField(field, values[field.key]);
    if (fieldErr) errors.push(fieldErr);
  }

  for (const att of guide.attachmentsAndFormats) {
    const attErr = validateAttachmentState(att, attachments[att.id]);
    if (attErr) errors.push(attErr);
  }

  // Profile-specific cross-checks between fields and attachments
  if (guide.crossCheckProfile === 'mca_mgt14') {
    const resType = String(values.resolutionType ?? '').toUpperCase();
    const passingDate = String(values.dateOfPassing ?? '');
    const filingDate = String(values.filingDate ?? '');
    const expStmt = attachments['att-explanatory-stmt'];

    if (passingDate && filingDate && filingDate < passingDate) {
      errors.push({
        code: 'MCA-V3-MGT14-201',
        fieldKey: 'filingDate',
        message:
          'Pre-scrutiny failure: Filing date cannot precede the date of passing resolution.',
        fixHint: 'Set Filing Date on or after Date of Passing Resolution.',
      });
    }

    if (resType === 'SPECIAL' && (!expStmt || !expStmt.attached)) {
      errors.push({
        code: 'MCA-V3-MGT14-102',
        attachmentId: 'att-explanatory-stmt',
        message:
          'Form MGT-14 rejection [Sec. 102]: Explanatory statement attachment is mandatory for Special Resolutions passed at GM/EGM.',
        fixHint: 'Attach the signed Section 102 Explanatory Statement PDF.',
      });
    }
  }

  if (guide.crossCheckProfile === 'mca_adt1') {
    const agmDate = String(values.dateOfAgm ?? '');
    const startFy = String(values.termStartDate ?? '');
    const endFy = String(values.termEndDate ?? '');
    const consentLetter = attachments['att-auditor-consent'];

    if (startFy && endFy && endFy <= startFy) {
      errors.push({
        code: 'MCA-V3-ADT1-304',
        fieldKey: 'termEndDate',
        message:
          'Appointment tenure error: Term end date must be later than appointment start date.',
        fixHint: 'Verify 5-year tenure dates u/s 139(1)/(2).',
      });
    }
    if (agmDate && startFy && agmDate > startFy) {
      // Allowed when AGM ratifies or appoints for current FY; check extreme > 1 yr mismatch
      const diffMs =
        new Date(agmDate).getTime() - new Date(startFy).getTime();
      if (diffMs > 365 * 86400000) {
        errors.push({
          code: 'MCA-V3-ADT1-309',
          fieldKey: 'dateOfAgm',
          message:
            'AGM date diverges by more than 12 months from appointment start FY.',
          fixHint: 'Reconcile AGM date against Form ADT-1 appointment period.',
        });
      }
    }
    if (!consentLetter || !consentLetter.attached) {
      errors.push({
        code: 'MCA-V3-ADT1-139',
        attachmentId: 'att-auditor-consent',
        message:
          'Pre-scrutiny failure [Sec. 139(1)]: Written consent & Section 141 eligibility certificate from auditor is not attached.',
        fixHint: 'Attach the signed Auditor Consent & Sec. 141 Certificate PDF.',
      });
    }
  }

  if (guide.crossCheckProfile === 'gst_3b') {
    const outputTax = Number(values.outputTaxLiability ?? 0);
    const itcClaimed = Number(values.eligibleItc ?? 0);
    const cashPaid = Number(values.cashLedgerPaid ?? 0);

    if (
      Number.isFinite(outputTax) &&
      Number.isFinite(itcClaimed) &&
      Number.isFinite(cashPaid) &&
      outputTax > itcClaimed + cashPaid + 0.01
    ) {
      errors.push({
        code: 'GST-3B-PM-401',
        fieldKey: 'cashLedgerPaid',
        message: `Return offset failure: Output Tax (Rs ${outputTax.toFixed(2)}) exceeds Eligible ITC (Rs ${itcClaimed.toFixed(2)}) + Cash Paid (Rs ${cashPaid.toFixed(2)}).`,
        fixHint: `Pay remaining Rs ${(outputTax - itcClaimed - cashPaid).toFixed(2)} via Electronic Cash Ledger before filing.`,
      });
    }
  }

  if (guide.crossCheckProfile === 'it_3cd') {
    const turnover = Number(values.grossTurnoverLakhs ?? 0);
    const reportSigned = Boolean(values.caUdinConfirmed);
    const auditSchema = attachments['att-3cd-json'];

    if (turnover >= 100 && (!auditSchema || !auditSchema.attached)) {
      errors.push({
        code: 'ITD-44AB-502',
        attachmentId: 'att-3cd-json',
        message:
          'e-Filing validation block [Sec. 44AB]: Form 3CA/3CB-3CD JSON utility schema must be attached when turnover meets threshold.',
        fixHint: 'Attach validated Form 3CD JSON file generated by CA utility.',
      });
    }
    if (!reportSigned) {
      errors.push({
        code: 'ITD-UDIN-509',
        fieldKey: 'caUdinConfirmed',
        message:
          'Tax Audit validation error: CA membership & UDIN generation confirmation is mandatory before assessee acceptance.',
        fixHint: 'Confirm simulated UDIN & CA sign-off box.',
      });
    }
  }

  return errors;
}
