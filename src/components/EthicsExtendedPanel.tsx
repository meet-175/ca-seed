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
import { SPECIALIZED_ETHICS_EXTENSION } from '../data/inter/clause-checker-ethics';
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

export type EthicsExtendedStage =
  | 'docs'
  | 'risk'
  | 'testing'
  | 'memo'
  | 'debrief';

export interface EthicsExtendedPanelProps {
  slotKey?: string;
  onBackToDrill: () => void;
  onReturnHome?: () => void;
}

export function buildEthicsAttemptStorageKey(slotKey = 'default'): string {
  return `ca_inter_ethics_ext_v1::${slotKey}`;
}

export function clearEthicsExtendedAttemptForSlot(slotKey = 'default'): void {
  removeLocalStorageKey(buildEthicsAttemptStorageKey(slotKey));
}

function loadOrCreateAttempt(storageKey: string): PersistedFinalAttempt {
  const caseData = SPECIALIZED_ETHICS_EXTENSION;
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

export const EthicsExtendedPanel: React.FC<EthicsExtendedPanelProps> = ({
  slotKey = 'default',
  onBackToDrill,
  onReturnHome,
}) => {
  const caseData = SPECIALIZED_ETHICS_EXTENSION;
  const storageKey = useMemo(
    () => buildEthicsAttemptStorageKey(slotKey),
    [slotKey]
  );

  const [stage, setStage] = useState<EthicsExtendedStage>('docs');
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);
  const [attempt, setAttempt] = useState<PersistedFinalAttempt>(() =>
    loadOrCreateAttempt(storageKey)
  );

  useEffect(() => {
    setAttempt(loadOrCreateAttempt(storageKey));
    setStage('docs');
  }, [storageKey]);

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
  const testingDecisions = useMemo(
    () => caseData.decisions.filter((d) => d.stage === 'testing'),
    [caseData]
  );
  const discussionDecisions = useMemo(
    () => caseData.decisions.filter((d) => d.stage === 'confrontation'),
    [caseData]
  );

  const readOnly = attempt.submittedToDebrief;
  const timePlan = caseData.stageTimePlanMinutes ?? {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  };
  const totalMinutes = Object.values(timePlan).reduce((s, n) => s + n, 0);

  const handleResetPack = () => {
    clearEthicsExtendedAttemptForSlot(slotKey);
    setAttempt(createFreshAttempt(caseData));
    setStage('docs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRefresher = () => {
    setAttempt((prev) =>
      prev.conceptRefresherOpened
        ? prev
        : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockHint = (key: string, level: HintLevel) => {
    setAttempt((prev) => {
      const current = prev.unlockedHintLevels?.[key] ?? 0;
      if (level <= current) return prev;
      return {
        ...prev,
        unlockedHintLevels: {
          ...(prev.unlockedHintLevels ?? {}),
          [key]: level,
        },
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

  const handleToggleDecisionExhibit = (
    decisionId: string,
    exhibitId: string
  ) => {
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

  const stages: { key: EthicsExtendedStage; label: string }[] = [
    { key: 'docs', label: '1. Evidence Binder' },
    { key: 'risk', label: '2. Fee & Conduct Risk' },
    { key: 'testing', label: '3. Sec. 141 Testing' },
    { key: 'memo', label: '4. Opinion & Memo' },
    { key: 'debrief', label: '5. Debrief' },
  ];

  return (
    <div className="max-w-[1280px] w-full mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Top Pacing & Stage Navigation */}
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
              <span>Documents {timePlan['exhibit-room'] ?? 8}m</span>
              <span>·</span>
              <span>Risk Assessment {timePlan['risk-materiality'] ?? 4}m</span>
              <span>·</span>
              <span>Testing {timePlan.testing ?? 12}m</span>
              <span>·</span>
              <span>Discussion {timePlan.confrontation ?? 3}m</span>
              <span>·</span>
              <span>Written Task {timePlan['written-report'] ?? 8}m</span>
              <span>·</span>
              <span>Debrief {timePlan.debrief ?? 4}m</span>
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
              <span>Evidence Binder ({attempt.flaggedExhibitIds.length})</span>
            </button>
            <button
              type="button"
              onClick={onBackToDrill}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>3-Step Misconduct Drill</span>
            </button>
            <button
              type="button"
              onClick={handleResetPack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Case Files</span>
            </button>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2 pt-2 border-t border-slate-200" aria-label="Ethics case stages">
          {stages.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setStage(s.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                stage === s.key
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </section>

      {caseData.interSupport?.conceptRefresher && stage !== 'debrief' && (
        <ConceptRefresherCard
          config={caseData.interSupport.conceptRefresher}
          hasOpened={attempt.conceptRefresherOpened}
          onOpenRefresher={handleOpenRefresher}
        />
      )}

      {/* STAGE 1: EVIDENCE BINDER */}
      {stage === 'docs' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              {caseData.briefing.clientName} · {caseData.briefing.reportingPeriod}
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Inspect Fee Letters, Website Snapshots, Sec. 141 Disclosures &amp; DLP Logs
            </h2>
            <p className="text-sm text-slate-600">{caseData.briefing.partnerMemo}</p>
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

          <div className="flex justify-end pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setStage('risk');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
            >
              <span>Proceed to Fee &amp; Conduct Risk ({timePlan['risk-materiality'] ?? 4}m)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 2: FEE & CONDUCT RISK */}
      {stage === 'risk' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              FEE, SOLICITATION &amp; RELATIVE RISK ({timePlan['risk-materiality'] ?? 4} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Quantify Contingent Fees &amp; Relative Holdings, Then Classify Schedule Breaches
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
              <span>Back to Evidence Binder</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('testing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
            >
              <span>Proceed to Sec. 141 Testing ({timePlan.testing ?? 12}m)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 3: SEC. 141 & WORKPAPER TESTING */}
      {stage === 'testing' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              INDEPENDENCE &amp; CONDUCT TESTING ({timePlan.testing ?? 12} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Verify Indebtedness &amp; Vendor Commission Amounts, Then Complete Workpapers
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

          <DecisionPanel
            questions={testingDecisions}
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
              <span>Back to Fee &amp; Conduct Risk</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('memo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>Proceed to Confrontation &amp; Memo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 4: CONFIDENTIALITY PUSHBACK & OPINION */}
      {stage === 'memo' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              CLIENT DISCUSSION ({timePlan.confrontation ?? 3} MIN) &amp; COMPLIANCE MEMO ({timePlan['written-report'] ?? 8} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Resolve Confidentiality Breach &amp; Draft Ethics Compliance Memorandum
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
              <span>Back to Sec. 141 Testing</span>
            </button>
            <button
              type="button"
              onClick={handleCompleteDebrief}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>Finalise &amp; Open Debrief ({timePlan.debrief ?? 4}m)</span>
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
            onReplay={handleResetPack}
            onReturnHome={onReturnHome ?? onBackToDrill}
            returnLabel={onReturnHome ? 'Audit Hub' : '3-Step Misconduct Drill'}
            mode="inter"
          />
        </section>
      )}

      {/* EXHIBITS QUICK DRAWER */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Professional Ethics Evidence Binder Drawer"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-200 bg-white text-[#0F172A] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F2942]">
                  {caseData.title} — Evidence Binder (EX-01..EX-06)
                </h2>
                <p className="text-xs text-slate-500">
                  Review fee letters, NOC records, website snapshots, Sec. 141 disclosures, and DLP incident logs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Evidence Binder Drawer"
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

export default EthicsExtendedPanel;
