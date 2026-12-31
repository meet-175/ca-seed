import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const VERIFY_FEE =
  'VERIFY — Exact MCA V3 statutory and additional late-filing fee slabs depend on authorised share capital and period of delay under the Companies (Registration Offices and Fees) Rules, 2014.';

export const adt2Schema: FormSchema = {
  formId: 'adt-2',
  formCode: 'ADT-2',
  title: 'Application for Removal of Auditor Before Expiry of Term',
  category: 'Annual',
  section: 'Sec. 140(1)',
  rulesRef: 'Rule 7, Companies (Audit and Auditors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: VERIFY_FEE,
  version: 'v3',
  defaultLinkedAssignment: 'ch10-adt2',
  clearsFlagTypes: ['auditor_removal_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of Board Resolution (followed by SR within 60 days of CG/RD approval)',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Board Resolution',
    dateFieldKey: 'boardResolutionDate',
    note: 'File ADT-2 with Central Government (Regional Director) within 30 days of passing Board resolution; then hold GM and pass Special Resolution within 60 days of receipt of RD approval.',
  }),
  sections: [
    {
      id: 'adt2-core',
      title: 'Part A — Auditor & Removal Grounds',
      fields: [
        { key: 'auditorName', label: 'Name of Auditor / Audit Firm to be Removed', type: 'text', required: true, placeholder: 'e.g. M/s Rao & Associates, Chartered Accountants' },
        { key: 'auditorFrn', label: 'ICAI Firm Registration Number (FRN) / Membership No.', type: 'text', required: true, placeholder: 'e.g. 112233W' },
        { key: 'boardResolutionDate', label: 'Date of Board Resolution Recommending Removal', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Due Date for RD Application (BR + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.boardResolutionDate || l.referenceDate), 30),
        },
        { key: 'removalGrounds', label: 'Detailed Grounds for Removal Before Expiry of Term', type: 'textarea', required: true, placeholder: 'Specific, verifiable grounds justifying removal under Sec. 140(1)' },
        { key: 'opportunityGranted', label: 'Confirm reasonable opportunity of being heard will be given to the auditor (Sec. 140(1) proviso)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'adt2-br',
      label: 'Certified True Copy of Board Resolution',
      description: 'Board resolution passed approving application to RD for auditor removal.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Board Resolution — Proposed Auditor Removal',
    },
    {
      id: 'adt2-grounds',
      label: 'Detailed Application & Statement of Grounds',
      description: 'Justification supporting removal prior to completion of tenure.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Application to Regional Director',
    },
  ],
  validators: [
    {
      id: 'adt2-heard',
      description: 'Auditor must be given a reasonable opportunity of being heard.',
      severity: 'error',
      check: (v) =>
        v.opportunityGranted
          ? null
          : { ruleId: 'adt2-heard', severity: 'error', fieldKey: 'opportunityGranted', message: 'Confirm the auditor will be given a reasonable opportunity of being heard (Sec. 140(1) proviso).' },
    },
    {
      id: 'adt2-att',
      description: 'Board resolution and detailed grounds attachment required.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('adt2-br') && att.includes('adt2-grounds')
          ? null
          : { ruleId: 'adt2-att', severity: 'error', message: 'Attach both Board Resolution and detailed grounds application.' },
    },
  ],
  guide: makeGuide({
    formId: 'adt-2',
    code: 'ADT-2',
    legalBasis: 'Section 140(1) of the Companies Act, 2013 read with Rule 7 of the Companies (Audit and Auditors) Rules, 2014.',
    whenRequired: 'When a company proposes to remove its statutory auditor before expiry of the appointed term.',
    dueDate: 'Within 30 days of passing the Board resolution (then pass Special Resolution within 60 days of receiving RD approval).',
    feesNote: VERIFY_FEE,
    attachments: ['Certified copy of Board Resolution', 'Detailed application & grounds for removal', 'Proof of pending audit fee settlement (if applicable)'],
    steps: [
      'Pass Board resolution proposing removal before expiry of term.',
      'File ADT-2 with Regional Director (delegated CG power) within 30 days.',
      'Give the auditor a reasonable opportunity of being heard.',
      'Upon receipt of RD approval, hold a General Meeting within 60 days and pass a Special Resolution (and file MGT-14).',
    ],
    errors: [
      { error: 'Passing Special Resolution before RD approval', cause: 'Reversed statutory sequence.', fix: 'Sequence strictly: Board Resolution → ADT-2 (30d) → RD Approval → GM Special Resolution (60d).' },
    ],
    examAngle: 'Classic CA Inter sequence question: BR → ADT-2 to CG/RD within 30 days → CG Approval → SR within 60 days + opportunity of being heard.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: VERIFY_FEE,
  }),
  computeFee: makeVerifyFee(VERIFY_FEE),
  filingPurpose: (v) => `Application to RD (ADT-2) for removal of auditor ${String(v.auditorName || '')}`,
};

