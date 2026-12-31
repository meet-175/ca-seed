import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  FileEdit,
  FolderOpen,
  RotateCcw,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import type {
  FindingRecordInput,
  HintLevel,
  PersistedFinalAttempt,
} from '../data/final/types';
import {
  SA210_EDITABLE_DRAFT_LETTER_V1,
  SPECIALIZED_SA210_GATE_EXTENSION,
} from '../data/inter/specialized-sa210-gate';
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

export type Sa210ExtendedStage =
  | 'docs'
  | 'risk'
  | 'testing'
  | 'memo'
  | 'debrief';

export interface Sa210ExtendedPanelProps {
  slotKey: string;
  onResetGateRun: () => void;
  onBackToWps: () => void;
  onReturnHome: () => void;
}

export function buildSa210AttemptStorageKey(slotKey: string): string {
  return `ca_inter_sa210_ext_v1::${slotKey}::${SPECIALIZED_SA210_GATE_EXTENSION.id}`;
}

export function buildSa210DraftLetterStorageKey(slotKey: string): string {
  return `ca_inter_sa210_draft_letter_v1::${slotKey}`;
}

export function clearSa210ExtendedAttemptForSlot(slotKey: string): void {
  removeLocalStorageKey(buildSa210AttemptStorageKey(slotKey));
  removeLocalStorageKey(buildSa210DraftLetterStorageKey(slotKey));
}

