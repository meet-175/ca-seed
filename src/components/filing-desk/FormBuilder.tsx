import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  FileText,
  Paperclip,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  CompanyLedger,
  CorpRole,
  FilingFormCode,
  FilingRecord,
  LedgerMutation,
} from '../../types/corp/companyLedger';
import type {
  FormAttemptRecord,
  FormAttemptScore,
  FormCatalogEntry,
  FormField,
  FormFieldValue,
  FormSchema,
  FormValuesMap,
} from '../../types/filing/formSchema';
import {
  diffDaysIso,
  formatDisplayDate,
  formatInr,
  generateDeterministicSrn,
  getAttachmentOptionsWithFallback,
} from '../../data/filing/utils';
import { toFilingGuideData } from '../../data/filing/formGuides';
import { recordFilingAttempt } from '../../utils/saveManager';
import { FilingGuide } from './FilingGuide';
import { FormReceipt } from './FormReceipt';

const WIZARD_STEPS = [
  { id: 1, label: 'Company Details', short: 'Company' },
  { id: 2, label: 'Event Details', short: 'Details' },
  { id: 3, label: 'Attachments', short: 'Attach' },
  { id: 4, label: 'Preview', short: 'Preview' },
  { id: 5, label: 'Sign & Submit', short: 'Submit' },
] as const;

export interface FormBuilderSkeletonProps {
  formCode?: string;
  formTitle?: string;
  onCancel?: () => void;
}

export const FormBuilderSkeleton: React.FC<FormBuilderSkeletonProps> = ({
  formCode,
  formTitle,
  onCancel,
}) => (
  <div
    data-testid="form-builder-skeleton"
    aria-busy="true"
    aria-live="polite"
    className="space-y-5"
  >
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4">
      <div className="flex items-start gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="mt-0.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-600 px-3 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        )}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {formCode ? (
              <span className="rounded bg-slate-800 px-2.5 py-0.5 font-mono text-sm font-bold text-amber-300">
                {formCode}
              </span>
            ) : (
              <div className="h-6 w-20 animate-pulse rounded bg-slate-800" />
            )}
            <span className="text-sm text-slate-300">
              Loading form schema module…
            </span>
          </div>
          {formTitle ? (
            <h2 className="text-base font-semibold text-white">{formTitle}</h2>
          ) : (
            <div className="h-5 w-72 max-w-full animate-pulse rounded bg-slate-800" />
          )}
        </div>
      </div>
      <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-800" />
    </div>

    <div className="grid grid-cols-5 gap-2">
      {WIZARD_STEPS.map((s) => (
        <div
          key={s.id}
          className="rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-3 space-y-1.5"
        >
          <div className="h-3 w-12 animate-pulse rounded bg-slate-800" />
          <div className="h-4 w-24 max-w-full animate-pulse rounded bg-slate-800" />
        </div>
      ))}
    </div>

    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 space-y-5">
      <div className="space-y-2">
        <div className="h-5 w-64 animate-pulse rounded bg-slate-800" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-slate-800/80" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2"
          >
            <div className="h-3.5 w-24 animate-pulse rounded bg-slate-800" />
            <div className="h-5 w-40 max-w-full animate-pulse rounded bg-slate-800/90" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export interface FormBuilderProps {
  schema: FormSchema | null;
  catalogEntry: FormCatalogEntry;
  ledger: CompanyLedger;
  role: CorpRole;
  loading?: boolean;
  existingRecord?: FilingRecord;
  relatedModuleId?: string;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
  onClose: () => void;
  onSubmitted?: (record: FilingRecord, attempt: FormAttemptRecord) => void;
}

function buildInitialValues(schema: FormSchema, ledger: CompanyLedger): FormValuesMap {
  const initial: FormValuesMap = {};
  for (const section of schema.sections) {
    for (const field of section.fields) {
      if (field.type === 'computed') continue;
      const prefill = field.ledgerPrefill?.(ledger);
      if (prefill !== undefined) {
        initial[field.key] = prefill;
      } else if (field.defaultValue !== undefined) {
        initial[field.key] = field.defaultValue;
      } else if (field.type === 'checkbox') {
        initial[field.key] = false;
      } else {
        initial[field.key] = '';
      }
    }
  }
  return initial;
}