export const adt3Schema: FormSchema = {
  formId: 'adt-3',
  formCode: 'ADT-3',
  title: 'Notice of Resignation by Auditor',
  category: 'Annual',
  section: 'Sec. 140(2)',
  rulesRef: 'Rule 8, Companies (Audit and Auditors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: VERIFY_FEE,
  version: 'v3',
  defaultLinkedAssignment: 'ch10-adt3',
  clearsFlagTypes: ['auditor_resignation_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from the date of resignation',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Resignation',
    dateFieldKey: 'resignationDate',
    note: 'Filed by the resigning auditor (not the company). Govt companies: also file with C&AG. Failure attracts Sec. 140(3) penalty: ₹50,000 or auditor remuneration (whichever less) + ₹500/day capped at ₹2 lakh.',
  }),
  sections: [
    {
      id: 'adt3-core',
      title: 'Part A — Auditor Resignation Statement',
      fields: [
        { key: 'auditorName', label: 'Name of Resigning Auditor / Audit Firm', type: 'text', required: true, placeholder: 'Firm / Individual CA name' },
        { key: 'auditorFrn', label: 'FRN / ICAI Membership Number', type: 'text', required: true, placeholder: 'e.g. 123456W' },
        { key: 'resignationDate', label: 'Date of Resignation', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Resignation + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.resignationDate || l.referenceDate), 30),
        },
        { key: 'isGovtCompany', label: 'Is this a Government Company (Sec. 139(5))?', type: 'checkbox', defaultValue: false },
        { key: 'reasonsForResignation', label: 'Reasons for Resignation & Other Relevant Facts', type: 'textarea', required: true, placeholder: 'State reasons candidly and completely (note SEBI/NFRA expectations if listed)' },
      ],
    },
  ],
  attachments: [
    {
      id: 'adt3-letter',
      label: 'Signed Resignation Letter / Statement of Reasons',
      description: 'Formal resignation letter submitted to the company Board/Audit Committee.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Auditor Resignation Letter & Facts',
    },
  ],
  validators: [
    {
      id: 'adt3-cag',
      description: 'Government company auditor must also file ADT-3 with C&AG.',
      severity: 'warning',
      check: (v) =>
        v.isGovtCompany
          ? { ruleId: 'adt3-cag', severity: 'warning', message: 'For Government companies under Sec. 139(5), also file ADT-3 with the Comptroller and Auditor-General of India (C&AG).' }
          : null,
    },
    {
      id: 'adt3-att',
      description: 'Resignation letter attachment is mandatory.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('adt3-letter')
          ? null
          : { ruleId: 'adt3-att', severity: 'error', message: 'Attach the signed resignation letter with reasons.' },
    },
  ],
  guide: makeGuide({
    formId: 'adt-3',
    code: 'ADT-3',
    legalBasis: 'Section 140(2) & (3) of the Companies Act, 2013 read with Rule 8 of the Companies (Audit and Auditors) Rules, 2014.',
    whenRequired: 'Filed by a statutory auditor who resigns before expiry of their appointed term.',
    dueDate: 'Within 30 days from the date of resignation (to ROC, and also C&AG for Government companies).',
    feesNote: VERIFY_FEE,
    attachments: ['Signed resignation letter', 'Statement of reasons and other relevant facts'],
    steps: [
      'Auditor tenders written resignation to the company Board.',
      'Auditor files Form ADT-3 with ROC (and C&AG if Sec. 139(5)) within 30 days.',
      'Company subsequently fills the casual vacancy under Sec. 139(8) within 30 days by Board + GM approval within 3 months.',
    ],
    errors: [
      { error: 'Company assuming responsibility instead of auditor', cause: 'Auditor failed to file ADT-3 personally.', fix: 'ADT-3 is the resigning auditor’s statutory obligation; penalty under Sec. 140(3) falls on the auditor.' },
    ],
    examAngle: 'Frequently tested: 30-day ADT-3 deadline, Sec. 140(3) penalty cap (₹50,000 or remuneration whichever less + ₹500/day, max ₹2 lakh), and casual vacancy due to resignation (requires GM approval within 3 months under Sec. 139(8)).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: VERIFY_FEE,
  }),
  computeFee: makeVerifyFee(VERIFY_FEE),
  filingPurpose: (v) => `Auditor resignation notice (ADT-3) by ${String(v.auditorName || '')}`,
};

