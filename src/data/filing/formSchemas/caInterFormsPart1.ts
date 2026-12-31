import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const MCA_VERIFY =
  'VERIFY — Statutory and additional late fees depend on authorised share capital slab and period of delay under Companies (Registration Offices and Fees) Rules, 2014.';

export const aoc2Schema: FormSchema = {
  formId: 'aoc-2',
  formCode: 'AOC-2',
  title: 'Disclosure of Particulars of Related Party Contracts / Arrangements',
  category: 'Annual',
  section: 'Sec. 188 & Sec. 134(3)(h)',
  rulesRef: 'Rule 8(2), Companies (Accounts) Rules, 2014',
  effectiveFrom: '2025-07-14',
  status: 'VERIFIED',
  verifyNote:
    'Eff. 14 Jul 2025 (MCA V3): Form AOC-2 is filed as a structured linked e-form alongside AOC-4 (not merely a static PDF attachment) disclosing non-arm’s-length and material arm’s-length RPTs.',
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-6.5',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Linked structured e-form filed with AOC-4 within 30 days of AGM (eff. 14 Jul 2025).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of AGM Adopting Financial Statements',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'aoc2-core',
      title: 'Part A — Related Party Contract Summary (Sec. 188)',
      fields: [
        { key: 'fiscalYear', label: 'Financial Year', type: 'text', required: true, ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27' },
        { key: 'agmDate', label: 'Date of AGM', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'relatedPartyName', label: 'Name of Related Party', type: 'text', required: true, placeholder: 'e.g. Kaveri Alloys Pvt. Ltd.' },
        { key: 'natureOfRelationship', label: 'Nature of Relationship', type: 'text', required: true, placeholder: 'e.g. Director holds ≥2% / Associate' },
        {
          key: 'contractType',
          label: 'Nature of Contract / Arrangement (Rule 8(2))',
          type: 'dropdown',
          required: true,
          defaultValue: 'arms_length_material',
          options: [
            { value: 'non_arms_length', label: 'Part 1 — Not at arm’s length basis (Sec. 188(1))' },
            { value: 'arms_length_material', label: 'Part 2 — Material contract at arm’s length basis' },
          ],
        },
        { key: 'contractValueInr', label: 'Monetary Value of Transaction (INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
        { key: 'boardApprovalDate', label: 'Date of Board / GM Approval', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'structuredEformConfirmed', label: 'Filed as structured MCA V3 linked e-form (not static PDF only)?', type: 'checkbox', required: true, defaultValue: true },
        {
          key: 'computedDue',
          label: 'Statutory Due Date (AGM + 30 days)',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'aoc2-board-res',
      label: 'Board / Audit Committee / Shareholder Resolution Extract',
      description: 'Approvals under Sec. 177(4)(iv) and Sec. 188(1) with justification for terms.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'AOC2_RPT_Approval.pdf',
    },
  ],
  validators: [
    {
      id: 'aoc2-structured',
      description: 'Confirm structured e-form filing on MCA V3 eff. 14 Jul 2025.',
      severity: 'error',
      check: (v) =>
        v.structuredEformConfirmed
          ? null
          : { ruleId: 'aoc2-structured', severity: 'error', fieldKey: 'structuredEformConfirmed', message: 'Eff. 14 Jul 2025, AOC-2 must be submitted as a structured linked e-form alongside AOC-4.' },
    },
  ],
  guide: makeGuide({
    formId: 'aoc-2',
    code: 'AOC-2',
    legalBasis: 'Sec. 134(3)(h) & Sec. 188 read with Rule 8(2), Companies (Accounts) Rules, 2014 (MCA V3 eff. 14 Jul 2025).',
    whenRequired: 'Annually with Board’s Report and AOC-4 where the company entered into related-party contracts not at arm’s length or material contracts at arm’s length.',
    dueDate: 'Within 30 days of AGM as a structured linked e-form alongside AOC-4.',
    feesNote: MCA_VERIFY,
    attachments: ['Board / AC / SR approval extracts', 'Arm’s-length pricing justification (if material)'],
    steps: [
      'Compile Part 1 (non-arm’s-length contracts) and Part 2 (material arm’s-length contracts) u/s 188.',
      'Reconcile figures with Ind AS 24 / AS 18 RPT notes in audited financial statements.',
      'Submit structured e-form AOC-2 linked with AOC-4 on MCA V3 (eff. 14 Jul 2025).',
    ],
    errors: [
      { error: 'Static PDF uploaded instead of structured e-form', cause: 'Relying on pre-July 2025 practice.', fix: 'Complete structured MCA V3 e-form AOC-2 linked to AOC-4.' },
    ],
    examAngle: 'Distinguish Part 1 (non-arm’s-length contracts — Board/SR approval) vs Part 2 (material arm’s-length contracts), plus the 14 Jul 2025 structured e-form shift.',
    effectiveFrom: '2025-07-14',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `RPT disclosure (e-AOC-2) — ${String(v.relatedPartyName || 'FY')}`,
};

export const csr1Schema: FormSchema = {
  formId: 'csr-1',
  formCode: 'CSR-1',
  title: 'Registration of Entities for Undertaking CSR Activities',
  category: 'Annual',
  section: 'Sec. 135',
  rulesRef: 'Rule 4(2), Companies (CSR Policy) Rules, 2014',
  effectiveFrom: '2021-04-01',
  status: 'VERIFIED',
  verifyNote: 'Implementing agencies (Sec. 8 co., public trust, registered society) must hold active Form CSR-1 Registration Number before receiving CSR funds.',
  version: 'V3.1',
  defaultLinkedAssignment: 'inst-csr',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Prior to undertaking any CSR activity or receiving CSR funding from companies.',
    daysFromEvent: 0,
    source: 'RULE',
    eventLabel: 'Proposed CSR Project Commencement Date',
    dateFieldKey: 'commencementDate',
  }),
  sections: [
    {
      id: 'csr1-core',
      title: 'Part A — Implementing Entity Particulars',
      fields: [
        { key: 'entityName', label: 'Name of Implementing Entity', type: 'text', required: true, placeholder: 'e.g. Aarav Foundation Trust' },
        {
          key: 'entityType',
          label: 'Category of Eligible Entity (Rule 4(1))',
          type: 'dropdown',
          required: true,
          defaultValue: 'sec8',
          options: [
            { value: 'sec8', label: 'Section 8 Company (12A & 80G registered)' },
            { value: 'public_trust', label: 'Registered Public Trust (12A & 80G)' },
            { value: 'society', label: 'Registered Society (12A & 80G)' },
            { value: 'govt_entity', label: 'Entity established under Act of Parliament / State Legislature' },
          ],
        },
        { key: 'pan', label: 'PAN of Entity', type: 'text', required: true, placeholder: 'DEMOC123A' },
        { key: 'trackRecordYears', label: 'Years of Similar CSR Track Record (min 3 yrs if external)', type: 'number', required: true, min: 0, defaultValue: 3 },
        { key: 'commencementDate', label: 'Proposed CSR Project Start Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'has12aAnd80g', label: 'Valid Income Tax Sec. 12A & 80G registrations held?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'csr1-reg-cert',
      label: 'Certificate of Registration & PAN Copy',
      description: 'Sec. 8 COI / Trust Deed / Society Registration Certificate.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CSR1_Entity_Registration.pdf',
    },
    {
      id: 'csr1-res',
      label: 'Resolution Authorising Signatory for CSR-1',
      description: 'Board/Trustee resolution signed by authorised representative.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'CSR1_Board_Resolution.pdf',
    },
  ],
  validators: [
    {
      id: 'csr1-tax-check',
      description: '80G and 12A exemptions required for non-government implementing entities.',
      severity: 'error',
      check: (v) =>
        v.entityType === 'govt_entity' || v.has12aAnd80g
          ? null
          : { ruleId: 'csr1-tax-check', severity: 'error', fieldKey: 'has12aAnd80g', message: 'Rule 4(1) requires valid Sec. 12A and 80G Income Tax registrations (alongside CSR-1) for private implementing entities.' },
    },
  ],
  guide: makeGuide({
    formId: 'csr-1',
    code: 'CSR-1',
    legalBasis: 'Sec. 135 read with Rule 4(2), Companies (CSR Policy) Rules, 2014.',
    whenRequired: 'One-time mandatory registration by every eligible implementing agency intending to undertake CSR activities for companies.',
    dueDate: 'Obtained before undertaking any CSR project or accepting CSR contributions.',
    feesNote: MCA_VERIFY,
    attachments: ['Entity registration certificate & PAN', 'Board/trustee resolution', '12A & 80G certificates'],
    steps: [
      'Verify entity qualifies under Rule 4(1) (Sec. 8 co., public trust, or society with 12A/80G & 3-yr track record where applicable).',
      'File web-form CSR-1 on MCA V3 certified by a practising CA/CS/CMA.',
      'Generate unique CSR Registration Number and share with funding companies.',
    ],
    errors: [
      { error: 'Funding NGO without CSR-1 number', cause: 'Relying solely on 80G certificate.', fix: 'Obtain Form CSR-1 unique registration number prior to disbursement.' },
    ],
    examAngle: '80G alone does NOT substitute for Form CSR-1 registration; external agencies also need 3-year track record.',
    effectiveFrom: '2021-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `CSR implementing agency registration — ${String(v.entityName || 'Entity')}`,
};

export const csr2Schema: FormSchema = {
  formId: 'csr-2',
  formCode: 'CSR-2',
  title: 'Annual Report on Corporate Social Responsibility (Addendum to AOC-4)',
  category: 'Annual',
  section: 'Sec. 135',
  rulesRef: 'Rule 12(1B), Companies (Accounts) Rules, 2014',
  effectiveFrom: '2026-05-27',
  status: 'VERIFY',
  verifyNote:
    'Rule 12(1B) annual CSR-2 addendum to AOC-4. Updated for 27 May 2026 CSR Amendment Rules: ZCZP instruments listed on Social Stock Exchange eligible up to 10% of CSR obligation under updated Schedule VII entry.',
  version: 'V3.2',
  defaultLinkedAssignment: 'inst-csr',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed as an addendum to Form AOC-4 / AOC-4 XBRL (verify MCA deadline extension if notified).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of AGM Adopting Financial Statements',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'csr2-core',
      title: 'Part A — CSR Obligation, Unspent Transfers & ZCZP Allocation',
      fields: [
        { key: 'fiscalYear', label: 'Financial Year', type: 'text', required: true, ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2026-27' },
        { key: 'agmDate', label: 'Date of AGM', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'avg3YrNetProfitInr', label: 'Average Net Profit (Preceding 3 FYs, INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
        {
          key: 'csrObligationInr',
          label: 'Mandatory 2% CSR Obligation (INR)',
          type: 'computed',
          readOnly: true,
          compute: (v) => Math.round(Number(v.avg3YrNetProfitInr || 0) * 0.02),
        },
        { key: 'amountSpentInr', label: 'Total Amount Spent (INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
        { key: 'zczpSseSpendInr', label: 'ZCZP Instruments on Social Stock Exchange (INR — max 10%, eff. 27 May 2026)', type: 'amount', required: false, min: 0, defaultValue: 0 },
        { key: 'unspentNonOngoingInr', label: 'Unspent — Other than Ongoing Project (Sch. VII Fund in 6 mo)', type: 'amount', required: false, min: 0, defaultValue: 0 },
        { key: 'unspentOngoingInr', label: 'Unspent — Ongoing Project (Unspent CSR A/c in 30 days)', type: 'amount', required: false, min: 0, defaultValue: 0 },
      ],
    },
  ],
  attachments: [
    {
      id: 'csr2-report',
      label: 'Annual CSR Report (Annexure II to Board’s Report)',
      description: 'Includes committee composition, CSR-1 numbers, and impact assessment summary if applicable.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'CSR2_Annual_CSR_Report.pdf',
    },
  ],
  validators: [
    {
      id: 'csr2-zczp-cap',
      description: 'Check 10% ZCZP Social Stock Exchange cap (eff. 27 May 2026).',
      severity: 'error',
      check: (v) => {
        const obligation = Number(v.avg3YrNetProfitInr || 0) * 0.02;
        const zczp = Number(v.zczpSseSpendInr || 0);
        if (obligation > 0 && zczp > obligation * 0.1) {
          return {
            ruleId: 'csr2-zczp-cap',
            severity: 'error',
            fieldKey: 'zczpSseSpendInr',
            message: 'Eff. 27 May 2026, ZCZP instruments listed on Social Stock Exchange cannot exceed 10% of the mandatory CSR obligation.',
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'csr-2',
    code: 'CSR-2',
    legalBasis: 'Sec. 135 read with Rule 12(1B), Companies (Accounts) Rules, 2014 & CSR Amendment Rules (27 May 2026).',
    whenRequired: 'Annually by every company covered under Sec. 135(1) as an addendum to Form AOC-4.',
    dueDate: 'Addendum to AOC-4 (verify annual MCA filing extension deadline if any).',
    feesNote: MCA_VERIFY,
    attachments: ['Annual CSR Report (Annexure II)', 'Impact assessment report (if ≥ ₹10 Cr avg CSR & ₹1 Cr+ project)'],
    steps: [
      'Compute 2% of 3-year average net profit (u/s 198) and reconcile amounts spent/unspent.',
      'Check ZCZP SSE deployment stays within 10% of CSR obligation (eff. 27 May 2026, updated Sch. VII entry).',
      'File Form CSR-2 as linked addendum to AOC-4 on MCA V3.',
    ],
    errors: [
      { error: 'ZCZP allocation exceeds 10% ceiling', cause: 'Ignoring the 27 May 2026 cap.', fix: 'Restrict ZCZP SSE contribution to ≤ 10% of mandatory CSR spend.' },
    ],
    examAngle: 'Sec. 135(9) ≤ ₹50L waives committee only, NOT CSR-2; unspent ongoing = 30d to Unspent A/c (3 FYs), non-ongoing = 6m to Sch. VII Fund; ZCZP SSE ≤ 10% (27 May 2026).',
    effectiveFrom: '2026-05-27',
    status: 'VERIFY',
    verifyNote: 'Verify Form CSR-2 deadline alignment with AOC-4 and ZCZP 10% cap eff. 27 May 2026.',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Annual CSR report (CSR-2) — ${String(v.fiscalYear || 'FY')}`,
};

export const inc3Schema: FormSchema = {
  formId: 'inc-3',
  formCode: 'INC-3',
  title: 'One Person Company — Nominee Consent Form',
  category: 'Incorporation',
  section: 'Sec. 3(1)(c)',
  rulesRef: 'Rule 4(2), Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Consent of nominee in Form INC-3 (now captured inside SPICe+ / attached for OPC incorporation or nominee change).',
  version: 'V3.1',
  defaultLinkedAssignment: 'sec-opc',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed with SPICe+ Part B (incorporation) or within 30 days via INC-4 upon nominee change.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Nominee Consent Execution',
    dateFieldKey: 'consentDate',
  }),
  sections: [
    {
      id: 'inc3-core',
      title: 'Part A — OPC Member & Nominee Details',
      fields: [
        { key: 'memberName', label: 'Name of Sole Member', type: 'text', required: true, placeholder: 'e.g. Kiran Rao' },
        { key: 'nomineeName', label: 'Name of Nominee (Natural Person)', type: 'text', required: true, placeholder: 'e.g. Priya Rao' },
        { key: 'nomineeCitizenship', label: 'Nominee Citizenship', type: 'dropdown', required: true, defaultValue: 'indian', options: [
          { value: 'indian', label: 'Indian Citizen (Resident or Non-Resident ≥120d)' },
          { value: 'foreign', label: 'Foreign Citizen (ineligible)' },
        ] },
        { key: 'indiaStayDays', label: 'Nominee Stay in India (Prior FY Days — ≥120 for resident)', type: 'number', required: true, min: 0, max: 366, defaultValue: 185 },
        { key: 'consentDate', label: 'Date of Signing Consent', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'onlyOneOpc', label: 'Nominee is NOT nominee/member in more than 1 OPC?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc3-id',
      label: 'Nominee PAN, Identity & Residential Address Proof',
      description: 'Self-attested PAN and Aadhaar/Passport/Voter ID + bank statement/utility bill.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'INC3_Nominee_KYC.pdf',
    },
  ],
  validators: [
    {
      id: 'inc3-citizen',
      description: 'Only a natural person who is an Indian citizen can be an OPC nominee.',
      severity: 'error',
      check: (v) =>
        v.nomineeCitizenship === 'indian'
          ? null
          : { ruleId: 'inc3-citizen', severity: 'error', fieldKey: 'nomineeCitizenship', message: 'Rule 3(1): Only a natural person who is an Indian citizen (resident ≥120 days or NRI) can be nominated in an OPC.' },
    },
  ],
  guide: makeGuide({
    formId: 'inc-3',
    code: 'INC-3',
    legalBasis: 'Sec. 3(1)(c) read with Rule 3 & Rule 4(2), Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Obtained prior to incorporating an OPC or whenever a new nominee replaces the outgoing nominee.',
    dueDate: 'Submitted with SPICe+ Part B at incorporation, or alongside INC-4 within 30 days of change.',
    feesNote: MCA_VERIFY,
    attachments: ['Nominee PAN & ID/Address proof', 'Signed INC-3 written consent'],
    steps: [
      'Confirm nominee is a natural person, Indian citizen, and not a minor.',
      'Confirm the 1-OPC rule (a person cannot be member/nominee in >1 OPC).',
      'Obtain written consent and attach with SPICe+ Part B or Form INC-4.',
    ],
    errors: [
      { error: 'Nominating a body corporate or minor', cause: 'Ignoring Rule 3 eligibility.', fix: 'Nominate an adult natural person who is an Indian citizen.' },
    ],
    examAngle: '2021 amendment lowered resident threshold from 182 days to 120 days and allowed NRIs (Indian citizens) to incorporate/be nominee in an OPC.',
    effectiveFrom: '2021-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `OPC nominee consent — ${String(v.nomineeName || 'Nominee')}`,
};

export const inc4Schema: FormSchema = {
  formId: 'inc-4',
  formCode: 'INC-4',
  title: 'One Person Company — Change in Member / Nominee',
  category: 'Incorporation',
  section: 'Sec. 3(1) Proviso',
  rulesRef: 'Rule 4(4)–(6), Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'OPC files Form INC-4 within 30 days of receiving nominee withdrawal notice or member intimation of nominee change.',
  version: 'V3.1',
  defaultLinkedAssignment: 'sec-opc',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of receipt of notice of withdrawal/change of nominee or cessation of member.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Notice / Cessation Event',
    dateFieldKey: 'eventDate',
  }),
  sections: [
    {
      id: 'inc4-core',
      title: 'Part A — OPC Change Particulars',
      fields: [
        {
          key: 'changeReason',
          label: 'Reason for Filing INC-4',
          type: 'dropdown',
          required: true,
          defaultValue: 'member_change',
          options: [
            { value: 'member_change', label: 'Change of nominee by sole member' },
            { value: 'withdrawal', label: 'Withdrawal of consent by existing nominee' },
            { value: 'cessation', label: 'Cessation of member (death / incapacity)' },
          ],
        },
        { key: 'outgoingName', label: 'Outgoing Nominee / Member Name', type: 'text', required: true, placeholder: 'Existing nominee/member' },
        { key: 'incomingNomineeName', label: 'New Nominee Name', type: 'text', required: true, placeholder: 'New eligible nominee' },
        { key: 'eventDate', label: 'Date of Notice / Event', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'inc3Attached', label: 'New nominee written consent (Form INC-3) obtained?', type: 'checkbox', required: true, defaultValue: true },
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
      id: 'inc4-inc3',
      label: 'Signed Form INC-3 Consent of New Nominee',
      description: 'Mandatory written consent plus ID/address proof.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'INC4_New_Nominee_INC3.pdf',
    },
  ],
  validators: [
    {
      id: 'inc4-consent',
      description: 'New nominee consent in INC-3 is mandatory.',
      severity: 'error',
      check: (v) =>
        v.inc3Attached
          ? null
          : { ruleId: 'inc4-consent', severity: 'error', fieldKey: 'inc3Attached', message: 'Attach written consent of the incoming nominee (Form INC-3) before filing INC-4.' },
    },
  ],
  guide: makeGuide({
    formId: 'inc-4',
    code: 'INC-4',
    legalBasis: 'Sec. 3(1) Proviso read with Rule 4(4)–(6), Companies (Incorporation) Rules, 2014.',
    whenRequired: 'On withdrawal of OPC nominee, voluntary change of nominee by member, or member cessation (death/incapacity).',
    dueDate: 'Within 30 days of receiving notice of withdrawal/change (15 days for member to pick new nominee, 30 days for OPC to file INC-4).',
    feesNote: MCA_VERIFY,
    attachments: ['Form INC-3 of new nominee', 'Copy of withdrawal notice / death certificate (if cessation)'],
    steps: [
      'Receive written notice of withdrawal/change; sole member nominates a new eligible person within 15 days.',
      'Obtain Form INC-3 consent and KYC of the incoming nominee.',
      'File Form INC-4 with ROC within 30 days on MCA V3.',
    ],
    errors: [
      { error: 'Confusing INC-4 with MOA alteration', cause: 'Assuming nominee change alters MOA.', fix: 'Rule 4(6) states nominee change is NOT an alteration of MOA.' },
    ],
    examAngle: '15 days for member to name replacement + 30 days for OPC to file INC-4; nominee change is explicitly NOT treated as an alteration of MOA.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `OPC nominee/member change — ${String(v.incomingNomineeName || 'New Nominee')}`,
};

export const inc12Schema: FormSchema = {
  formId: 'inc-12',
  formCode: 'INC-12',
  title: 'Application for Grant of Licence under Section 8',
  category: 'Incorporation',
  section: 'Sec. 8(1) & 8(5)',
  rulesRef: 'Rule 19 & 20, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Existing companies applying to convert into Section 8 not-for-profit companies file INC-12 with Central Government (ROC). New Section 8 cos apply via SPICe+.',
  version: 'V3.1',
  defaultLinkedAssignment: 'ch1ch2-g1-sec8',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Event-driven prior to operating as a Section 8 charitable company (post-SR approval).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Board / Special Resolution',
    dateFieldKey: 'resolutionDate',
  }),
  sections: [
    {
      id: 'inc12-core',
      title: 'Part A — Section 8 Licence Particulars',
      fields: [
        { key: 'primaryObject', label: 'Primary Charitable / Non-Profit Object (Sec. 8(1)(a))', type: 'text', required: true, placeholder: 'e.g. Education, research & social welfare' },
        { key: 'resolutionDate', label: 'Date of Special Resolution', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'projectedYears', label: 'Estimated Income/Expenditure Projection Period (Years)', type: 'number', required: true, min: 3, defaultValue: 3 },
        { key: 'dividendProhibited', label: 'AOA expressly prohibits dividend payment to members?', type: 'checkbox', required: true, defaultValue: true },
        { key: 'omitLimitedWord', label: 'Seek exemption from "Limited" / "Private Limited" suffix?', type: 'checkbox', required: false, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'inc12-inc14',
      label: 'Declaration by Advocate/CA/CS/CMA (Form INC-14)',
      description: 'Confirms draft MOA/AOA conform to Sec. 8 requirements.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC12_INC14_Declaration.pdf',
    },
    {
      id: 'inc12-estimates',
      label: '3-Year Estimated Income & Expenditure Statement',
      description: 'Signed by proposed directors/applicants showing non-profit application of funds.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'INC12_3Yr_Projections.pdf',
    },
  ],
  validators: [
    {
      id: 'inc12-nodiv',
      description: 'Dividend distribution is strictly prohibited in Section 8 companies.',
      severity: 'error',
      check: (v) =>
        v.dividendProhibited
          ? null
          : { ruleId: 'inc12-nodiv', severity: 'error', fieldKey: 'dividendProhibited', message: 'Sec. 8(1)(c) strictly prohibits payment of dividends to members.' },
    },
  ],
  guide: makeGuide({
    formId: 'inc-12',
    code: 'INC-12',
    legalBasis: 'Sec. 8(1) & 8(5) read with Rules 19–20, Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Existing companies applying to obtain a Section 8 non-profit licence (new incorporations use SPICe+ directly).',
    dueDate: 'Event-driven after Special Resolution and publication of notice (INC-26).',
    feesNote: MCA_VERIFY,
    attachments: ['Form INC-14 & INC-15 declarations', 'Draft MOA (INC-13) & AOA', '3-year financial projections'],
    steps: [
      'Pass Special Resolution and align MOA/AOA with Sec. 8 restrictions (no dividend).',
      'Prepare 3-year estimated income/expenditure statement and INC-14/INC-15 declarations.',
      'Submit Form INC-12 on MCA V3 to obtain Section 8 Licence (Form INC-16/17).',
    ],
    errors: [
      { error: 'Missing 3-year projections or INC-14', cause: 'Incomplete Sec. 8 packet.', fix: 'Attach 3-year estimates and professional INC-14 declaration.' },
    ],
    examAngle: 'Sec. 8 companies enjoy exemption from "Limited"/"Private Limited", cannot pay dividend, and CANNOT be a Small Company u/s 2(85) proviso.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: () => 'Section 8 non-profit licence application (INC-12)',
};

export const sh8Schema: FormSchema = {
  formId: 'sh-8',
  formCode: 'SH-8',
  title: 'Letter of Offer for Buy-Back of Securities',
  category: 'Share Capital',
  section: 'Sec. 68',
  rulesRef: 'Rule 17(2), Companies (Share Capital & Debentures) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Unlisted companies file Form SH-8 with ROC before dispatching the Letter of Offer to shareholders (offer stays open 15–30 days).',
  version: 'V3.1',
  defaultLinkedAssignment: 'd2-a5',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed with ROC before dispatching Letter of Offer (within 20 days of filing SH-8).',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'Date of Filing SH-8 with ROC',
    dateFieldKey: 'filingEventDate',
  }),
  sections: [
    {
      id: 'sh8-core',
      title: 'Part A — Buy-Back Letter of Offer Particulars',
      fields: [
        { key: 'filingEventDate', label: 'Proposed SH-8 Filing Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'offerOpenDate', label: 'Offer Opening Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'offerDurationDays', label: 'Offer Open Period (Days — 15 to 30 days)', type: 'number', required: true, min: 15, max: 30, defaultValue: 20 },
        { key: 'buybackAmountInr', label: 'Aggregate Buy-Back Consideration (INR)', type: 'amount', required: true, min: 1, defaultValue: 1200000 },
        { key: 'authType', label: 'Authorisation Route (Sec. 68(2))', type: 'dropdown', required: true, defaultValue: 'br_10', options: [
          { value: 'br_10', label: 'Board Resolution (≤10% of paid-up equity + free reserves)' },
          { value: 'sr_25', label: 'Special Resolution (≤25% of paid-up capital + free reserves)' },
        ] },
        { key: 'postDebtEquityOk', label: 'Post buy-back debt-equity ratio ≤ 2:1?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'sh8-offer-doc',
      label: 'Signed Letter of Offer (Form SH-8)',
      description: 'Contains full disclosures under Rule 17(1) signed by at least 2 directors (incl. MD).',
      required: true,
      ledgerSource: 'capital',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'SH8_Letter_Of_Offer.pdf',
    },
  ],
  validators: [
    {
      id: 'sh8-de',
      description: 'Post buy-back debt-equity ratio must not exceed 2:1.',
      severity: 'error',
      check: (v) =>
        v.postDebtEquityOk
          ? null
          : { ruleId: 'sh8-de', severity: 'error', fieldKey: 'postDebtEquityOk', message: 'Sec. 68(2)(d): Post buy-back secured + unsecured debt cannot exceed 2× paid-up capital and free reserves.' },
    },
  ],
  guide: makeGuide({
    formId: 'sh-8',
    code: 'SH-8',
    legalBasis: 'Sec. 68 read with Rule 17(2), Companies (Share Capital & Debentures) Rules, 2014.',
    whenRequired: 'By unlisted companies making a buy-back offer of shares or specified securities.',
    dueDate: 'Filed with ROC before dispatching Letter of Offer; dispatch within 20 days of filing SH-8.',
    feesNote: MCA_VERIFY,
    attachments: ['Signed Letter of Offer', 'Board/SR resolution copy', 'Explanatory statement'],
    steps: [
      'Pass BR (≤10%) or SR (≤25%) and verify 2:1 debt-equity ratio + 365-day cooldown.',
      'File Form SH-8 (Letter of Offer) along with Form SH-9 (Declaration of Solvency).',
      'Dispatch offer within 20 days of filing; keep open 15–30 days; file SH-11 within 30 days of completion.',
    ],
    errors: [
      { error: 'Offer kept open <15 days or >30 days', cause: 'Violating Rule 17(5).', fix: 'Set offer period between 15 and 30 days unless all members waive.' },
    ],
    examAngle: 'Sequence: BR/SR → SH-8 + SH-9 → Dispatch (20d) → Open (15–30d) → Extinguish (7d) → SH-11 + SH-15 (30d).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee(MCA_VERIFY),
  filingPurpose: (v) => `Buy-back Letter of Offer — ₹${Number(v.buybackAmountInr || 0).toLocaleString('en-IN')}`,
};

export const sh10Schema: FormSchema = {
  formId: 'sh-10',
  formCode: 'SH-10',
  title: 'Register of Shares or Other Securities Bought Back (Internal Record)',
  category: 'Share Capital',
  section: 'Sec. 68(9)',
  rulesRef: 'Rule 17(12), Companies (Share Capital & Debentures) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: 'Statutory internal register maintained at Registered Office (NOT e-filed with ROC). Entries authenticated by CS or Board-authorised person.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd2-a5',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Internal statutory register updated upon buy-back completion (not e-filed with ROC).',
    daysFromEvent: 7,
    source: 'RULE',
    eventLabel: 'Date of Extinguishment of Securities',
    dateFieldKey: 'extinguishmentDate',
  }),
  sections: [
    {
      id: 'sh10-core',
      title: 'Part A — Register Entry (Internal Record Flag)',
      fields: [
        { key: 'securityType', label: 'Class of Securities Bought Back', type: 'text', required: true, defaultValue: 'Equity Shares' },
        { key: 'quantityBoughtBack', label: 'Number of Securities Bought Back', type: 'number', required: true, min: 1, defaultValue: 400 },
        { key: 'considerationPaidInr', label: 'Consideration Paid (INR)', type: 'amount', required: true, min: 1, defaultValue: 1200000 },
        { key: 'crrTransferInr', label: 'Sec. 69 CRR Transfer Amount (Nominal Value, INR)', type: 'amount', required: true, min: 0, defaultValue: 40000 },
        { key: 'extinguishmentDate', label: 'Date of Destruction / Extinguishment (≤7 days)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
        { key: 'authenticatedByCs', label: 'Register entries authenticated by CS / authorised officer?', type: 'checkbox', required: true, defaultValue: true },
      ],
    },
  ],
  attachments: [
    {
      id: 'sh10-register',
      label: 'Updated Form SH-10 Register Extract',
      description: 'Kept permanently in custody at Registered Office alongside certificate destruction proof.',
      required: true,
      ledgerSource: 'capital',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'SH10_Buyback_Register.pdf',
    },
  ],
  validators: [
    {
      id: 'sh10-auth',
      description: 'Entries must be authenticated by CS or Board-authorised person.',
      severity: 'error',
      check: (v) =>
        v.authenticatedByCs
          ? null
          : { ruleId: 'sh10-auth', severity: 'error', fieldKey: 'authenticatedByCs', message: 'Rule 17(12): Form SH-10 entries must be authenticated by the CS or a Board-authorised person.' },
    },
  ],
  guide: makeGuide({
    formId: 'sh-10',
    code: 'SH-10',
    legalBasis: 'Sec. 68(9) read with Rule 17(12), Companies (Share Capital & Debentures) Rules, 2014.',
    whenRequired: 'Internal register maintained by every company completing a buy-back of securities.',
    dueDate: 'Internal record only (no ROC filing) — update promptly alongside extinguishment (within 7 days of last completion date).',
    feesNote: 'VERIFY — Internal company register; ₹0 MCA filing fee.',
    attachments: ['SH-10 Register page extract', 'Certificate destruction log'],
    steps: [
      'Record shares/securities bought back, consideration paid, cancellation date, and extinguishment date.',
      'Reconcile nominal value transferred to CRR under Sec. 69.',
      'Authenticate entries by CS or Board-authorised officer and preserve at registered office.',
    ],
    errors: [
      { error: 'Treating SH-10 as an ROC e-form', cause: 'Confusing SH-10 with SH-11.', fix: 'Maintain SH-10 internally; e-file SH-11 within 30 days of buy-back completion.' },
    ],
    examAngle: 'SH-10 is an INTERNAL register (not filed with ROC), distinct from SH-8 (offer), SH-9 (solvency), SH-11 (return), and SH-15 (certificate).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('Internal statutory register — no MCA filing fee.'),
  filingPurpose: (v) => `Internal buy-back register (SH-10) — ${String(v.quantityBoughtBack || 0)} units`,
};
