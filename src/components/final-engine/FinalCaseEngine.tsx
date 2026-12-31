import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Clock,
  FolderOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { getPartnerScrutinyBanner } from '../../types/careerHub';
import type {
  CaseEngineMode,
  FinalCaseDefinition,
  FinalStageId,
  FindingRecordInput,
  HintLevel,
  PersistedFinalAttempt,
} from '../../data/final/types';
import { FINAL_STAGES } from '../../data/final/types';
import { CalculationPanel } from './CalculationPanel';
import { ConceptRefresherCard } from './ConceptRefresherDrawer';
import { DebriefPanel } from './DebriefPanel';
import { DecisionPanel } from './DecisionPanel';
import { ExhibitViewer } from './ExhibitViewer';
import { HintLadder } from './HintLadder';
import { evaluateCaseAttempt, getScoreWeights } from './scoring';
import {
  clearSavedAttempt,
  createFreshAttempt,
  formatElapsedTime,
  loadSavedAttempt,
  saveAttempt,
} from './storage';
import { TestingWorkbookPanel } from './TestingWorkbookPanel';
import { WrittenReportPanel } from './WrittenReportPanel';

export interface FinalCaseEngineProps extends SpecializedWorkbenchProps {
  caseData: FinalCaseDefinition;
  /** Override mode ('final' or 'inter'). Defaults to caseData.mode ?? 'final'. */
  mode?: CaseEngineMode;
}

const STAGE_INDEX_BY_ID: Record<FinalStageId, number> = {
  briefing: 0,
  'exhibit-room': 1,
  'risk-materiality': 2,
  testing: 3,
  confrontation: 4,
  'written-report': 5,
  debrief: 6,
};

const INTER_STAGE_LABELS: Record<FinalStageId, { label: string; shortLabel: string }> = {
  briefing: { label: 'Case Brief', shortLabel: 'Brief' },
  'exhibit-room': { label: 'Documents & Tables', shortLabel: 'Documents' },
  'risk-materiality': { label: 'Risk & Materiality', shortLabel: 'Risk & Mat.' },
  testing: { label: 'Checks & Testing', shortLabel: 'Testing' },
  confrontation: { label: 'Client Discussion', shortLabel: 'Discussion' },
  'written-report': { label: 'Written Answer', shortLabel: 'Written' },
  debrief: { label: 'Score & Review', shortLabel: 'Review' },
};