export const ben2Schema: FormSchema = {
  formId: 'ben-2',
  formCode: 'BEN-2',
  title: 'Return of Significant Beneficial Owners (SBO)',
  category: 'Annual',
  section: 'Sec. 90(4)',
  rulesRef: 'Rule 4, Companies (Significant Beneficial Owners) Rules, 2018',
  effectiveFrom: '2019-02-08',
  status: 'VERIFIED',
  verifyNote: VERIFY_FEE,
  version: 'v3',
  defaultLinkedAssignment: 'ch7-ben2',
  clearsFlagTypes: ['sbo_return_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from receipt of Form BEN-1 declaration',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Receipt of BEN-1',
    dateFieldKey: 'ben1ReceiptDate',
    note: 'SBO holds ≥10% (indirectly, or indirectly+directly) of shares, voting rights, dividend rights, or exercises significant influence/control.',
  }),
  sections: [
    {
      id: 'ben2-core',
      title: 'Part A — SBO Declaration Summary',
      fields: [
        { key: 'ben1ReceiptDate', label: 'Date of Receipt of Form BEN-1 from SBO', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (BEN-1 Receipt + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.ben1ReceiptDate || l.referenceDate), 30),
        },
        { key: 'sboName', label: 'Full Name of Significant Beneficial Owner', type: 'text', required: true, placeholder: 'Individual natural person name' },
        { key: 'sboNationality', label: 'Nationality', type: 'text', required: true, defaultValue: 'Indian' },
        { key: 'holdingBasis', label: 'Basis of Significant Beneficial Ownership', type: 'dropdown', required: true, defaultValue: 'shares', options: [
          { value: 'shares', label: '≥10% Shares (indirect / combined)' },
          { value: 'voting', label: '≥10% Voting Rights' },
          { value: 'dividend', label: '≥10% Right to Distributable Dividend' },
          { value: 'control', label: 'Significant Influence / Control' },
        ] },
        { key: 'effectiveHoldingPct', label: 'Combined Holding / Voting / Dividend %', type: 'number', required: true, min: 0, max: 100, defaultValue: 15 },
        { key: 'holdingEntityName', label: 'Name of Registered Corporate/Trust/LLP Member', type: 'text', required: true, placeholder: 'Entity recorded in Register of Members' },
      ],
    },
  ],
  attachments: [
    {
      id: 'ben2-ben1',
      label: 'Copy of Form BEN-1 Declaration Signed by SBO',
      description: 'Declaration obtained from the individual under Sec. 90(1) / Rule 3.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Signed Form BEN-1 Declaration',
    },
  ],
  validators: [
    {
      id: 'ben2-threshold',
      description: 'Check 10% threshold unless basis is significant influence/control.',
      severity: 'warning',
      check: (v) =>
        v.holdingBasis !== 'control' && Number(v.effectiveHoldingPct || 0) < 10
          ? { ruleId: 'ben2-threshold', severity: 'warning', fieldKey: 'effectiveHoldingPct', message: 'SBO ownership threshold is ≥10% (unless claiming Significant Influence / Control).' }
          : null,
    },
    {
      id: 'ben2-att',
      description: 'Signed Form BEN-1 must be attached.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('ben2-ben1')
          ? null
          : { ruleId: 'ben2-att', severity: 'error', message: 'Attach the signed Form BEN-1 received from the SBO.' },
    },
  ],
  guide: makeGuide({
    formId: 'ben-2',
    code: 'BEN-2',
    legalBasis: 'Section 90(4) of the Companies Act, 2013 read with Rule 4 of the Companies (Significant Beneficial Owners) Rules, 2018.',
    whenRequired: 'Within 30 days of receiving a BEN-1 declaration from an SBO (individual holding ≥10% indirectly/combined or control).',
    dueDate: 'Within 30 days from receipt of Form BEN-1 (also maintain Register in Form BEN-3).',
    feesNote: VERIFY_FEE,
    attachments: ['Signed Form BEN-1 declaration(s) received from SBO(s)', 'Ownership chain diagram if multi-layered'],
    steps: [
      'Identify non-individual members holding ≥10% and issue BEN-4 notice if needed.',
      'Receive signed BEN-1 from the natural-person SBO (due within 30 days of acquiring/changing SBO status).',
      'File BEN-2 with ROC within 30 days of receipt and update BEN-3 register.',
    ],
    errors: [
      { error: 'Counting only direct holding or ignoring individual-only rule', cause: 'Reported a corporate holding company as SBO.', fix: 'Only a natural person can be an SBO; trace upward through layered entities.' },
    ],
    examAngle: 'Know the entire BEN series: BEN-1 (SBO → company, 30d), BEN-2 (company → ROC, 30d), BEN-3 (register), BEN-4 (company inquiry notice; NCLT application if no reply within 30d).',
    effectiveFrom: '2019-02-08',
    status: 'VERIFIED',
    verifyNote: VERIFY_FEE,
  }),
  computeFee: makeVerifyFee(VERIFY_FEE),
  filingPurpose: (v) => `Return of SBO (BEN-2) for ${String(v.sboName || 'individual')}`,
};