function evaluateRubricScore(params: {
  schema: FormSchema;
  values: FormValuesMap;
  requiredAttachmentsTotal: number;
  requiredAttachmentsAttached: number;
  errorsCount: number;
  warningsCount: number;
  daysDelayed: number;
}): FormAttemptScore {
  const {
    schema,
    values,
    requiredAttachmentsTotal,
    requiredAttachmentsAttached,
    errorsCount,
    warningsCount,
    daysDelayed,
  } = params;

  const correctFormSelection = errorsCount === 0 ? 20 : 12;

  const editableFields = schema.sections
    .flatMap((s) => s.fields)
    .filter((f) => f.type !== 'computed' && f.required);
  const completedCount = editableFields.filter((f) => {
    const v = values[f.key];
    if (f.type === 'checkbox') return Boolean(v);
    return String(v ?? '').trim().length > 0;
  }).length;
  const fieldRatio =
    editableFields.length > 0 ? completedCount / editableFields.length : 1;
  const fieldAccuracy = Math.round(fieldRatio * 20);

  const attRatio =
    requiredAttachmentsTotal > 0
      ? requiredAttachmentsAttached / requiredAttachmentsTotal
      : 1;
  const attachments = Math.round(attRatio * 20);

  const dueDateAndFee =
    daysDelayed <= 0 ? 20 : daysDelayed <= 30 ? 15 : daysDelayed <= 60 ? 12 : 9;

  const crossFieldConsistency = Math.max(
    0,
    20 - errorsCount * 6 - warningsCount * 2
  );

  const total =
    correctFormSelection +
    fieldAccuracy +
    attachments +
    dueDateAndFee +
    crossFieldConsistency;
  const passed =
    total >= 65 &&
    correctFormSelection >= 11 &&
    fieldAccuracy >= 11 &&
    attachments >= 11 &&
    dueDateAndFee >= 11 &&
    crossFieldConsistency >= 11;

  return {
    correctFormSelection,
    fieldAccuracy,
    attachments,
    dueDateAndFee,
    crossFieldConsistency,
    total,
    passed,
    notes: {
      correctFormSelection:
        errorsCount === 0
          ? `${schema.formCode} selected with valid statutory applicability.`
          : `Check whether an alternate form applies (${errorsCount} validation issue(s)).`,
      fieldAccuracy: `${completedCount}/${editableFields.length} required event fields completed.`,
      attachments: `${requiredAttachmentsAttached}/${requiredAttachmentsTotal} mandatory ledger attachments linked.`,
      dueDateAndFee:
        daysDelayed <= 0
          ? 'Filed within statutory due date window (placeholder fee VERIFY).'
          : `Filed ${daysDelayed} day(s) past normal due date (additional fee VERIFY).`,
      crossFieldConsistency:
        errorsCount === 0 && warningsCount === 0
          ? 'All cross-field validations passed cleanly.'
          : `${errorsCount} error(s), ${warningsCount} warning(s) noted.`,
    },
  };
}

export const FormBuilder: React.FC<FormBuilderProps> = (props) => {
  if (props.loading || !props.schema) {
    return (
      <FormBuilderSkeleton
        formCode={props.catalogEntry.formCode}
        formTitle={props.catalogEntry.title}
        onCancel={props.onClose}
      />
    );
  }
  return <FormBuilderLoaded {...props} schema={props.schema} />;
};

