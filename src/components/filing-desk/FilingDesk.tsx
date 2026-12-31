import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  MonitorCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  type FilingDeskHandoffPayload,
  OPEN_FILING_DESK_EVENT,
  readFilingDeskHandoff,
} from '../boardroom/handoff';
import { FilingGuide } from './FilingGuide';
import { MockPortal } from './MockPortal';
import type { FilingGuideData, FilingPortalTab } from './types';

const PORTAL_TABS: FilingPortalTab[] = ['MCA', 'GST', 'Income Tax', 'Other'];

export const DEFAULT_FILING_GUIDES: FilingGuideData[] = [
  {
    id: 'mgt-14',
    tab: 'MCA',
    formCode: 'MGT-14',
    title: 'Form MGT-14 — Filing of Resolutions & Agreements',
    shortSubtitle:
      'Companies Act, 2013 Sec. 117 & Sec. 179(3) · Special Resolutions & Prescribed Board Powers',
    lastVerifiedDate: '2026-04-01',
    confidenceLevel: 'Verified',
    confidenceNote:
      'Aligned with MCA V3 portal workflow; always check current late-fee slabs and exemptions before live filing.',
    whyAndWho: {
      why: 'Places Special Resolutions, Section 179(3) prescribed Board resolutions (public companies), and specified agreements on the public MCA registry.',
      whoMustFile:
        'Every company passing a Special Resolution at a GM/EGM, and non-exempt public companies passing Sec. 179(3) prescribed Board resolutions (subject to private company exemptions).',
      statutoryReference: 'Section 117(1) & 117(3), Companies Act, 2013',
      exemptions:
        'Private companies enjoy certain Sec. 117(3)(g) exemptions if compliant u/s 137 & 92 (per MCA Exemption Notification).',
    },
    dueDateAndLateFee: {
      dueDateRule: 'Within 30 days from the date of passing the resolution (Sec. 117(1)).',
      lateFeeRule:
        'Additional fees scale progressively based on delay slabs and company nominal capital (Companies (Registration Offices and Fees) Rules).',
      additionalFeeNote:
        'Delays beyond statutory condonation or missed Sec. 403/117 windows may attract adjudication penalties.',
      verifyLimitsNote: 'Cross-check exact MCA V3 additional-fee slabs and private-company exemptions on the live MCA fee table.',
    },
    beforeYouStart: {
      loginPortalNote: 'Log into MCA V3 Business User / Registered User workspace.',
      dscOrOtpRequirement:
        'Valid Class-3 DSC of Managing Director / Director / Company Secretary registered on MCA V3 (plus PCS/CA certification where triggered).',
      requiredDocuments: [
        'Certified true copy of the signed Special / Board Resolution',
        'Notice convening the meeting with Section 102 Explanatory Statement (mandatory for Special Resolutions)',
        'Copy of altered MOA / AOA (if special resolution amends charter)',
      ],
    },
    stepByStep: [
      {
        stepNumber: 1,
        title: 'Access Web-Based MGT-14 on MCA V3',
        detail:
          'Navigate to MCA Services -> Company E-Filing -> Annual & Event Filings -> Form MGT-14.',
      },
      {
        stepNumber: 2,
        title: 'Enter CIN & Pre-Fill Company Master',
        detail:
          'Confirm entity name, registered office, and email prefilled from master records.',
      },
      {
        stepNumber: 3,
        title: 'Select Resolution Purpose & Section Code',
        detail:
          'Map each resolution accurately to Board / General Meeting / Postal Ballot and enter exact passing date.',
      },
      {
        stepNumber: 4,
        title: 'Upload PDF Attachments & Check Cross-Rules',
        detail:
          'Attach signed resolution and Section 102 explanatory statement before running pre-scrutiny.',
      },
      {
        stepNumber: 5,
        title: 'Download PDF, Affix DSC & Pay Fee',
        detail:
          'Download generated PDF form, affix Director/CS DSC + certifying professional DSC, upload back, and pay challan.',
      },
    ],
    fieldByField: [
      {
        key: 'cin',
        label: 'Corporate Identity Number (CIN)',
        section: '1. Entity Master',
        inputType: 'text',
        required: true,
        sampleValue: 'U72900MH2021PTC0DEMO',
        formatRule: '20-char dummy CIN (real CIN is 21 chars — shortened by 1 digit for privacy)',
        validationPattern: 'cin',
        explanation: 'Identifies the company in MCA master data.',
      },
      {
        key: 'entityName',
        label: 'Company Name (Fictional)',
        section: '1. Entity Master',
        inputType: 'text',
        required: true,
        sampleValue: 'Kaveri Spinning Mills Demo Ltd.',
        formatRule: 'Company legal name per COI',
        validationPattern: 'required',
        explanation: 'Must match the name printed on attached notice and resolution.',
      },
      {
        key: 'resolutionType',
        label: 'Type of Resolution',
        section: '2. Resolution Details',
        inputType: 'select',
        required: true,
        options: [
          { value: 'SPECIAL', label: 'Special Resolution (Members)' },
          { value: 'BOARD_179', label: 'Board Resolution u/s 179(3)' },
          { value: 'ORDINARY_SPECIFIED', label: 'Specified Ordinary Resolution' },
        ],
        sampleValue: 'SPECIAL',
        formatRule: 'Select category matching meeting notice',
        validationPattern: 'required',
        explanation: 'Triggers whether Section 102 Explanatory Statement attachment is mandatory.',
        crossCheckNote: 'SPECIAL resolution requires attached Explanatory Statement PDF.',
      },
      {
        key: 'dateOfPassing',
        label: 'Date of Passing Resolution',
        section: '2. Resolution Details',
        inputType: 'date',
        required: true,
        sampleValue: '2026-09-15',
        formatRule: 'YYYY-MM-DD',
        validationPattern: 'date',
        explanation: 'Anchor date for calculating the 30-day filing window.',
        crossCheckNote: 'Must be on or before Filing Date.',
      },
      {
        key: 'filingDate',
        label: 'Proposed Date of Filing',
        section: '2. Resolution Details',
        inputType: 'date',
        required: true,
        sampleValue: '2026-09-25',
        formatRule: 'YYYY-MM-DD (>= Date of Passing)',
        validationPattern: 'date',
        explanation: 'Date submission is staged on portal.',
      },
      {
        key: 'signatoryDin',
        label: 'Authorised Signatory DIN',
        section: '3. Declaration',
        inputType: 'text',
        required: true,
        sampleValue: '0012345',
        formatRule: '7-digit dummy DIN (real DIN is 8 digits — shortened by 1 digit for privacy)',
        validationPattern: 'din',
        explanation: 'DIN of Director signing Form MGT-14 digitally.',
      },
      {
        key: 'resolutionText',
        label: 'Operative Gist of Resolution',
        section: '2. Resolution Details',
        inputType: 'textarea',
        required: true,
        sampleValue:
          'RESOLVED THAT pursuant to Section 180(1)(c) consent is accorded up to Rs 250 Crore.',
        formatRule: 'Plain operative wording matching certified extract',
        validationPattern: 'required',
        explanation: 'Summarizes subject matter and statutory section.',
      },
      {
        key: 'declarationAccepted',
        label: 'Board Authority Declaration',
        section: '3. Declaration',
        inputType: 'checkbox',
        required: true,
        sampleValue: true,
        formatRule: 'Must be checked',
        explanation:
          'Confirm the attached resolution is a true signed copy authorized by the Board.',
      },
    ],
    attachmentsAndFormats: [
      {
        id: 'att-resolution-copy',
        label: 'Certified True Copy of Signed Resolution',
        required: true,
        acceptedFormats: ['PDF'],
        maxSizeMb: 2,
        maxSizeLabel: '2 MB',
        namingHint: 'Kaveri_MGT14_Resolution_Demo.pdf',
        notes: 'Must show meeting date, signature, and designation.',
      },
      {
        id: 'att-explanatory-stmt',
        label: 'Notice & Section 102 Explanatory Statement',
        required: false,
        acceptedFormats: ['PDF'],
        maxSizeMb: 2,
        maxSizeLabel: '2 MB',
        namingHint: 'Kaveri_Notice_ExplanatoryStmt_Demo.pdf',
        notes: 'Mandatory whenever Resolution Type is SPECIAL.',
      },
    ],
    signAndPay: {
      signingMethod: 'MCA V3 PDF Digital Signature (DSC Token)',
      signatoryRole: 'Managing Director / Director / Company Secretary + Practicing CA/CS',
      challanAndFeeRule: 'Prescribed filing fee based on authorised share capital.',
    },
    afterFiling: {
      acknowledgementForm: 'MCA SRN Receipt & Auto-Generated Approval / STP Status',
      srnOrArnTracking: 'Check SRN Status under MCA My Application -> Track SRN.',
      revisionOrCorrectionRule:
        'If rejected under Resubmission (PUCL), cure defects within prescribed days; fresh form required for cancelled SRN.',
    },
    commonRejections: [
      {
        code: 'MCA-V3-MGT14-102',
        errorMessage: 'Explanatory Statement u/s 102 missing for Special Resolution',
        rootCause: 'Only the resolution page was uploaded without AGM/EGM notice & explanatory statement.',
        fixAction: 'Merge AGM/EGM Notice + Explanatory Statement into a single searchable PDF <= 2 MB.',
      },
      {
        code: 'MCA-V3-MGT14-201',
        errorMessage: 'Filing Date precedes Resolution Passing Date / DSC invalid',
        rootCause: 'Typo in resolution passing date or expired DSC mapping on V3.',
        fixAction: 'Correct meeting date and re-associate active DSC under Business User profile.',
      },
    ],
    officialLink: {
      portalName: 'Ministry of Corporate Affairs (MCA V3)',
      url: 'https://meetland.admin.hi/',
      disclaimer: 'Practice simulator only; verify live MCA V3 rules before statutory filing.',
    },
    crossCheckProfile: 'mca_mgt14',
  },
  {
    id: 'adt-1',
    tab: 'MCA',
    formCode: 'ADT-1',
    title: 'Form ADT-1 — Notice to Registrar of Appointment of Auditor',
    shortSubtitle:
      'Companies Act, 2013 Sec. 139(1) & Rule 4(2) · First & Subsequent Auditor Appointments',
    lastVerifiedDate: '2026-04-01',
    confidenceLevel: 'Verified',
    whyAndWho: {
      why: 'Informs the ROC of statutory auditor appointment / re-appointment along with FRN/Membership number and tenure.',
      whoMustFile: 'Company appointing or re-appointing a statutory auditor (responsibility rests on the company u/s 139).',
      statutoryReference: 'Section 139(1) read with Rule 4(2), Companies (Audit and Auditors) Rules, 2014',
    },
    dueDateAndLateFee: {
      dueDateRule: 'Within 15 days of the meeting in which the auditor is appointed.',
      lateFeeRule: 'Additional ROC fee applies after 15-day window based on delay period.',
      verifyLimitsNote: 'Cross-check exact 15-day rule under Rule 4(2) and First Auditor NFRA/ROC timelines.',
    },
    beforeYouStart: {
      loginPortalNote: 'Log into MCA V3 Company / Practicing CA portal account.',
      dscOrOtpRequirement: 'Valid DSC of Director / Manager / CEO / CFO / Company Secretary.',
      requiredDocuments: [
        'Auditor’s Written Consent & Section 141 Eligibility Certificate',
        'Certified Copy of AGM / Board Resolution appointing auditor',
        'Intimation Letter issued by Company to Auditor',
      ],
    },
    stepByStep: [
      { stepNumber: 1, title: 'Open Form ADT-1', detail: 'Select nature of appointment (AGM vs. Casual Vacancy).' },
      { stepNumber: 2, title: 'Enter Auditor PAN, FRN & Membership No.', detail: 'Verify ICAI FRN / Membership formatting cleanly.' },
      { stepNumber: 3, title: 'Specify Tenure Dates', detail: 'Enter exact 1–5 financial-year period aligned to AGM.' },
      { stepNumber: 4, title: 'Attach Consent & Resolution', detail: 'Attach written consent u/s 139(1) before DSC sign & payment.' },
    ],
    fieldByField: [
      {
        key: 'cin',
        label: 'Company CIN',
        section: '1. Company Info',
        inputType: 'text',
        required: true,
        sampleValue: 'U72900MH2021PTC0DEMO',
        formatRule: '21-char fictional CIN',
        validationPattern: 'cin',
        explanation: 'Identifies appointing entity.',
      },
      {
        key: 'auditorPan',
        label: 'Auditor / Firm PAN (Fictional)',
        section: '2. Auditor Info',
        inputType: 'text',
        required: true,
        sampleValue: 'DEMOC123A',
        formatRule: '9-char dummy PAN (DEMOC123A; real PAN is 10 chars — shortened by 1 digit for privacy)',
        validationPattern: 'pan',
        explanation: 'Used to cross-verify auditor identity.',
      },
      {
        key: 'dateOfAgm',
        label: 'Date of AGM / Appointment Meeting',
        section: '3. Tenure',
        inputType: 'date',
        required: true,
        sampleValue: '2026-09-22',
        formatRule: 'YYYY-MM-DD',
        validationPattern: 'date',
        explanation: 'Starts the 15-day statutory filing clock.',
      },
      {
        key: 'termStartDate',
        label: 'Appointment Term Start Date',
        section: '3. Tenure',
        inputType: 'date',
        required: true,
        sampleValue: '2026-04-01',
        formatRule: 'YYYY-MM-DD',
        validationPattern: 'date',
        explanation: 'Beginning of the financial year covered.',
      },
      {
        key: 'termEndDate',
        label: 'Appointment Term End Date',
        section: '3. Tenure',
        inputType: 'date',
        required: true,
        sampleValue: '2031-03-31',
        formatRule: 'YYYY-MM-DD (after start date)',
        validationPattern: 'date',
        explanation: 'Must follow Sec. 139(2) 1x5 individual or 2x5 firm limit.',
      },
      {
        key: 'declarationAccepted',
        label: 'Confirm Sec. 139/141 Eligibility Verification',
        section: '4. Sign',
        inputType: 'checkbox',
        required: true,
        sampleValue: true,
        formatRule: 'Required checkbox',
        explanation: 'Confirms auditor does not exceed Sec. 141(3)(g) cap or breach Sec. 144.',
      },
    ],
    attachmentsAndFormats: [
      {
        id: 'att-auditor-consent',
        label: 'Signed Written Consent & Sec. 141 Certificate',
        required: true,
        acceptedFormats: ['PDF'],
        maxSizeMb: 2,
        maxSizeLabel: '2 MB',
        namingHint: 'Auditor_Consent_141_Demo.pdf',
        notes: 'Must explicitly mention FRN/Mem No. and absence of disqualifications.',
      },
    ],
    signAndPay: {
      signingMethod: 'DSC of Authorised Director / CS',
      signatoryRole: 'Director (not the auditor — company files ADT-1)',
      challanAndFeeRule: 'Standard MCA filing fee per capital slab.',
    },
    afterFiling: {
      acknowledgementForm: 'MCA SRN Approval Receipt (STP Mode)',
      srnOrArnTracking: 'Track SRN on MCA Dashboard.',
      revisionOrCorrectionRule: 'Clerical errors require defective mark / fresh filing.',
    },
    commonRejections: [
      {
        code: 'MCA-V3-ADT1-139',
        errorMessage: 'Missing Section 139(1) Written Consent Attachment',
        rootCause: 'Only AGM resolution uploaded without auditor’s signed eligibility certificate.',
        fixAction: 'Attach signed consent & Sec. 141 certificate PDF.',
      },
    ],
    officialLink: {
      portalName: 'Ministry of Corporate Affairs (MCA V3)',
      url: 'https://meetland.admin.hi/',
      disclaimer: 'Practice simulator only; verify live MCA V3 requirements.',
    },
    crossCheckProfile: 'mca_adt1',
  },
  {
    id: 'gstr-3b',
    tab: 'GST',
    formCode: 'GSTR-3B',
    title: 'Form GSTR-3B — Monthly Summary Return & Tax Payment',
    shortSubtitle:
      'CGST Act Sec. 39 & Rule 61 · Output Tax, Eligible ITC (2B Reconciled) & Cash Offset',
    lastVerifiedDate: '2026-04-01',
    confidenceLevel: 'Partly verified',
    confidenceNote:
      'Standard monthly flow verified; QRMP quarterly dates and interest/late-fee caps vary by turnover/notification.',
    whyAndWho: {
      why: 'Declares summary outward supplies, reverse-charge liability, eligible Input Tax Credit, and settles net tax via ITC/Cash ledger.',
      whoMustFile: 'Every normal registered taxable person under GST (even for Nil returns; composition taxpayers excluded).',
      statutoryReference: 'Section 39, CGST Act, 2017 & Rule 61',
    },
    dueDateAndLateFee: {
      dueDateRule: '20th of the succeeding month for monthly filers (22nd/24th state-wise under QRMP).',
      lateFeeRule: 'Per-day CGST + SGST late fee capped by turnover tier, plus interest u/s 50 on net cash tax.',
      verifyLimitsNote: 'Cross-check exact GST Council notification caps and Rule 36(4)/GSTR-2B restrictions.',
    },
    beforeYouStart: {
      loginPortalNote: 'Log into GST Common Portal with taxpayer credentials.',
      dscOrOtpRequirement: 'DSC mandatory for Companies/LLPs; EVC (Aadhaar/Registered Mobile OTP) for proprietorships.',
      requiredDocuments: [
        'GSTR-1 / IFF Outward Supply Summary',
        'GSTR-2B vs. Purchase Register Reconciliation Statement',
        'Electronic Cash & Credit Ledger Balances',
      ],
    },
    stepByStep: [
      { stepNumber: 1, title: 'Select Financial Year & Return Period', detail: 'Choose tax month and open GSTR-3B tile.' },
      { stepNumber: 2, title: 'Verify Auto-Drafted Table 3.1 & Table 4', detail: 'Cross-check auto-populated GSTR-1 sales and GSTR-2B ITC.' },
      { stepNumber: 3, title: 'Create Challan (PMT-06) if Cash Needed', detail: 'Deposit shortfall into Electronic Cash Ledger before offset.' },
      { stepNumber: 4, title: 'Offset Liability & File with DSC/EVC', detail: 'Click Proceed to File -> Validate Rule 88A ITC order -> Sign.' },
    ],
    fieldByField: [
      {
        key: 'gstin',
        label: 'Fictional Taxpayer GSTIN',
        section: '1. Registration',
        inputType: 'text',
        required: true,
        sampleValue: '24DEMOC123A1Z5',
        formatRule: '15-char GSTIN (use 99DEMO... fictional prefix)',
        validationPattern: 'gstin',
        explanation: '15-character registration identifier.',
      },
      {
        key: 'outputTaxLiability',
        label: 'Total Output Tax Liability (Rs)',
        section: '2. Table 3.1 Liability',
        inputType: 'number',
        required: true,
        sampleValue: 185000,
        formatRule: 'Non-negative amount in Rs',
        validationPattern: 'non_negative_number',
        explanation: 'Sum of IGST + CGST + SGST payable on outward supplies & RCM.',
      },
      {
        key: 'eligibleItc',
        label: 'Eligible Input Tax Credit u/s 16 (Rs)',
        section: '3. Table 4 ITC',
        inputType: 'number',
        required: true,
        sampleValue: 140000,
        formatRule: 'Non-negative amount matching GSTR-2B',
        validationPattern: 'non_negative_number',
        explanation: 'Must exclude blocked credits u/s 17(5).',
      },
      {
        key: 'cashLedgerPaid',
        label: 'Electronic Cash Ledger Payment (Rs)',
        section: '4. Tax Payment',
        inputType: 'number',
        required: true,
        sampleValue: 45000,
        formatRule: 'Must cover Output Tax minus Eligible ITC',
        validationPattern: 'non_negative_number',
        explanation: 'Paid via PMT-06 challan to settle remaining liability.',
        crossCheckNote: 'Eligible ITC + Cash Paid must be >= Output Tax Liability.',
      },
      {
        key: 'declarationAccepted',
        label: 'Taxpayer Verification Box',
        section: '5. Sign',
        inputType: 'checkbox',
        required: true,
        sampleValue: true,
        formatRule: 'Required checkbox',
        explanation: 'Confirms return accuracy prior to DSC/EVC filing.',
      },
    ],
    attachmentsAndFormats: [
      {
        id: 'att-gstr2b-reco',
        label: 'GSTR-2B Reconciliation Working Sheet (Internal Audit File)',
        required: true,
        acceptedFormats: ['PDF', 'XLSX'],
        maxSizeMb: 5,
        maxSizeLabel: '5 MB',
        namingHint: 'GSTR2B_Reco_Demo.pdf',
        notes: 'Retained in audit documentation (not uploaded to GST portal directly).',
      },
    ],
    signAndPay: {
      signingMethod: 'DSC (Companies/LLPs) or EVC OTP',
      signatoryRole: 'Authorised Signatory registered on GST Portal',
      challanAndFeeRule: 'PMT-06 Net Banking / NEFT / UPI challan settlement before offset.',
    },
    afterFiling: {
      acknowledgementForm: 'GSTR-3B ARN Receipt PDF',
      srnOrArnTracking: 'Check Returns -> Track Return Status using ARN.',
      revisionOrCorrectionRule:
        'GSTR-3B cannot be revised directly once filed; adjustments pass through subsequent period returns or DRC-03.',
    },
    commonRejections: [
      {
        code: 'GST-3B-PM-401',
        errorMessage: 'Insufficient Cash Balance for Offset',
        rootCause: 'Output liability exceeds ITC + Cash Ledger balance (including RCM cash requirement).',
        fixAction: 'Generate PMT-06 challan for balance and re-run offset.',
      },
    ],
    officialLink: {
      portalName: 'GST Common Portal (GSTN)',
      url: 'https://meetland.admin.hi/',
      disclaimer: 'Practice simulator only; verify live GSTN advisories before filing.',
    },
    crossCheckProfile: 'gst_3b',
  },
  {
    id: 'form-3cd',
    tab: 'Income Tax',
    formCode: '3CA-3CD',
    title: 'Form 3CA / 3CB - 3CD — Tax Audit Report u/s 44AB',
    shortSubtitle:
      'Income-tax Act, 1961 Sec. 44AB / Income-tax Act, 2025 (eff. 1 Apr 2026) · Dual-Step CA Upload & Assessee Acceptance + UDIN',
    lastVerifiedDate: '2026-04-01',
    confidenceLevel: 'Partly verified',
    confidenceNote:
      'Turnover limits (Rs 1 Cr / Rs 10 Cr digital receipts) and UDIN linking window must be re-checked each AY alongside the Income-tax Act, 2025 (eff. 1 Apr 2026).',
    whyAndWho: {
      why: 'Independent verification by a Chartered Accountant of tax-compliance clauses, disallowances, and MSME/TDS disclosures.',
      whoMustFile:
        'Businesses exceeding Sec. 44AB turnover thresholds (with higher Rs 10 Cr threshold where <=5% cash receipts/payments) or professions > Rs 50 L.',
      statutoryReference: 'Section 44AB, Income-tax Act, 1961 & Rule 6G (corresponding tax audit provision under Income-tax Act, 2025, eff. 1 Apr 2026)',
    },
    dueDateAndLateFee: {
      dueDateRule: 'One month prior to ROI due date u/s 139(1) (typically 30 September).',
      lateFeeRule: 'Penalty u/s 271B: lower of 0.5% of turnover or Rs 1,50,000 unless reasonable cause exists.',
      verifyLimitsNote: 'Cross-check exact AY extension circulars and UDIN mandatory update deadline.',
    },
    beforeYouStart: {
      loginPortalNote: 'Assessee adds CA under "My CA" on e-Filing portal; CA logs into CA e-Filing account.',
      dscOrOtpRequirement: 'Valid registered Class-3 DSC of Chartered Accountant AND Assessee approval via DSC/EVC.',
      requiredDocuments: [
        'Audited Financial Statements & Fixed Asset Register',
        'TDS Return Reconciliation (26Q/24Q) & MSME Vendor Register (Sec. 43B(h))',
        'UDIN generated on ICAI UDIN portal',
      ],
    },
    stepByStep: [
      { stepNumber: 1, title: 'Assessee Assigns Form to CA', detail: 'Assessee selects CA FRN/Mem No. under Authorised Partners -> My CA.' },
      { stepNumber: 2, title: 'CA Prepares & Validates 3CD JSON', detail: 'Populate Clauses 1–44 in offline utility and export JSON.' },
      { stepNumber: 3, title: 'CA Uploads & Signs with DSC', detail: 'Attach Balance Sheet/P&L PDFs alongside 3CD JSON.' },
      { stepNumber: 4, title: 'Assessee Accepts & CA Updates UDIN', detail: 'Tax audit is legally filed only after Assessee Acceptance + valid UDIN.' },
    ],
    fieldByField: [
      {
        key: 'assesseePan',
        label: 'Fictional Assessee PAN',
        section: '1. Assessee Profile',
        inputType: 'text',
        required: true,
        sampleValue: 'DEMOC123A',
        formatRule: '9-char dummy PAN (DEMOC123A; real PAN is 10 chars — shortened by 1 digit for privacy)',
        validationPattern: 'pan',
        explanation: 'Must match taxpayer profile in My CA mapping.',
      },
      {
        key: 'grossTurnoverLakhs',
        label: 'Gross Turnover / Sales (Rs Lakh)',
        section: '2. Turnover Check',
        inputType: 'number',
        required: true,
        sampleValue: 1450,
        formatRule: 'Positive number in Rs lakh',
        validationPattern: 'positive_number',
        explanation: 'Tests applicability u/s 44AB.',
      },
      {
        key: 'auditReportForm',
        label: 'Audit Report Header Type',
        section: '2. Clause 1–8',
        inputType: 'select',
        required: true,
        options: [
          { value: '3CA', label: 'Form 3CA (Accounts Audited Under Another Law e.g. Companies Act)' },
          { value: '3CB', label: 'Form 3CB (Non-Company / Unaudited Elsewhere)' },
        ],
        sampleValue: '3CA',
        formatRule: 'Select 3CA for companies, 3CB for non-corporate entities',
        validationPattern: 'required',
        explanation: 'Selecting 3CB for a registered company is a classic audit defect.',
      },
      {
        key: 'caUdinConfirmed',
        label: 'ICAI UDIN Generated & Linked',
        section: '3. Sign-Off',
        inputType: 'checkbox',
        required: true,
        sampleValue: true,
        formatRule: 'Mandatory checkbox',
        explanation: 'Confirms unique UDIN generated for this Form 3CA/3CB-3CD.',
      },
    ],
    attachmentsAndFormats: [
      {
        id: 'att-3cd-json',
        label: 'Validated Form 3CD Utility Schema',
        required: true,
        acceptedFormats: ['JSON'],
        maxSizeMb: 5,
        maxSizeLabel: '5 MB',
        namingHint: 'Form3CA_3CD_Demo.json',
        notes: 'Must be exported from current AY Income-tax offline utility.',
      },
      {
        id: 'att-audited-fs',
        label: 'Signed Audited Financial Statements',
        required: true,
        acceptedFormats: ['PDF'],
        maxSizeMb: 10,
        maxSizeLabel: '10 MB',
        namingHint: 'Audited_FS_Demo.pdf',
        notes: 'Balance Sheet, P&L, Notes & Main Audit Report.',
      },
    ],
    signAndPay: {
      signingMethod: 'CA Class-3 DSC followed by Assessee Portal Acceptance',
      signatoryRole: 'Practicing Chartered Accountant (full-time CoP)',
      challanAndFeeRule: 'Zero portal filing fee (penalty applies only for late filing u/s 271B).',
    },
    afterFiling: {
      acknowledgementForm: 'ITD Acknowledgement Receipt (after Assessee Acceptance)',
      srnOrArnTracking: 'Check e-File -> Income Tax Forms -> View Filed Forms.',
      revisionOrCorrectionRule:
        'Revised Tax Audit Report permitted only in specific bona-fide restatement cases under Rule 6G(3).',
    },
    commonRejections: [
      {
        code: 'ITD-UDIN-509',
        errorMessage: 'Pending Assessee Acceptance / Unlinked UDIN',
        rootCause: 'CA uploaded the form, but taxpayer did not click Accept or UDIN was not updated.',
        fixAction: 'Obtain assessee portal acceptance before 30 Sep due date and update UDIN.',
      },
    ],
    officialLink: {
      portalName: 'Income Tax e-Filing Portal',
      url: 'https://meetland.admin.hi/',
      disclaimer: 'Practice simulator only; verify current AY schema rules on e-Filing portal.',
    },
    crossCheckProfile: 'it_3cd',
  },
  {
    id: 'other-iec',
    tab: 'Other',
    formCode: 'DGFT-IEC',
    title: 'Annual IEC Updation / Statutory Register Entry',
    shortSubtitle:
      'DGFT / Foreign Trade Policy & Internal Secretarial Register Compliance',
    lastVerifiedDate: '2026-04-01',
    confidenceLevel: 'Unverified',
    confidenceNote:
      'Confirm current DGFT April–June window notifications and exemptions before live filing.',
    whyAndWho: {
      why: 'Keeps active Importer-Exporter Code (IEC) details confirmed annually to prevent automated deactivation.',
      whoMustFile: 'All IEC holders even when zero modifications exist during the year.',
      statutoryReference: 'Foreign Trade Policy / DGFT Public Notice',
    },
    dueDateAndLateFee: {
      dueDateRule: 'Between April and June every calendar year.',
      lateFeeRule: 'Nil portal fee for annual confirmation; late failure may suspend IEC until updated.',
      verifyLimitsNote: 'Cross-check exact DGFT notification window and fee status on meetland.admin.hi.',
    },
    beforeYouStart: {
      loginPortalNote: 'Log into DGFT Portal linked to fictional entity profile.',
      dscOrOtpRequirement: 'Entity DSC or Aadhaar OTP of authorised partner/director.',
      requiredDocuments: ['Existing IEC Certificate Copy', 'Bank Account & Branch Address Verification'],
    },
    stepByStep: [
      { stepNumber: 1, title: 'Open Manage IEC -> Update/Modify IEC', detail: 'Review linked PAN, bank, and branch records.' },
      { stepNumber: 2, title: 'Confirm Annual Details & Sign', detail: 'Verify details even if nil change and submit with DSC/OTP.' },
    ],
    fieldByField: [
      {
        key: 'entityName',
        label: 'Fictional Exporter Entity Name',
        section: '1. Profile',
        inputType: 'text',
        required: true,
        sampleValue: 'Kaveri Spinning Demo Exports Ltd.',
        formatRule: 'Legal entity name',
        validationPattern: 'required',
        explanation: 'Must match entity PAN master.',
      },
      {
        key: 'entityPan',
        label: 'Fictional Entity PAN / IEC',
        section: '1. Profile',
        inputType: 'text',
        required: true,
        sampleValue: 'DEMOC123A',
        formatRule: '10-char fictional PAN',
        validationPattern: 'pan',
        explanation: 'IEC aligns with entity PAN.',
      },
      {
        key: 'declarationAccepted',
        label: 'Confirm Annual IEC Accuracy',
        section: '2. Declaration',
        inputType: 'checkbox',
        required: true,
        sampleValue: true,
        formatRule: 'Required checkbox',
        explanation: 'Confirms branch and director records remain current.',
      },
    ],
    attachmentsAndFormats: [
      {
        id: 'att-bank-cert',
        label: 'Cancelled Cheque / Bank Certificate (if bank modified)',
        required: false,
        acceptedFormats: ['PDF'],
        maxSizeMb: 5,
        maxSizeLabel: '5 MB',
        namingHint: 'Bank_Certificate_Demo.pdf',
        notes: 'Required only when modifying bank details.',
      },
    ],
    signAndPay: {
      signingMethod: 'DSC or Aadhaar e-Sign',
      signatoryRole: 'Authorised Director / Partner',
      challanAndFeeRule: 'Zero fee for annual confirmation.',
    },
    afterFiling: {
      acknowledgementForm: 'Updated e-IEC Downloadable Certificate',
      srnOrArnTracking: 'Track Application Status under DGFT User Dashboard.',
      revisionOrCorrectionRule: 'Subsequent edits filed via Modify IEC workflow.',
    },
    commonRejections: [
      {
        code: 'DGFT-PAN-101',
        errorMessage: 'Entity Name Mismatch Against CBDT PAN Master',
        rootCause: 'Abbreviation mismatch ("Ltd." vs "Limited").',
        fixAction: 'Match exact spelling on entity PAN card before submitting.',
      },
    ],
    officialLink: {
      portalName: 'Directorate General of Foreign Trade (DGFT)',
      url: 'https://meetland.admin.hi/',
      disclaimer: 'Practice simulator only; marked Unverified — confirm live DGFT updates.',
    },
    crossCheckProfile: 'other_generic',
  },
];