export const mgt6Schema: FormSchema = {
  formId: 'mgt-6',
  formCode: 'MGT-6',
  title: 'Return to Registrar of Declaration of Beneficial Interest',
  category: 'Meetings',
  section: 'Sec. 89(6)',
  rulesRef: 'Rule 9(3), Companies (Management and Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: VERIFY_FEE,
  version: 'v3',
  defaultLinkedAssignment: 'ch7-mgt6',
  clearsFlagTypes: ['beneficial_interest_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from date of receipt of MGT-4 and MGT-5 declarations',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Receipt of MGT-4 / MGT-5',
    dateFieldKey: 'declarationReceiptDate',
    note: 'Registered owner files MGT-4 and beneficial owner files MGT-5 within 30 days; company files MGT-6 within 30 days of receipt.',
  }),
  sections: [
    {
      id: 'mgt6-core',
      title: 'Part A — Registered & Beneficial Owner Details',
      fields: [
        { key: 'declarationReceiptDate', label: 'Date of Receipt of MGT-4 / MGT-5', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Receipt + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.declarationReceiptDate || l.referenceDate), 30),
        },
        { key: 'registeredOwnerName', label: 'Registered Owner (per Register of Members)', type: 'text', required: true, placeholder: 'Name on share certificate' },
        { key: 'beneficialOwnerName', label: 'Beneficial Owner (actual holder of beneficial interest)', type: 'text', required: true, placeholder: 'Actual beneficial owner name' },
        { key: 'numberOfShares', label: 'Number of Shares Covered', type: 'number', required: true, min: 1, defaultValue: 100 },
        { key: 'distinctiveNos', label: 'Folio / Distinctive Numbers', type: 'text', required: true, placeholder: 'e.g. 1 to 100' },
      ],
    },
  ],
  attachments: [
    {
      id: 'mgt6-mgt4',
      label: 'Signed Form MGT-4 (from Registered Owner)',
      description: 'Declaration under Sec. 89(1).',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Form MGT-4 Declaration',
    },
    {
      id: 'mgt6-mgt5',
      label: 'Signed Form MGT-5 (from Beneficial Owner)',
      description: 'Declaration under Sec. 89(2).',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Form MGT-5 Declaration',
    },
  ],
  validators: [
    {
      id: 'mgt6-both',
      description: 'Both MGT-4 and MGT-5 declarations are required attachments.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('mgt6-mgt4') && att.includes('mgt6-mgt5')
          ? null
          : { ruleId: 'mgt6-both', severity: 'error', message: 'Attach both signed MGT-4 (registered owner) and MGT-5 (beneficial owner).' },
    },
  ],
  guide: makeGuide({
    formId: 'mgt-6',
    code: 'MGT-6',
    legalBasis: 'Section 89(6) of the Companies Act, 2013 read with Rule 9(3) of the Companies (Management and Administration) Rules, 2014.',
    whenRequired: 'Whenever a company receives declarations in MGT-4 (registered owner) and MGT-5 (beneficial owner) separating legal and beneficial title to shares.',
    dueDate: 'Within 30 days from the date of receipt of declaration(s).',
    feesNote: VERIFY_FEE,
    attachments: ['Form MGT-4 signed by registered owner', 'Form MGT-5 signed by beneficial owner'],
    steps: [
      'Collect MGT-4 and MGT-5 within 30 days of acquiring/changing beneficial interest.',
      'Record the note in the Register of Members.',
      'File MGT-6 with ROC within 30 days of receipt (Sec. 89(8): failure bars enforcing rights in relation to such shares!).',
    ],
    errors: [
      { error: 'Omitting either MGT-4 or MGT-5', cause: 'Attached only one party’s declaration.', fix: 'Attach both MGT-4 and MGT-5 declarations.' },
    ],
    examAngle: 'Sec. 89(8) trap: if declarations are not filed, no right in relation to the shares is enforceable by the beneficial owner (except receiving dividend!).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: VERIFY_FEE,
  }),
  computeFee: makeVerifyFee(VERIFY_FEE),
  filingPurpose: (v) => `Beneficial interest return (MGT-6) — ${Number(v.numberOfShares || 0)} shares`,
};

