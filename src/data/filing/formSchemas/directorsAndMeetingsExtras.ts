import type { FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso } from '../utils';
import {
  makeGuide,
  makeVerifyFee,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

export const mbp1Schema: FormSchema = {
  formId: 'mbp-1',
  formCode: 'MBP-1',
  title: 'Notice of Interest by Director',
  category: 'Directors',
  section: 'Sec. 184(1)',
  rulesRef: 'Rule 9(1), Companies (Meetings of Board & its Powers) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Tabled at first Board meeting of each FY and first BM after any change in interest.',
    daysFromEvent: 0,
    source: 'ACT',
    eventLabel: 'First Board Meeting of FY',
    dateFieldKey: 'meetingDate',
  }),
  sections: [
    {
      id: 'sec-mbp1-dir',
      title: 'Director Interest Declaration (Internal Record)',
      description: 'Retained permanently at registered office (not normally e-filed with ROC).',
      fields: [
        {
          key: 'directorName',
          label: 'Name of Director',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.registers.directors[0]?.label || '',
        },
        {
          key: 'meetingDate',
          label: 'Board Meeting Date Tabled',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'disclosedEntities',
          label: 'Entities / Firms / Bodies Corporate & Shareholding Interest',
          type: 'textarea',
          required: true,
          placeholder: 'Name, nature of interest (director/partner/member), % holding, date acquired.',
        },
        {
          key: 'aboveTwoPercentFlag',
          label: 'Any body corporate where director (with other directors) holds > 2%?',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'no', label: 'No' },
            { value: 'yes', label: 'Yes — Flagged for Sec. 184(2) recusal' },
          ],
          defaultValue: 'no',
        },
        {
          key: 'mbp1FiledInRegister',
          label: 'Original signed MBP-1 preserved in company custody for 8 years (Rule 9(3)).',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mbp1-signed',
      label: 'Signed MBP-1 Schedule of Interests',
      description: 'Duly signed notice tabled before the Board of Directors.',
      required: true,
      ledgerSource: 'directors',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'mbp1-custody',
      description: 'Confirm 8-year statutory preservation.',
      severity: 'warning',
      check: (v) =>
        !v.mbp1FiledInRegister
          ? { ruleId: 'mbp1-custody', severity: 'warning', fieldKey: 'mbp1FiledInRegister', message: 'Rule 9(3) requires preserving MBP-1 for 8 years from the FY end.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'mbp-1',
    code: 'MBP-1',
    legalBasis: 'Sec. 184(1) read with Rule 9(1), Meetings of Board & its Powers Rules, 2014.',
    whenRequired: 'First Board meeting every FY, first BM after joining, and first BM after any change.',
    dueDate: 'At the first Board meeting of the FY / after change (internal filing, no ROC upload).',
    feesNote: 'Internal statutory notice — ₹0 ROC fee.',
    attachments: ['List of entities, nature of interest & shareholding %'],
    steps: [
      'Collect signed MBP-1 from every director ahead of the first BM of the FY.',
      'Table notices and record receipt in Board minutes.',
      'Update Register of Contracts (MBP-4) where Sec. 184(2) contracts occur.',
      'Preserve originals for 8 years from end of the FY.',
    ],
    errors: [
      { error: 'Failure to recuse under Sec. 184(2)', cause: 'Interested director voted on contract.', fix: 'Recuse director (private co. may participate after disclosure per notification).' },
    ],
    examAngle: 'Sec. 167(1)(c)-(d) vacation of office if director fails to disclose interest under Sec. 184.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('MBP-1 is an internal company record (no MCA filing fee).'),
  filingPurpose: (v) => `MBP-1 interest disclosure — ${String(v.directorName || 'Director')}`,
};

export const mgt11Schema: FormSchema = {
  formId: 'mgt-11',
  formCode: 'MGT-11',
  title: 'Proxy Form',
  category: 'Meetings',
  section: 'Sec. 105(6)',
  rulesRef: 'Rule 19(3), Companies (Management & Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd5',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Deposited at registered office at least 48 hours before the general meeting.',
    daysFromEvent: -2,
    source: 'ACT',
    eventLabel: 'General Meeting Date',
    dateFieldKey: 'meetingDate',
  }),
  sections: [
    {
      id: 'sec-mgt11-main',
      title: 'Member & Proxy Appointment Details',
      fields: [
        {
          key: 'memberName',
          label: 'Name of Appointing Member',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.registers.members[0]?.label || '',
        },
        {
          key: 'folioOrDpId',
          label: 'Folio No. / DP ID & Client ID',
          type: 'text',
          required: true,
        },
        {
          key: 'proxyName',
          label: 'Name of Proxy Appointed',
          type: 'text',
          required: true,
        },
        {
          key: 'meetingDate',
          label: 'General Meeting Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'computedDepositDeadline',
          label: '48-Hour Deposit Cutoff Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            addDaysIso(String(v.meetingDate || l.referenceDate), -2),
        },
        {
          key: 'proxyCountCheck',
          label: 'Number of Members this Proxy Represents (Rule 19(2) max 50 & ≤10% voting capital)',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 1,
        },
        {
          key: 'revenueStampAffixed',
          label: 'Revenue stamp affixed and signed by member across stamp.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mgt11-signed',
      label: 'Stamped & Signed Form MGT-11',
      description: 'Internal meeting record deposited ≥ 48 hours prior to meeting.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 2 MB',
    },
  ],
  validators: [
    {
      id: 'mgt11-max-50',
      description: 'One proxy may act for max 50 members under Rule 19(2).',
      severity: 'error',
      check: (v) =>
        Number(v.proxyCountCheck || 0) > 50
          ? { ruleId: 'mgt11-max-50', severity: 'error', fieldKey: 'proxyCountCheck', message: 'Rule 19(2) caps one proxy at maximum 50 members and 10% total voting share capital.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'mgt-11',
    code: 'MGT-11',
    legalBasis: 'Sec. 105(6) read with Rule 19(3), M&A Rules, 2014.',
    whenRequired: 'Appointing a proxy to attend and vote on poll at a general meeting (not for OPC).',
    dueDate: 'At least 48 hours before commencement of the meeting.',
    feesNote: 'Internal record — state revenue stamp only (no MCA fee).',
    attachments: ['Signed MGT-11 with revenue stamp'],
    steps: [
      'Verify member’s folio and voting entitlement.',
      'Check Rule 19(2) cap (50 members / 10% voting capital).',
      'Confirm receipt ≥ 48 hours prior to scheduled meeting start.',
    ],
    errors: [
      { error: 'Proxy votes by show of hands', cause: 'Sec. 105(1) bars proxy from speaking or voting except on a poll.', fix: 'Record proxy votes strictly during poll voting.' },
    ],
    examAngle: 'Proxy inspection window (Sec. 105(8)): 24 hours before meeting till conclusion, with 3 days prior notice.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('MGT-11 is lodged internally (no MCA portal fee; check revenue stamp).'),
  filingPurpose: (v) => `Proxy appointment — ${String(v.proxyName || 'Proxy')} for ${String(v.memberName || 'Member')}`,
};

export const mgt15Schema: FormSchema = {
  formId: 'mgt-15',
  formCode: 'MGT-15',
  title: 'Report on Annual General Meeting (Listed)',
  category: 'Meetings',
  section: 'Sec. 121',
  rulesRef: 'Rule 31(2), Companies (Management & Administration) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd5',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of the conclusion of the AGM (listed public companies only).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'AGM Conclusion Date',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'sec-mgt15-main',
      title: 'Listed Company AGM Proceedings Report',
      fields: [
        {
          key: 'agmDate',
          label: 'Date of Conclusion of AGM',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'computedDue',
          label: '30-Day MGT-15 Due Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 30),
        },
        {
          key: 'chairpersonName',
          label: 'Name of Chairman of AGM',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.registers.directors[0]?.label || '',
        },
        {
          key: 'quorumPresent',
          label: 'Total Members Present (in person / proxy)',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 30,
        },
        {
          key: 'proceedingsSummary',
          label: 'Summary of Business Transacted & Fair Conduct Confirmation',
          type: 'textarea',
          required: true,
          placeholder: 'Confirm AGM convened, held, and conducted in compliance with Act & Secretarial Standards.',
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mgt15-report',
      label: 'Signed Report on AGM Proceedings (Chairman + CS)',
      description: 'Mandatory attachment verifying fair conduct of listed AGM.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
    },
  ],
  validators: [
    {
      id: 'mgt15-listed-only',
      description: 'MGT-15 applies exclusively to listed public companies.',
      severity: 'warning',
      check: (_v, _a, l) =>
        !(l.identity.type === 'Public' && l.identity.listed)
          ? { ruleId: 'mgt15-listed-only', severity: 'warning', message: 'Note: Active ledger entity is not a listed public company; practising in simulator mode.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'mgt-15',
    code: 'MGT-15',
    legalBasis: 'Sec. 121 read with Rule 31(2), M&A Rules, 2014.',
    whenRequired: 'Every listed public company following its Annual General Meeting.',
    dueDate: 'Within 30 days of the conclusion of the AGM.',
    feesNote: 'VERIFY — Normal & additional late-filing fees per MCA V3 fee schedule.',
    attachments: ['Report signed & dated by Chairman (countersigned by CS/director)'],
    steps: [
      'Prepare AGM report immediately after conclusion.',
      'Obtain signature of Chairman (or 2 directors including MD if Chairman unable).',
      'File Form MGT-15 on MCA V3 within 30 days of AGM.',
    ],
    errors: [
      { error: 'Filed after 30 days', cause: 'Confused with 60-day MGT-7 window.', fix: 'Track MGT-15 at AGM + 30 days alongside AOC-4.' },
    ],
    examAngle: 'Sec. 121 penalty (post-2020 amendment): ₹1L company + ₹500/day capped at ₹5L; officer ₹25K + ₹500/day capped at ₹1L.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY MGT-15 normal/additional late fee slabs on MCA V3.'),
  filingPurpose: (v) => `Listed AGM report — AGM ${String(v.agmDate || '')}`,
};

export const mgt7aSchema: FormSchema = {
  formId: 'mgt-7a',
  formCode: 'MGT-7A',
  title: 'Abridged Annual Return (OPC & Small Companies)',
  category: 'Meetings',
  section: 'Sec. 92(1) proviso',
  rulesRef: 'Rule 11, Companies (Management & Administration) Rules, 2014',
  effectiveFrom: '2025-12-01',
  status: 'VERIFIED',
  verifyNote: 'Sec. 2(85) small company threshold revised to paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr eff. 1 Dec 2025.',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 60 days from the date of AGM (or due date of AGM).',
    daysFromEvent: 60,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'sec-mgt7a-main',
      title: 'Abridged Annual Return Particulars',
      fields: [
        {
          key: 'entityCategory',
          label: 'Eligibility Category',
          type: 'dropdown',
          required: true,
          options: [
            { value: 'small', label: 'Small Company (Paid-up ≤ ₹10 Cr AND Turnover ≤ ₹100 Cr)' },
            { value: 'opc', label: 'One Person Company (OPC)' },
          ],
          defaultValue: 'small',
        },
        {
          key: 'fyEndDate',
          label: 'Financial Year Ended',
          type: 'date',
          required: true,
          defaultValue: '2026-03-31',
        },
        {
          key: 'agmDate',
          label: 'Date of AGM (or Signing Date for OPC)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'computedDue',
          label: '60-Day MGT-7A Due Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 60),
        },
        {
          key: 'paidUpCapital',
          label: 'Paid-Up Share Capital (₹)',
          type: 'amount',
          required: true,
          min: 1,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 1000000,
        },
        {
          key: 'turnover',
          label: 'Annual Turnover (₹)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 5000000,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-mgt7a-shareholders',
      label: 'List of Shareholders / Debenture Holders',
      description: 'Year-end member snapshot matching MGT-1.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF', 'CSV'],
      maxSizeLabel: 'Up to 10 MB',
    },
  ],
  validators: [
    {
      id: 'mgt7a-small-threshold',
      description: 'Small company must satisfy paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr.',
      severity: 'error',
      check: (v) => {
        if (v.entityCategory === 'small') {
          const puc = Number(v.paidUpCapital || 0);
          const turn = Number(v.turnover || 0);
          if (puc > 100000000 || turn > 1000000000) {
            return {
              ruleId: 'mgt7a-small-threshold',
              severity: 'error',
              fieldKey: 'paidUpCapital',
              message: 'Exceeds small company threshold (paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr). File Form MGT-7 instead.',
            };
          }
        }
        return null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'mgt-7a',
    code: 'MGT-7A',
    legalBasis: 'Sec. 92(1) proviso read with Rule 11, M&A Rules, 2014.',
    whenRequired: 'Annual return specifically for OPCs and Small Companies (all others file MGT-7).',
    dueDate: 'Within 60 days from the date of AGM (for OPC: 60 days from 6 months of FY-end).',
    feesNote: 'VERIFY — Normal fee by capital slab plus ₹100/day additional late fee.',
    attachments: ['List of shareholders/directors', 'Board meeting dates'],
    steps: [
      'Confirm entity qualifies as OPC or Small Company (≤ ₹10 Cr paid-up AND ≤ ₹100 Cr turnover).',
      'Reconcile shareholding and meetings with MGT-1 and minute-books.',
      'Submit MGT-7A on MCA V3 within 60 days.',
    ],
    errors: [
      { error: 'Using MGT-7A for holding/subsidiary or Sec. 8 co.', cause: 'Missed Sec. 2(85) exclusions.', fix: 'File full Form MGT-7 instead.' },
    ],
    examAngle: 'Sec. 2(85) eff. 1 Dec 2025: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr. Exclusions: holding/subsidiary, Sec. 8, or special-Act companies can NEVER be small companies.',
    effectiveFrom: '2025-12-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY MGT-7A fee slab and daily additional late fee on MCA V3.'),
  filingPurpose: (v) => `Abridged Annual Return (${String(v.entityCategory || 'small')}) FY end ${String(v.fyEndDate || '')}`,
};

export const aoc4CfsSchema: FormSchema = {
  formId: 'aoc-4-cfs',
  formCode: 'AOC-4 CFS',
  title: 'Consolidated Financial Statements',
  category: 'Annual',
  section: 'Sec. 137(1) & Sec. 129(3)',
  rulesRef: 'Rule 12, Companies (Accounts) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  version: 'V3.1',
  defaultLinkedAssignment: 'd4-a2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days from the date of AGM adopting consolidated financial statements.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
  }),
  sections: [
    {
      id: 'sec-aoc4cfs-main',
      title: 'Consolidated Financial Filing Details',
      fields: [
        {
          key: 'standaloneSrn',
          label: 'SRN of Standalone Form AOC-4',
          type: 'text',
          required: true,
          placeholder: 'e.g., SEED2345',
        },
        {
          key: 'agmDate',
          label: 'Date of AGM Adopting CFS',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'computedDue',
          label: '30-Day AOC-4 CFS Due Date',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.agmDate || l.referenceDate), 30),
        },
        {
          key: 'subsidiaryCount',
          label: 'Number of Subsidiaries / Associates / JVs Consolidated',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 1,
        },
        {
          key: 'consolidatedProfit',
          label: 'Consolidated Profit/(Loss) After Tax (₹)',
          type: 'amount',
          required: true,
          defaultValue: 10000000,
        },
        {
          key: 'aoc1Attached',
          label: 'Salient features statement (Form AOC-1) prepared and linked.',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'att-aoc4cfs-fs',
      label: 'Audited Consolidated Financial Statements + Auditor Report',
      description: 'Adopted at AGM under Sec. 129(3).',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
    },
    {
      id: 'att-aoc4cfs-aoc1',
      label: 'Form AOC-1 Salient Features Statement',
      description: 'Subsidiaries, associates, and JVs summary.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
    },
  ],
  validators: [
    {
      id: 'aoc4cfs-aoc1',
      description: 'Form AOC-1 is mandatory alongside CFS.',
      severity: 'error',
      check: (v) =>
        !v.aoc1Attached
          ? { ruleId: 'aoc4cfs-aoc1', severity: 'error', fieldKey: 'aoc1Attached', message: 'Attach Form AOC-1 (Sec. 129(3)) alongside Consolidated Financial Statements.' }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'aoc-4-cfs',
    code: 'AOC-4 CFS',
    legalBasis: 'Sec. 129(3) & Sec. 137(1) read with Rule 12, Companies (Accounts) Rules, 2014.',
    whenRequired: 'Every company with one or more subsidiaries, associate companies, or joint ventures.',
    dueDate: 'Within 30 days from date of AGM (file standalone AOC-4 first to obtain SRN).',
    feesNote: 'VERIFY — Normal fee by capital slab plus ₹100/day additional late fee.',
    attachments: ['Audited Consolidated Financial Statements', 'Consolidated Auditor Report', 'Form AOC-1'],
    steps: [
      'File standalone AOC-4 first and note its SRN.',
      'Enter standalone SRN inside AOC-4 CFS.',
      'Attach audited CFS and Form AOC-1.',
      'Affix Director/CFO/CS DSC and practising professional certification.',
    ],
    errors: [
      { error: 'Standalone SRN missing', cause: 'Attempted to upload AOC-4 CFS before AOC-4.', fix: 'Submit standalone AOC-4 first.' },
    ],
    examAngle: 'Intermediate holding company CFS exemption conditions under Rule 6 (all members notified, not listed, ultimate parent files Ind AS/AS CFS).',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
  }),
  computeFee: makeVerifyFee('VERIFY AOC-4 CFS filing fee and ₹100/day late fee on MCA V3.'),
  filingPurpose: (v) => `Consolidated Financial Statements (${String(v.subsidiaryCount || 1)} entities)`,
};
