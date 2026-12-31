import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FolderOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  FindingRecordInput,
  HintLevel,
  PersistedFinalAttempt,
} from '../data/final/types';
import {
  getAuditDeskVariant,
  type AuditDeskVariantIndex,
} from '../data/inter/specialized-audit-desk';
import {
  CalculationPanel,
  ConceptRefresherCard,
  DebriefPanel,
  DecisionPanel,
  ExhibitViewer,
  TestingWorkbookPanel,
  WrittenReportPanel,
  createFreshAttempt,
  evaluateCaseAttempt,
  readLocalStorageJson,
  removeLocalStorageKey,
  writeLocalStorageJson,
} from './final-engine';

export type ExtendedDeskStage =
  | 'docs'
  | 'risk'
  | 'testing'
  | 'memo'
  | 'debrief';

export interface AuditDeskExtendedPanelProps {
  variantIndex: AuditDeskVariantIndex;
  slotKey: string;
  onStartNextPlaythrough: () => void;
  onBackToWps: () => void;
  onReturnHome: () => void;
}

export function buildExtendedAttemptStorageKey(
  slotKey: string,
  caseId: string
): string {
  return `ca_inter_audit_desk_ext_v1::${slotKey}::${caseId}`;
}

export function clearExtendedAttemptForSlot(slotKey: string): void {
  removeLocalStorageKey(
    buildExtendedAttemptStorageKey(slotKey, getAuditDeskVariant(0).id)
  );
  removeLocalStorageKey(
    buildExtendedAttemptStorageKey(slotKey, getAuditDeskVariant(1).id)
  );
}

function loadOrCreateAttempt(
  storageKey: string,
  variantIndex: AuditDeskVariantIndex
): PersistedFinalAttempt {
  const caseData = getAuditDeskVariant(variantIndex);
  const fresh = createFreshAttempt(caseData);
  const { value } = readLocalStorageJson<Partial<PersistedFinalAttempt> | null>(
    storageKey,
    null
  );
  if (value && value.caseId === caseData.id) {
    return {
      ...fresh,
      ...value,
      flaggedExhibitIds: Array.isArray(value.flaggedExhibitIds)
        ? value.flaggedExhibitIds
        : fresh.flaggedExhibitIds,
      selectedSampleIds: Array.isArray(value.selectedSampleIds)
        ? value.selectedSampleIds
        : fresh.selectedSampleIds,
      exhibitNotes: value.exhibitNotes ?? fresh.exhibitNotes,
      calculationInputs: value.calculationInputs ?? fresh.calculationInputs,
      decisionResponses: value.decisionResponses ?? fresh.decisionResponses,
      writtenResponses: value.writtenResponses ?? fresh.writtenResponses,
      testingFindings: value.testingFindings ?? fresh.testingFindings,
      unlockedHintLevels: value.unlockedHintLevels ?? fresh.unlockedHintLevels,
    };
  }
  return fresh;
}

