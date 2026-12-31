import type { CompanyLedger, VerificationStatus } from '../corp/companyLedger';

export type FormCategory =
  | 'Incorporation'
  | 'Directors'
  | 'Share Capital'
  | 'Charges'
  | 'Deposits'
  | 'Meetings'
  | 'Annual'
  | 'Foreign Companies'
  | 'LLP'
  | 'IBC'
  | 'SEBI'
  | 'Mergers & Reduction'
  | 'Tribunal (NCLT/NCLAT)'
  | 'Other';

export const FORM_CATEGORIES: readonly FormCategory[] = [
  'Incorporation',
  'Directors',
  'Share Capital',
  'Charges',
  'Deposits',
  'Meetings',
  'Annual',
  'Foreign Companies',
  'LLP',
  'IBC',
  'SEBI',
  'Mergers & Reduction',
  'Tribunal (NCLT/NCLAT)',
  'Other',
] as const;

export type FormFieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'amount'
  | 'dropdown'
  | 'checkbox'
  | 'textarea'
  | 'computed'
  | 'file-from-ledger';

export type LedgerRegisterSource =
  | 'identity'
  | 'constitution'
  | 'capital'
  | 'directors'
  | 'kmp'
  | 'members'
  | 'charges'
  | 'deposits'
  | 'contracts'
  | 'rpts'
  | 'meetings'
  | 'resolutions'
  | 'filings'
  | 'offers'
  | 'financials';

export type FormFieldValue = string | number | boolean | string[];

export type FormValuesMap = Record<string, FormFieldValue>;

export interface FormFieldOption {
  value: string;
  label: string;
}

export interface FormField {
  key: string;
  label: string;
  type: FormFieldType;
  required?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  helpText?: string;
  defaultValue?: FormFieldValue;
  /** Optional dropdown choices */
  options?: FormFieldOption[];
  /** Optional dynamic lookup from ledger to prefill */
  ledgerPrefill?: (ledger: CompanyLedger) => FormFieldValue | undefined;
  /** For computed fields: returns display/stored value */
  compute?: (values: FormValuesMap, ledger: CompanyLedger) => FormFieldValue;
  /** For file-from-ledger fields: which ledger register supplies selectable records */
  ledgerSource?: LedgerRegisterSource;
  /** Numeric constraints */
  min?: number;
  max?: number;
  /** Regex pattern string for format check */
  pattern?: string;
  patternMessage?: string;
  /** Whether field is part of expected accuracy scoring */
  scoringHint?: string;
  /** Optional validator function returning error message or null */
  validate?: (value: FormFieldValue, values: FormValuesMap, ledger: CompanyLedger) => string | null;
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
}

export interface AttachmentRule {
  id: string;
  label: string;
  description: string;
  required: boolean;
  ledgerSource: LedgerRegisterSource;
  acceptedFormats: string[];
  maxSizeLabel: string;
  /** Optional dynamic requirement check */
  requiredWhen?: (values: FormValuesMap, ledger: CompanyLedger) => boolean;
  /** Default sample record label to help learner identify correct document */
  sampleDocumentLabel?: string;
}

export interface FormValidationResult {
  ruleId: string;
  severity: 'error' | 'warning';
  message: string;
  fieldKey?: string;
}

export interface FormValidator {
  id: string;
  description: string;
  severity: 'error' | 'warning';
  check: (
    values: FormValuesMap,
    attachedIds: string[],
    ledger: CompanyLedger
  ) => FormValidationResult | null;
}

export interface ApplicabilityResult {
  applicable: boolean;
  lockedReason?: string;
  badgeText?: string;
}

export interface ApplicabilityRule {
  summary: string;
  check: (ledger: CompanyLedger) => ApplicabilityResult;
}

export interface DueDateComputation {
  dueDate: string; // ISO YYYY-MM-DD (empty if event-driven / not yet triggered)
  label: string;
  daysWindow: number | null;
  source: 'ACT' | 'RULE' | 'TRIBUNAL' | 'CONTRACT';
  condonationDays?: number | null;
  condonationNote?: string;
  note?: string;
}