export const FinalCaseEngine: React.FC<FinalCaseEngineProps> = ({
  caseData,
  mode: modeProp,
  careerState,
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const mode: CaseEngineMode = modeProp ?? caseData.mode ?? 'final';
  const isInter = mode === 'inter';
  const weights = getScoreWeights(mode);
  const resolvedReturnLabel =
    returnLabel ?? (isInter ? 'Back to Practice Hub' : 'Back to Boardroom');

  const initialLoad = useMemo(
    () => loadSavedAttempt(caseData, mode),
    [caseData, mode]
  );

  const [attempt, setAttempt] = useState<PersistedFinalAttempt>(initialLoad.attempt);
  const [showResumeBanner, setShowResumeBanner] = useState<boolean>(
    initialLoad.resumed && !initialLoad.attempt.submittedToDebrief
  );
  const [storageWarning, setStorageWarning] = useState<boolean>(
    !initialLoad.storageAvailable
  );
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState<boolean>(false);
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const completionEmittedRef = useRef<boolean>(initialLoad.attempt.submittedToDebrief);

  useEffect(() => {
    if (attempt.caseId === caseData.id) return;
    const loaded = loadSavedAttempt(caseData, mode);
    setAttempt(loaded.attempt);
    setShowResumeBanner(loaded.resumed && !loaded.attempt.submittedToDebrief);
    setStorageWarning(!loaded.storageAvailable);
    setValidationNotice(null);
    setExhibitDrawerOpen(false);
    completionEmittedRef.current = loaded.attempt.submittedToDebrief;
  }, [caseData, mode, attempt.caseId]);

  const scrutinyBanner = getPartnerScrutinyBanner(careerState, caseData.clientId);

  // Elapsed timer — counts up every second while active, no hard time limit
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

  // Persist to localStorage (try/catch inside saveAttempt)
  useEffect(() => {
    const ok = saveAttempt(attempt, mode);
    if (!ok) {
      setStorageWarning(true);
    }
  }, [attempt, mode]);

  // Close Exhibit Drawer with Escape key
  useEffect(() => {
    if (!exhibitDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExhibitDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exhibitDrawerOpen]);

  const currentStageIndex = STAGE_INDEX_BY_ID[attempt.currentStage];

  const stageCalculations = useMemo(() => {
    if (
      attempt.currentStage !== 'risk-materiality' &&
      attempt.currentStage !== 'testing' &&
      attempt.currentStage !== 'confrontation'
    ) {
      return [];
    }
    return caseData.calculations.filter((c) => c.stage === attempt.currentStage);
  }, [caseData.calculations, attempt.currentStage]);

  const stageDecisions = useMemo(() => {
    if (
      attempt.currentStage !== 'risk-materiality' &&
      attempt.currentStage !== 'testing' &&
      attempt.currentStage !== 'confrontation'
    ) {
      return [];
    }
    return caseData.decisions.filter((d) => d.stage === attempt.currentStage);
  }, [caseData.decisions, attempt.currentStage]);

  const scoreReport = useMemo(
    () => evaluateCaseAttempt(caseData, attempt, mode),
    [caseData, attempt, mode]
  );

  const getStageLabel = (stageId: FinalStageId): string =>
    isInter
      ? INTER_STAGE_LABELS[stageId].label
      : FINAL_STAGES.find((s) => s.id === stageId)?.label ?? stageId;

  const getStageShortLabel = (stageId: FinalStageId): string =>
    isInter
      ? INTER_STAGE_LABELS[stageId].shortLabel
      : FINAL_STAGES.find((s) => s.id === stageId)?.shortLabel ?? stageId;

  // Handlers
  const handleToggleFlagExhibit = (exhibitId: string) => {
    if (attempt.submittedToDebrief) return;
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

  const handleUpdateExhibitNote = (exhibitId: string, note: string) => {
    if (attempt.submittedToDebrief) return;
    setAttempt((prev) => ({
      ...prev,
      exhibitNotes: {
        ...prev.exhibitNotes,
        [exhibitId]: note,
      },
    }));
  };

  const handleCalculationChange = (questionId: string, rawValue: string) => {
    if (attempt.submittedToDebrief) return;
    setAttempt((prev) => ({
      ...prev,
      calculationInputs: {
        ...prev.calculationInputs,
        [questionId]: rawValue,
      },
    }));
  };

  const handleSelectDecisionOption = (questionId: string, optionId: string) => {
    if (attempt.submittedToDebrief) return;
    setValidationNotice(null);
    setAttempt((prev) => {
      const existing = prev.decisionResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [questionId]: {
            ...existing,
            selectedOptionId: optionId,
          },
        },
      };
    });
  };

  const handleToggleDecisionExhibit = (questionId: string, exhibitId: string) => {
    if (attempt.submittedToDebrief) return;
    setValidationNotice(null);
    setAttempt((prev) => {
      const existing = prev.decisionResponses[questionId] ?? {
        selectedOptionId: null,
        citedExhibitIds: [],
      };
      const exists = existing.citedExhibitIds.includes(exhibitId);
      return {
        ...prev,
        decisionResponses: {
          ...prev.decisionResponses,
          [questionId]: {
            ...existing,
            citedExhibitIds: exists
              ? existing.citedExhibitIds.filter((id) => id !== exhibitId)
              : [...existing.citedExhibitIds, exhibitId],
          },
        },
      };
    });
  };

  const handleUpdateWrittenAnswer = (questionId: string, answerText: string) => {
    if (attempt.submittedToDebrief) return;
    setValidationNotice(null);
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId] ?? {
        answerText: '',
        submitted: false,
        checkedRubricIds: [],
        selfAssessmentConfirmed: false,
      };
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: {
            ...existing,
            answerText,
          },
        },
      };
    });
  };

  const handleSubmitWrittenAnswer = (questionId: string) => {
    if (attempt.submittedToDebrief) return;
    setValidationNotice(null);
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing || !existing.answerText.trim()) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: {
            ...existing,
            submitted: true,
          },
        },
      };
    });
  };

  const handleToggleRubricPoint = (questionId: string, rubricId: string) => {
    if (attempt.submittedToDebrief) return;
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

  const handleConfirmSelfAssessment = (questionId: string, confirmed: boolean) => {
    if (attempt.submittedToDebrief) return;
    setValidationNotice(null);
    setAttempt((prev) => {
      const existing = prev.writtenResponses[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        writtenResponses: {
          ...prev.writtenResponses,
          [questionId]: {
            ...existing,
            selfAssessmentConfirmed: confirmed,
          },
        },
      };
    });
  };

  const handleToggleSample = (sampleId: string) => {
    if (attempt.submittedToDebrief) return;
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

  const handleUpdateTestingFinding = (
    slotId: string,
    field: keyof FindingRecordInput,
    value: string
  ) => {
    if (attempt.submittedToDebrief) return;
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
          [slotId]: {
            ...existing,
            [field]: value,
          },
        },
      };
    });
  };

  const handleOpenConceptRefresher = () => {
    if (attempt.submittedToDebrief) return;
    setAttempt((prev) =>
      prev.conceptRefresherOpened
        ? prev
        : { ...prev, conceptRefresherOpened: true }
    );
  };

  const handleUnlockHint = (hintKey: string, level: HintLevel) => {
    if (attempt.submittedToDebrief) return;
    setAttempt((prev) => {
      const current = prev.unlockedHintLevels?.[hintKey] ?? 0;
      if (level <= current) return prev;
      return {
        ...prev,
        unlockedHintLevels: {
          ...(prev.unlockedHintLevels ?? {}),
          [hintKey]: level,
        },
      };
    });
  };

  const validateCurrentStageBeforeAdvance = (): string | null => {
    if (stageDecisions.length > 0) {
      for (const d of stageDecisions) {
        const resp = attempt.decisionResponses[d.id];
        if (!resp?.selectedOptionId) {
          return `Please select an option for "${d.title}" before continuing.`;
        }
        if (d.relevantExhibitIds.length > 0 && resp.citedExhibitIds.length === 0) {
          return `Please cite at least one supporting ${isInter ? 'document' : 'exhibit'} for "${d.title}" before continuing.`;
        }
      }
    }

    if (attempt.currentStage === 'written-report') {
      for (const q of caseData.writtenQuestions) {
        const resp = attempt.writtenResponses[q.id];
        if (!resp?.submitted) {
          return `Submit your written answer for "${q.title}" and complete the self-assessment rubric before opening the Debrief.`;
        }
        if (!resp.selfAssessmentConfirmed) {
          return `Confirm your self-assessment for "${q.title}" before finalizing to Debrief.`;
        }
      }
    }

    return null;
  };

  const goToStage = (targetStage: FinalStageId) => {
    setValidationNotice(null);
    const targetIdx = STAGE_INDEX_BY_ID[targetStage];
    if (targetStage === 'debrief' && !attempt.submittedToDebrief) {
      return;
    }
    if (targetIdx > attempt.maxUnlockedStageIndex && !attempt.submittedToDebrief) {
      return;
    }
    setAttempt((prev) => ({
      ...prev,
      currentStage: targetStage,
    }));
  };

  const handleNextStage = () => {
    const err = validateCurrentStageBeforeAdvance();
    if (err) {
      setValidationNotice(err);
      return;
    }
    setValidationNotice(null);

    const nextIdx = currentStageIndex + 1;
    if (nextIdx >= FINAL_STAGES.length) return;
    const nextStage = FINAL_STAGES[nextIdx].id;

    if (nextStage === 'debrief') {
      const finalizedAttempt: PersistedFinalAttempt = {
        ...attempt,
        currentStage: 'debrief',
        maxUnlockedStageIndex: FINAL_STAGES.length - 1,
        submittedToDebrief: true,
      };
      setAttempt(finalizedAttempt);
      setShowResumeBanner(false);

      if (!completionEmittedRef.current) {
        completionEmittedRef.current = true;
        const finalReport = evaluateCaseAttempt(caseData, finalizedAttempt, mode);
        onComplete({
          clientId: caseData.clientId,
          clientName: caseData.briefing.clientName,
          auditType: caseData.auditType,
          score: finalReport.totalScore,
          maxScore: finalReport.maxScore,
          passed: finalReport.passed,
          riskDelta: finalReport.passed
            ? -Math.max(5, Math.round((finalReport.totalScore - 40) / 3))
            : Math.max(8, Math.round((60 - finalReport.totalScore) / 2)),
          localAuditRisk: Math.max(0, Math.min(100, 100 - finalReport.totalScore)),
          redPenTriggered: !finalReport.passed,
          rippleHeadline: finalReport.passed
            ? `${caseData.briefing.clientName} — Audit File Passed (${finalReport.totalScore}/100)`
            : `${caseData.briefing.clientName} — Below Pass Threshold (${finalReport.totalScore}/100)`,
          rippleDetail: `Evidence ${finalReport.evidence.score}/${finalReport.evidence.maxScore} · Calculations ${finalReport.calculations.score}/${finalReport.calculations.maxScore} · Judgement ${finalReport.judgement.score}/${finalReport.judgement.maxScore} · Written ${finalReport.written.score}/${finalReport.written.maxScore}${finalReport.deductions.totalDeduction > 0 ? ` (−${finalReport.deductions.totalDeduction} study help)` : ''}.`,
          completedAt: new Date().toISOString(),
        });
      }
      return;
    }

    setAttempt((prev) => ({
      ...prev,
      currentStage: nextStage,
      maxUnlockedStageIndex: Math.max(prev.maxUnlockedStageIndex, nextIdx),
    }));
  };

  const handlePreviousStage = () => {
    setValidationNotice(null);
    if (currentStageIndex <= 0) return;
    const prevStage = FINAL_STAGES[currentStageIndex - 1].id;
    setAttempt((prev) => ({
      ...prev,
      currentStage: prevStage,
    }));
  };

  const handleStartFreshAttempt = () => {
    clearSavedAttempt(caseData.id, mode);
    const fresh = createFreshAttempt(caseData);
    completionEmittedRef.current = false;
    setAttempt(fresh);
    setShowResumeBanner(false);
    setValidationNotice(null);
    setExhibitDrawerOpen(false);
  };

  const showQuickExhibitButton =
    attempt.currentStage === 'risk-materiality' ||
    attempt.currentStage === 'testing' ||
    attempt.currentStage === 'confrontation' ||
    attempt.currentStage === 'written-report';

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0D1526]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Case Brand Wordmark */}
          <div className="flex items-center gap-2.5 min-w-0 shrink">
            <Briefcase className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-sm sm:text-base text-white truncate">
              {caseData.briefing.clientName}
            </span>
          </div>

          {/* Zone 2: Clean unboxed elapsed time & stage readout */}
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-slate-300 tabular-nums whitespace-nowrap shrink-0">
            <span>
              Stage {currentStageIndex + 1} of {FINAL_STAGES.length}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
              <span>{formatElapsedTime(attempt.elapsedSeconds)}</span>
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{attempt.flaggedExhibitIds.length} Flagged</span>
          </div>

          {/* Zone 3: 1 Primary Action */}
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{resolvedReturnLabel}</span>
          </button>
        </div>
      </header>

      {/* Stage Navigation Rail + Mobile Timer Bar */}
      <div className="border-b border-slate-800/90 bg-slate-950/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex md:hidden items-center justify-between py-2 border-b border-slate-800/70 text-xs font-mono text-slate-300 tabular-nums">
            <span>
              Stage {currentStageIndex + 1}/{FINAL_STAGES.length} ·{' '}
              {getStageLabel(attempt.currentStage)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" aria-hidden="true" />
              <span>{formatElapsedTime(attempt.elapsedSeconds)}</span>
            </span>
          </div>

          <nav
            aria-label="Case workflow stages"
            className="flex items-center gap-1 overflow-x-auto py-2 -mx-1 px-1"
          >
            {FINAL_STAGES.map((stage, idx) => {
              const isActive = stage.id === attempt.currentStage;
              const isUnlocked =
                attempt.submittedToDebrief ||
                (stage.id !== 'debrief' && idx <= attempt.maxUnlockedStageIndex);

              return (
                <button
                  key={stage.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => goToStage(stage.id)}
                  className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-slate-800 text-white font-semibold'
                      : isUnlocked
                        ? 'text-slate-300 hover:text-white hover:bg-slate-900 cursor-pointer'
                        : 'text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <span className="font-mono text-[11px] mr-1.5 opacity-75 tabular-nums">
                    {stage.order}.
                  </span>
                  <span className="hidden sm:inline">{getStageLabel(stage.id)}</span>
                  <span className="sm:hidden">{getStageShortLabel(stage.id)}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Partner Scrutiny Notice */}
        {scrutinyBanner && scrutinyBanner.level !== 'clear' && (
          <div
            className={`px-4 py-3 rounded-lg border text-xs flex items-start gap-3 ${
              scrutinyBanner.level === 'critical'
                ? 'border-rose-500/45 bg-rose-950/30 text-rose-100'
                : 'border-amber-500/40 bg-amber-950/25 text-amber-100'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5">
              <div className="font-semibold">{scrutinyBanner.headline}</div>
              <p className="opacity-85 leading-relaxed">{scrutinyBanner.body}</p>
            </div>
          </div>
        )}

        {/* Saved Session Resume Banner */}
        {showResumeBanner && (
          <div className="px-4 py-3 rounded-lg border border-sky-500/35 bg-sky-950/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
            <span className="text-sky-100">
              Resumed your saved session on{' '}
              <strong>{getStageLabel(attempt.currentStage)}</strong> (elapsed{' '}
              <span className="font-mono tabular-nums">
                {formatElapsedTime(attempt.elapsedSeconds)}
              </span>
              ).
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleStartFreshAttempt}
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Start Fresh Attempt</span>
              </button>
              <button
                type="button"
                onClick={() => setShowResumeBanner(false)}
                className="text-slate-400 hover:text-white cursor-pointer whitespace-nowrap"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {storageWarning && (
          <div className="px-4 py-2.5 rounded-lg border border-amber-500/35 bg-amber-950/20 text-xs text-amber-200">
            Browser localStorage is unavailable in this session; progress stays active until you refresh the page.
          </div>
        )}

        {/* Stage Heading + Quick Exhibit Drawer Trigger */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-5 border-b border-slate-800">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
              <span>{caseData.caseCode}</span>
              <span aria-hidden="true">·</span>
              <span>{getStageLabel(attempt.currentStage)}</span>
              {caseData.stageTimePlanMinutes?.[attempt.currentStage] && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Suggested pace: ~{caseData.stageTimePlanMinutes[attempt.currentStage]} min
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight text-balance">
              {attempt.currentStage === 'briefing'
                ? caseData.title
                : `${FINAL_STAGES[currentStageIndex].order}. ${getStageLabel(attempt.currentStage)}`}
            </h1>
          </div>

          {showQuickExhibitButton && (
            <button
              type="button"
              onClick={() => setExhibitDrawerOpen(true)}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-slate-100 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <FolderOpen className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              <span>
                {isInter
                  ? `View Documents (${attempt.flaggedExhibitIds.length} flagged)`
                  : `Consult Exhibit Room (${attempt.flaggedExhibitIds.length} flagged)`}
              </span>
            </button>
          )}
        </div>

        {/* Optional Inter Concept Refresher & Stage Hints */}
        {attempt.currentStage !== 'briefing' &&
          attempt.currentStage !== 'debrief' &&
          caseData.interSupport?.conceptRefresher && (
            <ConceptRefresherCard
              config={caseData.interSupport.conceptRefresher}
              hasOpened={Boolean(attempt.conceptRefresherOpened)}
              onOpenRefresher={handleOpenConceptRefresher}
              readOnly={attempt.submittedToDebrief}
            />
          )}

        {attempt.currentStage !== 'debrief' &&
          caseData.interSupport?.stageHints?.[attempt.currentStage] && (
            <HintLadder
              hints={caseData.interSupport.stageHints[attempt.currentStage]!}
              unlockedLevel={
                attempt.unlockedHintLevels?.[`stage:${attempt.currentStage}`]
              }
              onUnlockLevel={(lvl) =>
                handleUnlockHint(`stage:${attempt.currentStage}`, lvl)
              }
              penalties={caseData.interSupport.hintLevelPenalties}
              readOnly={attempt.submittedToDebrief}
              label={`Stage Hints — ${getStageLabel(attempt.currentStage)}`}
            />
          )}

        {/* STAGE 1: BRIEFING */}
        {attempt.currentStage === 'briefing' && (
          <div className="space-y-6">
            {/* Financial Snapshot Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {caseData.briefing.financialSnapshot.map((metric) => (
                <div
                  key={metric.label}
                  className="p-4 rounded-xl border border-slate-800 bg-slate-900 space-y-1"
                >
                  <div className="text-xs text-slate-400">{metric.label}</div>
                  <div className="text-xl font-semibold font-mono tabular-nums text-white">
                    {metric.value}
                  </div>
                  {metric.sublabel && (
                    <div className="text-xs text-slate-400">{metric.sublabel}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Engagement Background */}
              <section className="lg:col-span-8 p-6 rounded-xl border border-slate-800 bg-slate-900 space-y-5">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-sky-300">
                    {caseData.briefing.roleTitle} · {caseData.briefing.reportingPeriod}
                  </div>
                  <h2 className="text-lg font-semibold text-white">
                    Engagement Briefing — {caseData.briefing.entityProfile}
                  </h2>
                </div>

                <div className="space-y-3 text-sm text-slate-200 leading-relaxed">
                  {caseData.briefing.background.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-950/20 text-xs text-amber-100 leading-relaxed">
                  {caseData.briefing.partnerMemo}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800">
                  <h3 className="text-sm font-semibold text-white">
                    Engagement Objectives
                  </h3>
                  <ol className="space-y-2 text-sm text-slate-300 list-decimal list-inside">
                    {caseData.briefing.objectives.map((obj, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {obj}
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* Scope & Scoring Structure Sidebar */}
              <aside className="lg:col-span-4 space-y-5">
                <div className="p-5 rounded-xl border border-slate-800 bg-slate-900 space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Applicable Standards
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {caseData.briefing.applicableStandards.map((std) => (
                      <li key={std} className="leading-relaxed">
                        · {std}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-slate-800 bg-slate-900 space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Assessment Structure (100 Marks)
                  </h3>
                  <div className="space-y-2 text-xs font-mono tabular-nums text-slate-300">
                    <div className="flex justify-between">
                      <span>Evidence Flagging</span>
                      <span className="text-white">{weights.evidence} pts</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Calculations (Tolerance)</span>
                      <span className="text-white">{weights.calculations} pts</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Judgement & Citations</span>
                      <span className="text-white">{weights.judgement} pts</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Written (Self-Assessment)</span>
                      <span className="text-white">{weights.written} pts</span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-between text-sky-300 font-semibold">
                      <span>Pass Threshold</span>
                      <span>{weights.passMark} / 100</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isInter
                      ? 'Answers and explanations appear at the end so you can think cleanly first. Optional concept refreshers and 3-level hints are available if needed (with a small recorded deduction).'
                      : 'Decision and calculation feedback is withheld until the Debrief stage to mirror real CA Final exam conditions. Elapsed time is tracked with no hard limit.'}
                  </p>
                </div>

                {caseData.stageTimePlanMinutes && (
                  <div className="p-5 rounded-xl border border-slate-800 bg-slate-900 space-y-3">
                    <h3 className="text-sm font-semibold text-white">
                      Suggested Pacing Guide
                    </h3>
                    <div className="space-y-1.5 text-xs font-mono tabular-nums text-slate-300">
                      {FINAL_STAGES.map((st) => {
                        const mins = caseData.stageTimePlanMinutes?.[st.id];
                        if (!mins) return null;
                        return (
                          <div key={st.id} className="flex justify-between">
                            <span>
                              {st.order}. {getStageLabel(st.id)}
                            </span>
                            <span className="text-slate-100">{mins} min</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        )}

        {/* STAGE 2: EXHIBIT ROOM */}
        {attempt.currentStage === 'exhibit-room' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              {isInter
                ? 'Read every document, email, and table below. Flag the important items (and leave out routine noise), filter tables, and write short notes for later.'
                : 'Examine all documents, internal emails, and financial tables below. Flag material audit evidence (and avoid flagging routine distractors), sort or filter ledger rows, and capture private working notes for later stages.'}
            </p>
            <ExhibitViewer
              exhibits={caseData.exhibits}
              flaggedExhibitIds={attempt.flaggedExhibitIds}
              exhibitNotes={attempt.exhibitNotes}
              onToggleFlag={handleToggleFlagExhibit}
              onUpdateNote={handleUpdateExhibitNote}
              mode={mode}
              readOnly={attempt.submittedToDebrief}
            />
          </div>
        )}

        {/* STAGES 3, 4, 5: RISK & MATERIALITY, TESTING, CONFRONTATION */}
        {(attempt.currentStage === 'risk-materiality' ||
          attempt.currentStage === 'testing' ||
          attempt.currentStage === 'confrontation') && (
          <div className="space-y-8">
            {attempt.currentStage === 'testing' && caseData.testingWorkbook && (
              <TestingWorkbookPanel
                config={caseData.testingWorkbook}
                exhibits={caseData.exhibits}
                selectedSampleIds={attempt.selectedSampleIds}
                findings={attempt.testingFindings}
                onToggleSample={handleToggleSample}
                onUpdateFinding={handleUpdateTestingFinding}
                mode={mode}
                readOnly={attempt.submittedToDebrief}
              />
            )}

            <CalculationPanel
              questions={stageCalculations}
              values={attempt.calculationInputs}
              onChangeValue={handleCalculationChange}
              mode={mode}
              unlockedHintLevels={attempt.unlockedHintLevels}
              onUnlockHint={handleUnlockHint}
              hintPenalties={caseData.interSupport?.hintLevelPenalties}
              readOnly={attempt.submittedToDebrief}
            />

            <DecisionPanel
              questions={stageDecisions}
              exhibits={caseData.exhibits}
              flaggedExhibitIds={attempt.flaggedExhibitIds}
              responses={attempt.decisionResponses}
              optionOrderMap={attempt.optionOrderMap}
              onSelectOption={handleSelectDecisionOption}
              onToggleCitedExhibit={handleToggleDecisionExhibit}
              mode={mode}
              unlockedHintLevels={attempt.unlockedHintLevels}
              onUnlockHint={handleUnlockHint}
              hintPenalties={caseData.interSupport?.hintLevelPenalties}
              readOnly={attempt.submittedToDebrief}
            />
          </div>
        )}

        {/* STAGE 6: WRITTEN REPORT */}
        {attempt.currentStage === 'written-report' && (
          <WrittenReportPanel
            questions={caseData.writtenQuestions}
            responses={attempt.writtenResponses}
            onUpdateAnswer={handleUpdateWrittenAnswer}
            onSubmitAnswer={handleSubmitWrittenAnswer}
            onToggleRubricPoint={handleToggleRubricPoint}
            onConfirmSelfAssessment={handleConfirmSelfAssessment}
            mode={mode}
            unlockedHintLevels={attempt.unlockedHintLevels}
            onUnlockHint={handleUnlockHint}
            hintPenalties={caseData.interSupport?.hintLevelPenalties}
            lockedForDebrief={attempt.submittedToDebrief}
          />
        )}

        {/* STAGE 7: DEBRIEF */}
        {attempt.currentStage === 'debrief' && (
          <DebriefPanel
            caseData={caseData}
            report={scoreReport}
            elapsedSeconds={attempt.elapsedSeconds}
            flaggedExhibitIds={attempt.flaggedExhibitIds}
            selectedSampleIds={attempt.selectedSampleIds}
            testingFindings={attempt.testingFindings}
            onReplay={handleStartFreshAttempt}
            onReturnHome={onReturnHome}
            returnLabel={resolvedReturnLabel}
            mode={mode}
          />
        )}

        {/* Validation Notice & Bottom Stage Navigation */}
        {attempt.currentStage !== 'debrief' && (
          <div className="pt-4 border-t border-slate-800 space-y-3">
            {validationNotice && (
              <div className="px-4 py-3 rounded-lg border border-amber-500/45 bg-amber-950/30 text-xs text-amber-200 flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{validationNotice}</span>
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="button"
                disabled={currentStageIndex === 0}
                onClick={handlePreviousStage}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  currentStageIndex === 0
                    ? 'border-slate-800 bg-slate-900/40 text-slate-600 cursor-not-allowed'
                    : 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Previous Stage</span>
              </button>

              <button
                type="button"
                onClick={handleNextStage}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>
                  {attempt.currentStage === 'written-report'
                    ? attempt.submittedToDebrief
                      ? 'Return to Debrief'
                      : 'Finalize & Open Debrief'
                    : `Continue to ${getStageLabel(FINAL_STAGES[currentStageIndex + 1].id)}`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Quick Exhibit Room Reference Modal/Drawer */}
      {exhibitDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exhibit-drawer-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-700 bg-[#0B1120] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3">
              <div>
                <h2
                  id="exhibit-drawer-title"
                  className="text-base font-semibold text-white"
                >
                  {isInter ? 'Case Documents Reference' : 'Exhibit Room Reference'}
                </h2>
                <p className="text-xs text-slate-400">
                  {isInter
                    ? 'Inspect documents, review notes, or update flags · Press Esc to close'
                    : 'Inspect exhibits, review private notes, or update evidence flags · Press Esc to close'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExhibitDrawerOpen(false)}
                aria-label="Close Exhibit Room Reference"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              <ExhibitViewer
                exhibits={caseData.exhibits}
                flaggedExhibitIds={attempt.flaggedExhibitIds}
                exhibitNotes={attempt.exhibitNotes}
                onToggleFlag={handleToggleFlagExhibit}
                onUpdateNote={handleUpdateExhibitNote}
                mode={mode}
                readOnly={attempt.submittedToDebrief}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Factory helper that binds any plain-data FinalCaseDefinition in src/data/final/
 * to a SpecializedWorkbenchProps-compatible React component.
 */
export function createFinalCaseWorkbench(
  caseData: FinalCaseDefinition
): React.FC<SpecializedWorkbenchProps> {
  const BoundWorkbench: React.FC<SpecializedWorkbenchProps> = (props) => (
    <FinalCaseEngine caseData={caseData} mode="final" {...props} />
  );
  BoundWorkbench.displayName = `FinalCaseWorkbench(${caseData.id})`;
  return BoundWorkbench;
}

/**
 * Factory helper that binds any plain-data InterCaseDefinition / FinalCaseDefinition
 * in src/data/inter/ to a SpecializedWorkbenchProps-compatible component in Inter mode.
 */
export function createInterCaseWorkbench(
  caseData: FinalCaseDefinition
): React.FC<SpecializedWorkbenchProps> {
  const BoundWorkbench: React.FC<SpecializedWorkbenchProps> = (props) => (
    <FinalCaseEngine caseData={caseData} mode="inter" {...props} />
  );
  BoundWorkbench.displayName = `InterCaseWorkbench(${caseData.id})`;
  return BoundWorkbench;
}

export default FinalCaseEngine;
