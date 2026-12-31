import type { CompanyLedger, VerificationStatus } from '../../../types/corp/companyLedger';
import type {
  FormFeeComputation,
  FormGuide,
  FormSchema,
} from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';

export function stdCompanyDetails(): NonNullable<FormSchema['companyDetailFields']> {
  return [
    {
      label: 'Entity Name',
      getValue: (l: CompanyLedger) => l.identity.name,
    },
    {
      label: 'Company Type',
      getValue: (l: CompanyLedger) =>
        l.identity.type === 'Pvt' ? 'Private Limited' : 'Public Limited',
    },
    {
      label: 'ROC Jurisdiction',
      getValue: (l: CompanyLedger) => l.identity.state,
    },
    {
      label: 'Reference Date',
      getValue: (l: CompanyLedger) => l.referenceDate,
    },
  ];
}

export function llpEntityDetails(): NonNullable<FormSchema['companyDetailFields']> {
  return [
    {
      label: 'Entity Mode',
      getValue: () => 'LLP Act, 2008 (Practice Simulator)',
    },
    {
      label: 'Reference Company Context',
      getValue: (l: CompanyLedger) => l.identity.name,
    },
    {
      label: 'Jurisdiction',
      getValue: (l: CompanyLedger) => l.identity.state,
    },
    {
      label: 'Reference Date',
      getValue: (l: CompanyLedger) => l.referenceDate,
    },
  ];
}

export function makeWindowDueDateRule(params: {
  summary: string;
  daysFromEvent: number;
  source: 'ACT' | 'RULE' | 'TRIBUNAL' | 'CONTRACT';
  eventLabel: string;
  dateFieldKey: string;
  condonationDays?: number | null;
  condonationNote?: string;
  note?: string;
  defaultDate?: (l: CompanyLedger) => string | undefined;
}): FormSchema['dueDateRule'] {
  return {
    summary: params.summary,
    daysFromEvent: params.daysFromEvent,
    source: params.source,
    eventLabel: params.eventLabel,
    condonationDays: params.condonationDays,
    compute: (ledger, values) => {
      const eventDate =
        (typeof values?.[params.dateFieldKey] === 'string' && values[params.dateFieldKey]
          ? String(values[params.dateFieldKey])
          : undefined) ||
        params.defaultDate?.(ledger) ||
        ledger.referenceDate;
      return {
        dueDate: addDaysIso(eventDate, params.daysFromEvent),
        label: params.summary,
        daysWindow: params.daysFromEvent,
        source: params.source,
        condonationDays: params.condonationDays,
        condonationNote: params.condonationNote,
        note: params.note,
      };
    },
  };
}

export function makeAnnualDueDateRule(params: {
  summary: string;
  monthDay: string; // '05-30' | '10-30' | '06-30'
  source: 'ACT' | 'RULE';
  eventLabel: string;
  note?: string;
}): FormSchema['dueDateRule'] {
  return {
    summary: params.summary,
    daysFromEvent: null,
    source: params.source,
    eventLabel: params.eventLabel,
    compute: (ledger) => {
      const ref = ledger.referenceDate || '2027-04-01';
      const refYear = Number(ref.slice(0, 4));
      const candidate = `${refYear}-${params.monthDay}`;
      const dueDate = candidate >= ref ? candidate : `${refYear + 1}-${params.monthDay}`;
      return {
        dueDate,
        label: params.summary,
        daysWindow: null,
        source: params.source,
        note: params.note,
      };
    },
  };
}

export function makeVerifyFee(verifyNote: string, portalLabel = 'MCA V3'): FormSchema['computeFee'] {
  return (_values, dueDate, filingDate): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    return {
      baseFee: 0,
      additionalFee: 0,
      totalFee: 0,
      displayLabel:
        delayed > 0
          ? `Additional Fee (${delayed}d delayed — VERIFY ${portalLabel} slab)`
          : `₹0 (Normal Fee — VERIFY ${portalLabel} slab)`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

export function makeGuide(params: {
  formId: string;
  code: string;
  legalBasis: string;
  whenRequired: string;
  dueDate: string;
  feesNote: string;
  attachments: string[];
  steps: string[];
  errors: { error: string; cause: string; fix: string }[];
  examAngle: string;
  effectiveFrom: string;
  status: VerificationStatus;
  verifyNote?: string;
  officialUrl?: string;
}): FormGuide {
  return {
    formId: params.formId,
    legalBasis: params.legalBasis,
    whenRequired: params.whenRequired,
    dueDate: params.dueDate,
    feesNote: params.feesNote,
    attachments: params.attachments,
    mcaV3Steps: params.steps,
    commonErrors: params.errors.map((e, i) => ({
      code: `${params.code.toUpperCase().replace(/[^A-Z0-9]/g, '')}-0${i + 1}`,
      ...e,
    })),
    examAngle: params.examAngle,
    effectiveFrom: params.effectiveFrom,
    status: params.status,
    verifyNote: params.verifyNote,
    officialUrl: params.officialUrl ?? 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  };
}
