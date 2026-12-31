import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

export const spicePartASchema: FormSchema = {
  formId: 'spice-part-a',
  formCode: 'SPICe+ Part A',
  title: 'Name Reservation for New Company',
  category: 'Incorporation',
  section: 'Sec. 4(4)–(5)',
  rulesRef: 'Rule 9, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2020-02-23',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a1',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Valid for 20 days from approval (extendable up to 40/60 days with fee).',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'Name Reservation Approval Date',
    dateFieldKey: 'reservationDate',
    defaultDate: (l) => l.identity.nameReservationDate,
  }),
  sections: [
    {
      id: 'sec-spicea-basic',
      title: 'Part A · Company Type & Proposed Names',
      description: 'Check name uniqueness and avoid identical/trademark-conflicting names under Rule 8.',
      fields: [
        {
          key: 'companyClass',
          label: 'Type / Class of Company',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Private', label: 'Private Company Limited by Shares' },
            { value: 'Public', label: 'Public Company Limited by Shares' },
            { value: 'OPC', label: 'One Person Company (OPC)' },
            { value: 'Sec8', label: 'Section 8 Company' },
          ],
          defaultValue: 'Private',
        },
        {
          key: 'proposedName1',
          label: 'Proposed Name 1 (Preferred)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name,
          placeholder: 'e.g., Aarav Technologies Private Limited',
        },
        {
          key: 'proposedName2',
          label: 'Proposed Name 2 (Alternate)',
          type: 'text',
          required: false,
          placeholder: 'Optional second choice name',
        },
        {
          key: 'mainObjectsSummary',
          label: 'Summary of Main Objects (NIC Code Activity)',
          type: 'textarea',
          required: true,
          placeholder: 'Briefly describe principal business activity matching NIC code.',
        },
        {
          key: 'reservationDate',
          label: 'Approval / Application Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.nameReservationDate || l.referenceDate,
        },
        {
          key: 'computedExpiry',
          label: '20-Day Reservation Expiry Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            addDaysIso(String(v.reservationDate || l.referenceDate), 20),
        },
      ],
    },
    {
      id: 'sec-spicea-trademark',
      title: 'Part B · Rule 8 Undesirability & Trademark Check',
      fields: [
        {
          key: 'trademarkConflict',
          label: 'Does the proposed name resemble an existing registered trademark?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No — Cleared IP India & MCA search' },
            { value: 'noc', label: 'Yes — Owner NOC attached' },
            { value: 'yes', label: 'Yes — No NOC obtained' },
          ],
          defaultValue: 'no',
        },
        {
          key: 'rule8Checked',
          label: 'Verified no prohibited words requiring prior Central Govt approval (Rule 8B).',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-spicea-noc',
      label: 'Trademark / Board NOC (if applicable)',
      description: 'Required when name resembles an existing trademark or group company name.',
      required: false,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'spicea-tm-conflict',
      description: 'Cannot reserve a trademark-conflicting name without owner NOC.',
      severity: 'error',
      check: (values) =>
        values.trademarkConflict === 'yes'
          ? {
              ruleId: 'spicea-tm-conflict',
              severity: 'error',
              fieldKey: 'trademarkConflict',
              message: 'Proposed name violates Rule 8A without a trademark owner NOC.',
            }
          : null,
    },
    {
      id: 'spicea-name-suffix',
      description: 'Private/Public company name should carry proper suffix.',
      severity: 'warning',
      check: (values) => {
        const name = String(values.proposedName1 ?? '').toLowerCase();
        if (values.companyClass === 'Private' && !name.includes('private')) {
          return {
            ruleId: 'spicea-name-suffix',
            severity: 'warning',
            fieldKey: 'proposedName1',
            message: 'Include "Private Limited" suffix for a private company name.',
          };
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'spice-part-a',
    code: 'SPICe+ Part A',
    legalBasis: 'Sec. 4(4)–(5) of the Companies Act, 2013 read with Rules 8, 8A, 8B & 9, Incorporation Rules, 2014.',
    whenRequired: 'Reserving a unique name prior to filing SPICe+ Part B for incorporation.',
    dueDate: 'Valid 20 days from approval (extendable to 40 or 60 days with prescribed fee under Rule 9A).',
    feesNote: 'VERIFY — ₹1,000 normal reservation fee plus extension fees under Rule 9A; verify current MCA V3 fee schedule.',
    attachments: ['Trademark NOC / group company board resolution (if applicable)'],
    steps: [
      'Run MCA name search and IP India trademark search for conflicts.',
      'Select company class and NIC activity code.',
      'Submit up to two proposed names in order of preference.',
      'Proceed to SPICe+ Part B within 20 days of approval.',
    ],
    errors: [
      { error: 'Name rejected as identical or too nearly resembling', cause: 'Matched existing company/LLP or trademark.', fix: 'Submit distinctive coined prefix or attach NOC.' },
    ],
    examAngle: 'Distinguish 20-day reservation validity for a NEW company vs 60-day validity for name change of an existing company (Sec. 4(5)).',
    effectiveFrom: '2020-02-23',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY SPICe+ Part A reservation fee & Rule 9A extension slabs on MCA V3.'),
  filingPurpose: (v) => `Name reservation — ${String(v.proposedName1 || 'Proposed Company')}`,
};

export const inc33Schema: FormSchema = {
  formId: 'inc-33',
  formCode: 'INC-33',
  title: 'e-Memorandum of Association (e-MOA)',
  category: 'Incorporation',
  section: 'Sec. 4 & Sec. 7',
  rulesRef: 'Rule 38, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2016-10-02',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Linked mandatory attachment filed together with SPICe+ Part B (20 days from Part A).',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'SPICe+ Part A Approval Date',
    dateFieldKey: 'partADate',
    defaultDate: (l) => l.identity.nameReservationDate,
  }),
  sections: [
    {
      id: 'sec-inc33-clauses',
      title: 'Five Mandatory Clauses (Table A)',
      fields: [
        {
          key: 'moaTable',
          label: 'Schedule I Table',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Table A', label: 'Table A — Company Limited by Shares' },
            { value: 'Table B', label: 'Table B — Guarantee without Share Capital' },
            { value: 'Table C', label: 'Table C — Guarantee with Share Capital' },
          ],
          defaultValue: 'Table A',
        },
        {
          key: 'nameClause',
          label: 'Clause I · Name Clause',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.name,
        },
        {
          key: 'stateClause',
          label: 'Clause II · Registered Office State',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.state,
        },
        {
          key: 'mainObjects',
          label: 'Clause III(a) · Main Objects',
          type: 'textarea',
          required: true,
          placeholder: 'Objects to be pursued by the company on its incorporation.',
        },
        {
          key: 'liabilityClause',
          label: 'Clause IV · Liability Clause',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'limited_shares', label: 'Limited by shares to unpaid amount' },
            { value: 'limited_guarantee', label: 'Limited by guarantee' },
            { value: 'unlimited', label: 'Unlimited liability' },
          ],
          defaultValue: 'limited_shares',
        },
        {
          key: 'authorisedCapital',
          label: 'Clause V · Authorised Share Capital (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.constitution.authorizedCapital || 1000000,
        },
        {
          key: 'partADate',
          label: 'SPICe+ Part A Approval Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.nameReservationDate || l.referenceDate,
        },
        {
          key: 'subscribersDscReady',
          label: 'All subscribers (2 Pvt / 7 Public / 1 OPC) & witness DSCs arranged.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-inc33-spice',
      label: 'SPICe+ Part B Summary (Capital Reconciliation)',
      description: 'Ensures Clause V capital matches Part B exactly.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'inc33-objects-len',
      description: 'Main objects clause must be specific.',
      severity: 'error',
      check: (v) =>
        String(v.mainObjects ?? '').trim().length < 15
          ? { ruleId: 'inc33-objects-len', severity: 'error', fieldKey: 'mainObjects', message: 'Specify Clause III(a) main objects (at least 15 characters).' }
          : null,
    },
    {
      id: 'inc33-dsc',
      description: 'Subscriber DSC confirmation required.',
      severity: 'warning',
      check: (v) =>
        !v.subscribersDscReady
          ? { ruleId: 'inc33-dsc', severity: 'warning', fieldKey: 'subscribersDscReady', message: 'Obtain DSC of every subscriber and witness before submission.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'inc-33',
    code: 'INC-33',
    legalBasis: 'Sec. 4 & Sec. 7 read with Rule 38, Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Electronic Memorandum of Association linked to SPICe+ Part B on incorporation.',
    dueDate: 'Submitted jointly with SPICe+ Part B within 20 days of name reservation.',
    feesNote: 'VERIFY — Stamp duty varies by State and authorised capital slab.',
    attachments: ['Subscriber & witness DSC signatures'],
    steps: [
      'Select Schedule I table (Table A for company limited by shares).',
      'Draft Clause III(a) main objects and III(b) ancillary objects.',
      'Reconcile Clause V authorised & subscribed capital with SPICe+ Part B.',
      'Affix DSCs of all subscribers and witness.',
    ],
    errors: [
      { error: 'Capital mismatch vs SPICe+ Part B', cause: 'Subscribed shares total differs.', fix: 'Reconcile share count × face value exactly.' },
    ],
    examAngle: 'Sec. 4 MOA clauses (Name, Situation, Objects, Liability, Capital, plus Succession clause for OPC).',
    effectiveFrom: '2016-10-02',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY e-MOA state stamp duty slab on MCA V3.'),
  filingPurpose: (v) => `e-MOA (${String(v.moaTable || 'Table A')}) — ${String(v.nameClause || 'Company')}`,
};

export const inc34Schema: FormSchema = {
  formId: 'inc-34',
  formCode: 'INC-34',
  title: 'e-Articles of Association (e-AOA)',
  category: 'Incorporation',
  section: 'Sec. 5 & Sec. 7',
  rulesRef: 'Rule 38, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2016-10-02',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Linked mandatory attachment filed together with SPICe+ Part B.',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'SPICe+ Part A Approval Date',
    dateFieldKey: 'partADate',
    defaultDate: (l) => l.identity.nameReservationDate,
  }),
  sections: [
    {
      id: 'sec-inc34-main',
      title: 'Table Selection & Entrenchment Provisions',
      fields: [
        {
          key: 'aoaTable',
          label: 'Schedule I Articles Table',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'Table F', label: 'Table F — Company Limited by Shares' },
            { value: 'Table G', label: 'Table G — Guarantee with Share Capital' },
            { value: 'Table H', label: 'Table H — Guarantee without Share Capital' },
          ],
          defaultValue: 'Table F',
        },
        {
          key: 'entrenchmentIncluded',
          label: 'Contains Entrenchment Provisions (Sec. 5(3))?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes — Higher threshold than SR disclosed' },
          ],
          defaultValue: 'no',
        },
        {
          key: 'privateRestrictions',
          label: 'Includes Sec. 2(68) private-company restrictions (transfer, 200-member cap, no public invite).',
          type: 'checkbox',
          required: false,
          defaultValue: true,
        },
        {
          key: 'customClauses',
          label: 'Key Modified / Additional Articles Summary',
          type: 'textarea',
          required: true,
          placeholder: 'List ROFR, quorum, common seal optionality, or director rotation overrides.',
        },
        {
          key: 'partADate',
          label: 'SPICe+ Part A Approval Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.identity.nameReservationDate || l.referenceDate,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-inc34-moa',
      label: 'Linked e-MOA (INC-33) Alignment Check',
      description: 'Ensures Articles do not contradict Memorandum clauses.',
      required: true,
      ledgerSource: 'constitution',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'inc34-pvt-check',
      description: 'Private companies must retain Sec. 2(68) restrictions.',
      severity: 'error',
      check: (v, _a, l) =>
        l.identity.type === 'Pvt' && !v.privateRestrictions
          ? { ruleId: 'inc34-pvt-check', severity: 'error', fieldKey: 'privateRestrictions', message: 'Private company Articles must contain Sec. 2(68) restrictions.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'inc-34',
    code: 'INC-34',
    legalBasis: 'Sec. 5 & Sec. 7 read with Rule 38, Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Electronic Articles of Association filed alongside SPICe+ Part B.',
    dueDate: 'Filed simultaneously with SPICe+ Part B.',
    feesNote: 'VERIFY — State stamp duty varies by State and capital slab.',
    attachments: ['Subscriber & witness DSC signatures'],
    steps: [
      'Choose Table F (company limited by shares) or applicable Schedule I table.',
      'Mark regulations Applicable / Not Applicable / Altered.',
      'Disclose entrenchment provisions (Sec. 5(3)) if included.',
      'Affix DSCs of subscribers and witness.',
    ],
    errors: [
      { error: 'Entrenchment clause missing notice', cause: 'Sec. 5(3) clause inserted without marking entrenchment flag.', fix: 'Tick entrenchment flag and file details.' },
    ],
    examAngle: 'Entrenchment notice (Sec. 5(3)-(5)): private co. needs ALL members consent; public co. needs Special Resolution.',
    effectiveFrom: '2016-10-02',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY e-AOA state stamp duty slab on MCA V3.'),
  filingPurpose: (v) => `e-AOA (${String(v.aoaTable || 'Table F')})`,
};

export const inc9Schema: FormSchema = {
  formId: 'inc-9',
  formCode: 'INC-9',
  title: 'Declaration by Subscribers & First Directors',
  category: 'Incorporation',
  section: 'Sec. 7(1)(c)',
  rulesRef: 'Rule 15, Companies (Incorporation) Rules, 2014',
  effectiveFrom: '2020-02-23',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a3',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Auto-generated and filed electronically with SPICe+ Part B.',
    daysFromEvent: 20,
    source: 'RULE',
    eventLabel: 'SPICe+ Part A Approval Date',
    dateFieldKey: 'declarationDate',
    defaultDate: (l) => l.identity.nameReservationDate,
  }),
  sections: [
    {
      id: 'sec-inc9-decl',
      title: 'Statutory Non-Conviction & Compliance Declarations',
      fields: [
        {
          key: 'subscriberCount',
          label: 'Number of Subscribers / First Directors Declaring',
          type: 'number',
          required: true,
          min: 1,
          ledgerPrefill: (l) => Math.max(2, l.registers.directors.length),
        },
        {
          key: 'declarationDate',
          label: 'Date of Declaration',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'noConviction',
          label: 'No conviction of any offence in connection with promotion, formation, or management.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'noFraudFiveYears',
          label: 'Not found guilty of fraud, misfeasance, or breach of duty in the preceding 5 years.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'docsTrueComplete',
          label: 'All incorporation documents filed with Registrar contain true and complete particulars.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-inc9-id',
      label: 'PAN / ID Summary of Subscribers & First Directors',
      description: 'Cross-checked against auto-generated INC-9 e-Sign/DSC.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'inc9-all-decl',
      description: 'All three Sec. 7(1)(c) declarations must be confirmed.',
      severity: 'error',
      check: (v) =>
        !v.noConviction || !v.noFraudFiveYears || !v.docsTrueComplete
          ? { ruleId: 'inc9-all-decl', severity: 'error', message: 'All three statutory declarations under Sec. 7(1)(c) are mandatory.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'inc-9',
    code: 'INC-9',
    legalBasis: 'Sec. 7(1)(c) read with Rule 15, Companies (Incorporation) Rules, 2014.',
    whenRequired: 'Every subscriber to MOA and every named first director on incorporation.',
    dueDate: 'Auto-generated and filed simultaneously with SPICe+ Part B.',
    feesNote: 'No separate ROC fee; covered within SPICe+ Part B filing.',
    attachments: ['DSC / e-Sign of each subscriber and first director'],
    steps: [
      'Complete subscriber/first director details inside SPICe+ Part B.',
      'Generate auto-populated Form INC-9 web-form.',
      'Affix DSC / e-Sign of all declarants.',
    ],
    errors: [
      { error: 'Subscriber count exceeds auto-generation limit', cause: 'More than 20 subscribers or foreign nationals without DIN/PAN.', fix: 'Attach physical signed INC-9 where web-form auto-generation does not apply.' },
    ],
    examAngle: 'Replaced physical affidavits with self-declaration covering non-conviction and 5-year clean fraud record (Sec. 7(1)(c)).',
    effectiveFrom: '2020-02-23',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('INC-9 carries no standalone filing fee when linked to SPICe+ Part B.'),
  filingPurpose: (v) => `INC-9 declaration (${String(v.subscriberCount || 0)} declarants)`,
};

export const dir2Schema: FormSchema = {
  formId: 'dir-2',
  formCode: 'DIR-2',
  title: 'Consent to Act as a Director',
  category: 'Incorporation',
  section: 'Sec. 152(5)',
  rulesRef: 'Rule 8, Companies (Appointment & Qualification of Directors) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd1-a3',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Filed as attachment to DIR-12 within 30 days of appointment (or SPICe+ Part B).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Appointment',
    dateFieldKey: 'consentDate',
  }),
  sections: [
    {
      id: 'sec-dir2-details',
      title: 'Proposed Director Particulars',
      fields: [
        {
          key: 'directorName',
          label: 'Full Name of Proposed Director',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.registers.directors[0]?.label || '',
        },
        {
          key: 'din',
          label: 'DIN (if already allotted)',
          type: 'text',
          required: false,
          placeholder: '7-digit dummy DIN (e.g., 0012345)',
        },
        {
          key: 'panNumber',
          label: 'PAN of Director',
          type: 'text',
          required: true,
          placeholder: 'DEMOC123A',
        },
        {
          key: 'consentDate',
          label: 'Date of Signing Consent',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'notDisqualified',
          label: 'Confirmed not disqualified to act as director under Sec. 164.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'securityClearanceNeeded',
          label: 'National of a country sharing land border with India (Rule 8 proviso)?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes_attached', label: 'Yes — MHA Security Clearance attached' },
            { value: 'yes_missing', label: 'Yes — Clearance NOT yet obtained' },
          ],
          defaultValue: 'no',
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-dir2-id',
      label: 'Identity & Address Proof (if no DIN)',
      description: 'Required when appointing a director without an existing DIN.',
      required: false,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'dir2-clearance',
      description: 'MHA security clearance required for land-bordering nationals.',
      severity: 'error',
      check: (v) =>
        v.securityClearanceNeeded === 'yes_missing'
          ? { ruleId: 'dir2-clearance', severity: 'error', fieldKey: 'securityClearanceNeeded', message: 'MHA security clearance must accompany DIR-2 per Rule 8 proviso (2022 amendment).' }
          : null,
    },
    {
      id: 'dir2-disq',
      description: 'Confirm non-disqualification under Sec. 164.',
      severity: 'error',
      check: (v) =>
        !v.notDisqualified
          ? { ruleId: 'dir2-disq', severity: 'error', fieldKey: 'notDisqualified', message: 'Director must declare non-disqualification under Sec. 164 (paired with DIR-8).' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'dir-2',
    code: 'DIR-2',
    legalBasis: 'Sec. 152(5) read with Rule 8, Appointment & Qualification of Directors Rules, 2014.',
    whenRequired: 'Written consent executed BEFORE appointment as a director; filed via DIR-12 or SPICe+ Part B.',
    dueDate: 'Filed with DIR-12 within 30 days of appointment.',
    feesNote: 'No standalone fee; attached to DIR-12 or SPICe+ Part B.',
    attachments: ['PAN/ID proof (if no DIN)', 'MHA security clearance (if land-bordering national)'],
    steps: [
      'Obtain signed DIR-2 consent and DIR-8 non-disqualification BEFORE passing appointment resolution.',
      'Check Rule 8 proviso MHA clearance requirement.',
      'Attach PDF to Form DIR-12 within 30 days of appointment.',
    ],
    errors: [
      { error: 'DIR-2 signed AFTER appointment date', cause: 'Back-to-front paperwork sequence.', fix: 'Obtain consent prior to appointment per Sec. 152(5).' },
    ],
    examAngle: 'Government/Sec. 8 companies exempt from filing DIR-2 with Registrar under MCA notifications (check conditions).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('DIR-2 carries no separate ROC fee; attached to DIR-12 / SPICe+ Part B.'),
  filingPurpose: (v) => `Director consent (DIR-2) — ${String(v.directorName || 'Appointee')}`,
};