export const sh4Schema: FormSchema = {
  formId: 'sh-4',
  formCode: 'SH-4',
  title: 'Securities Transfer Form',
  category: 'Share Capital',
  section: 'Sec. 56(1)',
  rulesRef: 'Rule 11(1), Companies (Share Capital and Debentures) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'VERIFY — Stamp duty on share transfers is governed by the Indian Stamp Act (uniform 0.015% on delivery-based transfer considerations, confirm latest notifications).',
  version: 'v3',
  defaultLinkedAssignment: 'ch4-sh4',
  clearsFlagTypes: ['share_transfer_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Deliver executed & stamped SH-4 to the company within 60 days of execution (company delivers certificate within 1 month)',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of Execution of SH-4',
    dateFieldKey: 'executionDate',
    note: 'Sec. 56(1) requires delivery of stamped instrument to the company within 60 days of execution; Sec. 56(4)(c) requires delivery of transferred certificate within 1 month of receipt.',
  }),
  sections: [
    {
      id: 'sh4-core',
      title: 'Part A — Transfer Particulars',
      fields: [
        { key: 'executionDate', label: 'Date of Execution of Instrument', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Deadline to Deliver SH-4 to Company (Execution + 60 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.executionDate || l.referenceDate), 60),
        },
        { key: 'transferorName', label: 'Name of Transferor (Seller)', type: 'text', required: true, placeholder: 'Existing registered holder' },
        { key: 'transfereeName', label: 'Name of Transferee (Buyer)', type: 'text', required: true, placeholder: 'Acquirer full legal name' },
        { key: 'securitiesCount', label: 'Number of Securities Transferred', type: 'number', required: true, min: 1, defaultValue: 100 },
        { key: 'considerationAmount', label: 'Total Consideration Value (INR)', type: 'amount', required: true, min: 0, defaultValue: 10000 },
        { key: 'stampDutyPaid', label: 'Stamp Duty Paid & Affixed?', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'sh4-instrument',
      label: 'Executed & Duly Stamped Form SH-4',
      description: 'Signed by both transferor and transferee with witness attestation.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Stamped Form SH-4 Instrument',
    },
    {
      id: 'sh4-cert',
      label: 'Original Share Certificate (or Letter of Allotment)',
      description: 'Required for endorsement / issuance under Sec. 56(1).',
      required: true,
      ledgerSource: 'capital',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Original Share Certificate',
    },
  ],
  validators: [
    {
      id: 'sh4-stamp',
      description: 'Transfer instrument cannot be registered unless duly stamped (Sec. 56(1)).',
      severity: 'error',
      check: (v) =>
        v.stampDutyPaid
          ? null
          : { ruleId: 'sh4-stamp', severity: 'error', fieldKey: 'stampDutyPaid', message: 'Sec. 56(1) prohibits registering a transfer without a duly stamped SH-4 instrument.' },
    },
    {
      id: 'sh4-att',
      description: 'Stamped SH-4 and original certificate must be attached.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('sh4-instrument') && att.includes('sh4-cert')
          ? null
          : { ruleId: 'sh4-att', severity: 'error', message: 'Attach both executed SH-4 and the original share certificate.' },
    },
  ],
  guide: makeGuide({
    formId: 'sh-4',
    code: 'SH-4',
    legalBasis: 'Section 56(1) of the Companies Act, 2013 read with Rule 11(1) of the Companies (Share Capital and Debentures) Rules, 2014.',
    whenRequired: 'Physical transfer of securities (not dematerialised shares held through depository). Note: SH-4 is delivered to the company, not filed with ROC.',
    dueDate: 'Delivered to company within 60 days of execution; certificate issued within 1 month of receipt.',
    feesNote: 'VERIFY — No ROC filing fee (internal company record). Indian Stamp Act duty applies on consideration value.',
    attachments: ['Executed & stamped Form SH-4', 'Original share certificate / letter of allotment', 'Board/shareholder approval if partly paid notice (SH-5) applies'],
    steps: [
      'Execute SH-4 signed by both transferor and transferee with witness.',
      'Pay applicable stamp duty and attach original share certificate.',
      'Deliver to the company within 60 days of execution.',
      'Company verifies partly paid share notice (SH-5, 2 weeks) if applicable, approves transfer, endorses certificate, and delivers within 1 month.',
    ],
    errors: [
      { error: 'Delivering SH-4 after 60 days', cause: 'Instrument lapsed.', fix: 'Obtain fresh execution or apply to company Board with condonation justification (company may accept delayed instrument if satisfied).' },
    ],
    examAngle: 'Distinguish Sec. 56(1) 60-day delivery to company vs Sec. 56(4) 1-month certificate delivery after transfer vs 2 months after allotment.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY — Internal company transfer form (no ROC fee). Indian Stamp Act duty applies on transfer consideration.', 'Stamp Duty'),
  filingPurpose: (v) => `Share transfer (SH-4): ${Number(v.securitiesCount || 0)} shares (${String(v.transferorName || '')} → ${String(v.transfereeName || '')})`,
};

export const sh13Schema: FormSchema = {
  formId: 'sh-13',
  formCode: 'SH-13',
  title: 'Nomination Form for Securities',
  category: 'Share Capital',
  section: 'Sec. 72(1)',
  rulesRef: 'Rule 19(1), Companies (Share Capital and Debentures) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'v3',
  defaultLinkedAssignment: 'sec-72',
  clearsFlagTypes: ['nomination_record_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Internal company register record — no ROC filing; record within reasonable time of receipt (30 days practice benchmark)',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Submission by Holder',
    dateFieldKey: 'nominationDate',
    note: 'Form SH-13 is an internal statutory record maintained by the company (Register of Members). Use Form SH-14 to cancel or vary an existing nomination.',
  }),
  sections: [
    {
      id: 'sh13-core',
      title: 'Part A — Holder & Nominee Details',
      fields: [
        { key: 'nominationDate', label: 'Date of Nomination', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'holderName', label: 'Name of Security Holder(s)', type: 'text', required: true, placeholder: 'Primary holder (+ joint holders if any)' },
        { key: 'folioOrCertNo', label: 'Folio No. / Certificate No.', type: 'text', required: true, placeholder: 'e.g. FOL-001' },
        { key: 'nomineeName', label: 'Name of Nominee', type: 'text', required: true, placeholder: 'Full legal name of nominee' },
        { key: 'relationship', label: 'Relationship with Security Holder', type: 'text', required: true, placeholder: 'e.g. Spouse / Son / Daughter' },
        { key: 'nomineeIsMinor', label: 'Is the Nominee a Minor?', type: 'checkbox', defaultValue: false },
        { key: 'guardianName', label: 'Guardian Name (mandatory if nominee is minor)', type: 'text', placeholder: 'Guardian full name' },
      ],
    },
  ],
  attachments: [
    {
      id: 'sh13-signed',
      label: 'Signed Form SH-13 (with Witness Signature)',
      description: 'Original nomination signed by holder(s) and witnessed.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Executed Form SH-13',
    },
  ],
  validators: [
    {
      id: 'sh13-guardian',
      description: 'Minor nominee requires a guardian to be appointed (Sec. 72(4)).',
      severity: 'error',
      check: (v) =>
        v.nomineeIsMinor && !String(v.guardianName || '').trim()
          ? { ruleId: 'sh13-guardian', severity: 'error', fieldKey: 'guardianName', message: 'Sec. 72(4) requires appointing an adult guardian when the nominee is a minor.' }
          : null,
    },
    {
      id: 'sh13-att',
      description: 'Signed SH-13 copy must be attached.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('sh13-signed')
          ? null
          : { ruleId: 'sh13-att', severity: 'error', message: 'Attach the executed Form SH-13 signed by the holder(s) and witness.' },
    },
  ],
  guide: makeGuide({
    formId: 'sh-13',
    code: 'SH-13',
    legalBasis: 'Section 72 of the Companies Act, 2013 read with Rule 19(1) of the Companies (Share Capital and Debentures) Rules, 2014.',
    whenRequired: 'When an individual security holder (or joint holders together) wishes to nominate a person to whom securities shall vest upon death.',
    dueDate: 'No ROC deadline — internal company record under Rule 19; use SH-14 for variation/cancellation.',
    feesNote: 'No ROC fee — internal statutory form registered by the company in its Register of Members.',
    attachments: ['Signed Form SH-13 with witness', 'Nominee ID/age proof (if minor, guardian details)'],
    steps: [
      'Holder (or all joint holders jointly) completes and signs SH-13.',
      'If nominee is a minor, appoint an adult guardian under Sec. 72(4).',
      'Company verifies holder details against Register of Members and records the nomination.',
      'To cancel or vary later, holder submits Form SH-14.',
    ],
    errors: [
      { error: 'Missing guardian for minor nominee', cause: 'Left guardian blank for minor.', fix: 'Record an adult guardian name and consent per Sec. 72(4).' },
    ],
    examAngle: 'Sec. 72 overrides testamentary succession (Will) for vesting of securities upon death; joint holders must nominate jointly; minor requires adult guardian.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY — Internal company form (no ROC filing fee).', 'Company Record'),
  filingPurpose: (v) => `Nomination (SH-13) recorded for folio ${String(v.folioOrCertNo || '')}`,
};

export const pas2Schema: FormSchema = {
  formId: 'pas-2',
  formCode: 'PAS-2',
  title: 'Information Memorandum (Shelf Prospectus)',
  category: 'Share Capital',
  section: 'Sec. 31(2)',
  rulesRef: 'Rule 10, Companies (Prospectus and Allotment of Securities) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: VERIFY_FEE,
  version: 'v3',
  defaultLinkedAssignment: 'ch3-pas2',
  clearsFlagTypes: ['shelf_im_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'File within 1 month prior to the issue of a second or subsequent offer of securities under the Shelf Prospectus',
    daysFromEvent: -30,
    source: 'ACT',
    eventLabel: 'Proposed Date of 2nd/Subsequent Offer',
    dateFieldKey: 'subsequentOfferDate',
    note: 'Shelf Prospectus validity is up to 1 year from the date of opening of the first offer (Sec. 31(1)). PAS-2 discloses new charges and financial position changes since the first/previous offer.',
  }),
  sections: [
    {
      id: 'pas2-core',
      title: 'Part A — Shelf Prospectus & Material Changes',
      fields: [
        { key: 'shelfOpeningDate', label: 'Date of Opening of First Offer under Shelf Prospectus', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'subsequentOfferDate', label: 'Proposed Date of 2nd / Subsequent Offer', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 45) },
        {
          key: 'dueDateComputed',
          label: 'Target PAS-2 Filing Deadline (1 month prior to offer)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.subsequentOfferDate || l.referenceDate), -30),
        },
        { key: 'newChargesCreated', label: 'Details of New Charges Created Since First / Last Offer', type: 'textarea', required: true, placeholder: 'Disclose new borrowings/charges or state "Nil"' },
        { key: 'financialChanges', label: 'Changes in Financial Position Since First / Last Offer', type: 'textarea', required: true, placeholder: 'Summary of material financial position updates' },
        { key: 'refundNoticeConfirm', label: 'Confirm applicants paying prior to PAS-2 changes are given option to withdraw (refund within 15 days)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'pas2-im',
      label: 'Signed Information Memorandum (Form PAS-2)',
      description: 'Updated financial position & charge disclosures under Sec. 31(2).',
      required: true,
      ledgerSource: 'offers',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Shelf Prospectus Information Memorandum',
    },
  ],
  validators: [
    {
      id: 'pas2-refund',
      description: 'Applicants paying advance before intimation of changes must be refunded within 15 days if withdrawing.',
      severity: 'error',
      check: (v) =>
        v.refundNoticeConfirm
          ? null
          : { ruleId: 'pas2-refund', severity: 'error', fieldKey: 'refundNoticeConfirm', message: 'Confirm the 15-day refund option for applicants who paid prior to material change intimation (Sec. 31(2) proviso).' },
    },
    {
      id: 'pas2-att',
      description: 'Information Memorandum PDF is mandatory.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('pas2-im')
          ? null
          : { ruleId: 'pas2-att', severity: 'error', message: 'Attach the signed Information Memorandum PDF.' },
    },
  ],
  guide: makeGuide({
    formId: 'pas-2',
    code: 'PAS-2',
    legalBasis: 'Section 31(2) of the Companies Act, 2013 read with Rule 10 of the Companies (Prospectus and Allotment of Securities) Rules, 2014.',
    whenRequired: 'Before issuing a second or subsequent tranche under a valid Shelf Prospectus (1-year validity).',
    dueDate: 'Within 1 month prior to the issue of the second or subsequent offer.',
    feesNote: VERIFY_FEE,
    attachments: ['Information Memorandum (updated charges & financial position)', 'Copy of SEBI / Shelf Prospectus reference'],
    steps: [
      'Confirm Shelf Prospectus is still within its 1-year validity window from opening of the first offer.',
      'Update new charges created and material changes in financial position.',
      'File PAS-2 with ROC within 1 month prior to subsequent offer.',
      'Intimate prior advance applicants of changes and process withdrawals within 15 days if requested.',
    ],
    errors: [
      { error: 'Missing 15-day withdrawal refund obligation', cause: 'Overlooked Sec. 31(2) proviso.', fix: 'Ensure applicants who paid before intimation can withdraw and receive refund within 15 days.' },
    ],
    examAngle: 'Classic Ch III numbers: Shelf Prospectus validity = 1 year; PAS-2 = within 1 month prior to 2nd/subsequent offer; withdrawal refund = 15 days.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: VERIFY_FEE,
  }),
  computeFee: makeVerifyFee(VERIFY_FEE),
  filingPurpose: (v) => `Information Memorandum (PAS-2) for tranche opening ${String(v.subsequentOfferDate || '')}`,
};

export const aoc1Schema: FormSchema = {
  formId: 'aoc-1',
  formCode: 'AOC-1',
  title: 'Statement of Salient Features of Subsidiaries / Associates / JVs',
  category: 'Annual',
  section: 'Sec. 129(3)',
  rulesRef: 'Rule 5, Companies (Accounts) Rules, 2014',
  effectiveFrom: '2025-07-14',
  status: 'VERIFIED',
  verifyNote: 'Linked e-form AOC-1 (alongside AOC-2) filed with Form AOC-4 / AOC-4 CFS eff. 14 Jul 2025 (no separate standalone ROC fee).',
  version: 'v3',
  defaultLinkedAssignment: 'ch9-aoc1',
  clearsFlagTypes: ['aoc1_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Attached/linked as e-form with financial statements (AOC-4 / AOC-4 CFS) due within 30 days of AGM',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
    note: 'Mandatory statement under Sec. 129(3) first proviso covering Part A (Subsidiaries) and Part B (Associates & Joint Ventures). Transitioned to linked e-forms AOC-1 / AOC-2 with AOC-4 eff. 14 Jul 2025.',
  }),
  sections: [
    {
      id: 'aoc1-core',
      title: 'Part A — Subsidiaries, Associates & JVs Summary',
      fields: [
        { key: 'fyEndDate', label: 'Financial Year End Date', type: 'date', required: true, defaultValue: '2026-03-31' },
        { key: 'agmDate', label: 'Date of AGM', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        {
          key: 'dueDateComputed',
          label: 'Target Filing Deadline with AOC-4 (AGM + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 30),
        },
        { key: 'subsidiariesCount', label: 'Number of Subsidiaries (Part A)', type: 'number', required: true, min: 0, defaultValue: 1 },
        { key: 'associatesJvCount', label: 'Number of Associates & Joint Ventures (Part B)', type: 'number', required: true, min: 0, defaultValue: 0 },
        { key: 'currencyNote', label: 'Reporting Currency & Exchange Rate (for foreign subsidiaries)', type: 'text', placeholder: 'e.g. INR (or USD @ ₹83.50)' },
        { key: 'signedByBoard', label: 'Signed by same persons who sign Financial Statements (Sec. 134(1))', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'aoc1-statement',
      label: 'Signed Form AOC-1 (Part A & Part B)',
      description: 'Salient features of subsidiaries, associates, and JVs.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Signed AOC-1 Statement',
    },
  ],
  validators: [
    {
      id: 'aoc1-sign',
      description: 'AOC-1 must be signed in accordance with Sec. 134(1) alongside the financial statements.',
      severity: 'error',
      check: (v) =>
        v.signedByBoard
          ? null
          : { ruleId: 'aoc1-sign', severity: 'error', fieldKey: 'signedByBoard', message: 'Confirm AOC-1 is signed by the same signatories as the financial statements under Sec. 134(1).' },
    },
    {
      id: 'aoc1-att',
      description: 'Signed AOC-1 PDF attachment is required.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('aoc1-statement')
          ? null
          : { ruleId: 'aoc1-att', severity: 'error', message: 'Attach the signed Form AOC-1 statement.' },
    },
  ],
  guide: makeGuide({
    formId: 'aoc-1',
    code: 'AOC-1',
    legalBasis: 'Section 129(3) proviso of the Companies Act, 2013 read with Rule 5 & Companies (Accounts) Second Amendment Rules, 2025 (linked e-forms AOC-1 / AOC-2 eff. 14 Jul 2025).',
    whenRequired: 'By every company having one or more subsidiaries, associate companies, or joint ventures.',
    dueDate: 'Submitted as linked e-form with Financial Statements (AOC-4 / AOC-4 CFS) — within 30 days of AGM.',
    feesNote: 'No separate ROC fee — filed as linked e-form with AOC-4 / AOC-4 CFS.',
    attachments: ['Signed Form AOC-1 Part A (Subsidiaries) and Part B (Associates/JVs)', 'Foreign exchange translation rates where foreign entities exist'],
    steps: [
      'Compile Part A (share capital, reserves, total assets/liabilities, turnover, PBT, tax, PAT, proposed dividend, % shareholding) for each subsidiary.',
      'Compile Part B for associates and joint ventures (including net worth and share of profit/loss).',
      'Have AOC-1 signed by the same signatories as the financial statements (Sec. 134(1)).',
      'Submit linked e-form AOC-1 (and AOC-2 where applicable) with AOC-4 / AOC-4 CFS within 30 days of AGM (eff. 14 Jul 2025).',
    ],
    errors: [
      { error: 'Omitting dormant or liquidated-during-year subsidiaries', cause: 'Left out notes on entities not yet commenced or sold.', fix: 'Disclose separately under the "yet to commence" and "liquidated/sold" notes in AOC-1.' },
    ],
    examAngle: 'Sec. 129(3) requires BOTH Consolidated Financial Statements (CFS) AND linked e-form AOC-1 (eff. 14 Jul 2025, alongside e-form AOC-2) attached to standalone financial statements.',
    effectiveFrom: '2025-07-14',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY — No standalone fee; filed as an attachment to AOC-4 / AOC-4 CFS.', 'MCA V3'),
  filingPurpose: (v) => `AOC-1 statement (${Number(v.subsidiariesCount || 0)} subsidiaries, ${Number(v.associatesJvCount || 0)} associates/JVs)`,
};