export interface FilingDeskProps {
  guides?: FilingGuideData[];
  initialGuideId?: string;
  initialMode?: 'guide' | 'practice';
  handoffPayload?: FilingDeskHandoffPayload | null;
  onReturnHome?: () => void;
  className?: string;
}

export const FilingDesk: React.FC<FilingDeskProps> = ({
  guides = DEFAULT_FILING_GUIDES,
  initialGuideId,
  initialMode = 'guide',
  handoffPayload,
  onReturnHome,
  className = '',
}) => {
  const [storedHandoff, setStoredHandoff] =
    useState<FilingDeskHandoffPayload | null>(
      () => handoffPayload ?? readFilingDeskHandoff()
    );

  const resolvedInitialGuide = useMemo(() => {
    const handoffMatch = storedHandoff
      ? guides.find(
          (g) =>
            g.id === storedHandoff.entryId ||
            g.formCode.toUpperCase() === storedHandoff.formCode.toUpperCase()
        )
      : undefined;
    const explicitMatch = initialGuideId
      ? guides.find((g) => g.id === initialGuideId)
      : undefined;
    return handoffMatch ?? explicitMatch ?? guides[0];
  }, [guides, initialGuideId, storedHandoff]);

  const [activeTab, setActiveTab] = useState<FilingPortalTab>(
    () => resolvedInitialGuide?.tab ?? 'MCA'
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    () => resolvedInitialGuide?.id ?? ''
  );
  const [mode, setMode] = useState<'guide' | 'practice'>(() =>
    storedHandoff ? 'practice' : initialMode
  );

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<FilingDeskHandoffPayload>;
      if (!custom.detail) return;
      setStoredHandoff(custom.detail);
      const match = guides.find(
        (g) =>
          g.id === custom.detail.entryId ||
          g.formCode.toUpperCase() === custom.detail.formCode.toUpperCase()
      );
      if (match) {
        setActiveTab(match.tab);
        setSelectedGuideId(match.id);
      }
      setMode('practice');
    };
    window.addEventListener(OPEN_FILING_DESK_EVENT, handler);
    return () => window.removeEventListener(OPEN_FILING_DESK_EVENT, handler);
  }, [guides]);

  const tabGuides = useMemo(
    () => guides.filter((g) => g.tab === activeTab),
    [guides, activeTab]
  );

  const activeGuide = useMemo(
    () =>
      tabGuides.find((g) => g.id === selectedGuideId) ??
      tabGuides[0] ??
      guides[0],
    [tabGuides, selectedGuideId, guides]
  );

  const handleSelectTab = (tab: FilingPortalTab) => {
    setActiveTab(tab);
    const firstInTab = guides.find((g) => g.tab === tab);
    if (firstInTab) {
      setSelectedGuideId(firstInTab.id);
    }
  };

  return (
    <div
      className={`audit-lab-root min-h-screen bg-[#F8FAFC] text-[#0F172A] ${className}`}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {onReturnHome && (
              <button
                type="button"
                onClick={onReturnHome}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#0F2942] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}
            <span className="font-editorial text-base sm:text-lg font-semibold text-[#0F2942] truncate">
              CA Statutory Filing Desk
            </span>
          </div>

          {/* Mode Toggle: Reference Guide vs Practice Mock Portal */}
          <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 p-1 rounded-lg text-sm shrink-0">
            <button
              type="button"
              onClick={() => setMode('guide')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'guide'
                  ? 'bg-[#0F2942] text-white font-semibold'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Filing Guide</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('practice')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'practice'
                  ? 'bg-[#0F766E] text-white font-semibold'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              <MonitorCheck className="w-4 h-4" aria-hidden="true" />
              <span>Practice Mode</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Training Disclaimer Strip */}
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-slate-700">
          <span className="inline-flex items-center gap-2 font-medium text-[#0F2942]">
            <ShieldAlert className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
            <span>
              Educational Reference &amp; Mock Simulator — Not affiliated with MCA, GSTN, Income Tax, or DGFT. Zero real logos or submissions.
            </span>
          </span>
          <span className="font-mono text-xs text-slate-600 shrink-0">
            Fictional entries only
          </span>
        </div>

        {/* 4 Portal Category Tabs: MCA, GST, Income Tax, Other */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Statutory filing portals"
            className="flex flex-wrap gap-1.5 bg-white border border-slate-200 p-1 rounded-xl"
          >
            {PORTAL_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2942] text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Form Selector within active tab */}
          {tabGuides.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {tabGuides.map((g) => {
                const selected = activeGuide?.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGuideId(g.id)}
                    className={`px-3 py-1.5 rounded-lg border text-sm font-mono transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#0F766E] bg-teal-50 text-[#0F766E] font-bold'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {g.formCode}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Active View: FilingGuide vs Practice MockPortal */}
        {activeGuide ? (
          mode === 'guide' ? (
            <FilingGuide
              guide={activeGuide}
              onStartPractice={() => setMode('practice')}
            />
          ) : (
            <MockPortal
              guide={activeGuide}
              handoffPayload={storedHandoff}
              onExitToGuide={() => setMode('guide')}
            />
          )
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No filing guides configured for the {activeTab} category yet.
          </div>
        )}
      </main>
    </div>
  );
};

export default FilingDesk;