export interface DueDateRule {
  summary: string;
  daysFromEvent: number | null;
  source: 'ACT' | 'RULE' | 'TRIBUNAL' | 'CONTRACT';
  eventLabel: string;
  condonationDays?: number | null;
  compute: (
    ledger: CompanyLedger,
    values?: FormValuesMap
  ) => DueDateComputation;
}

export interface FormGuide {
  formId: string;
  legalBasis: string;
  whenRequired: string;
  dueDate: string;
  feesNote: string;
  attachments: string[];
  mcaV3Steps: string[];
  commonErrors: {
    code: string;
    error: string;
    cause: string;
    fix: string;
  }[];
  examAngle: string;
  effectiveFrom: string;
  status: VerificationStatus;
  verifyNote?: string;
  officialUrl: string;
  crossCheckProfile?: 'mca_mgt14' | 'mca_adt1' | 'gst_3b' | 'it_3cd' | 'other_generic';
}

export interface FormCatalogEntry {
  id: string;
  formCode: string;
  title: string;
  shortTitle: string;
  category: FormCategory;
  section: string;
  rulesRef: string;
  purpose: string;
  effectiveFrom: string;
  status: VerificationStatus;
  verifyFlagNote?: string;
  applicabilityRule: ApplicabilityRule;
  dueDateRule: DueDateRule;
  attachmentsRequired: string[];
  guideKey: string;
  hasBuilderSchema: boolean;
  relatedModules?: string[];
  triggerConditions?: {
    moduleIds?: string[];
    description: string;
  };
  estimatedMinutes?: number;
  mode?: 'e-form' | 'physical' | 'tribunal';
}

export interface FormFeeComputation {
  baseFee: number;
  additionalFee: number;
  totalFee: number;
  displayLabel: string;
  isPlaceholder: true;
  verifyNote: string;
  isOverdue: boolean;
  daysDelayed: number;
}

export interface FormSchema {
  formId: string;
  formCode: string;
  title: string;
  category: FormCategory;
  section: string;
  rulesRef: string;
  effectiveFrom: string;
  status: VerificationStatus;
  verifyNote?: string;
  version: string;
  sections: FormSection[];
  attachments: AttachmentRule[];
  validators: FormValidator[];
  dueDateRule: DueDateRule;
  guide: FormGuide;
  /** Returns placeholder fee estimate — always explicitly marked VERIFY */
  computeFee: (
    values: FormValuesMap,
    dueDate: string,
    filingDate: string,
    ledger: CompanyLedger
  ) => FormFeeComputation;
  /** Optional form-specific company-details fields in Step 1 */
  companyDetailFields?: {
    label: string;
    getValue: (ledger: CompanyLedger) => string;
  }[];
  /** Optional purpose label when writing to ledger.filings[] */
  filingPurpose: (values: FormValuesMap, ledger: CompanyLedger) => string;
  /** Optional related compliance flag types cleared on successful filing */
  clearsFlagTypes?: string[];
  /** Optional target linkedAssignment id */
  defaultLinkedAssignment: string;
}

export interface FormAttemptScore {
  correctFormSelection: number; // /20
  fieldAccuracy: number; // /20
  attachments: number; // /20
  dueDateAndFee: number; // /20
  crossFieldConsistency: number; // /20
  total: number; // /100
  passed: boolean; // total >= 65 && each rubric >= 11
  notes: {
    correctFormSelection: string;
    fieldAccuracy: string;
    attachments: string;
    dueDateAndFee: string;
    crossFieldConsistency: string;
  };
}

export interface FormAttemptRecord {
  id: string;
  formId: string;
  formCode: string;
  srn: string;
  cin: string;
  filedAt: string; // ISO timestamp
  eventDate: string; // ISO YYYY-MM-DD
  dueDate: string; // ISO YYYY-MM-DD
  feeDisplay: string;
  feeTotal: number;
  attachmentsCount: number;
  attachedLabels: string[];
  valuesSnapshot: Record<string, string | number | boolean>;
  score: FormAttemptScore;
  role: 'CM' | 'BM';
  warningsCount: number;
  lateDays: number;
  relatedModuleId?: string;
}