export const AuditDeskExtendedPanel: React.FC<AuditDeskExtendedPanelProps> = ({
  variantIndex,
  slotKey,
  onStartNextPlaythrough,
  onBackToWps,
  onReturnHome,
}) => {
  const caseData = useMemo(
    () => getAuditDeskVariant(variantIndex),
    [variantIndex]
  );
  const storageKey = useMemo(
    () => buildExtendedAttemptStorageKey(slotKey, caseData.id),
    [slotKey, caseData.id]
  );

  const [stage, setStage] = useState<ExtendedDeskStage>('docs');
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);
  const [attempt, setAttempt] = useState<PersistedFinalAttempt>(() =>
    loadOrCreateAttempt(storageKey, variantIndex)
  );

  useEffect(() => {
    setAttempt(loadOrCreateAttempt(storageKey, variantIndex));
    setStage('docs');
  }, [storageKey, variantIndex]);

  useEffect(() => {
    writeLocalStorageJson(storageKey, {
      ...attempt,
      lastSavedAt: new Date().toISOString(),
    });
  }, [storageKey, attempt]);

  useEffect(() => {
    if (attempt.submittedToDebrief) return;
    const timer = window.setInterval(() => {
      setAttempt((prev) =>
        prev.submittedToDebrief
          ? prev
          : { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 }
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [attempt.submittedToDebrief]);

  const scoreReport = useMemo(
    () => evaluateCaseAttempt(caseData, attempt, 'inter'),
    [caseData, attempt]
  );

  const riskCalculations = useMemo(
    () => caseData.calculations.filter((c) => c.stage === 'risk-materiality'),
    [caseData]
  );
  const testingCalculations = useMemo(
    () => caseData.calculations.filter((c) => c.stage === 'testing'),
    [caseData]
  );
  const riskDecisions = useMemo(
    () => caseData.decisions.filter((d) => d.stage === 'risk-materiality'),
    [caseData]
  );
  const discussionDecisions = useMemo(
    () => caseData.decisions.filter((d) => d.stage === 'confrontation'),
    [caseData]
  );

  const readOnly = attempt.submittedToDebrief;
  const timePlan = caseData.stageTimePlanMinutes ?? {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 6,
    testing: 18,
    confrontation: 4,
    'written-report': 11,
    debrief: 5,
  };
  const totalMinutes = Object.values(timePlan).reduce((s, n) => s + n, 0);

  const handleOpenRefresher = () => {
    setAttempt((prev) =>
      prev.conceptRefresherOpened ? prev : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockHint = (key: string, level: HintLevel) => {
    setAttempt((prev) => {
      const current = prev.unlockedHintLevels?.[key] ?? 0;
      if (level <= current) return prev;
      return {
        ...prev,
        unlockedHintLevels: { ...(prev.unlockedHintLevels ?? {}), [key]: level },
      };
    });
  };

  const handleToggleFlag = (exhibitId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const exists = prev.flaggedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        flaggedExhibitIds: exists
          ? prev.flaggedExhibitIds.filter((id) => id !== exhibitId)
          : [...prev.flaggedExhibitIds, exhibitId],
      };
    });
  };

  const handleUpdateNote = (exhibitId: string, note: string) => {
    if (readOnly) return;
    setAttempt((prev) => ({
      ...prev,
      exhibitNotes: { ...prev.exhibitNotes, [exhibitId]: note },
    }));
  };

  const handleUpdateCalculation = (calcId: string, value: string) => {
    if (readOnly) return;
    setAttempt((prev) => ({
      ...prev,
      calculationInputs: { ...prev.calculationInputs, [calcId]: value },
    }));
  };

  const handleSelectDecisionOption = (decisionId: string, optionId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.decisionResponses[decisionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [decisionId]: { ...existing, selectedOptionId: optionId },
        },
      };
    });
  };

  const handleToggleDecisionExhibit = (decisionId: string, exhibitId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.decisionResponses[decisionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const exists = existing.citedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [decisionId]: {
            ...existing,
            citedExhibitIds: exists
              ? existing.citedExhibitIds.filter((id) => id !== exhibitId)
              : [...existing.citedExhibitIds, exhibitId],
          },
        },
      };
    });
  };

  const handleToggleSample = (sampleId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const exists = prev.selectedSampleIds.includes(sampleId);
      return {
        ...prev,
        selectedSampleIds: exists
          ? prev.selectedSampleIds.filter((id) => id !== sampleId)
          : [...prev.selectedSampleIds, sampleId],
      };
    });
  };

  const handleUpdateFinding = (
    slotId: string,
    field: keyof FindingRecordInput,
    value: string
  ) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.testingFindings[slotId] ?? {
        condition: '',
        criteria: '',
        effect: '',
      };
      return {
        ...prev,
        testingFindings: {
          ...prev.testingFindings,
          [slotId]: { ...existing, [field]: value },
        },
      };
    });
  };

  const handleUpdateWritten = (questionId: string, answerText: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, answerText },
        },
      };
    });
  };

  const handleSubmitWritten = (questionId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, submitted: true },
        },
      };
    });
  };

  const handleToggleRubric = (questionId: string, rubricId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      const exists = existing.checkedRubricIds.includes(rubricId);
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: {
            ...existing,
            checkedRubricIds: exists
              ? existing.checkedRubricIds.filter((id) => id !== rubricId)
              : [...existing.checkedRubricIds, rubricId],
          },
        },
      };
    });
  };

  const handleConfirmSelfAssessment = (questionId: string) => {
    if (readOnly) return;
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: { ...existing, selfAssessmentConfirmed: true },
        },
      };
    });
  };

  const handleCompleteDebrief = () => {
    setAttempt((prev) => ({
      ...prev,
      submittedToDebrief: true,
      currentStage: 'debrief',
    }));
    setStage('debrief');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1280px] w-full mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Top Pacing & Stage Ribbon */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-semibold text-[#0F766E]">
                {caseData.caseCode}
              </span>
              <span className="text-slate-300">·</span>
              <p className="text-xs font-semibold text-[#0F2942]">
                {caseData.title}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
              <Clock className="w-3.5 h-3.5 text-[#0F2942]" aria-hidden="true" />
              <span>Briefing {timePlan.briefing ?? 3}m</span>
              <span>·</span>
              <span>Documents {timePlan['exhibit-room'] ?? 12}m</span>
              <span>·</span>
              <span>Risk Assessment {timePlan['risk-materiality'] ?? 6}m</span>
              <span>·</span>
              <span>Testing {timePlan.testing ?? 18}m</span>
              <span>·</span>
              <span>Discussion {timePlan.confrontation ?? 4}m</span>
              <span>·</span>
              <span>Written Task {timePlan['written-report'] ?? 11}m</span>
              <span>·</span>
              <span>Debrief {timePlan.debrief ?? 5}m</span>
              <span className="text-[#0F766E] font-semibold">
                ({totalMinutes}m Plan)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-lg cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
              <span>Exhibits ({attempt.flaggedExhibitIds.length})</span>
            </button>
            <button
              type="button"
              onClick={onBackToWps}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Working Papers (WP-00A..WP-R3)</span>
            </button>
            <button
              type="button"
              onClick={onStartNextPlaythrough}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>New Engagement Run</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-slate-100 border border-slate-200 p-1 rounded-lg text-xs">
          {[
            { id: 'docs' as const, label: '1. Briefing & Documents' },
            { id: 'risk' as const, label: '2. Risk & Covenants' },
            { id: 'testing' as const, label: '3. Substantive Testing' },
            { id: 'memo' as const, label: '4. Discussion & Partner Memo' },
            { id: 'debrief' as const, label: '5. Debrief & Review' },
          ].map((tab) => {
            const active = stage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStage(tab.id)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0F2942] text-white font-semibold'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {stage !== 'debrief' && caseData.interSupport?.conceptRefresher && (
          <ConceptRefresherCard
            config={caseData.interSupport.conceptRefresher}
            hasOpened={Boolean(attempt.conceptRefresherOpened)}
            onOpenRefresher={handleOpenRefresher}
          />
        )}
      </section>

      {/* STAGE 1: BRIEFING & DOCUMENTS */}
      {stage === 'docs' && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-[#0F2942] shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-semibold text-[#0F766E]">
                STATUTORY ENGAGEMENT SYNTHESIS · {caseData.caseCode}
              </span>
              <span className="text-slate-500">{caseData.auditType}</span>
            </div>
            <div className="space-y-1.5">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                {caseData.briefing.clientName}
              </h2>
              <p className="text-sm font-medium text-[#0F766E]">
                {caseData.briefing.entityProfile}
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {caseData.briefing.background.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
              {caseData.briefing.financialSnapshot.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg bg-slate-50 border border-slate-200 p-3"
                >
                  <p className="text-[10px] font-mono uppercase text-slate-500">
                    {m.label}
                  </p>
                  <p className="text-xs font-semibold text-[#0F2942] mt-0.5 tabular-nums">
                    {m.value}
                  </p>
                  {m.sublabel && (
                    <p className="text-[11px] text-slate-500 mt-0.5">{m.sublabel}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-xs text-amber-950 leading-relaxed">
              {caseData.briefing.partnerMemo}
            </div>
          </section>

          <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="border-b border-slate-200 pb-3">
              <p className="text-xs font-mono text-[#0F766E] font-semibold">
                DOCUMENTS &amp; EVIDENCE ROOM ({timePlan['exhibit-room'] ?? 12} MIN)
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                Exhibits EX-01..EX-07 — Trial Balance, Confirmations, Gate Logs, RPTs &amp; Legal Pack
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Flag key statutory evidence packs (EX-01..EX-05), exclude routine factory/petty cash logs (EX-06..EX-07), and corroborate balances across multiple schedules.
              </p>
            </div>
            <ExhibitViewer
              exhibits={caseData.exhibits}
              flaggedExhibitIds={attempt.flaggedExhibitIds}
              exhibitNotes={attempt.exhibitNotes}
              onToggleFlag={handleToggleFlag}
              onUpdateNote={handleUpdateNote}
              mode="inter"
              readOnly={readOnly}
            />
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setStage('risk');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
              >
                <span>Proceed to Risk &amp; Covenants ({timePlan['risk-materiality'] ?? 6}m)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* STAGE 2: RISK & COVENANTS */}
      {stage === 'risk' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              RISK ASSESSMENT &amp; COVENANT BENCHMARKING ({timePlan['risk-materiality'] ?? 6} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Planning Materiality, Debt Covenant Ratios &amp; Cross-Document Risk Triage
            </h2>
          </div>

          <CalculationPanel
            questions={riskCalculations}
            values={attempt.calculationInputs}
            onChangeValue={handleUpdateCalculation}
            mode="inter"
            readOnly={readOnly}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
          />

          <DecisionPanel
            questions={riskDecisions}
            exhibits={caseData.exhibits}
            flaggedExhibitIds={attempt.flaggedExhibitIds}
            responses={attempt.decisionResponses}
            optionOrderMap={attempt.optionOrderMap}
            onSelectOption={handleSelectDecisionOption}
            onToggleCitedExhibit={handleToggleDecisionExhibit}
            mode="inter"
            readOnly={readOnly}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setStage('docs')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Exhibits</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('testing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
            >
              <span>Proceed to Substantive Testing ({timePlan.testing ?? 18}m)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 3: SUBSTANTIVE TESTING */}
      {stage === 'testing' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              SUBSTANTIVE TESTING &amp; AGGREGATION ({timePlan.testing ?? 18} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Quantified Adjustment Computations &amp; Condition / Criteria / Effect Workbook
            </h2>
          </div>

          <CalculationPanel
            questions={testingCalculations}
            values={attempt.calculationInputs}
            onChangeValue={handleUpdateCalculation}
            mode="inter"
            readOnly={readOnly}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
          />

          {caseData.testingWorkbook && (
            <TestingWorkbookPanel
              config={caseData.testingWorkbook}
              exhibits={caseData.exhibits}
              selectedSampleIds={attempt.selectedSampleIds}
              findings={attempt.testingFindings}
              onToggleSample={handleToggleSample}
              onUpdateFinding={handleUpdateFinding}
              mode="inter"
              readOnly={readOnly}
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setStage('risk')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Risk &amp; Covenants</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('memo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>Proceed to Discussion &amp; Partner Memo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 4: MANAGEMENT DISCUSSION & WRITTEN PARTNER MEMO */}
      {stage === 'memo' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              CLIENT DISCUSSION ({timePlan.confrontation ?? 4} MIN) &amp; END-OF-ENGAGEMENT PARTNER MEMO ({timePlan['written-report'] ?? 11} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Clearance Discussion &amp; Statutory Engagement Close-Out Memorandum
            </h2>
          </div>

          <DecisionPanel
            questions={discussionDecisions}
            exhibits={caseData.exhibits}
            flaggedExhibitIds={attempt.flaggedExhibitIds}
            responses={attempt.decisionResponses}
            optionOrderMap={attempt.optionOrderMap}
            onSelectOption={handleSelectDecisionOption}
            onToggleCitedExhibit={handleToggleDecisionExhibit}
            mode="inter"
            readOnly={readOnly}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
          />

          <WrittenReportPanel
            questions={caseData.writtenQuestions}
            responses={attempt.writtenResponses}
            onUpdateAnswer={handleUpdateWritten}
            onSubmitAnswer={handleSubmitWritten}
            onToggleRubricPoint={handleToggleRubric}
            onConfirmSelfAssessment={handleConfirmSelfAssessment}
            mode="inter"
            lockedForDebrief={readOnly}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setStage('testing')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Substantive Testing</span>
            </button>
            <button
              type="button"
              onClick={handleCompleteDebrief}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>Finalise &amp; Open Debrief ({timePlan.debrief ?? 5}m)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 5: DEBRIEF */}
      {stage === 'debrief' && (
        <section className="rounded-2xl bg-slate-950 border border-slate-800 p-5 sm:p-6">
          <DebriefPanel
            caseData={caseData}
            report={scoreReport}
            elapsedSeconds={attempt.elapsedSeconds}
            flaggedExhibitIds={attempt.flaggedExhibitIds}
            selectedSampleIds={attempt.selectedSampleIds}
            testingFindings={attempt.testingFindings}
            onReplay={onStartNextPlaythrough}
            onReturnHome={onReturnHome}
            returnLabel="Audit Hub"
            mode="inter"
          />
        </section>
      )}

      {/* EXHIBITS QUICK DRAWER */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kaveri Spinning Exhibits Drawer"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-200 bg-white text-[#0F172A] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F2942]">
                  {caseData.title} — Evidence Drawer (EX-01..EX-07)
                </h2>
                <p className="text-xs text-slate-500">
                  Cross-reference Trial Balance (EX-01), Confirmations/Clearing (EX-02), Physical/Gate Logs (EX-03), RPT/Covenants (EX-04), and Subsequent Events (EX-05).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Exhibits Drawer"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:text-[#0F2942] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={caseData.exhibits}
                flaggedExhibitIds={attempt.flaggedExhibitIds}
                exhibitNotes={attempt.exhibitNotes}
                onToggleFlag={handleToggleFlag}
                onUpdateNote={handleUpdateNote}
                mode="inter"
                readOnly={readOnly}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditDeskExtendedPanel;
