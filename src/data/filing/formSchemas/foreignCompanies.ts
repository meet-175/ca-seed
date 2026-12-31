import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const FC_VERIFY =
  'VERIFY — Confirm current MCA V3 Foreign Company filing fee slabs (Registration Offices and Fees Rules) and apostille/consularisation requirements before actual filing.';

export const fc1Schema: FormSchema = {
  formId: 'fc-1',
  formCode: 'FC-1',
  title: 'Information to be filed by Foreign Company',
  category: 'Foreign Companies',
  section: 'Sec. 380(1)',
  rulesRef: 'Rule 3(3), Companies (Registration of Foreign Companies) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: FC_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'ch-fc-380',
  clearsFlagTypes: ['fc_registration_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of establishment of place of business in India',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Establishment of Place of Business in India',
    dateFieldKey: 'establishmentDate',
    note: 'Sec. 380(1) requires every foreign company (Sec. 2(42)) to deliver charter documents, directors list, and Indian authorised representative details to ROC Delhi within 30 days.',
  }),
  sections: [
    {
      id: 'fc1-entity',
      title: 'Part A — Foreign Company & FCRN Particulars',
      description: 'Core details of the foreign body corporate establishing a place of business in India.',
      fields: [
        {
          key: 'foreignCompanyName',
          label: 'Name of Foreign Company (as in Charter)',
          type: 'text',
          required: true,
          placeholder: 'e.g. Vindhya Global Holdings Pte. Ltd.',
          ledgerPrefill: (l) => `${l.identity.name} Overseas Holding (Practice)`,
        },
        {
          key: 'countryOfIncorporation',
          label: 'Country of Incorporation',
          type: 'text',
          required: true,
          placeholder: 'e.g. Singapore',
          defaultValue: 'Singapore',
        },
        {
          key: 'foreignRegNumber',
          label: 'Foreign Registration / Incorporation Number',
          type: 'text',
          required: true,
          placeholder: 'e.g. 202109876K',
        },
        {
          key: 'establishmentDate',
          label: 'Date of Establishment of Place of Business in India',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Establishment + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            addDaysIso(String(v.establishmentDate || l.referenceDate), 30),
        },
      ],
    },
    {
      id: 'fc1-india',
      title: 'Part B — Indian Place of Business & Authorised Representative',
      description: 'ROC New Delhi has central jurisdiction over all foreign company registrations.',
      fields: [
        {
          key: 'businessPresenceType',
          label: 'Nature of Place of Business in India',
          type: 'dropdown',
          required: true,
          defaultValue: 'branch',
          options: [
            { value: 'branch', label: 'Branch Office' },
            { value: 'liaison', label: 'Liaison Office' },
            { value: 'project', label: 'Project Office' },
            { value: 'electronic', label: 'Electronic Mode Presence (Sec. 2(42))' },
          ],
        },
        {
          key: 'indianAddress',
          label: 'Address of Principal Place of Business in India',
          type: 'textarea',
          required: true,
          placeholder: 'Full street address, city, state, PIN code',
        },
        {
          key: 'authorisedRepName',
          label: 'Name of Person(s) Resident in India Authorised to Accept Service',
          type: 'text',
          required: true,
          placeholder: 'Full legal name of authorised Indian resident',
        },
        {
          key: 'authorisedRepPan',
          label: 'PAN / DIN of Authorised Representative',
          type: 'text',
          required: true,
          placeholder: 'e.g. DEMOC123A',
        },
        {
          key: 'rbiApprovalRef',
          label: 'RBI / FEMA Approval Reference (or Declaration if Not Required)',
          type: 'text',
          required: true,
          placeholder: 'RBI approval letter no. & date',
        },
        {
          key: 'noDisqualificationDeclaration',
          label: 'Confirm no director or authorised representative is convicted/debarred (Sec. 380(1)(e))',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'fc1-charter',
      label: 'Certified Copy of Charter / Statute / MOA & AOA (with English translation)',
      description: 'Apostilled/consularised copy of constitutional document under Rule 3(3).',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Apostilled Charter & English Translation',
    },
    {
      id: 'fc1-directors',
      label: 'List of Directors and Secretary of the Foreign Company',
      description: 'Full particulars including nationality, address, and other directorships.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Board & Secretary Register Extract',
    },
    {
      id: 'fc1-poa',
      label: 'Power of Attorney / Board Resolution in favour of Indian Authorised Rep',
      description: 'Authorising acceptance of notices and processes served in India.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'PoA / Resolution Appointing Authorised Rep',
    },
    {
      id: 'fc1-rbi',
      label: 'Copy of RBI Approval / Sectoral Clearance',
      description: 'Approval from RBI under FEMA for Branch/Liaison/Project Office where applicable.',
      required: false,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'RBI FEMA Approval Letter',
    },
  ],
  validators: [
    {
      id: 'fc1-decl',
      description: 'Declaration under Sec. 380(1)(e) regarding non-conviction/debarment is mandatory.',
      severity: 'error',
      check: (v) =>
        v.noDisqualificationDeclaration
          ? null
          : {
              ruleId: 'fc1-decl',
              severity: 'error',
              fieldKey: 'noDisqualificationDeclaration',
              message: 'Confirm the non-conviction / non-debarment declaration under Sec. 380(1)(e).',
            },
    },
    {
      id: 'fc1-charter-att',
      description: 'Apostilled charter/constitutional document must be attached.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('fc1-charter')
          ? null
          : {
              ruleId: 'fc1-charter-att',
              severity: 'error',
              message: 'Attach certified copy of Charter/MOA/AOA (with English translation if non-English).',
            },
    },
    {
      id: 'fc1-rbi-warn',
      description: 'Physical office types generally require RBI FEMA approval attachment.',
      severity: 'warning',
      check: (v, att) =>
        v.businessPresenceType !== 'electronic' && !att.includes('fc1-rbi')
          ? {
              ruleId: 'fc1-rbi-warn',
              severity: 'warning',
              message: 'Branch/Liaison/Project offices normally require RBI FEMA approval — attach if applicable.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'fc-1',
    code: 'FC-1',
    legalBasis: 'Section 380(1) of the Companies Act, 2013 read with Rule 3(3) of the Companies (Registration of Foreign Companies) Rules, 2014.',
    whenRequired: 'Filed by every foreign company (Sec. 2(42)) establishing a place of business in India — physical or via electronic mode.',
    dueDate: 'Within 30 days of establishment of the place of business in India.',
    feesNote: FC_VERIFY,
    attachments: [
      'Certified & apostilled Charter / MOA / AOA (English translation if applicable)',
      'List of Directors and Secretary',
      'Power of Attorney / Resolution for Indian authorised representative',
      'RBI / sectoral approval letter (where required)',
      'Declaration of non-conviction / non-debarment (Sec. 380(1)(e))',
    ],
    steps: [
      'Verify apostille/consularisation of foreign charter and directors list.',
      'Confirm ROC Delhi jurisdiction (all FC forms are filed with Registrar, New Delhi).',
      'Enter foreign incorporation details, Indian principal place of business, and authorised resident representative.',
      'Attach certified English translations, PoA, and RBI approval (if physical office).',
      'Affix DSC of authorised representative and submit to obtain FCRN.',
    ],
    errors: [
      { error: 'Charter not apostilled or translated', cause: 'Submitted uncertified foreign-language document.', fix: 'Apostille/consularise in home country and attach certified English translation.' },
      { error: 'Filing with State ROC instead of Delhi ROC', cause: 'Selected local state office.', fix: 'Route all FC-series forms centrally to Registrar of Companies, New Delhi.' },
    ],
    examAngle: 'CA Inter/Final tests Sec. 2(42) definition (electronic mode counts!), 30-day FC-1 deadline, and Sec. 393 (failure to register bars suing but does not invalidate contracts against the company).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: FC_VERIFY,
  }),
  computeFee: makeVerifyFee(FC_VERIFY),
  filingPurpose: (v) => `Foreign company registration (Sec. 380(1)) for ${String(v.foreignCompanyName || 'entity')}`,
};

export const fc2Schema: FormSchema = {
  formId: 'fc-2',
  formCode: 'FC-2',
  title: 'Return of Alteration in Documents of Foreign Company',
  category: 'Foreign Companies',
  section: 'Sec. 380(3)',
  rulesRef: 'Rule 3(4), Companies (Registration of Foreign Companies) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: FC_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'ch-fc-380',
  clearsFlagTypes: ['fc_alteration_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of alteration in charter, directors, address, or authorised rep',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Alteration',
    dateFieldKey: 'alterationDate',
    note: 'Sec. 380(3) requires filing Form FC-2 with ROC Delhi within 30 days of any change in particulars originally delivered in FC-1.',
  }),
  sections: [
    {
      id: 'fc2-core',
      title: 'Part A — FCRN & Alteration Particulars',
      fields: [
        {
          key: 'fcrn',
          label: 'Foreign Company Registration Number (FCRN)',
          type: 'text',
          required: true,
          placeholder: 'e.g. F06123',
        },
        {
          key: 'alterationCategory',
          label: 'Type of Alteration',
          type: 'dropdown',
          required: true,
          defaultValue: 'directors',
          options: [
            { value: 'charter', label: 'Charter / Statute / MOA / AOA' },
            { value: 'registered_office', label: 'Registered / Principal Office outside India' },
            { value: 'directors', label: 'Directors or Secretary' },
            { value: 'authorised_rep', label: 'Authorised Representative in India' },
            { value: 'indian_office', label: 'Principal Place of Business in India' },
          ],
        },
        {
          key: 'alterationDate',
          label: 'Date of Alteration',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (Alteration + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.alterationDate || l.referenceDate), 30),
        },
        {
          key: 'alterationSummary',
          label: 'Summary of Alteration',
          type: 'textarea',
          required: true,
          placeholder: 'Describe old vs new particulars concisely',
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'fc2-instrument',
      label: 'Certified Copy of Altered Document / Resolution',
      description: 'Apostilled/notarised copy evidencing the alteration (with English translation if applicable).',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Certified Alteration Instrument / Board Extract',
    },
  ],
  validators: [
    {
      id: 'fc2-fcrn',
      description: 'FCRN should follow the Fxxxxx format.',
      severity: 'warning',
      check: (v) =>
        /^F\d{5}$/i.test(String(v.fcrn || '').trim())
          ? null
          : {
              ruleId: 'fc2-fcrn',
              severity: 'warning',
              fieldKey: 'fcrn',
              message: 'FCRN normally starts with "F" followed by 5 digits (e.g. F06123).',
            },
    },
    {
      id: 'fc2-att',
      description: 'Supporting certified alteration document is required.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('fc2-instrument')
          ? null
          : {
              ruleId: 'fc2-att',
              severity: 'error',
              message: 'Attach certified copy of the altered charter/resolution evidencing the change.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'fc-2',
    code: 'FC-2',
    legalBasis: 'Section 380(3) of the Companies Act, 2013 read with Rule 3(4) of the Companies (Registration of Foreign Companies) Rules, 2014.',
    whenRequired: 'Whenever any alteration occurs in charter, directors/secretary, foreign registered office, Indian principal place of business, or Indian authorised representative.',
    dueDate: 'Within 30 days of the alteration.',
    feesNote: FC_VERIFY,
    attachments: ['Certified copy of altered document / Board resolution (with English translation if needed)', 'Revised list of directors or authorised rep PoA (if changed)'],
    steps: [
      'Enter FCRN to prefill registered foreign company particulars.',
      'Select exact category(ies) of alteration and enter effective date.',
      'Provide altered details and attach certified/apostilled supporting evidence.',
      'Affix DSC of authorised Indian representative and file with ROC New Delhi.',
    ],
    errors: [
      { error: 'Delayed filing past 30 days', cause: 'Waited until annual FC-3/FC-4 cycle to report change.', fix: 'File FC-2 event-wise within 30 days of each alteration.' },
    ],
    examAngle: 'Remember Sec. 380(3) uses a strict 30-day window for alterations — distinct from FC-3 (6 months) and FC-4 (60 days).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: FC_VERIFY,
  }),
  computeFee: makeVerifyFee(FC_VERIFY),
  filingPurpose: (v) => `Foreign company alteration (${String(v.alterationCategory || 'update')}) under Sec. 380(3)`,
};

export const fc3Schema: FormSchema = {
  formId: 'fc-3',
  formCode: 'FC-3',
  title: 'Annual Accounts & List of Places of Business of Foreign Company',
  category: 'Foreign Companies',
  section: 'Sec. 381(1)',
  rulesRef: 'Rules 4 & 5, Companies (Registration of Foreign Companies) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: FC_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'ch-fc-381',
  clearsFlagTypes: ['fc_accounts_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 6 months from close of financial year (extendable by up to 3 months by Registrar)',
    daysFromEvent: 183,
    source: 'ACT',
    eventLabel: 'Close of Financial Year',
    dateFieldKey: 'fyEndDate',
    condonationDays: 90,
    condonationNote: 'Registrar may extend the 6-month filing window by a period not exceeding 3 months on application (Sec. 381(1) proviso).',
  }),
  sections: [
    {
      id: 'fc3-core',
      title: 'Part A — Financial Year & Audit Particulars',
      fields: [
        { key: 'fcrn', label: 'FCRN', type: 'text', required: true, placeholder: 'e.g. F06123' },
        { key: 'fyEndDate', label: 'Financial Year End Date', type: 'date', required: true, defaultValue: '2026-03-31' },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (FY End + ~6 months)',
          type: 'computed',
          readOnly: true,
          compute: (v) => addDaysIso(String(v.fyEndDate || '2026-03-31'), 183),
        },
        { key: 'indianPlacesCount', label: 'Number of Places of Business in India', type: 'number', required: true, min: 1, defaultValue: 1 },
        { key: 'indianTurnover', label: 'Indian Business Revenue (INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
        { key: 'auditorMembershipNo', label: 'Indian Practising CA Membership No. (Rule 5)', type: 'text', required: true, placeholder: '6-digit ICAI number' },
        { key: 'relatedPartyStmt', label: 'Includes Related Party & Fund Transfer Statements (Rule 4)', type: 'checkbox', required: true, defaultValue: false },
      ],
    },
  ],
  attachments: [
    {
      id: 'fc3-fs-india',
      label: 'Audited Balance Sheet & P&L of Indian Business Operations',
      description: 'Prepared under Schedule III and audited by a practising Chartered Accountant in India (Rule 5).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Audited Indian Operations Financial Statements',
    },
    {
      id: 'fc3-fs-global',
      label: 'Latest Consolidated/Global Financial Statements (English translation)',
      description: 'As required by the parent country law under Sec. 381(1)(a).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Global Parent Financial Statements',
    },
    {
      id: 'fc3-places',
      label: 'List of All Places of Business in India (as on Balance Sheet Date)',
      description: 'Under Sec. 381(3) — exact addresses of all branches/offices.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Schedule of Indian Places of Business',
    },
  ],
  validators: [
    {
      id: 'fc3-rpt',
      description: 'Rule 4 requires statement of related party transactions, repatriation, and fund transfers.',
      severity: 'error',
      check: (v) =>
        v.relatedPartyStmt
          ? null
          : {
              ruleId: 'fc3-rpt',
              severity: 'error',
              fieldKey: 'relatedPartyStmt',
              message: 'Confirm inclusion of Rule 4 RPT, repatriation, and transfer of funds statements.',
            },
    },
    {
      id: 'fc3-att',
      description: 'Indian audited FS, global FS, and places of business schedule are mandatory.',
      severity: 'error',
      check: (_v, att) => {
        const missing = ['fc3-fs-india', 'fc3-fs-global', 'fc3-places'].filter((id) => !att.includes(id));
        return missing.length
          ? { ruleId: 'fc3-att', severity: 'error', message: `Missing mandatory FC-3 attachment(s): ${missing.join(', ')}.` }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'fc-3',
    code: 'FC-3',
    legalBasis: 'Section 381(1) & (3) of the Companies Act, 2013 read with Rules 4 & 5 of the Companies (Registration of Foreign Companies) Rules, 2014.',
    whenRequired: 'Annually by every foreign company having a place of business in India.',
    dueDate: 'Within 6 months from the close of the financial year (extendable up to 3 additional months by Registrar).',
    feesNote: FC_VERIFY,
    attachments: [
      'Audited Indian business Balance Sheet & P&L (Schedule III)',
      'Global financial statements (with English translation if non-English)',
      'List of all Indian places of business (Sec. 381(3))',
      'Statement of RPTs, repatriation of profits, and transfer of funds (Rule 4)',
    ],
    steps: [
      'Reconcile Indian branch/liaison accounts and complete audit by a practising Indian CA.',
      'Obtain global financial statements and certified English translation if needed.',
      'Compile full list of Indian places of business as of balance sheet date.',
      'Attach Rule 4 statements, affix DSC of authorised representative, and file FC-3 with ROC Delhi.',
    ],
    errors: [
      { error: 'Missing Indian CA audit report', cause: 'Attached only home-country audit report.', fix: 'Ensure Indian business operations are separately audited by an Indian practising CA (Rule 5).' },
    ],
    examAngle: 'Distinguish FC-3 (6 months + up to 3 months extension — accounts & places list) from FC-4 (60 days — annual return).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: FC_VERIFY,
  }),
  computeFee: makeVerifyFee(FC_VERIFY),
  filingPurpose: (v) => `Foreign company annual accounts FC-3 for FY ending ${String(v.fyEndDate || '')}`,
};

export const fc4Schema: FormSchema = {
  formId: 'fc-4',
  formCode: 'FC-4',
  title: 'Annual Return of a Foreign Company',
  category: 'Foreign Companies',
  section: 'Sec. 384(2)',
  rulesRef: 'Rule 7, Companies (Registration of Foreign Companies) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: FC_VERIFY,
  version: 'v3',
  defaultLinkedAssignment: 'ch-fc-384',
  clearsFlagTypes: ['fc_annual_return_pending'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 60 days from the last day of the financial year',
    daysFromEvent: 60,
    source: 'RULE',
    eventLabel: 'Close of Financial Year',
    dateFieldKey: 'fyEndDate',
    note: 'Rule 7 mandates filing Form FC-4 within 60 days of the last day of the financial year — note this is earlier than FC-3 (6 months).',
  }),
  sections: [
    {
      id: 'fc4-core',
      title: 'Part A — Annual Return Summary',
      fields: [
        { key: 'fcrn', label: 'FCRN', type: 'text', required: true, placeholder: 'e.g. F06123' },
        { key: 'fyEndDate', label: 'Financial Year End Date', type: 'date', required: true, defaultValue: '2026-03-31' },
        {
          key: 'dueDateComputed',
          label: 'Statutory Due Date (FY End + 60 days)',
          type: 'computed',
          readOnly: true,
          compute: (v) => addDaysIso(String(v.fyEndDate || '2026-03-31'), 60),
        },
        { key: 'shareholdingSummary', label: 'Principal Shareholders / Parent Ownership (%)', type: 'text', required: true, placeholder: 'e.g. 100% held by Singapore Parent' },
        { key: 'directorsCount', label: 'Total Directors / KMP as at FY End', type: 'number', required: true, min: 1, defaultValue: 2 },
        { key: 'indianShareholdersPct', label: 'Percentage of Paid-up Capital Held by Indian Citizens/Bodies Corporate (%)', type: 'number', required: true, min: 0, max: 100, defaultValue: 0 },
      ],
    },
  ],
  attachments: [
    {
      id: 'fc4-directors',
      label: 'Details of Directors, KMP & Remuneration',
      description: 'Updated particulars matching FC-1/FC-2 filings.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Directors & KMP Summary Schedule',
    },
    {
      id: 'fc4-members',
      label: 'Shareholding / Membership Structure Summary',
      description: 'Includes Indian citizen / corporate holding check for Sec. 379 applicability.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Global Shareholding Pattern Extract',
    },
  ],
  validators: [
    {
      id: 'fc4-sec379',
      description: 'Highlight Sec. 379 threshold when ≥ 50% of paid-up capital is held by Indian residents/entities.',
      severity: 'warning',
      check: (v) =>
        Number(v.indianShareholdersPct || 0) >= 50
          ? {
              ruleId: 'fc4-sec379',
              severity: 'warning',
              fieldKey: 'indianShareholdersPct',
              message: '≥50% Indian holding triggers Sec. 379(2) — Indian business must also comply with specified domestic company provisions.',
            }
          : null,
    },
    {
      id: 'fc4-att',
      description: 'Directors and shareholding attachments are mandatory.',
      severity: 'error',
      check: (_v, att) =>
        att.includes('fc4-directors') && att.includes('fc4-members')
          ? null
          : { ruleId: 'fc4-att', severity: 'error', message: 'Attach both Directors/KMP schedule and Shareholding summary.' },
    },
  ],
  guide: makeGuide({
    formId: 'fc-4',
    code: 'FC-4',
    legalBasis: 'Section 384(2) of the Companies Act, 2013 read with Rule 7 of the Companies (Registration of Foreign Companies) Rules, 2014.',
    whenRequired: 'Filed annually by every foreign company registered in India.',
    dueDate: 'Within 60 days from the last day of the financial year.',
    feesNote: FC_VERIFY,
    attachments: ['Particulars of directors/KMP and remuneration', 'Shareholding pattern (noting ≥50% Indian holding for Sec. 379)', 'Details of holding/subsidiary/associate entities'],
    steps: [
      'Enter FCRN and FY end date (auto-calculates 60-day due date).',
      'Report total directors, shareholding pattern, and % held by Indian citizens/companies.',
      'Reconcile particulars with FC-1 / FC-2 filings.',
      'Affix DSC of authorised representative and submit to ROC New Delhi.',
    ],
    errors: [
      { error: 'Applying MGT-7 AGM + 60-day rule to FC-4', cause: 'Confusing domestic company MGT-7 with FC-4.', fix: 'Count 60 days from the last day of the financial year, not from the AGM date.' },
    ],
    examAngle: 'Classic exam contrast: FC-4 is due 60 days from FY-end (even before FC-3 is due!), and ≥50% Indian holding triggers Sec. 379(2) deemed Indian company compliance.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: FC_VERIFY,
  }),
  computeFee: makeVerifyFee(FC_VERIFY),
  filingPurpose: (v) => `Foreign company annual return FC-4 for FY ending ${String(v.fyEndDate || '')}`,
};
