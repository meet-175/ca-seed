import React from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import type {
  DocumentSubmission,
  DocumentWorkspaceSpec,
} from '../../types/corp/companyLedger';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';

interface DocumentWorkspaceProps {
  spec: DocumentWorkspaceSpec;
  value: DocumentSubmission;
  onChange: (next: DocumentSubmission) => void;
  readOnly?: boolean;
}

export const DocumentWorkspace: React.FC<DocumentWorkspaceProps> = ({
  spec,
  value,
  onChange,
  readOnly = false,
}) => {
  if (spec.mode === 'draft') {
    const text = value.draftText ?? '';
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;

    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-lg font-semibold text-white">{spec.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{spec.instructions}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            Mode: Typed Drafting · Suggested minimum {spec.suggestedMinWords} words
          </span>
          <span className="font-mono tabular-nums text-slate-300">
            {words} words
          </span>
        </div>

        {!readOnly && spec.starterTemplate && !text && (
          <button
            type="button"
            onClick={() => onChange({ ...value, draftText: spec.starterTemplate })}
            className="text-xs font-medium text-[#D4A448] underline underline-offset-4 hover:text-[#E2B864]"
          >
            Insert starter heading
          </button>
        )}

        <textarea
          value={text}
          disabled={readOnly}
          onChange={(e) => onChange({ ...value, draftText: e.target.value })}
          placeholder={spec.placeholder}
          rows={7}
          className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none disabled:opacity-70"
        />

        <div className="rounded-lg border border-[#22314B] bg-[#0C1424] p-4">
          <p className="mb-3 text-xs font-medium text-slate-300">
            Document Accuracy Rubric Criteria (20 pts{CORP_DIFFICULTY_PROFILE.showLiveKeywordHints ? '' : ' · evaluated at Review'})
          </p>
          <ul className="space-y-2 text-xs">
            {spec.criteria.map((c) => {
              const lower = text.toLowerCase();
              const matched = c.keywords.some((kw) => lower.includes(kw.toLowerCase()));
              const showStatus = CORP_DIFFICULTY_PROFILE.showLiveKeywordHints || readOnly;
              return (
                <li
                  key={c.id}
                  className="flex items-start justify-between gap-3 border-b border-[#1A263D] pb-2 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-start gap-2">
                    {showStatus && (
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                          matched
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-slate-700/50 text-slate-500'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    <div>
                      <span className={showStatus && matched ? 'text-emerald-300' : 'text-slate-300'}>
                        {c.label}
                      </span>
                      {showStatus && !matched && (
                        <p className="mt-0.5 text-slate-500">{c.feedbackHint}</p>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono tabular-nums text-slate-400">
                    {c.weight} pts
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    );
  }

  if (spec.mode === 'template') {
    const vals = value.templateValues ?? {};
    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-lg font-semibold text-white">{spec.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{spec.instructions}</p>
        </div>

        <div className="space-y-4">
          {spec.fields.map((field) => (
            <div key={field.id} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor={`tpl-${field.id}`}
                  className="text-sm font-medium text-slate-200"
                >
                  {field.label}
                </label>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {field.weight} pts
                </span>
              </div>
              {field.type === 'select' ? (
                <select
                  id={`tpl-${field.id}`}
                  disabled={readOnly}
                  value={vals[field.id] ?? ''}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      templateValues: { ...vals, [field.id]: e.target.value },
                    })
                  }
                  className="min-h-[42px] w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 text-sm text-slate-100 focus:border-[#D4A448] focus:outline-none"
                >
                  <option value="">Select an option</option>
                  {field.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={`tpl-${field.id}`}
                  disabled={readOnly}
                  rows={3}
                  value={vals[field.id] ?? ''}
                  placeholder={field.placeholder}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      templateValues: { ...vals, [field.id]: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                />
              ) : (
                <input
                  id={`tpl-${field.id}`}
                  type={field.type}
                  disabled={readOnly}
                  value={vals[field.id] ?? ''}
                  placeholder={field.placeholder}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      templateValues: { ...vals, [field.id]: e.target.value },
                    })
                  }
                  className="min-h-[42px] w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none"
                />
              )}
              <p className="text-xs text-slate-400">{field.hint}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // error-id mode
  const flagged = new Set(value.flaggedErrorIds ?? []);
  const toggleItem = (id: string) => {
    if (readOnly) return;
    const next = new Set(flagged);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChange({ ...value, flaggedErrorIds: Array.from(next) });
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-white">{spec.title}</h3>
        <p className="mt-1 text-sm text-slate-300">{spec.instructions}</p>
      </div>

      <div className="space-y-3">
        {spec.items.map((item) => {
          const isSelected = flagged.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              disabled={readOnly}
              onClick={() => toggleItem(item.id)}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? 'border-red-500/70 bg-red-950/25'
                  : 'border-[#22314B] bg-[#090F1D] hover:border-slate-500'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">
                    {item.clauseTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {item.excerpt}
                  </p>
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-medium whitespace-nowrap ${
                    isSelected ? 'text-red-300' : 'text-slate-400'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Flagged as defective</span>
                    </>
                  ) : (
                    <span>Mark defective</span>
                  )}
                </span>
              </div>
              {readOnly && (
                <p
                  className={`mt-2 border-t border-[#22314B] pt-2 text-xs ${
                    item.isDefective ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  {item.isDefective ? 'Actual defect: ' : 'Valid clause: '}
                  {item.defectExplanation}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {spec.draftFixPrompt && (
        <div className="space-y-2 border-t border-[#22314B] pt-5">
          <label
            htmlFor="fix-draft-text"
            className="block text-sm font-medium text-slate-200"
          >
            {spec.draftFixPrompt}
          </label>
          <textarea
            id="fix-draft-text"
            disabled={readOnly}
            rows={5}
            value={value.fixText ?? ''}
            placeholder={spec.draftFixPlaceholder}
            onChange={(e) => onChange({ ...value, fixText: e.target.value })}
            className="w-full rounded-lg border border-[#22314B] bg-[#090F1D] px-4 py-3 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#D4A448] focus:outline-none disabled:opacity-70"
          />
          {spec.draftFixKeywords && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              {spec.draftFixKeywords.map((k) => {
                const showStatus = CORP_DIFFICULTY_PROFILE.showLiveKeywordHints || readOnly;
                const hit = k.keywords.some((kw) =>
                  (value.fixText ?? '').toLowerCase().includes(kw.toLowerCase())
                );
                return (
                  <span
                    key={k.label}
                    className={showStatus && hit ? 'text-emerald-400' : 'text-slate-400'}
                  >
                    {showStatus ? (hit ? 'Covered: ' : 'Missed: ') : 'Criterion: '}
                    {k.label} ({k.weight} pts)
                  </span>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
