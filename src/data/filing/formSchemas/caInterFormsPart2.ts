import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  llpEntityDetails,
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const MCA_VERIFY =
  'VERIFY — Statutory and additional late fees depend on authorised capital slab and period of delay under Companies (Registration Offices and Fees) Rules, 2014.';
const LLP_VERIFY =
  'VERIFY — LLP V3 filing fee depends on contribution slab; late filing attracts ₹100/day without ceiling where applicable.';

export const dpt1Schema: FormSchema = {
  formId: 'dpt-1',
  formCode: 'DPT-1',
  title: 'Circular or Advertisement Inviting Deposits',
  category: 'Deposits',
  section: 'Sec. 73(2) & Sec. 76',
  rulesRef: 'Rule 4, Companies (Acceptance of Deposits) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Circular (members) / Advertisement (public by eligible company) filed with ROC at least 30 days BEFORE issue.',
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-3.1',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed with ROC at least 30 days BEFORE issuing circular/advertisement (valid up to 6 months from FY close or AGM).',
    daysFromEvent: -30,
    source: 'RULE',
    eventLabel: 'Proposed Issue Date of Circular / Advertisement',
    dateFieldKey: 'proposedIssueDate',
  }),
  sections: [
    {
      id: 'dpt1-core',
      title: 'Part A — Deposit Circular / Advertisement Details',
      fields: [
        {
          key: 'inviteScope',
          label: 'Target Invitees',
          type: 'dropdown',
          required: true,
          defaultValue: 'members',
          options: [
            { value: 'members', label: 'Members only — Circular (Sec. 73(2))' },
            { value: 'public', label: 'Public — Eligible Company Advertisement (Sec. 76)' },
          ],
        },
        { key: 'proposedIssueDate', label: 'Proposed Date of Issue', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'depositAmountProposedInr', label: 'Aggregate Deposits Proposed (INR)', type: 'amount', required: true, min: 1, defaultValue: 5000000 },
        { key: 'creditRating', label: 'Credit Rating Obtained (Mandatory for Sec. 76)', type: 'text', required: false, placeholder: 'e.g. CRISIL A-' },
        { key: 'drrPercent', label: 'Deposit Repayment Reserve (≥20% by 30 Apr)', type: 'number', required: true, min: 20, max: 100, defaultValue: 20 },
        { key: 'noDefaultHistory', label: 'No subsisting default in repayment of deposits/interest?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'dpt1-circular',
      label: 'Signed Circular / Advertisement Text (Form DPT-1)',
      description: 'Signed by majority of directors present at Board meeting.',
      required: true,
      ledgerSource: 'deposits',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'DPT1_Deposit_Circular.pdf',
    },
  ],
  validators: [
    {
      id: 'dpt1-default',
      description: 'Company must not have any subsisting deposit default.',
      severity: 'error',
      check: (v) =>
        v.noDefaultHistory
          ? null
          : { ruleId: 'dpt1-default', severity: 'error', fieldKey: 'noDefaultHistory', message: 'Sec. 73(2)(e): Company cannot invite deposits if any prior deposit/interest default remains uncured (5-year cooling period).' },
    },
  ],
  guide: makeGuide({
    formId: 'dpt-1',
    code: 'DPT-1',
    legalBasis: 'Sec. 73(2) & Sec. 76 read with Rule 4, Companies (Acceptance of Deposits) Rules, 2014.',
    whenRequired: 'Before issuing a circular to members or advertisement to the public inviting deposits.',
    dueDate: 'Delivered to ROC at least 30 days prior to issue date.',
    feesNote: MCA_VERIFY,
    attachments: ['Signed Form DPT-1 circular', 'Credit rating letter (if public)', 'Board/GM resolution'],
    steps: [
      'Confirm eligible company caps (10% members / 25% public; 35% non-eligible members unless exempted private co.).',
      'Pass GM resolution, obtain credit rating (public), and verify 20% DRR requirement.',
      'File Form DPT-1 with ROC at least 30 days before issuing circular/advertisement.',
    ],
    errors: [
      { error: 'Issuing circular before 30-day ROC waiting period', cause: 'Ignoring Rule 4(2).', fix: 'Deliver DPT-1 to ROC ≥30 days before issue.' },
    ],
    examAngle: 'DPT-1 is valid for 6 months from FY close or AGM date (whichever earlier); 30-day pre-issue filing with ROC.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Deposit circular/advertisement (DPT-1) — ₹${Number(v.depositAmountProposedInr || 0).toLocaleString('en-IN')}`,
};

export const chg6Schema: FormSchema = {
  formId: 'chg-6',
  formCode: 'CHG-6',
  title: 'Notice of Appointment or Cessation of Receiver or Manager',
  category: 'Charges',
  section: 'Sec. 84',
  rulesRef: 'Rule 9, Companies (Registration of Charges) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Person obtaining order for / appointing receiver or manager notifies ROC and company within 30 days via Form CHG-6.',
  version: 'V3.1',
  defaultLinkedAssignment: 'sec-84',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from the date of order or appointment/cessation of receiver or manager.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Order / Appointment / Cessation',
    dateFieldKey: 'eventDate',
  }),
  sections: [
    {
      id: 'chg6-core',
      title: 'Part A — Receiver / Manager Notice Particulars',
      fields: [
        {
          key: 'noticeType',
          label: 'Nature of Notice',
          type: 'dropdown',
          required: true,
          defaultValue: 'appointment',
          options: [
            { value: 'appointment', label: 'Appointment of Receiver / Manager' },
            { value: 'cessation', label: 'Cessation of Receiver / Manager' },
          ],
        },
        { key: 'receiverName', label: 'Name of Receiver / Manager', type: 'text', required: true, placeholder: 'Full name' },
        { key: 'eventDate', label: 'Date of Order / Appointment / Cessation', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'chargeId', label: 'Related Charge ID (SRN / CHG Number)', type: 'text', required: true, placeholder: 'e.g. DEMOCHG123456' },
        { key: 'companyAlsoNotified', label: 'Notice also served on the Company?', type: 'checkbox', required: true, defaultValue: true },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (Event + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.eventDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'chg6-order',
      label: 'Court / Tribunal Order or Appointment Instrument',
      description: 'Copy of order or debenture-trust deed appointing receiver/manager.',
      required: true,
      ledgerSource: 'charges',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CHG6_Receiver_Order.pdf',
    },
  ],
  validators: [
    {
      id: 'chg6-notice',
      description: 'Sec. 84(1) mandates serving notice on both ROC and company.',
      severity: 'error',
      check: (v) =>
        v.companyAlsoNotified
          ? null
          : { ruleId: 'chg6-notice', severity: 'error', fieldKey: 'companyAlsoNotified', message: 'Sec. 84(1) requires giving notice to BOTH the Registrar (CHG-6) and the company within 30 days.' },
    },
  ],
  guide: makeGuide({
    formId: 'chg-6',
    code: 'CHG-6',
    legalBasis: 'Sec. 84 read with Rule 9, Companies (Registration of Charges) Rules, 2014.',
    whenRequired: 'Whenever a person obtains an order for appointment of (or appoints) a receiver/manager of a company’s property under a charge, or on cessation.',
    dueDate: 'Within 30 days of passing of order or making appointment/cessation.',
    feesNote: MCA_VERIFY,
    attachments: ['Court/NCLT order or deed of appointment', 'Charge ID reference'],
    steps: [
      'Record charge ID and copy of appointing order/instrument.',
      'Serve written notice on the company and file Form CHG-6 with ROC within 30 days.',
      'ROC registers notice and issues acknowledgement.',
    ],
    errors: [
      { error: 'Missing notice on cessation', cause: 'Assuming CHG-6 applies only on appointment.', fix: 'File CHG-6 on BOTH appointment AND cessation within 30 days.' },
    ],
    examAngle: 'Notice period under Sec. 84 is 30 days (both appointment and cessation); penalty u/s 86 applies on default.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Receiver/Manager notice (CHG-6) — ${String(v.receiverName || 'Receiver')}`,
};

export const iepf1Schema: FormSchema = {
  formId: 'iepf-1',
  formCode: 'IEPF-1',
  title: 'Statement of Amounts Credited to Investor Education & Protection Fund',
  category: 'Annual',
  section: 'Sec. 125',
  rulesRef: 'Rule 5(1), IEPF Authority (Accounting, Audit, Transfer & Refund) Rules, 2016',
  effectiveFrom: '2016-09-07',
  status: 'VERIFIED',
  verifyNote: 'Filed within 30 days of amounts becoming due to be credited to IEPF (after 7 years in Unpaid Dividend Account / matured deposits/debentures).',
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of amount becoming due to be credited to IEPF (after 7 years).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date Amount Became Due to IEPF',
    dateFieldKey: 'dueTriggerDate',
  }),
  sections: [
    {
      id: 'iepf1-core',
      title: 'Part A — IEPF Credit Particulars (Sec. 125(2))',
      fields: [
        {
          key: 'amountType',
          label: 'Category of Amount Credited',
          type: 'dropdown',
          required: true,
          defaultValue: 'unpaid_dividend',
          options: [
            { value: 'unpaid_dividend', label: 'Unpaid / Unclaimed Dividend (7 yrs complete)' },
            { value: 'matured_deposit', label: 'Matured Deposits with interest (7 yrs)' },
            { value: 'matured_debenture', label: 'Matured Debentures with interest (7 yrs)' },
            { value: 'app_money', label: 'Application money due for refund (7 yrs)' },
          ],
        },
        { key: 'dueTriggerDate', label: 'Date Amount Became Due to IEPF', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'amountCreditedInr', label: 'Total Amount Transferred (INR)', type: 'amount', required: true, min: 1, defaultValue: 100000 },
        { key: 'bharatkoshSrn', label: 'Bharatkosh Challan / SRN Number', type: 'text', required: true, placeholder: 'Enter SRN / receipt reference' },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (Trigger + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.dueTriggerDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf1-challan',
      label: 'IEPF Payment Challan & Investor-Wise Excel/PDF',
      description: 'Proof of online credit to IEPF via MCA/Bharatkosh.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF1_Transfer_Challan.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf1-srn',
      description: 'Payment challan/SRN is required before submitting IEPF-1.',
      severity: 'error',
      check: (v) =>
        String(v.bharatkoshSrn || '').trim().length >= 4
          ? null
          : { ruleId: 'iepf1-srn', severity: 'error', fieldKey: 'bharatkoshSrn', message: 'Enter valid Bharatkosh challan / payment SRN confirming credit to IEPF.' },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-1',
    code: 'IEPF-1',
    legalBasis: 'Sec. 124(5) & Sec. 125(2) read with Rule 5(1), IEPF Rules, 2016.',
    whenRequired: 'Whenever unclaimed dividends, matured deposits, debentures, or refund monies complete 7 years and are transferred to IEPF.',
    dueDate: 'Within 30 days of amounts becoming due to be credited to IEPF.',
    feesNote: 'VERIFY — No late fee replaces Sec. 124(7) penalty (verify MCA IEPF Rules).',
    attachments: ['Online payment challan', 'Investor-wise statement of amounts credited'],
    steps: [
      'Confirm 7 consecutive years have elapsed from date of transfer to Unpaid Dividend Account.',
      'Transfer amount electronically to IEPF via MCA/Bharatkosh.',
      'File Form IEPF-1 within 30 days attaching investor-wise particulars.',
    ],
    errors: [
      { error: 'Forgetting corresponding share transfer (IEPF-4)', cause: 'Only cash moved to IEPF.', fix: 'If dividend stayed unpaid for 7 consecutive years, also transfer underlying shares u/s 124(6).' },
    ],
    examAngle: '30d payout → 7d transfer to Unpaid A/c → 7 yrs → transfer cash (IEPF-1, 30d) + shares (Sec. 124(6)).',
    effectiveFrom: '2016-09-07',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `IEPF transfer statement — ₹${Number(v.amountCreditedInr || 0).toLocaleString('en-IN')}`,
};

export const iepf2Schema: FormSchema = {
  formId: 'iepf-2',
  formCode: 'IEPF-2',
  title: 'Statement of Unclaimed and Unpaid Amounts',
  category: 'Annual',
  section: 'Sec. 124(2)',
  rulesRef: 'Rule 5(8), IEPF Authority (Accounting, Audit, Transfer & Refund) Rules, 2016',
  effectiveFrom: '2016-09-07',
  status: 'VERIFIED',
  verifyNote: 'Annual statement of unclaimed dividends/deposits/debentures due to be transferred later, filed within 60 days after AGM.',
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 60 days after holding the AGM (or last date AGM should have been held).',
    daysFromEvent: 60,
    source: 'RULE',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'iepf2-core',
      title: 'Part A — Annual Unclaimed & Unpaid Summary',
      fields: [
        { key: 'agmDate', label: 'Date of AGM', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'nodalOfficerName', label: 'Name of Appointed Nodal Officer', type: 'text', required: true, placeholder: 'CS / Director designated as Nodal Officer' },
        { key: 'unclaimedDividendInr', label: 'Total Unclaimed Dividend Balance (INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
        { key: 'websitePublished', label: 'Investor-wise unpaid dividend list published on website (≤90d)?', type: 'checkbox', required: true, defaultValue: true },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (AGM + 60 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 60),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf2-statement',
      label: 'Statement of Unclaimed & Unpaid Amounts (Excel/PDF)',
      description: 'Year-wise details of unpaid dividends, deposits, debentures, and nodal officer contact.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF2_Unclaimed_Statement.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf2-web',
      description: 'Sec. 124(2) mandates publishing unpaid dividend list on website within 90 days.',
      severity: 'warning',
      check: (v) =>
        v.websitePublished
          ? null
          : { ruleId: 'iepf2-web', severity: 'warning', fieldKey: 'websitePublished', message: 'Sec. 124(2): Publish unpaid dividend details on the company website within 90 days of transfer to the Unpaid Dividend Account.' },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-2',
    code: 'IEPF-2',
    legalBasis: 'Sec. 124(2) read with Rule 5(8), IEPF Rules, 2016.',
    whenRequired: 'Annually by every company holding any unclaimed or unpaid dividends, matured deposits, or debentures.',
    dueDate: 'Within 60 days after holding the AGM (or last date AGM should have been held).',
    feesNote: MCA_VERIFY,
    attachments: ['Investor-wise unclaimed amounts file', 'Nodal Officer appointment details'],
    steps: [
      'Publish unpaid dividend statement on website within 90 days of Unpaid Dividend A/c transfer.',
      'Reconcile bank balances with unclaimed investor ledger as on AGM date.',
      'File Form IEPF-2 within 60 days of AGM on MCA V3.',
    ],
    errors: [
      { error: 'Confusing IEPF-2 with IEPF-1', cause: 'Similar form names.', fix: 'IEPF-2 = annual statement of PENDING unclaimed balances; IEPF-1 = actual 7-year transfer.' },
    ],
    examAngle: 'Distinguish IEPF-2 (annual unclaimed list, 60d after AGM) vs IEPF-1 (credited after 7 years, 30d).',
    effectiveFrom: '2016-09-07',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Unclaimed amounts statement (IEPF-2) — ₹${Number(v.unclaimedDividendInr || 0).toLocaleString('en-IN')}`,
};

export const mgt8Schema: FormSchema = {
  formId: 'mgt-8',
  formCode: 'MGT-8',
  title: 'Certificate by Practicing Company Secretary on Annual Return',
  category: 'Meetings',
  section: 'Sec. 92(2)',
  rulesRef: 'Rule 11(2), Companies (Management & Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Required for listed companies and companies with paid-up capital ≥ ₹10 Cr OR turnover ≥ ₹50 Cr; attached with Form MGT-7.',
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-4.1',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Attached to Form MGT-7 — due within 60 days from AGM date.',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'mgt8-core',
      title: 'Part A — PCS Certification Trigger & Scope',
      fields: [
        { key: 'agmDate', label: 'Date of AGM', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'paidUpCapitalInr', label: 'Paid-Up Share Capital (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.constitution.paidUpCapital },
        { key: 'turnoverInr', label: 'Annual Turnover (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.financials.pnl.revenue },
        { key: 'pcsName', label: 'Certifying Practising CS Name', type: 'text', required: true, placeholder: 'CS Full Name' },
        { key: 'pcsMembershipNo', label: 'ICSI COP / Membership Number', type: 'text', required: true, placeholder: 'e.g. FCS 12345 / CP DEMOCOP123456' },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (AGM + 60 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 60),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'mgt8-cert',
      label: 'Signed Form MGT-8 PCS Certificate',
      description: 'Confirms annual return states facts correctly and complies with Companies Act provisions.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'MGT8_PCS_Certificate.pdf',
    },
  ],
  validators: [
    {
      id: 'mgt8-cop',
      description: 'Practising CS COP/membership number is required.',
      severity: 'error',
      check: (v) =>
        String(v.pcsMembershipNo || '').trim().length >= 3
          ? null
          : { ruleId: 'mgt8-cop', severity: 'error', fieldKey: 'pcsMembershipNo', message: 'Enter valid ICSI membership / Certificate of Practice number of the certifying PCS.' },
    },
  ],
  guide: makeGuide({
    formId: 'mgt-8',
    code: 'MGT-8',
    legalBasis: 'Sec. 92(2) read with Rule 11(2), Companies (Management & Administration) Rules, 2014.',
    whenRequired: 'By every listed company, and every other company having paid-up share capital ≥ ₹10 Cr OR turnover ≥ ₹50 Cr.',
    dueDate: 'Attached to Form MGT-7 within 60 days of AGM.',
    feesNote: 'VERIFY — Filed as mandatory attachment to Form MGT-7 (no separate ROC fee).',
    attachments: ['Signed PCS Certificate in Form MGT-8'],
    steps: [
      'Verify applicability trigger: listed OR paid-up capital ≥ ₹10 Cr OR turnover ≥ ₹50 Cr.',
      'PCS conducts secretarial compliance audit of registers, filings, meetings, and capital changes.',
      'Attach signed MGT-8 certificate to Form MGT-7 within 60 days of AGM.',
    ],
    errors: [
      { error: 'Confusing MGT-8 turnover cap (₹50 Cr) with Small Co. cap (₹100 Cr)', cause: 'Two different statutory limits.', fix: 'MGT-8 triggers at paid-up ≥ ₹10 Cr OR turnover ≥ ₹50 Cr (independent of Sec. 2(85)).' },
    ],
    examAngle: 'Classic exam trap: MGT-8 triggers for listed OR paid-up ≥ ₹10 Cr OR turnover ≥ ₹50 Cr (OR test, not AND).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('Filed as mandatory attachment to Form MGT-7 — verify MGT-7 fee slab.'),
  filingPurpose: (v) => `MGT-8 PCS Certificate — ${String(v.pcsName || 'PCS')}`,
};

export const cra2Schema: FormSchema = {
  formId: 'cra-2',
  formCode: 'CRA-2',
  title: 'Form of Intimation of Appointment of Cost Auditor',
  category: 'Annual',
  section: 'Sec. 148(3)',
  rulesRef: 'Rule 6(2), Companies (Cost Records & Audit) Rules, 2014',
  effectiveFrom: '2014-06-30',
  status: 'VERIFIED',
  verifyNote: 'Filed within 30 days of Board meeting appointing Cost Auditor OR 180 days from commencement of FY, whichever is EARLIER.',
  version: 'V3.1',
  defaultLinkedAssignment: 'ch9ch10-aa7-fraud',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Earlier of 30 days from Board meeting OR 180 days from start of financial year.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Board Meeting Appointing Cost Auditor',
    dateFieldKey: 'boardMeetingDate',
  }),
  sections: [
    {
      id: 'cra2-core',
      title: 'Part A — Cost Auditor Appointment Details',
      fields: [
        { key: 'fiscalYear', label: 'Financial Year', type: 'text', required: true, ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27' },
        { key: 'costAuditorName', label: 'Cost Auditor / Firm Name', type: 'text', required: true, placeholder: 'CMA Firm Name' },
        { key: 'icmaiFrn', label: 'ICMAI Registration / Membership No.', type: 'text', required: true, placeholder: 'e.g. 001234' },
        { key: 'boardMeetingDate', label: 'Date of Board Meeting', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'notStatutoryAuditor', label: 'Confirmed Cost Auditor is NOT the Statutory Auditor (Sec. 148(3) proviso)?', type: 'checkbox', required: true, defaultValue: true },
        {
          key: 'computedDue',
          label: 'Computed 30-Day Window from BM',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.boardMeetingDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'cra2-res',
      label: 'Board Resolution & Written Consent of Cost Auditor',
      description: 'Includes eligibility certificate and Audit Committee recommendation (if AC applies).',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CRA2_Cost_Auditor_Appointment.pdf',
    },
  ],
  validators: [
    {
      id: 'cra2-independence',
      description: 'Statutory auditor under Sec. 139 cannot be appointed as Cost Auditor.',
      severity: 'error',
      check: (v) =>
        v.notStatutoryAuditor
          ? null
          : { ruleId: 'cra2-independence', severity: 'error', fieldKey: 'notStatutoryAuditor', message: 'Sec. 148(3) proviso strictly bars the statutory auditor from being appointed as Cost Auditor.' },
    },
  ],
  guide: makeGuide({
    formId: 'cra-2',
    code: 'CRA-2',
    legalBasis: 'Sec. 148(3) read with Rule 6(2), Companies (Cost Records & Audit) Rules, 2014.',
    whenRequired: 'By companies subject to mandatory cost audit (Table A ≥ ₹50 Cr / ₹25 Cr product; Table B ≥ ₹100 Cr / ₹35 Cr product).',
    dueDate: 'Earlier of 30 days from Board meeting OR 180 days from start of financial year.',
    feesNote: MCA_VERIFY,
    attachments: ['Board resolution', 'Cost auditor written consent & eligibility'],
    steps: [
      'Appoint practising Cost Accountant within 180 days of FY start (recommended by Audit Committee if applicable).',
      'Verify independence (cannot be the statutory auditor).',
      'File Form CRA-2 within 30 days of BM or 180 days of FY start, whichever is earlier.',
    ],
    errors: [
      { error: 'Appointing statutory auditor as cost auditor', cause: 'Ignoring Sec. 148(3) proviso.', fix: 'Appoint an independent practising Cost Accountant.' },
    ],
    examAngle: 'CRA-2 = earlier of 30d from BM or 180d from FY start; CRA-1 = cost records; CRA-3 = cost audit report to Board; CRA-4 = filing with CG.',
    effectiveFrom: '2014-06-30',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Cost auditor appointment (CRA-2) — ${String(v.costAuditorName || 'CMA')}`,
};

export const cra4Schema: FormSchema = {
  formId: 'cra-4',
  formCode: 'CRA-4',
  title: 'Filing of Cost Audit Report with Central Government',
  category: 'Annual',
  section: 'Sec. 148(6)',
  rulesRef: 'Rule 6(6), Companies (Cost Records & Audit) Rules, 2014',
  effectiveFrom: '2014-06-30',
  status: 'VERIFIED',
  verifyNote: 'Cost auditor submits CRA-3 within 180 days of FY close; company files CRA-4 (XBRL) with Central Government within 30 days of receipt of CRA-3.',
  version: 'V3.1',
  defaultLinkedAssignment: 'ch9ch10-aa7-fraud',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from receipt of Cost Audit Report (CRA-3) from Cost Auditor.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of Receipt of CRA-3 from Cost Auditor',
    dateFieldKey: 'cra3ReceiptDate',
  }),
  sections: [
    {
      id: 'cra4-core',
      title: 'Part A — Cost Audit Report (XBRL) Submission',
      fields: [
        { key: 'fiscalYear', label: 'Financial Year', type: 'text', required: true, ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27' },
        { key: 'cra3ReceiptDate', label: 'Date CRA-3 Received from Cost Auditor', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'hasReservations', label: 'Any qualification / adverse remark in CRA-3?', type: 'dropdown', required: true, defaultValue: 'no', options: [
          { value: 'no', label: 'No — Unmodified report' },
          { value: 'yes', label: 'Yes — Board explanation attached' },
        ] },
        { key: 'xbrlValidated', label: 'Cost Audit Report converted & validated in XBRL?', type: 'checkbox', required: true, defaultValue: true },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (CRA-3 Receipt + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.cra3ReceiptDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'cra4-xbrl',
      label: 'Validated Cost Audit Report (CRA-3 XBRL Instance)',
      description: 'Attached with full Board explanations for any reservations/qualifications.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CRA4_Cost_Audit_XBRL.pdf',
    },
  ],
  validators: [
    {
      id: 'cra4-xbrl-check',
      description: 'CRA-4 requires XBRL validation.',
      severity: 'error',
      check: (v) =>
        v.xbrlValidated
          ? null
          : { ruleId: 'cra4-xbrl-check', severity: 'error', fieldKey: 'xbrlValidated', message: 'Validate the Cost Audit Report in XBRL format before filing Form CRA-4.' },
    },
  ],
  guide: makeGuide({
    formId: 'cra-4',
    code: 'CRA-4',
    legalBasis: 'Sec. 148(6) read with Rule 6(6), Companies (Cost Records & Audit) Rules, 2014.',
    whenRequired: 'Annually by every company required to get its cost records audited under Sec. 148.',
    dueDate: 'Within 30 days of receipt of Cost Audit Report (CRA-3) from Cost Auditor.',
    feesNote: MCA_VERIFY,
    attachments: ['XBRL Cost Audit Report (CRA-3)', 'Board reply on reservations/qualifications'],
    steps: [
      'Receive signed CRA-3 from Cost Auditor (within 180 days from FY close).',
      'Board approves explanations on every qualification or reservation.',
      'File Form CRA-4 (XBRL) with Central Government within 30 days of receipt.',
    ],
    errors: [
      { error: 'Counting 30 days from AGM instead of CRA-3 receipt', cause: 'Confusing CRA-4 with AOC-4.', fix: 'CRA-4 clock runs 30 days from receipt of CRA-3.' },
    ],
    examAngle: '180d from FY close (CRA-3 to Board) → 30d from receipt (CRA-4 to CG in XBRL).',
    effectiveFrom: '2014-06-30',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Cost Audit Report filing (CRA-4) — ${String(v.fiscalYear || 'FY')}`,
};

export const llpForm18Schema: FormSchema = {
  formId: 'llp-form-18',
  formCode: 'LLP Form 18',
  title: 'Application for Conversion of Private / Unlisted Public Co. into LLP',
  category: 'LLP',
  section: 'LLP Act Sec. 56 & 57',
  rulesRef: 'Rule 39 & 40, LLP Rules, 2009 (Third / Fourth Schedule)',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: 'Linked with FiLLiP. Requires no subsisting security interest (charges) and all shareholders becoming partners of the LLP.',
  version: 'v3',
  defaultLinkedAssignment: 'llp-conversion',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed linked with FiLLiP after RUN-LLP name reservation (within 3 months of reservation).',
    daysFromEvent: 90,
    source: 'RULE',
    eventLabel: 'Date of RUN-LLP Name Approval',
    dateFieldKey: 'runApprovalDate',
  }),
  sections: [
    {
      id: 'llp18-core',
      title: 'Part A — Company → LLP Conversion Eligibility',
      fields: [
        { key: 'companyCin', label: 'CIN of Converting Company', type: 'text', required: true, ledgerPrefill: (l) => l.identity.cin || '' },
        {
          key: 'companyClass',
          label: 'Type of Converting Company',
          type: 'dropdown',
          required: true,
          defaultValue: 'private',
          options: [
            { value: 'private', label: 'Private Company (Third Schedule)' },
            { value: 'unlisted_public', label: 'Unlisted Public Company (Fourth Schedule)' },
          ],
        },
        { key: 'runApprovalDate', label: 'Date of RUN-LLP Name Approval', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'noSecurityInterest', label: 'ZERO subsisting security interest on assets at application date?', type: 'checkbox', required: true, defaultValue: true },
        { key: 'allShareholdersPartners', label: 'All shareholders become ONLY partners of resulting LLP?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp18-statement',
      label: 'Statement of Shareholders & Audited Assets/Liabilities',
      description: 'Certified statements showing all shareholders as partners and no pending e-forms/charges.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'LLP18_Conversion_Statements.pdf',
    },
  ],
  validators: [
    {
      id: 'llp18-charge-bar',
      description: 'Third/Fourth Schedule prohibits conversion while any security interest subsists.',
      severity: 'error',
      check: (v) =>
        v.noSecurityInterest
          ? null
          : { ruleId: 'llp18-charge-bar', severity: 'error', fieldKey: 'noSecurityInterest', message: 'Satisfy all registered charges (CHG-4) before filing LLP Form 18 — zero subsisting security interest is mandatory.' },
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-18',
    code: 'LLP Form 18',
    legalBasis: 'LLP Act, 2008 Sec. 56 & 57 read with Third & Fourth Schedules and LLP Rules, 2009.',
    whenRequired: 'When a Private Company (Third Sch.) or Unlisted Public Company (Fourth Sch.) converts into an LLP.',
    dueDate: 'Filed linked with FiLLiP within 3 months of RUN-LLP approval.',
    feesNote: LLP_VERIFY,
    attachments: ['Statement of shareholders', 'Statement of assets/liabilities (≤15 days old)', 'Latest ITR acknowledgement'],
    steps: [
      'Confirm zero subsisting security interest (satisfy charges via CHG-4) and all up-to-date ROC filings.',
      'Obtain RUN-LLP name reservation and file FiLLiP + LLP Form 18 together.',
      'Obtain Certificate of Conversion (Form 19) and file LLP Form 3 within 30 days.',
    ],
    errors: [
      { error: 'Listed company attempting LLP conversion', cause: 'Ignoring Fourth Schedule.', fix: 'Only Private and Unlisted Public companies may convert into an LLP.' },
    ],
    examAngle: 'Two key Third/Fourth Schedule conditions: (1) NO security interest in assets subsisting, (2) ALL shareholders become ONLY partners.',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `Company → LLP conversion (Form 18) — ${String(v.companyCin || 'Company')}`,
};

export const llpForm24Schema: FormSchema = {
  formId: 'llp-form-24',
  formCode: 'LLP Form 24',
  title: 'Application to Registrar for Striking Off Name of LLP',
  category: 'LLP',
  section: 'LLP Act Sec. 75',
  rulesRef: 'Rule 37(1), LLP Rules, 2009',
  effectiveFrom: '2009-04-01',
  status: 'VERIFIED',
  verifyNote: 'Fast-track voluntary strike-off where LLP has ceased carrying on business for ≥1 year and holds zero assets/liabilities.',
  version: 'v3',
  defaultLinkedAssignment: 'llp-small',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: llpEntityDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Event-driven after ≥1 year of business inactivity & filing overdue Form 8/Form 11 up to cessation FY.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Statement of Accounts (≤30 days old)',
    dateFieldKey: 'statementDate',
  }),
  sections: [
    {
      id: 'llp24-core',
      title: 'Part A — LLP Strike-Off Conditions (Rule 37)',
      fields: [
        { key: 'llpin', label: 'LLPIN', type: 'text', required: true, placeholder: 'e.g. DMO-123' },
        { key: 'statementDate', label: 'Date of Nil Assets/Liabilities CA Statement (≤30d old)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'inactiveOneYear', label: 'LLP not carrying on business/operation for ≥1 year (or since incorporation)?', type: 'checkbox', required: true, defaultValue: true },
        { key: 'zeroAssetsLiabilities', label: 'Nil assets and nil liabilities certified by CA?', type: 'checkbox', required: true, defaultValue: true },
        { key: 'allPartnersConsent', label: 'Consent of ALL partners obtained?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'llp24-affidavit',
      label: 'Affidavit, Indemnity Bond & CA Nil Statement of Accounts',
      description: 'Jointly/severally indemnifying any lawful claims arising after strike-off.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'LLP24_StrikeOff_Packet.pdf',
    },
  ],
  validators: [
    {
      id: 'llp24-inactive',
      description: 'LLP must be inactive for ≥1 year with zero assets/liabilities.',
      severity: 'error',
      check: (v) =>
        v.inactiveOneYear && v.zeroAssetsLiabilities
          ? null
          : { ruleId: 'llp24-inactive', severity: 'error', fieldKey: 'zeroAssetsLiabilities', message: 'Rule 37(1): Voluntary strike-off requires ≥1 year inactivity AND nil assets/liabilities certified by a CA.' },
    },
  ],
  guide: makeGuide({
    formId: 'llp-form-24',
    code: 'LLP Form 24',
    legalBasis: 'LLP Act, 2008 Sec. 75 read with Rule 37, LLP Rules, 2009.',
    whenRequired: 'When a defunct LLP (inactive ≥1 year or never started business) with zero assets/liabilities seeks voluntary removal from the Register.',
    dueDate: 'Event-driven; attach CA-certified statement of accounts not older than 30 days.',
    feesNote: LLP_VERIFY,
    attachments: ['CA-certified Nil Statement (≤30d old)', 'Indemnity bonds & affidavits of all DPs', 'Copy of latest ITR & partner consent'],
    steps: [
      'File pending LLP Form 8 and Form 11 up to the end of the FY in which business ceased.',
      'Close bank account, obtain CA nil statement (≤30 days old), affidavits & indemnity bonds.',
      'File LLP Form 24 with all-partner consent on MCA V3.',
    ],
    errors: [
      { error: 'Statement of accounts older than 30 days', cause: 'Delay between CA signing and filing.', fix: 'Obtain a fresh statement dated within 30 days of filing Form 24.' },
    ],
    examAngle: 'Unlike companies (2 years inactivity u/s 248), an LLP can apply for Form 24 strike-off after just 1 year of inactivity.',
    effectiveFrom: '2009-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(LLP_VERIFY, 'LLP V3'),
  filingPurpose: (v) => `LLP voluntary strike-off (Form 24) — ${String(v.llpin || 'LLP')}`,
};
