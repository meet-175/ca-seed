import React, { useEffect, useState } from 'react';
import { ClipboardList, FileSearch } from 'lucide-react';
import type {
  CaseEngineMode,
  CaseExhibit,
  FindingRecordInput,
  TestingWorkbookConfig,
} from '../../data/final/types';
import { readLocalStorageJson, writeLocalStorageJson } from './storage';

export interface TestingWorkbookPanelProps {
  config: TestingWorkbookConfig;
  exhibits?: CaseExhibit[];
  /** Optional controlled sample list. Omit to run standalone inside any workbench. */
  selectedSampleIds?: string[];
  /** Optional controlled findings map. Omit to run standalone inside any workbench. */
  findings?: Record<string, FindingRecordInput>;
  onToggleSample?: (sampleId: string) => void;
  onUpdateFinding?: (
    slotId: string,
    field: keyof FindingRecordInput,
    value: string
  ) => void;
  storageKey?: string;
  onChange?: (state: {
    selectedSampleIds: string[];
    findings: Record<string, FindingRecordInput>;
  }) => void;
  mode?: CaseEngineMode;
  readOnly?: boolean;
}

export const TestingWorkbookPanel: React.FC<TestingWorkbookPanelProps> = ({
  config,
  exhibits = [],
  selectedSampleIds: controlledSamples,
  findings: controlledFindings,
  onToggleSample,
  onUpdateFinding,
  storageKey,
  onChange,
  mode = 'final',
  readOnly = false,
}) => {
  const [internalState, setInternalState] = useState<{
    selectedSampleIds: string[];
    findings: Record<string, FindingRecordInput>;
  }>(() => {
    if (!storageKey) return { selectedSampleIds: [], findings: {} };
    const saved = readLocalStorageJson<{
      selectedSampleIds?: string[];
      findings?: Record<string, FindingRecordInput>;
    }>(storageKey, {}).value;
    return {
      selectedSampleIds: Array.isArray(saved.selectedSampleIds)
        ? saved.selectedSampleIds
        : [],
      findings: saved.findings && typeof saved.findings === 'object' ? saved.findings : {},
    };
  });

  useEffect(() => {
    if (
      (controlledSamples !== undefined && controlledFindings !== undefined) ||
      !storageKey
    ) {
      return;
    }
    writeLocalStorageJson(storageKey, internalState);
  }, [controlledSamples, controlledFindings, internalState, storageKey]);

  const selectedSampleIds = controlledSamples ?? internalState.selectedSampleIds;
  const findings = controlledFindings ?? internalState.findings;
  const isInter = mode === 'inter';

  const selectedSet = new Set(selectedSampleIds);
  const exhibitById = new Map(exhibits.map((e) => [e.id, e]));

  const handleSampleToggle = (sampleId: string) => {
    if (readOnly) return;
    onToggleSample?.(sampleId);
    if (controlledSamples === undefined || onChange) {
      const exists = selectedSampleIds.includes(sampleId);
      const nextSamples = exists
        ? selectedSampleIds.filter((id) => id !== sampleId)
        : [...selectedSampleIds, sampleId];
      if (controlledSamples === undefined) {
        setInternalState((prev) => ({ ...prev, selectedSampleIds: nextSamples }));
      }
      onChange?.({ selectedSampleIds: nextSamples, findings });
    }
  };

  const handleFindingUpdate = (
    slotId: string,
    field: keyof FindingRecordInput,
    value: string
  ) => {
    if (readOnly) return;
    onUpdateFinding?.(slotId, field, value);
    if (controlledFindings === undefined || onChange) {
      const existing = findings[slotId] ?? { condition: '', criteria: '', effect: '' };
      const nextFindings = {
        ...findings,
        [slotId]: { ...existing, [field]: value },
      };
      if (controlledFindings === undefined) {
        setInternalState((prev) => ({ ...prev, findings: nextFindings }));
      }
      onChange?.({ selectedSampleIds, findings: nextFindings });
    }
  };

  return (
    <div className="space-y-8">
      {/* Part A: Audit Sample & Item Selection */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <FileSearch className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span>
              {isInter
                ? 'Pick Items to Check (Sample Testing)'
                : 'Substantive Sample & Item Testing'}
            </span>
          </h2>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {selectedSampleIds.length} of {config.sampleItems.length} items tested
          </span>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          {config.samplePrompt}
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900 divide-y divide-slate-800 overflow-hidden">
          {config.sampleItems.map((item) => {
            const isSelected = selectedSet.has(item.id);
            const linkedEx = exhibitById.get(item.linkedExhibitId);

            return (
              <div key={item.id} className="p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
                      <span className="text-sky-300 font-semibold">
                        {item.referenceCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.area}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-200">{item.recordedAmountLabel}</span>
                      {linkedEx && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Ref: {linkedEx.code}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-slate-100 leading-snug">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => handleSampleToggle(item.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'bg-sky-400/15 border-sky-400 text-sky-200'
                        : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-slate-500'
                    } ${readOnly ? 'opacity-65 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {isSelected ? 'Sample Tested' : 'Select for Testing'}
                  </button>
                </div>

                {isSelected && (
                  <div className="p-3.5 rounded-lg border border-slate-700/80 bg-slate-950 text-xs text-slate-200 leading-relaxed space-y-1">
                    <div className="font-mono text-slate-400">
                      {isInter
                        ? 'What Your Check Found'
                        : 'Vouching & Corroboration Working Paper Output'}
                    </div>
                    <p>{item.vouchingResult}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Part B: Structured Audit Finding Recorder (Condition, Criteria, Effect) */}
      {config.findingSlots.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>
                {isInter
                  ? 'Write Down What You Found (Fact · Rule · Impact)'
                  : 'Audit Findings Working Paper (Condition · Criteria · Effect)'}
              </span>
            </h2>
            <span className="text-xs text-slate-400">
              {isInter
                ? 'Compared with the model notes in Debrief'
                : 'Reviewed against examiner findings in Debrief'}
            </span>
          </div>

          <div className="space-y-4">
            {config.findingSlots.map((slot) => {
              const value: FindingRecordInput = findings[slot.id] ?? {
                condition: '',
                criteria: '',
                effect: '',
              };

              return (
                <article
                  key={slot.id}
                  className="p-5 rounded-xl border border-slate-800 bg-slate-900 space-y-4"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-white">{slot.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {slot.prompt}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={`finding-condition-${slot.id}`}
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Condition (What was found)
                      </label>
                      <textarea
                        id={`finding-condition-${slot.id}`}
                        rows={4}
                        disabled={readOnly}
                        value={value.condition}
                        onChange={(e) =>
                          handleFindingUpdate(slot.id, 'condition', e.target.value)
                        }
                        placeholder={
                          slot.conditionPlaceholder ??
                          'State the factual discrepancy observed in the exhibits and sample testing...'
                        }
                        className="w-full p-3 text-xs text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md leading-relaxed focus:outline-none focus:border-sky-400 disabled:opacity-60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`finding-criteria-${slot.id}`}
                        className="block text-xs font-semibold text-slate-200"
                      >
                        {isInter ? 'Criteria (Rule / SA / AS)' : 'Criteria (SA / Ind AS / Law)'}
                      </label>
                      <textarea
                        id={`finding-criteria-${slot.id}`}
                        rows={4}
                        disabled={readOnly}
                        value={value.criteria}
                        onChange={(e) =>
                          handleFindingUpdate(slot.id, 'criteria', e.target.value)
                        }
                        placeholder={
                          slot.criteriaPlaceholder ??
                          'Cite the applicable SA, AS/Ind AS, Schedule III, or Companies Act requirement...'
                        }
                        className="w-full p-3 text-xs text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md leading-relaxed focus:outline-none focus:border-sky-400 disabled:opacity-60"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={`finding-effect-${slot.id}`}
                        className="block text-xs font-semibold text-slate-200"
                      >
                        {isInter ? 'Effect (Impact on Accounts)' : 'Effect (Financial & Liability Impact)'}
                      </label>
                      <textarea
                        id={`finding-effect-${slot.id}`}
                        rows={4}
                        disabled={readOnly}
                        value={value.effect}
                        onChange={(e) =>
                          handleFindingUpdate(slot.id, 'effect', e.target.value)
                        }
                        placeholder={
                          slot.effectPlaceholder ??
                          'Quantify misstatement impact vs. materiality and required action...'
                        }
                        className="w-full p-3 text-xs text-slate-100 placeholder:text-slate-500 bg-slate-950 border border-slate-800 rounded-md leading-relaxed focus:outline-none focus:border-sky-400 disabled:opacity-60"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