const FormBuilderLoaded: React.FC<Omit<FormBuilderProps, 'schema' | 'loading'> & { schema: FormSchema }> = ({
  schema,
  catalogEntry,
  ledger,
  role,
  existingRecord,
  relatedModuleId,
  onCommitMutations,
  onClose,
  onSubmitted,
}) => {
  const [step, setStep] = useState<number>(1);
  const [values, setValues] = useState<FormValuesMap>(() =>
    buildInitialValues(schema, ledger)
  );
  // attachment ruleId -> selected ledger option label
  const [selectedAttachments, setSelectedAttachments] = useState<
    Record<string, { optionId: string; label: string }>
  >({});
  const [showGuideDrawer, setShowGuideDrawer] = useState(false);
  const [dscConfirmed, setDscConfirmed] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    record: FilingRecord;
    attempt: FormAttemptRecord;
  } | null>(null);

  const filingDate = ledger.referenceDate || new Date().toISOString().slice(0, 10);

  // Merge computed values cleanly
  const resolvedValues = useMemo<FormValuesMap>(() => {
    const out: FormValuesMap = { ...values };
    for (const section of schema.sections) {
      for (const field of section.fields) {
        if (field.type === 'computed' && field.compute) {
          out[field.key] = field.compute(out, ledger);
        }
      }
    }
    return out;
  }, [ledger, schema.sections, values]);

  const dueInfo = useMemo(
    () => schema.dueDateRule.compute(ledger, resolvedValues),
    [ledger, resolvedValues, schema.dueDateRule]
  );

  const eventDate = useMemo(() => {
    const candidates = [
      resolvedValues.allotmentDate,
      resolvedValues.chargeDate,
      resolvedValues.reservationDate,
    ];
    for (const c of candidates) {
      if (typeof c === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c)) return c;
    }
    return existingRecord?.eventDate || filingDate;
  }, [existingRecord?.eventDate, filingDate, resolvedValues]);

  const feeInfo = useMemo(
    () => schema.computeFee(resolvedValues, dueInfo.dueDate, filingDate, ledger),
    [dueInfo.dueDate, filingDate, ledger, resolvedValues, schema]
  );

  const attachedRuleIds = useMemo(
    () => Object.keys(selectedAttachments),
    [selectedAttachments]
  );

  const validationResults = useMemo(() => {
    const results = schema.validators
      .map((v) => v.check(resolvedValues, attachedRuleIds, ledger))
      .filter((r): r is NonNullable<typeof r> => r !== null);
    return results;
  }, [attachedRuleIds, ledger, resolvedValues, schema.validators]);

  const blockingErrors = validationResults.filter((v) => v.severity === 'error');
  const warnings = validationResults.filter((v) => v.severity === 'warning');

  const requiredAttachments = useMemo(
    () =>
      schema.attachments.filter(
        (att) =>
          att.required || (att.requiredWhen ? att.requiredWhen(resolvedValues, ledger) : false)
      ),
    [ledger, resolvedValues, schema.attachments]
  );

  const missingRequiredAttachments = useMemo(
    () => requiredAttachments.filter((att) => !selectedAttachments[att.id]),
    [requiredAttachments, selectedAttachments]
  );

  const missingRequiredStep2Fields = useMemo(() => {
    return schema.sections
      .flatMap((s) => s.fields)
      .filter((f) => f.type !== 'computed' && f.required && f.type !== 'checkbox')
      .filter((f) => String(resolvedValues[f.key] ?? '').trim() === '');
  }, [resolvedValues, schema.sections]);

  const fieldErrorMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const err of blockingErrors) {
      if (err.fieldKey && !map[err.fieldKey]) {
        map[err.fieldKey] = err.message;
      }
    }
    return map;
  }, [blockingErrors]);

  const guideData = useMemo(
    () => toFilingGuideData(schema.guide, catalogEntry),
    [catalogEntry, schema.guide]
  );

  const updateField = (key: string, nextVal: FormFieldValue) => {
    setValues((prev) => ({ ...prev, [key]: nextVal }));
  };

  const handleSubmit = () => {
    if (
      blockingErrors.length > 0 ||
      missingRequiredAttachments.length > 0 ||
      missingRequiredStep2Fields.length > 0 ||
      !dscConfirmed
    ) {
      return;
    }

    const timestampIso = `${filingDate}T12:00:00.000Z`;
    const srn = generateDeterministicSrn(
      ledger.identity.cin || ledger.identity.name || 'UNASSIGNED',
      schema.formId,
      timestampIso
    );
    const attachedLabels = Object.values(selectedAttachments).map((a) => a.label);
    const daysDelayed = dueInfo.dueDate
      ? Math.max(0, diffDaysIso(dueInfo.dueDate, filingDate))
      : 0;

    const score = evaluateRubricScore({
      schema,
      values: resolvedValues,
      requiredAttachmentsTotal: requiredAttachments.length,
      requiredAttachmentsAttached:
        requiredAttachments.length - missingRequiredAttachments.length,
      errorsCount: blockingErrors.length,
      warningsCount: warnings.length,
      daysDelayed,
    });

    const newRecord: FilingRecord = {
      id: existingRecord?.id || `filing-${schema.formId}-${srn}`,
      form: schema.formCode as FilingFormCode,
      purpose: schema.filingPurpose(resolvedValues, ledger),
      eventDate,
      dueDate: dueInfo.dueDate || filingDate,
      filedDate: filingDate,
      status: 'filed',
      penalty: feeInfo.additionalFee,
      notes: `Filed via MCA Filing Desk. SRN: ${srn}. Rubric: ${score.total}/100. Fee note: ${feeInfo.displayLabel}.`,
      linkedAssignment: existingRecord?.linkedAssignment || schema.defaultLinkedAssignment,
      srn,
      fee: feeInfo.totalFee,
      attachments: attachedLabels,
      relatedModuleId: relatedModuleId || existingRecord?.relatedModuleId,
      dueDateSource: dueInfo.source,
    };

    const flatSnapshot: Record<string, string | number | boolean> = {};
    for (const [k, v] of Object.entries(resolvedValues)) {
      if (Array.isArray(v)) {
        flatSnapshot[k] = v.join(', ');
      } else {
        flatSnapshot[k] = v;
      }
    }

    const attempt: FormAttemptRecord = {
      id: `attempt-${schema.formId}-${srn}`,
      formId: schema.formId,
      formCode: schema.formCode,
      srn,
      cin: ledger.identity.cin || 'CIN Pending',
      filedAt: timestampIso,
      eventDate,
      dueDate: dueInfo.dueDate || filingDate,
      feeDisplay: feeInfo.displayLabel,
      feeTotal: feeInfo.totalFee,
      attachmentsCount: attachedLabels.length,
      attachedLabels,
      valuesSnapshot: flatSnapshot,
      score,
      role,
      warningsCount: warnings.length,
      lateDays: daysDelayed,
      relatedModuleId,
    };

    recordFilingAttempt(attempt);

    const mutation: LedgerMutation = {
      actorRole: role,
      assignmentId: newRecord.linkedAssignment,
      action: `Filed ${schema.formCode} (${srn})`,
      detail: `${newRecord.purpose} · Score ${score.total}/100 (${score.passed ? 'PASS' : 'REVIEW'})`,
      patch: (current) => {
        const existingIdx = current.filings.findIndex(
          (f) => f.id === newRecord.id
        );
        const nextFilings =
          existingIdx >= 0
            ? current.filings.map((f, idx) =>
                idx === existingIdx ? newRecord : f
              )
            : [newRecord, ...current.filings];

        const clearsSet = new Set(schema.clearsFlagTypes ?? []);
        const nextFlags = current.complianceFlags.map((fl) => {
          if (
            fl.type &&
            clearsSet.has(fl.type) &&
            !fl.resolved &&
            (fl.type !== 'form_due_notification' ||
              fl.title.toLowerCase().includes(schema.formCode.toLowerCase()))
          ) {
            return { ...fl, resolved: true };
          }
          return fl;
        });

        // If filed late, add an informational flag (not blocking)
        const extraFlags =
          daysDelayed > 0
            ? [
                {
                  id: `flag-late-${schema.formId}-${srn}`,
                  type: 'form_filed_late' as const,
                  severity: 'medium' as const,
                  source: 'ROC' as const,
                  title: `${schema.formCode} filed ${daysDelayed}d late (SRN ${srn})`,
                  detail: `Additional fee placeholder flagged VERIFY. Normal due date was ${dueInfo.dueDate}.`,
                  overdueDays: daysDelayed,
                  linkedAssignment: newRecord.linkedAssignment,
                  resolved: true,
                  createdAt: filingDate,
                },
              ]
            : [];

        return {
          filings: nextFilings,
          complianceFlags: [...extraFlags, ...nextFlags],
          ...(schema.formId === 'inc-27'
            ? {
                identity: {
                  ...current.identity,
                  conversionRef: `INC-27:${srn}`,
                },
              }
            : {}),
        };
      },
    };

    onCommitMutations([mutation]);
    setSubmittedResult({ record: newRecord, attempt });
    onSubmitted?.(newRecord, attempt);
  };

  const renderField = (field: FormField) => {
    const val = resolvedValues[field.key];
    const errorMsg = fieldErrorMap[field.key];
    const baseInputClass = `w-full rounded-lg border bg-[#090F1D] px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 ${
      errorMsg
        ? 'border-red-500/70 focus:ring-red-500/30'
        : 'border-[#2A3D5C] focus:border-[#38BDF8] focus:ring-[#38BDF8]/25'
    }`;

    if (field.type === 'computed') {
      const displayVal =
        typeof val === 'number'
          ? field.label.includes('₹')
            ? formatInr(val)
            : String(val)
          : String(val ?? '—');
      return (
        <div
          key={field.key}
          className="rounded-lg border border-[#1E2E4A] bg-[#0B1220] px-3 py-2.5"
        >
          <p className="text-[11px] font-medium text-slate-400">{field.label}</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#E7C878]">
            {displayVal}
          </p>
          {field.helpText && (
            <p className="mt-1 text-[11px] text-slate-500">{field.helpText}</p>
          )}
        </div>
      );
    }

    if (field.type === 'checkbox') {
      return (
        <label
          key={field.key}
          className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#22314B] bg-[#0B1220] px-3 py-2.5 text-xs text-slate-200 hover:border-[#365078] sm:col-span-2"
        >
          <input
            type="checkbox"
            checked={Boolean(val)}
            onChange={(e) => updateField(field.key, e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#090F1D] text-[#D4A448] focus:ring-[#D4A448]"
          />
          <span>
            {field.label}
            {field.required && <span className="ml-1 text-red-400">*</span>}
          </span>
        </label>
      );
    }

    if (field.type === 'file-from-ledger') {
      const options = getAttachmentOptionsWithFallback(
        ledger,
        field.ledgerSource || 'identity'
      );
      return (
        <div key={field.key} className="space-y-1">
          <label className="block text-[11px] font-semibold text-slate-300">
            {field.label}
            {field.required && <span className="ml-1 text-red-400">*</span>}
          </label>
          <select
            value={String(val ?? '')}
            onChange={(e) => updateField(field.key, e.target.value)}
            className={baseInputClass}
          >
            <option value="">Select record from ledger…</option>
            {options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          {field.helpText && (
            <p className="text-[11px] text-slate-500">{field.helpText}</p>
          )}
          {errorMsg && <p className="text-[11px] text-red-300">{errorMsg}</p>}
        </div>
      );
    }

    return (
      <div
        key={field.key}
        className={field.type === 'textarea' ? 'space-y-1 sm:col-span-2' : 'space-y-1'}
      >
        <label className="block text-[11px] font-semibold text-slate-300">
          {field.label}
          {field.required && <span className="ml-1 text-red-400">*</span>}
        </label>
        {field.type === 'dropdown' ? (
          <select
            value={String(val ?? '')}
            onChange={(e) => updateField(field.key, e.target.value)}
            className={baseInputClass}
          >
            {(field.options ?? []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : field.type === 'textarea' ? (
          <textarea
            rows={3}
            value={String(val ?? '')}
            onChange={(e) => updateField(field.key, e.target.value)}
            placeholder={field.placeholder}
            className={baseInputClass}
          />
        ) : (
          <input
            type={field.type === 'amount' || field.type === 'number' ? 'number' : field.type}
            min={field.min}
            max={field.max}
            value={String(val ?? '')}
            readOnly={field.readOnly}
            onChange={(e) => {
              const raw = e.target.value;
              if (field.type === 'number' || field.type === 'amount') {
                updateField(field.key, raw === '' ? '' : Number(raw));
              } else {
                updateField(field.key, raw);
              }
            }}
            placeholder={field.placeholder}
            className={baseInputClass}
          />
        )}
        {field.helpText && (
          <p className="text-[11px] text-slate-500">{field.helpText}</p>
        )}
        {errorMsg && <p className="text-[11px] text-red-300">{errorMsg}</p>}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#22314B] bg-[#0F1829] px-5 py-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onClose}
            className="mt-0.5 inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#2A3D5C] px-2.5 text-xs font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#18243A] px-2 py-0.5 font-mono text-xs font-bold text-[#E7C878]">
                {schema.formCode}
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                {schema.section} · {schema.version}
              </span>
              {schema.status === 'VERIFY' && (
                <span className="rounded border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-200">
                  ⚑ Verify against current MCA/ICAI
                </span>
              )}
            </div>
            <h2 className="mt-1 text-base font-semibold text-white">{schema.title}</h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowGuideDrawer(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-3.5 text-xs font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/20"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Filing Guide</span>
        </button>
      </div>

      {/* 5-Step Progress Bar */}
      <nav aria-label="Form Builder Steps" className="grid grid-cols-5 gap-2">
        {WIZARD_STEPS.map((s) => {
          const active = step === s.id;
          const completed = step > s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors ${
                active
                  ? 'border-[#D4A448] bg-[#D4A448]/15 text-white'
                  : completed
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-[#1E2E4A] bg-[#0B1220] text-slate-400 hover:border-[#2E4263]'
              }`}
            >
              <span className="font-mono text-xs font-semibold opacity-85">
                STEP {s.id}
              </span>
              <span className="mt-0.5 hidden text-sm font-semibold sm:inline">
                {s.label}
              </span>
              <span className="mt-0.5 text-xs font-semibold sm:hidden">
                {s.short}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Main Step Panel */}
      <div className="rounded-2xl border border-[#22314B] bg-[#0F1829] p-5 sm:p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Building2 className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
              <span>Step 1 · Auto-Populated Company Details (Read-Only from Ledger)</span>
            </div>
            <p className="text-xs text-slate-400">
              In MCA V3, master data is pre-filled from CIN. Verify these values match your statutory registers before continuing.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Company Name', value: ledger.identity.name },
                { label: 'CIN', value: ledger.identity.cin || 'Pending Incorporation' },
                { label: 'Company Status', value: ledger.identity.status },
                { label: 'Type', value: ledger.identity.type === 'Pvt' ? 'Private Limited' : 'Public Limited' },
                { label: 'Financial Year', value: ledger.financials.pnl.fiscalYear },
                { label: 'Registered Office', value: ledger.identity.registeredOfficeAddress },
                ...(schema.companyDetailFields ?? []).map((f) => ({
                  label: f.label,
                  value: f.getValue(ledger),
                })),
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#1E2E4A] bg-[#0B1220] px-3.5 py-2.5"
                >
                  <p className="text-[11px] text-slate-400">{item.label}</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Step 2 · Event Details &amp; Statutory Calculations
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Complete event fields accurately. Inline and cross-field validations run continuously.
              </p>
            </div>

            {schema.sections.map((section) => (
              <section
                key={section.id}
                className="space-y-3 rounded-xl border border-[#1E2E4A] bg-[#0B1220]/70 p-4"
              >
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-[#E7C878]">
                    {section.title}
                  </h4>
                  {section.description && (
                    <p className="mt-0.5 text-xs text-slate-400">{section.description}</p>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {section.fields.map((field) => renderField(field))}
                </div>
              </section>
            ))}

            {(blockingErrors.length > 0 || warnings.length > 0) && (
              <div className="space-y-2">
                {blockingErrors.map((err) => (
                  <div
                    key={err.ruleId}
                    className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                    <span>
                      <strong>Error:</strong> {err.message}
                    </span>
                  </div>
                ))}
                {warnings.map((warn) => (
                  <div
                    key={warn.ruleId}
                    className="flex items-start gap-2 rounded-lg border border-amber-500/35 bg-amber-950/30 px-3 py-2 text-xs text-amber-100"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>
                      <strong>Warning:</strong> {warn.message}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Paperclip className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
              <span>Step 3 · Attach Documents from Company Ledger</span>
            </div>
            <p className="text-xs text-slate-400">
              Select the matching record from the company ledger for each attachment. Missing mandatory attachments block submission.
            </p>

            <div className="space-y-3">
              {schema.attachments.map((att) => {
                const isReq =
                  att.required ||
                  (att.requiredWhen ? att.requiredWhen(resolvedValues, ledger) : false);
                const options = getAttachmentOptionsWithFallback(
                  ledger,
                  att.ledgerSource,
                  att.sampleDocumentLabel
                );
                const chosen = selectedAttachments[att.id];

                return (
                  <div
                    key={att.id}
                    className={`rounded-xl border p-4 ${
                      chosen
                        ? 'border-emerald-500/40 bg-emerald-950/20'
                        : isReq
                          ? 'border-amber-500/35 bg-[#0B1220]'
                          : 'border-[#1E2E4A] bg-[#0B1220]'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {att.label}
                          {isReq ? (
                            <span className="ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-200">
                              REQUIRED
                            </span>
                          ) : (
                            <span className="ml-2 rounded bg-slate-700/60 px-2 py-0.5 text-xs text-slate-200">
                              OPTIONAL
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {att.description} · {att.acceptedFormats.join('/')} · {att.maxSizeLabel}
                        </p>
                      </div>
                      {chosen && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <select
                        value={chosen?.optionId || ''}
                        onChange={(e) => {
                          const opt = options.find((o) => o.id === e.target.value);
                          if (!opt) {
                            setSelectedAttachments((prev) => {
                              const next = { ...prev };
                              delete next[att.id];
                              return next;
                            });
                          } else {
                            setSelectedAttachments((prev) => ({
                              ...prev,
                              [att.id]: { optionId: opt.id, label: opt.label },
                            }));
                          }
                        }}
                        className="min-w-[240px] flex-1 rounded-lg border border-[#2A3D5C] bg-[#090F1D] px-3 py-2 text-xs text-white focus:border-[#38BDF8] focus:outline-none"
                      >
                        <option value="">Choose ledger document…</option>
                        {options.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label} ({opt.date})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FileText className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
              <span>Step 4 · Document Preview — {schema.formCode}</span>
            </div>

            <div className="rounded-xl border border-slate-300 bg-white p-5 text-slate-900 shadow-inner">
              <div className="border-b border-slate-200 pb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Ministry of Corporate Affairs · Practice Preview ({schema.version})
                </p>
                <h3 className="mt-1 text-base font-bold text-[#0F2942]">
                  FORM {schema.formCode} — {schema.title}
                </h3>
                <p className="text-xs text-slate-600">
                  {schema.section} · {schema.rulesRef}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                <div>
                  <span className="text-slate-500">Company:</span>{' '}
                  <strong>{ledger.identity.name}</strong>
                </div>
                <div>
                  <span className="text-slate-500">CIN:</span>{' '}
                  <strong className="font-mono">{ledger.identity.cin || 'Pending'}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Event Date:</span>{' '}
                  <strong>{formatDisplayDate(eventDate)}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Computed Due Date:</span>{' '}
                  <strong>{formatDisplayDate(dueInfo.dueDate)}</strong>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-200 pt-3">
                <p className="text-[11px] font-bold uppercase text-slate-600">
                  Entered Form Values
                </p>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                  {schema.sections.flatMap((s) =>
                    s.fields.map((f) => {
                      const raw = resolvedValues[f.key];
                      const display =
                        typeof raw === 'boolean'
                          ? raw
                            ? 'Yes (Confirmed)'
                            : 'No'
                          : typeof raw === 'number' &&
                              (f.type === 'amount' || f.label.includes('₹'))
                            ? formatInr(raw)
                            : String(raw ?? '—');
                      return (
                        <div key={f.key} className="flex justify-between gap-2 border-b border-slate-100 pb-1">
                          <dt className="text-slate-500">{f.label}</dt>
                          <dd className="text-right font-semibold text-slate-800">{display}</dd>
                        </div>
                      );
                    })
                  )}
                </dl>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3 text-xs">
                <p className="text-[11px] font-bold uppercase text-slate-600">
                  Attached Documents ({Object.keys(selectedAttachments).length})
                </p>
                <ul className="mt-1 list-disc pl-5 text-slate-700">
                  {Object.values(selectedAttachments).map((a) => (
                    <li key={a.optionId}>{a.label}</li>
                  ))}
                  {Object.keys(selectedAttachments).length === 0 && (
                    <li className="text-red-600">No attachments selected yet.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
              <span>Step 5 · Fee Check, Pre-Flight &amp; Submit</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#1E2E4A] bg-[#0B1220] p-4">
                <p className="text-[11px] text-slate-400">Due Date Window</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#E7C878]">
                  {dueInfo.dueDate ? formatDisplayDate(dueInfo.dueDate) : 'Event-driven'}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">{dueInfo.label}</p>
                {dueInfo.condonationNote && (
                  <p className="mt-1.5 text-[11px] text-amber-200">
                    {dueInfo.condonationNote}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[#1E2E4A] bg-[#0B1220] p-4">
                <p className="text-[11px] text-slate-400">
                  Estimated Fee (⚑ Verify against current MCA/ICAI)
                </p>
                <p
                  className={`mt-1 text-sm font-bold ${
                    feeInfo.isOverdue ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  {feeInfo.displayLabel}
                </p>
                <p className="mt-1 text-[11px] text-amber-100/90">
                  This amount / deadline is marked VERIFY — confirm against the current MCA V3 fee schedule before relying on it.
                </p>
              </div>
            </div>

            {(blockingErrors.length > 0 ||
              missingRequiredAttachments.length > 0 ||
              missingRequiredStep2Fields.length > 0) && (
              <div className="space-y-2 rounded-xl border border-red-500/40 bg-red-950/35 p-4 text-xs text-red-200">
                <p className="font-semibold text-red-300">
                  Cannot submit yet — resolve these items first:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  {missingRequiredStep2Fields.map((f) => (
                    <li key={f.key}>Missing required field: {f.label}</li>
                  ))}
                  {blockingErrors.map((err) => (
                    <li key={err.ruleId}>{err.message}</li>
                  ))}
                  {missingRequiredAttachments.map((att) => (
                    <li key={att.id}>Missing mandatory attachment: {att.label}</li>
                  ))}
                </ul>
              </div>
            )}

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#2A3D5C] bg-[#0B1220] p-4 text-xs text-slate-200">
              <input
                type="checkbox"
                checked={dscConfirmed}
                onChange={(e) => setDscConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#090F1D] text-[#D4A448]"
              />
              <span>
                I verify all particulars and linked ledger attachments are accurate and ready for mock DSC signature &amp; deterministic SRN generation.
              </span>
            </label>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E2E4A] pt-4">
          <button
            type="button"
            onClick={() => (step > 1 ? setStep(step - 1) : onClose())}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#2A3D5C] px-4 text-xs font-semibold text-slate-200 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{step > 1 ? 'Previous Step' : 'Cancel'}</span>
          </button>

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#38BDF8] px-5 text-xs font-semibold text-[#082F49] hover:bg-[#7DD3FC]"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              disabled={
                !dscConfirmed ||
                blockingErrors.length > 0 ||
                missingRequiredAttachments.length > 0 ||
                missingRequiredStep2Fields.length > 0
              }
              onClick={handleSubmit}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] transition hover:bg-[#E7C878] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Submit &amp; Generate SRN</span>
            </button>
          )}
        </div>
      </div>

      {/* Right-Side Filing Guide Drawer (Reuses FilingGuide.tsx) */}
      {showGuideDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Guide for ${schema.formCode}`}
        >
          <div className="flex h-full w-full max-w-2xl flex-col bg-[#F8FAFC] text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#0F2942] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
                <span>{schema.formCode} Filing Guide</span>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideDrawer(false)}
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="Close guide drawer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <FilingGuide
                guide={guideData}
                onStartPractice={() => setShowGuideDrawer(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal after Submission */}
      {submittedResult && (
        <FormReceipt
          open
          companyName={ledger.identity.name}
          cin={ledger.identity.cin}
          formCode={schema.formCode}
          formTitle={schema.title}
          filingRecord={submittedResult.record}
          attempt={submittedResult.attempt}
          onClose={() => {
            setSubmittedResult(null);
            onClose();
          }}
          onBackToDashboard={() => {
            setSubmittedResult(null);
            onClose();
          }}
          onOpenGuide={() => {
            setShowGuideDrawer(true);
          }}
        />
      )}
    </div>
  );
};

export default FormBuilder;