function loadOrCreateAttempt(storageKey: string): PersistedFinalAttempt {
  const caseData = SPECIALIZED_SA210_GATE_EXTENSION;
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

function loadDraftLetterText(draftKey: string): string {
  const { value } = readLocalStorageJson<string | null>(draftKey, null);
  return typeof value === 'string' && value.trim().length > 0
    ? value
    : SA210_EDITABLE_DRAFT_LETTER_V1;
}

interface DraftCheckResult {
  id: string;
  label: string;
  passed: boolean;
  note: string;
}

function evaluateEditableDraftLetter(text: string): DraftCheckResult[] {
  const lower = text.toLowerCase();
  const hasIndAs =
    lower.includes('ind as') || lower.includes('indian accounting standards');
  const removedOldGaap = !lower.includes('indian gaap');
  const mgmtFsOk =
    (lower.includes('management is responsible') ||
      lower.includes('management acknowledges')) &&
    lower.includes('financial statements') &&
    !lower.includes('our firm will prepare and finalise the financial statements');
  const mgmtIcOk =
    (lower.includes('management is responsible') ||
      lower.includes('management acknowledges')) &&
    lower.includes('internal control') &&
    !lower.includes('we will design, implement, and operate internal controls');
  const reasonableAssuranceOk =
    lower.includes('reasonable assurance') &&
    !lower.includes('guarantee absolute accuracy');
  const sa580Ok =
    lower.includes('sa 580') || lower.includes('written representations');
  const scopeRestoredOk =
    !lower.includes('will not include physical inspection') &&
    (lower.includes('unrestricted access') ||
      lower.includes('wing b') ||
      lower.includes('physical'));
  const feeCleanOk =
    (lower.includes('15.00') || lower.includes('15,00,000') || lower.includes('fifteen')) &&
    !lower.includes('contingent bonus') &&
    !lower.includes('fee deduction');

  return [
    {
      id: 'chk-framework',
      label: 'Clause 5.1 — Financial Reporting Framework',
      passed: hasIndAs && removedOldGaap,
      note:
        hasIndAs && removedOldGaap
          ? 'Ind AS specified and Indian GAAP removed.'
          : 'Specify Ind AS (Schedule III Div II) and remove outdated Indian GAAP.',
    },
    {
      id: 'chk-mgmt-fs-ic',
      label: 'Clauses 2.1, 2.2 & 3.1 — Management vs Auditor Responsibilities',
      passed: mgmtFsOk && mgmtIcOk,
      note:
        mgmtFsOk && mgmtIcOk
          ? 'Financial statement preparation & internal controls assigned strictly to management.'
          : 'Reassign FS preparation and internal controls from our firm to management.',
    },
    {
      id: 'chk-assurance',
      label: 'Clause 2.3 — Level of Assurance (SA 200)',
      passed: reasonableAssuranceOk,
      note:
        reasonableAssuranceOk
          ? 'Reasonable assurance stated without 100% accuracy guarantee.'
          : 'Replace the 100% absolute accuracy guarantee with reasonable assurance & inherent limitations.',
    },
    {
      id: 'chk-sa580',
      label: 'Clause 3.1 — SA 580 Written Representations',
      passed: sa580Ok,
      note:
        sa580Ok
          ? 'Management commitment to furnish SA 580 written representations included.'
          : 'Add management responsibility to provide written representations required by SA 580.',
    },
    {
      id: 'chk-scope',
      label: 'Clause 4.1 — Physical Inventory & ERP Scope (SA 210 / SA 501)',
      passed: scopeRestoredOk,
      note:
        scopeRestoredOk
          ? 'Pre-acceptance exclusion removed and unrestricted access restored.'
          : 'Remove the ban on physical inspection / ERP access and require unrestricted count observation.',
    },
    {
      id: 'chk-fee',
      label: 'Clause 6.1 — Non-Contingent Reconciled Fees',
      passed: feeCleanOk,
      note:
        feeCleanOk
          ? 'Reconciled ₹15.00 Lakhs fee restored without contingent bonus or report-timing penalty.'
          : 'Restore ₹15.00 Lakhs fee and remove the contingent 5% bonus and timing fee deduction.',
    },
  ];
}

export const Sa210ExtendedPanel: React.FC<Sa210ExtendedPanelProps> = ({
  slotKey,
  onResetGateRun,
  onBackToWps,
  onReturnHome,
}) => {
  const caseData = SPECIALIZED_SA210_GATE_EXTENSION;
  const storageKey = useMemo(
    () => buildSa210AttemptStorageKey(slotKey),
    [slotKey]
  );
  const draftStorageKey = useMemo(
    () => buildSa210DraftLetterStorageKey(slotKey),
    [slotKey]
  );

  const [stage, setStage] = useState<Sa210ExtendedStage>('docs');
  const [exhibitDrawerOpen, setExhibitDrawerOpen] = useState(false);
  const [attempt, setAttempt] = useState<PersistedFinalAttempt>(() =>
    loadOrCreateAttempt(storageKey)
  );
  const [draftLetterText, setDraftLetterText] = useState<string>(() =>
    loadDraftLetterText(draftStorageKey)
  );
  const [draftCheckVisible, setDraftCheckVisible] = useState(false);
  const [copiedBanner, setCopiedBanner] = useState<string | null>(null);

  useEffect(() => {
    setAttempt(loadOrCreateAttempt(storageKey));
    setDraftLetterText(loadDraftLetterText(draftStorageKey));
    setDraftCheckVisible(false);
    setStage('docs');
  }, [storageKey, draftStorageKey]);

  useEffect(() => {
    writeLocalStorageJson(storageKey, {
      ...attempt,
      lastSavedAt: new Date().toISOString(),
    });
  }, [storageKey, attempt]);

  useEffect(() => {
    writeLocalStorageJson(draftStorageKey, draftLetterText);
  }, [draftStorageKey, draftLetterText]);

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

  const draftCheckResults = useMemo(
    () => evaluateEditableDraftLetter(draftLetterText),
    [draftLetterText]
  );
  const draftPassedCount = draftCheckResults.filter((r) => r.passed).length;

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
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  };
  const totalMinutes = Object.values(timePlan).reduce((s, n) => s + n, 0);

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

  const handleCopyDraftToWrittenTask = () => {
    if (readOnly) return;
    handleUpdateWritten('wq-sa210-letter', draftLetterText);
    setCopiedBanner('Copied edited draft letter into Stage 4 Written Task.');
    window.setTimeout(() => setCopiedBanner(null), 4000);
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
              <span>Exhibits ({attempt.flaggedExhibitIds.length})</span>
            </button>
            <button
              type="button"
              onClick={onBackToWps}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Working Papers (WP-00A &amp; WP-00B)</span>
            </button>
            <button
              type="button"
              onClick={onResetGateRun}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Gate Run</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-slate-100 border border-slate-200 p-1 rounded-lg text-xs">
          {[
            { id: 'docs' as const, label: '1. Briefing & Documents' },
            { id: 'risk' as const, label: '2. Risk & Preconditions' },
            { id: 'testing' as const, label: '3. Editable Draft & Testing' },
            { id: 'memo' as const, label: '4. Discussion & Engagement Letter' },
            { id: 'debrief' as const, label: '5. Debrief & Exam Q&A' },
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
                PRE-ACCEPTANCE FILE · {caseData.caseCode}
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
                DOCUMENTS &amp; EVIDENCE ROOM ({timePlan['exhibit-room'] ?? 8} MIN)
              </p>
              <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                Exhibits EX-01..EX-07 — Undertakings, Plant Circulars, Draft Letter &amp; NOC File
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Examine all 7 documents, flag material acceptance &amp; SA 210 evidence, exclude routine operational logs, and cross-check figures and access terms across exhibits.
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
                <span>Proceed to Risk &amp; Preconditions ({timePlan['risk-materiality'] ?? 4}m)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* STAGE 2: RISK & PRECONDITIONS */}
      {stage === 'risk' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              RISK ASSESSMENT &amp; PRECONDITION CHECK ({timePlan['risk-materiality'] ?? 4} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Planning Materiality, Resource Fee Budget &amp; SA 210 Precondition Judgement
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
              <span>Proceed to Editable Draft &amp; Testing ({timePlan.testing ?? 12}m)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 3: EDITABLE DRAFT ENGAGEMENT LETTER & TESTING */}
      {stage === 'testing' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              TESTING &amp; DRAFT ENGAGEMENT LETTER MARKUP ({timePlan.testing ?? 12} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              Quantitative Verifications, Editable Draft Letter (v1) &amp; Finding Workbook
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

          {/* Interactive Editable Draft Engagement Letter Workspace */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-mono font-semibold text-[#0F2942] inline-flex items-center gap-1.5">
                  <FileEdit className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                  <span>EDITABLE DRAFT ENGAGEMENT LETTER (EX-03 · DRAFT v1)</span>
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Edit the client-supplied draft letter text directly below to fix every SA 210, SA 200, SA 501, SA 580, framework, and fee defect before proceeding.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={readOnly}
                  onClick={() => {
                    if (readOnly) return;
                    setDraftLetterText(SA210_EDITABLE_DRAFT_LETTER_V1);
                    setDraftCheckVisible(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-50 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restore v1 Text</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDraftCheckVisible((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] hover:bg-[#173a5c] rounded-lg cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {draftCheckVisible
                      ? `Compliance Check (${draftPassedCount}/${draftCheckResults.length})`
                      : 'Check Edited Clauses'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={readOnly}
                  onClick={handleCopyDraftToWrittenTask}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#0d655e] disabled:opacity-50 rounded-lg cursor-pointer"
                >
                  <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy to Final Written Task</span>
                </button>
              </div>
            </div>

            {copiedBanner && (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-medium text-emerald-900">
                {copiedBanner}
              </div>
            )}

            <textarea
              aria-label="Editable Draft Engagement Letter"
              rows={18}
              value={draftLetterText}
              readOnly={readOnly}
              onChange={(e) => setDraftLetterText(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white p-4 font-mono text-xs text-[#0F172A] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F2942]/30"
            />

            {draftCheckVisible && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {draftCheckResults.map((res) => (
                  <div
                    key={res.id}
                    className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
                      res.passed
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : 'border-amber-200 bg-amber-50/70 text-amber-950'
                    }`}
                  >
                    {res.passed ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{res.label}</p>
                      <p className="text-[11px] opacity-90 mt-0.5">{res.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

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
              <span>Back to Risk &amp; Preconditions</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('memo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg cursor-pointer"
            >
              <span>Proceed to Discussion &amp; Full Engagement Letter</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 4: MANAGEMENT / PARTNER DISCUSSION & FULL ENGAGEMENT LETTER */}
      {stage === 'memo' && (
        <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-mono text-[#0F766E] font-semibold">
              DISCUSSION ({timePlan.confrontation ?? 3} MIN) &amp; FULL ENGAGEMENT LETTER ({timePlan['written-report'] ?? 8} MIN)
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
              CFO Scope Discussion, Partner Fee Call &amp; Final SA 210 Engagement Letter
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
              <span>Back to Editable Draft &amp; Testing</span>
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
            onReplay={onResetGateRun}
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
          aria-label="SA 210 Engagement File Exhibits Drawer"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-6xl max-h-[92vh] rounded-t-xl sm:rounded-xl border border-slate-200 bg-white text-[#0F172A] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F2942]">
                  {caseData.title} — Acceptance Exhibits (EX-01..EX-07)
                </h2>
                <p className="text-xs text-slate-500">
                  Inspect undertakings, plant access circulars, draft engagement letter, outgoing auditor NOC reply, fee budget, and operational logs.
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

export default Sa210ExtendedPanel;
