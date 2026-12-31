export type FilingPortalTab = 'MCA' | 'GST' | 'Income Tax' | 'Other';

export type GuideConfidenceLevel =
  | 'Verified'
  | 'Partly verified'
  | 'Unverified';

export type PortalFieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'select'
  | 'textarea'
  | 'checkbox';

export type PortalValidationPattern =
  | 'required'
  | 'pan'
  | 'gstin'
  | 'cin'
  | 'din'
  | 'date'
  | 'positive_number'
  | 'non_negative_number'
  | 'email';

export interface FilingFieldSpec {
  key: string;
  label: string;
  section: string;
  inputType: PortalFieldType;
  required: boolean;
  options?: { value: string; label: string }[];
  sampleValue: string | number | boolean;
  formatRule: string;
  validationPattern?: PortalValidationPattern;
  explanation: string;
  crossCheckNote?: string;
}

export interface FilingAttachmentSpec {
  id: string;
  label: string;
  required: boolean;
  acceptedFormats: string[];
  maxSizeMb: number;
  maxSizeLabel: string;
  namingHint: string;
  notes: string;
}

export interface FilingRejectionCase {
  code: string;
  errorMessage: string;
  rootCause: string;
  fixAction: string;
}

export interface FilingGuideData {
  id: string;
  tab: FilingPortalTab;
  formCode: string;
  title: string;
  shortSubtitle: string;
  lastVerifiedDate: string;
  confidenceLevel: GuideConfidenceLevel;
  confidenceNote?: string;

  /** Section 1: Why & Who */
  whyAndWho: {
    why: string;
    whoMustFile: string;
    statutoryReference: string;
    exemptions?: string;
  };

  /** Section 2: Due Date & Late Fee */
  dueDateAndLateFee: {
    dueDateRule: string;
    lateFeeRule: string;
    additionalFeeNote?: string;
    verifyLimitsNote: string;
  };

  /** Section 3: Before You Start (Login, DSC, Documents) */
  beforeYouStart: {
    loginPortalNote: string;
    dscOrOtpRequirement: string;
    requiredDocuments: string[];
  };

  /** Section 4: Step by Step */
  stepByStep: {
    stepNumber: number;
    title: string;
    detail: string;
  }[];

  /** Section 5: Field by Field with Sample Data */
  fieldByField: FilingFieldSpec[];

  /** Section 6: Attachments & Formats */
  attachmentsAndFormats: FilingAttachmentSpec[];

  /** Section 7: Sign & Pay */
  signAndPay: {
    signingMethod: string;
    signatoryRole: string;
    challanAndFeeRule: string;
  };

  /** Section 8: After Filing (Acknowledgement, Status, Correction) */
  afterFiling: {
    acknowledgementForm: string;
    srnOrArnTracking: string;
    revisionOrCorrectionRule: string;
  };

  /** Section 9: Common Rejections & Fixes */
  commonRejections: FilingRejectionCase[];

  /** Section 10: Official Link */
  officialLink: {
    portalName: string;
    url: string;
    disclaimer: string;
  };

  /** Optional cross-check rule preset identifier for the MockPortal validator. */
  crossCheckProfile: 'mca_mgt14' | 'mca_adt1' | 'gst_3b' | 'it_3cd' | 'other_generic';
}

export interface MockAttachmentState {
  attachmentId: string;
  fileName: string;
  format: string;
  sizeMb: number;
  attached: boolean;
}

export interface PortalValidationError {
  code: string;
  fieldKey?: string;
  attachmentId?: string;
  message: string;
  fixHint: string;
}

export interface CredentialWarning {
  fieldKey: string;
  detectedType: 'PAN' | 'GSTIN' | 'CIN' | 'PASSWORD';
  message: string;
}
