import React from 'react';
import { Calendar, Check, AlertTriangle } from 'lucide-react';
import type {
  ExecuteFilingSpec,
  ExecuteSubmission,
  FilingFormCode,
} from '../../types/corp/companyLedger';
import { formatDisplayDate } from './DeadlineEngine';

interface FilingSimulatorProps {
  spec: ExecuteFilingSpec;
  value: ExecuteSubmission;
  onChange: (next: ExecuteSubmission) => void;
  readOnly?: boolean;
}

export const FilingSimulator: React.FC<FilingSimulatorProps> = ({
  spec,
  value,
  onChange,
  readOnly = false,
}) => {
  const toggleForm = (code: FilingFormCode) => {
    if (readOnly) return;
    const exists = value.selectedForms.includes(code);
    const nextForms = exists
      ? value.selectedForms.filter((f) => f !== code)
      : [...value.selectedForms, code];
    onChange({ ...value, selectedForms: nextForms });
  };

  if (spec.mode === 'board-decision') {
    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-lg font-semibold text-white">{spec.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{spec.instructions}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#22314B] py-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{spec.eventLabel}:</span>
          </span>
          <span className="font-mono tabular-nums text-white">
            {formatDisplayDate(spec.eventDate)}
          </span>
        </div>

        <div className="space-y-3">
          {spec.decisionOptions?.map((opt) => {
            const selected = value.boardDecisionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={readOnly}
                onClick={() => onChange({ ...value, boardDecisionId: opt.id })}
                className={`w-full rounded-lg border p-4 text-left transition-colors ${
                  selected
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10'
                    : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">{opt.label}</p>
                    <p className="mt-1 text-sm text-slate-300">{opt.description}</p>
                  </div>
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? 'border-[#38BDF8] bg-[#38BDF8] text-[#090F1D]'
                        : 'border-slate-600'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-3 w-3" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {spec.expectedDaysFromEvent !== undefined && !spec.noDeadlineRequired && (
          <div className="space-y-2 border-t border-[#22314B] pt-4">
            <label
              htmlFor="board-deadline-input"
              className="block text-sm font-medium text-slate-200"
            >
              Verify Statutory Last Date ({spec.expectedDaysFromEvent} days from{' '}
              {formatDisplayDate(spec.eventDate)})
            </label>
            <input
              id="board-deadline-input"
              type="date"
              disabled={readOnly}
              value={value.calculatedDueDate}
              onChange={(e) =>
                onChange({ ...value, calculatedDueDate: e.target.value })
              }
              className="min-h-[42px] w-full max-w-xs rounded-lg border border-[#22314B] bg-[#090F1D] px-3 font-mono text-sm tabular-nums text-slate-100 focus:border-[#38BDF8] focus:outline-none"
            />
          </div>
        )}

        {spec.requireJustification && (
          <div className="space-y-2">
            <label
              htmlFor="board-justification"
              className="block text-sm font-medium text-slate-200"
            >
              Written Board Justification
            </label>
            <textarea
              id="board-justification"
              rows={3}
              disabled={readOnly}
              value={value.justificationText ?? ''}
              onChange={(e) =>
                onChange({ ...value, justificationText: e.target.value })
              }
              placeholder="Record the statutory and governance rationale for your vote..."
              className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-white">{spec.title}</h3>
        <p className="mt-1 text-sm text-slate-300">{spec.instructions}</p>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#22314B] py-3 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-[#D4A448]" aria-hidden="true" />
          <span>{spec.eventLabel}:</span>
        </span>
        <span className="font-mono tabular-nums text-white">
          {formatDisplayDate(spec.eventDate)}
        </span>
        {spec.expectedDaysFromEvent !== undefined && (
          <>
            <span aria-hidden="true">·</span>
            <span>Calculate exact due date from this event date</span>
          </>
        )}
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-medium text-slate-300">
          Select Applicable MCA Form(s) — watch for repealed or wrong-stage traps
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {spec.formOptions?.map((opt) => {
            const selected = value.selectedForms.includes(opt.code);
            return (
              <button
                key={opt.code}
                type="button"
                disabled={readOnly}
                onClick={() => toggleForm(opt.code)}
                className={`flex min-h-[52px] items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                  selected
                    ? 'border-[#D4A448] bg-[#D4A448]/10 text-white'
                    : 'border-[#22314B] bg-[#090F1D] text-slate-200 hover:border-slate-500'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold">{opt.code}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{opt.label}</p>
                  {readOnly && opt.isTrap && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-300">
                      <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Trap: {opt.trapReason}</span>
                    </p>
                  )}
                </div>
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    selected
                      ? 'border-[#D4A448] bg-[#D4A448] text-[#090F1D]'
                      : 'border-slate-600'
                  }`}
                  aria-hidden="true"
                >
                  {selected && <Check className="h-3 w-3" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {spec.expectedDaysFromEvent !== undefined && !spec.noDeadlineRequired && (
        <div className="grid gap-4 border-t border-[#22314B] pt-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="filing-due-date"
              className="block text-sm font-medium text-slate-200"
            >
              Calculated Statutory Due Date
            </label>
            <input
              id="filing-due-date"
              type="date"
              disabled={readOnly}
              value={value.calculatedDueDate}
              onChange={(e) =>
                onChange({ ...value, calculatedDueDate: e.target.value })
              }
              className="min-h-[42px] w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 font-mono text-sm tabular-nums text-slate-100 focus:border-[#D4A448] focus:outline-none"
            />
            <p className="text-xs text-slate-400">
              Count calendar days forward from {formatDisplayDate(spec.eventDate)}.
            </p>
          </div>

          {spec.secondaryDaysCheck && (
            <div className="space-y-1.5">
              <label
                htmlFor="secondary-days-check"
                className="block text-sm font-medium text-slate-200"
              >
                {spec.secondaryDaysCheck.label}
              </label>
              <input
                id="secondary-days-check"
                type="number"
                min={0}
                max={365}
                disabled={readOnly}
                value={value.secondaryDaysInput ?? ''}
                onChange={(e) =>
                  onChange({
                    ...value,
                    secondaryDaysInput: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="Enter total days"
                className="min-h-[42px] w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 font-mono text-sm tabular-nums text-slate-100 focus:border-[#D4A448] focus:outline-none"
              />
              <p className="text-xs text-slate-400">{spec.secondaryDaysCheck.hint}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
